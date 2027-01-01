// 添字や直前の条件で値があると分かる所に `!` を使う（本家と同じく許す）
/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2024-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {A_LAY_STY_KEY, isGrpLay, isTxtLay, type T_LAY, type T_LAY_STY} from '../components/Lay';
import type {T_FLT} from '../ts/Filter';
import type {T_FX} from '../ts/Fx';
import type {T_FACE_SRC} from '../components/GrpLayer';
import type {T_BTN_STY} from '../components/TxtLayer';
import type {T_CH, T_R_ALIGN} from '../ts/Txt';
import {CH_DEF_NM, CH_IN_DEF, CH_OUT_DEF, type T_CH_STYLE} from '../ts/ChStyle';
import {chkKinsoku, DEF_KINSOKU} from '../ts/Hyphenation';
import {INI_STYPAGE} from '../ts/PageLog';

import {create} from 'zustand';

type T_STATE = {
	txt		: string;
	addTxt	: (t: string)=> void;
	clearTxt: ()=> void;

	// ページ裏表（本家 Pages.ts）。レイヤ配列を2枚持ち、どちらが表かはforeIdxで示す。
	//	**配列の中身は入れ替えず、foreIdxだけを切り替える**のが要点。中身を入れ替えると
	//	Reactから見て2つのコンテナの子が丸ごと差し替わり、TxtLayerが文字送り演出をやり直して
	//	トランジション完了と同時に画面がちらつくため（レイヤ側のDOMキャッシュも作り直しになる）
	aPage	: [T_LAY[], T_LAY[]];
	foreIdx	: 0 | 1;
	replace	: (arg: string)=> void;
	addLayer: (arg: T_LAY)=> void,
	chgPic	: (arg: T_CHGPIC)=> void,
	chgBAlpha	: (arg: T_CHGBALPHA)=> void,
	chgBPic	: (arg: T_CHGBPIC)=> void,
	chgBackClear	: (arg: T_CHGBACKCLEAR)=> void,
	chgLay	: (arg: T_CHGLAY)=> void,
	getLaySty: (nm: string, page: T_PAGE)=> T_LAY_STY,
	// プラグインレイヤー（PlgLayMng）が'fore'/'back'をストアのページ添字（0|1）へ解決するために使う。
	//	DOM側にはstore外で持つLayerインスタンスがあり（表裏2個、本家Pages相当）、
	//	[trans]でforeIdxが反転しても中身（DOM実体）は動かさない設計なので、添字そのものが要る
	getForeIdx: ()=> 0 | 1,
	getPages: ()=> {fore: T_LAY[]; back: T_LAY[]},	// [dump_lay]用。表裏まとめて覗く
	// 表裏ページまるごとのJSON。しおり（[save]/[record_place]）が覚えるのはこれで、
	//	戻すのは replace()。Memento（読み戻し）が記録するものと同じ形
	getPagesJson: ()=> string,
	enableEvent: (arg: T_ENABLEEVENT)=> void,
	clearLay: (arg: T_CLEARLAY)=> void,
	clearTxtLay: (arg: T_CLEARTXTLAY)=> void,
	moveLay	: (arg: T_MOVELAY)=> void,
	chgFilter: (arg: T_CHGFILTER)=> void,
	chgFx	: (arg: T_CHGFX)=> void,
	// [add_fx tex=]の復号が済んだ（crypto:true構成）。texを待っている記述子へURLを埋める
	fillFxTex	: (tex: string, texSrc: string)=> void,
	chgStr	: (arg: T_CHGSTR)=> void,
	// 戻り値は確定したボタン名（[button nm=…]省略時はここで通し番号を振るため、
	//	呼び出し側は実際に使われた名前を知りようが無い。crypto:true構成でpic/b_picの
	//	復号完了後、fillBtnPic()で対象ボタンを引き直すのに使う）
	addBtn	: (arg: T_ADDBTN)=> string,
	// crypto:true構成の復号が済んだ画像を、**同じ画像を待っている所すべて**（表裏とも）へ入れる。
	//	面（fore/back・物理添字）を覚えて書き戻すと、待ちの間の[trans]で行き先がずれる：
	//	別レイヤの[trans]は対象外レイヤの表裏を入れ替えるので物理添字が対応せず、
	//	対象レイヤの[trans]は復号前の写しを新しい裏に作る
	fillPic		: (arg: T_FILLPIC)=> void,
	fillBPic	: (arg: T_FILLBPIC)=> void,
	fillBtnPic	: (arg: T_FILLBTNPIC)=> void,

	// 文字出現・消去演出の定義表（[ch_in_style]/[ch_out_style]）。本家は TxtStage の
	//	staticな連想配列で、CSSの`@keyframes`をスタイルシートへ挿す。こちらはWeb Animations APIで
	//	動かすので定義を値のまま持ち、TxtLayerが名前で引く。**レイヤごとではなく画面ぜんぶで1つ**
	//	（本家も同じ）
	hChIn	: {[nm: string]: T_CH_STYLE},
	hChOut	: {[nm: string]: T_CH_STYLE},
	defChStyle: (arg: T_DEFCHSTYLE)=> void,

	// 1文字あたりの待ち時間（ミリ秒）。**次の文字が動き出すまでの遅れ**で、文字送りの速さそのもの。
	//	・chWait：既定値。エンジンがsys:sn.tagCh.*と既読状態から決め、ScriptMngが停止点ごとに写す
	//	・autowc：[autowc]で入れた「この文字の後だけ長く待つ」表（本家 TxtLayer.ts:210）
	//	どちらも[span]/[ch]のwait属性（T_CH.w）が指定されていればそちらが勝つ
	chWait		: number,
	setChWait	: (v: number)=> void,
	autowc		: T_AUTOWC,
	setAutowc	: (a: T_AUTOWC)=> void,

	// [trans]の進行状態。startTrans()で開始し、finishTrans()で表裏を入れ替えて終了する。
	//	**終了を宣言するのは必ずScriptMng**（時間切れ／[wt]中のクリック）で、
	//	Stage側のWeb Animations APIは見た目を動かすだけ。完了コールバックに交換をやらせると、
	//	シナリオの再開（ScriptMng）との前後が保証されず、交換前のページへ次の文が書かれてしまう
	trans		: T_TRANS;
	startTrans	: (arg: T_STARTTRANS)=> void,
	finishTrans	: ()=> void,

	// [quake]の進行状態。[trans]とまったく同じ役割分担で、**終了を宣言するのはScriptMng**
	//	（時間切れ／[wq]中のクリック／[stop_quake]）。Stage側の素のrAFループは揺らすだけ。
	//	揺れ幅そのものはストアに入れない：毎フレームのランダム位置なのでストア更新には重すぎ、
	//	かつ最後は必ず0へ戻る一時的な見た目なので、Memento（読み戻し）に要らない
	quake		: T_QUAKE;
	startQuake	: (arg: T_STARTQUAKE)=> void,
	finishQuake	: ()=> void,

	title	: string;
	addTitle	: (t: string)=> void;

	// [toggle_full_screen]。**ここは「こうしたい」という要求で、実際の状態ではない**。
	//	Stage.tsxがreact-useのuseFullscreenへ渡し、Escでの解除などブラウザ都合の変化は
	//	setFullScr()で書き戻される（本家もSysWebがfullscreenchangeを拾ってisFullScrを直す）
	fullScr		: boolean;
	setFullScr	: (b: boolean)=> void;
	toggleFullScr	: ()=> void;

	isReadBack	: boolean;		// 読み戻り中か（PageLog.isPaging。本家 const.sn.isPaging）
	setReadBack	: (b: boolean)=> void;
	styPaging	: string;		// 読み戻り中の本文の見た目（[page style=…]。本家 styPaging）
	setStyPaging: (s: string)=> void;

	isTyping	: boolean;		// 文字送り演出（Web Animations API）実行中か。trueの間はクリックで進行せずスキップ要求のみ行う
	setIsTyping	: (b: boolean)=> void;
	skipReq		: number;		// TxtLayer側へ「今のアニメを瞬時完了させろ」と伝える合図（インクリメントで通知）
	requestSkip	: ()=> void;
	skipping	: boolean;		// 既読スキップ実行中か。trueの間はTxtLayerが文字送り演出を省いて瞬時表示する
	setSkipping	: (b: boolean)=> void;

	// 現在[l]/[p]/[waitclick]待ち中のレイヤと種別（[s]はnullのまま＝完全停止でフォーカス対象にもしない）。
	//	[waitclick]もkindを持つのは、マーカー表示ではなくTxtLayerのフォーカス対象登録（本文へ
	//	キーボード／ゲームパッドで戻れるようにする）にwait.nm===nmの判定を使い回すため
	wait		: T_WAIT;
	setWait		: (w: T_WAIT)=> void;

	// sys:TextLayer.Back.Alpha（設定画面の「バック不透明度」）。**全文字レイヤ共通の掛け率**で、
	//	各レイヤのb_alphaに掛かる（b_alpha_isfixed=trueのレイヤだけは掛からない。本家 TxtLayer.ts:388）。
	//	変数はエンジンが持つので、ScriptMngが停止点ごとにここへ写す
	backAlpha	: number;
	setBackAlpha: (v: number)=> void;

	// 禁則処理の番兵用：次の停止点直後に実際に表示される1文字（静的に確定できない場合はundefined）。
	//	変数と同じくエンジン(ScriptEngine.peekNextDisplayChar())が持つので、ScriptMngが停止点ごとに
	//	ここへ写す（src/docs/text-rendering.md「[l]境界をまたぐ禁則ズレ」参照）
	nextChHint	: string | undefined;
	setNextChHint: (c: string | undefined)=> void;

	// tmp:sn.button.fontFamily（[button]の文字フォント。本家 LayerMng.ts:209）。
	//	backAlphaと同じくエンジンが変数を持つので、ScriptMngが停止点ごとにここへ写す
	btnFont		: string;
	setBtnFont	: (v: string)=> void;
}
// [l]/[p]の待ちマーク。srcは`breakline`/`breakpage`という名の画像が
//	プロジェクトにあれば、その解決済みURL（本家 LayerMng.ts:159。無ければ試作の絵文字）
export type T_WAIT = {nm: string; kind: 'l' | 'p' | 'waitclick'; src?: string;
	// [l]/[p]に書かれた待ちマークの位置・寸法（本家 TxtStage.ts:685-688）。
	//	x/yは「本文の流れの中での位置からのずらし」（本家も待ちマーク用コンテナ内の相対座標）
	x?: number; y?: number; width?: number; height?: number;
	// [l]/[p] visible=false＝待ちは行うが改ページ記号（▼）を描かない（本家 Reading.ts:498/518）
	noMark?: true} | null;
