/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 飛び先の誤り（無いラベル・ファイル・マクロ定義）では、失敗したタグの位置に留まる。
//	先の行へは進まず、予約イベントで呼んだサブルーチンから戻っても停止する

import {ScriptEngine, type T_ENGINE_ACTION} from '../src/ts/ScriptEngine';
import {Script} from '../src/ts/Script';

import {expect, it} from 'bun:test';


const mes = (a: T_ENGINE_ACTION[])=> a.flatMap(v=> v.t === 'chgStr' && v.nm === 'mes' ?[v.str] :[]).at(-1) ?? '';
const tail = (a: T_ENGINE_ACTION[])=> a.at(-1);
const SUB = '[s]\n*sub\nSUB[return]\n';


for (const [nm, src, err] of <const>[
	['jump', '[jump label=*nothing]NG[s]', '*nothing'],
	['jump の * 無し', '[jump label=nothing]NG[s]', 'labelは*で始まります'],
	['call', '[call label=*nothing]NG[s]', '*nothing'],
	['return', '[call label=*r]NG[s]\n*r\n[return label=*nothing]NG', '*nothing'],
	['戻り先の無い return', '[return]NG[s]', '呼び出し元がありません'],
]) {
	it(`失敗したタグより先へ進まない：${nm}`, ()=> {
		const se = new ScriptEngine(new Script('main', src));
		expect(()=> se.step()).toThrow(err);
		// もう一度進めても、同じ所で失敗する
		expect(()=> se.step()).toThrow(err);
	});
}

it('予約の call から戻ると、表示せずに停止したままになる', ()=> {
	const se = new ScriptEngine(new Script('main', 'A[jump label=*nothing]NG[s]\n'+ SUB));
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub');
	const a = se.step();
	expect(mes(a)).toBe('ASUB');
	expect(tail(a)).toMatchObject({t: 'stop', kind: 's'});
	// さらに呼んでも同じ
	se.callToLabel('*sub');
	expect(mes(se.step())).toBe('ASUBSUB');
});

it('予約の jump で抜けた後は、普通に進む', ()=> {
	const se = new ScriptEngine(new Script('main', '[jump label=*nothing]\n*go\nGO[call label=*sub]END[s]\n'+ SUB));
	expect(()=> se.step()).toThrow('*nothing');
	se.jumpToLabel('*go');
	expect(mes(se.step())).toBe('GOSUBEND');
});

it('return の失敗では、呼び出し元を失わない', ()=> {
	const se = new ScriptEngine(new Script('main', '[call label=*r]NG[s]\n*r\n[return label=*nothing]'));
	expect(()=> se.step()).toThrow('*nothing');
	expect(se.nowScrIdx().idx).toBe(1);	// 呼び出し元の次
});

it('別ファイルの読み込みに失敗した call は、呼び出しを取り消して留まる', ()=> {
	const se = new ScriptEngine(new Script('main', '[call fn=other label=*nothing]NG[s]\n'+ SUB));
	expect(tail(se.step())).toMatchObject({t: 'loadScript', fn: 'other'});
	expect(se.abortJump()).toBe(true);
	expect(se.nowScrIdx()).toEqual({fn: 'main', idx: 0});
	se.callToLabel('*sub');
	const a = se.step();
	expect(mes(a)).toBe('SUB');
	expect(tail(a)).toMatchObject({t: 'stop', kind: 's'});
	expect(se.nowScrIdx()).toEqual({fn: 'main', idx: 0});
});

it('定義が消えたマクロの呼び出しは、取り消して留まる', ()=> {
	const main = new Script('main', '[call fn=def][m]NG[s]\n'+ SUB);
	const se = new ScriptEngine(main);
	se.step();
	se.switchScript(new Script('def', '[macro name=m]B[endmacro][return]'));
	expect(tail(se.step())).toMatchObject({t: 'loadScript', fn: 'main', idx: 1});
	se.switchScript(main, '', 1);
	const a = se.step();
	expect(tail(a)).toMatchObject({t: 'loadScript', fn: 'def', macro: 'm'});
	expect(()=> se.macroPos('m', new Script('def', '[return]'))).toThrow('定義が見つかりません');
	expect(se.abortJump()).toBe(true);
	expect(se.nowScrIdx()).toEqual({fn: 'main', idx: 1});
});

it('飛び先以外の誤りは、これまで通り次のタグから続ける', ()=> {
	const se = new ScriptEngine(new Script('main', '[add_lay]OK[s]'));
	expect(()=> se.step()).toThrow('[add_lay]');
	expect(mes(se.step())).toBe('OK');
});

