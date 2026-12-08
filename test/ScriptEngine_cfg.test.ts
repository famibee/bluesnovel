/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// prj.json の init（文字表示の待ち時間の初期値）と debug.token／tag／putCh

import {ScriptEngine} from '../src/ts/ScriptEngine';

import {expect, it} from 'bun:test';

const INIT = {tagch_msecwait: 33, auto_msecpagewait: 1234};
const A_NM = ['sys:sn.tagCh.msecWait', 'sys:sn.tagCh.msecWait_Kidoku', 'sys:sn.auto.msecPageWait', 'sys:sn.auto.msecPageWait_Kidoku'];
const vals = (se: ScriptEngine)=> A_NM.map(nm=> Number(se.getVal(nm)));

it('setCfgInit_setsDefaults', ()=> {
	const se = new ScriptEngine('t1', '');
	se.setCfgInit(INIT);
	expect(vals(se)).toEqual([33, 33, 1234, 1234]);
});

it('setCfgInit_savedValuesWin_andClearsysvarRestoresCfg', ()=> {
	const se = new ScriptEngine('t1', '&sys:sn.tagCh.msecWait = 99\n[l][clearsysvar][s]');
	se.setCfgInit(INIT);
	se.setSys({'sn.auto.msecPageWait': 500});
	se.step();
	expect(vals(se)).toEqual([99, 33, 500, 1234]);
	se.step();
	expect(vals(se)).toEqual([33, 33, 1234, 1234]);
});

// [clearsysvar]の後に書き出すプレイデータにも、別ゲームを見分ける目印が要る
it('setCfgInit_clearsysvarKeepsNs', ()=> {
	const se = new ScriptEngine('t1', '[l][clearsysvar][s]');
	se.setCfgInit(INIT, 'prj');
	se.step();
	expect(se.getVal('sys:const.sn.cfg.ns')).toBe('prj');
	se.step();
	expect(se.getVal('sys:const.sn.cfg.ns')).toBe('prj');
});

function logOf(dbg: {token?: boolean; tag?: boolean; putCh?: boolean}) {
	const a: string[] = [];
	const org = console.log;
	console.log = (s: string)=> {a.push(s)};
	try {
		const se = new ScriptEngine('t1', '[add_lay layer=mes class=txt][current layer=mes]あい[s]');
		se.setDebugLog(dbg);
		se.step();
	}
	finally {console.log = org}
	return a;
}

it('debugLog_offByDefault', ()=> {expect(logOf({})).toEqual([])});

it('debugLog_token_tag_putCh', ()=> {
	expect(logOf({token: true}).filter(s=> s.startsWith('🌱 トークン t1:'))).toHaveLength(4);
	const tag = logOf({tag: true});
	expect(tag).toHaveLength(3);
	expect(tag[0]).toStartWith('🌲 タグ解析 t1:');
	expect(logOf({putCh: true})).toEqual(['🖊 文字表示 text:`あい` name:`mes`']);
});

it('clearsysvar_firesSysTriggers', ()=> {
	// 入れ直しでも全体音量などの代入トリガが走る
	const se = new ScriptEngine('t1', '&sys:sn.sound.global_volume = 0.2\n&sys:const.sn.sound.V9.volume = 0.3\n[l][clearsysvar][s]');
	const a: unknown[] = [];
	se.defSetTrigger('sys:sn.sound.global_volume', v=> a.push(v));
	se.defSetTriggerSoundVol((buf, v)=> a.push(`${buf}:${String(v)}`));
	se.step();
	se.step();
	expect(a).toEqual([0.2, 'V9:0.3', 1, 'BGM:1', 'SE:1', 'SYS:1', 'V9:1']);
});

it('autowc_restoreFromSave', ()=> {
	const src = '[autowc enabled=true text="、。" time="100,200"]\n[s]';
	const se = new ScriptEngine('t1', src);
	se.step();
	const mark = se.nowMarkPart();

	const se2 = new ScriptEngine('t1', src);
	se2.restoreMarkPart(mark);
	expect(se2.nowAutowc()).toEqual({enabled: true, h: {'、': 100, '。': 200}});
});

it('xchgbuf_swapsPlayingFlag', ()=> {
	const se = new ScriptEngine('t1', '[xchgbuf buf=A buf2=B][s]');
	se.setValNochk('tmp:const.sn.sound.A.playing', true);
	se.step();
	expect(se.getVal('tmp:const.sn.sound.A.playing')).toBe(false);
	expect(se.getVal('tmp:const.sn.sound.B.playing')).toBe(true);
});
