/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2024-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// レイヤまわりの「コンポーネントではない部分」＝型・CSS変換・ドラッグ通知。
//	**Stage.tsxから切り出してあるのが要点**。Main.tsxはStageを lazy()（＝動的import）で
//	読み込んで初回表示を軽くしているが、GrpLayer/TxtLayer/storeがStage.tsxを静的importすると
//	Stageが同じチャンクへ引き戻されて動的importが効かなくなる
//	（rolldownのINEFFECTIVE_DYNAMIC_IMPORT警告）。共有物をここへ置けば、
//	Stage.tsxを静的importするモジュールが無くなり、Stageは自分のチャンクに残る。
//	型だけの参照（import type）は消えるので、下のGrpLayer/TxtLayerからの読み込みは影響しない

import type {SysBase} from '../sn/SysBase';
import {styFilter, blendmodeOf, type T_FLT} from '../ts/Filter';
import type {T_FX} from '../ts/Fx';
import type {T_GRPLAY_DATA} from './GrpLayer';
import type {T_TXTLAY_DATA} from './TxtLayer';

import type {CSSProperties} from 'react';
import type {SerializedStyles} from '@emotion/react';


// レイヤ共通の見た目（本家 Layer.ts lay() が扱う分のうち、試作で対応したもの）。
//	rotationは度（本家も flash 由来で度。pixiのradianではない）。
//	**全て省略可**にしてあるのが要点で、[lay]で書かれた属性だけが値を持つ。
//	既定値を入れて常に持たせると、指定していない属性まで毎回インラインstyleへ書き出してしまい、
//	各レイヤのCSS（TxtLayerのtop: 48%など）を潰してしまう
//	（本家 Layer.lay() も `'left' in hArg` で書かれたかどうかを見ている）
export type T_LAY_STY = {
	visible?	: boolean;
	alpha?		: number;	// レイヤ全体の不透明度。文字レイヤ背景だけを透かすb_alphaとは別物
	left?		: number;
	top?		: number;
	// 中央寄せ・右端合わせ（本家 Layer.ts:513-552 の center/right/middle/bottom）。
	//	本家は「指定値から**表示物の幅・高さを引く**」で実現するが、エンジンは表示物の実寸を
	//	知らない（知るにはDOMを見るしかない）。そこでCSSの独立`translate`プロパティで表す：
	//	center→-50%・right→-100%。**transformとは別プロパティ**なので、
	//	rotation/scale_*（transformで組む）と衝突せず、適用もtransformより前＝
	//	「位置を決めてから回す」という本家の順序と同じになる
	align_x?	: 'center' | 'right';
	align_y?	: 'middle' | 'bottom';
	// ステージの右端・下端からの距離（本家 s_right/s_bottom）。CSSのright/bottomがそのまま同義。
	//	left/topとは排他（本家も else if で分岐する）
	s_right?	: number;
	s_bottom?	: number;
	// レイヤの寸法（本家 GrpLayer.ts / TxtStage.ts の width/height）。**本家と違い独立して扱う**：
	//	本家の画像レイヤはwidth単独指定だとheightに0が入り絵が縦潰れで消えるバグを持つ
	//	（argChk_Numが未指定時に0を返すため）。bluesnovelは本家[button]と同じ「未指定は
	//	自然サイズ維持」の形に揃える（ScriptEngine.ts #execTag 'lay' 参照）
	width?		: number;
	height?		: number;
	rotation?	: number;
	scale_x?	: number;
	scale_y?	: number;
	// 画像レイヤの負の拡縮で反転した分のずらし（画像の幅・高さの何倍か）。本家 Layer.setXY() は位置を
	//	決める時に座標へ幅を足すので、-1なら反転しても[left, left+幅]に出る。実寸はここでしか分からないので
	//	CSSのtranslateで足す。[lay]で付き、[tsy]の相対移動では保ち、絶対指定の軸では0へ向かう
	flip_x?		: number;
	flip_y?		: number;
	// 回転・拡縮の原点（本家 Layer.lay() のpivot_x/pivot_y＝pixiのDisplayObject.pivot）。
	//	既定は左上＝CSSの transform-origin: 0 0 と同じなので、そのまま対応が付く。
	//	**pixiのpivotはleft/top（＝pixiのx/y）の基準点も兼ねる**：pixiは
	//	「pivotで指した箱内の点をx/yの位置へ置く」ので、箱の左上は(x-pivot_x, y-pivot_y)になる。
	//	styLay()はtransform-originをpivotに合わせた上でleft/topからpivot分を引き、この関係を
	//	CSSでも再現する（sn_gallery tag_tsy で発覚：pivot_x=pivot_y=56で中心を原点にx=56,y=56へ
	//	寄せても左上にぴったり収まらず空白が残っていた）
	pivot_x?	: number;
	pivot_y?	: number;
	blendmode?	: string;	// CSSのmix-blend-mode値（[lay blendmode=…]がここへ変換して入れる）
	aFlt?		: T_FLT[];	// [add_filter]で重ねたフィルター（重なり順＝配列順）
	// [add_fx]で重ねたシェーダエフェクト（分家独自の試作。ANIMATION_RESEARCH.md §7）。
	//	grp レイヤ専用（GrpLayerが <img> の代わりに <canvas> を描く分岐で使う）。
	//	aFltと同型にしてあるので[clear_lay]（下のA_LAY_STY_KEY経由で無条件クリア）・
	//	[save]/[load]（structuredClone/JSON）・[trans]の両ページ複製に自動追随する
	aFx?		: T_FX[];
};
// 文字ボタンの箱の大きさの既定（本家 Button.ts:123 height=30 / :152 width=100）。
//	pixiの Text.width/height は文字スプライトそのものを拡縮するので、本家のボタンは
//	文字数に関わらず必ずこの大きさに揃う。**CSSの既定（文字なりの幅）とは食い違う**ので、
//	エンジンの[button]入口で埋める（ScriptEngine）。ここに置くのは、
//	表示側（BtnLayer）も古いセーブの取りこぼし用に同じ値を要るため
export const BTN_DEF_W = 100;
export const BTN_DEF_H = 30;