it('失敗するまでの表示は、呼び出し側へ残る', ()=> {
	const se = new ScriptEngine(new Script('main', 'A[jump label=*nothing]NG'));
	const a: T_ENGINE_ACTION[] = [];
	expect(()=> se.step(a)).toThrow('*nothing');
	expect(mes(a)).toBe('A');
});

const PLACE = 'sys:const.sn.save.place';
const SAVE_SUB = '\n*sub\n[save place=1][return]';

it('覚えが無いまま停止中の[save]は、保存せず次の保存枠も進めない', ()=> {
	const se = new ScriptEngine(new Script('main', '[jump label=*nothing]'+ SAVE_SUB));
	expect(()=> se.step()).toThrow('*nothing');
	const place = se.getVal(PLACE);
	se.callToLabel('*sub');
	expect(se.step().map(v=> v.t)).toEqual(['stop']);
	expect(se.getVal(PLACE)).toBe(place);
});

it.each([
	['[record_place]を通った', (se: ScriptEngine)=> {se.step()}, '[record_place][s]'],
	['[load]で覚えた', (se: ScriptEngine)=> {se.noteMark(); se.step()}, '[s]'],
])('%s後なら、停止中の[save]も保存する', (_, ready, head)=> {
	const se = new ScriptEngine(new Script('main', head +'[jump label=*nothing]'+ SAVE_SUB));
	ready(se);
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub');
	expect(se.step().map(v=> v.t)).toEqual(['save', 'stop']);
	expect(se.getVal(PLACE)).toBe(2);
});

it.each([
	['[if]', '[if exp="1+"]NG[else]NG[endif]NG[s]'],
	['[elsif]', '[if exp=false]NG[elsif exp="1+"]NG[else]NG[endif]NG[s]'],
	['[if] の cond', '[if cond="1+" exp=true]NG[endif]NG[s]'],
	['分岐の終わりの [elsif]', '[if exp=true][elsif cond="1+" exp=true]NG[endif]NG[s]'],
	['分岐の終わりの [else]', '[if exp=true][else cond="1+"]NG[endif]NG[s]'],
])('%s の式の誤りでは、分岐の中身を出さずに停止する', (_, src)=> {
	const se = new ScriptEngine(new Script('main', src));
	for (let i=0; i<2; ++i) {
		const a: T_ENGINE_ACTION[] = [];
		expect(()=> se.step(a)).toThrow();
		expect(mes(a)).toBe('');
		expect(se.isHalted).toBe(true);
	}
});

it('末尾で停止していても、戻れば停止を返す', ()=> {
	const se = new ScriptEngine(new Script('main', '[jump label=*go]\n*sub\n[return]\n*go\n[load place=9]'));
	se.step();
	se.halt();	// [load]の失敗
	se.callToLabel('*sub');
	expect(tail(se.step())).toMatchObject({t: 'stop', kind: 's'});
});

it('フロー系タグの属性の式が誤っていても、そこで停止する', ()=> {
	const se = new ScriptEngine(new Script('main', '[call label=%nm]NG[s]'));
	expect(()=> se.step()).toThrow('マクロ定義内');
	expect(se.isHalted).toBe(true);
	expect(()=> se.step()).toThrow('マクロ定義内');
});

it.each([
	'[load fn=x]',
	'[load place=abc]',
	'[load place=%x]',
])('[load] の指定の誤りでも停止する：%s', tag=> {
	const se = new ScriptEngine(new Script('main', tag +'NG[s]'));
	expect(()=> se.step()).toThrow();
	expect(se.isHalted).toBe(true);
	expect(()=> se.step()).toThrow();
});

it('[return fn=今のファイル] は、labelが無ければ先頭へ戻る', ()=> {
	const se = new ScriptEngine(new Script('main', 'A[s]\n*go\n[call label=*r]NG[s]\n*r\n[return fn=main]'));
	se.step();
	se.jumpToLabel('*go');
	expect(mes(se.step())).toBe('AA');
});

it('停止中のcallから戻って抜けた先では、[p]の改ページが効く', ()=> {
	const se = new ScriptEngine(new Script('main', 'A[p][jump label=*nothing]\n*sub\n[return]\n*go\nB[s]'));
	se.step();
	expect(()=> se.step()).toThrow('*nothing');
	se.clearOnResume = true;	// [p]の停止中に誤った予約を押した状態
	se.callToLabel('*sub');
	se.step();
	se.jumpToLabel('*go');
	expect(mes(se.step())).toBe('B');
});

