/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// タッチのスワイプ。ステージにtouch-actionの指定が無いと、ブラウザがパン操作として横取りして
//	pointerupの代わりにpointercancelが来るので、マウスのドラッグでは確かめられない。
//	シナリオは各テストが書き、page.routeで差し込む

import {expect, test, type Page} from '@playwright/test';
import {gotoSn, mesStr, waitIdle, waitWaitMark} from './snPage';
import {must} from '../must';

test.use({hasTouch: true, viewport: {width: 1024, height: 768}});

const HEAD = '[add_lay layer=mes class=txt]\n[current layer=mes]\n';

// Playwrightのtouchscreenはtapしか無いので、CDPで指を動かす
async function swipe(page: Page, x: number, y: number, dx: number, dy: number) {
	const cdp = await page.context().newCDPSession(page);
	await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]});
	for (let i = 1; i <= 8; ++i) await cdp.send('Input.dispatchTouchEvent',
		{type: 'touchMove', touchPoints: [{x: x +dx *i /8, y: y +dy *i /8}]});
	// 止まってから離す。速度が付いたまま離すとフリング扱いになり、WindowsのChromiumは
	//	次のタップのclickを出さない（アプリを読まない素のページでも同じ）
	await page.waitForTimeout(200);
	await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
	await cdp.detach();
}

async function open(page: Page, main: string) {
	await page.route('**/prj_basic/main.sn*', route=> route.fulfill({body: HEAD + main}));
	await gotoSn(page, 'basic');
	await waitWaitMark(page);
}

for (const [key, dx, dy] of <const>[['swipeleft', -400, 0], ['swipeup', 0, -250]]) {
	test(`タッチの${key}で予約が実行される`, async ({page})=> {
		await open(page, `[event key=${key} label=*ev]\nまえ[l]\n[s]\n*ev\n[er]よやく[s]`);
		await swipe(page, 600, 400, dx, dy);

		await expect.poll(()=> mesStr(page)).toBe('よやく');
	});
}

// スワイプの後にはclickが来ない。打ち消しの指定が残ると、次のタップが無視される
test('スワイプの次のタップで読み進める', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[s]');
	await swipe(page, 600, 400, -400, 0);
	await page.waitForTimeout(300);
	expect(await mesStr(page)).toBe('いち');	// スワイプ自体では進まない

	await page.touchscreen.tap(500, 300);
	await expect.poll(()=> mesStr(page)).toBe('に');
	await waitIdle(page);
});

// ステージのtouch-actionがフレームの中まで効くと、履歴や設定の画面を指でスクロールできなくなる
test('フレーム内はタッチでスクロールできる', async ({page})=> {
	await page.route('**/prj_frame/main.sn*', route=> route.fulfill({body:
		`${HEAD}[add_frame id=yesno src=yesno width=600 height=400]\nよみこんだ[l]\n[s]`}));
	await page.route('**/prj_frame/yesno.html*', route=> route.fulfill({contentType: 'text/html',
		body: '<!DOCTYPE html><html><body style="margin:0"><div style="height:3000px">長い</div></body></html>'}));
	await gotoSn(page, 'frame');
	await waitWaitMark(page);
	const ifr = page.locator('#skynovel iframe');
	const box = must(await ifr.boundingBox());
	const body = page.frameLocator('#skynovel iframe').locator('body');
	await swipe(page, box.x +box.width /2, box.y +box.height *0.8, 0, -box.height *0.6);

	await expect.poll(()=> body.evaluate(el=> el.ownerDocument.defaultView?.scrollY)).toBeGreaterThan(0);
});

// 待ちマーカーの決定キーはclickを合成する。pointerdownを通らないので、打ち消しが残っていると食われる
test('スワイプの後、待ちマーカーのEnterで読み進める', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[s]');
	await swipe(page, 600, 400, -400, 0);
	await page.waitForTimeout(300);
	await page.locator('#skynovel [data-page="fore"] [data-wait-focus]').focus();
	await page.keyboard.press('Enter');

	await expect.poll(()=> mesStr(page)).toBe('に');
});

// 2本指（ピンチなど）はスワイプにしない。2本目の指の位置を起点にすると、動かなくてもスワイプになる
test('2本指の操作では、スワイプの予約を実行しない', async ({page})=> {
	await open(page, '[event key=swipeleft label=*ev]\nまえ[l]\n[s]\n*ev\n[er]よやく[s]');
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const ev = (type: string, id: number, x: number)=> el.dispatchEvent(new PointerEvent(type,
			{bubbles: true, pointerType: 'touch', pointerId: id, isPrimary: id === 1, clientX: x, clientY: 400}));
		ev('pointerdown', 1, 300);
		ev('pointerdown', 2, 700);
		ev('pointerup', 1, 300);	// 1本目は動かさずに離す
		ev('pointerup', 2, 700);
	});
	await page.waitForTimeout(500);

	expect(await mesStr(page)).toBe('まえ');
});

// ステージのtouch-actionは、内側のスクロール要素には効かない（プラグインレイヤ等の長い一覧）
test('ステージ内のスクロール領域は、指でスクロールできる', async ({page})=> {
	await open(page, 'いち[l]\n[s]');
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const d = document.createElement('div');
		d.id = 'sc';
		d.style.cssText = 'position:absolute;left:100px;top:100px;width:400px;height:400px;overflow:auto;z-index:99';
		d.innerHTML = '<div style="height:3000px">長い</div>';
		el.appendChild(d);
	});
	const box = must(await page.locator('#sc').boundingBox());
	await swipe(page, box.x +box.width /2, box.y +box.height *0.8, 0, -box.height *0.6);

	await expect.poll(()=> page.locator('#sc').evaluate(el=> el.scrollTop)).toBeGreaterThan(0);
});
