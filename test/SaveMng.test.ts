// bunの型では .rejects の戻り値がPromiseでないが、実際は await が要る
/* eslint-disable @typescript-eslint/await-thenable */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// セーブ層（SaveMng.ts）のうち、ブラウザが要らない部分。
//	永続化の輸送層（storeLoad/storeFlush）は**その場で作る最小の偽物**を挿す（SysBase/SysAppの
//	実装は問わない＝SaveMng自身の振る舞い（キャッシュ・しおり出し入れ・flushの間引き）だけを見る）。
//	localStorageの実キー形式（SysBaseの既定実装）はブラウザが要るのでsave.e2e.ts/sys.e2e.ts側。
//	[export]/[import]はダウンロード・ファイル選択ダイアログが要るのでE2E（save.e2e.ts）側。
//	本家：SysBase.data / SysWeb.flushSub()・initVal()、Variable.ts の setMark/getMark/#copybookmark

import {SaveMng, type T_DATA4VARI_TRANSPORT, type T_MARK, type T_SaveStore} from '../src/ts/SaveMng';

import {beforeEach, expect, it} from 'bun:test';
import {must} from './must';


// storeLoad/storeFlushの偽物。ns別のインメモリ置き場（crypto有無で分ける。SysBaseの
//	実キー分けと同じ意図で、平文と暗号文を取り違えて読む事故を偽物側でも起こさないため）
const hStore: {[ns: string]: T_DATA4VARI_TRANSPORT} = {};
const fakeSys: T_SaveStore = {
	crypto: false,
	enc: tx=> Promise.resolve(tx),
	dec: (_ext, tx)=> Promise.resolve(tx),
	storeLoad: (ns)=> Promise.resolve(hStore[ns] ? structuredClone(hStore[ns]) : undefined),
	storeFlush: (ns, data)=> {hStore[ns] = structuredClone(data); return Promise.resolve()},
};

// crypto:true版。暗号強度はプラグインの責任なので、ここではbase64程度の可逆変換で配線だけ見る。
//	btoa/atobはlatin1専用で日本語（しおりのjson.text等）を扱えないため、UTF-8を通せるBufferで代用
const hStoreCrypto: {[ns: string]: T_DATA4VARI_TRANSPORT} = {};
const fakeSysCrypto: T_SaveStore = {
	crypto: true,
	enc: tx=> Promise.resolve(Buffer.from(tx, 'utf-8').toString('base64')),
	dec: (_ext, tx)=> Promise.resolve(Buffer.from(tx, 'base64').toString('utf-8')),
	storeLoad: (ns)=> Promise.resolve(hStoreCrypto[ns] ? structuredClone(hStoreCrypto[ns]) : undefined),
	storeFlush: (ns, data)=> {hStoreCrypto[ns] = structuredClone(data); return Promise.resolve()},
};

beforeEach(()=> {
	for (const k of Object.keys(hStore)) delete hStore[k];	// eslint-disable-line @typescript-eslint/no-dynamic-delete
	for (const k of Object.keys(hStoreCrypto)) delete hStoreCrypto[k];	// eslint-disable-line @typescript-eslint/no-dynamic-delete
});

function mark(text: string): T_MARK {
	return {hSave: {hp: 80}, sPages: '{"aPage":[[],[]],"foreIdx":0}', aIfStk: [-1], json: {text}};
}


it('load_firstBootWhenEmpty', async ()=> {
	// 保存データが無ければ初回起動（本家 SysWeb.ts:90 の const.sn.isFirstBoot と同じ判定）
	expect(await new SaveMng(fakeSys, 'prj').load()).toBe(true);
});

it('load_notFirstBootAfterFlush', async ()=> {
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	sm.data.sys = {'const.sn.cfg.ns': 'prj'};
	sm.flush();
	await sm.flushed();	// storeFlushは非同期（enc()を挟むため）。着地を待ってから読み戻す

	const sm2 = new SaveMng(fakeSys, 'prj');
	expect(await sm2.load()).toBe(false);
	expect(sm2.data.sys['const.sn.cfg.ns']).toBe('prj');
});

