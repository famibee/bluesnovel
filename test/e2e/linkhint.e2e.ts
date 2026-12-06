/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// ホバー中の[link hint=]が消えたときの吹き出し（シナリオ：test/e2e/app/prj_linkhint/main.sn）。
//	消えた要素にはmouseleaveが来ないので、本文を組み替える側が畳まないと吹き出しが画面に残る

import {expect, test} from '@playwright/test';
import {gotoSn, mesStr, pressKey, waitIdle} from './snPage';

test('ホバー中の[link]が[er]で消えたら、吹き出しも消える', async ({page})=> {
	await gotoSn(page, 'linkhint');
	const hint = page.locator('body > div.sn_hint');

	await page.getByText('リンク').hover();
	await expect(hint).toBeVisible();

	await pressKey(page, 'Space');	// [l]を越えて[er]→次の本文へ
	await waitIdle(page);
	await expect.poll(async ()=> mesStr(page)).toBe('あとのぶん');
	await expect(hint).toBeHidden();
});
