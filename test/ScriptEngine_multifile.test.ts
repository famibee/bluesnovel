/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 複数ファイル（[jump fn=…]／[call fn=…]／[return fn=…]／別ファイル定義のマクロ）の検証。
//	ScriptEngineはfetchしない（＝DOM非依存を保つ）ので、別ファイルが必要になると
//	{t:'loadScript'} アクションを返して一旦止まる。実際のロードは呼び出し側（ScriptMng）の責務。
//	ここではそのプロトコルを、テスト内の擬似ファイル表で肩代わりして回す

import {ScriptEngine, type T_ENGINE_ACTION} from '../src/ts/ScriptEngine';
import {Script} from '../src/ts/Script';
import {Grammar} from '../src/sn/Grammar';
import {plainOf, setEscape, splitCh} from '../src/ts/Txt';

import {expect, it} from 'bun:test';


// 擬似的な複数ファイル環境でエンジンを最後まで回し、'mes'レイヤの最終文字列を返す。
//	loadScriptが来たら hSrc から引いて switchScript() する＝ScriptMng.#runStep() と同じ手順
function runFiles(hSrc: {[fn: string]: string}, fnFirst = 'main'): string {
	const hScr: {[fn: string]: Script} = {};
	const getScr = (fn: string)=> {
		const src = hSrc[fn];
		if (src === undefined) throw `テスト用スクリプト【${fn}】がありません`;
		const scr = hScr[fn] ??= new Script(fn, src);
		return scr;
	};

	const se = new ScriptEngine(getScr(fnFirst));
	let last = '';
	for (let guard=0; guard<100; ++guard) {
		const aAct: T_ENGINE_ACTION[] = se.step();
		for (const act of aAct) if (act.t === 'chgStr' && act.nm === 'mes') last = act.str;

		const tail = aAct.at(-1);
		if (tail?.t !== 'loadScript') return last;

		const scr = getScr(tail.fn);
		se.switchScript(scr, tail.label, tail.macro ?se.macroPos(tail.macro, scr) :tail.idx);
	}
	throw 'ファイル切替が100回を超えた（無限ループ？）';
}


it('jump_fn_movesToAnotherFile', ()=> {
	expect(runFiles({
		main: 'A[jump fn=other]NG',
		other: 'B',
	})).toBe('AB');
});

it('jump_fn_withLabel', ()=> {
	expect(runFiles({
		main: 'A[jump fn=other label=*here]',
		other: 'NG[jump label=*end]\n*here\nB\n*end\n',
	})).toBe('AB');
});

it('jump_fn_sameFileIsPlainJump', ()=> {	// fnが現在のファイルなら通常のラベルジャンプ
	expect(runFiles({
		main: 'A[jump fn=main label=*here]NG\n*here\nB',
	})).toBe('AB');
});

it('call_fn_returnsToCaller', ()=> {
	// 別ファイルのサブルーチンを呼び、[return]で「呼び出し元のファイルの続き」へ戻る
	expect(runFiles({
		main: 'A[call fn=sub label=*s]C',
		sub: 'NG[jump label=*end]\n*s\nB[return]\n*end\n',
	})).toBe('ABC');
});

it('call_fn_withoutLabel_startsAtHead', ()=> {	// label省略時は先頭から
	expect(runFiles({
		main: 'A[call fn=sub]C',
		sub: 'B[return]',
	})).toBe('ABC');
});

it('return_fn_movesToAnotherFile', ()=> {
	// [return fn=…]は「コール元ではなく指定先へ進む」（本家 #return() の {fn,label}）
	expect(runFiles({
		main: 'A[call label=*s]NG[jump label=*end]\n*s\nB[return fn=other]\n*end\n',
		other: 'C',
	})).toBe('ABC');
});

it('macro_definedInAnotherFile_isCallable', ()=> {
	// マクロは定義元のファイル名も覚えているので、別ファイルからでも呼べる
	expect(runFiles({
		main: '[call fn=lib]A[m]C',
		lib: '[macro name=m]B[endmacro][return]',
	})).toBe('ABC');
});

it('variables_surviveFileSwitch', ()=> {
	// 変数はエンジン側が持つ＝ファイルを跨いでも消えない（複数ファイル対応の主目的）
	const hScr = {
		main: '[let name=game:hp text=100][jump fn=other]',
		other: '&game:hp&',
	};
	expect(runFiles(hScr)).toBe('100');
});

it('loadScript_actionIsEmittedOnce', ()=> {
	// step()は別ファイルが必要になった時点で打ち切り、loadScriptを最後の要素として返す
	const se = new ScriptEngine(new Script('main', 'A[jump fn=other]'));
	const a = se.step();
	expect(a.at(-1)).toEqual({t: 'loadScript', fn: 'other', label: '', idx: 0});
	expect(a.filter(v=> v.t === 'loadScript')).toHaveLength(1);
});

it('switchScript_undefinedLabel_throws', ()=> {
	const se = new ScriptEngine(new Script('main', 'A'));
	expect(()=> se.switchScript(new Script('other', 'B'), '*nope')).toThrow();
});

it('fn_reflectsCurrentScript', ()=> {
	const se = new ScriptEngine(new Script('main', '[s]'));
	expect(se.fn).toBe('main');
	expect(se.getVal('const.sn.scriptFn')).toBe('main');

	se.switchScript(new Script('other', '[s]'));
	expect(se.fn).toBe('other');
	expect(se.getVal('const.sn.scriptFn')).toBe('other');	// 組み込み変数は遅延評価なので追随する
});