it.each([
	['cond', '[s cond="1+"]NG[s]'],
	['&式', '[s dmy=&1+]NG[s]'],
	['cond（[l]）', '[l cond="1+"]NG[s]'],
	['cond（[p]）', '[p cond="1+"]NG[s]'],
	['位置指定（[s]）', '[s x=abc]NG[s]'],
	['位置指定（[l]）', '[l x=abc]NG[s]'],
	['cond（[wait]）', '[wait cond="1+" time=10]NG[s]'],
	['time（[wait]）', '[wait time=abc]NG[s]'],
	['cond（[waitclick]）', '[waitclick cond="1+"]NG[s]'],
	['cond（[wt]）', '[wt cond="1+"]NG[s]'],
	['fn無し（[wv]）', '[wv]NG[s]'],
	['cond（[ws]）', '[ws cond="1+"]NG[s]'],
	['cond（[wait_tsy]）', '[wait_tsy cond="1+"]NG[s]'],
])('停止・待ちのタグの%sが誤っていても、そこで停止する', (_, src)=> {
	const se = new ScriptEngine(new Script('main', src));
	for (let i=0; i<2; ++i) {
		const a: T_ENGINE_ACTION[] = [];
		expect(()=> se.step(a)).toThrow();
		expect(mes(a)).toBe('');
		expect(se.isHalted).toBe(true);
	}
});

it.each([
	['[if]の無い[else]', 'A[p][else]NG[s]'],
	['[if]の無い[elsif]', 'A[p][elsif exp=true]NG[s]'],
	['呼び元の[if]の[else]', '[if exp=true][call label=*sub][endif]NG[s]\n*sub\n[else]NG[return]'],
	['[macro]の cond', '[macro cond="1+" name=x]NG[endmacro]NG[s]'],
	['名前が重なる[macro]', '[macro name=x][endmacro][macro name=x]NG[endmacro]NG[s]'],
])('%sでは停止する', (_, src)=> {
	const se = new ScriptEngine(new Script('main', src));
	if (src.startsWith('A[p]')) se.step();
	for (let i=0; i<2; ++i) {
		const a: T_ENGINE_ACTION[] = [];
		expect(()=> se.step(a)).toThrow();
		expect(mes(a)).not.toContain('NG');
		expect(se.isHalted).toBe(true);
	}
});

it('停止中のcallから別ファイルへ[jump]したら記録でき、[return]すれば停止する', ()=> {
	const se = new ScriptEngine(new Script('main', '[jump label=*nothing]\n*sub\n[jump fn=other]'));
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub');
	expect(tail(se.step())).toMatchObject({t: 'loadScript', fn: 'other'});
	se.switchScript(new Script('other', 'A[s]\n*back\n[return]NG'));
	se.step();
	expect(se.isInHalt).toBe(false);
	expect(se.nowScrIdx().fn).toBe('other');

	se.jumpToLabel('*back');
	const a = se.step();
	expect(tail(a)).toMatchObject({t: 'loadScript', fn: 'main'});
	se.switchScript(new Script('main', '[jump label=*nothing]\n*sub\n[jump fn=other]'), '', 0);
	expect(mes(se.step())).not.toContain('NG');
	expect(se.isInHalt).toBe(true);
});

const haltedSub = (body: string)=> {
	const se = new ScriptEngine(new Script('main', '[jump label=*nothing]\n*go\nGO[s]\n*sub\n'+ body));
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub');
	return se;
};

it('停止中のcallから別ファイルへ抜けた後、既読は呼び元でなく今の位置で見る', ()=> {
	const se = haltedSub('[jump fn=other]');
	se.step();
	se.switchScript(new Script('other', 'A[s]'));
	expect(se.isNextKidoku).toBe(false);
});

it('停止中のcallからの移動に失敗したら、抜けた扱いにしない', ()=> {
	const se = haltedSub('[jump fn=other]');
	se.step();
	expect(se.abortJump()).toBe(true);
	se.jumpToLabel('*go');
	se.step();
	expect(se.isInHalt).toBe(true);
});

it('停止中のcallから予約のjumpで別ファイルへ移ったら、抜けた扱いにできる', ()=> {
	const se = haltedSub('[s]');
	se.step();
	se.switchScript(new Script('other', 'A[s]'));
	se.leaveHaltedCall();
	se.step();
	expect(se.isInHalt).toBe(false);
});

