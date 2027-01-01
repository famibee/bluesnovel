/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// E2E共通ヘルパ。
//	検証は「画面の文字列をDOMからかき集める」のではなく、zustandストア（唯一の真実）を
//	test/e2e/app/main.ts が公開した window.__sn 経由で直接読む方針とする
//	（文字送り演出のspan分割やCSSクラス名に依存しない＝壊れにくい）。

import type {Page} from '@playwright/test';

export type T_WAIT = {nm: string; kind: 'l' | 'p' | 'waitclick'; noMark?: true} | null;
export type T_BTN_SNAP = {nm: string; text: string; label: string; call?: boolean; fn?: string};
export type T_LAY_SNAP = {
	cls		: 'grp' | 'txt';
	nm		: string;
	fn?		: string;	// 画像レイヤ：[lay fn=…]の論理名
	src?	: string;	// 画像レイヤ：解決済みURL（ScriptMngがpath.jsonから引く）
	str?	: string;
	aBtn?	: T_BTN_SNAP[];
	b_alpha?: number;
	b_color?: number;
	enabled?: boolean;	// [enable_event]
	style?	: string;
	// [lay]のレイヤ共通属性（Stage.tsx T_LAY_STY）。書かれた属性だけが値を持つ
	visible?: boolean;
	alpha?	: number;
	left?	: number;
	top?	: number;
	align_x?: 'center' | 'right';	// [lay pos=/center=/right=]の寄せ（本体の実寸はCSS側translateで引く）
	align_y?: 'middle' | 'bottom';
	rotation?: number;
	scale_x?: number;
	scale_y?: number;
	pivot_x?: number;
	pivot_y?: number;
	blendmode?: string;
	// [add_fx]（立ち絵シェーダエフェクトの試作）。src/ts/Fx.ts の T_FX と同形（plain data）
	aFx?	: {name: string; fx: string; glsl: string; time: number; speed: number; params: {[k: string]: number}; color?: readonly [number, number, number]; pad?: number; padB?: number; reverse?: true; keep?: true; done?: true}[];
};
export type T_SNAP = {
	aLay		: T_LAY_SNAP[];	// 表ページのレイヤ群（store.aPage[foreIdx]）
	aLayBack	: T_LAY_SNAP[];	// 裏ページのレイヤ群。[trans]で表に出てくる面
	foreIdx		: 0 | 1;
	wait		: T_WAIT;
	isReadBack	: boolean;
	title		: string;
};

export type T_PRJ = 'anime' | 'argdef' | 'autoskip' | 'autostory' | 'basic' | 'btnfn' | 'btnhover' | 'btnpic' | 'button' | 'chstyle' | 'choutstyle' | 'crypto' | 'derive' | 'dumpscript' | 'env' | 'event' | 'expr' | 'filter' | 'flip' | 'frame' | 'fx' | 'grp' | 'halt' | 'kinsoku' | 'keyrep' | 'kinperf' | 'lay' | 'linkhint' | 'log' | 'movie' | 'mulev' | 'multi' | 'nrec' | 'page' | 'pic' | 'plg' | 'quake' | 'reload' | 'resize' | 'ruby' | 'save' | 'snap' | 'snd' | 'sndvol' | 'sys' | 'trans' | 'transflash' | 'tsy' | 'txtbox' | 'uc' | 'wait';

// 表ページのコンテナ配下だけを見るためのセレクタ。
//	ページは表裏2枚とも常にDOMにあるので（Stage.tsx）、単に「#skynovel span」で拾うと
//	裏ページのレイヤまで混ざる
export const SEL_FORE = '#skynovel [data-page="fore"]';


// テスト用ページを開き、最初の停止点で落ち着くまで待つ
export async function gotoSn(page: Page, prj: T_PRJ) {
	await page.goto(`/test/e2e/app/index.html?prj=${prj}`);
	await waitIdle(page);
}