it('callToScript_pushesCallStackThenSwitches', ()=> {
	// [button fn=… call=true]クリック相当。停止点で別ファイルをコールし、[return]でその停止点へ戻る
	//	（＝[l]が再実行されてイベント待ちに戻る。callToLabel()と同じ規約）
	const scrMain = new Script('main', 'A[l]B[s]');
	const se = new ScriptEngine(scrMain);
	expect(se.step().at(-1)).toEqual({t: 'stop', kind: 'l', key: 'main:2', nm: 'mes'});

	se.callToScript(new Script('sub', 'S[return]'), '');
	const a = se.step();
	expect(a.filter(v=> v.t === 'chgStr').at(-1)).toEqual({t: 'chgStr', nm: 'mes', page: 'fore', str: 'AS'});
	// 別ファイルからの[return]なので、呼び出し元ファイルの読み直し要求が返る
	expect(a.at(-1)).toEqual({t: 'loadScript', fn: 'main', label: '', idx: 1});

	se.switchScript(scrMain, '', 1);
	// 戻り先は[l]そのもの＝再びイベント待ちの停止点になる（読み進めてしまわない）
	expect(se.step().at(-1)).toEqual({t: 'stop', kind: 'l', key: 'main:2', nm: 'mes'});
	expect(se.fn).toBe('main');
});


// ============ Grammarの共有（エスケープ文字・字句解析器はプロジェクト単位） ============

it('script_sharesGrammarInstance', ()=> {
	// 実行時（ScriptMng）は1つのGrammarを全Scriptへ渡す。エスケープ文字や
	//	[char2macro]の定義はGrammarが抱えるので、ファイルごとに別だと設定が行き渡らない
	const grm = new Grammar;
	grm.setEscape('\\');
	const scrA = new Script('a', 'A', grm);
	const scrB = new Script('b', 'B', grm);
	expect(scrA.grm).toBe(grm);
	expect(scrB.grm).toBe(scrA.grm);
});

it('escape_charIsStrippedOnDisplay', ()=> {
	// エスケープ文字を設定すると「\[」はタグにならず、表示時に「[」だけになる。
	//	1文字目を落とすのは表示直前のsplitCh()（本家 RubySpliter.putTxt()と同じ設計）。
	//	chgStrの時点のstrはエスケープシーケンスを含んだ生の文字列のまま運ばれる
	//	（ここで先に剥がしてしまうと、\｜のように剥がした残りの文字がsplitCh側で
	//	改めて特殊記号として解釈されてしまう不具合になる。escape項目参照）
	const grm = new Grammar;
	grm.setEscape('\\');
	setEscape('\\');	// splitCh()が使うRubySpliterはGrammarと別インスタンス（ScriptMng.tsが両方呼ぶ）
	try {
		//	素材は「\[esc\]\;\&\\」＝ [ esc ] ; & \ を表示させたいもの
		const se = new ScriptEngine(new Script('t1', '\\[esc\\]\\;\\&\\\\[s]', grm));
		const a = se.step();
		const str = a.filter(v=> v.t === 'chgStr').at(-1);
		expect(str).toEqual({t: 'chgStr', nm: 'mes', page: 'fore', str: '\\[esc\\]\\;\\&\\\\'});
		expect(plainOf(splitCh((<{str: string}>str).str))).toBe('[esc];&\\');
	} finally {setEscape('')}	// 他テストのsplitCh()前提（エスケープ未設定）を壊さない
});

it('escape_pipeNotReinterpretedAsRuby', ()=> {
	// \｜の直後に《…》が続いても、剥がされた｜がルビ記法として再解釈されてはいけない
	//	（sn_galleryのescapeプロジェクトで実機発見：\｜が消えて表示されない不具合の再現）
	const grm = new Grammar;
	grm.setEscape('¥');
	setEscape('¥');
	try {
		const se = new ScriptEngine(new Script('t1', '¥｜¥¥母様《おっかさん》[s]', grm));
		const a = se.step();
		const str = a.filter(v=> v.t === 'chgStr').at(-1);
		expect(plainOf(splitCh((<{str: string}>str).str))).toBe('｜¥母様');
	} finally {setEscape('')}
});

it('escape_notSet_bracketStartsTag', ()=> {
	// エスケープ文字が未設定（既定）なら従来どおり。[esc]は未対応タグとして無視される
	const se = new ScriptEngine(new Script('t1', '[esc]あ[s]'));
	expect(se.step().filter(v=> v.t === 'chgStr').at(-1)).toEqual({t: 'chgStr', nm: 'mes', page: 'fore', str: 'あ'});
});

// [button]/[event]の飛び先が無いときは、位置もコールスタックも動かさない。
//	先に書き換えると、停止していた場所を失い、次の進行が別ファイルの途中から走る
it('switchScript_callToScript_noLabel_keepsPlace', ()=> {
	const se = new ScriptEngine(new Script('main', 'あ[s]'));
	se.step();
	const before = se.nowScrIdx();
	const sub = new Script('sub', '*a\n[s]');

	expect(()=> se.switchScript(sub, '*nai')).toThrow('*nai');
	expect(()=> se.callToScript(sub, '*nai')).toThrow('*nai');
	expect(se.fn).toBe('main');
	expect(se.nowScrIdx()).toEqual(before);	// コールが積まれていれば戻り先がずれる
});
