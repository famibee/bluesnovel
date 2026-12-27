/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {expect, test, type Page} from '@playwright/test';
import {gotoSn, mesStr, pressKey, pressKeyToWaitMark, snap, traceText, waitIdle, waitWaitMark} from './snPage';

// 予約キーを押して、その先の[l]/[p]まで待つ
const press = async (page: Page, key: string)=> {await page.keyboard.press(key); await waitWaitMark(page)};

// 飛び先の誤りでは[s]と同じ停止になる。クリックでは進まず、予約の call は効いて、戻っても停止のまま
for (const [nm, key] of <const>[
	['同じファイルの無いラベル', 'q'],
	['別ファイルの無いラベル', 'w'],
	['無いしおりの[load]', 'e'],
]) {
	test(`停止して次の行へ進まない：${nm}`, async ({page})=> {
		await gotoSn(page, 'halt');
		await expect.poll(()=> mesStr(page)).toContain('開始。');
		await page.keyboard.press(key);
		await waitWaitMark(page);
		await page.keyboard.press('Space');	// ここで失敗する

		for (let i=0; i<2; ++i) {
			// 進まないことの確認なので、固定時間待つ
			await page.waitForTimeout(500);
			await page.keyboard.press('Space');
			await page.waitForTimeout(500);
			expect(await mesStr(page)).not.toContain('NG。');

			await page.keyboard.press('c');
			await expect.poll(()=> mesStr(page)).toContain('SUB。');
			await waitIdle(page);
		}
		expect(await mesStr(page)).not.toContain('NG。');
	});
}

test('停止する前に出した[button]は、画面に出る', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await page.keyboard.press('b');
	await waitWaitMark(page);
	await page.keyboard.press('Space');
	await expect.poll(async ()=> (await snap(page)).aLay.flatMap(l=> l.aBtn?.map(b=> b.text) ?? [])).toContain('もどる');
});

test('予約の飛び先が誤っていても、次のクリックで先へ進まない', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await page.keyboard.press('q');
	await waitWaitMark(page);
	await page.keyboard.press('r');	// 無いラベルへの予約
	// 進まないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	await page.keyboard.press('Space');
	await page.waitForTimeout(500);
	expect(await mesStr(page)).not.toContain('NG。');
});

test('予約の飛び先が誤っていても、他のローカル予約は残る', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await page.keyboard.press('t');
	await waitWaitMark(page);
	await page.keyboard.press('a');	// 無いラベルへの予約
	await expect.poll(async ()=> (await snap(page)).wait).toBeNull();	// クリック待ちマークは消える
	await page.keyboard.press('s');
	await expect.poll(()=> mesStr(page)).toContain('べつの場面。');
});

test('画面への反映に失敗しても、後ろの[jump]は処理される', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await press(page, 'y');
	await page.keyboard.press('Space');
	await expect.poll(()=> mesStr(page)).toContain('OTHER。');
	expect(await mesStr(page)).not.toContain('NG。');
});

// *histで停止した状態にする
async function toHistHalt(page: Page) {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await press(page, 'h');
	await pressKeyToWaitMark(page, 'Space');
	await page.keyboard.press('Space');	// ここで失敗する
	await expect.poll(async ()=> (await snap(page)).wait).toBeNull();
}

test('停止位置から呼んだ先は、読み戻りの履歴に積まない', async ({page})=> {
	await toHistHalt(page);
	await press(page, 'k');	// 停止位置から呼んだ先の[l]
	await page.keyboard.press('Space');	// 戻って停止
	await expect.poll(async ()=> (await snap(page)).wait).toBeNull();

	// 最新は「に。」のままなので、前は「いち。」
	await pressKey(page, 'PageUp');
	expect(await mesStr(page)).toContain('いち。');
});

test('失敗した区間の先頭を、抜けた先のページの位置にしない', async ({page})=> {
	await toHistHalt(page);
	await press(page, 'o');	// 予約のjumpで抜ける
	await expect.poll(()=> mesStr(page)).toContain('べつ。');

	await pressKey(page, 'PageUp');
	expect(await mesStr(page)).toContain('に。');
	await pressKey(page, 'PageDown');	// 失敗した区間からではなく、べつの場面を演じ直す
	expect(await mesStr(page)).toContain('べつ。');
});

test('[page]の演じ直しに失敗したら停止し、予約の call から戻っても先へ進まない', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await press(page, 'g');
	await pressKeyToWaitMark(page, 'Space');
	await pressKeyToWaitMark(page, 'Space');
	await page.keyboard.press('PageUp');
	await expect.poll(()=> traceText(page)).toContain('fail_playback');

	await page.keyboard.press('c');
	await expect.poll(()=> mesStr(page)).toContain('SUB。');
	// 戻った先は[s]と同じ停止。停止していないと、直前の[p]を実行し直してクリック待ちマークが出る
	// 出ないことの確認なので、固定時間待つ
	await page.waitForTimeout(500);
	expect((await snap(page)).wait).toBeNull();
});

// [page key=…]は読み戻り中の予約を絞るが、停止中は抜けられるよう絞らない
test('[page key=]で絞っていても、[page]の失敗で停止した後は予約が効く', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await press(page, 'p');
	await pressKeyToWaitMark(page, 'Space');
	await pressKeyToWaitMark(page, 'Space');
	await page.keyboard.press('PageUp');
	await expect.poll(()=> traceText(page)).toContain('fail_playback');

	await page.keyboard.press('c');
	await expect.poll(()=> mesStr(page)).toContain('SUB。');
});

test('[load label=]の後の[return]は、保存位置の直前を実行し直さない', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await page.keyboard.press('a');
	await expect.poll(()=> mesStr(page)).toContain('かいすう1');
});

test('[record_place]の前の[reload_script]は、何もせず次へ進む', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await page.keyboard.press('z');
	await expect.poll(()=> mesStr(page)).toContain('つづき。');
});

test('[reload_script]の後は、[dump_script]へ読み直した本文を送る', async ({page})=> {
	await gotoSn(page, 'halt');
	await expect.poll(()=> mesStr(page)).toContain('開始。');
	await page.evaluate(()=> {
		const a: string[] = [];
		Object.assign(globalThis, {__aDump: a, __dump: (t: string)=> a.push(t)});
	});
	// 読み直しの時だけ中身を変える
	await page.route('**/prj_halt/main.sn*', async route=> {
		const res = await route.fetch();
		await route.fulfill({response: res, body: await res.text() +'\n; CHANGED\n'});
	});
	await page.keyboard.press('s');
	await expect.poll(()=> mesStr(page)).toContain('よみなおし。');
	await expect.poll(()=> page.evaluate(()=> (<{__aDump: string[]}><unknown>globalThis).__aDump.at(-1))).toContain('; CHANGED');
});