it('flush_beforeLoadDoneDoesNotOverwrite', async ()=> {
	// アプリ版は起動直後にウインドウ位置の通知（ScriptMng.setWinInf）がflush()を呼ぶ。
	//	読み込みの完了前に書くと、空の中身が保存データを上書きして全て失われる
	hStore.prj = {sys: {a: 1}, mark: {'1': mark('x')}, kidoku: {}, storage: {}};
	let release = ()=> { /* 何もしない */ };
	const gate = new Promise<void>(re=> {release = re});
	let cnt = 0;
	const sm = new SaveMng({
		...fakeSys,
		storeLoad: async ns=> {await gate; return fakeSys.storeLoad(ns)},
		storeFlush: (ns, data)=> {++cnt; return fakeSys.storeFlush(ns, data)},
	}, 'prj');
	sm.flush();	// load()を呼ぶ前
	const p = sm.load();
	sm.flush();	// 読み込み中
	await sm.flushed();
	expect(cnt).toBe(0);

	release();
	expect(await p).toBe(false);
	expect(sm.getMark(1)).toBeDefined();
	sm.flush();	// 済んだ後は書ける
	await sm.flushed();
	expect(cnt).toBe(1);
	expect(Object.keys(hStore.prj.mark)).toEqual(['1']);
});

// アプリ版の置き場の偽物（SysApp.userFiles。本家アプリ版と同じく画像は実ファイル）
function fakeFiles(init: {[path: string]: string} = {}) {
	const h = {...init};
	return {h, userFiles: {
		load: ()=> Promise.resolve({...h}),
		put: (path: string, dataUrl: string)=> {h[path] = dataUrl; return Promise.resolve()},
		replace: (all: {[path: string]: string})=> {
			for (const k of Object.keys(h)) delete h[k];	// eslint-disable-line @typescript-eslint/no-dynamic-delete
			Object.assign(h, all);
			return Promise.resolve();
		},
		commit: async ()=> { /* 確定 */ },
		revert: async ()=> { /* 戻す */ },
		copy: (from: string, to: string)=> {
			for (const [k, v] of Object.entries(h)) if (k.startsWith(from +'/')) h[to + k.slice(from.length)] = v;
			return Promise.resolve();
		},
		remove: (dir: string)=> {
			// eslint-disable-next-line @typescript-eslint/no-dynamic-delete -- 名前を鍵にした辞書から消す
			for (const k of Object.keys(h)) if (k.startsWith(dir +'/')) delete h[k];
			return Promise.resolve();
		},
	}};
}

for (const kind of <const>['ファイル', '保存データ']) {
	it(`copyMark_eraseMark_番号のフォルダも複写・削除する（${kind}）`, async ()=> {
		const {h, userFiles} = fakeFiles();
		const sys = kind === 'ファイル' ? {...fakeSys, userFiles} : fakeSys;
		const sm = new SaveMng(sys, 'prj');
		await sm.load();
		sm.putFile('userdata:/1/pic.jpg', 'data:A');
		sm.putFile('userdata:/10/pic.jpg', 'data:B');	// 前方一致で巻き込まない
		sm.setMark(1, mark('x'));
		sm.copyMark(1, 2);
		await sm.flushed();
		expect(sm.getFile('userdata:/2/pic.jpg')).toBe('data:A');

		sm.eraseMark(1);
		await new Promise(r=> setTimeout(r, 600));	// flush()のまとめ書き
		await sm.flushed();
		expect(sm.getFile('userdata:/1/pic.jpg')).toBeUndefined();
		const saved = kind === 'ファイル' ? h : <{[k: string]: string}>must(hStore.prj).storage;
		expect(Object.keys(saved).sort()).toEqual(['userdata:/10/pic.jpg', 'userdata:/2/pic.jpg']);
	});
}

it('userFiles_画像はファイルへ置き保存データには入れない', async ()=> {
	const {h, userFiles} = fakeFiles();
	const sys = {...fakeSys, userFiles};
	const sm = new SaveMng(sys, 'prj');
	await sm.load();
	sm.putFile('userdata:/1/pic.jpg', 'data:image/jpeg;base64,AAAA');
	sm.setMark(1, mark('x'));
	await sm.flushed();
	expect(h['userdata:/1/pic.jpg']).toBe('data:image/jpeg;base64,AAAA');
	expect(must(hStore.prj).storage).toEqual({});

	const sm2 = new SaveMng(sys, 'prj');
	expect(await sm2.load()).toBe(false);
	expect(sm2.getFile('userdata:/1/pic.jpg')).toBe('data:image/jpeg;base64,AAAA');
});

