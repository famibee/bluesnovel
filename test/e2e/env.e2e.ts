/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 実行環境まわり（シナリオ：test/e2e/app/prj_env/main.sn）。ブラウザが要るものだけ：
//	組み込み変数、言語・配色の通知イベント、debug.variable、ブラウザ版の[copybookmark]／[erasebookmark]

import {expect, test, type Page} from '@playwright/test';
import {gotoSn, mesStr, waitIdle} from './snPage';

const stored = (page: Page, k: string)=> page.evaluate(k=> sessionStorage.getItem(`bluesnovel_e2e_env_${k}`) ?? '', k);

test('localhostはisDebugger、prj.jsonのinitが初期値になる', async ({page})=> {
	await gotoSn(page, 'env');
	expect(await mesStr(page)).toBe('true,false,false,7');
});

test('?dip={"dbg":true}でisDbgになる', async ({page})=> {
	await page.goto(`/test/e2e/app/index.html?prj=env&dip=${encodeURIComponent('{"dbg":true}')}`);
	await waitIdle(page);
	expect(await mesStr(page)).toBe('true,true,false,7');
});

test('const.sn.screenResolutionは使える大きさ（availWidth／Height）', async ({page})=> {
	await page.addInitScript(()=> {
		Object.defineProperty(Screen.prototype, 'availHeight', {get: ()=> 123});
	});
	await gotoSn(page, 'env');
	await page.keyboard.press('r');
	await expect.poll(()=> mesStr(page)).toBe('123');
});

test('言語と配色の切り替えで[event]が発火する', async ({page})=> {
	await page.emulateMedia({colorScheme: 'light'});
	await gotoSn(page, 'env');
	await page.evaluate(()=> globalThis.dispatchEvent(new Event('languagechange')));
	await expect.poll(()=> mesStr(page)).toBe('げんご');
	await waitIdle(page);
	await page.emulateMedia({colorScheme: 'dark'});
	await expect.poll(()=> mesStr(page)).toBe('はいしょく');
});

test('[copybookmark]／[erasebookmark]が番号のフォルダの画像も写す・消す、debug.variableで覗ける', async ({page})=> {
	await gotoSn(page, 'env');
	await page.keyboard.press('b');
	await expect.poll(()=> mesStr(page)).toBe('ふくしゃ');
	await waitIdle(page);
	const img = page.locator('#skynovel [data-page="fore"] [data-lay="base"] img');
	await expect.poll(()=> img.evaluate((i: HTMLImageElement)=> i.naturalWidth)).toBe(40);
	expect(Object.keys(<object>JSON.parse(await stored(page, 'mark')))).toEqual(['1', '2']);
	expect((<{env: string}>JSON.parse(await stored(page, 'save'))).env).toBe('true,false,false,7');

	const keys = ()=> page.evaluate(()=> Object.entries(localStorage)
		.filter(([k])=> k.includes('bluesnovel_e2e_env - storage'))
		.flatMap(([, v])=> Object.keys(<{[k: string]: unknown}>JSON.parse(<string>v))));
	await expect.poll(keys).toEqual(['userdata:/1/pic.jpg', 'userdata:/2/pic.jpg']);
	await page.keyboard.press('e');
	await expect.poll(()=> mesStr(page)).toBe('しょうきょ');
	await expect.poll(keys).toEqual(['userdata:/1/pic.jpg']);
});

test('配色の切り替えが[wt]の最中に届いても、待ちを打ち切らず後で発火する', async ({page})=> {
	await page.emulateMedia({colorScheme: 'light'});
	await gotoSn(page, 'env');
	await page.keyboard.press('w');
	await page.waitForTimeout(200);
	await page.emulateMedia({colorScheme: 'dark'});
	await page.waitForTimeout(400);
	expect(await mesStr(page)).not.toBe('はいしょく');	// 演出中
	await expect.poll(()=> mesStr(page)).toBe('はいしょく');
});
