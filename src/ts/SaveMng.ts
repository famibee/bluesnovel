/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// セーブ層（しおり・システム変数・既読の永続化）。
//	本家では SysBase.data（{sys, mark, kidoku}）＋ SysWeb.flushSub()／initVal() が持つ役割で、
//	保存先は localStorage、キーは prj.json の save_ns で分ける。ここも同じ形にしてある。
//
//	bluesnovelでの置き場所：**エンジンでもストアでもなくここ**。
//	・エンジン（ScriptEngine）はDOMもlocalStorageも触らない決まりなので持てない。
//	・ストア（zustand）は「今の画面」であって履歴や保存データの器ではない。
//	そこでScriptMngがこれを1つ抱え、しおりの中身は「エンジンから貰う分」（save:変数・ifスタック）と
//	「ストアから貰う分」（表裏ページのJSON）を合わせて組み立てる（ScriptMng #mkMark()）。

import {PROTOCOL_USERDATA} from '../sn/Config';
import type {T_H_Areas} from '../sn/Areas';
import type {T_RecordPlayBack_plgLay} from './PlgLayMng';
import type {T_VAL_D} from './VarStore';


// しおり1件（本家 T_Mark）。本家は hPages にpixiのレイヤ状態を入れるが、
//	こちらはストアの{aPage, foreIdx}をJSON文字列にしたもの（store.replace()へそのまま渡せる形）
export type T_MARK = {
	hSave	: {[k: string]: T_VAL_D};	// save:（＝game:）名前空間まるごと
	sPages	: string;					// ストアの{aPage, foreIdx}のJSON
	aIfStk	: number[];					// ifスタック
	// エンジンが積んでいる各文字レイヤの本文（本家に無い。ScriptEngine.nowMarkPart参照）。
	//	**古いしおりには無い**ので optional
	hTxt?	: {[nm: string]: string};
	// 同上、裏ページ分（layer=/page=対応で追加。**更に古いしおりには無い**ので optional）
	hTxtBk?	: {[nm: string]: string};
	// プラグインレイヤー（[add_lay class=…]）の中身。DOM側（PlgLayMng）が持つのでストアの
	//	sPagesには乗らず、ここで別途運ぶ（**プラグイン機構導入前のしおりには無い**ので optional）
	hPlgLay?: T_RecordPlayBack_plgLay;
	json	: {[k: string]: string};	// [save]タグの属性（タイトル・サムネイル等）。const.sn.bookmark.jsonが返す中身
};

// 保存されるデータ全体（本家 T_Data4Vari）。
//	storageだけは本家に無い（本家は実ファイルをアプリのstorageフォルダへ置くため）。
//	**旧データ・本家データを読んでも欠けているだけ**なので、この追加で互換は壊れない。
//	アプリ版は本家と同じく実ファイル（T_USER_FILES）で持ち、保存する際のstorageは空にする
//	（手元の#data.storageと[export]のファイルには中身が入る）
export type T_DATA4VARI = {
	sys		: {[k: string]: T_VAL_D};
	mark	: {[place: string]: T_MARK};
	kidoku	: {[fn: string]: T_H_Areas};
	storage	: {[path: string]: string};	// userdata:/ の中身。値はdata URL
};
function creData(): T_DATA4VARI {return {sys: {}, mark: {}, kidoku: {}, storage: {}}}

const EXT = '.swpd';	// 本家と同じ拡張子（SKYNovel Web Play Data）

// 輸送層が実際にやり取りする形。crypto有効時は各フィールドが「JSON文字列をenc()した文字列」になる
//	（本家 SysWeb.ts:79-88 と同じく種別ごとに暗号化。丸ごと1本にまとめない）
export type T_DATA4VARI_TRANSPORT = {[K in keyof T_DATA4VARI]: T_DATA4VARI[K] | string};

// storeLoadが返した1フィールド分を復元する（本体はSaveMng.#decTransportと同じ処理）。
//	**SysApp.loaded()専用**：SaveMngがまだ無い段階でウインドウ位置復元のため
//	storeLoad()を直接覗く箇所があり、そこでも復号が要るためここに公開する
export async function decTransportField<T>(
	dec: (ext: string, tx: string)=> Promise<string>, v: T | string | undefined,
): Promise<T | undefined> {
	return v === undefined ? undefined
		: typeof v === 'string' ? <T>JSON.parse(await dec('json', v)) : v;
}