it('userFiles_読めなくてもしおりは残る', async ()=> {
	// ここで投げると呼び出し側は「保存データが壊れている」扱いで初期状態にし、上書きしてしまう
	hStore.prj = {sys: {a: 1}, mark: {'1': mark('x')}, kidoku: {}, storage: {}};
	const sm = new SaveMng({...fakeSys, userFiles: {...fakeFiles().userFiles, load: ()=> Promise.reject(new Error('EACCES'))}}, 'prj');
	const org = console.error;
	console.error = ()=> { /* 想定した知らせ */ };
	try {expect(await sm.load()).toBe(false)}
	finally {console.error = org}
	expect(sm.getMark(1)).toBeDefined();
});

it('load_isPerProject', async ()=> {
	// キーはprj.jsonのsave_nsで分ける＝別プロジェクトのデータは見えない
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	sm.data.sys = {a: 1};
	sm.flush();
	await sm.flushed();

	expect(await new SaveMng(fakeSys, '別プロジェクト').load()).toBe(true);
});

it('file_userdataへ置いて読み返せる', async ()=> {
	// [snapshot fn='userdata:/…']の置き場。値はdata URLのまま持つ
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	expect(sm.getFile('userdata:/777.png')).toBeUndefined();

	sm.putFile('userdata:/777.png', 'data:image/png;base64,AAAA');
	expect(sm.getFile('userdata:/777.png')).toBe('data:image/png;base64,AAAA');
	await sm.flushed();

	// 保存され、次の起動でも読める
	const sm2 = new SaveMng(fakeSys, 'prj');
	await sm2.load();
	expect(sm2.getFile('userdata:/777.png')).toBe('data:image/png;base64,AAAA');
});

it('mark_setGetErase', async ()=> {
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	expect(sm.getMark(1)).toBeUndefined();

	sm.setMark(1, mark('第一章'));
	expect(sm.getMark(1)?.json.text).toBe('第一章');

	sm.eraseMark(1);
	expect(sm.getMark(1)).toBeUndefined();
});

it('mark_copy', async ()=> {
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	sm.setMark(1, mark('第一章'));
	sm.copyMark(1, 2);
	expect(sm.getMark(2)?.json.text).toBe('第一章');
	expect(sm.getMark(1)?.json.text).toBe('第一章');	// 元は残る
});

it('mark_copyFromMissingThrows', async ()=> {
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	expect(()=> sm.copyMark(9, 2)).toThrow('のセーブデータは存在しません');
});

it('mark_survivesReload', async ()=> {
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	sm.setMark(2, mark('第二章'));
	await sm.flushed();

	const sm2 = new SaveMng(fakeSys, 'prj');
	await sm2.load();
	expect(sm2.getMark(2)?.hSave.hp).toBe(80);
	expect(sm2.getMark(2)?.sPages).toBe('{"aPage":[[],[]],"foreIdx":0}');
});

it('bookmarkJson_isSaveAttrsPlusPlace', async ()=> {
	// 組み込み変数 const.sn.bookmark.json の中身（本家 Variable.ts:59 defTmp）。
	//	ロード画面（テンプレの frames/_archive.sn）がこれを読んで枠を並べる
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	expect(sm.bookmarkJson()).toBe('[]');

	sm.setMark(0, mark('序章'));
	sm.setMark(3, mark('第三章'));
	expect(JSON.parse(sm.bookmarkJson())).toEqual([
		{text: '序章', place: 0},
		{text: '第三章', place: 3},
	]);
});

it('bookmarkJson_carriesArbitraryAttrsLikePic', async ()=> {
	// [save pic=…]のサムネイル保存：[save]は本家同様json（=[save]属性）を丸ごと持たせるだけ
	//	（ScriptEngine.ts case 'save'）なので、pic属性名に特別な処理は要らない。
	//	テンプレのframes/_archive.snは[snapshot fn='userdata:/…']で撮った絵のパスをpic属性に
	//	渡し、しおり画面が[lay fn=&pic]で読み返す（#searchPic()のuserdata:分岐、snap.e2e.ts参照）
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	sm.setMark(1, {hSave: {}, sPages: '{"aPage":[[],[]],"foreIdx":0}', aIfStk: [-1],
		json: {text: '一章', pic: 'userdata:/1/pic.jpg'}});
	expect(JSON.parse(sm.bookmarkJson())).toEqual([
		{text: '一章', pic: 'userdata:/1/pic.jpg', place: 1},
	]);
});


