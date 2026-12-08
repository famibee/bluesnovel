/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// **「CSSに既定を任せる」と決めた属性が、本家と同じ値になっているかを算出値で見張る**
//	（シナリオ：test/e2e/app/prj_argdef/main.sn）。
//
//	bluesnovelは「シナリオが書いた属性だけを格納する」方針（CLAUDE.md）なので、書かなかった分の
//	既定は下流のCSSが供給する。埋めないのが正解——ただし**CSSの既定が本家の既定と一致している
//	ことが前提**で、その一致は誰も検査していなかった。実際 [button] の width/height は
//	CSSの既定（文字なりの幅）が本家の既定（100×30）と食い違っており、テンプレのシステムメニューが
//	隣と重なっていた（あちらはエンジンの入口で埋める側へ倒した）。
//
//	台帳は test/argdef_parity.test.ts の A_CSS_DEF。あちらはソースの照合なので**CSS側のズレは
//	見つけられない**。ここが対になる検査。

import {expect, test} from '@playwright/test';
import {SEL_FORE, gotoSn, pressKey} from './snPage';
import {must} from '../must';

test.beforeEach(async ({page})=> {await gotoSn(page, 'argdef')});

// 「変形なし」の算出値。デザインモード無効中（既定）はMoveable用の下地（Stage.tsx sty4Moveable）も
//	空になったので 'none'。配列のまま残すのは、デザインモード有効時（sty4Moveableが恒等変換を
//	書く）との両対応を崩さないため
const IDENTITY = ['none', 'matrix(1, 0, 0, 1, 0, 0)'];

// レイヤ1枚分の実寸とステージ枠。ステージは窓に合わせて transform: scale されるので、
//	距離を比べるときはその倍率で割る
async function layBox(page: import('@playwright/test').Page, nm: string) {
	return page.evaluate(nm=> {
		const el = globalThis.must(document.querySelector(`#skynovel [data-page="fore"] [data-lay="${nm}"]`));
		const b = el.getBoundingClientRect();
		const st = globalThis.must(document.querySelector('#skynovel [data-page="fore"]')).getBoundingClientRect();
		const inner = globalThis.must(globalThis.must(document.getElementById('skynovel')).firstElementChild);
		const scale = st.width / (<HTMLElement>inner).offsetWidth;
		return {
			stage: {left: st.left, top: st.top, right: st.right, bottom: st.bottom,
				width: st.width, height: st.height},
			box	: {right: b.right, bottom: b.bottom, cx: b.left + b.width / 2, cy: b.top + b.height / 2},
			scale,
		};
	}, nm);
}

// レイヤ1枚分の算出値。left/topはステージ内箱からの相対で見る
//	（ステージは窓に合わせて transform: scale されるので、絶対座標では比べられない）
const layStyle = (nm: string)=> async (page: import('@playwright/test').Page)=> page.evaluate(nm=> {
	const el = document.querySelector(`#skynovel [data-page="fore"] [data-lay="${nm}"]`);
	if (! el) return null;
	const cs = getComputedStyle(el);
	const box = el.getBoundingClientRect();
	const par = globalThis.must((<HTMLElement>el).offsetParent ?? el.parentElement).getBoundingClientRect();
	return {
		display		: cs.display,
		visibility	: cs.visibility,
		opacity		: cs.opacity,
		transform	: cs.transform,
		mixBlendMode: cs.mixBlendMode,
		filter		: cs.filter,
		dx			: Math.round(box.left - par.left),
		dy			: Math.round(box.top - par.top),
	};
}, nm);


test('画像レイヤ：書かなかった表示属性の既定が本家と同じ', async ({page})=> {
	const s = await layStyle('base')(page);
	expect(s).not.toBeNull();

	// visible=true（本家 Layer.ts の既定）。styLay()はvisible=falseの時だけdisplay:noneを出す
	expect(must(s).display).not.toBe('none');
	expect(must(s).visibility).toBe('visible');
	// alpha=1（本家 argChk_Num(hArg,'alpha',1)）
	expect(must(s).opacity).toBe('1');
	// rotation=0・scale_x/y=1（本家とも）。styLay()はこれらが未指定ならtransformを出さないが、
	//	デザインモードのMoveable用の下地（Stage.tsx sty4Moveable）が恒等変換を書くので
	//	算出値は 'none' ではなく単位行列になる。**見た目は等倍・無回転**で本家と同じ
	expect(IDENTITY).toContain(must(s).transform);
	// blendmode=normal・フィルタ無し（[add_filter]未使用）
	expect(must(s).mixBlendMode).toBe('normal');
	expect(must(s).filter).toBe('none');
});

