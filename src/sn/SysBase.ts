/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2018-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import type {T_HPlugin, T_SysBase, T_SysBaseLoadedParams} from './CmnInterface';
import { T_Config, T_SysRoots } from './ConfigBase';
import {CmnLib} from './CmnLib';
import type {T_DATA4VARI_TRANSPORT, T_DATA4VARI_LOADED, T_USER_FILES, T_PLAY_DATA_IO} from '../ts/SaveMng';
import type {ScriptMng} from '../ts/ScriptMng';
import type {Root} from 'react-dom/client';
import store from './localStore';


// React Developer Toolsのインストールを推されるコンソールメッセージを消す
// React Developer Tools拡張機能自体が入っている環境では、__REACT_DEVTOOLS_GLOBAL_HOOK__を
// 拡張機能側がgetterのみで定義済みのことがあり、その場合ここでの代入がTypeErrorになり
// モジュール初期化全体が止まって画面が真っ白になる。拡張機能がフック済みならこの代入は
// 不要なので、失敗は無視してよい。
try {
	Object.assign(window, {__REACT_DEVTOOLS_GLOBAL_HOOK__: {isDisabled: true}});
} catch {/* React Developer Tools拡張機能がフック済み */}

type HSysBaseArg = {
	cur		: string;
	crypto	: boolean;
	dip		: string;
}

const	SN_ID	= 'skynovel';


export class SysBase implements T_SysRoots, T_SysBase {
	constructor(readonly hPlg: T_HPlugin = {}, readonly arg: HSysBaseArg) {}
	// ＵＲＬを開く。アプリ版は既定のブラウザへ渡す（SysApp）
	openURL(url: string) {globalThis.open(url, '_blank')}
	protected async loaded(...[hPlg,]: T_SysBaseLoadedParams) {
		// 暗号化・改竄検査のロジックはコアに持たず、プラグイン（snsys_pre）から注入する
		//	（本家 SysBase.ts:49-50 と同じ扱い。秘匿性のため）。prj.json/path.jsonの読込
		//	（Config.generate、直後）が既にdec()を通るので、それより前に済ませる必要がある
		const pre = hPlg.snsys_pre;
		delete hPlg.snsys_pre;
		await pre?.init({
			// 一般プラグイン向けのフック（addTag/addLayCls/…）はsnsys_preでは使わないため
			//	本家 SysBase.ts:51-64 と同じくno-opで埋める（一般プラグイン向けは#initPlg()で配線済み）
			getInfo		: ()=> ({window: {width: CmnLib.stageW, height: CmnLib.stageH}}),
			addTag		: ()=> { /* empty */ },
			addLayCls	: ()=> { /* empty */ },
			searchPath	: ()=> '',
			getVal		: ()=> undefined,
			resume		: ()=> { /* empty */ },
			render		: ()=> { /* empty */ },
			setDec: f=> {this.dec = f},
			setDecAB: f=> {this.decAB = f},
			setEnc: f=> {this.enc = f},
			getHash: f=> {this.hash = f},
		});

		await this.run();
	}


	cfg: T_Config;
	setMain(cfg: T_Config) {
		this.cfg = cfg;
	}
	scrMng: ScriptMng | undefined;	// E2Eのwindow.__snから覗くためだけに保持（本体は使わない）

	// プロジェクト読み込み失敗時のタイトル表示用（本家 SysBase.ts:477 titleSub）。
	//	通常の[title]タグはstore経由（ScriptMng.ts）でReactのuseTitle()が描画するが、
	//	Config.generate()失敗時はReactツリーがまだ（または既に）存在しないため、
	//	SysWeb側でdocument.titleを直接書き換える手段として使う
	protected titleSub(_txt: string) { /* empty */ }