export type T_PAGE = 'fore' | 'back';
export type T_PAGE_BOTH = T_PAGE | 'both';
// 進行中の[trans]。seqは「新しい[trans]が来た」ことをStage側のuseEffectへ伝えるための通し番号
//	（timeが同じ値だと参照が変わってもeffectを撃ち直せないため）
//	ruleSrc指定時はクロスフェードではなくルール画像によるワイプ（Trans.ts）
//	glslSrc指定時は表ページ画像を渡すフラグメントシェーダで合成（Stage.tsxがsrc/ts/TransGlsl.tsをlazy import）
//	aLayNmを持ち回るのは、演出終了時に「交換したレイヤだけ」新しい裏へ写し直すため（finishTrans）
export type T_TRANS = {seq: number; aLayNm: string[] | null; time: number; ruleSrc?: string; vague?: number; glslSrc?: string} | null;
export type T_STARTTRANS = {
	aLayNm	: string[] | null;	// 交換するレイヤ名。nullは全レイヤ
	time	: number;			// ミリ秒。0なら演出せず即交換
	ruleSrc?: string;			// ルール画像の解決済みURL（パス解決はScriptMng）
	vague?	: number;			// 境界のぼかし幅（0.0〜1.0）
	glslSrc?: string;			// [trans glsl=]のフラグメントシェーダソース（&変数展開済み）
}
// 進行中の[quake]。seqの意味は[trans]と同じ（同じ揺れ方を続けて指定されても撃ち直せるように）
export type T_QUAKE = {seq: number; hmax: number; vmax: number} | null;
export type T_STARTQUAKE = {
	hmax	: number;	// 横の最大ずれ幅（px。ステージ座標）。0なら横に揺れない
	vmax	: number;	// 縦の最大ずれ幅
}
export type T_CHGPIC = {
	nm	: string;
	page: T_PAGE;
	fn	: string;	// 論理名（[dump_lay]・デバッグ用）
	src	: string;	// 解決済みURL。パス解決（path.json）はScriptMngが行う
	// アニメpngシート（[lay fn=…]の解決結果が.json）／動画（同.mp4|.webm）か。**crypto構成では
	//	srcがBlob URLに化けて拡張子情報を失う**ため、ScriptMngがBlob URL化する前（searchPath直後）に
	//	確定させてここへ渡す。fnは拡張子なしの論理名（例："anime"）のこともあるためfnからは判定できない
	isSheet	: boolean;
	isMovie	: boolean;
	aFace?	: T_FACE_SRC[];	// [lay face=...]で重ねる差分絵（重なり順＝配列順）。undefined＝face属性省略、直前の値を維持
}
// [lay b_alpha=/b_alpha_isfixed=]：文字レイヤ背景の不透明度。値域は0.0（透明）～1.0（不透過）。
//	背景のみを透過させ、文字は透過しない（レイヤ全体の透過度ではない）。
//	isFixed=false（既定）だと sys:TextLayer.Back.Alpha との掛け算になる（本家 TxtLayer.ts:388）
export type T_CHGBALPHA = {
	nm		: string;
	page	: T_PAGE;
	b_alpha?: number;
	isFixed?: boolean;
}
// [lay b_pic=…]：文字レイヤ背後の枠画像。fnは論理名、srcは解決済みURL（空なら単色塗りへ戻す）
export type T_CHGBPIC = {
	nm		: string;
	page	: T_PAGE;
	fn		: string;
	src		: string;
}
// [lay back_clear=true]：文字レイヤ背景を初期状態へ戻す（本家 TxtLayer.ts:376-385）
export type T_CHGBACKCLEAR = {
	nm		: string;
	page	: T_PAGE;
}
// [lay]で指定できるレイヤの見た目。書かれた属性だけを持つ（未指定の属性は現状維持）
export type T_LAY_STY_ARG = Partial<T_LAY_STY> & {
	b_color?: number;	// 文字レイヤ背景色（0xRRGGBB）
	style?	: string;	// 文字レイヤへそのまま足すCSS
	// [lay pl=/pr=/pt=/pb=]。文字表示領域の内側余白（px）。未指定は既定のCSS値（16px）のまま
	pl?		: number;
	pr?		: number;
	pt?		: number;
	pb?		: number;
	ffs?	: string;	// [lay ffs=…]。文字詰め（CSSのfont-feature-settingsの値。'"palt"'等）
	noffs?	: string;	// [lay noffs=…]。ffsを効かせない文字の並び
	bura?	: boolean;	// [lay bura=…]。ぶら下げ禁則
	// [lay kinsoku_sol=/kinsoku_eol=/kinsoku_dns=/kinsoku_bura=]。禁則文字集合の指定
	kinsoku_sol?	: string;
	kinsoku_eol?	: string;
	kinsoku_dns?	: string;
	kinsoku_bura?	: string;
	r_align?: T_R_ALIGN;	// [lay r_align=…]。ルビ位置の既定（記法内指定があればそちらが勝つ）
	// [lay break_fixed=/break_fixed_left=/break_fixed_top=]。[l]/[p]待ちマーカーの置き方
	break_fixed?	: boolean;
	break_fixed_left?: number;
	break_fixed_top?: number;
	// [lay in_style=/out_style=]。[ch_in_style]/[ch_out_style]で定義した演出名
	in_style?	: string;
	out_style?	: string;
};
export type T_CHGLAY = {
	nm	: string;
	page: T_PAGE;
	sty	: T_LAY_STY_ARG;
	// この left/top は「絶対座標への置き直し」か「現在位置からの相対移動」か。前者の軸は
	//	寄せ（align_x/align_y）を落とす（残ると新しい left へ古い translate が二重に乗る）。
	//	どちらかは呼ぶ側（[lay] は ScriptEngine、[tsy] は ScriptMng）しか判断できないので
	//	明示してもらう。store はキーの有無から推測しない（[fg2]→[fg2_squat] の再発防止）
	reposition?: 'x' | 'y' | 'xy';
	byTsy?: boolean;	// [tsy]の途中の値
	stay?: boolean;		// [lay pos=stay]
}
// [autowc]：文字ごとのウェイト表（ミリ秒）。enabled=falseなら表を使わずchWaitへ落ちる
export type T_AUTOWC = {enabled: boolean; h: {[ch: string]: number}};
// [ch_in_style]/[ch_out_style]：文字出現・消去演出の定義
export type T_DEFCHSTYLE = {
	kind: 'in' | 'out';
	nm	: string;
	sty	: T_CH_STYLE;
}
// [enable_event]：文字レイヤのボタン等を有効／無効にする。無効の間はクリックを受けない
export type T_ENABLEEVENT = {
	nm		: string;
	enabled	: boolean;
}
// [clear_lay]：レイヤの見た目を初期値へ戻し、中身（画像／文字＋ボタン）も捨てる。
//	aLayNm=nullは全レイヤ（layer属性の省略）
export type T_CLEARLAY = {
	aLayNm	: string[] | null;
	page	: T_PAGE_BOTH;
}
// [er]（文字消去）。本家の[er]は TxtLayer.clearLay()（TxtLayer.ts:857）を表裏に呼び、
//	その中で本文と**ボタンを両方**捨てたうえで Layer.clearLay()（:420）が変形まわりを既定へ戻す。
//	[clear_lay]と違って位置や見た目（style/left/top/b_pic…）は残すので、専用の口を用意する
export type T_CLEARTXTLAY = {
	nm		: string;
	page	: T_PAGE_BOTH;
	clearFilter	: boolean;	// [er clear_filter=true]。本家の既定はfalse
}
// [er]が既定へ戻す属性（本家 Layer.ts:420）。**visibleと位置は含まない**
// 本家は座標へ「拡縮込みの範囲×|scale|」（＝scale²×実寸）を足し引きする。寄せの指定ではその分が打ち消し合う
const flipOf = (scale = 1, center: boolean, far: boolean)=> scale < 0
	? center ? (scale * scale + 1) / 2 : far ? 1 : scale * scale
	: 0;

