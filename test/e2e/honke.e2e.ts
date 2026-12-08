/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 本家SKYNovelが書いた保存データの引き継ぎと、debug.variableが保存を妨げないこと
//	（シナリオ：test/e2e/app/prj_env/main.sn）

import {expect, test, type Page} from '@playwright/test';
import {gotoSn, mesStr, waitIdle} from './snPage';

const NS = 'skynovel.bluesnovel_e2e_env - ';
const HONKE = {
	sys		: {'const.sn.cfg.ns': 'bluesnovel_e2e_env', 'sn.tagCh.msecWait': 77},
	mark	: {'1': {hSave: {}, hPages: {}, aIfStk: [-1], json: {text: '本家のしおり'}}},
	kidoku	: {},
};
const read = (page: Page, k: string)=> page.evaluate(k=> <unknown>JSON.parse(localStorage.getItem(k) ?? 'null'), k);

test('本家のデータは控えを残してから引き継ぎ、しおりは一覧に出さない', async ({page})=> {
	await page.addInitScript(([ns, h])=> {
		// 目印はlocalStorageに置く（debug.variableは起動時にsessionStorageを消す）
		if (localStorage.getItem('seeded')) return;
		localStorage.setItem('seeded', '1');
		for (const [k, v] of Object.entries(h)) localStorage.setItem(ns + k, JSON.stringify(v));
	}, <const>[NS, HONKE]);
	await page.goto('/test/e2e/app/index.html?prj=env');
	await waitIdle(page);
	expect((await mesStr(page)).endsWith(',77')).toBe(true);
	for (const k of <const>['sys', 'mark', 'kidoku']) expect(await read(page, `${NS}${k}.honke`)).toEqual(HONKE[k]);
	expect(await page.evaluate(()=> String(globalThis.__sn.getVal('const.sn.bookmark.json')))).toBe('[]');

	// 控えは最初の一度だけ（以後の書き込みで上書きしない）
	await page.keyboard.press('b');
	await expect.poll(()=> mesStr(page)).toBe('ふくしゃ');
	await expect.poll(()=> read(page, `${NS}mark`)).toHaveProperty('2.sPages');
	await page.reload();
	await waitIdle(page);
	expect(await read(page, `${NS}mark`)).toHaveProperty('2.sPages');	// 蒔き直していない
	expect(await read(page, `${NS}mark.honke`)).toEqual(HONKE.mark);
});

test('控えを作れなければ、本家のデータには何も書かない', async ({page})=> {
	await page.addInitScript(([ns, h])=> {
		for (const [k, v] of Object.entries(h)) localStorage.setItem(ns + k, JSON.stringify(v));
		// eslint-disable-next-line @typescript-eslint/unbound-method -- 差し替えた側で.call()する
		const org = Storage.prototype.setItem;
		Storage.prototype.setItem = function(k: string, v: string) {
			if (k.endsWith('.honke')) throw new DOMException('full', 'QuotaExceededError');
			org.call(this, k, v);
		};
	}, <const>[NS, HONKE]);
	await page.goto('/test/e2e/app/index.html?prj=env');
	await waitIdle(page);
	await page.keyboard.press('b');
	await expect.poll(()=> mesStr(page)).toBe('ふくしゃ');
	await page.waitForTimeout(700);	// SaveMngのまとめ書き（500ms）を越える
	for (const k of <const>['sys', 'mark', 'kidoku']) expect(await read(page, NS + k)).toEqual(HONKE[k]);
	expect(await read(page, `${NS}storage`)).toBeNull();
});

test('本家のしおりの[copybookmark]／[load]は、知らせて次へ進む', async ({page})=> {
	await page.addInitScript(([ns, h])=> {
		for (const [k, v] of Object.entries(h)) localStorage.setItem(ns + k, JSON.stringify(v));
	}, <const>[NS, HONKE]);
	await page.goto('/test/e2e/app/index.html?prj=env');
	await waitIdle(page);
	await page.keyboard.press('l');
	await expect.poll(()=> mesStr(page)).toBe('つづき');
	await expect(page.getByText('本家SKYNovelで保存したしおりは読み込めません').first()).toBeVisible();
	expect(Object.keys(<object>await read(page, `${NS}mark`))).toEqual(['1']);
});

test('保存データがJSONとして壊れていたら、控えを残してから起動する', async ({page})=> {
	await page.addInitScript(ns=> {
		if (localStorage.getItem('seeded')) return;
		localStorage.setItem('seeded', '1');
		localStorage.setItem(`${ns}sys`, '{"const.sn.cfg.ns":"bluesnovel_e2e_env"}');
		localStorage.setItem(`${ns}mark`, '{broken');
		localStorage.setItem(`${ns}storage`, '{}');
	}, NS);
	await page.goto('/test/e2e/app/index.html?prj=env');
	await waitIdle(page);
	const aBak = await page.evaluate(ns=> Object.keys(localStorage)
		.filter(k=> k.startsWith(`${ns}mark.broken.`)).map(k=> localStorage.getItem(k)), NS);
	expect(aBak).toEqual(['{broken']);
	// 控えるのは壊れた物だけ（空きを食わない）
	expect(await page.evaluate(ns=> Object.keys(localStorage).filter(k=> k.startsWith(ns) && k.includes('.broken.')).length, NS)).toBe(1);
	await expect(page.getByText('壊れているので控えを残し').first()).toBeVisible();
});

test('sys:の値だけが壊れていても、しおりは残る', async ({page})=> {
	await page.addInitScript(ns=> {
		if (localStorage.getItem('seeded')) return;
		localStorage.setItem('seeded', '1');
		localStorage.setItem(`${ns}sys`, '{broken');
		localStorage.setItem(`${ns}mark`, '{"5":{"hSave":{},"sPages":"{}","aIfStk":[-1],"json":{}}}');
		localStorage.setItem(`${ns}storage`, '{}');
	}, NS);
	await page.goto('/test/e2e/app/index.html?prj=env');
	await waitIdle(page);
	await page.keyboard.press('b');
	await expect.poll(()=> mesStr(page)).toBe('ふくしゃ');
	await expect.poll(async ()=> Object.keys(<object | null>await read(page, `${NS}mark`) ?? {})).toEqual(['1', '2', '5']);
	expect(await read(page, `${NS}sys.honke`)).toBeNull();
});

test('分家のデータだけなら控えは作らない', async ({page})=> {
	await gotoSn(page, 'env');
	await page.reload();
	await waitIdle(page);
	expect(await read(page, `${NS}sys.honke`)).toBeNull();
});

test('debug.variableの書き出しが失敗しても保存する', async ({page})=> {
	await page.addInitScript(()=> {
		// eslint-disable-next-line @typescript-eslint/unbound-method -- 差し替えた側で.call()する
		const org = Storage.prototype.setItem;
		Storage.prototype.setItem = function(k: string, v: string) {
			if (this === sessionStorage) throw new DOMException('full', 'QuotaExceededError');
			org.call(this, k, v);
		};
	});
	await gotoSn(page, 'env');
	await page.keyboard.press('b');
	await expect.poll(()=> mesStr(page)).toBe('ふくしゃ');
	await expect.poll(async ()=> Object.keys(<object | null>await read(page, `${NS}mark`) ?? {})).toEqual(['1', '2']);
});
