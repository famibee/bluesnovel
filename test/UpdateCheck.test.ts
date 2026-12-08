// bunの型では .rejects・.resolves の戻り値がPromiseでないが、実際は await が要る
/* eslint-disable @typescript-eslint/await-thenable */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [update_check]の実処理（本家 SysApp.ts:306）。IPC呼び出しを依存注入にしたUpdateCheck.tsを
//	単体で叩く。app.ts（electron専用でwindowを参照するためbun testから読めない）は結線するだけ

import {updateCheck, type T_UpdateCheckDeps, type T_MessageBoxOptions} from '../src/UpdateCheck';

import {afterEach, expect, it, mock, spyOn} from 'bun:test';

// 異常系テストでは UpdateCheck.ts が本番向けに console.error を出す。テスト出力が実エラーと
//	紛らわしいので握り潰し、代わりに「出たこと」を expect で確かめる
// 既定のfetchAbが返す4バイトの0のsha512（base64）
const SHA4 = '7C1XaR2bLUAYKsVlAyBUt9eEupaxi8tb4LtOcOP7BB7/WCyK9m7lAlZTnyGB1/nlNifAGJ2n51pNXvEOqTsgsw==';

function muteErr() {return spyOn(console, 'error').mockImplementation(()=> { /* 何もしない */ })}
afterEach(()=> {mock.restore()});


function mkDeps(over: Partial<T_UpdateCheckDeps> = {}): T_UpdateCheckDeps & {
	aFetchText	: string[];
	aFetchAb	: string[];
	aWriteFile	: {path: string; len: number}[];
	aMbo		: T_MessageBoxOptions[];
	aNavigateTo	: string[];
} {
	const aFetchText: string[] = [];
	const aFetchAb: string[] = [];
	const aWriteFile: {path: string; len: number}[] = [];
	const aMbo: T_MessageBoxOptions[] = [];
	const aNavigateTo: string[] = [];
	const {
		fetchText	: fetchTextImpl	= ()=> Promise.resolve({ok: false, txt: ''}),
		fetchAb		: fetchAbImpl	= ()=> Promise.resolve({ok: true, ab: new ArrayBuffer(4)}),
		showMessageBox	: showMessageBoxImpl	= ()=> Promise.resolve({response: 0}),
		existsSync	: existsSyncImpl	= ()=> Promise.resolve(false),	// 既定：upd_url.json 無し
		readFile	: readFileImpl	= ()=> Promise.resolve(''),
		dec		: decImpl	= (_ext, tx)=> Promise.resolve(tx),
		...restOver
	} = over;
	return {
		aFetchText, aFetchAb, aWriteFile, aMbo, aNavigateTo,
		fetchText	: async u=> {aFetchText.push(u); return fetchTextImpl(u)},
		fetchAb		: async u=> {aFetchAb.push(u); return fetchAbImpl(u)},
		writeFile	: (path, data)=> {aWriteFile.push({path, len: data.byteLength}); return Promise.resolve()},
		showMessageBox	: async o=> {aMbo.push(structuredClone(o)); return showMessageBoxImpl(o)},
		existsSync	: existsSyncImpl,
		readFile	: readFileImpl,
		dec		: decImpl,
		userDataDir	: '/userdata/',
		downloadsDir	: '/downloads',
		appVersion	: '1.0.0',
		platform	: 'darwin',
		arch		: 'arm64',
		iconPath	: '/app/doc/icon.png',
		bookTitle	: 'テスト作品',
		homepage	: '',
		pubUrl		: '',
		navigateTo	: url=> {aNavigateTo.push(url)},
		isMac		: true,
		debugLog	: false,
		...restOver,
	};
}

const IDX_JSON_MATCH = JSON.stringify({
	version	: '2.0.0',
	name	: 'test',
	darwin_arm64	: {path: 'app-2.0.0-arm64.dmg', size: 123, sha512: SHA4, cn: 'CN=abc'},
});