// ===== crypto:true（プラグイン注入方式の暗号化） =====
//	暗号強度はプラグイン（本家でいうsnsys_pre）の責任なので、ここではbase64程度の可逆変換で
//	「配線・順序・往復」だけを見る。実アルゴリズムでの検証はE2E側（第4段階、todo.md）

it('crypto_flushEncryptsEachFieldThenLoadDecrypts', async ()=> {
	const sm = new SaveMng(fakeSysCrypto, 'prj');
	await sm.load();
	sm.data.sys = {'const.sn.cfg.ns': 'prj'};
	sm.setMark(1, mark('第一章'));
	await sm.flushed();

	// 輸送層に渡る値は種別ごとに暗号化された文字列（本家 SysWeb.ts:79-88 と同じく丸ごと1本にしない）
	const raw = hStoreCrypto.prj;
	expect(typeof raw?.sys).toBe('string');
	expect(typeof raw?.mark).toBe('string');
	expect(raw?.sys).not.toContain('const.sn.cfg.ns');	// 平文のキー名が漏れていない

	const sm2 = new SaveMng(fakeSysCrypto, 'prj');
	expect(await sm2.load()).toBe(false);
	expect(sm2.data.sys['const.sn.cfg.ns']).toBe('prj');
	expect(sm2.getMark(1)?.json.text).toBe('第一章');
});

it('crypto_offKeepsPlainObjectPayload', async ()=> {
	// crypto:false時は現状どおりオブジェクトのまま（本家データ互換の維持）
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	sm.data.sys = {'const.sn.cfg.ns': 'prj'};
	sm.flush();
	await sm.flushed();

	expect(typeof hStore.prj?.sys).toBe('object');
});

it('crypto_flushesLandInOrder', async ()=> {
	// flush()は500ms以内の連続呼び出しを1回にまとめる（デバウンス、SaveMng.ts:104-115）ため、
	//	2回目以降を反映させるにはタイマー発火を待つ必要がある。直列化（#pWriteのFIFO）が無いと
	//	enc()を挟んだ複数回の書き込みが入れ替わりうるので、最終的に一番新しい値が着地することを見る
	const sm = new SaveMng(fakeSysCrypto, 'prj');
	await sm.load();

	sm.data.sys = {v: 1}; sm.flush();
	sm.data.sys = {v: 2}; sm.flush();
	sm.data.sys = {v: 3}; sm.flush();
	await new Promise(re=> setTimeout(re, 600));
	await sm.flushed();

	const sm2 = new SaveMng(fakeSysCrypto, 'prj');
	await sm2.load();
	expect(sm2.data.sys.v).toBe(3);
}, 2000);

// export()/import()自体（ダウンロード・ファイル選択ダイアログ）はブラウザが要るのでE2E側
//	（save.e2e.ts、todo.mdの第4段階）。ここではSaveMng内の分岐（crypto有無・接頭辞）までを見る

// 本家SKYNovelが書いたしおり（画面はhPages。分家のsPagesが無い）
const honkeMark = <T_MARK><unknown>{hSave: {}, hPages: {}, aIfStk: [-1], json: {text: '本家'}};

it('本家のしおりは一覧に出さず、複写元にもできない（データは残す）', async ()=> {
	hStore.prj = {sys: {}, mark: {'0': mark('a'), '1': honkeMark}, kidoku: {}, storage: {}};
	const sm = new SaveMng(fakeSys, 'prj');
	await sm.load();
	expect((<{place: number}[]>JSON.parse(sm.bookmarkJson())).map(v=> v.place)).toEqual([0]);
	expect(()=> sm.copyMark(1, 0)).toThrow('本家SKYNovel');
	expect(sm.getMark(0)?.json).toEqual(mark('a').json);	// 再開用の枠を壊さない
	expect(sm.getMark(1)).toBeDefined();	// [load]はこれを見て知らせる
});