const A_ER_RESET_KEY = ['alpha', 'blendmode', 'pivot_x', 'pivot_y', 'rotation', 'scale_x', 'scale_y', 'flip_x', 'flip_y'] as const;
// [add_filter]/[clear_filter]/[enable_filter]と[lay filter=…]。
//	3タグを1つのアクションにまとめてあるのは、対象レイヤの選び方（aLayNm=nullは全レイヤ）と
//	ページの扱い（both可）が全く同じで、違うのは配列をどういじるかだけのため
export type T_CHGFILTER = {
	aLayNm	: string[] | null;
	page	: T_PAGE_BOTH;
	mode	: 'add' | 'replace' | 'clear' | 'enable';
	flt?	: T_FLT;		// add/replace用
	index?	: number;		// enable用
	enabled?: boolean;		// enable用
}
// [add_fx]/[clear_fx]（分家独自の試作。ANIMATION_RESEARCH.md §7）。対象の選び方は
//	[add_filter]と同じ（aLayNm=nullは全レイヤ、page=bothで両面）。grpレイヤ専用。
export type T_CHGFX = {
	aLayNm	: string[] | null;
	page	: T_PAGE_BOTH;
	mode	: 'add' | 'clear' | 'enable' | 'done';
	fx?		: T_FX;				// add用
	names?	: string[] | null;	// clear/enable/done用。null＝そのレイヤのfx全部（doneでは無名one-shot）
	index?	: number;			// enable用（[enable_filter]由来。layer=併用でそのレイヤのN番目）
	enabled?: boolean;			// enable用（[pause_fx]=false／[resume_fx]=true）
}
// [lay float=/index=/dive=]：レイヤの重なり順。**表裏とも同じ順に動かす**ので、page指定は無い
//	（本家 LayerMng.ts:489 も#fore/#backの両方をsetChildIndexする）
export type T_MOVELAY = {
	nm		: string;
	mode	: 'float' | 'index' | 'dive';
	index?	: number;
	dive?	: string;
}
export type T_CHGSTR = {
	nm	: string;
	page: T_PAGE_BOTH;	// [er]（ページ両面の文字消去）だけが'both'を使う
	// 論理値（平文）と表示用（表示単位の並び）の両方を持つ。chgPicの fn と src と同じ関係で、
	//	割るのはScriptMng（Txt.ts splitCh）の仕事。strはルビを除いた本文＝
	//	const.sn.last_page_plain_text と同じ物なので、テストや読み上げはこちらを見れば良い
	str	: string;
	aCh	: T_CH[];
	// [clear_text]/[er]/[p]再開クリア由来か。本文が同じ内容で消去→再表示されても TxtLayer が
	//	出現演出を撃ち直せるよう、そのレイヤの clrGen（消去世代）を +1 する
	hard?: boolean;
}
// [button]タグで文字レイヤ（UIコンテナ）にボタンを乗せる（独立レイヤにはしない）
export type T_ADDBTN = {
	layerNm	: string;	// 乗せ先の文字レイヤnm
	page	: T_PAGE;
	nm?		: string;	// [button nm=…]。省略時はここで通し番号を振る（下記 addBtn 参照）
	text	: string;
	label	: string;
	call?	: boolean;	// [button call=true]指定時：クリックでjumpではなくcall（サブルーチンコール）する
	fn?		: string;	// [button fn=...]指定時：別スクリプトのラベルへ飛ぶ（label省略時はそのファイルの先頭）
	arg?	: string;	// [button arg=...]。クリック時に&sn.eventArgとして受け取れる（本家 Main.ts:174）
	url?	: string;	// [button url=...]指定時：ラベルへ飛ばず別タブでURLを開く（fn・labelより優先。本家 Main.ts:179）
	sty?	: T_BTN_STY;	// 配置・寸法・変形（書かれた属性だけ）
}
// crypto:true構成の復号待ちを埋める引数（fillPic/fillBPic/fillBtnPic）。fnは待っている論理名
export type T_FILLPIC = {
	nm		: string;
	fn		: string;
	src		: string;
	aFace	: {fn: string; src: string}[];
};
export type T_FILLBPIC = {
	nm		: string;
	fn		: string;
	src		: string;
};
export type T_FILLBTNPIC = {
	layerNm	: string;
	nm		: string;
	pic?	: string;
	src?	: string;
	b_pic?	: string;
	b_src?	: string;
};

// [button]の既定フォント（本家 CmnInterface.ts:349 の sn.button.fontFamily と同じHiragino系スタック）
export const DEF_BTN_FONT = `'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif`;

