/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// HTMLフレーム（[add_frame]/[frame]/[set_frame]/[let_frame]）のDOM側。
//	本家 FrameMng.ts の移植。**レイヤ（aPage）とは別物**で、ストアには入れない：
//	中身は自分のJS状態を持つ生きたHTML文書なので、JSONへ写し取っても復元できない
//	（本家もiframeをcanvasの隣へ挿すだけで、レイヤ・ページの仕組みには載せていない）。
//	その代わり[set_frame]/[let_frame]でiframeのwindow変数を直接読み書きする。
//
//	本家との違い：本家はステージの拡縮ぶんを毎回自分で掛けてiframeへ書いていたが、
//	こちらは**拡縮済みのステージ箱の中**（Stage.tsxが用意するframe置き場）へ挿すので、
//	位置・寸法はステージ座標のまま書けばよく、ウインドウリサイズ追従も勝手に効く

import type {T_SEARCHPATH} from '../sn/ConfigBase';
import {SEARCH_PATH_ARG_EXT} from '../sn/ConfigBase';
import {PROTOCOL_USERDATA} from '../sn/Config';
import {CmnLib} from '../sn/CmnLib';
import {decryptPicUrl} from './Crypto';
import {focusMng} from './FocusMng';
import {keyName} from './keyName';

// [add_frame]/[frame]で指定できる見た目。**書かれた属性だけ**を持つ
export type T_FRM_STY = {
	visible?	: boolean;
	alpha?		: number;
	x?			: number;
	y?			: number;
	width?		: number;
	height?		: number;
	scale_x?	: number;
	scale_y?	: number;
	rotate?		: number;
	b_color?	: string;	// CSSの色をそのまま（本家も文字列をbackground-colorへ素通し）
};
export type T_FRM_ORDER = {mode: 'float' | 'index' | 'dive'; index?: number};

// [add_frame]完了時にエンジンへ書き戻す組み込み変数（本家 val.setVal_Nochk('tmp', 'const.sn.frm.…')）
export type T_FRM_VALS = {[name: string]: string | number | boolean};