export const A_LAY_STY_KEY = <const>['visible', 'alpha', 'left', 'top', 'align_x', 'align_y', 's_right', 's_bottom', 'width', 'height', 'rotation', 'scale_x', 'scale_y', 'flip_x', 'flip_y', 'pivot_x', 'pivot_y', 'blendmode', 'aFlt', 'aFx'];

// `(string & {})`はリテラル候補（'grp'|'txt'）の補完を保ったまま任意文字列も許すTSのイディオム。
//	本家[add_lay class=…]と同じく、プラグイン（3D/Live2D等）が独自clsのレイヤーを
//	追加できるようにするため、コア2種に閉じない（src/sn/LayCls.tsのレジストリ参照）
export type T_LAY_IDX = T_LAY_STY & {
	cls		: 'grp'|'txt'|(string & {});
	nm		: string;
};

// rotation/scale/pivot → CSS の transform / transform-origin（[lay]・[button] 共通）。
//	1つでも指定があれば書く。pivot 未指定は 0 0 ＝ 従来の left top と同じ（原点は本家 pixi の pivot 既定＝左上）
export function applyTransform(
	o: {rotation?: number; scale_x?: number; scale_y?: number; pivot_x?: number; pivot_y?: number},
	sty: CSSProperties,
): void {
	if (o.rotation === undefined && o.scale_x === undefined && o.scale_y === undefined
	 && o.pivot_x === undefined && o.pivot_y === undefined) return;
	sty.transform = `rotate(${String(o.rotation ?? 0)}deg) scale(${String(o.scale_x ?? 1)}, ${String(o.scale_y ?? 1)})`;
	sty.transformOrigin = `${String(o.pivot_x ?? 0)}px ${String(o.pivot_y ?? 0)}px`;
}

// 寄せ（align_x/align_y）と反転のずらし（flip_x/flip_y）を1つのtranslateへ。どちらも自分の箱が基準
function styTranslate(
	o: {align_x?: 'center' | 'right'; align_y?: 'middle' | 'bottom'; flip_x?: number; flip_y?: number},
): string | undefined {
	if (o.align_x === undefined && o.align_y === undefined && ! o.flip_x && ! o.flip_y) return undefined;

	const tx = (o.align_x === 'center' ? -50 : o.align_x === 'right' ? -100 : 0) + (o.flip_x ?? 0) * 100;
	const ty = (o.align_y === 'middle' ? -50 : o.align_y === 'bottom' ? -100 : 0) + (o.flip_y ?? 0) * 100;
	const css = (v: number)=> v === 0 ?'0' :`${String(v)}%`;
	return `${css(tx)} ${css(ty)}`;
}

