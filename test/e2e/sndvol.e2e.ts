/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// フェード中の[volume]（シナリオ：test/e2e/app/prj_sndvol/main.sn）。
//	フェードの途中でGainNodeへ直接書くと次のフレームでトゥイーンに上書きされて消えるので、
//	[volume]は目標だけを差し替えてフェードを続ける。終わった後の音量が
//	目標(0.05)×新しい基準(0.5)＝0.025なら追随している（上書きされれば0.05へ戻る）

import {expect, test} from '@playwright/test';
import {gainValues, gotoSn, mesStr} from './snPage';

test('フェード中の[volume]は上書きされず、目標音量へ追随する', async ({page})=> {
	await gotoSn(page, 'sndvol');
	await expect.poll(async ()=> mesStr(page), {timeout: 8_000}).toBe('おわり');

	const a = await gainValues(page);
	expect(a.length).toBeGreaterThan(0);
	expect(a.at(-1)).toBeCloseTo(0.025, 3);
});
