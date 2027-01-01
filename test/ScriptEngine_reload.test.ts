/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [reload_script]・[load]で定義元のスクリプトが読み直された後のマクロ呼び出し。
//	ScriptEngineはfetchしないので、読み直しは新しい Script を switchScript() して模す

import {ScriptEngine, type T_ENGINE_ACTION} from '../src/ts/ScriptEngine';
import {Script} from '../src/ts/Script';

import {expect, it} from 'bun:test';


function run(se: ScriptEngine, hScr: {[fn: string]: Script}): string {
	let last = '';
	for (let guard=0; guard<20; ++guard) {
		const aAct: T_ENGINE_ACTION[] = se.step();
		for (const act of aAct) if (act.t === 'chgStr' && act.nm === 'mes') last = act.str;

		const tail = aAct.at(-1);
		if (tail?.t !== 'loadScript') return last;

		const scr = hScr[tail.fn];
		if (! scr) throw `テスト用スクリプト【${tail.fn}】がありません`;
		se.switchScript(scr, tail.label, tail.macro ? se.macroPos(tail.macro, scr) : tail.idx);
	}
	throw 'ファイル切替が多すぎる';
}

const DEF = '[macro name=m]B[endmacro]';


it('macroInSameFile_followsEditedDefinition', ()=> {
	const se = new ScriptEngine(new Script('main', DEF +'[s]NG'));
	run(se, {});
	// 定義より前に行が増えた
	se.switchScript(new Script('main', 'x\ny\n'+ DEF +'[s]\n*go\n[m]C[s]'), '*go');
	expect(run(se, {})).toEndWith('BC');
});

it('macroInOtherFile_followsEditedDefinition', ()=> {
	const main = new Script('main', '[call fn=def][s]\n*go\n[m]C[s]');
	const hScr = {main, def: new Script('def', DEF +'[return]')};
	const se = new ScriptEngine(main);
	run(se, hScr);
	hScr.def = new Script('def', '[trace text=a][trace text=b]'+ DEF +'[return]');
	se.switchScript(main, '*go');
	expect(run(se, hScr)).toEndWith('BC');
});

it('macroDefinitionTagRewritten_foundByName', ()=> {
	const se = new ScriptEngine(new Script('main', DEF +'[s]'));
	run(se, {});
	se.switchScript(new Script('main', 'x\n[macro  name=m]D[endmacro][s]\n*go\n[m][s]'), '*go');
	expect(run(se, {})).toEndWith('D');
});

it('macroDefinitionRemoved_throws', ()=> {
	const se = new ScriptEngine(new Script('main', DEF +'[s]'));
	run(se, {});
	se.switchScript(new Script('main', '*go\n[m][s]'), '*go');
	expect(()=> run(se, {})).toThrow('定義が見つかりません');
});
