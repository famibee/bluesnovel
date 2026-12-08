/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2024-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [update_check]の実処理（本家 SysApp.ts:306 update_check〜:437 #dl_comp()）。
//	IPC呼び出し（fetch/fetchAb/writeFile/showMessageBox）を依存として受け取る形にし、
//	app.ts（electron専用・windowを参照するため bun test から読めない）と切り離してテスト可能にした
//	（Crypto.tsのdecryptPicUrlと同じ流儀）

export type T_UpdateCheckDeps = {
	fetchText	: (url: string)=> Promise<{ok: boolean; txt: string}>;
	fetchAb		: (url: string)=> Promise<{ok: boolean; ab: ArrayBuffer}>;
	writeFile	: (path: string, data: NodeJS.ArrayBufferView)=> Promise<void>;
	showMessageBox	: (o: T_MessageBoxOptions)=> Promise<{response: number}>;
	existsSync	: (path: string)=> Promise<boolean>;
	readFile	: (path: string)=> Promise<string>;
	dec		: (ext: string, tx: string)=> Promise<string>;
	userDataDir	: string;	// 末尾スラッシュ有り
	downloadsDir	: string;	// 末尾スラッシュ無し
	appVersion	: string;
	platform	: string;
	arch		: string;
	iconPath	: string;
	bookTitle	: string;
	homepage	: string;	// package.jsonのhomepage（配布元）。空なら案内文で省く
	pubUrl		: string;	// book.pub_url（出版社URL）。空なら「サイトを開くか」の案内自体を省く
	navigateTo	: (url: string)=> void;	// 出版者サイトを開く（本家 navigate_to＝shell.openExternal相当）
	isMac		: boolean;
	debugLog	: boolean;
};

// userData直下のURL上書きファイル名（本家 SysApp.ts:25 FN_UPD_URL_OVERRIDE）
const FN_UPD_URL_OVERRIDE = 'upd_url.json';

type T_UpdUrlOverride = {url: string};

// electron/rendererのMessageBoxOptionsは今回使うフィールドだけの最小型に絞る
//	（web版ビルドへelectron型を持ち込まないため。app.ts側で実型と互換）
export type T_MessageBoxOptions = {
	title		: string;
	icon		: string;
	buttons		: string[];
	defaultId	: number;
	cancelId	: number;
	message		: string;
	detail?		: string;
};

type T_UpdIdxPkg = {
	path	: string;
	size	: number;
	sha512	: string;
	cn		: string;
};
type T_UpdIdxJson = {
	[key: string]	: T_UpdIdxPkg | string;
	version			: string;
	name			: string;
};

// sha512（_index.json／.ymlどちらにもある）は、保存の前にダウンロードした中身と照合する
//	（本家 v2.5.0 chkSha512.ts と同じ。それ以前の本家は取得だけで照合しておらず、v2.4まで
//	移植元のまま未検証だった）。実行ファイル自体の署名検証はOS側（Gatekeeper／
//	Windows SmartScreen）の領分という判断は変えていない

