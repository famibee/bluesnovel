/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [snapshot]の画像化（本家 LayerMng.ts:338 #snapshot() のDOM版）。
//	本家はpixiのレンダラでステージをもう一度描いてピクセルを取り出すが、こちらの表示はDOMなので
//	同じ手が使えない。代わりにブラウザ標準の道具だけで済ませる：
//		DOMを複製 → SVGの<foreignObject>に入れる → data URLの<img>にする → <canvas>へ描く → PNG
//	外部ライブラリ（html2canvas等）を足さずに済むかわり、SVG化には以下の制約がある。
//	どれもブラウザ側の仕様なので回避策ではなく前提として扱う：
//	・<img>としてロードされたSVGは**外部リソースを一切取りにいけない**。よって画像は
//	  data URIへ埋め込んでから入れる（inlineImgs）。CSSのbackground-image（[button pic=/b_pic=]の
//	  枠画像。インラインstyleとemotionの<style>ルールの両方）にも同じ制約が掛かるので、
//	  こちらもurl(...)をdata URIへ差し替える（inlineCssUrls）。
//	・CSSも同じ理由で外から読めないので、ページ側のスタイルシートを文字列にして中へ入れる
//	  （collectCss）。emotionが挿す<style>もここで拾える。
//	・iframe（[add_frame]のHTMLフレーム）の中身は描かれない。本家もweb版はpixiのステージだけを
//	  撮る＝フレームは写らないので、結果としては同じ絵になる。
//	・<canvas>（3d_layer/live2d_layer等のプラグインレイヤーが直接appendChildするWebGL）は
//	  素の複製・除去では済ませられない特別扱い：タグを残しても複製先には描画結果が乗らず
//	  （foreignObject内は静的マークアップとして解釈されるだけでcanvasの再描画は起きない）、
//	  さりとて一律で除去すると当該レイヤーが写らないままになる。prune()内でtoDataURL()の
//	  結果を<img>へ差し替える形で解決している（下記snapshotToPng()参照）

import {getDateStr} from '../sn/CmnLib';
import {getDecryptedBlob} from './Crypto';


// 撮影対象から外すためのタグ名（中身が描かれず白い矩形になるだけなので落とす）。
//	CANVASはここでは落とさず、prune()内で<img>へ差し替える特別扱い
const A_DROP_TAG = new Set(['IFRAME', 'SCRIPT', 'VIDEO']);

export type T_SNAP_ARG = {
	el		: HTMLElement;	// 撮る元。ステージの内箱（等倍。transform: scaleが掛かる前の寸法で読む）
	sw		: number;		// 元の論理サイズ（ステージ実寸）
	sh		: number;
	width	: number;		// 出力サイズ。元と違えば拡縮される
	height	: number;
	bgColor	: string;		// 背景色。CSSの色文字列（rgba()なら透過）
	page	: 'fore' | 'back';	// どちらのページを撮るか
	aLayNm	: string[] | null;	// 撮るレイヤ名。nullは全レイヤ
	mime	: string;		// 出力フォーマット。'image/png' か 'image/jpeg'
	smoothing: boolean;		// 拡大・縮小時に補間するか
};

// 拡張子から出力フォーマットを決める（本家 tag.html#snapshot「保存する画像フォーマットは拡張子で指定」）。
//	知らない拡張子はpng扱い＝ファイル名だけ違う同じ絵になる（撮影ごと失敗させない）
export function mimeOfFn(fn: string): string {
	return /\.jpe?g$/i.test(fn) ? 'image/jpeg' : 'image/png';
}

// ダウンロードするときのファイル名。本家は `fn + 日時 + '.png'`（LayerMng.ts:343）で**常にpng**、
//	拡張子でフォーマットを選べるのは userdata:/ 側だけになっていた。こちらは**日時を拡張子の前**へ
//	入れて、どちらの行き先でも tag.html どおり拡張子でフォーマットが決まるようにする
export function dlFn(fn: string): string {
	// 本家 LayerMng.ts:339 と同じ並び・同じ引数（2026-07-26_1830_190）。ミリ秒まで含めるのは
	//	連投（短時間に複数回撮る）で同名上書きにならないようにするため
	const dt = getDateStr('-', '_', '', '_');
	const m = /\.\w+$/.exec(fn);
	return m ? fn.slice(0, m.index) + dt + m[0] : `${fn}${dt}.png`;
}