	// 起動、および SysWeb.runSN() によるプロジェクト切替の両方から呼ばれる（本家 SysBase.run()。
	//	skynovel_esm/src/sn/SysBase.ts:73-89）。2回目以降は前のプロジェクトを完全に畳んでから
	//	作り直す：Reactツリー（#root）・zustandストア・ScriptMngが個別に抱えるタイマー/トゥイーン/
	//	音声はどれもunmountだけでは戻らないため、3つとも明示的に片付ける
	//	（本家は main?.destroy(); main = await Main.generate(this) の一行で済むが、
	//	こちらは唯一のグローバルストアを使い回す都合上これだけの手当てが要る）
	#root: Root | undefined;
	#heStage?: HTMLDivElement;
	protected async run() {
		const [{createRoot}, {initMain}, {Config}, {ScriptMng}, {setFetch, setDecFncs, setSearchPath}, {resetStore}] = await Promise.all([
			import('react-dom/client'),
			import('../components/Main'),
			import('./Config'),
			import('../ts/ScriptMng'),
			import('../ts/Sprite'),
			import('../store/store'),
		]);
		// GrpLayer/TxtLayer（Reactコンポーネント）はsysを持たないので、アニメpngシートの
		//	.json取得・複号だけモジュールレベルで注入する（Sprite.ts参照）
		setFetch((url, init)=> this.fetch(url, init));
		setDecFncs((ext, tx)=> this.dec(ext, tx), ab=> this.decAB(ab), this.arg.crypto);

		if (this.#root) {	// 2回目以降＝プロジェクト切替（前のプロジェクトを畳む）
			this.scrMng?.destroy();
			this.#root.unmount();
			resetStore();
		}

		// React 初期表示
		let cfg: T_Config;
		try {
			cfg = await Config.generate(this);
		} catch (e) {
			// 本家 Main.ts:26-38（Main.generate内のcatch）に相当。本家は「失敗してもMainインスタンスは
			//	必ず返る」設計だが、こちらはrun()自体がConfig.generate()の戻り値をそのまま使うため、
			//	ここで捕まえてearly returnする（前段の畳み込みは既に済んでいるので、失敗時は
			//	「何も表示されていない」状態のまま止まる）
			console.error('SysBase.run err e:%o', e);
			this.titleSub(e instanceof Error ? e.message : String(e));
			return;
		}
		this.setMain(cfg);
		// アニメpngシートの内部参照画像（meta.image）もpath.json解決を経由させる（Sprite.ts参照）。
		//	setFetch/setDecFncsと違いcfg生成後でないと呼べないのでここでまとめて注入する
		setSearchPath((fn, extptn)=> cfg.searchPath(fn, extptn));

		// 初回だけ：ホストHTMLの既存要素があればそれをそのままマウント先にし、無ければdivを新設する。
		//	以後（プロジェクト切替）は同じ要素へ#rootを作り直すだけで、DOMは触らない
		const exist = document.getElementById(SN_ID);
		const he = this.#heStage ??=
			exist instanceof HTMLCanvasElement
				? (()=> {	// sn_gallery index.htmlの<canvas id="skynovel">等、pixi.js時代の名残。
					//	canvasの子要素はHTML仕様上フォールバックコンテンツ扱いで描画されないため、
					//	classを引き継いだdivに差し替えてマウント先にする（本家からの乗り換え試用対応）
					const el = document.createElement('div');
					el.id = SN_ID;
					el.className = exist.className;
					exist.replaceWith(el);
					return el;
				})()
				: <HTMLDivElement | null>exist ?? (()=> {
					const el = document.createElement('div');
					el.id = SN_ID;
					document.body.appendChild(el);
					return el;
				})()
		;
		// bg_colorは生の数値/色名/#RRGGBBのいずれもありうる（T_CFG_RAW.init.bg_color）ので、
		//	String()だけでは数値（例:4231232）がCSSとして無効なまま素通りしてしまっていた
		//	（Config.tsのload()内でCmnLib.bgColorへ変換済み。cssColorOf()参照）。
		//	**埋め込み時（sn_galleryのような既存レイアウトへの差し込み。#skynovelの親がbody直下でない
		//	＝Stage.tsxのisGalleryと同じ判定式）はページ全体の背景色を変えない**：本家はこの黒塗り
		//	自体がSysApp（Electron専用。SysApp.ts:181、固定#000）にしか無くSysWeb（ブラウザ）は
		//	一切行わないが、bluesnovelはWeb/App共通のここへ無条件で書いていたため、sn_gallery等の
		//	埋め込みページでステージ外（サイドメニュー等を含むページ全体）までプロジェクトのbg_colorに
		//	染まってしまっていた（2026-08-24、sn_galleryの3d_base実機比較でページ下部の黒帯として発覚）。
		//	standalone時（#skynovelがbody直下）はウィンドウがステージより大きいときの余白
		//	（レターボックス）をbg_colorで埋めるため、従来通り必要
		if (he.parentElement === document.body) document.body.style.backgroundColor = CmnLib.bgColor;

		const scrMng = new ScriptMng(this);
		this.scrMng = scrMng;	// E2Eのwindow.__snから覗くためだけに保持（本体は使わない）
		await this.#initPlg();
		this.#root = createRoot(he);
		initMain(this.#root, {heStage: he, sys: this, scrMng}, ()=> queueMicrotask(()=> scrMng.load('main')));
	}

	// 一般プラグイン（3D/Live2D系。sn_galleryの3d_layer/cubism3_layer/emote_layer等）の
	//	init()を実際に呼ぶ配線（本家 SysBase.init() 末尾の`hFactoryCls`組み込み登録後の一括実行に相当）。
	//	CmnLib.stageW/Hが確定済み（Config.generate()の後）かつmain.snが動き出す前（initMain()の前）
	//	でなければならない：getInfo()が正しい寸法を返せず、addLayCls登録もmain.sn実行前に済んでいる必要があるため
	#plgInited = false;
	async #initPlg() {
		// プロジェクト切替（run()の2回目以降）では再実行しない。addLayClsのレジストリ（LayCls.ts）は
		//	モジュールレベル＝ページのライフタイムで生きているため、再登録は「すでに定義済み」でthrowする
		if (this.#plgInited) return;
		this.#plgInited = true;
		const aPlg = Object.values(this.hPlg);
		if (aPlg.length === 0) return;

		const [{addLayCls}, {ScriptEngine}] = await Promise.all([import('./LayCls'), import('../ts/ScriptEngine')]);
		await Promise.all(aPlg.map(v=> v.init({
			getInfo		: ()=> ({window: {width: CmnLib.stageW, height: CmnLib.stageH}}),
			// ScriptEngineがタグをswitchで捌く構造のため、hTagのような辞書に直接足す口は無い。
			//	代わりにモジュールレベルのレジストリ（src/sn/PlgTag.ts）へ登録し、ScriptEngine側は
			//	名前の存在だけを見て純粋なままplgTagアクションを返す（実行はScriptMng側が行う）
			addTag		: (name, fnc)=> ScriptEngine.registerPlgTag(name, fnc),
			addLayCls,
			searchPath	: (fn, extptn)=> this.cfg.searchPath(fn, extptn),
			// getVal/resumeはthis.scrMng（プロジェクト切替のたびrun()で差し替わる「今の」インスタンス）
			//	を都度読む必要がある。#initPlgは初回のプラグインinit()にしか呼ばれないため、
			//	ここでscrMngを引数として一度だけクロージャに固定すると、Live2D等モデル読み込みが
			//	重くプロジェクト切替を跨いで完了するプラグインで、resume()が旧プロジェクトの
			//	（既にdestroy済みの）ScriptMngを起こしてしまう（旧#runStep()の残りが新プロジェクトの
			//	サーチパスで動き「画像が見つかりません」エラーになる不具合。sn_gallery
			//	top→live2d prj切替で発覚。TODO.md「prj切替時のrace condition」参照）
			getVal		: (nm, def)=> this.scrMng?.getVal(nm, def) ?? def,
			// resumeはaddLayCls（[lay]のisWait対応）とaddTagの両方が使う共通の再開口。
			//	addTag側はresumePlg()でないと#procingが下りず無視される（ScriptMng.resumePlg()参照）
			resume		: ()=> {this.scrMng?.resumePlg()},
			// pixi.js専用（DisplayObjectのRenderTexture焼き）。bluesnovelはDOMへ直接描くので不要
			render		: ()=> { /* empty */ },
			// snsys_pre専用のフック。一般プラグインからは使わない想定（本家 SysBase.ts:196-200も同じくno-op）
			setDec: ()=> { /* empty */ }, setDecAB: ()=> { /* empty */ },
			setEnc: ()=> { /* empty */ }, getHash: ()=> { /* empty */ },
		})));
	}

	// プロジェクトを止めるだけ（作り直さない。本家 SysBase.stop()：
	//	skynovel_esm/src/sn/SysBase.ts:90-93 main?.destroy(); main = undefined; に相当）。
	//	SysWeb.runSN()と同じ3点（ScriptMngの資源・Reactツリー・ストア）を畳む
	async stop() {
		if (! this.#root) return;

		this.scrMng?.destroy();
		this.#root.unmount();
		this.#root = undefined;
		this.scrMng = undefined;

		const {resetStore} = await import('../store/store');
		resetStore();
	}


	protected $path_downloads	= '';
	get path_downloads() {return this.$path_downloads}
	protected $path_userdata	= '';
	get path_userdata() {return this.$path_userdata}

	dec = (_ext: string, tx: string)=> Promise.resolve(tx);
	decAB = (ab: ArrayBuffer)=> Promise.resolve(ab);
	enc = (tx: string)=> Promise.resolve(tx);
	readonly fetch = (url: string, init?: RequestInit)=> fetch(url, init);
	hash = (_str: string)=> '';

	// userdata:/ の中身の置き場。ブラウザ版は持たず保存データへ入れる（SaveMng）。SysAppが定義する
	readonly userFiles?: T_USER_FILES;
	// [export]/[import]の形式（本家アプリ版の`.spd`）。無ければweb版の`.swpd`。SysAppが定義する
	readonly playData?: T_PLAY_DATA_IO;
	// 保存先が書き込みを間引く（アプリ版のmain側）。SysAppがtrueにする
	readonly storeThrottles?: boolean;

	async outputFile(_path: string, _data: string) { /* SysAppが上書き（debug.dumpHtm用） */ }
	async appendFile(_path: string, _data: string) { /* SysApp/SysWebが上書き（本家 SysBase.ts:583） */ }


	// ===== しおり・sys:の永続化（SaveMng.tsが呼ぶ。本家 data/flush()/initVal() 相当） =====
	//	既定はlocalStorage（本家 SysWeb と同じ「skynovel.《ns》 - 《種別》」形式のキー4本。
	//	同じプロジェクトなら本家が書いたデータをそのまま読める）。SysAppがelectron-storeへ上書きする。
	//	暗号化そのものはSaveMng.tsが行う（crypto/enc/dec経由）ので、ここは保存先とキー名だけの責務
	get crypto() {return this.arg.crypto}
	// 保存データの読み込みで利用者へ知らせること（ScriptMngが起動時に表示する）
	storeNotice = '';
	async storeLoad(ns: string): Promise<T_DATA4VARI_LOADED | undefined> {
		// crypto有無で別キーにする（開発中の切り替えで平文を暗号文として読む事故を防ぐ）
		const key = (kind: string)=> `skynovel.${ns} - ${kind}${this.arg.crypto ? '_enc' : ''}`;
		// JSONとして壊れた値はget()がundefinedを返す＝そのまま進むと初期値で上書きするので、控えてから
		const broken = ['sys', 'mark', 'kidoku', 'storage']
			.filter(kind=> localStorage.getItem(key(kind)) !== null && store.get(key(kind)) === undefined);
		if (broken.length > 0) {
			await this.storeBackup(ns, broken);
			this.storeNotice = `保存データ（${broken.join('、')}）が壊れているので控えを残し、読めない分は初期状態にします`;
		}
		const sys = store.get(key('sys')) ?? (broken.includes('sys') ? {} : undefined);
		if (sys === undefined) return undefined;
		// storageのキーが無いのは本家が書いたデータ。こちらが保存するしおりは本家で読めないので、
		//	最初の書き込みの前に一度だけ控えを残す（アプリ版は appMain_cmn の Store）。
		//	控えられなければ投げる＝この起動中は何も書かず（SaveMng #locked）、本家のデータは残る
		if (localStorage.getItem(key('storage')) === null) for (const kind of ['sys', 'mark', 'kidoku']) {
			const v = store.get(key(kind));
			const bak = `${key(kind)}.honke`;
			if (v === undefined || store.get(bak) !== undefined) continue;
			const mes = '本家のデータの控えを作れません（localStorageの空きが足りない可能性があります）';
			try {store.set(bak, v)}
			catch (e) {throw new Error(`${mes} ${String(e)}`, {cause: e})}
			if (store.get(bak) === undefined) throw new Error(mes);
		}

		return {
			...broken.includes('sys') ?{noSys: true} :{},
			sys		: <T_DATA4VARI_TRANSPORT['sys']>sys,
			mark	: <T_DATA4VARI_TRANSPORT['mark']>(store.get(key('mark')) ?? {}),
			kidoku	: <T_DATA4VARI_TRANSPORT['kidoku']>(store.get(key('kidoku')) ?? {}),
			storage	: <T_DATA4VARI_TRANSPORT['storage']>(store.get(key('storage')) ?? {}),
		};
	}
	// eslint-disable-next-line @typescript-eslint/require-await -- 派生側がawaitする。失敗もPromiseで返したいのでasyncのまま
	async storeBackup(ns: string, aKind: readonly string[] = ['sys', 'mark', 'kidoku', 'storage']): Promise<void> {
		// 書かれたままの文字列を写す。前の控えは残す（次の失敗で元のデータが消えないように）
		const id = String(Date.now());
		const aMade: string[] = [];
		try {
			for (const kind of aKind) {
				const k = `skynovel.${ns} - ${kind}${this.arg.crypto ? '_enc' : ''}`;
				const v = localStorage.getItem(k);
				if (v === null) continue;
				// 同じ中身の控えがあれば作らない（起動のたびに空きを減らさない）
				if (Object.keys(localStorage).some(o=> o.startsWith(`${k}.broken.`) && localStorage.getItem(o) === v)) continue;
				localStorage.setItem(`${k}.broken.${id}`, v);	// 書けなければ投げる
				aMade.push(`${k}.broken.${id}`);
			}
		}
		catch (e) {	// 半端な控えは残さない
			for (const k of aMade) localStorage.removeItem(k);
			throw e;
		}
	}
	storeFlush(ns: string, data: T_DATA4VARI_TRANSPORT, _isNow?: boolean): Promise<void> {
		const key = (kind: string)=> `skynovel.${ns} - ${kind}${this.arg.crypto ? '_enc' : ''}`;
		store.set(key('sys'), data.sys);
		store.set(key('mark'), data.mark);
		store.set(key('kidoku'), data.kidoku);
		store.set(key('storage'), data.storage);
		return Promise.resolve();
	}


	// ===== アプリ（Electron）版だけが持つ振る舞い =====
	// 組み込み変数 const.sn.isApp の値（本家 SysBase.ts:35）。SysAppがtrueへ上書きする
	readonly isApp: boolean = false;
	// const.sn.isDebugger。ブラウザ版はlocalhostで開いた時だけtrue（web.ts）
	readonly isDebugger: boolean = false;

	//	**ブラウザ版では何もしない**のが既定（本家 SysBase.ts:446/:495/:496 も同じ形で、
	//	SysApp が上書きする）。ここを口にしておくことで、[close]/[window]/[update_check]は
	//	どちらの版でもシナリオを止めずに素通りする
	close() { /* アプリ版のみ。ブラウザにウインドウを閉じる手段は無い */ }
	window(_o: {centering: boolean; x: number; y: number; w: number; h: number}) { /* アプリ版のみ */ }
	updateCheck(_url: string) { /* アプリ版のみ */ }

	// [snapshot]のネイティブ撮影（本家に無いbluesnovel独自経路）。ScriptMngのDOM→SVG方式に対し、
	//	アプリ版はElectronの画面撮影（窓の実描画。HTMLフレームも写るので、呼び出し側が隠してから呼ぶ）。空文字は「非対応」の意味で、
	//	呼び出し側（ScriptMng #snapshot）がDOM→SVG方式へフォールバックする
	// eslint-disable-next-line @typescript-eslint/require-await -- 派生側がawaitする。失敗もPromiseで返したいのでasyncのまま
	async capturePage(_rect: {x: number; y: number; width: number; height: number}, _outW: number, _outH: number, _mime: string): Promise<string> {return ''}

	// [snapshot]のダウンロード保存（本家 SysApp.ts:611 savePic()）。保存したら true。
	//	false は「非対応」で、呼び出し側（ScriptMng #snapshot）が `<a download>` へフォールバックする（ブラウザ版）。
	//	アプリ版は `<a download>` だと保存先ダイアログが出てしまうので、ダウンロードフォルダへ直接書く
	// eslint-disable-next-line @typescript-eslint/require-await -- 派生側がawaitする。失敗もPromiseで返したいのでasyncのまま
	async savePic(_fn: string, _dataUrl: string): Promise<boolean> {return false}

}
