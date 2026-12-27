/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2024-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ（Electron）版のレンダラ入口。web.ts（ブラウザ版）と同じ位置づけで、
//	違いは**主処理（appMain）とのやりとりが要る**ぶんだけ。本家 SysApp.ts:47。
//
//	**ウインドウは`inited`を送るまで出てこない**（appMain_cmn がそこで bw.show() する。
//	BrowserWindowは`show: false`で作られる＝位置と大きさが決まるまで見せない作り）。
//	なので loaded() の最後で必ず送る。

import type {T_HPlugin, T_Plugin, T_PluginInitArg, T_SysBaseParams, T_SysBaseLoadedParams} from './sn/CmnInterface';
export type {T_HPlugin, T_Plugin, T_PluginInitArg};
import type {TArg} from './sn/Grammar';
export type {TArg};

import {urlKind} from './urlKind';
import {SysBase} from './sn/SysBase';
import {CmnLib} from './sn/CmnLib';
import type {T_CFG} from './sn/ConfigBase';
import type {TAG_WINDOW, T_CAPTURE_RECT, T_IpcEvents, T_IpcRendererEvent} from './preload';
import type {T_HINFO} from './appMain_cmn';
import {decTransportField, type T_DATA4VARI, type T_DATA4VARI_TRANSPORT} from './ts/SaveMng';
import {updateCheck} from './UpdateCheck';

import {IpcEmitter, IpcListener, waitElectronBridge} from './IpcRenderer';
import type {readFile} from 'fs-extra';
import {PROTOCOL_USERDATA} from './sn/Config';


export class SysApp extends SysBase {
	constructor(...[hPlg = {}, arg = {cur: 'prj/', crypto: false, dip: ''}]: T_SysBaseParams) {	// DOMContentLoaded は呼び出し側でやる
		super(hPlg, arg);
		queueMicrotask(()=> void this.loaded(hPlg, arg));
	}

	override readonly isApp = true;
	override readonly isDebugger = false;	// 本家 SysApp.ts:119
	// window.open()だと、戻る操作もアドレス欄も無いアプリの窓で開くので、ウェブとメールは既定の
	//	ブラウザへ渡す。アプリ内の相対指定のページはそのまま開き、他のスキームは開かない（本家 SysApp navigate_to）
	override openURL(url: string) {
		const kind = urlKind(url);
		if (kind === 'page') super.openURL(url);
		else if (kind === 'os') {
			const s = url.trim();
			void this.#em.invoke('navigate_to', s.startsWith('//') ?'https:'+ s :s)
			.catch((e: unknown)=> console.error(`[navigate_to] ${String(e)}`));
		}
		else throw `開けるのは http・https・mailto と相対指定だけです url:${url}`;
	}

	readonly #em	= new IpcEmitter<T_IpcEvents>;
	readonly #ipc	= new IpcListener<T_IpcRendererEvent>;

