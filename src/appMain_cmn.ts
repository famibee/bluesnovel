/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2025-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import type {SAVE_WIN_INF, TAG_WINDOW, T_CAPTURE_RECT} from './preload';
import type {T_CFG} from './sn/ConfigBase';
import {isUnderDir} from './isUnderDir';
import type {T_DATA4VARI_TRANSPORT} from './ts/SaveMng';

import type {BrowserWindow, MessageBoxOptions, OpenDialogOptions, Size} from 'electron/main';
import {app, dialog, nativeImage, screen, shell} from 'electron';

// **fs-extraはCommonJS**。バンドルしていた頃は名前付きimportでも通ったが、
//	dist_appで外部化した（＝実行時にnodeのESMローダが読む）ので**デフォルトimportから展開する**。
//	名前付きimportだと `SyntaxError: Named export 'appendFile' not found` で主処理ごと落ちる
import fse from 'fs-extra';
import type {WriteFileOptions} from 'fs-extra';
const {appendFile, copy, ensureFile, existsSync, outputFile, remove, writeFile, readFile} = fse;
import Store from 'electron-store';
import {copyFileSync, cpSync, renameSync, rmSync} from 'node:fs';
import {basename, dirname, join} from 'node:path';
import {SaveThrottle} from './SaveThrottle';
import {readPlayData, zipSave} from './SaveZip';
import {UserFiles} from './UserFiles';


export	type	T_ipc_appMain_cmn = {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-redundant-type-constituents
	handle(channel: string, listener: (e: unknown, ...args: any[])=> any | Promise<any>): void;

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	on(channel: string, listener: (e: unknown, ...args: any[]) => void): void;

	// dispose(): void;
}


export	type	T_HINFO	= {
	getAppPath	: string;
	isPackaged	: boolean;
	downloads	: string;
	userData	: string;
	getVersion	: string;
	homepage	: string;	// package.jsonのhomepage（update_check失敗時の案内表示に使う。空なら未設定）
	env			: {
		SKYNOVEL_DBG?	: string;
		SKYNOVEL_PORT?	: string;
	};
	platform	: string;
	arch		: string;
}


// 純粋クラスの世界
// appMain.ts は cjs / esm 別の処理を残したものになる
export class appMain_cmn {
	static	init(ipc: T_ipc_appMain_cmn) {
		appMain_cmn.#ipc = ipc;

		Store.initRenderer();
	}
	static	#ipc: T_ipc_appMain_cmn;


	readonly	#isWin;	// import {os} from 'platform'; は動作しない

