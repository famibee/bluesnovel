/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [button fn=…]の飛び先読み込み中（シナリオ：test/e2e/app/prj_btnfn/main.sn）。
//	飛び先のsub.snの読み込みを遅らせ、その間に元の[wait time=600]が終わる状況を作る。
//	読み込み中は進行を止めないと、元の位置から読み進んで「あとで」が出てしまい、
//	読み込み後のcallToScript()も進んだ先を戻り先にしてしまう

import {expect, test} from '@playwright/test';
import {gotoSn, mesStr} from './snPage';

test('[button fn=]の飛び先を読み込んでいる間は、元の[wait]が終わっても読み進まない', async ({page})=> {
	let release!: ()=> void;
	const gate = new Promise<void>(re=> {release = re});
	await page.route('**/prj_btnfn/sub.sn*', async route=> {await gate; await route.continue()});

	await gotoSn(page, 'btnfn');
	await page.getByRole('button', {name: 'とぶ'}).click();
	await page.waitForTimeout(1_200);	// [wait time=600]より長く待つ（まだ読み込み中）
	expect(await mesStr(page)).toBe('');

	release();
	await expect.poll(async ()=> mesStr(page), {timeout: 5_000}).toContain('さぶ');
	await expect.poll(async ()=> mesStr(page), {timeout: 5_000}).toContain('あとで');
});