it('userdata:/の名前は書き方が違っても同じ物（再起動後もアプリ版と同じに読める）', async ()=> {
	// アプリ版は実ファイルから読み直すと'./'や'//'の無い名前になる
	const {h, userFiles} = fakeFiles();
	const sm = new SaveMng({...fakeSys, userFiles}, 'prj');
	await sm.load();
	sm.putFile('userdata:/./1//a.png', 'data:A');
	await sm.flushed();
	expect(Object.keys(h)).toEqual(['userdata:/1/a.png']);
	expect(sm.getFile('userdata:/1/a.png')).toBe('data:A');
	expect(sm.getFile('userdata:/./1/a.png')).toBe('data:A');
});

it('保存先を読めなかった時は、以後何も書かない（読めなかったデータを上書きしない）', async ()=> {
	const aLog: string[] = [];
	const {userFiles} = fakeFiles();
	const sm = new SaveMng({
		...fakeSys,
		userFiles	: {...userFiles, put: ()=> {aLog.push('put'); return Promise.resolve()}, remove: ()=> {aLog.push('remove'); return Promise.resolve()}},
		storeLoad	: ()=> Promise.reject(new Error('控えを作れません')),
		storeFlush	: ()=> {aLog.push('flush'); return Promise.resolve()},
	}, 'prj');
	await expect(sm.load()).rejects.toThrow('控えを作れません');
	sm.data.sys = {a: 1};
	sm.flush();
	sm.putFile('userdata:/1/a.png', 'data:A');
	sm.eraseMark(1);
	await sm.flushed();
	expect(aLog).toEqual([]);
	expect(sm.getFile('userdata:/1/a.png')).toBeUndefined();	// 消した物は手元からも消える
});

it('保存データが無くても、置いてある画像は読む', async ()=> {
	// 壊れたdata.jsonを退避して作り直した直後など
	const {h, userFiles} = fakeFiles();
	h['userdata:/1/a.png'] = 'data:A';
	const sm = new SaveMng({...fakeSys, userFiles, storeLoad: ()=> Promise.resolve(undefined)}, 'prj');
	expect(await sm.load()).toBe(true);
	expect(sm.getFile('userdata:/1/a.png')).toBe('data:A');
});

it('復号できない保存データは、控えてから初期状態で始める', async ()=> {
	const aLog: string[] = [];
	const bad: T_SaveStore = {
		...fakeSys, crypto: true,
		dec			: ()=> Promise.reject(new Error('bad key')),
		storeLoad	: ()=> Promise.resolve({sys: 'x', mark: 'x', kidoku: 'x', storage: 'x'}),
		storeBackup	: ()=> {aLog.push('backup'); return Promise.resolve()},
		storeFlush	: ()=> {aLog.push('flush'); return Promise.resolve()},
	};
	const sm = new SaveMng(bad, 'prj');
	expect(await sm.load()).toBe(true);
	expect(sm.notice).toContain('控え');
	sm.flush();
	await sm.flushed();
	expect(aLog).toEqual(['backup', 'flush']);
});

it('復号できず控えも残せなければ、何も書かない', async ()=> {
	const aLog: string[] = [];
	const sm = new SaveMng({
		...fakeSys, crypto: true,
		dec			: ()=> Promise.reject(new Error('bad key')),
		storeLoad	: ()=> Promise.resolve({sys: 'x', mark: 'x', kidoku: 'x', storage: 'x'}),
		storeBackup	: ()=> Promise.reject(new Error('full')),
		storeFlush	: ()=> {aLog.push('flush'); return Promise.resolve()},
	}, 'prj');
	await expect(sm.load()).rejects.toThrow('full');
	sm.flush();
	await sm.flushed();
	expect(aLog).toEqual([]);
});

it('sys:だけが読めない時は、しおりと既読は残して初回起動扱いにする', async ()=> {
	// web版で sys の値だけが壊れていた場合
	const sm = new SaveMng({...fakeSys, storeLoad: ()=> Promise.resolve({noSys: true, sys: {}, mark: {'1': {hSave: {}, sPages: '{}', aIfStk: [], json: {}}}, kidoku: {}, storage: {}})}, 'prj');
	expect(await sm.load()).toBe(true);
	expect(sm.getMark(1)).toBeDefined();
});

it('importは、画像を書き始める前に呼び側の用意を待つ', async ()=> {
	const aLog: string[] = [];
	const {userFiles} = fakeFiles();
	const sm = new SaveMng({...fakeSys, userFiles: {...userFiles, replace: ()=> {aLog.push('replace'); return Promise.resolve()}}}, 'prj');
	await sm.load();
	await sm.importData({sys: {'const.sn.cfg.ns': 'prj'}, mark: {}, kidoku: {}, storage: {}}, async ()=> {
		await new Promise(r=> setTimeout(r, 10));
		aLog.push('ready');
	});
	expect(aLog).toEqual(['ready', 'replace']);
});

