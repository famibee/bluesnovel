/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2027 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test} from '@playwright/test';
import {gotoSn, mesStr, waitWaitMark} from './snPage';

// 読み込み済みの派生ファイルは、基本の言語へ戻しても[reload_script]で読み直す
test('[reload_script] は言語を戻すと基本のスクリプトを読み直す', async ({page})=> {
	await gotoSn(page, 'reload');
	await waitWaitMark(page);
	await expect.poll(()=> mesStr(page)).toContain('English.');
	await page.keyboard.press('Space');
	await expect.poll(()=> mesStr(page)).toContain('にほんご。');
});