// userdata:/ の中身の置き場。キーは`userdata:/…`のまま、値はdata URL
export type T_USER_FILES = {
	load(): Promise<{[path: string]: string}>;
	put(path: string, dataUrl: string): Promise<void>;
	replace(all: {[path: string]: string}): Promise<void>;	// 全部入れ替える（[import]）
	commit(): Promise<void>;								// 入れ替えを確定する（保存データを書けた後）
	revert(): Promise<void>;								// 入れ替える前へ戻す
	copy(from: string, to: string): Promise<void>;			// フォルダ単位（`userdata:/1`）
	remove(dir: string): Promise<void>;
};

// storeLoadの結果。noSys＝sys:だけが読めなかった（初回起動扱いにしつつ、しおりと既読は残す）
export type T_DATA4VARI_LOADED = T_DATA4VARI_TRANSPORT & {noSys?: boolean};

// アプリ版の[import]で読んだ中身。files があれば`.spd`（tx＝保存データのファイル、
//	files＝userdata:/ の中身。キーは`userdata:/`より後ろ）、無ければ`.swpd`の中身
export type T_PLAY_DATA = {tx: string; files?: {[fn: string]: string}};

// exportのfnは拡張子まで含むファイル名。importはキャンセルならundefined
export type T_PLAY_DATA_IO = {
	export(fn: string): Promise<void>;
	import(): Promise<T_PLAY_DATA | undefined>;
};

// 永続化の輸送層（SysBase/SysAppが実装。ブラウザ版はlocalStorage、アプリ版はelectron-store）。
//	SaveMngはstoreLoad/storeFlushで保存先の実体もキー形式も知らずに済ませ、
//	暗号化はcrypto/enc/dec経由でここ（SaveMng）に一括する（本家のようにSysWeb側へ分散させない。
//	Electron版もelectron-storeのencryptionKeyでなくenc()で統一するため、経路が1本になる）
export type T_SaveStore = {
	readonly crypto: boolean;
	// userdata:/ の中身を実ファイルで持てる環境（アプリ版）だけが持つ。無ければ保存データへ入れる
	readonly userFiles?: T_USER_FILES;
	enc(tx: string): Promise<string>;
	dec(ext: string, tx: string): Promise<string>;
	storeLoad(ns: string): Promise<T_DATA4VARI_LOADED | undefined>;
	// isNow＝間引かずに書く
	storeFlush(ns: string, data: T_DATA4VARI_TRANSPORT, isNow?: boolean): Promise<void>;
	// 保存先の側で書き込みを間引く（アプリ版）。こちらでは時間を置かない
	readonly storeThrottles?: boolean;
	// 保存されている中身をそのまま控える（復号できない時。無ければ何も書かないことにする）
	storeBackup?(ns: string): Promise<void>;
	// [export]/[import]を保存データのフォルダのzip（本家アプリ版の`.spd`）で行う環境だけが持つ
	readonly playData?: T_PLAY_DATA_IO;
};


// 本家SKYNovelが書いたしおり（アプリ版は保存場所、web版はキーが本家と同じ）。画面の持ち方が
//	違って復元できないので、データは残したまま一覧に出さず、[load]／[copybookmark]の元にもしない
export const isHonkeMark = (m: T_MARK)=> typeof m.sPages !== 'string';
export const MES_HONKE_MARK = '本家SKYNovelで保存したしおりは読み込めません';

const folderOf = (place: number)=> PROTOCOL_USERDATA + String(place);

// userdata:/ のキーは書き方の違い（`./`・`//`・`\`）を均す。アプリ版は再起動すると
//	実ファイルから読み直すので、均さないと書いた名前で読み返せなくなる
function normPath(path: string): string {
	if (! path.startsWith(PROTOCOL_USERDATA)) return path;
	const a: string[] = [];
	for (const s of path.slice(PROTOCOL_USERDATA.length).split(/[\\/]/)) {
		if (s === '' || s === '.') continue;
		if (s === '..' && a.length > 0 && a.at(-1) !== '..') a.pop();
		else a.push(s);
	}
	return PROTOCOL_USERDATA + a.join('/');
}
const normKeys = (h: {[path: string]: string})=> Object.fromEntries(Object.entries(h).map(([k, v])=> [normPath(k), v]));