// [lay fn=…]で絵を出す画像レイヤは、位置属性（left/center/right/s_right/top/middle/bottom/
//	s_bottom）を一つも書かなければ下端中央へ自動配置される（本家 Layer.setXY() の isGrp 専用
//	フォールバック。ScriptEngine.ts #applyLayPage参照。iPhone6など中途半端な画面サイズで
//	縦位置が異常になるのを防ぐための分岐だが、bluesnovelでは単に「位置未指定の画像レイヤは
//	ステージ左上(0,0)基準」になってしまっており、[fg]等の初回表示が左上に出る不具合の原因
//	だった＝2026-08-23対応）。**本家Layer.ts:513の初期値(x=0,y=0)がそのまま出るのはfn/pic/face
//	をどれも指定していないときだけ**なので、上のテストとは分けて検証する
test('画像レイヤ：fn指定時に位置を書かなければ下端中央へ自動配置される', async ({page})=> {
	const b = await layBox(page, 'base');
	// 中央寄せ：画像の水平中心がステージの水平中心に一致する
	expect(Math.abs(b.box.cx - (b.stage.left + b.stage.width / 2))).toBeLessThan(1);
	// 下端寄せ：画像の下端がステージの下端に一致する
	expect(Math.abs(b.box.bottom - b.stage.bottom)).toBeLessThan(1);
});

test('文字レイヤ：書かなかった表示属性の既定が本家と同じ', async ({page})=> {
	// 文字レイヤは本文の箱（padding/marginを持つ試作の既定スタイル）が別にあるが、
	//	レイヤとしての表示属性はここで見る値が全て
	const s = await layStyle('mes')(page);
	expect(s).not.toBeNull();

	expect(must(s).display).not.toBe('none');
	expect(must(s).visibility).toBe('visible');
	expect(must(s).opacity).toBe('1');
	expect(IDENTITY).toContain(must(s).transform);
	expect(must(s).mixBlendMode).toBe('normal');
});

test('表示属性を書かなければストアにも入らない（埋めていないことの確認）', async ({page})=> {
	// 上の算出値が「CSSの既定」であって「エンジンが埋めた値」ではないことを裏取りする。
	//	ここに値が入り始めたら、それはCSSに任せる方針から外れた合図。
	//	**left/top/align_x/align_yは対象外**：'base'はfn指定のある画像レイヤなので、
	//	下端中央への自動配置（上のテスト参照。2026-08-23）でこの2つだけはエンジンが明示的に
	//	埋める。それ以外の属性は依然として「書いた分だけ」のはずなので、ここで見張る
	const sty = await page.evaluate(()=> {
		const s = globalThis.__sn.store.getState();
		const e = s.aPage[s.foreIdx].find(l=> l.nm === 'base');
		if (! e) throw new Error('baseレイヤが無い');
		const h: { [key: string]: unknown } = {};
		for (const k of ['visible', 'alpha', 'rotation', 'scale_x', 'scale_y', 'blendmode']) {
			if (e[k] !== undefined) h[k] = e[k];
		}
		return h;
	});
	expect(sty).toEqual({});
});

test('ステージ内に収まっている（原点がステージ左上）', async ({page})=> {
	// left/top=0 が「ステージの左上」を指していることまで見る。
	//	親がずれていると dx/dy=0 でも本家と違う位置に出る
	const ok = await page.locator(SEL_FORE).evaluate(el=> {
		const p = el.getBoundingClientRect();
		const s = globalThis.must(document.getElementById('skynovel')).getBoundingClientRect();
		return Math.round(p.left - s.left) === 0 && Math.round(p.top - s.top) === 0;
	});
	expect(ok).toBe(true);
});