// 進行が停止点で落ち着く（文字送り演出が終わる）まで待つ。
//	演出中（isTyping）のクリックは「読み進め」ではなく「瞬時完了要求」として消費されるため
//	（Main.tsx next()）、クリック/キー操作の前には必ずこれを挟む。
export async function waitIdle(page: Page) {
	// ストアだけを見て次の操作へ進むのは不可。Stage.tsxは lazy() ロードのため、
	//	特にvite dev初回はチャンク読込に時間がかかり、Suspenseのfallback（Loading）表示のまま
	//	シナリオだけが先に進む。その間はStageがrenderされない＝Caretaker.update()も呼ばれず、
	//	読み戻し用のMementoが記録されないまま次の停止点へ行ってしまう
	//	（人間の操作ではまず起こらないが、E2Eだと簡単に追い越せる）。
	//	そこで「表示がストアの内容に追いついたか」をDOM側でも確かめる。
	await page.waitForFunction(()=> {
		const g = globalThis.__sn;
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 読み込み途中はまだ無い
		if (! g) return false;
		const s = g.store.getState();
		const lay = s.aPage[s.foreIdx].find(l=> l.cls === 'txt');
		if (! lay) return false;

		// 文字表示span（TxtLayer styTxt、data-lay-txt付き）。その先頭の子spanに1文字=1spanで
		//	文字が入る。裏ページにも同じ構造があるので、表ページのコンテナ配下だけを見る。
		//	**見た目（点線枠）では探さない**：文字が空の層は枠を描かないため（TxtLayer noBox）
		const box = document.querySelector(`#skynovel [data-page="fore"] span[data-lay-txt="${lay.nm}"]`);
		if (! box) return false;	// Stage未マウント（Loading表示中）

		// ルビは<ruby>親文字<rt>ルビ</rt></ruby>で組まれる（TxtLayer elCh）ので、
		//	<rt>を除いてから比べる。ストアのstrはルビを除いた平文なのでこれで一致する
		const clone = <HTMLElement | undefined>box.firstElementChild?.cloneNode(true);
		clone?.querySelectorAll('rt').forEach(e=> {e.remove()});
		const shown = (clone?.textContent ?? '').replace(/\u00A0/g, ' ');
		return shown === lay.str;
	}, undefined, {timeout: 30_000});
	// isTyping は TxtLayer の useLayoutEffect で立つので、Reactのコミットとレイアウトエフェクトの
	// 実行を確実に跨ぐためrAF2回分待ってから判定する（sleepによる当て推量を避ける）
	await page.evaluate(()=> new Promise<void>(re=> requestAnimationFrame(()=> requestAnimationFrame(()=> re()))));
	await page.waitForFunction(
		()=> ! globalThis.__sn.store.getState().isTyping,
		undefined, {timeout: 15_000},
	);
	// isAutoPending：オート読み・既読スキップは文字送り演出の完了後にresumeタイマーを
	//	仕込む（ScriptMng#scheduleResume）ので、isTypingがfalseになった直後もまだ次の停止点へ
	//	進む予定が残っていることがある。それを見ずに操作すると、まだ動いている自動進行を
	//	cancelAuto()で踏み潰してしまう（手前の停止点に足止めされたまま先へ進めなくなる）
	await page.waitForFunction(
		()=> ! globalThis.__sn.isAutoPending(),
		undefined, {timeout: 15_000},
	);
}

// ストアの現在状態を取得（関数プロパティを含めるとシリアライズできないので必要な値だけ抜く）
export async function snap(page: Page): Promise<T_SNAP> {
	return page.evaluate(()=> {
		const s = globalThis.__sn.store.getState();
		return {
			aLay		: <T_LAY_SNAP[]>JSON.parse(JSON.stringify(s.aPage[s.foreIdx])),
			aLayBack	: <T_LAY_SNAP[]>JSON.parse(JSON.stringify(s.aPage[1 - s.foreIdx])),
			foreIdx		: s.foreIdx,
			wait		: s.wait,
			isReadBack	: s.isReadBack,
			title		: s.title,
		};
	});
}

// 文字レイヤの「そのページの全文字列」を取得
export async function mesStr(page: Page, nm = 'mes'): Promise<string> {
	const {aLay} = await snap(page);
	return aLay.find(l=> l.nm === nm)?.str ?? '';
}

// 押下するキー。Enter/Escapeは[event]の予約キー（event.e2e.ts）用
export type T_KEY = 'Space' | 'PageDown' | 'PageUp' | 'Home' | 'End' | 'Enter' | 'Escape';

// キー操作（読み進め／読み戻り）。操作後は停止点で落ち着くまで待つ
export async function pressKey(page: Page, code: T_KEY) {
	await page.keyboard.press(code);
	await waitIdle(page);
}