// ダウンロードしたファイルが、配布側のsha512（base64。electron-builderの形式）と一致するか。
//	不一致なら例外（何を比べたかを含める）。壊れた・すり替えられたファイルを保存しないために、保存の前に呼ぶ
export async function chkSha512(data: ArrayBuffer, expected: string, nm: string) {
	// ymlの値は引用符で囲まれることがある。base64は大文字小文字を区別するので、そのまま比べる
	const exp = expected.trim().replace(/^(['"])(.*)\1$/, '$2');

	const buf = await crypto.subtle.digest('SHA-512', data);
	let bin = '';
	for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b);

	if (btoa(bin) !== exp) throw `[update_check] ダウンロードしたファイルが壊れているか、配布元の指定と一致しません（sha512） file=${nm}`;
}

export async function updateCheck(urlArg: string, deps: T_UpdateCheckDeps): Promise<void> {
	const url = await resolveUpdUrl(urlArg, deps);
	const mbo: T_MessageBoxOptions = {
		title		: 'アプリ更新',
		icon		: deps.iconPath,
		buttons		: ['OK', 'Cancel'],
		defaultId	: 0,
		cancelId	: 1,
		message		: `アプリ【${deps.bookTitle}】に更新があります。\nダウンロードしますか？`,
	};

	let o: {ok: boolean; txt: string};
	try {
		o = await deps.fetchText(url +'_index.json');
	}
	catch (e) {
		// パッチサーバー自体に繋がらない（DNS切れ等で配布元が更新機能を止めている場合が多い）。
		//	従来はここでthrowし呼び出し元（app.ts）がconsole.errorへ流すだけで、配布先の
		//	プレイヤーには「Error invoking remote method 'fetch': …」という生の例外しか見えず
		//	不親切だった（src/docs/TODO.md「過去アプリのケア」参照）。upd_url.jsonでのURL上書きに
		//	気付けるよう案内し、配布元がわかればhomepageも添える
		await connFailed(mbo, deps, e);
		return;
	}
	if (o.ok) await idxjsFound(o.txt, url, mbo, deps);
	else await idxjsNotFound(url, mbo, deps);
}

async function connFailed(mbo: T_MessageBoxOptions, deps: T_UpdateCheckDeps, e: unknown) {
	console.error(`[update_check] ${String(e)}`);
	await deps.showMessageBox({
		...mbo,
		buttons	: ['OK'],
		defaultId	: 0,
		cancelId	: 0,
		message	: `アプリ【${deps.bookTitle}】の更新確認に失敗しました。\n更新サーバーに接続できません。`,
		detail	: '配布元がアップデート機能の提供を終了している可能性があります。'
			+ (deps.homepage ? `\n配布元にお問い合わせください: ${deps.homepage}` : ''),
	});

	// 開いてよいか確認した上でnavigateTo（shell.openExternal相当）に渡す
	// （本家 SysApp.ts #updChkConnFailed と同じ方針）
	if (! deps.pubUrl) return;

	const {response} = await deps.showMessageBox({
		...mbo,
		buttons	: ['OK', 'Cancel'],
		defaultId	: 0,
		cancelId	: 1,
		message	: '出版者サイトを開きますか？',
		detail	: deps.pubUrl,
	});
	if (response > 0) return;

	deps.navigateTo(deps.pubUrl);
}

// userData直下に upd_url.json（暗号化可）があれば、シナリオ指定のurlより優先して使う
//（本家 SysApp.ts:331 #resolveUpdUrl。配布済みアプリのパッチサーバーURLが恒久的に死んだ場合の
// 唯一の変更手段。ファイル形式・配置場所は src/docs/TODO.md 参照）
async function resolveUpdUrl(defaultUrl: string, deps: T_UpdateCheckDeps): Promise<string> {
	const path = deps.userDataDir + FN_UPD_URL_OVERRIDE;
	try {
		if (! await deps.existsSync(path)) return defaultUrl;

		const tx = await deps.readFile(path);
		const {url} = <T_UpdUrlOverride>JSON.parse(await deps.dec('json', tx));
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 外から読むJSONなので、型どおりとは限らない
		if (! url?.endsWith('/')) throw `${FN_UPD_URL_OVERRIDE} の url が不正です（末尾/が必要）`;

		if (deps.debugLog) console.info(`[update_check] ${FN_UPD_URL_OVERRIDE} でURLを上書きしました url=${url}`);
		return url;
	}
	catch (e) {
		console.error(`[update_check] ${FN_UPD_URL_OVERRIDE} 読込失敗、既定URLにフォールバック ${String(e)}`);
		return defaultUrl;
	}
}

async function idxjsFound(txt: string, url: string, mbo: T_MessageBoxOptions, deps: T_UpdateCheckDeps) {
	const oIdx = <T_UpdIdxJson>JSON.parse(txt);
	if (! await dlStart(oIdx.version, mbo, deps)) return;

	const key = deps.platform +'_'+ deps.arch;
	const k = oIdx[key];
	if (k && typeof k === 'object') {
		const {cn, path, sha512} = k;
		await dlApp(url, key +'-'+ cn, path, deps, sha512);
		await dlComp(mbo, deps);
		return;
	}

	let d = '';
	const regOldSameKey = new RegExp('^'+ deps.platform +'_');
	const a = Object.entries(oIdx).flatMap(([nm, v])=> {
		if (typeof v !== 'object' || ! regOldSameKey.test(nm)) return [];
		d += '\n- '+ v.path;
		return [{nm, ...v}];
	});

	mbo.message = `CPU = ${deps.arch}\nに対応するファイルが見つかりません。同じOSのファイルをすべてダウンロードしますか？`;
	mbo.detail = `${String(a.length)} 個ファイルがあります`+ d;
	const {response} = await deps.showMessageBox(mbo);
	if (response > 0) return;

	// ダウンロードは了解を得てから（本家 4c56634）
	const aRes = await Promise.allSettled(a.map(({nm, cn, path, sha512})=> dlApp(url, nm +'-'+ cn, path, deps, sha512)));
	const ng = aRes.find(r=> r.status === 'rejected');
	if (ng) throw ng.reason;
	await dlComp(mbo, deps);
}

async function idxjsNotFound(url: string, mbo: T_MessageBoxOptions, deps: T_UpdateCheckDeps) {
	const o = await deps.fetchText(url +`latest${deps.isMac ?'-mac' :''}.yml`);
	if (! o.ok) {
		if (deps.debugLog) throw '[update_check] .ymlが見つかりません';
		return;
	}
	const sYml = o.txt;
	const mv2 = /version: (.+)/.exec(sYml)?.[1];
	if (! mv2) throw '[update_check] .yml に version が見つかりません';
	if (! await dlStart(mv2, mbo, deps)) return;

	const mp = /path: (.+)/.exec(sYml);
	if (! mp) throw '[update_check] path が見つかりません';
	const [,path] = mp;
	if (! path) throw '[update_check] path が見つかりません.';
	const sha = /sha512: (.+)/.exec(sYml)?.[1];
	if (! sha) throw '[update_check] sha512 が見つかりません';

	// (id)-1.0.0-arm64.dmg
	const [,id, ext] = /(.+)(\.\w+)/.exec(path) ?? ['', '', ''];
	await dlApp(url, id +'-'+ deps.arch + ext, path, deps, sha);
	await dlComp(mbo, deps);
}

async function dlStart(netver: string, mbo: T_MessageBoxOptions, deps: T_UpdateCheckDeps): Promise<boolean> {
	if (netver === deps.appVersion) return false;	// バージョン更新なし

	mbo.detail = `現在 NOW ver ${deps.appVersion}\n新規 NEW ver ${netver}`;
	const {response} = await deps.showMessageBox(mbo);
	return response === 0;
}

// sha：配布側が書いたsha512（base64）。あれば、保存の前に照合する
async function dlApp(url: string, urlApp: string, fn: string, deps: T_UpdateCheckDeps, sha?: string) {
	const o = await deps.fetchAb(url + urlApp);
	if (! o.ok) throw `[update_check] アプリファイルが見つかりません url=${url + urlApp}`;	// 完了と表示しない

	if (sha) await chkSha512(o.ab, sha, fn);
	else console.warn(`[update_check] 配布元にsha512の指定が無く、照合できません file=${fn}`);

	await deps.writeFile(deps.downloadsDir +'/'+ fn, new DataView(o.ab));
}

async function dlComp(mbo: T_MessageBoxOptions, deps: T_UpdateCheckDeps) {
	mbo.buttons.pop();	// 完了報告はCancelを持たない
	mbo.message = `アプリ【${deps.bookTitle}】の更新パッケージを\nダウンロードしました`;
	await deps.showMessageBox(mbo);
}