	readonly	#hInfo	: T_HINFO = {
		getAppPath	: app.getAppPath(),
		isPackaged	: app.isPackaged,
		downloads	: app.getPath('downloads'),
		userData	: app.getPath('userData'),
		getVersion	: '',	// constructor で
		homepage	: '',	// constructor で
		// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any, no-process-env
		env			: <any>{...process.env},
		platform	: process.platform,
		arch		: process.arch,
	};
	#winX	= 0;
	#winY	= 0;
	#csW	= 0;
	#csH	= 0;


	constructor(protected readonly bw: BrowserWindow, readonly version: string, homepage = '') {
		const ipc = appMain_cmn.#ipc;
		this.#isWin = process.platform === 'win32';


		bw.webContents.on('devtools-opened', ()=> this.#evDevtoolsOpened());
		ipc.handle('openDevTools', ()=> bw.webContents.openDevTools());

		this.#hInfo.getVersion = version;
		this.#hInfo.homepage = homepage;
		ipc.handle('getInfo', ()=> this.#hInfo);
		ipc.handle('inited', (_, c: T_CFG, tagW: TAG_WINDOW)=> this.#inited(c, tagW));


		// === vite-electron 用コード ===
		ipc.handle('fetch', async (_, url: string)=> {
			const o = await fetch(url, {cache: 'no-store'});
			return {
				ok	: o.ok,
				txt	: await o.text(),
			};
		});
		ipc.handle('fetchAb', async (_, url: string)=> {
			const o = await fetch(url, {cache: 'no-store'});
			return {
				ok	: o.ok,
				ab	: await o.arrayBuffer(),
			};
		});


		ipc.handle('existsSync', (_, path: string)=> existsSync(path));
		ipc.handle('copy', (_, path_from: string, path_to: string)=> copy(path_from, path_to));
		ipc.handle('remove', (_, path: string)=> remove(path));
		ipc.handle('ensureFile', (_, path: string)=> ensureFile(path));

		// === vite-electron 用コード ===
		ipc.handle('readFile', (_, path: string, encoding: Parameters<typeof readFile>[1])=> readFile(path, encoding));
		ipc.handle('writeFile', (_, path: string, data: string | NodeJS.ArrayBufferView, o?: WriteFileOptions)=> writeFile(path, data, o));
		ipc.handle('appendFile', (_, path: string, data: string | Uint8Array)=> appendFile(path, data).catch((e: unknown)=> console.error(e)));
		ipc.handle('outputFile', (_, path: string, data: string | NodeJS.ArrayBufferView)=> outputFile(path, data).catch((e: unknown)=> console.error(e)));

		ipc.handle('win_close', ()=> bw.close());
		ipc.handle('win_setTitle', (_, title: string)=> bw.setTitle(title));

		ipc.handle('showMessageBox', (_, o: MessageBoxOptions)=> dialog.showMessageBox(bw, o));
		ipc.handle('showOpenDialog', (_, o: OpenDialogOptions)=> dialog.showOpenDialog(bw, o));

		// [snapshot]のネイティブ撮影（本家に無いbluesnovel独自経路。SysBase.capturePage参照）。
		//	素朴な撮影（全レイヤ・表ページ・背景色未指定）のときだけScriptMngがここを呼ぶ。
		//	ウインドウの実描画をそのまま撮る（呼び出し側が、iframe＝[add_frame]を隠してから呼ぶ。
		//	隠さないと、しおりのサムネイルにフレーム製のセーブ画面自身が写る）。
		//	webContents.capturePage() は、直前にDOMを変えても反映前の合成済み画面を撮ることがあるので、
		//	描画の反映を待ってから撮る DevTools プロトコルの Page.captureScreenshot を使う。
		//	使えない時（すでに別の呼び出し元がデバッガを使っているなど）は capturePage() に戻す。
		//	応答が返らない時（窓の最小化など）に備え、各経路を3秒で区切る（返らないと[snapshot]が止まったままになる）
		const bounded = async <T>(p: Promise<T>, what: string)=> {
			let tm: ReturnType<typeof setTimeout> | undefined;
			return Promise.race([
				p,
				new Promise<never>((_, rej)=> {tm = setTimeout(()=> rej(new Error(`${what}が時間内に返りません`)), 3000)}),
			]).finally(()=> clearTimeout(tm));
		};
		// 撮影結果の受け渡し形式は出力形式で決める。無指定の PNG は撮影が遅い。
		//	png で出す時は劣化しない PNG のまま圧縮を軽くし、jpeg で出す時は JPEG で受けて速くする
		const capture1 = async (rect: T_CAPTURE_RECT, mime: string)=> {
			const opt = mime === 'image/jpeg'
				? {format: 'jpeg', quality: 100}
				: {format: 'png', optimizeForSpeed: true};
			const wc = bw.webContents;
			if (wc.debugger.isAttached()) {
				console.error('capturePage: すでにデバッガが使われているので capturePage() で撮ります');
				return bounded(wc.capturePage(rect), 'capturePage()');
			}

			try {wc.debugger.attach('1.3')}
			catch (e) {
				console.error(`capturePage: デバッガを使えないので capturePage() で撮ります ${String(e)}`);
				return bounded(wc.capturePage(rect), 'capturePage()');
			}
			try {
				const {data} = await bounded(<Promise<{data: string}>>wc.debugger.sendCommand('Page.captureScreenshot', {
					...opt, fromSurface: true,
					clip: {x: rect.x, y: rect.y, width: rect.width, height: rect.height, scale: 1},
				}), 'Page.captureScreenshot');
				return nativeImage.createFromBuffer(Buffer.from(data, 'base64'));
			}
			catch (e) {
				console.error(`capturePage: Page.captureScreenshot に失敗したので capturePage() で撮ります ${String(e)}`);
				return await bounded(wc.capturePage(rect), 'capturePage()');
			}
			finally {
				// 撮れた画像を、後始末の失敗で捨てない
				try {wc.debugger.detach()} catch {/* 既に切れている */}
			}
		};
		// 撮影は1つずつ順に行う。重なると、後の呼び出しが「デバッガ使用中」と見て、
		//	反映前の画面を撮りうる capturePage() へ回ってしまう
		let qCapture: Promise<unknown> = Promise.resolve();
		const capture = (rect: T_CAPTURE_RECT, mime: string)=> {
			const p = qCapture.then(()=> capture1(rect, mime), ()=> capture1(rect, mime));
			qCapture = p.catch(()=> {/* 次の撮影へ影響させない */});
			return p;
		};
		ipc.handle('capturePage', async (_, rect: T_CAPTURE_RECT, outW: number, outH: number, mime: string)=> {
			const ni = await capture(rect, mime);
			if (ni.isEmpty()) throw new Error('撮影した画像が空です');	// 空の画像を保存しない

			const c = ni.resize({width: outW, height: outH, quality: 'best'});
			return mime === 'image/jpeg'
				? `data:image/jpeg;base64,${c.toJPEG(80).toString('base64')}`
				: c.toDataURL();
		});
		// [snapshot]のダウンロード保存（本家 SysApp.ts:611 savePic()）。ダウンロードフォルダへ直接書く。
		//	`<a download>` だとElectronの既定動作で「保存先を選ぶダイアログ」が出てしまう（ウインドウが
		//	隠れていると見えず、一時ファイルのまま完成しない）。fn はシナリオの指定なので、
		//	フォルダの外へ出る名前（`..`・絶対パス）は断る
		ipc.handle('savePic', async (_, fn: string, dataUrl: string)=> {
			const dir = app.getPath('downloads');
			const path = join(dir, fn);
			if (! isUnderDir(dir, path)) throw new Error(`ダウンロードフォルダの外は指定できません fn:${fn}`);

			await ensureFile(path);
			await writeFile(path, Buffer.from(dataUrl.slice(dataUrl.indexOf(',') +1), 'base64'));
		});
		// OSへ渡すのはウェブとメールだけ。他のスキームは、手元のプログラムを起動できてしまう
		ipc.handle('navigate_to', async (_, url: string)=> {
			const {protocol, href} = new URL(url);
			if (! ['http:', 'https:', 'mailto:'].includes(protocol)) throw new Error(`開けないURLです url:${url}`);

			await shell.openExternal(href);
		});


		let	st: Store<T_DATA4VARI_TRANSPORT>;
		let	ud: UserFiles;	// userdata:/ の中身は保存データと同じフォルダ
		const th = new SaveThrottle<T_DATA4VARI_TRANSPORT>(o=> {st.store = o});
		// テンプレのclose（app.exit()）より先に登録されるので、後回しの分をここで書き切れる
		bw.on('close', th.flush);
		ipc.handle('Store', (_, o: {cwd: string; name: string})=> {
			th.flush();	// 開き直す前に、後回しの分を元の保存先へ
			const open = ()=> {
				const s = new Store<T_DATA4VARI_TRANSPORT>(o);
				// storageが無いのは本家が書いたデータ。こちらが保存するしおりは本家で読めないので、
				//	最初の書き込みの前に一度だけ控えを残す。**控えられなければst・udを用意しない**
				//	（以後の書き込みが失敗し、本家のデータは残る）
				if (s.size > 0 && ! s.has('storage')) backup();
				return s;
			};
			// サムネイル等も同じ名前へ上書きするので、保存データのフォルダごと隣へ一度だけ写す
			const backup = ()=> {
				const to = `${o.cwd}.honke-${o.name}`;
				if (existsSync(to)) return;
				rmSync(`${to}.tmp`, {recursive: true, force: true});	// 前回の写しかけ
				cpSync(o.cwd, `${to}.tmp`, {recursive: true});
				renameSync(`${to}.tmp`, to);
			};
			const ready = (s: Store<T_DATA4VARI_TRANSPORT>)=> {st = s; ud = new UserFiles(o.cwd)};
			try {ready(open()); return ''}	// return必要、Storeをcloneしてしまうので
			catch (e) {
				if (! (e instanceof SyntaxError)) throw e;
				// 読めない中身（壊れた物や、鍵が違う本家の暗号化データ）。そのままだと以後ずっと
				//	保存できないので、消さずに脇へ退けて作り直す
				backup();	// 本家の暗号化アプリ版もここへ来るので、画像も先に写す（写せなければ投げて何も書かない）
				const bak = `${o.name}.json.${String(Date.now())}.bak`;
				renameSync(`${o.cwd}/${o.name}.json`, `${o.cwd}/${bak}`);
				console.error('Store read failed:', e);
				ready(new Store<T_DATA4VARI_TRANSPORT>(o));
				return bak;
			}
		});
		ipc.handle('flush', (_, o: T_DATA4VARI_TRANSPORT, isNow?: boolean)=> th.put(o, isNow));
		ipc.handle('Store_isEmpty', ()=> {th.flush(); return st.size === 0});
		ipc.handle('Store_get', ()=> {th.flush(); return st.store});
		ipc.handle('Store_backup', ()=> {th.flush(); copyFileSync(st.path, `${st.path}.${String(Date.now())}.broken.bak`)});

		ipc.handle('userFiles_load', ()=> ud.load());
		ipc.handle('userFile_put', (_, fn: string, dataUrl: string)=> ud.put(fn, dataUrl));
		ipc.handle('userFiles_replace', (_, all: {[fn: string]: string})=> ud.replace(all));
		ipc.handle('userFiles_commit', ()=> ud.commit());
		ipc.handle('userFiles_revert', ()=> ud.revert());
		ipc.handle('userFiles_copy', (_, from: string, to: string)=> ud.copy(from, to));
		ipc.handle('userFiles_remove', (_, dir: string)=> ud.remove(dir));

		// [export]/[import]（本家と同じ`.spd`）。保存データと画像は同じフォルダ（st・ud）
		ipc.handle('playData_export', (_, fn: string)=> {
			th.flush();	// 書き出しに後回しの分も含める
			return zipSave(dirname(st.path), basename(st.path), join(app.getPath('downloads'), basename(fn)));
		});
		ipc.handle('playData_import', async ()=> {
			const {canceled, filePaths: [inp]} = await dialog.showOpenDialog(bw, {
				title		: 'play data import',
				filters		: [{name: 'sn import', extensions: ['spd', 'swpd']}],
				properties	: ['openFile'],
			});
			return canceled || ! inp ? undefined : readPlayData(inp, basename(st.path));
		});


		ipc.handle('isSimpleFullScreen', ()=> bw.simpleFullScreen);
		if (this.#isWin) {	// winでのみ必要な処理
			ipc.handle('setSimpleFullScreen', (_, b: boolean)=> {
				this.#onMove = ()=> { /* empty */ };
				bw.setSimpleFullScreen(b);	// これだけで #onMove 発生
				if (! b) {
					bw.setPosition(this.#winX, this.#winY);
					bw.setContentSize(this.#csW, this.#csH);
				}
				this.#onMove = ()=> this.#onMove_Proc();
			});
			// 以下のイベントは winで必ず、macでは「Command + Control + F」でのみ発生
			bw.on('enter-full-screen', ()=> {
				this.#onMove = ()=> { /* empty */ };
				bw.setContentSize(this.#scrSize.width, this.#scrSize.height);
				this.#onMove = ()=> this.#onMove_Proc();
			});
			bw.on('leave-full-screen', ()=> {
				this.#window(false, this.#winX, this.#winY, this.#csW, this.#csH);
			});
		}
		else ipc.handle('setSimpleFullScreen', (_, b: boolean)=> {
			bw.setSimpleFullScreen(b);
			if (b) return;

			bw.setContentSize(this.#csW, this.#csH);
		});
		ipc.handle('window', (_, c: boolean, x: number, y: number, w: number, h: number)=> this.#window(c, x, y, w, h));

		bw.on('move', ()=> this.#onMove());
		bw.on('resize', ()=> this.#onMove());

		this.#chgDsp();	// 必須
	}

	//MARK: Renderer からの初期化通知を受けて
	#inited(oCfg: T_CFG, rctW: TAG_WINDOW) {
		const {width, height} = oCfg.window;
		const {c, x, y, w} = rctW;
		this.#numAspectRatio = width / height;
		const h = w === width ?height : w /this.#numAspectRatio;
// console.log('fn:appMain_cmn.ts #inited-0 ');
		if (! this.#isWin) this.bw.setAspectRatio(this.#numAspectRatio);
		this.#window(c, x, y, w, h);
		this.bw.show();

// console.log('fn:appMain_cmn.ts #inited-9 [onMove 有効]');
		this.#onMove = ()=> this.#onMove_Proc();

		if (oCfg.debug.devtool) {
			this.#evDevtoolsOpened = ()=> { /* empty */ };
			this.openDevTools = ()=> this.bw.webContents.openDevTools({
				mode	: 'detach',	// 別ウィンドウに切り離すが画面内に戻せない
			//	activate: false,	// 他のウインドウの後ろに回って見失いがち
			});
			this.openDevTools();
			return;
		}

		this.#evDevtoolsOpened = ()=> {
			this.bw.webContents.closeDevTools();	// 開こうとしたら閉じる
			this.bw.setTitle('DevToolは禁止されています。許可する場合は【プロジェクト設定】の【devtool】をONに。');
			this.sendShutdown();
		};
	}
	#numAspectRatio	= 0;
	#evDevtoolsOpened = ()=> this.bw.webContents.closeDevTools();	// 開こうとしたら閉じる

	//MARK: 現時点でウインドウが存在するデスクトップでの情報取得
	#chgDsp() {
		const csp = screen.getCursorScreenPoint();
		const dsp = screen.getDisplayNearestPoint(csp);
		this.#scrSize = dsp.workAreaSize;
	}
	#scrSize: Size;

	// 指定した矩形が、現在接続中のいずれか1枚のディスプレイに完全に収まっているか
	// （一部重なりだけを許すと「1pxだけ画面に掛かっている」状態も合格にしてしまい、
	// タイトルバーを掴んで戻すことすらできない実質見えない配置を素通ししてしまうため）
	#isFullyOnAnyDisplay(x: number, y: number, w: number, h: number) {
		return screen.getAllDisplays().some(({bounds: db})=>
			x >= db.x && y >= db.y && x + w <= db.x + db.width && y + h <= db.y + db.height);
	}

	#onMove = ()=> { /* empty */ };
	#onMove_Proc() {
		if (this.#tid) return;

		this.#onMove = ()=> { /* empty */ };
		const [ox, oy] = this.bw.getPosition();
		const [ow, oh] = this.bw.getContentSize();
		this.#tid = setTimeout(()=> {	// clearTimeout()不要と判断
			this.#tid = undefined;

			// 変化があればやり直し（動きが止まるまで次に行かない）
			const [nx=0, ny=0] = this.bw.getPosition();
			const [nw=0, nh=0] = this.bw.getContentSize();
			if (ox !== nx || oy !== ny || ow !== nw || oh !== nh) {this.#onMove_Proc(); return}
// console.log(`fn:appMain.ts onMove o(${ox},${oy},${ow},${oh}) n(${nx},${ny},${nw},${nh})`);

			this.#onMove = ()=> this.#onMove_Proc();
			//NOTE: Electron API 不具合の対処療法（後者はどうしようもない）
			// ・ウインドウ右辺をクリックするだけで nh が縦に短くなる件
			// ・ウインドウ下辺を変更しても、ContentSizeやSizeのhが変化しない件
			let nw2 = nw;
			let nh2 = nh;
			if (this.#isWin) {
				if (ow === nw) nh2 = nw /this.#numAspectRatio;
				else nw2 = nh *this.#numAspectRatio;
			}
			this.#window(false, nx, ny, nw2, nh2);
		}, 1000 /60 *10);
	}
	#tid: NodeJS.Timeout | undefined = undefined;

	#window(isCenter: boolean, ix: number, iy: number, iw: number, ih: number) {
		if (this.bw.simpleFullScreen) return;
			// 全画面時に無効にする意味合いと、
			// winでのみ全画面移行時に【setContentSize】から発生

console.log(`fn:appMain.ts window c:${String(isCenter)} (${String(ix)},${String(iy)},${String(iw)},${String(ih)}) scr(${String(this.#scrSize.width)},${String(this.#scrSize.height)})`);
		// 前回終了時の座標は、モニタ構成を変えた後（外部モニタを外す／並びを変える等）だと
		// 現在どのディスプレイの範囲にも入らないことがある。setPosition() はその値をそのまま
		// 受け取ってしまい、ウインドウが画面外へ配置されて表示上「消えた」ように見える
		// （bw.show() 自体は呼ばれている）。保存データを消して初回起動扱いにすると
		// #inited() の c=true でセンタリングされ直り"表示されるようになる"のはこのため。
		// → 保存座標がどの画面とも重ならない場合はセンタリングへフォールバックする
		const ic = isCenter || ! this.#isFullyOnAnyDisplay(ix, iy, iw, ih);

		this.#onMove = ()=> { /* empty */ };
		const x = this.#winX = Math.round(ic
			? (this.#scrSize.width - iw) *0.5
				// this.scrSize のディスプレイサイズ情報は更新不要につき
			: ix);	// 小数値を渡すと例外？ ぽい（四捨五入でいく）
		const y = this.#winY = Math.round(ic
			? (this.#scrSize.height - ih) *0.5
				// this.scrSize のディスプレイサイズ情報は更新不要につき
			: iy);	// 小数値を渡すと例外？ ぽい（四捨五入でいく）
		this.bw.setPosition(x, y);

		const w = this.#csW = Math.round(iw);
		const h = this.#csH = Math.round(ih);
		this.bw.setContentSize(w, h);

		// 移動後にウインドウが表示されているディスプレイサイズ情報を更新
		if (! ic) this.#chgDsp();

		this.sendSaveWinInf({x, y, w, h});
		this.#onMove = ()=> this.#onMove_Proc();
	}


	protected	sendShutdown() { /* empty */ }
	protected	sendSaveWinInf(_arg: SAVE_WIN_INF) { /* empty */ }


	// doc/app.js 等から呼ぶので public
	openDevTools	= ()=> { /* empty */ };

}