// [l]/[p]の停止点まで進める。ファイル切替（[jump fn=…]等）を挟むシナリオではこちらを使う。
//	fetchの待ち時間中は「ストアもDOMも一致し、文字送りも終わっている」状態が一瞬できるため、
//	waitIdle()だけではそこを停止点と誤認して次のキーを早く打ちすぎる。
//	その早すぎるキーは、ロード完了後に始まった文字送り演出の「瞬時完了」として
//	消費されてしまい（Main.tsx next()）、進行が1回分まるごと失われる。
//	待ちマーカー（store.wait）は#runStep()の各反復の頭でnullに戻り[l]/[p]でだけ立つので、
//	これを見れば「本物の停止点」だと確実に分かる（[s]では立たないので、その場合はpressKey）
export async function pressKeyToWaitMark(page: Page, code: T_KEY) {
	await page.keyboard.press(code);
	await waitWaitMark(page);
}

// [l]/[p]の待ちマーカーが立つまで待つ。キーを押す前に「本物の停止点」に着かせたいとき用
//	（gotoSn()直後など）。非同期を挟むタグ（[add_frame]/[loadplugin]/[snapshot]/ファイル切替）が
//	最初の停止点より手前にあるシナリオでは、waitIdle()だけだとその隙間で抜けてしまう
export async function waitWaitMark(page: Page) {
	await page.waitForFunction(
		()=> globalThis.__sn.store.getState().wait !== null,
		undefined, {timeout: 15_000},
	);
	await waitIdle(page);
}

// ステージ（<div id="skynovel">）と、その中の各要素の実寸・見え方。
//	prj.jsonのwindow.width/heightで固定され、はみ出しは切り取られることの確認用
export async function stageBox(page: Page): Promise<{
	stage	: {w: number; h: number; overflow: string};
	inner	: {w: number; h: number; overflow: string; bg: string};
	fore	: {w: number; h: number; bg: string};
}> {
	return page.evaluate(()=> {
		const box = (el: Element | null)=> {
			if (! el) return {w: -1, h: -1, overflow: '', bg: ''};
			const r = el.getBoundingClientRect();
			const c = getComputedStyle(el);
			return {w: r.width, h: r.height, overflow: c.overflow, bg: c.backgroundColor};
		};
		const st = document.getElementById('skynovel');
		return {
			stage	: box(st),
			inner	: box(st?.firstElementChild ?? null),
			fore	: box(document.querySelector('#skynovel [data-page="fore"]')),
		};
	});
}

// [trans]の演出が始まる（store.transが立つ）まで待つ
export async function waitTransRunning(page: Page) {
	await page.waitForFunction(
		()=> globalThis.__sn.store.getState().trans !== null,
		undefined, {timeout: 15_000},
	);
}
// [trans]の**演出の終わりだけ**を待つ（その後の本文の文字送りは待たない）。
//	演出に掛かった時間を測るときはこちら。waitTransDone()で測ると、続く本文の
//	文字送り（[ch_in_style]の既定で500ms）まで込みの時間になってしまう
export async function waitTransCleared(page: Page) {
	await page.waitForFunction(
		()=> globalThis.__sn.store.getState().trans === null,
		undefined, {timeout: 15_000},
	);
}
// [trans]の演出が終わり、続きが停止点で落ち着くまで待つ。
//	waitIdle()だけでは足りない：演出中は文字が変わらないので「ストアとDOMが一致していて
//	文字送りも終わっている」状態に見えてしまい、その場で通過してしまう
export async function waitTransDone(page: Page) {
	await waitTransCleared(page);
	await waitIdle(page);
}

// [tsy]（トゥイーン）で動くレイヤ属性を1つ読む。演出中の途中経過も見たいので、
//	snap()のようにページ全体を取らず、必要な1値だけを即座に読む
export async function layNum(page: Page, nm: string, prop: 'alpha'|'left'|'top'|'width'|'height'|'rotation'|'scale_x'|'scale_y'): Promise<number | undefined> {
	return page.evaluate(([nm, prop])=> {
		const s = globalThis.__sn.store.getState();
		return <number | undefined>s.aPage[s.foreIdx].find(l=> l.nm === nm)?.[globalThis.must(prop)];
	}, [nm, prop]);
}

// これまでに作られたGainNodeの総数（snd.e2e.ts用。test/e2e/app/main.tsがAudioContext.createGain()を
//	計装して数えている）。SndBuf生成のたびに必ず1つ増えるので、「同じファイルの重複再生要求で
//	頭から鳴り直していないか」を、音を実際に聴かずに確認できる
export async function gainValues(page: Page): Promise<number[]> {
	return page.evaluate(()=> globalThis.__sn.gainValues());
}
export async function gainNodeCount(page: Page): Promise<number> {
	return page.evaluate(()=> globalThis.__sn.gainNodeCount());
}