export type T_INIT_FNCS = Readonly<Pick<T_STATE, 'addLayer'|'chgPic'|'chgBAlpha'|'chgBPic'|'chgBackClear'|'setBackAlpha'|'setBtnFont'|'chgStr'|'chgLay'|'defChStyle'|'setChWait'|'setAutowc'|'getLaySty'|'getForeIdx'|'getPages'|'getPagesJson'|'replace'|'clearLay'|'clearTxtLay'|'moveLay'|'chgFilter'|'chgFx'|'fillFxTex'|'enableEvent'|'addBtn'|'fillPic'|'fillBPic'|'fillBtnPic'|'addTitle'|'toggleFullScr'|'setWait'|'requestSkip'|'setSkipping'|'startTrans'|'finishTrans'|'startQuake'|'finishQuake'|'setReadBack'|'setStyPaging'|'setNextChHint'>
	// 文字送り演出（Web Animations API）実行中かの最新値。オート読み・既読スキップの待ち時間カウント開始を
	//	演出完了まで遅らせるため（ScriptMng#scheduleResume）。isTypingはstateの値そのものだと
	//	attachTsx時点のスナップショットで固まってしまうので、関数越しに読む
	& {isTyping: ()=> boolean}>;


// 指定ページのレイヤ配列を差し替えるための下ごしらえ。
//	aPageは[0]と[1]で同じ順・同じレイヤ名が並んでいる前提（addLayerが必ず両面へ足すため）
function pickPage(s: T_STATE, page: T_PAGE): {idx: 0 | 1; aLay: T_LAY[]} {
	const idx = page === 'fore' ? s.foreIdx : (1 - s.foreIdx) as 0 | 1;
	return {idx, aLay: [...s.aPage[idx]]};
}
function putPage(s: T_STATE, idx: 0 | 1, aLay: T_LAY[]): {aPage: [T_LAY[], T_LAY[]]} {
	const aPage: [T_LAY[], T_LAY[]] = [s.aPage[0], s.aPage[1]];
	aPage[idx] = aLay;
	return {aPage};
}
// page='both' なら両面、'fore'/'back' なら該当面だけに fn を当てて差分を返す。
//	clearTxtLay/clearLay/chgFilter/chgFx/chgStr/enableEvent の共通骨格（[er] だけが 'both'）
function mutatePages(s: T_STATE, page: T_PAGE_BOTH, fn: (aLay: T_LAY[])=> void): {aPage: [T_LAY[], T_LAY[]]} {
	if (page === 'both') return {aPage: s.aPage.map(a=> {
		const aLay = [...a]; fn(aLay); return aLay;
	}) as [T_LAY[], T_LAY[]]};
	const {idx, aLay} = pickPage(s, page);
	fn(aLay);
	return putPage(s, idx, aLay);
}
// aLayNm=null/undefined は全レイヤ（本家 LayerMng.#getLayers()）、指定ありは各名前を引いて
//	（無ければ例外）fn1 を当てる。clearLay/chgFilter/chgFx の対象選択
function eachTargetLay(aLay: T_LAY[], aLayNm: readonly string[] | null | undefined, fn1: (e: T_LAY)=> void): void {
	if (! aLayNm) {aLay.forEach(fn1); return}
	for (const nm of aLayNm) {
		const e = aLay.find(e=> e.nm === nm);
		if (! e) throw `存在しないレイヤ ${nm} です`;
		fn1(e);
	}
}
// 表裏両面の、指定名のレイヤを差し替える（fillPic系）。fncが同じ物を返せば変化なし
function fillLays(s: T_STATE, nm: string, fnc: (e: T_LAY)=> T_LAY): Partial<T_STATE> {
	let hit = false;
	const aPage = s.aPage.map(a=> a.map(e=> {
		if (e.nm !== nm) return e;
		const e2 = fnc(e);
		hit ||= e2 !== e;
		return e2;
	})) as [T_LAY[], T_LAY[]];
	// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 型の上では不要だが、実行時の備えに残す
	return hit ? {aPage} : {};
}
// [trans]の完了処理（本家 LayerMng.ts:612 comp()）。呼ぶのは finishTrans と、
//	演出なし（time<=0）の startTrans。foreIdxの反転とレイヤの入れ替え・複製をまとめてやる
function finTrans(s: T_STATE, aLayNm: string[] | null): Partial<T_STATE> {
	const fi = s.foreIdx;
	const bi = (1 - fi) as 0 | 1;
	const fore = s.aPage[fi], back = s.aPage[bi];
	const skip = (nm: string)=> aLayNm !== null && ! aLayNm.includes(nm);
	const pick = (a: T_LAY[], b: T_LAY[])=> a.map(e=> skip(e.nm) ? b.find(f=> f.nm === e.nm) ?? e : e);

	// 交換対象外は表裏を入れ替え（foreIdx反転後も元のまま）、交換対象はそのまま反転に任せる
	const aPage: [T_LAY[], T_LAY[]] = [[], []];
	aPage[bi] = pick(back, fore);
	aPage[fi] = pick(fore, back);
	// 反転後、交換対象のレイヤについて新しい裏へ新しい表を写す（本家 Pages.transPage の back.copy(fore)）。
	//	これが無いと新しい裏が1つ前の画面のまま残り、次の[trans]で巻き戻る
	aPage[fi] = aPage[fi].map(e=> skip(e.nm)
		? e
		: structuredClone(aPage[bi].find(f=> f.nm === e.nm) ?? e));
	return {aPage, foreIdx: bi, trans: null};
}

// [lay style=…]のCSSをプロパティ単位でマージする（本家 TxtStage.ts:194 lay()は一時<span>へ
//	cssTextを流し込みCSSOMでプロパティを取り出して既存styleへ1つずつ上書きするが、storeはDOM非依存
//	（store_lay.test.ts参照）を保つため文字列パースで代替する。空文字指定（本家の else 節）は
//	全消去として扱う
function mergeCssText(oldCss: string | undefined, newCss: string): string {
	const parse = (css: string)=> {
		const m = new Map<string, string>();
		for (const decl of css.split(';')) {
			const i = decl.indexOf(':');
			if (i < 0) continue;
			const k = decl.slice(0, i).trim();
			const v = decl.slice(i + 1).trim();
			if (k && v) m.set(k, v);
		}
		return m;
	};
	const m = parse(oldCss ?? '');
	for (const [k, v] of parse(newCss)) m.set(k, v);
	return [...m].map(([k, v])=> `${k}: ${v};`).join(' ');
}

// レイヤ1件を探す（見つからない・種別違いは例外）
function findLay<C extends 'grp' | 'txt'>(aLay: T_LAY[], nm: string, cls: C) {
	const e = aLay.find(e=> e.nm === nm);
	if (! e) throw `存在しないレイヤ ${nm} です`;
	if (e.cls !== cls) throw `${nm} は${cls === 'grp' ? '画像' : '文字'}レイヤではありません`;
	return e as Extract<T_LAY, {cls: C}>;
}