it('停止中に別ファイルを呼んで戻る時は、改ページしない', ()=> {
	const main = 'ABC[p][jump label=*nothing]';
	const se = new ScriptEngine(new Script('main', main));
	se.step();
	expect(()=> se.step()).toThrow('*nothing');
	se.clearOnResume = true;	// [p]の停止中に誤った予約を押した状態
	se.callToScript(new Script('other', '[return]'));
	expect(tail(se.step())).toMatchObject({t: 'loadScript', fn: 'main'});
	se.switchScript(new Script('main', main), '', 3);
	const a = se.step();
	expect(a.filter(v=> v.t === 'chgStr' && v.str === '')).toEqual([]);
	expect(tail(a)).toMatchObject({t: 'stop', kind: 's'});
});

it('[if]の中から呼んだ先でしおりを取っても、呼び元の[if]が残る', ()=> {
	const se = new ScriptEngine(new Script('main', '[if exp=true][call label=*sub]A[endif][s]\n*sub\n[if exp=true][record_place][s][endif]'));
	se.step();
	const {aIfStk} = se.nowMarkPart();
	expect(aIfStk).toHaveLength(1);
	expect(aIfStk[0]).not.toBe(-1);
});

it('予約のjumpで[if]を抜けて入り直しても、ifスタックが増えない', ()=> {
	const se = new ScriptEngine(new Script('main', '*top\n[if exp=true][s]\n*in\nA[endif]B[s]'));
	for (let i=0; i<3; ++i) {
		se.jumpToLabel('*top');
		se.step();
	}
	expect(se.nowMarkPart().aIfStk).toHaveLength(1);
	// 同じ[if]の中のラベルへ飛んでも、[endif]を越えられる
	se.jumpToLabel('*in');
	expect(mes(se.step())).toBe('AB');
});

it('[pop_stack]の後は、呼び先で開いた[if]をしおりの呼び元の分にしない', ()=> {
	const se = new ScriptEngine(new Script('main', '[if exp=true][if exp=true][call label=*a][endif][endif][s]\n*a\n[call label=*b][return]\n*b\n[pop_stack][if exp=true][record_place][s][endif]'));
	se.step();
	expect(se.nowMarkPart().aIfStk).toEqual([-1]);
});

it('別ファイルの[if]が同じ番号でも、元のファイルの項目を捨てない', ()=> {
	const a = new Script('main', '*top\n[if exp=true][s]\n*in\nA[endif]B[s]');
	const se = new ScriptEngine(a);
	se.jumpToLabel('*top');
	se.step();
	se.switchScript(new Script('other', '*top\n[if exp=true]\n\nC[er]D[er][endif][s]'), '*top');
	se.step();
	se.switchScript(a, '*in');
	expect(mes(se.step())).toContain('AB');
});

it('別ファイルの同じ番号の[if]を閉じて入り直しても、元の項目を捨てない', ()=> {
	const a = new Script('main', '*top\n[if exp=true][s]\n*in\nA[endif]B[s]');
	const b = new Script('other', '*top\n[if exp=true]\n\nC[er]D[er][endif][s]');
	const se = new ScriptEngine(a);
	se.jumpToLabel('*top');
	se.step();
	for (let i=0; i<2; ++i) {
		se.switchScript(b, '*top');
		se.step();
	}
	se.switchScript(a, '*in');
	expect(mes(se.step())).toContain('AB');
});

// 停止位置から予約で呼び、loadScript を解決しながら次の停止まで進める
function nest(main: string, other: string) {
	const hScr = {main: new Script('main', main), other: new Script('other', other)};
	const se = new ScriptEngine(hScr.main);
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub1');
	const run = ()=> {
		const a: T_ENGINE_ACTION[] = [];
		for (;;) {
			const b = se.step();
			a.push(...b);
			const t = tail(b);
			if (t?.t !== 'loadScript') return a;
			se.switchScript(hScr[<'main' | 'other'>t.fn], t.label, t.idx);
		}
	};
	// しおりを読んだ先で出る本文
	const loaded = (a: T_ENGINE_ACTION[])=> {
		const part = a.flatMap(v=> v.t === 'recordPlace' ?[v.part] :[]).at(-1);
		if (! part) throw 'recordPlace がありません';
		expect(part.aIfStk).toEqual([-1]);
		const se2 = new ScriptEngine(hScr.main);
		se2.restoreMarkPart(part);
		se2.switchScript(hScr[<'main' | 'other'>part.hSave['const.sn.scriptFn']], '', Number(part.hSave['const.sn.scriptIdx']));
		return mes(se2.step());
	};
	return {se, run, loaded};
}
const NEST = '[jump label=*nothing]\n*sub1\n[call label=*sub2][jump fn=other label=*s1]\n*sub2\n[jump fn=other]\n';