// [trace]等のデバッグ表示（ScriptMng が document.body 直下へ挿す span）の内容を取得。
//	画面（#skynovel）の外に置かれるので、body直下のspanという位置だけで特定できる
//	（src/にテスト用のid等を足さずに済ませるため）
export async function traceText(page: Page): Promise<string> {
	return page.evaluate(()=> document.querySelector('body > span')?.textContent ?? '');
}

// 文字表示span（[lay b_alpha=...]や[lay style=...]を反映するdata-lay-txt付きspan。
//	TxtLayer.tsx styTxt）の算出スタイルを読む。読み戻り中の文字色（黄色）・padding・
//	background・writing-mode等、文字表示固有のCSSの検証用
export async function txtBoxStyle(page: Page, prop: string, nm = 'mes'): Promise<string> {
	return page.evaluate(([p, nm])=> {
		const el = document.querySelector<HTMLElement>(`#skynovel [data-page="fore"] span[data-lay-txt="${globalThis.must(nm)}"]`);
		return el ? getComputedStyle(el).getPropertyValue(globalThis.must(p)) : '';
	}, [prop, nm]);
}

// レイヤベース（data-lay付きspan/div。TxtLayer.tsx styBase／Layer.tsx div0）の算出スタイルを読む。
//	left/top/opacity/transform/mix-blend-mode/filter等、[lay]のレイヤ共通属性が落ちる先
export async function layBoxStyle(page: Page, prop: string, nm: string): Promise<string> {
	return page.evaluate(([p, nm])=> {
		const el = document.querySelector<HTMLElement>(`#skynovel [data-page="fore"] [data-lay="${globalThis.must(nm)}"]`);
		return el ? getComputedStyle(el).getPropertyValue(globalThis.must(p)) : '';
	}, [prop, nm]);
}

// GrpLayer（画像レイヤ）の箱（div0）の算出スタイル。[lay width=/height=]がdiv0のCSS width/height
//	として出ているかを見る（中の<img>側の拡縮はimgBoxStyle参照）
export async function grpBoxStyle(page: Page, prop: string, nm: string): Promise<string> {
	return page.evaluate(([p, nm])=> {
		const el = document.querySelector(`#skynovel [data-page="fore"] div[data-lay="${globalThis.must(nm)}"]`);
		return el ? getComputedStyle(el).getPropertyValue(globalThis.must(p)) : '';
	}, [prop, nm]);
}

// GrpLayer内の<img>の算出スタイル。[lay width=/height=]が指定された軸だけ100%になり、
//	div0の実サイズに合わせて拡縮しているかを見る
export async function imgBoxStyle(page: Page, prop: string, nm: string): Promise<string> {
	return page.evaluate(([p, nm])=> {
		const el = document.querySelector(`#skynovel [data-page="fore"] div[data-lay="${globalThis.must(nm)}"] img`);
		return el ? getComputedStyle(el).getPropertyValue(globalThis.must(p)) : '';
	}, [prop, nm]);
}

// [lay]である属性を**書いたかどうか**を、算出値でなくインラインstyleの有無で見る。
//	未指定の属性でもgetComputedStyleは常に何らかの値（0px等）を返してしまい「そもそも
//	書いていない」ことを判定できないため（[lay width=]単独指定でheightキー自体が
//	出ないこと＝本家の潰れバグを踏襲していないこと、の確認に使う）
export async function hasInlineStyle(page: Page, nm: string, prop: string): Promise<boolean> {
	return page.evaluate(([nm, prop])=> {
		const el = document.querySelector<HTMLElement>(`#skynovel [data-page="fore"] [data-lay="${globalThis.must(nm)}"]`);
		return !! el && el.style.getPropertyValue(globalThis.must(prop)) !== '';
	}, [nm, prop]);
}

// 表・裏それぞれのページコンテナの見え方（[trans]のクロスフェード検証用）。
//	opacityは演出中だけ1未満になる。visibilityは表＝visible、裏＝演出中のみvisible
export async function pageStyle(page: Page): Promise<{fore: {opacity: number; visibility: string}; back: {opacity: number; visibility: string}}> {
	return page.evaluate(()=> {
		const read = (sel: string)=> {
			const el = document.querySelector(sel);
			if (! el) return {opacity: -1, visibility: ''};
			const st = getComputedStyle(el);
			return {opacity: Number(st.opacity), visibility: st.visibility};
		};
		return {fore: read('#skynovel [data-page="fore"]'), back: read('#skynovel [data-page="back"]')};
	});
}