// [snapshot b_color=]の 0xAARRGGBB をCSSの色文字列へ。**高2桁がアルファ**で、
//	[lay b_color=]の0xRRGGBBとは別物（tag.html#snapshot「透過2桁＋赤2桁＋緑2桁＋青2桁」）。
//	0x0で完全透過、不透明な黒は0xFF000000
export function rgbaOf(c: number): string {
	const a = (c >>> 24) / 255;
	return `rgba(${String(c >> 16 & 0xFF)}, ${String(c >> 8 & 0xFF)}, ${String(c & 0xFF)}, ${String(a)})`;
}

// 撮影して data URL（image/png）を返す
export async function snapshotToPng(o: T_SNAP_ARG): Promise<string> {
	// <canvas>（3d_layer/live2d_layer等のプラグインレイヤーが直接描くWebGL）は複製しても
	//	中身のピクセルまでは複製されない（<canvas>タグ自体は空の器で、描画結果はGPU/canvas内部
	//	バッファにしかない）。複製前に「今見えている絵」をtoDataURL()で焼いておき、
	//	prune()側で<img>に差し替える（要素の並び順＝document順で対応付けるため、
	//	複製前のo.el基準で集めておく必要がある）
	const aCvsUri = [...o.el.querySelectorAll('canvas')].map(cvs=> {
		try {return cvs.toDataURL('image/png')}
		catch {return null}	// クロスオリジン汚染等で読めない場合は諦めて従来通り除去する
	});

	const clone = <HTMLElement>o.el.cloneNode(true);

	// 拡縮（transform: scale）は撮影には邪魔なので外し、論理サイズで固定する。
	//	出力サイズへの拡縮は最後にcanvasへ描くときにまとめて行う
	clone.style.transform = 'none';
	clone.style.width	= `${String(o.sw)}px`;
	clone.style.height	= `${String(o.sh)}px`;
	// 下地（ステージと各ページの背景色）は描かず、bgColorの上へ描く。残すと[snapshot b_color=]が隠れる
	clone.style.backgroundColor = 'transparent';
	for (const e of clone.querySelectorAll<HTMLElement>(':scope > [data-page]')) e.style.backgroundColor = 'transparent';

	prune(clone, o.page, o.aLayNm, aCvsUri);
	await inlineImgs(clone);

	// <foreignObject>の中はXHTML。属性値のエスケープはXMLSerializerに任せる
	const body = await inlineCssUrls(new XMLSerializer().serializeToString(clone));
	const css = await inlineCssUrls(collectCss());
	const toImg = (css: string)=> loadImg(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${String(o.sw)}" height="${String(o.sh)}">`
		+ `<foreignObject x="0" y="0" width="100%" height="100%">`
		+ `<div xmlns="http://www.w3.org/1999/xhtml">`
		+ `<style>${css}</style>${body}`
		+ `</div></foreignObject></svg>`)}`);

	// フォントの埋め込みは原寸以上で撮るときだけ。大きいフォントは時間が掛かるので、縮小する画像
	//	（セーブのサムネイルなど）は速さを優先する。大きすぎて画像化できない時は、埋め込まずにやり直す
	const img = o.width >= o.sw && o.height >= o.sh
		? await inlineFonts(css, body).then(toImg).catch(()=> toImg(css))
		: await toImg(css);

	const cvs = document.createElement('canvas');
	cvs.width	= o.width;
	cvs.height	= o.height;
	const ctx = cvs.getContext('2d');
	if (! ctx) throw 'canvasの2Dコンテキストが取れません';
	// 拡大・縮小の補間（本家の smoothing 属性＝pixiの antialias）。**既定はfalse**なので
	//	canvasの既定（true）から明示的に倒す
	ctx.imageSmoothingEnabled = o.smoothing;
	// 背景。**アルファ0なら塗っても透明のまま**（canvasは元から透明）なので、
	//	[snapshot b_color=0x0]の透過pngはこれだけで出る。jpgに透過は無いので黒く潰れる（本家も同じ）
	ctx.fillStyle = o.bgColor;
	ctx.fillRect(0, 0, o.width, o.height);
	ctx.drawImage(img, 0, 0, o.width, o.height);

	return cvs.toDataURL(o.mime);
}

// 撮らない要素を落とす。ページ（data-page）とレイヤ（data-lay）はStage.tsx/各Layerが出している。
//	aCvsUriはo.el（複製前の実物）から同じdocument順で集めたtoDataURL()結果（snapshotToPng()参照）。
//	querySelectorAll()は複製前後で同じ木構造・同じ順序を辿るため、CANVASに出会うたびに先頭から
//	1件ずつ消費するだけで元のcanvasと正しく対応する
function prune(root: HTMLElement, page: 'fore' | 'back', aLayNm: string[] | null, aCvsUri: (string | null)[]) {
	let cvsIdx = 0;
	for (const e of [...root.querySelectorAll<HTMLElement>('*')]) {
		if (e.tagName === 'CANVAS') {
			const uri = aCvsUri[cvsIdx++];
			if (! uri) {e.remove(); continue}	// クロスオリジン汚染等でtoDataURL()できなかった分は従来通り除去

			const img = document.createElement('img');
			img.src = uri;
			img.className = e.className;
			const style = e.getAttribute('style');
			if (style) img.setAttribute('style', style);
			e.replaceWith(img);
			continue;
		}
		if (A_DROP_TAG.has(e.tagName)) {e.remove(); continue}

		const p = e.dataset.page;
		if (p !== undefined && p !== page) {e.remove(); continue}

		// 裏ページは普段 visibility:hidden なので、撮るページは必ず見えるようにする
		if (p === page) {e.style.visibility = 'visible'; e.style.opacity = '1'}

		const l = e.dataset.lay;
		if (l !== undefined && aLayNm && ! aLayNm.includes(l)) e.remove();
	}
}

// <img>のsrcをdata URIへ差し替える（SVG内から外部URLを取りにいけないため）。
//	取得に失敗した画像は黙って落とす（1枚のせいで撮影ごと失敗させない）
async function inlineImgs(root: HTMLElement) {
	const aImg = [...root.querySelectorAll('img')];
	await Promise.all(aImg.map(async im=> {
		const {src} = im;
		if (! src || src.startsWith('data:')) return;
		try {im.setAttribute('src', await toDataUri(src))}
		catch {im.remove()}
	}));
}
// CSS文字列（インラインstyle属性・<style>のcssText、両方に使う）の中の**background-imageのurl(...)**
//	だけをdata URIへ差し替える。<img>のsrcと同じ制約（SVG内から外部リソースを取りにいけない）が、
//	[button pic=/b_pic=]のbackground-image（枠画像）にも掛かるが、そちらはinlineImgs()（<img>専用）
//	では救えない。picはstyBtnArg()がインラインstyleへ、b_picはBtnLayer.tsxの`&::before`ルールとして
//	emotionの<style>（collectCss()で拾う側）へ、それぞれ別の経路で置かれるため、両方の文字列に対して
//	同じ関数を通す（ch_buttonサンプルで枠だけ消える不具合の原因）。
//	**background系の宣言だけに絞る**のがポイント：url()全部を対象にすると@font-face（フォント
//	アイコン等）のsrc:url(...)まで拾って無意味にfetchしてしまう（実機確認で404が積み上がるのを確認）。
//	**引用符は`&quot;`も見る**：picはインラインstyle属性経由でXMLSerializerを通るため、
//	属性値中の`"`が`&quot;`へエスケープされる（b_picはCSSOMのcssText経由でエスケープされない
//	ので気づきにくい。b_picは直っていてもpicだけ枠が出ない、という形で発覚）。
//	**宣言の区切り`[^;]+`は`&quot;`を1つの塊として避けて通す**必要がある：`&quot;`自体が
//	実体参照の終端として`;`を含む（&quot**;**）ため、素の`[^;]+`だとurl(&quot;...の直後で
//	止まってしまい、閉じ`)`まで届かず宣言ごと取りこぼす（実機確認で発覚。pic=側だけ効かない
//	原因がこれだった）
async function inlineCssUrls(text: string): Promise<string> {
	const reDecl = /background(?:-image)?\s*:\s*(?:&quot;|[^;])+/g;
	const reUrl = /url\((&quot;|['"])?([^'")]+)\1\)/g;

	const aFound = [...text.matchAll(reDecl)]
		.flatMap(d=> [...d[0].matchAll(reUrl)].map(m=> m[2]));
	const aUrl = [...new Set(aFound)].filter((u): u is string=> !! u && ! u.startsWith('data:'));
	if (! aUrl.length) return text;

	const mUrl = new Map<string, string>();
	await Promise.all(aUrl.map(async u=> {
		try {mUrl.set(u, await toDataUri(u))}
		catch {/* 取得できない画像は元のURLのまま残す（1枚のせいで撮影ごと失敗させない） */}
	}));
	if (! mUrl.size) return text;

	return text.replace(reDecl, decl=> decl.replace(reUrl,
		(m, q: string, u: string)=> mUrl.has(u) ? `url(${q}${String(mUrl.get(u))}${q})` : m));
}

// 使っている@font-faceのフォントをdata URIで埋め込む（SVGの中からは外のファイルを取りにいけない）
async function inlineFonts(css: string, body: string): Promise<string> {
	const reFace = /@font-face\s*\{[^}]*\}/g;
	const used = body + css.replace(reFace, '');	// 本文のstyle属性か、他の規則が指す書体だけ
	const aFace = [...css.matchAll(reFace)].map(m=> m[0]).filter(face=> {
		const nm = /font-family\s*:\s*(['"]?)([^;'"}]+)\1/.exec(face)?.[2]?.trim();
		return nm !== undefined && used.includes(nm);
	});
	for (const face of aFace) {
		let s = face;
		for (const [m, , u] of face.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
			if (! u || u.startsWith('data:')) continue;
			try {s = s.replace(m, `url("${await toDataUri(u)}")`)}
			catch {/* 取得できないフォントは代わりの書体で描かれる */}
		}
		// eslint-disable-next-line no-param-reassign -- 引数を順に置き換えていく
		css = css.replace(face, ()=> s);
	}
	return css;
}

// sys.fetch は通さない：ここで読むのは既に画面へ出ている<img>のsrcで、暗号化構成でも
//	その時点で復号済みのBlob/data URLになっている（二重復号を避ける）
//	**blob:はfetchしない**：アプリ版テンプレートのCSP（default-src 'self'。connect-srcの指定なし）が
//	拒否するので、暗号化構成の絵が撮影から抜ける。復号した時のBlob（Crypto.ts）を直接読む。
//	心当たりの無いblob:は、画像として読んで焼き直す（img-srcはblob:を許し、同一オリジンなのでcanvasは
//	汚染されない。ここへ来るblob:は画像だけ＝<video>は撮影前に落とす）。**焼き直しは遅い**
//	（1024×768のJPEGで実測 約40ms。直接読めば約2ms）ので、元のBlobがある限り使わない
async function toDataUri(url: string): Promise<string> {
	if (url.startsWith('blob:')) {
		const blob = getDecryptedBlob(url);
		if (blob) return readAsDataUri(blob, url);

		const im = await loadImg(url);
		const cvs = document.createElement('canvas');
		cvs.width	= im.naturalWidth;
		cvs.height	= im.naturalHeight;
		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- ここでは必ず値がある
		cvs.getContext('2d')!.drawImage(im, 0, 0);
		return cvs.toDataURL('image/png');
	}

	const res = await fetch(url);
	if (! res.ok) throw `画像が取得できません url:${url}`;

	return readAsDataUri(await res.blob(), url);
}
function readAsDataUri(blob: Blob, url: string): Promise<string> {
	return new Promise<string>((re, rj)=> {
		const fr = new FileReader;
		fr.onload = ()=> re(<string>fr.result);	// readAsDataURLの結果は文字列
		fr.onerror = ()=> rj(new Error(`画像が読めません url:${url}`));
		fr.readAsDataURL(blob);
	});
}

// ページのCSSを1つの文字列に集める。emotionは<style>要素へ規則を挿すので、
//	document.styleSheetsを辿れば component 側のcssも含めて拾える。
//	他オリジンのシートは cssRules を読むと例外になるので黙って飛ばす
function collectCss(): string {
	const a: string[] = [];
	for (const ss of [...document.styleSheets]) {
		try {for (const r of [...ss.cssRules]) a.push(r.cssText)}
		catch {/* 他オリジンのシートは読めない。撮影を止めるほどのことではない */}
	}
	return a.join('\n');
}

function loadImg(src: string): Promise<HTMLImageElement> {
	return new Promise((re, rj)=> {
		const im = new Image;
		im.onload = ()=> re(im);
		im.onerror = ()=> rj(new Error('スナップショットの画像化に失敗しました'));
		im.src = src;
	});
}

// ダウンロードさせる（本家 SysWeb.ts:256 savePic()）
export function savePic(fn: string, dataUrl: string) {
	const a = document.createElement('a');
	a.href = dataUrl;
	a.download = fn;
	a.click();
}