export class SaveMng {
	#data = creData();
	get data() {return this.#data}

	// ns は prj.json の save_ns
	constructor(private readonly sys: T_SaveStore, private readonly ns: string) {}

	// 起動時の読み込み。**戻り値は「初回起動か」**（本家 SysWeb.initVal() の const.sn.isFirstBoot）。
	//	壊れていたら初期状態から始める（読めないデータのせいでゲームが起動しないのが一番困る）
	async load(): Promise<boolean> {
		try {return await this.#load()}
		finally {this.#loaded = true}
	}
	// load()が済むまで（失敗で初期状態から始めると決まるまで）はflush()を捨てる。
	//	先に書くと**空の#dataが保存データを上書きして全て失われる**。アプリ版は起動直後に
	//	ウインドウ位置の通知（ScriptMng.setWinInf）が読み込み中に割り込み、保存データが大きいほど当たる
	#loaded = false;
	// 保存先そのものを読めなかった（本家データの控えを作れない等）。中身がある所へ初期状態を
	//	書くと失われるので、この起動中は何も書かない
	#locked = false;
	notice = '';	// 読み込みで利用者へ知らせること
	async #load(): Promise<boolean> {
		let d: T_DATA4VARI_LOADED | undefined;
		try {d = await this.sys.storeLoad(this.ns)}
		catch (e) {this.#locked = true; this.#data = creData(); throw e}
		let first = false;
		if (! d) this.#data = creData();
		else try {
			this.#data = this.sys.crypto ? await this.#decTransport(d) : <T_DATA4VARI>d;
		}
		catch (e) {
			// 読めないまま初期状態を書くと失われるので、控えてから。控えられなければ何も書かない
			this.#data = creData();
			try {
				if (! this.sys.storeBackup) throw e;
				await this.sys.storeBackup(this.ns);
			}
			catch (e2) {this.#locked = true; throw e2}
			this.notice = `保存データを復号できないので控えを残し、初期状態から始めます ${String(e)}`;
			first = true;
		}
		first ||= ! d || Boolean(d.noSys);
		// 初期状態から始める時も、置いてある画像は読む（壊れた保存データを退避した直後など）
		const {userFiles} = this.sys;
		if (userFiles) {
			// **投げない**：呼び出し側が「保存データが壊れている」扱いで初期状態にし、
			//	しおりごと上書きしてしまう。画像が出ないだけで先へ進む
			try {this.#data.storage = await userFiles.load()}
			catch (e) {console.error('SaveMng userFiles load failed:', e); this.#data.storage = {}}
		}
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 保存データは欠けていることがある
		else this.#data.storage = normKeys(this.#data.storage ?? {});
		return first;
	}
	async #decTransport(d: T_DATA4VARI_TRANSPORT): Promise<T_DATA4VARI> {
		// eslint-disable-next-line @typescript-eslint/unbound-method -- dec/encはthisを使わない関数
		const dec1 = <T>(v: T | string)=> <Promise<T>>decTransportField(this.sys.dec, v);
		return {
			sys: await dec1(d.sys), mark: await dec1(d.mark),
			kidoku: await dec1(d.kidoku), storage: await dec1(d.storage),
		};
	}

	// 保存。**立て続けの呼び出しをまとめる**（本家 SysBase.flush()：即時に1回書き、
	//	500ms以内の追加要求は次のタイマーでまとめて1回にする）。
	//	既読は停止点ごとに更新されるので、これが無いと1文字進むたびにlocalStorageへ書くことになる。
	//	isNow＝間引かずに書く（しおりの操作）。暗号化版の書き出しは非同期で、
	//	ページを離れる時（pagehide）に始めても間に合わないことがある
	flush(isNow = false) {
		if (! this.#loaded || this.#holding) return;
		if (isNow) {this.#rsv = false; this.#write(true); return}	// 後回しの分もここで書く

		if (this.sys.storeThrottles) {
			// 全データの複製は重いので、続けて呼ばれる分は1回にまとめる
			if (! this.#rsv) {this.#rsv = true; queueMicrotask(this.flushRsv)}
			return;
		}
		if (this.#tid) {
			this.#rsv = true;
			// 待つ間にページを閉じたり再読み込みすると失われる。同じ関数の再登録は無視される
			globalThis.addEventListener('pagehide', this.flushRsv);
			return;
		}

		this.#write();
		this.#tid = setTimeout(()=> {
			this.#tid = undefined;
			if (! this.#rsv) return;

			this.#rsv = false;
			this.flush();
		}, 500);
	}
	#tid: ReturnType<typeof setTimeout> | undefined;
	#rsv = false;
	// 後回しの分を今書く
	readonly flushRsv = ()=> {
		if (! this.#rsv || this.#holding) return;

		this.#rsv = false;
		this.#write();
	};
	// プロジェクト切替・全停止
	destroy() {
		this.flushRsv();
		globalThis.removeEventListener('pagehide', this.flushRsv);
	}
	#holding = false;	// [import]の書き込み中。古い内容を積まない（済んだら書き直す）

	// 直近のflush()が実際に書き込まれるまで待つ（アプリ終了直前の確実な保存や、
	//	テストでの検証に使う。storeFlushの非同期化＝enc()を挟むまでは不要だった口）
	flushed(): Promise<void> {return this.#pWrite}

	// storeFlushは非同期（Electron版はIPC）。**立て続けの#write()が到着順に着地するよう直列化**する
	//	（enc()を挟むと処理時間が読めなくなるため）。JSON化は#write()の同期部分で即座に済ませ、
	//	チェーンに積んだ後で#dataが書き換わっても影響しないスナップショットにする
	#pWrite: Promise<void> = Promise.resolve();
	#write(isNow = false) {this.#chain(this.#sender(this.#data, isNow))}
	#sender(data: T_DATA4VARI, isNow: boolean): ()=> Promise<void> {
		const sSys		= JSON.stringify(data.sys);
		const sMark		= JSON.stringify(data.mark);
		const sKidoku	= JSON.stringify(data.kidoku);
		const {crypto, userFiles} = this.sys;
		const sStorage	= userFiles ? '{}' : JSON.stringify(data.storage);

		return async ()=> {
			const payload: T_DATA4VARI_TRANSPORT = crypto
				? {
					sys		: await this.sys.enc(sSys),
					mark	: await this.sys.enc(sMark),
					kidoku	: await this.sys.enc(sKidoku),
					storage	: await this.sys.enc(sStorage),
				}
				: {
					sys		: <T_DATA4VARI['sys']>JSON.parse(sSys),
					mark	: <T_DATA4VARI['mark']>JSON.parse(sMark),
					kidoku	: <T_DATA4VARI['kidoku']>JSON.parse(sKidoku),
					storage	: <T_DATA4VARI['storage']>JSON.parse(sStorage),
				};
			await this.sys.storeFlush(this.ns, payload, isNow);
		};
	}
	#chain(fnc: ()=> Promise<void>) {
		if (this.#locked) return;
		// 失敗を次の書き込みへ持ち越さない（#pWriteがrejectされたままだと以降すべて即失敗になる）
		this.#pWrite = this.#pWrite.then(fnc).catch((e: unknown)=> console.error('SaveMng #write failed:', e));
	}

	// ===== userdata:/ の中身（[snapshot fn='userdata:/…']が置くサムネイル等） =====
	//	アプリ版は本家と同じくセーブデータと同じフォルダへ実ファイルを書く（tag.html#snapshot の
	//	「セーブデータと同じフォルダに保存します」。sys.userFiles。画像は本家と同じく平文）。
	//	ブラウザにフォルダの概念は無いので**localStorageへdata URLのまま置く**。
	//	どちらも手元の#data.storageに中身を持つ：しおり画面が[lay fn='userdata:/…']で同期的に
	//	読み返せて、[export]/[import]にも一緒に乗る（本家も「関連するデータファイルも含む」と
	//	書いている）。fnはPROTOCOL_USERDATA込みのままキーにする
	getFile(path: string): string | undefined {return this.#data.storage[normPath(path)]}
	putFile(fn: string, dataUrl: string) {
		const path = normPath(fn);
		this.#data.storage[path] = dataUrl;
		const {userFiles} = this.sys;
		if (userFiles) this.#chain(()=> userFiles.put(path, dataUrl));
		else this.flush();
	}

	// ===== しおり =====
	getMark(place: number): T_MARK | undefined {return this.#data.mark[String(place)]}
	// isNow=falseは早送り中。改ページごとにレジュームを保存する作品だと、間隔を開けずに書き続ける
	setMark(place: number, mark: T_MARK, isNow = true) {
		this.#data.mark[String(place)] = mark;
		this.flush(isNow);
	}
	// 番号のフォルダ（userdata:/<番号>/）のサムネイル等も一緒に消す・写す。本家はアプリ版だけが
	//	行う（SysApp.ts:223-232）が、こちらはブラウザ版も同じ名前で読み返せるので揃える
	eraseMark(place: number) {
		delete this.#data.mark[String(place)];	// eslint-disable-line @typescript-eslint/no-dynamic-delete
		const dir = folderOf(place);
		for (const k of this.#keysIn(dir)) delete this.#data.storage[k];	// eslint-disable-line @typescript-eslint/no-dynamic-delete
		const {userFiles} = this.sys;
		if (userFiles) this.#chain(()=> userFiles.remove(dir));
		this.flush(true);
	}
	// 本家 #copybookmark()。中身は同じ参照でよい（しおりは書き換えず作り直す運用）
	copyMark(from: number, to: number, isNow = true) {
		const f = this.getMark(from);
		if (! f) throw `from:${String(from)} のセーブデータは存在しません`;
		// テンプレは[load]の前に再開用の枠（0）へ複写するので、ここで断らないとそちらまで壊れる
		if (isHonkeMark(f)) throw `from:${String(from)} ${MES_HONKE_MARK}`;

		const src = folderOf(from), dst = folderOf(to);
		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- ここでは必ず値がある
		for (const k of this.#keysIn(src)) this.#data.storage[dst + k.slice(src.length)] = this.#data.storage[k]!;
		const {userFiles} = this.sys;
		if (userFiles) this.#chain(()=> userFiles.copy(src, dst));
		this.setMark(to, {...f}, isNow);
	}
	#keysIn(dir: string) {return Object.keys(this.#data.storage).filter(k=> k.startsWith(dir +'/'))}

	// 組み込み変数 const.sn.bookmark.json の中身（本家 Variable.ts:59 defTmp）。
	//	[save]の属性に place を足した配列。しおり画面（テンプレの frames/_archive.sn）が読む
	bookmarkJson(): string {
		return JSON.stringify(Object.entries(this.#data.mark)
			.filter(([, mk])=> ! isHonkeMark(mk))
			.map(([place, mk])=> ({...mk.json, place: Number(place)})));
	}

	// ===== プレイデータの書き出し・読み込み（本家 SysWeb _export/_import） =====
	async export() {
		// eslint-disable-next-line @typescript-eslint/unbound-method -- dec/encはthisを使わない関数
		const {crypto, enc, playData} = this.sys;
		// 非暗号化には接頭辞を付ける（本家 SysWeb.ts:191・SysApp.ts:257 と同じ）。crypto時は付けない
		const fn = `${crypto ? '' : 'no_crypto_'}${this.ns}${dateStr()}`;
		if (playData) {
			// 書き出すのは保存先の実ファイルなので、間引かず今の内容を書いて、画像の分も待つ
			let err: {e: unknown} | undefined;
			if (this.#loaded && ! this.#holding) {
				const send = this.#sender(this.#data, true);
				this.#chain(async ()=> {try {await send()} catch (e) {err = {e}}});
			}
			await this.#pWrite;
			// 書けないまま書き出すと、古い内容を控えたことになる
			if (err) throw `保存できないので書き出しません ${String(err.e)}`;
			await playData.export(`${fn}.spd`);
			return;
		}

		const s = JSON.stringify(this.#data);
		const blob = new Blob([crypto ? await enc(s) : s], {type: 'text/json'});
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = fn + EXT;
		a.click();
		URL.revokeObjectURL(url);
	}

	// ファイル選択ダイアログを開いて読み込む。**別プロジェクトのデータは弾く**（本家と同じ）。
	//	選択がキャンセルされた場合はresolveされないまま（本家も同じで、待っているのはPromiseだけ）。
	//	**平文（no_crypto_）ファイルはcrypto有効なビルドでも読める**（まずJSON.parseを試し、
	//	失敗したらdec()を通す。本家より寛容だが破綻しない）
	//	onWrite＝画像を書く前に呼ぶ。済むまでにしおりを変えると読み込みで消えるので、呼び側が止める
	async import(onWrite?: ()=> Promise<void>): Promise<T_DATA4VARI> {
		const {playData} = this.sys;
		if (playData) {
			const d = await playData.import();
			if (! d) return new Promise<never>(()=> { /* キャンセル。web版と同じく何も起きない */ });
			if (! d.files) return this.importData(await this.#parse(d.tx), onWrite);

			// `.spd`：保存データのファイル（暗号化時は項目ごとに暗号文）と、画像などの実ファイル
			const t = <T_DATA4VARI_TRANSPORT>JSON.parse(d.tx);
			const o = await this.#decTransport({...creData(), ...t, storage: {}});
			o.storage = Object.fromEntries(Object.entries(d.files).map(([fn, v])=> [PROTOCOL_USERDATA + fn, v]));
			// 直る前の本家アプリ版が書いた物は、別ゲームを見分ける目印が空（本家は取り込みで確かめない）
			if (o.sys['const.sn.cfg.ns'] === '') o.sys['const.sn.cfg.ns'] = this.ns;
			return this.importData(o, onWrite);
		}

		const blob = await new Promise<Blob>((re, rj)=> {
			const inp = document.createElement('input');
			inp.type = 'file';
			inp.accept = `${EXT}, text/plain`;
			inp.onchange = ()=> {
				const f = inp.files?.[0];
				if (f) re(f); else rj(new Error('ファイル選択に失敗しました'));
			};
			inp.click();
		});
		return this.importData(await this.#parse(await blob.text()), onWrite);
	}
	// `.swpd`の中身
	async #parse(tx: string): Promise<T_DATA4VARI> {
		try {return <T_DATA4VARI>JSON.parse(tx)}
		catch {return <T_DATA4VARI>JSON.parse(await this.sys.dec('json', tx))}
	}
	// ファイルを読んだ後の取り込み
	async importData(o: T_DATA4VARI, onWrite?: ()=> Promise<void>): Promise<T_DATA4VARI> {
		const ns = (<Partial<T_DATA4VARI> | null>o)?.sys?.['const.sn.cfg.ns'];	// 中身の欠けたファイルもある
		if (ns !== this.ns) throw `別のゲーム【プロジェクト名=${String(ns)}】のプレイデータです`;

		if (this.#locked) throw 'セーブデータを読めなかったので、読み込んでも保存できません';
		// storageが無いのは、本家が書いた物やstorage導入前のデータ。手元の画像などは消さずに残す
		const {storage} = <Partial<T_DATA4VARI>>o;
		// eslint-disable-next-line no-param-reassign -- 以降の処理はすべて補った方を使う
		o = {...creData(), ...o, storage: storage ? normKeys(storage) : this.#data.storage};	// 他の欠けた分は空に
		// 画像と保存データの両方を書けて初めて取り込んだことにする（片方だけだと食い違う）
		await onWrite?.();
		const userFiles = storage ? this.sys.userFiles : undefined;	// 無ければ実ファイルは触らない
		let err: {e: unknown} | undefined;
		this.#holding = true;
		this.#chain(async ()=> {
			try {
				await userFiles?.replace(o.storage);
				try {
					await this.#sender(o, true)();
					await userFiles?.commit();
				}
				catch (e) {
					// 画像を戻せなくても、保存データは必ず戻す
					let ng = '';
					await userFiles?.revert().catch((e2: unknown)=> {ng = ` ／ ${String(e2)}`});
					await this.#sender(this.#data, true)().catch((e2: unknown)=> console.error(e2));
					throw `${String(e)}${ng}`;
				}
			}
			catch (e) {err = {e}}
		});
		await this.#pWrite;
		this.#holding = false;
		this.#rsv = false;	// 書いている間に予約が残ると、以後のflush()が積まれない（下で書き直す）
		if (err) {
			this.flush();	// 待たせた分を書く
			throw `プレイデータを書けないので、読み込みを中止しました ${String(err.e)}`;
		}

		this.#data = o;
		this.#write(true);	// 間引かずに書く。ここより前に積まれた物があっても最後は取り込んだ内容
		return o;
	}
}

// 本家 getDateStr('-', '_', '') 相当：2026-07-25_06-38-57
function dateStr(): string {
	const d = new Date;
	const p = (n: number)=> String(n).padStart(2, '0');
	return `${String(d.getFullYear())}-${p(d.getMonth() +1)}-${p(d.getDate())}`
		+ `_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}