// 上のT_LAY_STYをCSSへ。**指定された属性だけ**を出す。
//	位置はstyChild（絶対配置）のleft/topを上書きし、回転・拡縮はtransformでまとめる
//	（原点は左上＝本家pixiのpivot既定と揃える）
export function styLay(l: T_LAY_STY): CSSProperties {
	const sty: CSSProperties = {};
	// 横位置：left（＋center/rightの寄せ）か、ステージ右端からのs_rightか（本家も else if で排他）。
	//	styChild（Stage.tsx）がクラスCSSで left: 0; top: 0; を固定しているため、s_right/s_bottom側では
	//	leftを明示的に'auto'で打ち消す必要がある。さもないと left:0（クラス）と right:20px（インライン）
	//	が両方効いてしまい、絶対配置はleft+widthを優先してrightを無視する（＝s_rightが効かなくなる）
	// left/topはpivot分を引いて箱の左上へ変換する（pixiはpivotで指した点をx/y＝left/topへ
	//	置くため。下のtransformOriginをpivotへ合わせるのとセットで、pixiの「pivot点を中心に
	//	回転・拡縮しつつその点をleft/topへ固定する」動きに一致する）
	if (l.s_right !== undefined) {
		sty.right = `${String(l.s_right)}px`;
		sty.left = 'auto';
	} else if (l.left !== undefined) sty.left = `${String(l.left - (l.pivot_x ?? 0))}px`;
	if (l.s_bottom !== undefined) {
		sty.bottom = `${String(l.s_bottom)}px`;
		sty.top = 'auto';
	} else if (l.top !== undefined) sty.top = `${String(l.top - (l.pivot_y ?? 0))}px`;
	// 寄せは独立translateプロパティで。transformと別なので回転・拡縮と混ざらない
	const tl = styTranslate(l);
	if (tl !== undefined) sty.translate = tl;
	// opacity<1はCSS仕様上それ自体が新しいスタッキングコンテキストを作り、子孫（GrpLayerなら
	//	face差分合成の各<img>）を先にグループとして不透明合成してから、まとめて透過を適用する。
	//	本家の[tsy render=]（子要素群をRenderTextureへ焼いてから透過し、差分画像の境界が
	//	二重に透けるのを防ぐ）と同じ効果がここで自然に得られるため、isolation: isolateの追加は
	//	不要と実機のピクセル値比較で確認済み（2026-08-17。alpha=0.5でのbg/face重なり色が
	//	isolationの有無で一致した）
	if (l.alpha !== undefined) sty.opacity = l.alpha;
	// レイヤの寸法。**独立した2つのif**（片方だけの指定でも成立）。GrpLayerは箱の大きさとして、
	//	TxtLayerは文字表示領域の大きさとして使う（styTxtのright:0/bottom:0による自動算出を、
	//	left+width+rightが揃うCSSの規則で上書きする）
	if (l.width !== undefined) sty.width = `${String(l.width)}px`;
	if (l.height !== undefined) sty.height = `${String(l.height)}px`;
	applyTransform(l, sty);
	// [lay blendmode=]優先、無指定なら[add_filter blendmode=]（フィルター単位のブレンド）に
	//	フォールバック。CSSはmix-blend-modeを要素につき1つしか持てないため両者は同じ枠を取り合う
	const bm = l.blendmode ?? (l.aFlt !== undefined ? blendmodeOf(l.aFlt) : undefined);
	if (bm !== undefined) sty.mixBlendMode = <CSSProperties['mixBlendMode']>bm;
	// [add_filter]で重ねたぶんを1つのfilterプロパティへ。全部無効／空なら出さない
	if (l.aFlt !== undefined) {
		const f = styFilter(l.aFlt);
		if (f) sty.filter = f;
	}
	// visible=falseは領域ごと消す（display:none）。visibility:hiddenだと
	//	表裏ページのvisibility制御（Stageのpage単位）と混ざって分かりにくい
	if (l.visible === false) sty.display = 'none';
	return sty;
}

export type T_LAY_CMN = {
	cmn: {
		sys			: SysBase;
		styChild	: SerializedStyles;
		isDesignMode: boolean;
		sty4Moveable: CSSProperties;
		visible?	: boolean;
	};
};
// プラグイン（[add_lay class=3d]等。src/sn/LayCls.tsのレジストリで登録されたcls）が持つ
//	レイヤーのデータ形。**中身（3Dシーン等の重い可変状態）はstoreに持たせない**：
//	structuredClone（addLayer/finishTrans）を通せず、storeの再描画のたびにシーンを
//	作り直す羽目になるため。ここが持つのは「このレイヤが在ること」と共通の見た目
//	（T_LAY_STY）だけで、中身の実体はDOM側（src/ts/PlgLayMng.ts）が本家Pages同様
//	fore/back 2個のLayerインスタンスとして抱える（[add_frame]のFrameMngと同じ
//	「store外・DOM側管理」パターン）。
//	`plg: true`は判別ユニオンのマーカー：`cls: string`だけだと構造的に
//	T_GRPLAY_DATA/T_TXTLAY_DATAもこの型に代入可能になってしまい（全プロパティを
//	持った上位互換になるため）、下のisGrpLay/isTxtLay/isPlgLayの型ガードが
//	正しく分岐できなくなる（実測済み）
export type T_PLGLAY_DATA = T_LAY_IDX & {cls: string; plg: true};
export type T_LAY = T_GRPLAY_DATA | T_TXTLAY_DATA | T_PLGLAY_DATA;

// cls判別の型ガード。`l.cls === 'grp'`のようなインライン比較では
//	（cls: 'grp'|'txt'|(string & {})という緩めた型のもとでは）TSがT_PLGLAY_DATAを
//	絞り込みから除外できない（string側のリテラル部分一致を型システムが判定できないため）。
//	明示的な型ガード関数を経由することで、開発者の意図（是か非か）をTSに伝える
export function isGrpLay(l: T_LAY): l is T_GRPLAY_DATA {return l.cls === 'grp'}
export function isTxtLay(l: T_LAY): l is T_TXTLAY_DATA {return l.cls === 'txt'}
export function isPlgLay(l: T_LAY): l is T_PLGLAY_DATA {return l.cls !== 'grp' && l.cls !== 'txt'}


// デザインモードのMoveableでドラッグしたか。ドラッグ終わりのクリックを
//	「読み進め」と取り違えないよう、各レイヤが動かした時に知らせてくる
let isDrag = false;
export const noticeDrag = ()=> {isDrag = true};
export const clearDrag = ()=> {isDrag = false};
export const isDragging = ()=> isDrag;