it('importは、保存データを書けなければ画像を戻して失敗にする', async ()=> {
	const aLog: string[] = [];
	const {userFiles} = fakeFiles();
	let full = false;
	const sm = new SaveMng({
		...fakeSys,
		userFiles	: {...userFiles, revert: ()=> {aLog.push('revert'); return Promise.resolve()}, commit: ()=> {aLog.push('commit'); return Promise.resolve()}},
		storeFlush	: ()=> {if (full) throw new Error('full'); aLog.push('flush'); return Promise.resolve()},
	}, 'prj');
	await sm.load();
	const o = ()=> ({sys: {'const.sn.cfg.ns': 'prj'}, mark: {'3': mark('new')}, kidoku: {}, storage: {}});
	full = true;
	const org = console.error;
	console.error = ()=> { /* 想定した知らせ */ };
	try {await expect(sm.importData(o())).rejects.toContain('full')}
	finally {console.error = org}
	expect(aLog).toEqual(['revert']);
	expect(sm.getMark(3)).toBeUndefined();

	full = false;
	aLog.length = 0;
	await sm.importData(o());
	await sm.flushed();
	expect(aLog.slice(0, 2)).toEqual(['flush', 'commit']);
	expect(sm.getMark(3)).toBeDefined();
});

it('importの書き込み中にまとめ書きの時間が来ても、取り込んだ内容が最後に残る', async ()=> {
	let disk = '';
	const sm = new SaveMng({
		...fakeSys,
		userFiles	: {...fakeFiles().userFiles, replace: async ()=> {await new Promise(r=> setTimeout(r, 700))}},
		storeFlush	: (_ns, d)=> {disk = JSON.stringify(d.mark); return Promise.resolve()},
	}, 'prj');
	await sm.load();
	sm.setMark(1, mark('old'));
	sm.flush();	// 500ms後のまとめ書きを予約
	await sm.importData({sys: {'const.sn.cfg.ns': 'prj'}, mark: {'3': mark('new')}, kidoku: {}, storage: {}});
	await sm.flushed();
	expect(Object.keys(<object>JSON.parse(disk))).toEqual(['3']);
});

it('importで画像を戻せなくても、保存データは元へ戻す', async ()=> {
	let disk = '';
	const sm = new SaveMng({
		...fakeSys,
		userFiles	: {...fakeFiles().userFiles, commit: ()=> Promise.reject(new Error('EPERM')), revert: ()=> Promise.reject(new Error('戻せません'))},
		storeFlush	: (_ns, d)=> {disk = JSON.stringify(d.mark); return Promise.resolve()},
	}, 'prj');
	await sm.load();
	sm.setMark(1, mark('old'));
	await expect(sm.importData({sys: {'const.sn.cfg.ns': 'prj'}, mark: {'3': mark('new')}, kidoku: {}, storage: {}})).rejects.toContain('EPERM');
	expect(Object.keys(<object>JSON.parse(disk))).toEqual(['1']);
});

it('importは、中身の欠けたファイルでも落ちない', async ()=> {
	const sm = new SaveMng({...fakeSys}, 'prj');
	await sm.load();
	await expect(sm.importData(<never>{})).rejects.toContain('別のゲーム');
	await expect(sm.importData(<never>null)).rejects.toContain('別のゲーム');

	const o = await sm.importData(<never>{sys: {'const.sn.cfg.ns': 'prj'}});
	expect(o.mark).toEqual({});
	expect(sm.getMark(1)).toBeUndefined();
});

for (const kind of <const>['ファイル', '保存データ']) {
	it(`importは、storageの無いファイルなら手元の画像などを残す（${kind}）`, async ()=> {
		const {h, userFiles} = fakeFiles();
		let disk = '';
		const sm = new SaveMng({
			...fakeSys,
			...kind === 'ファイル' ?{userFiles} :{},
			storeFlush	: (_ns, d)=> {disk = JSON.stringify(d.storage); return Promise.resolve()},
		}, 'prj');
		await sm.load();
		sm.putFile('userdata:/1/pic.jpg', 'data:A');

		await sm.importData(<never>{sys: {'const.sn.cfg.ns': 'prj'}, mark: {}, kidoku: {}});
		await sm.flushed();
		expect(sm.getFile('userdata:/1/pic.jpg')).toBe('data:A');
		if (kind === 'ファイル') expect(Object.values(h)).toEqual(['data:A']);
		else expect(disk).toContain('data:A');
	});
}