it('_index.jsonが取れて自機種向けファイルがあれば、確認→ダウンロード→完了の順に進む', async ()=> {
	const deps = mkDeps({
		fetchText: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchText).toEqual(['https://example.com/upd/_index.json']);
	expect(deps.aFetchAb).toEqual(['https://example.com/upd/darwin_arm64-CN=abc']);
	expect(deps.aWriteFile).toEqual([{path: '/downloads/app-2.0.0-arm64.dmg', len: 4}]);
	// 1回目：更新確認ダイアログ（OK/Cancel）、2回目：完了ダイアログ（OKのみ）
	expect(deps.aMbo.length).toBe(2);
	expect(deps.aMbo[0]?.buttons).toEqual(['OK', 'Cancel']);
	expect(deps.aMbo[1]?.buttons).toEqual(['OK']);
});

it('ダウンロードした中身がsha512と違えば、保存せず例外にし、完了とも表示しない', async ()=> {
	const bad = IDX_JSON_MATCH.replace(SHA4, SHA4.slice(0, -4) +'AAAA');
	const deps = mkDeps({fetchText: _u=> Promise.resolve({ok: true, txt: bad})});
	await expect(updateCheck('https://example.com/upd/', deps)).rejects.toMatch(/sha512.*file=app-2\.0\.0-arm64\.dmg/);

	expect(deps.aWriteFile).toEqual([]);
	expect(deps.aMbo.length).toBe(1);	// 更新確認だけ。完了ダイアログは出ない
});

it('.ymlにsha512が無ければ、ダウンロードせず例外にする', async ()=> {
	const deps = mkDeps({
		fetchText: u=> Promise.resolve(u.endsWith('_index.json') ? {ok: false, txt: ''} : {ok: true, txt: 'version: 3.0.0\npath: app-3.0.0-arm64.dmg\n'}),
	});
	await expect(updateCheck('https://example.com/upd/', deps)).rejects.toMatch(/sha512/);
	expect(deps.aFetchAb).toEqual([]);
});

it('バージョンが同じなら何もしない', async ()=> {
	const deps = mkDeps({
		appVersion	: '2.0.0',
		fetchText	: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchAb).toEqual([]);
	expect(deps.aWriteFile).toEqual([]);
	expect(deps.aMbo).toEqual([]);
});

it('確認ダイアログでCancelされたらダウンロードしない', async ()=> {
	const deps = mkDeps({
		fetchText		: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
		showMessageBox	: _o=> Promise.resolve({response: 1}),	// Cancel
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchAb).toEqual([]);
	expect(deps.aWriteFile).toEqual([]);
});

it('自機種向けファイルが無ければ同OSの全ファイルをまとめてダウンロード確認する', async ()=> {
	const idx = JSON.stringify({
		version	: '2.0.0',
		name	: 'test',
		darwin_x64	: {path: 'app-2.0.0-x64.dmg', size: 1, sha512: SHA4, cn: 'CN=a'},
		win32_x64	: {path: 'app-2.0.0-win.exe', size: 1, sha512: SHA4, cn: 'CN=b'},
	});
	const deps = mkDeps({
		fetchText: _u=> Promise.resolve({ok: true, txt: idx}),
	});
	await updateCheck('https://example.com/upd/', deps);

	// darwin_x64だけが同OS対象（win32_x64は除外）
	expect(deps.aFetchAb).toEqual(['https://example.com/upd/darwin_x64-CN=a']);
	expect(deps.aWriteFile).toEqual([{path: '/downloads/app-2.0.0-x64.dmg', len: 4}]);
	// 1回目：更新確認、2回目：機種不一致の一覧確認、3回目：完了
	expect(deps.aMbo.length).toBe(3);
});

it('_index.jsonが無ければ.ymlへフォールバックする（Mac版はlatest-mac.yml）', async ()=> {
	const yml = `version: 3.0.0\npath: app-3.0.0-arm64.dmg\nsha512: ${SHA4}\n`;
	const deps = mkDeps({
		fetchText: u=> Promise.resolve(u.endsWith('_index.json')
			? {ok: false, txt: ''}
			: {ok: true, txt: yml}),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchText).toEqual([
		'https://example.com/upd/_index.json',
		'https://example.com/upd/latest-mac.yml',
	]);
	expect(deps.aFetchAb).toEqual(['https://example.com/upd/app-3.0.0-arm64-arm64.dmg']);
});

it('.ymlもMac以外ならlatest.ymlを見る', async ()=> {
	const yml = `version: 3.0.0\npath: app-3.0.0.exe\nsha512: ${SHA4}\n`;
	const deps = mkDeps({
		isMac		: false,
		platform	: 'win32',
		arch		: 'x64',
		fetchText	: u=> Promise.resolve(u.endsWith('_index.json')
			? {ok: false, txt: ''}
			: {ok: true, txt: yml}),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchText).toContain('https://example.com/upd/latest.yml');
});

it('.ymlも無ければdebugLogがfalseなら黙って終わる', async ()=> {
	const deps = mkDeps({
		fetchText: ()=> Promise.resolve({ok: false, txt: ''}),
	});
	await updateCheck('https://example.com/upd/', deps);	// throwしない
	expect(deps.aMbo).toEqual([]);
});

it('.ymlも無くdebugLogがtrueならthrowする', async ()=> {
	const deps = mkDeps({
		debugLog	: true,
		fetchText	: ()=> Promise.resolve({ok: false, txt: ''}),
	});
	await expect(updateCheck('https://example.com/upd/', deps)).rejects.toBe('[update_check] .ymlが見つかりません');
});

it('upd_url.jsonがあればシナリオ指定のurlより優先して使う', async ()=> {
	const deps = mkDeps({
		fetchText	: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
		existsSync	: _p=> Promise.resolve(true),
		readFile	: _p=> Promise.resolve(JSON.stringify({url: 'https://override.example.com/upd/'})),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchText).toEqual(['https://override.example.com/upd/_index.json']);
	expect(deps.aFetchAb).toEqual(['https://override.example.com/upd/darwin_arm64-CN=abc']);
});

it('upd_url.jsonのurlが末尾/無しなら不正として既定urlへフォールバックする', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText	: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
		existsSync	: _p=> Promise.resolve(true),
		readFile	: _p=> Promise.resolve(JSON.stringify({url: 'https://override.example.com/upd'})),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchText).toEqual(['https://example.com/upd/_index.json']);
	expect(spyErr).toHaveBeenCalledWith(expect.stringContaining('末尾/が必要'));
});

it('upd_url.jsonが無ければ既定urlのまま進む', async ()=> {
	const deps = mkDeps({
		fetchText	: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
		existsSync	: _p=> Promise.resolve(false),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchText).toEqual(['https://example.com/upd/_index.json']);
});

it('upd_url.jsonの読込・復号に失敗しても既定urlへフォールバックする', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText	: _u=> Promise.resolve({ok: true, txt: IDX_JSON_MATCH}),
		existsSync	: _p=> Promise.resolve(true),
		readFile	: _p=> Promise.reject(new Error('read error')),
	});
	await updateCheck('https://example.com/upd/', deps);	// throwしない

	expect(deps.aFetchText).toEqual(['https://example.com/upd/_index.json']);
	expect(spyErr).toHaveBeenCalledWith(expect.stringContaining('read error'));
});

it('パッチサーバーに接続できない（fetchTextが例外）場合は親切なメッセージのダイアログを1つ出す', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText: ()=> Promise.reject(new TypeError('fetch failed')),
	});
	await updateCheck('https://example.com/upd/', deps);	// throwしない

	expect(deps.aFetchAb).toEqual([]);
	expect(deps.aMbo.length).toBe(1);
	expect(deps.aMbo[0]?.buttons).toEqual(['OK']);
	expect(deps.aMbo[0]?.message).toContain('更新確認に失敗しました');
	expect(spyErr).toHaveBeenCalledWith('[update_check] TypeError: fetch failed');
});