test('center/middle は指定値に表示物の中心が来る', async ({page})=> {
	// 本家は「指定値から表示物の幅・高さの半分を引く」。こちらはCSSの独立translateで
	//	-50%ずらす（実寸を知らなくてよい）。**同じ絵になることを実測で確かめる**
	await pressKey(page, 'Space');
	const {stage, box} = await layBox(page, 'c');
	expect(Math.round(box.cx - stage.left)).toBe(Math.round(stage.width * 0.5));
	expect(Math.round(box.cy - stage.top)).toBe(Math.round(stage.height * 0.5));
});

test('right/bottom は指定値に表示物の右下端が来る', async ({page})=> {
	await pressKey(page, 'Space');
	const {stage, box} = await layBox(page, 'r');
	expect(Math.round(box.right - stage.left)).toBe(Math.round(stage.width * 0.5));
	expect(Math.round(box.bottom - stage.top)).toBe(Math.round(stage.height * 0.5));
});

test('s_right/s_bottom はステージの右端・下端からの距離', async ({page})=> {
	// CSSのright/bottomがそのまま同義。left/topは持たせない
	await pressKey(page, 'Space');
	const {stage, box, scale} = await layBox(page, 's');
	expect(Math.round((stage.right - box.right) / scale)).toBe(20);
	expect(Math.round((stage.bottom - box.bottom) / scale)).toBe(30);
});

test('縦書きでもクリック待ちマークは直前の文字の次（下）に出る', async ({page})=> {
	// 縦書きの「次」は下。マークが本文の流れから外れて隣の列へ行っていないことを見る。
	//	なお余白は論理プロパティ（margin-inline-start）で書いてある——物理方向の margin-left は
	//	縦書きだと「次の行の方向」を指してしまうため。ただし実測では両者の差は出ていない
	//	（マークの箱の幅が文字と違うぶんのズレの方が大きい）
	await pressKey(page, 'Space');	// よせた
	await pressKey(page, 'Space');	// たてがき（縦書き＋待ちマーク）

	const pos = await page.evaluate(()=> {
		const mes = globalThis.must(document.querySelector('#skynovel [data-page="fore"] span[data-lay-txt="mes"]'));
		const mark = globalThis.must(mes.lastElementChild).getBoundingClientRect();
		// 本文の最後の文字＝マークの1つ前
		const ch = globalThis.must(globalThis.must(mes.lastElementChild).previousElementSibling).getBoundingClientRect();
		return {markX: mark.left, markY: mark.top, chX: ch.left, chY: ch.top};
	});
	// 縦書きなので「次」は**下**。列をまたいでいない（横方向のズレが1文字幅に収まる）ことも見る
	expect(pos.markY).toBeGreaterThan(pos.chY);
	expect(Math.abs(pos.markX - pos.chX)).toBeLessThan(24);
});

test('pl/pr/pt/pb は文字表示領域の内側余白（指定した辺だけ既定のCSS値を上書きする）', async ({page})=> {
	await pressKey(page, 'Space');	// よせた
	await pressKey(page, 'Space');	// たてがき
	await pressKey(page, 'Space');	// よこ
	await pressKey(page, 'Space');	// よはく（pレイヤ配置）

	const r = await page.evaluate(()=> {
		const el = globalThis.must(document.querySelector<HTMLElement>('#skynovel [data-page="fore"] [data-lay-txt="p"]'));
		const cs = getComputedStyle(el);
		return {
			pl: cs.paddingLeft, pr: cs.paddingRight, pt: cs.paddingTop, pb: cs.paddingBottom,
			w: el.offsetWidth,	// border-box 外形（padding 込み）。transform の拡縮に影響されない論理 px
			innerW: el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
		};
	});
	expect(r.pl).toBe('10px');
	expect(r.pr).toBe('20px');
	expect(r.pt).toBe('30px');
	expect(r.pb).toBe('40px');
	// box-sizing: border-box（本家 TxtLayer.ts:112 準拠）なので[lay width=300]は**外形**300px、
	//	pl/pr はその内側の余白＝文字表示領域は 300 − 10 − 20（詳細は txtbox.e2e.ts）
	expect(r.w).toBe(300);
	expect(r.innerW).toBe(300 - 10 - 20);
});