	// userdata:/ の中身は本家アプリ版と同じく実ファイル（userData/storage/）。主処理側は appMain_cmn
	override readonly userFiles = {
		load	: async ()=> {
			const h = await this.#em.invoke('userFiles_load');
			return Object.fromEntries(Object.entries(h).map(([fn, v])=> [PROTOCOL_USERDATA + fn, v]));
		},
		put		: async (path: string, dataUrl: string)=> {
			await this.#em.invoke('userFile_put', path.slice(PROTOCOL_USERDATA.length), dataUrl);
		},
		replace	: async (all: {[path: string]: string})=> {
			await this.#em.invoke('userFiles_replace', Object.fromEntries(
				Object.entries(all).map(([path, v])=> [path.slice(PROTOCOL_USERDATA.length), v])));
		},
		commit	: async ()=> {await this.#em.invoke('userFiles_commit')},
		revert	: async ()=> {await this.#em.invoke('userFiles_revert')},
		copy	: async (from: string, to: string)=> {
			await this.#em.invoke('userFiles_copy', from.slice(PROTOCOL_USERDATA.length), to.slice(PROTOCOL_USERDATA.length));
		},
		remove	: async (dir: string)=> {
			await this.#em.invoke('userFiles_remove', dir.slice(PROTOCOL_USERDATA.length));
		},
	};

	// [export]/[import]は本家アプリ版と同じ`.spd`（ダウンロードフォルダへ書き、読むのはダイアログで選ぶ）
	override readonly playData = {
		export	: async (fn: string)=> {await this.#em.invoke('playData_export', fn)},
		import	: async ()=> this.#em.invoke('playData_import'),
	};

	#hInfo	: T_HINFO	= {getAppPath: '', isPackaged: false, downloads: '', userData: '', getVersion: '', homepage: '', env: {}, platform: '', arch: ''};

	protected override async loaded(...[hPlg, arg]: T_SysBaseLoadedParams) {
		// preload（ESM preload＝`preload.mjs`）の `contextBridge` 公開が renderer の
		//	`DOMContentLoaded`→`new SysApp()` に間に合わないことがある（非決定的）。待たずに
		//	下の `#em.invoke` へ入ると `window.electron` undefined で TypeError になり、
		//	loaded() が丸ごと死んで Config 未生成＝`CmnLib.stageW/H` 0 のまま座標計算が全崩壊する
		//	（本文が寄る／システムメニューのボタンが左上で重なる／フレーム入力が効かない）。詳細は IpcRenderer.ts
		await waitElectronBridge();

		// 主処理からアプリの情報を貰う。**Configより先**：`userdata:/`・`downloads:/`の
		//	解決先（Config.searchPath）がこれで決まるため
		const hInfo = this.#hInfo = await this.#em.invoke('getInfo');
		this.$path_downloads	= hInfo.downloads.replaceAll('\\', '/') +'/';
		// デバッグ起動（拡張機能が環境変数を立てる。配布版では無効）。保存先は本家と同じく
		//	プロジェクトの .vscode/ へ（本家 SysApp.ts:60-68,124-126）
		CmnLib.isPackaged = hInfo.isPackaged;
		CmnLib.isDbg = Boolean(hInfo.env.SKYNOVEL_DBG) && ! hInfo.isPackaged;
		this.$path_userdata		= CmnLib.isDbg
			// 本家テンプレのgetAppPathは`…/doc`。分家テンプレはプロジェクトフォルダそのもの
			? hInfo.getAppPath.replaceAll('\\', '/').replace(/\/doc\/?$/, '') +'/.vscode/'
			: hInfo.userData.replaceAll('\\', '/') +'/';

		// 主処理側のconsole出力をこちらへ流す（本家 SysApp.ts:63）
		this.#ipc.on('log', (_e, a)=> console.info('main: %o', a));
		// メニューからのキー操作（テンプレの main.ts が wc.send('fire', …)）。
		//	ブラウザ版に無い経路なので、documentへ流し直してMain.tsxの予約と同じ扱いにする
		this.#ipc.on('fire', (_e, key)=> document.dispatchEvent(
			new KeyboardEvent('keydown', {key, bubbles: true})));
		// ウインドウの移動・リサイズが確定した通知（appMain_cmn #window()）。
		//	同じくdocumentへ流し直し、Main.tsxがscrMng.setWinInf()でsys:へ書き戻す
		this.#ipc.on('save_win_inf', (_e, inf)=> document.dispatchEvent(
			new CustomEvent('sn_win_inf', {detail: inf})));

		await super.loaded(hPlg, arg);	// Config生成・React初期表示（cfg.oCfgはこの後で使える）
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 読み込みに失敗すると設定されない
		if (! this.cfg) {await this.#showLoadErr(); return}

		// **ここでウインドウが出る**。位置・大きさは前回終了時のsys:（無ければ prj.json の
		//	window＝ステージ実寸で中央）。ScriptMng（SaveMng）はまだ通していないので、
		//	storeLoad()を直接呼んで覗く。壊れていても既定（中央）へ逃げるだけでよい
		const {width, height} = this.cfg.oCfg.window;
		let tagW: TAG_WINDOW = {c: true, x: 0, y: 0, w: width, h: height};
		try {
			const d = await this.storeLoad(this.cfg.oCfg.save_ns);
			// SaveMngがまだ無いので、crypto有効時に備え自前で1フィールドだけ復号する
			const sys = await decTransportField<T_DATA4VARI['sys']>(this.dec, d?.sys);
			const x = sys?.['const.sn.nativeWindow.x'];
			const y = sys?.['const.sn.nativeWindow.y'];
			const w = sys?.['const.sn.nativeWindow.w'];
			const h = sys?.['const.sn.nativeWindow.h'];
			if (typeof x === 'number' && typeof y === 'number' && typeof w === 'number' && typeof h === 'number')
				tagW = {c: false, x, y, w, h};
		} catch { /* 読めなければ既定（中央）のまま */ }
		await this.#em.invoke('inited', this.cfg.oCfg, tagW);
	}

	// 読み込みの失敗（改竄・prj.jsonの誤りなど）。ブラウザ版はタブ名に出るが、アプリ版は画面にも
	//	出さないと理由が分からない。`inited`を送らないとウインドウが出ない
	#errLoad = '';
	protected override titleSub(txt: string) {this.#errLoad = document.title = txt}
	async #showLoadErr() {
		const el = document.createElement('div');
		el.id = 'sn_load_err';
		el.textContent = this.#errLoad;
		el.style.cssText = 'position:fixed;inset:0;z-index:2147483647;overflow:auto;padding:1em;'
			+'background:#000;color:#fff;font:16px/1.6 sans-serif;white-space:pre-wrap;user-select:text';
		document.body.appendChild(el);
		const w = 640, h = 480;
		await this.#em.invoke('inited', <T_CFG><unknown>{window: {width: w, height: h}, debug: {devtool: false}}, {c: true, x: 0, y: 0, w, h});
	}

	// ===== アプリ版だけが持つ振る舞い（SysBaseの既定＝no-opを上書き）=====

	override readonly appendFile = (path: string, data: string)=> this.#em.invoke('appendFile', path, data);
	override readonly outputFile = (path: string, data: string)=> this.#em.invoke('outputFile', path, data);

	override close() {void this.#em.invoke('win_close')}

	override window(o: {centering: boolean; x: number; y: number; w: number; h: number}) {
		void this.#em.invoke('window', o.centering, o.x, o.y, o.w, o.h);
	}

	override capturePage(rect: T_CAPTURE_RECT, outW: number, outH: number, mime: string) {
		return this.#em.invoke('capturePage', rect, outW, outH, mime);
	}

	override async savePic(fn: string, dataUrl: string) {
		await this.#em.invoke('savePic', fn, dataUrl);
		return true;
	}

	// 更新チェック（本家 SysApp.ts:306）。ロジック本体（バージョン比較・_index.json/.ymlの
	//	読み分け・ダウンロード）はUpdateCheck.tsへ切り出し、ここはIPC呼び出しの結線だけ持つ
	override updateCheck(url: string) {
		void updateCheck(url, {
			fetchText	: u=> this.#em.invoke('fetch', u),
			fetchAb		: u=> this.#em.invoke('fetchAb', u),
			writeFile	: (path, data)=> this.#em.invoke('writeFile', path, data),
			showMessageBox	: o=> this.#em.invoke('showMessageBox', o),
			existsSync	: path=> this.#em.invoke('existsSync', path),
			readFile	: path=> this.#em.invoke('readFile', path, <Parameters<typeof readFile>[1]><unknown>'utf8'),
			dec		: this.dec,
			userDataDir	: this.$path_userdata,
			downloadsDir	: this.#hInfo.downloads.replaceAll('\\', '/'),
			appVersion	: this.#hInfo.getVersion,
			platform	: this.#hInfo.platform,
			arch		: this.#hInfo.arch,
			// bluesnovelは本家と違いcrypto有無でdocフォルダを分けていない（配布構成が別物のため）
			iconPath	: this.#hInfo.getAppPath.replaceAll('\\', '/') +'/doc/icon.png',
			bookTitle	: this.cfg.oCfg.book.title,
			homepage	: this.#hInfo.homepage,
			pubUrl		: this.cfg.oCfg.book.pub_url,
			navigateTo	: url=> {
				void this.#em.invoke('navigate_to', url)
				.catch((e: unknown)=> console.error(`[update_check] ${String(e)}`));
			},
			isMac		: CmnLib.isMac,
			debugLog	: CmnLib.debugLog,
		}).catch((e: unknown)=> console.error(`[update_check] ${String(e)}`));
	}

	// しおり・sys:の永続化先をelectron-store（本家と同じ userData/storage/data.json。
	//	暗号化構成は data_.json。本家 SysApp.ts:173-177。ただし暗号はelectron-storeの
	//	encryptionKeyでなくenc()）へ。SysBaseの既定は
	//	localStorageで、アプリを消すと消えてしまうため（todo.md）。sys/mark/kidoku/storageを
	//	分けず**1つのJSONブロックとしてまるごと**保存する（appMain_cmn.tsの`flush`ハンドラが
	//	store全体を置き換える作りに合わせた。ブラウザ版の4キー分割はSysWeb側の互換用途なので触らない）
	override async storeLoad(_ns: string): Promise<T_DATA4VARI_TRANSPORT | undefined> {
		const bak = await this.#em.invoke('Store', {
			cwd	: this.$path_userdata +'storage',
			name: this.arg.crypto ?'data_' :'data',
		});
		if (bak) {
			this.storeNotice = `保存データを読めないため ${bak} へ退避し、初期状態から始めます`;
			console.error(this.storeNotice);
		}
		if (await this.#em.invoke('Store_isEmpty')) return undefined;

		const d = await this.#em.invoke('Store_get');
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 保存ファイルは欠けていることがある
		return {sys: d.sys ?? {}, mark: d.mark ?? {}, kidoku: d.kidoku ?? {}, storage: d.storage ?? {}};
	}
	override async storeBackup(_ns: string): Promise<void> {
		await this.#em.invoke('Store_backup');
	}
	// 間引きはmain側（SaveThrottle）。こちらで後回しにすると、閉じた時に失われる
	override readonly storeThrottles = true;
	override async storeFlush(_ns: string, data: T_DATA4VARI_TRANSPORT, isNow?: boolean): Promise<void> {
		await this.#em.invoke('flush', data, isNow);
	}

}