export const useStore = create<T_STATE>()((set, get)=> ({	// わざとカーリー化
	txt		: '',
	addTxt	: t=> set(s=> ({txt: s.txt + t})),
	clearTxt: ()=> set(()=> ({txt: ''})),

	aPage	: [[], []],
	foreIdx	: 0,

	// 組み込みの`default`だけ入った状態から始める（本家 TxtLayer.ts:120/133 が起動時に定義する）
	hChIn	: {[CH_DEF_NM]: CH_IN_DEF},
	hChOut	: {[CH_DEF_NM]: CH_OUT_DEF},
	defChStyle: ({kind, nm, sty}: T_DEFCHSTYLE)=> set(s=> kind === 'in'
		? {hChIn : {...s.hChIn,  [nm]: sty}}
		: {hChOut: {...s.hChOut, [nm]: sty}}),

	// 本家 CmnInterface.ts:223 の初期値（sys:が未設定のときの10ms）と揃える
	chWait	: 10,
	setChWait: (v: number)=> set(()=> ({chWait: v})),
	autowc	: {enabled: false, h: {}},
	setAutowc: (a: T_AUTOWC)=> set(()=> ({autowc: a})),
	// 差し替え前の画面で走っていた[trans]・[quake]は持ち込まない
	replace	: (arg: string)=> set(()=> ({
		...JSON.parse(arg) as {aPage: [T_LAY[], T_LAY[]]; foreIdx: 0 | 1},
		trans: null, quake: null,
	})),
	addLayer: (arg: T_LAY)=> set(s=> {
		// レイヤ名（nm）はcls（grp/txt）をまたいで全体で一意である前提
		//	（chgPic/chgStrがcls不問でnmだけを検索キーにしているため）。
		//	重複したまま追加するとStage.tsxのkey={l.nm}が衝突し、Reactの
		//	「Encountered two children with the same key」警告や表示不具合の原因になる。
		if (s.aPage[0].some(e=> e.nm === arg.nm)) throw `レイヤ名 ${arg.nm} は既に使用されています（既存の${s.aPage[0].find(e=> e.nm === arg.nm)!.cls}レイヤと重複）`;

		// レイヤは必ず表裏の両面に作る（本家 Pages も1レイヤにつきfore/backの2枚を持つ）。
		//	両面で同じ順に並ぶので、以降はnm検索でも添字でも対応が取れる
		return {aPage: [
			[...s.aPage[0], structuredClone(arg)],
			[...s.aPage[1], structuredClone(arg)],
		] as [T_LAY[], T_LAY[]]};
	}),
	// [button]タグ：指定した文字レイヤ（UIコンテナ）のaBtnにボタンを1件追加する。
	//	独立レイヤ（cls:'btn'）としてはscopedしないことで、文字レイヤごと表示/非表示を一括で切り替えられる
	addBtn	: ({layerNm, page, nm, text, label, call, fn, arg, url, sty}: T_ADDBTN)=> {
		set(s=> {
			const {idx, aLay} = pickPage(s, page);
			const e = findLay(aLay, layerNm, 'txt');
			// nmはReactのkeyになるので同一レイヤ内で一意でなければならない。
			//	**本家にボタン名の概念は無い**（Buttonはコンテナの子として積まれるだけ）ので、
			//	省略時は追加順の通し番号で振る。labelを流用していた頃は、テンプレの[sys_menu]が
			//	fn違い・label=*mainのボタンを3つ並べるところで衝突していた。
			//	aBtnは「追加」と「[clear_lay]で全消し」しかされないので、添字は一意で足りる
			// 空文字も未指定と同じ扱い。決めた名前はset()の外で返す
			// eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing, no-param-reassign
			if (nm === undefined) nm = `${label || fn || 'btn'}#${String(e.aBtn.length)}`;
			else if (e.aBtn.some(b=> b.nm === nm)) throw `ボタン名 ${nm} はレイヤ ${layerNm} 内で既に使用されています`;

			e.aBtn = [...e.aBtn, {nm, text, label, ...call !== undefined ? {call} : {}, ...fn !== undefined ? {fn} : {}, ...arg !== undefined ? {arg} : {}, ...url !== undefined ? {url} : {}, ...sty !== undefined ? {sty} : {}}];
			return putPage(s, idx, aLay);
		});
		return nm!;	// set()の中で確定させた値（未指定時の通し番号込み）をそのまま返す
	},
	chgPic	: ({nm, page, fn, src, isSheet, isMovie, aFace}: T_CHGPIC)=> set(s=> {
		const {idx, aLay} = pickPage(s, page);
		const e = findLay(aLay, nm, 'grp');

		e.fn = fn;
		e.src = src;
		e.isSheet = isSheet;
		e.isMovie = isMovie;
		if (aFace !== undefined) e.aFace = aFace;	// [lay face=...]省略時（undefined）は直前のfaceを維持
		return putPage(s, idx, aLay);
	}),
	chgBAlpha	: ({nm, page, b_alpha, isFixed}: T_CHGBALPHA)=> set(s=> {
		const {idx, aLay} = pickPage(s, page);
		const e = findLay(aLay, nm, 'txt');

		// レイヤ全体ではなく文字レイヤ背景の不透明度のみ（TxtLayer.tsxで背景のアルファとして反映）
		if (b_alpha !== undefined) e.b_alpha = b_alpha;
		if (isFixed !== undefined) e.b_alpha_isfixed = isFixed;
		return putPage(s, idx, aLay);
	}),
	chgBPic	: ({nm, page, fn, src}: T_CHGBPIC)=> set(s=> {
		const {idx, aLay} = pickPage(s, page);
		const e = findLay(aLay, nm, 'txt');

		e.b_pic = fn;
		e.b_src = src;
		return putPage(s, idx, aLay);
	}),
	// [lay back_clear=true]：背景を初期状態へ戻す（本家 TxtLayer.ts:376-385 の
	//	b_color=0x000000/b_alpha=0/b_alpha_isfixed=false/b_pic=''と同じ）
	chgBackClear	: ({nm, page}: T_CHGBACKCLEAR)=> set(s=> {
		const {idx, aLay} = pickPage(s, page);
		const e = findLay(aLay, nm, 'txt');

		delete e.b_color;
		e.b_alpha = 0;
		e.b_alpha_isfixed = false;
		delete e.b_pic;
		delete e.b_src;
		return putPage(s, idx, aLay);
	}),
	// [lay]のレイヤ共通属性。書かれた属性だけを上書きする（本家 Layer.lay() も `'x' in hArg` で判定）
	chgLay	: ({nm, page, sty, reposition, byTsy, stay}: T_CHGLAY)=> set(s=> {
		const {idx, aLay} = pickPage(s, page);
		const e = aLay.find(e=> e.nm === nm);
		if (! e) throw `存在しないレイヤ ${nm} です`;
		// b_color/style/文字組み（ffs/noffs/bura/r_align/kinsoku_*/break_fixed*）/pl・pr・pt・pbは文字レイヤ専用。画像・プラグインレイヤへ来たら黙って無視せず知らせる
		if (! isTxtLay(e) && (sty.b_color !== undefined || sty.style !== undefined
			|| sty.ffs !== undefined || sty.noffs !== undefined || sty.bura !== undefined
			|| sty.r_align !== undefined || sty.kinsoku_sol !== undefined || sty.kinsoku_eol !== undefined
			|| sty.kinsoku_dns !== undefined || sty.kinsoku_bura !== undefined
			|| sty.break_fixed !== undefined || sty.break_fixed_left !== undefined || sty.break_fixed_top !== undefined
			|| sty.pl !== undefined || sty.pr !== undefined || sty.pt !== undefined || sty.pb !== undefined))
			throw `${nm} は文字レイヤではありません（b_color/style/ffs/noffs/bura/r_align/kinsoku_*/break_fixed*/pl/pr/pt/pbは文字レイヤ専用）`;

		// 禁則の競合チェック（本家 Hyphenation.lay()。行頭禁則との重複はチェック対象外）。
		//	マージ後の値（新規指定 → そのレイヤの現在値 → 既定）で判定する必要があるので、
		//	状態を持たないエンジン側ではなくここで行う
		if (isTxtLay(e) && (sty.kinsoku_eol !== undefined || sty.kinsoku_dns !== undefined || sty.kinsoku_bura !== undefined)) {
			chkKinsoku(
				sty.kinsoku_eol ?? e.kinsoku_eol ?? DEF_KINSOKU.eol,
				sty.kinsoku_dns ?? e.kinsoku_dns ?? DEF_KINSOKU.dns,
				sty.kinsoku_bura ?? e.kinsoku_bura ?? DEF_KINSOKU.bura,
			);
		}

		// left/align_x、top/align_yは排他（本家 Layer.ts:513-532 相当）。「このleft/topは絶対座標への
		//	置き直しか、現在位置からの相対移動か」は呼ぶ側だけが分かる（[lay left=]・絶対区間を含む
		//	[tsy]は前者、[fg2_squat]等の相対[tsy]は後者）ので、payloadのrepositionで明示してもらう。
		//	絶対置き直しの軸は寄せを落とす（残ると新しいleftへ古い-50%等のtranslateが二重に乗って
		//	表示位置が幅・高さの半分ぶんずれる。以前はstoreが「align無しのleft更新＝絶対」と
		//	推測していたが、相対の揺らしまで巻き込んで立ち絵がbottom寄せを失う不具合の元だった）
		if (reposition === 'x' || reposition === 'xy') delete e.align_x;
		if (reposition === 'y' || reposition === 'xy') delete e.align_y;

		// styleは属性まるごとの置き換えではなく、本家同様CSSプロパティ単位で既存styleへ足す
		//	（[lay style='text-shadow:…']だけを送るシーン転換タグが、先に指定済みの
		//	width/height/writing-mode等を消してしまっていた不具合の修正）
		const sty2 = isTxtLay(e) && sty.style !== undefined
			? {...sty, style: sty.style ? mergeCssText(e.style, sty.style) : ''}
			: sty;
		Object.assign(e, sty2);

		// 反転のずらし。[lay]で位置か拡縮を指定したら決め直す（本家 Layer.setXY()）。画像レイヤだけ：
		//	本家の文字レイヤは本文がDOMで範囲に入らず、[button]は setXY() を通らないので、ずれない。
		//	[tsy]は保つ。絶対指定の軸は本家が座標をそのまま書くので外す（途中の値はstyで来る）
		if (byTsy) {
			if ((reposition === 'x' || reposition === 'xy') && sty.flip_x === undefined) delete e.flip_x;
			if ((reposition === 'y' || reposition === 'xy') && sty.flip_y === undefined) delete e.flip_y;
		}
		else if (e.cls === 'grp' && ! stay) {	// pos=stayは座標を変えない（本家 setXYByPos()）
			if (sty.scale_x !== undefined || sty.left !== undefined || sty.s_right !== undefined) {
				const f = flipOf(e.scale_x, e.align_x === 'center', e.align_x === 'right' || e.s_right !== undefined);
				if (f) e.flip_x = f;
				else delete e.flip_x;
			}
			if (sty.scale_y !== undefined || sty.top !== undefined || sty.s_bottom !== undefined) {
				const f = flipOf(e.scale_y, e.align_y === 'middle', e.align_y === 'bottom' || e.s_bottom !== undefined);
				if (f) e.flip_y = f;
				else delete e.flip_y;
			}
		}
		return putPage(s, idx, aLay);
	}),
	// [tsy]（トゥイーン）の開始値を読むための唯一の読み出し口。setterではないのでgetを使う。
	//	「現在値からの相対」（[tsy left='=100']）と、motion（Tw.ts）へ渡す開始値のために要る。
	//	未指定の属性は値を持たない（＝各レイヤのCSS既定）ので、ここではundefinedのまま返し、
	//	既定値の穴埋めは呼ぶ側（ScriptMngのH_TSY_DEF）に任せる
	getLaySty: (nm: string, page: T_PAGE)=> {
		const s = get();
		const aLay = s.aPage[page === 'fore' ? s.foreIdx : (1 - s.foreIdx) as 0 | 1];
		const e = aLay.find(e=> e.nm === nm);
		if (! e) throw `存在しないレイヤ ${nm} です`;

		const sty: T_LAY_STY = {};
		for (const k of A_LAY_STY_KEY) if (e[k] !== undefined) Object.assign(sty, {[k]: e[k]});
		return sty;
	},
	getForeIdx: ()=> get().foreIdx,
	getPages: ()=> {
		const s = get();
		return {fore: s.aPage[s.foreIdx], back: s.aPage[(1 - s.foreIdx) as 0 | 1]};
	},
	getPagesJson: ()=> {
		// [trans]の演出中は**演出が終わった状態**を写す。復元すると[trans]の後ろから流れ直すので、
		//	交換前を写すと新しい場面が表に出ないままになる（本文はScriptEngine#nowMarkPart()が同様）
		const s = get();
		const {aPage, foreIdx} = s.trans ? {...s, ...finTrans(s, s.trans.aLayNm)} : s;
		return JSON.stringify({aPage, foreIdx});
	},
	// [enable_event]：表裏どちらのページにも同じ値を入れる。
	//	本家はレイヤ（Pagesの片面ではなくレイヤ自体）が持つ状態なので、[trans]で入れ替わっても揺れないようにする
	enableEvent: ({nm, enabled}: T_ENABLEEVENT)=> set(s=> mutatePages(s, 'both', aLay=> {
		findLay(aLay, nm, 'txt').enabled = enabled;
	})),
	// [clear_lay]：見た目を初期値へ戻し、中身も捨てる（本家 Layer.clearLay()＋各レイヤのoverride）。
	//	**visibleだけは触らない**（本家のコメント「visibleは触らない」そのまま）
	// [er]用（本家 TxtLayer.clearLay()＋Layer.clearLay()）。**本文（str/aCh）はchgStrが別に消す**ので、
	//	ここでやるのはボタンの消去と**変形まわりの属性を既定へ戻す**こと。
	//	戻すのは本家 Layer.ts:420 と同じ範囲＝alpha・blendmode・pivot・角度・拡縮で、
	//	**visibleと位置（left/top/寄せ）・b_color/style等の見た目には触らない**
	//	（位置まで戻すのは[clear_lay]の仕事。本家も #er() は clearLay(hArg) しか呼ばない）。
	//	フィルターは clear_filter=true のときだけ落とす（本家の既定はfalse）
	clearTxtLay: ({nm, page, clearFilter}: T_CLEARTXTLAY)=> set(s=> mutatePages(s, page, aLay=> {
		const e = findLay(aLay, nm, 'txt');
		if (e.aBtn.length > 0) e.aBtn = [];
		// eslint-disable-next-line @typescript-eslint/no-dynamic-delete -- 名前を鍵にした辞書から消す
		for (const k of A_ER_RESET_KEY) delete e[k];
		if (clearFilter) delete e.aFlt;
	})),
	clearLay: ({aLayNm, page}: T_CLEARLAY)=> set(s=> {
		const clr1 = (e: T_LAY)=> {
			// 見た目は「未指定」へ戻す（＝各レイヤのCSS既定に従う）。
			//	**visibleと位置（left/top・寄せ・s_right/s_bottom）には触らない**。本家
			//	Layer.clearLay()（Layer.ts:292）は alpha・blendMode・pivot・angle・scale
			//	（＋clear_filter時のfilters）しか戻さず、ctn.x/yには最初から触れていない。
			//	以前はvisible以外のA_LAY_STY_KEY全部を消しており、位置系まで巻き込んで
			//	消していた（sn_kowloon実機で発覚：[txt_lay_fullscreen]がtop=40で置いた
			//	mesレイヤが、直後の[clear_lay layer=mes]でtop=undefinedへ戻り、ボタンが
			//	本家よりずっと上に詰まって表示される不具合になっていた。2026-09-15）
			for (const k of A_LAY_STY_KEY) {
				if (k === 'visible' || k === 'left' || k === 'top'
				|| k === 'align_x' || k === 'align_y' || k === 's_right' || k === 's_bottom') continue;
				// eslint-disable-next-line @typescript-eslint/no-dynamic-delete -- 名前を鍵にした辞書から消す
				delete e[k];
			}
			if (isGrpLay(e)) {e.fn = ''; e.src = ''; e.aFace = []}
			// bura/kinsoku_*は[clear_lay]で変更しない（本家 TxtLayer.ts:857 #clearLay()もHyphenationに触らない。
			//	docs/tag.htmlのbura欄も既定値「現在値」＝クリアしても引き継ぐ、と明記）
			else if (isTxtLay(e)) {e.str = ''; e.aCh = []; e.clrGen = (e.clrGen ?? 0) + 1; e.aBtn = []; delete e.b_color; delete e.style; delete e.ffs; delete e.noffs; delete e.r_align; delete e.b_pic; delete e.b_src; delete e.b_alpha_isfixed; e.b_alpha = 1; delete e.pl; delete e.pr; delete e.pt; delete e.pb}
			// プラグインレイヤーはstoreに中身を持たない（中身の実体・クリアはDOM側 PlgLayMng が持つ）ので、
			//	共通の見た目（上のA_LAY_STY_KEYループ）を戻すだけでよい
		};
		return mutatePages(s, page, aLay=> eachTargetLay(aLay, aLayNm, clr1));
	}),
	// [lay float=/index=/dive=]：レイヤの重なり順。配列の並びがそのまま描画順（後ろほど手前）。
	//	**表裏を必ず同じ並びに保つ**：addLayerが両面へ同順で足す前提を、他の処理
	//	（pickPage/putPage・[trans]のレイヤ複製）が当てにしているため、片面だけ動かせない
	moveLay	: ({nm, mode, index, dive}: T_MOVELAY)=> set(s=> {
		const a0 = s.aPage[0];
		const from = a0.findIndex(e=> e.nm === nm);
		if (from < 0) throw `存在しないレイヤ ${nm} です`;

		let to: number;
		switch (mode) {
		case 'float':	// 最前面へ（本家は setChildIndex(children.length -1)）
			to = a0.length - 1;
			break;
		case 'index':
			to = Math.min(Math.max(0, index ?? 0), a0.length - 1);
			break;
		case 'dive': {	// 指定レイヤのすぐ下へ潜り込む
			if (nm === dive) throw `[lay] 属性 layerとdiveが同じ【${dive}】です`;
			const d = a0.findIndex(e=> e.nm === dive);
			if (d < 0) throw `[lay] 属性 dive【${String(dive)}】が不正です。レイヤーがありません`;
			to = d > from ? d - 1 : d;	// 自分が抜けた分だけ下がる（本家 --idx_dive と同じ）
			break;
		}
		}
		if (to === from) return {};

		return {aPage: s.aPage.map(a=> {
			const b = [...a];
			b.splice(to, 0, ...b.splice(from, 1));
			return b;
		}) as [T_LAY[], T_LAY[]]};
	}),
	// フィルター（本家 LayerMng.ts:836 #add_filter() 他）。対象レイヤの選び方とページの扱いは
	//	[clear_lay]と同じ（aLayNm=nullは全レイヤ、page=bothで両面）
	chgFilter: ({aLayNm, page, mode, flt, index, enabled}: T_CHGFILTER)=> set(s=> {
		const chg1 = (e: T_LAY)=> {
			switch (mode) {
			case 'add':		e.aFlt = [...e.aFlt ?? [], flt!];	break;
			case 'replace':	e.aFlt = [flt!];	break;	// [lay filter=…]は置き換え
			case 'clear':	delete e.aFlt;		break;
			case 'enable': {
				const a = [...e.aFlt ?? []];
				const i = index ?? 0;
				// 本家 #enable_filter2() と同じ検査（フィルターが無い／個数を越えている）
				if (a.length === 0) throw `${e.nm} にフィルターがありません`;
				if (a.length <= i) throw `${e.nm} のフィルターの個数（${String(a.length)}）を越えています`;
				a[i] = {...a[i]!, enabled: enabled ?? true};
				e.aFlt = a;
				break;
			}
			}
		};
		return mutatePages(s, page, aLay=> eachTargetLay(aLay, aLayNm, chg1));
	}),
	// [add_fx]/[clear_fx]/[pause_fx]/[resume_fx]（分家独自の試作。ANIMATION_RESEARCH.md §7）。
	//	chgFilterと同じ骨格。fxはgrpレイヤ専用なので、対象がgrpでなければ黙って飛ばす（[clear_lay]
	//	相当のミスでtxtレイヤに来ても実害が無いように。逆に[add_fx]でtxtを指定したときは例外にする）
	chgFx: ({aLayNm, page, mode, fx, names, index, enabled}: T_CHGFX)=> set(s=> {
		const chg1 = (e: T_LAY)=> {
			if (! isGrpLay(e)) {
				if (mode === 'add') throw `[add_fx] ${e.nm} はgrpレイヤ（立ち絵）ではありません`;
				return;	// [clear_fx]/[pause_fx]/[resume_fx]は非grpを素通し
			}
			if (mode === 'clear') {
				if (! names) {delete e.aFx; return}
				const a = (e.aFx ?? []).filter(f=> ! f.name || ! names.includes(f.name));
				if (a.length > 0) e.aFx = a; else delete e.aFx;
				return;
			}
			if (mode === 'done') {
				// one-shot タイマー自然経過（ScriptMng.#markFxDone）：記述子へ done を焼く。
				//	names 指定＝名前一致、names null＝無名 one-shot（timer 側の name='' ＝ store では
				//	'' か採番済み #fxN。人間がつけた名前は除く）。[save] に載り、[load] 復元後は
				//	FxRunner が「経過済み」として扱う（keep→最終フレーム／非 keep→即・素通し）
				const a = e.aFx;
				if (! a) return;
				e.aFx = a.map(f=> {
					if (! (f.time > 0) || f.done) return f;
					const hit = names ? names.includes(f.name) : ! f.name || /^#fx\d+$/.test(f.name);
					return hit ? {...f, done: true as const} : f;
				});
				return;
			}
			if (mode === 'enable') {
				// [pause_fx]/[resume_fx]：記述子は残し enabled だけ差し替える（[enable_filter]と同じノリ）。
				//	index= 指定はそのレイヤのN番目、name= 指定は名前付きの一致、どちらも省略なら全部
				const a = e.aFx ?? [];
				if (a.length === 0) return;	// fx が無ければ黙って素通し（[clear_fx]の非grp素通しと同じ緩さ）
				const en = enabled ?? true;
				if (index !== undefined) {
					if (index < 0 || index >= a.length) throw `${e.nm} の fx の個数（${String(a.length)}）を越えています`;
					e.aFx = a.map((f, i)=> i === index ? {...f, enabled: en} : f);
				}
				else if (names) e.aFx = a.map(f=> f.name && names.includes(f.name) ? {...f, enabled: en} : f);
				else e.aFx = a.map(f=> ({...f, enabled: en}));
				return;
			}
			// add：name指定があれば同名を置換（[tsy]の「同名で再開」と同じ）。
			//	無名（name='')はそのレイヤの aFx 内で #fxN を採番（人間が name= に書かない
			//	`#` 前置。[tsy_frame] の `frm\nID` と同じ衝突回避）。カウンタは別に持たず
			//	既存 #fxN の最大+1 を使う＝aFx がしおり(getPagesJson/replace)で丸ごと
			//	round-trip するので採番も自動で復元される（ANIMATION_RESEARCH.md §7）
			const a = [...e.aFx ?? []];
			let f = fx!;
			if (! f.name) {
				const mx = a.reduce((m, x)=> {
					const g = /^#fx(\d+)$/.exec(x.name);
					return g ? Math.max(m, Number(g[1])) : m;
				}, 0);
				f = {...f, name: `#fx${String(mx + 1)}`};
			}
			const i = a.findIndex(x=> x.name === f.name);
			if (i >= 0) a[i] = f; else a.push(f);
			e.aFx = a;
		};
		return mutatePages(s, page, aLay=> eachTargetLay(aLay, aLayNm, chg1));
	}),
	fillPic: ({nm, fn, src, aFace}: T_FILLPIC)=> set(s=> fillLays(s, nm, e=> {
		if (! isGrpLay(e)) return e;

		const base = e.fn === fn && ! e.src && src !== '';
		const face = (f: {fn: string; src: string})=> f.src ? undefined : aFace.find(g=> g.fn === f.fn && g.src);
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 型の上では不要だが、実行時の備えに残す
		if (! base && ! e.aFace?.some(face)) return e;

		return {...e, ...base ? {src} : {},
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 型の上では不要だが、実行時の備えに残す
			...e.aFace ? {aFace: e.aFace.map(f=> {const g = face(f); return g ? {...f, src: g.src} : f})} : {}};
	})),
	fillBPic: ({nm, fn, src}: T_FILLBPIC)=> set(s=> fillLays(s, nm, e=>
		isTxtLay(e) && e.b_pic === fn && ! e.b_src && src ? {...e, b_src: src} : e)),
	// 対象ボタンが[clear_lay]等で既に消えていたら何もしない
	fillBtnPic: ({layerNm, nm, pic, src, b_pic, b_src}: T_FILLBTNPIC)=> set(s=> fillLays(s, layerNm, e=> {
		if (! isTxtLay(e)) return e;

		let hit = false;
		const aBtn = e.aBtn.map(b=> {
			if (b.nm !== nm || ! b.sty) return b;
			const add = {
				...src && b.sty.pic === pic && ! b.sty.src ? {src} : {},
				...b_src && b.sty.b_pic === b_pic && ! b.sty.b_src ? {b_src} : {},
			};
			if (Object.keys(add).length === 0) return b;
			hit = true;
			return {...b, sty: {...b.sty, ...add}};
		});
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 型の上では不要だが、実行時の備えに残す
		return hit ? {...e, aBtn} : e;
	})),
	fillFxTex: (tex: string, texSrc: string)=> set(s=> {
		const wait = (f: T_FX)=> f.tex === tex && ! f.texSrc;
		return {aPage: s.aPage.map(a=> a.map(e=> isGrpLay(e) && e.aFx?.some(wait)
			? {...e, aFx: e.aFx.map(f=> wait(f) ? {...f, texSrc} : f)}
			: e)) as [T_LAY[], T_LAY[]]};
	}),
	// [er]だけが'both'＝両面の文字を消す。片面だけだと[trans]で裏が表に出たときに
	//	前の場面の文字が蘇ってしまう（本家 hTag.er「ページ両面の文字消去」）
	chgStr	: ({nm, page, str, aCh, hard}: T_CHGSTR)=> set(s=> mutatePages(s, page, aLay=> {
		const e = findLay(aLay, nm, 'txt');
		e.str = str;
		e.aCh = aCh;
		if (hard) e.clrGen = (e.clrGen ?? 0) + 1;	// 消去世代を進める（TxtLayerが再アニメの判断に使う）
	})),

	trans		: null,
	// [trans]開始。演出の主役は「表ページを次第に透明にし、下から裏ページを出す」こと（Stage.tsx）。
	//	**ここでは中身を一切いじらない**。交換対象外レイヤの入れ替えは finishTrans（＝完了時）の担当で、
	//	開始時にやると演出の最中に表の見た目が先に変わってしまう
	//	（実機テンプレで「場面転換のたびに一瞬真っ黒がちらつく」の正体）。
	//	演出中の「交換対象レイヤは裏・それ以外は表」という合成は Stage.tsx が描画時に行う
	//	（本家 LayerMng.ts:648 `const lay = sDoTrans.has(ln) ? back : fore` と同じ）
	startTrans	: ({aLayNm, time, ruleSrc, vague, glslSrc}: T_STARTTRANS)=> set(s=> {
		// time=0（または既読スキップ中）は演出せず即完了。transはnullのままなのでStageは何もしない
		if (time <= 0) return finTrans(s, aLayNm);

		return {trans: {seq: (s.trans?.seq ?? 0) + 1, aLayNm, time,
			...ruleSrc !== undefined ? {ruleSrc} : {},
			...vague !== undefined ? {vague} : {},
			...glslSrc !== undefined ? {glslSrc} : {},
		}};
	}),
	// 演出終了。**本家 LayerMng.ts:612 comp() と Pages.ts:74 transPage() の移植**。
	//	・交換対象のレイヤ：表裏を入れ替え、そのうえで新しい裏へ新しい表を写す（back.copy(fore)）
	//	・交換対象外のレイヤ：表と裏の中身を入れ替えておく（本家「transしないために交換する」）。
	//	  ストア全体で1つの foreIdx を反転しても、そのレイヤの表裏は元のままになる。
	//	  **写す（コピー）のではない**：裏には次の場面の組み立て途中が載っていることがあり、
	//	  コピーだとそれを捨ててしまう（テンプレは文字レイヤの裏を組んでから
	//	  [sysmenu_draw_v]が別レイヤの[trans]を打つ、という順で書く）
	//	zustandのsetは同期なので、これを呼んだ時点で以降の書き込み先は新しい表ページになる。
	//	演出が途中でも呼んでよい（Stage側が見た目を終了状態へ確定させる）
	finishTrans	: ()=> set(s=> s.trans ? finTrans(s, s.trans.aLayNm) : {}),

	quake		: null,
	startQuake	: ({hmax, vmax}: T_STARTQUAKE)=> set(s=> ({
		quake: {seq: (s.quake?.seq ?? 0) + 1, hmax, vmax},
	})),
	// 揺れ終了。Stage側が見た目を元（ずれ0）へ戻す。演出が途中でも呼んでよい
	finishQuake	: ()=> set(()=> ({quake: null})),

	title		: '',
	addTitle	: title=> set(()=> ({title})),

	fullScr		: false,
	setFullScr	: b=> set(()=> ({fullScr: b})),
	toggleFullScr	: ()=> set(s=> ({fullScr: ! s.fullScr})),

	isReadBack	: false,
	setReadBack	: b=> set(()=> ({isReadBack: b})),
	styPaging	: INI_STYPAGE,
	setStyPaging: s=> set(()=> ({styPaging: s})),

	isTyping	: false,
	setIsTyping	: b=> set(()=> ({isTyping: b})),
	backAlpha	: 1,
	setBackAlpha: v=> set(()=> ({backAlpha: v})),
	nextChHint	: undefined,
	setNextChHint: c=> set(()=> ({nextChHint: c})),

	btnFont		: DEF_BTN_FONT,
	setBtnFont	: v=> set(()=> ({btnFont: v})),
	skipReq		: 0,
	requestSkip	: ()=> set(s=> ({skipReq: s.skipReq + 1})),
	skipping	: false,
	setSkipping	: b=> set(()=> ({skipping: b})),

	wait		: null,
	setWait		: w=> set(()=> ({wait: w})),
}))

// プロジェクト切替（SysBase.run()の2回目以降）・エンジン全停止（SysBase.stop()）で、
//	前のプロジェクトのレイヤ・変数・演出状態を引きずらないための初期化。zustandはモジュール単位の
//	グローバルストアなので、Reactツリーのunmount/remountだけでは戻らない
//	（本家はプロジェクトごとにSysBase.data/aPage等を作り直すインスタンスだが、
//	こちらは唯一のストアを使い回すため明示的なリセットが要る）
const INITIAL_STATE = useStore.getState();
export function resetStore() {useStore.setState(INITIAL_STATE, true)}