it('パッチサーバーに接続できない場合、homepageがあれば案内文に含める', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText: ()=> Promise.reject(new TypeError('fetch failed')),
		homepage: 'https://example.com/game/',
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aMbo[0]?.detail).toContain('https://example.com/game/');
	expect(spyErr).toHaveBeenCalledWith('[update_check] TypeError: fetch failed');
});

it('パッチサーバーに接続できない場合、pubUrlが無ければサイトを開くか確認しない', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText: ()=> Promise.reject(new TypeError('fetch failed')),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aMbo.length).toBe(1);
	expect(deps.aNavigateTo).toEqual([]);
	expect(spyErr).toHaveBeenCalledWith('[update_check] TypeError: fetch failed');
});

it('パッチサーバーに接続できない場合、pubUrlがあればサイトを開くか確認しOKならnavigateToを呼ぶ', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText: ()=> Promise.reject(new TypeError('fetch failed')),
		pubUrl	: 'https://example.com/publisher/',
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aMbo.length).toBe(2);
	expect(deps.aMbo[1]?.buttons).toEqual(['OK', 'Cancel']);
	expect(deps.aMbo[1]?.message).toBe('出版者サイトを開きますか？');
	expect(deps.aNavigateTo).toEqual(['https://example.com/publisher/']);
	expect(spyErr).toHaveBeenCalledWith('[update_check] TypeError: fetch failed');
});