it('停止中のcallの入れ子から別ファイルへ抜けたら、しおりは移った先の位置になる', ()=> {
	const {run, loaded} = nest(NEST, '[record_place]OTHER[s]');
	expect(loaded(run())).toBe('OTHER');
});

// 1段戻っても外側の枠は抜けた扱いのまま。停止位置まで戻れば停止する
it('停止中のcallの入れ子から抜けて1段戻った後も記録でき、戻り切ると停止する', ()=> {
	const {se, run, loaded} = nest(NEST, '[return]\n*s1\n[record_place]S1[s][return]');
	expect(loaded(run())).toBe('S1');
	const a = run();
	expect(tail(a)).toMatchObject({t: 'stop', kind: 's'});
	expect(se.isInHalt).toBe(true);
});

it('抜けた後に呼んだサブルーチンは、別ファイルへ[jump]しても呼び元を記録する', ()=> {
	const {se, run} = nest(NEST, '[s][call label=*c]END[s]\n*c\n[jump fn=main label=*far]');
	run();
	const main = new Script('main', NEST +'*far\n[record_place][s]');
	const t = tail(se.step());
	expect(t).toMatchObject({t: 'loadScript', fn: 'main'});
	se.switchScript(main, '*far');
	se.step();
	expect(se.nowScrIdx().fn).toBe('other');
});

// 普通の位置の[if]には壁(-1)が無い。全部の階層を残す
it.each([
	['最上位', '[if exp=true][if exp=true][record_place][s]A[endif][endif]B[s]'],
	['呼び元', '[if exp=true][if exp=true][call label=*sub]A[endif][endif]B[s]\n*sub\n[record_place][s][return]'],
])('2段の[if]の中で取ったしおりは、読み込んでも[endif]を越えられる（%s）', (nm, src)=> {
	const se = new ScriptEngine(new Script('main', src));
	const part = se.step().flatMap(v=> v.t === 'recordPlace' ?[v.part] :[]).at(-1);
	if (! part) throw 'recordPlace がありません';
	expect(part.aIfStk).toHaveLength(2);

	const se2 = new ScriptEngine(new Script('main', src));
	se2.restoreMarkPart(part);
	se2.switchScript(new Script('main', src), '', Number(part.hSave['const.sn.scriptIdx']));
	if (nm === '最上位') se2.step();	// 保存位置の次の[s]
	expect(mes(se2.step())).toContain('B');
});

// しおりを読んで、戻り切るまで進める
function reload(main: Script, a: T_ENGINE_ACTION[]) {
	const part = a.flatMap(v=> v.t === 'recordPlace' ?[v.part] :[]).at(-1);
	if (! part) throw 'recordPlace がありません';
	const se = new ScriptEngine(main);
	se.restoreMarkPart(part);
	se.switchScript(main, '', Number(part.hSave['const.sn.scriptIdx']));
	return {se, a: se.step()};
}

it('停止中のcallから同じファイル内の[jump]で抜けても、記録できる', ()=> {
	const main = new Script('main', '[jump label=*nothing]\n*sub\n[jump label=*title]\n*title\n[record_place]TITLE[s]');
	const se = new ScriptEngine(main);
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub');
	expect(mes(reload(main, se.step()).a)).toBe('TITLE');
});

it('停止中のcallの中で取ったしおりは、読み込んで[return]すると停止する', ()=> {
	const main = new Script('main', '[jump label=*nothing]NG[s]\n*sub\n[record_place]SUB[s][return]');
	const se = new ScriptEngine(main);
	expect(()=> se.step()).toThrow('*nothing');
	se.callToLabel('*sub');
	const loaded = reload(main, se.step());
	expect(mes(loaded.a)).toBe('SUB');
	const a = loaded.se.step();	// [return]
	expect(mes(a)).not.toContain('NG');
	expect(tail(a)).toMatchObject({t: 'stop', kind: 's'});
});

it('抜けて1段戻った先で取ったしおりは、読み込んでも[return]できる', ()=> {
	const {run} = nest(NEST, '[return]\n*s1\n[record_place]S1[s][return]');
	const other = new Script('other', '[return]\n*s1\n[record_place]S1[s][return]');
	const main = new Script('main', NEST);
	const part = run().flatMap(v=> v.t === 'recordPlace' ?[v.part] :[]).at(-1);
	if (! part) throw 'recordPlace がありません';
	const se = new ScriptEngine(main);
	se.restoreMarkPart(part);
	se.switchScript(other, '', Number(part.hSave['const.sn.scriptIdx']));
	expect(mes(se.step())).toBe('S1');
	// [return]は停止になる
	expect(tail(se.step())).toMatchObject({t: 'stop', kind: 's'});
});

