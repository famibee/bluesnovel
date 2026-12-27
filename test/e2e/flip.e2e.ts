/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test, type Page} from '@playwright/test';
import {gotoSn, mesStr, pressKey, waitIdle, SEL_FORE} from './snPage';

// ステージ左上からの範囲（ステージの拡縮を戻した座標）
async function box(page: Page, sel: string) {
	return page.evaluate(([fore, sel])=> {
		const st = document.querySelector<HTMLElement>(fore);
		const el = st?.querySelector(sel);
		if (! st || ! el) throw new Error(`要素が無い ${sel}`);

		const s = st.getBoundingClientRect();
		const r = el.getBoundingClientRect();
		const k = s.width / st.offsetWidth;
		return [r.left - s.left, r.right - s.left, r.top - s.top, r.bottom - s.top].map(v=> Math.round(v / k));
	}, <const>[SEL_FORE, sel]);
}
const next = async (page: Page, mes: string)=> {
	await pressKey(page, 'Space');
	await expect.poll(()=> mesStr(page)).toContain(mes);
	await waitIdle(page);
};

test('負の拡縮は、本家と同じ位置に反転して出る', async ({page})=> {
	await gotoSn(page, 'flip');
	const a = '[data-lay="a"]';
	const x = async (sel: string)=> (await box(page, sel)).slice(0, 2);
	await expect.poll(()=> x(a)).toEqual([400, 600]);	// 画像は200x260
	await expect.poll(()=> box(page, '[data-lay="b"]')).toEqual([500, 700, 300, 560]);
	await expect.poll(()=> x('[data-lay="c"]')).toEqual([250, 350]);	// 本家はx=left+scale²×幅
	expect(await x('[data-lay="t"]')).toEqual([300, 400]);
	expect(await x('[role="button"]')).toEqual([100, 200]);

	await next(page, 'そうたい');	// 相対指定はずらしを保つ
	expect(await x(a)).toEqual([300, 500]);
	expect(await mesStr(page)).toContain('そうたい500');	// const.sn.lay.*.xもずらしを含む
	await next(page, 'ぜったい');	// 絶対指定は座標がそのまま（軸の左側に出る）
	expect(await x(a)).toEqual([0, 200]);
	await next(page, 'もどした');
	expect(await x(a)).toEqual([400, 600]);
	await next(page, 'みち');	// path=の相対区間は開始時の座標が基準
	expect(await x(a)).toEqual([400, 600]);
	await next(page, 'せい');
	expect(await x(a)).toEqual([400, 600]);
	await next(page, 'すていじ');	// pos=stayは座標を変えないので、leftを軸に裏返る
	expect(await x(a)).toEqual([200, 400]);
	await next(page, 'みぎ');	// 右寄せは指定した座標に右端。const.sn.lay.*.xも同じ値
	expect(await x(a)).toEqual([400, 600]);
	await next(page, '600あたい');
});
