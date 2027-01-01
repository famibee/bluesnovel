/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// フェード中の[volume]（シナリオ：test/e2e/app/prj_sndvol/main.sn）。
//	フェードの途中でGainNodeへ直接書くと次のフレームでトゥイーンに上書きされて消えるので、
//	[volume]は目標だけを差し替えてフェードを続ける。終わった後の音量が
//	目標(0.05)×新しい基準(0.5)＝0.025なら追随している（上書きされれば0.05へ戻る）

import {expect, test} from '@playwright/test';
import {gainValues, gotoSn, mesStr, waitIdle} from './snPage';
import {must} from '../must';

test('フェード中の[volume]は上書きされず、目標音量へ追随する', async ({page})=> {
	await gotoSn(page, 'sndvol');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('おわり');

	const a = await gainValues(page);
	expect(a.length).toBeGreaterThan(0);
	expect(a.at(-1)).toBeCloseTo(0.025, 3);
});

test('BGMのフェード中でも、VOICEの絞りと戻しが効く', async ({page})=> {
	await gotoSn(page, 'sndvol');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('おわり');
	// 0はマスタ音量。[1]と[2]はBGMの絞りと目標音量（作った順。積が実音量）
	const bgm = async ()=> {const a = await gainValues(page); return must(a[1]) * must(a[2])};

	await waitIdle(page);
	await page.keyboard.press('Space');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('絞り');
	await expect.poll(bgm).toBeCloseTo(0.04, 3);	// 0.4 × 0.5 × 0.2

	await waitIdle(page);
	await page.keyboard.press('Space');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('戻し');
	await expect.poll(bgm).toBeCloseTo(0.3, 3);	// 0.6 × 0.5

	await waitIdle(page);
	await page.keyboard.press('Space');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('長い');
	await expect.poll(bgm, {timeout: 1000}).toBeCloseTo(0.06, 3);	// 0.6 × 0.5 × 0.2

	// ここから先のBGMは作り直すので、最後に作った2つ（絞りと目標音量）を読む
	const lastBgm = async ()=> {const a = await gainValues(page); return must(a.at(-2)) * must(a.at(-1))};
	for (const [mes, vol] of <const>[['欠落', 0.5], ['新曲', 0.1], ['交換', 0.5]]) {
		await waitIdle(page);
		await page.keyboard.press('Space');
		await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe(mes);
		await expect.poll(lastBgm, {timeout: 2_000}).toBeCloseTo(vol, 3);
	}
});

test('フェードアウト中に[load]しても、復元したBGMは鳴り続ける', async ({page})=> {
	await gotoSn(page, 'sndvol');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('おわり');
	for (const mes of <const>['絞り', '戻し', '長い', '欠落', '新曲', '交換', '復元']) {
		await waitIdle(page);
		await page.keyboard.press('Space');
		await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe(mes);
	}
	await page.waitForTimeout(1500);	// フェードの長さより長く

	const a = await gainValues(page);
	expect(must(a.at(-2)) * must(a.at(-1))).toBeCloseTo(0.4, 3);	// 0.8 × 0.5
});
test('フェードアウト中に同じ曲を[playbgm]すると、鳴り続ける', async ({page})=> {
	await gotoSn(page, 'sndvol');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('おわり');
	for (const mes of <const>['絞り', '戻し', '長い', '欠落', '新曲', '交換', '復元', '再生']) {
		await waitIdle(page);
		await page.keyboard.press('Space');
		await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe(mes);
	}
	await page.waitForTimeout(1500);	// フェードの長さより長く

	const a = await gainValues(page);
	expect(must(a.at(-2)) * must(a.at(-1))).toBeCloseTo(0.4, 3);
});