it('サイトを開くか確認してCancelされたらnavigateToを呼ばない', async ()=> {
	const spyErr = muteErr();
	const deps = mkDeps({
		fetchText: ()=> Promise.reject(new TypeError('fetch failed')),
		pubUrl	: 'https://example.com/publisher/',
		showMessageBox: o=> Promise.resolve({response: o.buttons.length > 1 ? 1 : 0}),	// サイト確認だけCancel
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aNavigateTo).toEqual([]);
	expect(spyErr).toHaveBeenCalledWith('[update_check] TypeError: fetch failed');
});

it('ダウンロードに失敗したら完了と表示しない（機種不一致時）', async ()=> {
	const idx = JSON.stringify({
		version	: '2.0.0',
		name	: 'test',
		darwin_x64	: {path: 'app-2.0.0-x64.dmg', size: 1, sha512: SHA4, cn: 'CN=a'},
	});
	const deps = mkDeps({
		platform	: 'darwin',
		arch		: 'arm64',	// key(darwin_arm64)には無い＝一覧経路
		fetchText	: _u=> Promise.resolve({ok: true, txt: idx}),
		fetchAb		: _u=> Promise.resolve({ok: false, ab: new ArrayBuffer(0)}),
	});
	await expect(updateCheck('https://example.com/upd/', deps)).rejects.toContain('アプリファイルが見つかりません');

	expect(deps.aWriteFile).toEqual([]);
	// 更新確認→一覧確認の2回だけ
	expect(deps.aMbo.length).toBe(2);
});

it('同OSの一覧確認でCancelされたら1つもダウンロードしない', async ()=> {
	const idx = JSON.stringify({
		version	: '2.0.0',
		name	: 'test',
		darwin_x64	: {path: 'app-2.0.0-x64.dmg', size: 1, sha512: SHA4, cn: 'CN=a'},
	});
	const deps = mkDeps({
		fetchText	: _u=> Promise.resolve({ok: true, txt: idx}),
		showMessageBox	: o=> Promise.resolve({response: o.message.startsWith('CPU') ? 1 : 0}),
	});
	await updateCheck('https://example.com/upd/', deps);

	expect(deps.aFetchAb).toEqual([]);
});