// ===== 保存の間引きと、閉じる前の書き切り =====
function creCounting(storeThrottles = false) {
	const aLog: {mark: string[]; sys: unknown; isNow: boolean}[] = [];
	const sys: T_SaveStore = {
		...fakeSys,
		...storeThrottles ?{storeThrottles} :{},
		storeFlush: (_ns, d, isNow)=> {
			aLog.push({mark: Object.keys(d.mark), sys: structuredClone(d.sys), isNow: Boolean(isNow)});
			return Promise.resolve();
		},
	};
	return {aLog, sys};
}
async function creLoaded(storeThrottles = false) {
	const {aLog, sys} = creCounting(storeThrottles);
	const sm = new SaveMng(sys, 'prj');
	await sm.load();
	return {sm, aLog};
}

it('setMark_writesAtOnceEvenWhileThrottled', async ()=> {
	const {sm, aLog} = await creLoaded();
	sm.flush();	// 以後500msは後回し
	sm.setMark(1, mark('a'));
	await sm.flushed();
	expect(aLog.map(o=> o.mark)).toEqual([[], ['1']]);
	expect(must(aLog[1]).isNow).toBe(true);
});

it('setMark_fastReadingIsThrottled', async ()=> {
	const {sm, aLog} = await creLoaded();
	sm.flush();
	sm.setMark(1, mark('a'), false);
	await sm.flushed();
	expect(aLog.length).toBe(1);
	sm.destroy();
});

it('eraseMark_writesAtOnce', async ()=> {
	const {sm, aLog} = await creLoaded();
	sm.setMark(1, mark('a'));
	sm.flush();
	sm.eraseMark(1);
	await sm.flushed();
	expect(aLog.at(-1)).toMatchObject({mark: [], isNow: true});
});

for (const [nm, fnc] of <const>[
	['pagehide', ()=> {globalThis.dispatchEvent(new Event('pagehide'))}],
	['destroy', (sm: SaveMng)=> sm.destroy()],
]) {
	it(`${nm}_writesReserved`, async ()=> {
		const {sm, aLog} = await creLoaded();
		sm.flush();
		sm.data.sys = {a: 1};
		sm.flush();	// 後回し
		await sm.flushed();
		expect(aLog.length).toBe(1);
		fnc(sm);
		await sm.flushed();
		expect(aLog.length).toBe(2);
		expect(must(aLog[1]).sys).toEqual({a: 1});
		sm.destroy();
	});
}

// アプリ版：時間は置かず（mainが間引く）、続けて呼んだ分だけをまとめる
it('storeThrottles_coalescesOnlyWithinSameTurn', async ()=> {
	const {sm, aLog} = await creLoaded(true);
	sm.flush();
	sm.data.sys = {a: 1};
	sm.flush();
	await Promise.resolve();
	await sm.flushed();
	expect(aLog.map(o=> o.sys)).toEqual([{a: 1}]);
	sm.data.sys = {a: 2};
	sm.flush();
	await Promise.resolve();
	await sm.flushed();
	expect(aLog.map(o=> o.sys)).toEqual([{a: 1}, {a: 2}]);
});


// ===== アプリ版の[import]（.spd） =====
async function importSpd(ns: string) {
	const tx = JSON.stringify({sys: {'const.sn.cfg.ns': ns, a: 1}, mark: {}, kidoku: {}});
	const sm = new SaveMng({...fakeSys, playData: {export: async ()=> { /* 何もしない */ }, import: ()=> Promise.resolve({tx, files: {}})}}, 'prj');
	await sm.load();
	return sm.import();
}

// 本家アプリ版が書く.spdは、目印が空
it('importSpd_acceptsEmptyNs', async ()=> {
	expect((await importSpd('')).sys).toEqual({'const.sn.cfg.ns': 'prj', a: 1});
});

it('importSpd_rejectsOtherNs', async ()=> {
	await expect(importSpd('other')).rejects.toContain('別のゲーム');
});