// [add_frame]の html 内の src／href を、html のあるフォルダ dir（末尾 /）からのパスにする。
//	srcdoc は親の文書を基準にするため必要。絶対指定（スキーム付き・先頭 / ・#）はそのまま
export function path4Frm(v: string, dir: string): string {
	if (/^([a-z][\w+.-]*:|[/#])/i.test(v)) return v;

	let d = dir;
	let p = v.replace(/^\.\//, '');	// 「./」は無視
	while (p.startsWith('../') && d && ! /(^|\/)\.\.?\/$/.test(d)) {
		d = d.replace(/[^/]*\/$/, '');
		p = p.slice(3);
	}
	return d + p;
}

// ----- フレーム内の入力欄と部品。操作はブラウザに任せ、読み進みにしない -----
//	フレーム内の要素は realm が違い instanceof が効かないので、プロパティで見る
const REG_NOT_TEXT_TYPE = /^(button|checkbox|color|file|image|radio|range|reset|submit)$/;
const REG_ARROW = /^Arrow(Up|Down|Left|Right)$/;
// 部品ごとの使うキー
const hCtlKey: {[type: string]: (key: string)=> boolean} = {
	checkbox	: k=> k === ' ',
	radio		: k=> k === ' ' || REG_ARROW.test(k),
	range		: k=> REG_ARROW.test(k) || /^(Home|End|Page(Up|Down))$/.test(k),
	color		: k=> k === ' ' || k === 'Enter',	// ピッカーを開く
	file		: k=> k === ' ' || k === 'Enter',
};
type T_FIELD = Partial<HTMLInputElement> | null;
// ホイールや右クリックをブラウザに任せる欄（文字入力欄と select。readonly も含む）か
function isEntryField(t: EventTarget | null): boolean {
	const el = <T_FIELD>t;
	if (! el) return false;
	if (el.isContentEditable || el.tagName === 'TEXTAREA' || el.closest?.('select')) return true;
	return el.tagName === 'INPUT' && ! REG_NOT_TEXT_TYPE.test(el.type ?? '');
}
// そのキー操作をブラウザに任せるか。'always'＝文字を打てる欄、'unlessRsv'＝部品や select が使うキー
//	（シナリオがそのキーを予約していれば譲る。左右キーでのフォーカス移動など）
export function nativeKeyOf(t: EventTarget | null, key: string): 'always' | 'unlessRsv' | undefined {
	if (key === 'Escape') return undefined;	// 入力に使わないので、欄を閉じる操作などのため通す

	const el = <T_FIELD>t;
	if (el?.closest?.('select')) return 'unlessRsv';
	// eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- ここでは必ず値がある
	if (isEntryField(t)) return el!.readOnly ? undefined : 'always';	// readonly は打てないので読み進みに使う
	return el?.tagName === 'INPUT' && hCtlKey[el.type ?? '']?.(key) ? 'unlessRsv' : undefined;
}

// フレーム内の操作をシナリオ側へ伝える口
export type T_FRM_HOOK = {
	isRsvKey(key: string): boolean;	// そのキーがシナリオに予約されているか
	onNative(): void;				// 入力欄や部品を操作した（自動読みを止める）
};


export class FrameMng {
	constructor(
		private readonly searchPath: T_SEARCHPATH,
		private readonly fetch: (url: string, init?: RequestInit)=> Promise<Response>,
		// crypto:true時のみ意味を持つ（既定は恒等関数。SysBase.dec/decAB参照）。
		//	HTML本体はテキストなのでdec、フレーム内<img>はdecryptPicUrl経由でdecABを使う（本家
		//	FrameMng.ts:107-118／200-220と同じ2箇所）。cryptoはdecryptPicUrlのcrypto:false
		//	素通し判定に使う（渡し忘れるとcrypto:false構成でも無駄にBlob URL化されるため必須）
		private readonly dec: (ext: string, tx: string)=> Promise<string>,
		private readonly decAB: (ab: ArrayBuffer)=> Promise<ArrayBuffer>,
		private readonly crypto: boolean,
		// `userdata:/…`（[snapshot]のサムネイル等）の中身。セーブ層（SaveMng.getFile）から引く
		private readonly getUserData: (path: string)=> string | undefined,
		private readonly hook: T_FRM_HOOK = {isRsvKey: ()=> false, onNative: ()=> { /* empty */ }},
	) { /* empty */ }

	// フレームを載せる箱。Stage.tsxがステージ（拡縮される内側の箱）の中に置いてくれる。
	//	Reactは「自分が作った子」しか面倒を見ないので、JSXで子を持たない空divへ
	//	こちらがiframeを足す形なら衝突しない
	//	**Stageはlazy()ロードなので、箱はシナリオ開始より後に届くことがある**
	//	（[add_frame]がスクリプトの1行目にあると確実にそうなる）。待てば必ず来るので、
	//	無ければ例外にせず届くまで待つ
	#box?: HTMLElement;
	#resBox?: (el: HTMLElement)=> void;
	readonly #pBox = new Promise<HTMLElement>(re=> {this.#resBox = re});
	attachBox(el: HTMLElement) {this.#box = el; this.#resBox?.(el)}

	readonly #hIfrm = <{[id: string]: HTMLIFrameElement}>Object.create(null);
	readonly #hDisabled = <{[id: string]: boolean}>Object.create(null);
	// 各フレームの**今の**見た目。[add_frame]で既定値ごと埋め、[frame]/[tsy_frame]で更新する。
	//	個別に持たないと、scale_xだけ指定した[frame]がscale_y・rotateを既定値へ戻してしまう
	//	（transformは3つで1つの値なので、書き換えには残り2つの現在値が要る）。
	//	[tsy_frame]の開始値もここから取る（本家は組み込み変数 const.sn.frm.<id>.* を読み直している）
	readonly #hSty = <{[id: string]: T_FRM_STY}>Object.create(null);
	#zIdx = 1;

	getDisabled(id: string): boolean {return this.#hDisabled[id] ?? false}
	getSty(id: string): T_FRM_STY {this.#get('tsy_frame', id); return this.#hSty[id] ?? {}}

	#get(tag: string, id: string): HTMLIFrameElement {
		const f = this.#hIfrm[id];
		if (! f) throw `[${tag}] frame【${id}】が読み込まれていません`;
		return f;
	}
	// iframeのwindow。srcdocで作るので同一オリジン＝中のvar変数・関数へ手が届く
	#win(tag: string, id: string): { [key: string]: unknown } {
		const w = this.#get(tag, id).contentWindow;
		if (! w) throw `[${tag}] frame【${id}】の中身がありません`;
		return <{ [key: string]: unknown }><unknown>w;
	}


	// [snapshot]の撮影の間だけ、全フレームを隠す（本家 FrameMng.ts:70 hideAllFrame/restoreAllFrame）。
	//	ネイティブ撮影は窓の実画面をそのまま撮るので、フレーム製のセーブ画面でしおりを保存すると
	//	そのセーブ画面自身がサムネイルに写ってしまう。元の表示・非表示は覚えておき、戻す
	#hVisibleBk = <{[id: string]: boolean}>Object.create(null);
	hideAll() {
		for (const [id, {style}] of Object.entries(this.#hIfrm)) {
			this.#hVisibleBk[id] ??= style.display !== 'none';
			style.display = 'none';
		}
	}
	restoreAll() {
		for (const [id, v] of Object.entries(this.#hVisibleBk)) {
			const f = this.#hIfrm[id];
			if (f) f.style.display = v ?'inline' :'none';
		}
		this.#hVisibleBk = <{[id: string]: boolean}>Object.create(null);
	}

	// フレーム追加（本家 FrameMng.ts:69 #add_frame()）。
	//	HTMLを取ってきてsrcdocへ入れ、読み込み完了まで待つ（＝呼び出し側はここでシナリオを止める）
	async add(id: string, src: string, sty: T_FRM_STY): Promise<T_FRM_VALS> {
		if (this.#hIfrm[id]) throw `[add_frame] frame【${id}】はすでにあります`;
		const box = this.#box ?? await this.#pBox;

		const url = this.searchPath(src, SEARCH_PATH_ARG_EXT.HTML);
		const res = await this.fetch(url);
		if (! res.ok) throw `[add_frame] HTMLの読込に失敗しました src:${src} ${res.statusText}`;
		// crypto:false時はdecが恒等関数なのでそのまま通る（ScriptMng #fetchScriptと同じ形）
		const html = FrameMng.#resolveUrls(await this.dec(url, await res.text()), url);

		const f = document.createElement('iframe');
		f.id = id;
		f.style.cssText = 'position: absolute; border: 0; overflow: hidden; pointer-events: auto;';
		box.appendChild(f);
		this.#hIfrm[id] = f;
		this.#hDisabled[id] = false;

		// 既定値は本家と同じ（位置0,0・ステージ全面・不透明・等倍・無回転・表示）
		this.#apply(f, this.#hSty[id] = {
			visible: true, alpha: 1, x: 0, y: 0,
			width: CmnLib.stageW, height: CmnLib.stageH,
			scale_x: 1, scale_y: 1, rotate: 0,
			...sty,
		});

		// srcではなくsrcdocに入れる（同一オリジンになり、中のvar変数へ手が届く）。
		//	Firefoxはonloadが二度呼ばれることがあるが、Promiseの解決は一度きりなので問題にならない
		try {
			await new Promise<void>((re, rj)=> {
				f.onload = ()=> re();
				f.onerror = ()=> rj(new Error(`[add_frame] frame【${id}】の表示に失敗しました`));
				f.srcdoc = html;
			});
		}
		catch (e) {
			// 壊れたiframeと登録を残さない（残ると、同じidの[add_frame]が「すでにあります」で永久に失敗する）
			f.remove();
			delete this.#hIfrm[id]; delete this.#hDisabled[id]; delete this.#hSty[id];	// eslint-disable-line @typescript-eslint/no-dynamic-delete
			throw e;
		}

		const dir = FrameMng.#dirOf(url);
		this.#hookDoc(id, f, dir);
		// フレーム内でページ遷移すると文書ごと入れ替わるので、張り直す
		f.onload = ()=> this.#hookDoc(id, f, dir);

		// 本家と同じ組み込み変数一式。以降[frame]で変えたぶんもここへ書き戻す
		const vn = `const.sn.frm.${id}`;
		return {
			[vn]			: true,
			[`${vn}.alpha`]	: sty.alpha ?? 1,
			[`${vn}.x`]		: sty.x ?? 0,
			[`${vn}.y`]		: sty.y ?? 0,
			[`${vn}.width`]	: sty.width ?? CmnLib.stageW,
			[`${vn}.height`]: sty.height ?? CmnLib.stageH,
			[`${vn}.scale_x`]: sty.scale_x ?? 1,
			[`${vn}.scale_y`]: sty.scale_y ?? 1,
			[`${vn}.rotate`]: sty.rotate ?? 0,
			[`${vn}.visible`]: sty.visible ?? true,
		};
	}

	// 読み込んだ文書へ、画像の差し替えとイベントの中継を張る
	readonly #hooked = new WeakSet<Document>();	// 同じ文書へ二重に張らない（onloadが二度来ることがある）
	#hookDoc(id: string, f: HTMLIFrameElement, dir: string) {
		const doc = f.contentDocument;
		if (! doc?.body || this.#hooked.has(doc)) return;	// 別オリジンへ遷移した文書は触れない
		this.#hooked.add(doc);
		// 遷移先の部品にも[frame disabled=true]を効かせる
		if (this.#hDisabled[id]) FrameMng.#setDisabled(doc, true);

		// 本家 sn_repRes フック：フレーム内の画像ロード関数を差し替える（関数名は本家仕様で変更不可）。
		//	フレームの既定は `data-src` をそのまま `src` へ入れるが、srcdocでは相対srcが親ドキュメントの
		//	URL基準になり見つからない（アルバムのサムネイル `_album_miken.jpg` が404）。ここで
		//	**フレームHTMLのディレクトリを前置**して解決する（静的src/hrefと同じ流儀）。グリッド構築より前
		//	（[let_frame init]の前）に差し替わるので、構築時の setImg 呼び出しから効く。
		//	絶対URL・data:・ルート絶対はそのまま通す
		(<{sn_repRes?: (fnc: (i: HTMLImageElement)=> void)=> void}><unknown>f.contentWindow)
			.sn_repRes?.((i: HTMLImageElement)=> {void this.#srcOf(dir, i.dataset.src ?? '').then(src=> {i.src = src})});

		// フレーム内にフォーカスがある間、キー入力は**親のdocumentまで飛んでこない**。
		//	そのままだと[set_focus to=next]で一度フレームへ入ったら最後、矢印キーが効かなくなる。
		//	本家も同じ事情で各フレームのbodyへイベントを張っている（EventMng.resvFlameEvent()）。
		//	こちらは同じ内容のイベントを親のdocumentへ投げ直して、Main.tsxの1本の経路へ合流させる
		//	keyupも要る：keydownだけ中継すると、Main.tsxが立てた押下状態（const.sn.key.*）が戻らない
		for (const type of <const>['keydown', 'keyup']) doc.addEventListener(type, e=> {
			// 入力欄や部品を操作中のキーは中継しない（打った文字で読み進んでしまう）。
			//	ゲームパッドの合成イベントはブラウザが処理しないので通す（でないと欄から抜けられない）
			const nat = type === 'keydown' && e.isTrusted ? nativeKeyOf(e.target, e.key) : undefined;
			if (nat) {
				if (nat === 'always' || ! this.hook.isRsvKey(keyName(e))) {
					this.hook.onNative();
					return;
				}
				e.preventDefault();	// シナリオが使うので、部品は動かさない
			}
			document.dispatchEvent(new KeyboardEvent(type, {
				key: e.key, code: e.code, bubbles: true, repeat: e.repeat,	// 読み込み中は繰り返しを捨てる（Main.tsx）
				altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
			}));
		});
		// フレーム内の操作もオート読み・既読スキップを止める。captureなのは、FocusMngが処理したキー
		//	（stopPropagation）も拾うため
		for (const type of <const>['pointerdown', 'keydown']) doc.addEventListener(type, ()=> this.hook.onNative(), {capture: true});
		// ウインドウ切替（Alt+Tab等）でフォーカスが外れた時の blur も同じ事情：フォーカスが
		//	フレーム内にあると blur はフレーム側の window へ飛ぶだけで、親の window（Main.tsx が
		//	押下状態 const.sn.key.* を倒す所）へは来ない。押したまま離れたキーが残るので、親へ投げ直す
		doc.defaultView?.addEventListener('blur', ()=> {globalThis.dispatchEvent(new Event('blur'))});
		// 右クリックも同じ事情で投げ直す（本家も resvFlameEvent() でフレームbodyへ張る）。
		//	テンプレの枠（アルバム・設定・履歴）は[event key=rightclick]で自分を閉じるので、
		//	これが無いと枠の上で右クリックしても閉じられない
		doc.addEventListener('contextmenu', e=> {
			const t = <Element | null>e.target;
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 文書の外の要素やテキストノードに備える
			if (isEntryField(t) || isEntryField((<HTMLLabelElement | null>t?.closest?.('label'))?.control ?? null)) {
				this.hook.onNative();
				return;	// コピーや貼り付けのメニューを出す
			}
			e.preventDefault();
			document.dispatchEvent(new MouseEvent('contextmenu', {
				bubbles: true,
				altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
			}));
		});

		// 中クリックも中継する（本家 resvFlameEvent()）。部品やリンクの上はブラウザに任せる
		const isOnPart = (t: EventTarget | null)=> isEntryField(t)
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 文書の外の要素やテキストノードに備える
			|| Boolean((<Element | null>t)?.closest?.('a, button, input, select, textarea, label, summary'));
		const isMidRelay = (e: MouseEvent)=> e.button === 1 && ! isOnPart(e.target);
		// 中ボタンの自動スクロール（Windows）が始まるとauxclickが来ないので、中継する場所では止める
		doc.addEventListener('mousedown', e=> {if (isMidRelay(e)) e.preventDefault()});
		doc.addEventListener('auxclick', e=> {
			if (! isMidRelay(e)) return;
			document.dispatchEvent(new CustomEvent('sn_frame_middleclick', {detail: {
				altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
			}}));
		});

		// 左クリックは[event key=click]の予約だけを実行する（Main.tsx）。読み進めはしない。
		//	キー操作やel.click()によるclick（detail=0）、部品・リンクの上、dom=予約の要素の上は中継しない
		//	（本家 EventMng.resvFlameEvent()。dom=の上は二重に実行する）。その判定はcaptureで
		//	済ませる：先に動くdom=予約の処理が、予約を外したり画面を変えたりする
		const sClkRelay = new WeakSet<Event>;
		doc.addEventListener('click', e=> {
			// 予約の実行や[clear_event]で消えた予約のリスナは残るので、予約が生きている分だけを見る
			const isOnDom = Object.entries(this.#hDomLsn).some(([key, a])=> this.hook.isRsvKey(key) && a.some(({el})=> el.contains(<Node>e.target)));
			if (e.button === 0 && e.detail > 0 && ! isOnPart(e.target) && ! isOnDom) sClkRelay.add(e);
		}, {capture: true});
		doc.addEventListener('click', e=> {
			if (! sClkRelay.has(e) || e.defaultPrevented) return;	// HTML側が使ったクリックは渡さない
			document.dispatchEvent(new CustomEvent('sn_frame_click', {detail: {
				altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
			}}));
		});

		// ホイールも中継する（本家 resvFlameEvent()）。受けるのはStage.tsxで、[event]の予約だけを実行し、
		//	読み進め・読み戻りはしない。中のスクロールはブラウザに任せる（passive）
		doc.addEventListener('wheel', e=> {
			if (isEntryField(e.target)) {this.hook.onNative(); return}	// 入力欄はスクロールなどに使う
			document.dispatchEvent(new CustomEvent('sn_frame_wheel', {detail: {
				deltaX: e.deltaX, deltaY: e.deltaY,
				altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey,
			}}));
		}, {passive: true});

		// 行き先の無いフォームは、入力欄の Enter による暗黙の送信などでフレームが再読み込みされ、
		//	入力内容や状態が失われるので止める。行き先を書いたフォームは意図した遷移なので通し、
		//	<form method="dialog"> はページ遷移しないので通す
		doc.addEventListener('submit', e=> {
			const frm = <HTMLFormElement>e.target;
			const {submitter} = e;
			// ボタン側の指定が勝つ。frm.method は name="method" の部品があるとその要素になるので属性を読む
			// eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- 空文字も未指定と同じ扱い
			const method = submitter?.getAttribute('formmethod') || (frm.getAttribute('method') ?? '');
			if (method.toLowerCase() === 'dialog' || frm.getAttribute('action')
				|| submitter?.getAttribute('formaction')) return;

			e.preventDefault();
		});
	}

	static #setDisabled(doc: Document, d: boolean) {
		// button要素も対象（[frame disabled=true]でフォーカスの輪から外すため。FocusMng.#canFocus()
		//	参照。inputだけだと[button]相当のUI（右クリックメニュー等）が無効化されずフォーカスに残る）
		for (const e of doc.body.querySelectorAll('input, select, button, textarea')) {
			(<HTMLInputElement>e).disabled = d;
		}
	}

	// フレームに設定（本家 FrameMng.ts:307 #frame()）。書かれた属性だけを変える
	frame(id: string, sty: T_FRM_STY, order?: T_FRM_ORDER, disabled?: boolean): T_FRM_VALS {
		const f = this.#get('frame', id);
		// 書かれた分だけを現在の見た目へ重ね、まとめて反映する（transformの取りこぼし対策。#hSty参照）
		this.#apply(f, Object.assign(this.#hSty[id] ??= {}, sty));
		// 非表示にしてもiframeはフォーカスを持ったままで、キー入力が見えないフレームへ行き続ける
		//	（本家との相違点：本家は未対応）。持っている時だけ本体へ戻す
		if (sty.visible === false && document.activeElement === f) focusMng.blur();

		if (order) {
			// 本家は前面へ出すたびz-indexを増やしていく方式。diveは負にして最背面へ
			const {style} = f;
			if (order.mode === 'float') style.zIndex = String(++this.#zIdx);
			else if (order.mode === 'index') style.zIndex = String(order.index ?? 0);
			else style.zIndex = String(-++this.#zIdx);
		}
		if (disabled !== undefined) {
			this.#hDisabled[id] = disabled;
			const doc = f.contentDocument;
			if (doc?.body) FrameMng.#setDisabled(doc, disabled);	// 別オリジンへ遷移した文書は触れない
		}

		const vn = `const.sn.frm.${id}`;
		const h: T_FRM_VALS = {};
		for (const [k, v] of Object.entries(sty)) h[`${vn}.${k}`] = v;
		return h;
	}

	// 見た目をiframeへ。位置・寸法はステージ座標のまま（箱ごと拡縮されるため）
	#apply(f: HTMLIFrameElement, sty: T_FRM_STY) {
		const s = f.style;
		if (sty.alpha !== undefined) s.opacity = String(sty.alpha);
		if (sty.x !== undefined) s.left = `${String(sty.x)}px`;
		if (sty.y !== undefined) s.top = `${String(sty.y)}px`;
		if (sty.width !== undefined) s.width = `${String(sty.width)}px`;
		if (sty.height !== undefined) s.height = `${String(sty.height)}px`;
		if (sty.scale_x !== undefined || sty.scale_y !== undefined || sty.rotate !== undefined) {
			s.transform = `scale(${String(sty.scale_x ?? 1)}, ${String(sty.scale_y ?? 1)}) rotate(${String(sty.rotate ?? 0)}deg)`;
		}
		if (sty.b_color !== undefined) s.backgroundColor = sty.b_color;
		if (sty.visible !== undefined) s.display = sty.visible ? 'inline' : 'none';
	}

	// フレーム変数に設定（本家 FrameMng.ts:277 #set_frame()）。
	//	iframe内のvar変数へそのまま入れる（フレーム側のJSがこれを読んで描画する作り）
	set(id: string, var_name: string, text: string) {
		this.#win('set_frame', id)[var_name] = text;
	}

	// フレーム変数を取得（本家 FrameMng.ts:250 #let_frame()）。
	//	function=trueならその名前の関数を呼び、戻り値を取る
	get(id: string, var_name: string, fnc: boolean): unknown {
		const win = this.#win('let_frame', id);
		if (! (var_name in win)) {
			throw `[let_frame] frame【${id}】に変数/関数【${var_name}】がありません。変数は var付きにして下さい`;
		}
		const v = win[var_name];
		return fnc ? (<()=> unknown>v)() : v;
	}

	// key='dom=フレームid:セレクタ' の対象要素（本家 Reading.ts:79 getHtmlElmList()）。
	//	コロンが無い場合（'dom=セレクタ'）はフレームでなくメイン文書が対象（本家Reading.ts:95）
	//	**セレクタは大小文字を区別する**ので、呼ぶ側は小文字化前の文字列を渡すこと
	elms(rawKey: string): {id: string; sel: string; aEl: HTMLElement[]} {
		const body = rawKey.slice(4);	// 'dom=' を外す
		const i = body.indexOf(':');
		if (i < 0) return {id: '', sel: body, aEl: [...document.querySelectorAll<HTMLElement>(body)]};

		const id = body.slice(0, i);
		const sel = body.slice(i + 1);
		const doc = this.#hIfrm[id]?.contentDocument;
		if (! doc) throw `[event] frame【${id}】が読み込まれていません`;

		return {id, sel, aEl: sel ? [...doc.querySelectorAll<HTMLElement>(sel)] : [doc.body]};
	}

	// dom=予約の付け外し。本家はinput種別でイベント名を変える（EventMng.ts:571）ので合わせる
	readonly #hDomLsn = <{[key: string]: {el: HTMLElement; ev: string; fnc: EventListener}[]}>Object.create(null);
	clearDomLsn() {for (const key of Object.keys(this.#hDomLsn)) this.resvDom('', key, true, false, ()=> { /* empty */ })}
	//	fireのtargetは実際に操作された部品（予約が入れ物なら中の部品）
	#isRepeat = false;	// 押しっぱなしの決定キーから起こしたclickの最中か
	resvDom(rawKey: string, key: string, del: boolean, needErr: boolean,
		fire: (el: HTMLElement, target: HTMLElement, isRepeat: boolean)=> void): HTMLElement[] {
		for (const {el, ev, fnc} of this.#hDomLsn[key] ?? []) el.removeEventListener(ev, fnc);
		// eslint-disable-next-line @typescript-eslint/no-dynamic-delete
		delete this.#hDomLsn[key];
		if (del) return [];

		const {id, sel, aEl} = this.elms(rawKey);
		if (aEl.length === 0) {
			if (needErr) throw `[event] HTML内にセレクタ（${sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
			return [];
		}

		// チェックボックス・スライダ・テキストは変更イベントで拾う（本家と同じ振り分け）
		const type = (<HTMLInputElement>aEl[0]).type || '';
		const aEv = type === 'checkbox' || type === 'range' ? ['input']
			: type === 'text' || type === 'textarea' ? ['input', 'change']
			: ['click', 'keydown'];

		const a: {el: HTMLElement; ev: string; fnc: EventListener}[] = [];
		for (const el of aEl) for (const ev of aEv) {
			const fnc: EventListener = e=> {
				if (this.getDisabled(id)) return;	// [frame disabled=true]の間は反応しない
				if (ev === 'keydown' && (<KeyboardEvent>e).key !== 'Enter') return;
				// stopImmediatePropagation()にする理由は2つ。ScriptMng#applyAction 'resvDomEvent'は
				//	この関数（el.addEventListener）の後にfocusMng.add(el)する順序なので、同じelの
				//	同じ'keydown'に対してこちらが先に呼ばれる：
				//	1. stopPropagationだけだと、ここで処理したEnterがフレームdocument内をbubbleし
				//	   続け、上のkeydown中継（フレーム内keydownを親documentへ再dispatchする箇所）
				//	   経由で親Main.tsxのuseKeyまで届く。届いた側は「フォーカス中の要素は自前で
				//	   処理しstopPropagation()する」前提（Main.tsx参照）で読み進めのnext()を呼ぶ
				//	2. 同一要素の他リスナはstopPropagationでは止まらない。FocusMng.#keyHandlerOf は
				//	   button/a要素かつe.isTrusted===false（ゲームパッド由来の合成イベント）の時、
				//	   「本物のEnterなら自動で起きるclick」を模倣してelへ合成clickを**再dispatch**
				//	   する。これがこの関数のclickリスナに拾われ、fire(el)がもう一度走ってしまう
				//	   （実キーボードのEnterはisTrusted:trueなのでFocusMng側が早期returnし影響しない。
				//	   ゲームパッド実機でのみ「メニューを閉じる処理が2回走る」形で表面化していた）
				if (ev === 'keydown') {
					e.stopImmediatePropagation(); e.preventDefault();
					const {repeat} = <KeyboardEvent>e;
					// 本体文書の要素はclickがステージへ届いて読み進めになるので、予約だけ実行する
					if (id === '') {
						const t = (<HTMLLabelElement>el).control ?? el;	// labelは中の部品の操作として扱う
						const rd = <HTMLInputElement>t;
						if (! t.matches(':disabled') && (rd.type === 'checkbox' || rd.type === 'radio' && ! rd.checked)) {
							rd.checked = rd.type === 'radio' || ! rd.checked;
							for (const t of ['input', 'change']) rd.dispatchEvent(new Event(t, {bubbles: true}));
						}
						fire(el, t, repeat);
						return;
					}
					// 決定キーはclickに一本化する。HTML側のonclickや、同じ要素の他の予約も動き、
					//	未選択のラジオボタンは選ばれる
					this.#isRepeat = repeat;
					try {
						if (typeof (<Partial<HTMLElement>>el).click === 'function') el.click();
						else el.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true}));	// SVG要素
					}
					finally {this.#isRepeat = false}
					return;
				}
				fire(el, <HTMLElement>e.target, this.#isRepeat);	// 発火した要素を渡す（本家 EventMng.ts:591 の data-* 取り出しのため）
			};
			el.addEventListener(ev, fnc);
			a.push({el, ev, fnc});
		}
		this.#hDomLsn[key] = a;
		return aEl;
	}

	// [set_focus add=/del='dom=…'] 用。イベントは張らず、対象要素を返すだけ
	resolveDom(rawKey: string, needErr: boolean): HTMLElement[] {
		const {sel, aEl} = this.elms(rawKey);
		if (aEl.length === 0 && needErr) {
			throw `[set_focus] HTML内にセレクタ（${sel}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
		}
		return aEl;
	}


	// フレームHTMLのディレクトリ（例 `prj/frames/`）。相対URLはこれを前置して解決する。
	//	srcdocの相対URLはドキュメント自身ではなく親ドキュメントのURL基準になるため、前置した相対パスが
	//	結果的に親URL基準で正しい場所を指す。動的に付く画像src（#repImg）でも同じdirを使う
	static #dirOf(url: string): string {return url.slice(0, url.lastIndexOf('/') + 1)}

	// フレーム内の<img data-src=…>を実URLへ（本家 FrameMng.ts:154 → #loadPic2Img()）。
	//	**まずプロジェクトのパス解決（path.json）に通す**のが本家。テンプレのアルバムは
	//	解放済み項目のdata-srcに`F_kuchimoto`のような**拡張子なしのアセット名**を書くので、
	//	フレームのディレクトリを前置するだけでは`frames/F_kuchimoto`になって404になる
	//	（＝アルバムで絵がリンク切れになっていた）。
	//	`./_album_miken.jpg`のような枠自身の相対ファイルもsearchPathが拾える
	//	（ファイル名＋拡張子で引ける形なので）。
	//	絶対URL（任意スキーム。app:/file:含む）・ルート絶対・data:はそのまま通し、サーチパスに
	//	無ければ従来どおりディレクトリ前置へ落とす（枠に同梱しただけでpath.jsonに載らない画像のため）
	async #srcOf(dir: string, ds: string): Promise<string> {
		if (! ds) return '';
		// `userdata:/…`は実ファイルでなくセーブ層のdata URL。しおり画面（テンプレの frames/_archive）は
		//	キャッシュ避けの`?u=時刻`を付けて渡すので、落としてから引く
		if (ds.startsWith(PROTOCOL_USERDATA)) return this.getUserData(ds.replace(/\?.*$/, '')) ?? '';
		if (/^(?:[a-z][a-z\d+\-.]*:|\/)/i.test(ds)) return ds;
		// searchPathで解決できたものだけcrypto対象（本家 #loadPic2Img も同様）。
		//	解決できずディレクトリ前置へ落ちるものは枠に同梱しただけの画像で暗号化対象外
		const local = ()=> dir + ds.replace(/^\.\//, '');
		let url: string;
		try {url = this.searchPath(ds, SEARCH_PATH_ARG_EXT.SP_GSM)}
		catch {return local()}
		try {return await decryptPicUrl(url, this.crypto, this.fetch, this.decAB)}
		catch (e) {
			console.error(`フレーム内の画像を読めません src:${ds}`, e);
			return local();
		}
	}

	// srcdocへ入れる前に、HTML内の**静的な**相対パス（src/href）をHTMLの置き場所からの相対へ直す
	//	（本家 FrameMng.ts:122）。【\s】が大事：data-src を巻き込まないため。
	//	なお`<base>`を1つ置けば静的・動的まとめて解決できるが、`<base>`はdefer付き`<script src>`に
	//	効かず bootstrap 等が404になるため採らない（動的画像は#repImg＝本家sn_repResフックで別途解決する）
	static readonly #REG_URL = /\s(?:src|href)=(["'])(\S+?)\1/g;
	static #resolveUrls(html: string, url: string): string {
		const dir = FrameMng.#dirOf(url);
		return html.replaceAll(FrameMng.#REG_URL, (m, br: string, v: string)=>
			m.replace(br + v + br, ()=> br + path4Frm(v, dir) + br));
	}

}
