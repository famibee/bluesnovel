/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 動画（シナリオ：test/e2e/app/prj_movie/main.sn）。
//	動画は本家に専用の再生タグが無く、[lay fn=movie]で画像レイヤにそのまま貼る方式（Phase 4）。
//	属性→アクションの写像はtest/ScriptEngine_snd.test.tsが持っているので、ここで見るのは
//	・[lay fn=movie]でGrpLayerが<img>でなく実際に<video>を描画すること
//	・[wv]が動画の自然終了（'ended'）まで進行を止めること
//	・[wv]待機中のクリックで打ち切れること（canskip既定=true。[ws]/[wf]とは逆）

import {expect, test} from '@playwright/test';
import type {Page} from '@playwright/test';
import {gotoSn, mesStr, pressKey, pressKeyToWaitMark, traceText, waitIdle} from './snPage';

test.beforeEach(async ({page})=> {await gotoSn(page, 'movie')});

// [wv fn=movie2]の待ちに入ってから、打ち切りのキーを押す。
//	[wv]は<video>がDOMに現れてから待ちに入るので、**再生が始まるのを見てから**でないとキーが失われる。
//	再生を極端に遅くして自然終了が起きないようにする＝続きが流れれば打ち切れたと分かる
//	（時間を測ると高負荷で落ちる）
async function skipWv(page: Page) {
	await pressKey(page, 'Space');	// [lay fn=movie2][wv fn=movie2]
	await page.waitForFunction(()=> {
		const v = document.querySelector<HTMLVideoElement>('#skynovel [data-page="fore"] [data-lay="base"] video[src*="movie2"]');
		if (! v || v.paused || v.ended) return false;
		v.playbackRate = 0.0625;	// 2秒の動画が32秒に伸びる
		return true;
	});
	await page.evaluate(()=> new Promise<void>(re=> requestAnimationFrame(()=> requestAnimationFrame(()=> re()))));
	expect(await mesStr(page)).toBe('');	// まだ待っている
	await page.keyboard.press('Space');
	await expect.poll(()=> mesStr(page), {timeout: 10_000}).toBe('うちきり');
	await waitIdle(page);
}

test('[lay fn=movie]は<img>でなく<video>を描画する', async ({page})=> {
	const video = page.locator('#skynovel [data-page="fore"] [data-lay="base"] video');
	await expect(video).toHaveCount(1);
	await expect(video).toHaveAttribute('src', /movie\.mp4$/);
});

test('[wv]は動画の自然終了（ended）まで進行を止める', async ({page})=> {
	// 見るのは「続きの本文が出た時点で動画が終わっている」こと。「開いた直後は本文が空」を
	//	見る形だと、高負荷では確かめる前に2秒の動画が終わるので、ページ内で本文が出た瞬間を捕まえて開き直す。
	//	**'ended'イベントとの順序では見ない**：[wv]はvideo.endedを毎フレーム見ていて、この値は
	//	イベントが届くより先にtrueになることがある。video.endedも見ない：[wv]が停止（末尾へシーク）
	//	した直後はfalseになる。再生位置が末尾にあることで判定する
	await page.addInitScript(()=> {
		new MutationObserver((_, mo)=> {
			if (! document.querySelector('#skynovel [data-page="fore"] [data-lay-txt="mes"]')?.textContent?.includes('ど')) return;
			const v = document.querySelector<HTMLVideoElement>('#skynovel [data-page="fore"] video');
			(globalThis as any).__endAtText = !! v && v.currentTime >= v.duration - 0.05;
			mo.disconnect();
		}).observe(document, {subtree: true, childList: true, characterData: true});
	});
	await gotoSn(page, 'movie');

	await expect.poll(async ()=> mesStr(page), {timeout: 10_000}).toBe('どうがしゅうりょう');
	await expect.poll(()=> page.evaluate(()=> (globalThis as any).__endAtText)).toBe(true);
});

test('[wv]待機中のクリックで打ち切れる', async ({page})=> {
	await expect.poll(async ()=> mesStr(page), {timeout: 6_000}).toBe('どうがしゅうりょう');
	await waitIdle(page);

	// [wv]待機中のクリックは、自然終了を待たず打ち切れる（canskip既定=true。[ws]/[wf]の既定falseとは逆）
	await skipWv(page);
});

test('動画の読み込み前（長さが不明）に打ち切っても、1回のキーで先へ進む', async ({page})=> {
	let release = ()=> {};
	const gate = new Promise<void>(re=> {release = re});
	await page.route(/movie2\.mp4/, async r=> {await gate; await r.continue()});
	await expect.poll(()=> mesStr(page), {timeout: 10_000}).toBe('どうがしゅうりょう');
	await waitIdle(page);

	await pressKey(page, 'Space');	// [lay fn=movie2][wv fn=movie2]。movie2は応答を止めてある
	await expect(page.locator('#skynovel [data-page="fore"] video[src*="movie2"]')).toHaveCount(1);
	await page.evaluate(()=> new Promise<void>(re=> requestAnimationFrame(()=> requestAnimationFrame(()=> re()))));
	await page.keyboard.press('Space');
	await expect.poll(()=> mesStr(page), {timeout: 5_000}).toBe('うちきり');
	expect(await traceText(page)).toBe('');
	release();
});

// backpage-perf.md「不可視 back ページで <video> がデコードを続ける」対応。
//	GrpLayer が fxActive（＝ページ可視）で video.pause()／play() する。[wv] は挟まない
const vidTime = (page: Page, pg: 'fore' | 'back')=> page
	.locator(`#skynovel [data-page="${pg}"] [data-lay="base"] video`)
	.evaluate((v: HTMLVideoElement)=> ({paused: v.paused, t: v.currentTime, ended: v.ended}));

test('[trans]後の不可視 back ページで <video> が pause され、戻すと再開する', async ({page})=> {
	await expect.poll(async ()=> mesStr(page), {timeout: 6_000}).toBe('どうがしゅうりょう');
	await waitIdle(page);
	await skipWv(page);							// [wv]打ち切り → 「うちきり」
	await pressKeyToWaitMark(page, 'Space');		// [lay fn=movie]×2 → 「さいせいちゅう」
	expect(await mesStr(page)).toBe('さいせいちゅう');

	await pressKeyToWaitMark(page, 'Space');		// [trans time=100][wt] → 「うら停止」
	expect(await mesStr(page)).toBe('うら停止');

	// trans 後：foreIdx 反転。旧表＝いまの裏の <video> は pause され currentTime が凍結
	const b1 = await vidTime(page, 'back');
	expect(b1.paused).toBe(true);
	expect(b1.ended).toBe(false);
	await page.waitForTimeout(250);
	const b2 = await vidTime(page, 'back');
	expect(b2.t).toBe(b1.t);						// 凍結（デコードが進んでいない）
	// 新しい表の <video> は再生中
	expect((await vidTime(page, 'fore')).paused).toBe(false);

	await pressKeyToWaitMark(page, 'Space');		// もう一度 [trans] → 「おもて再開」
	expect(await mesStr(page)).toBe('おもて再開');

	// 元の <video>（いま表）は pause 点から再開（頭出しされない）
	const f1 = await vidTime(page, 'fore');
	expect(f1.paused).toBe(false);
	expect(f1.t).toBeGreaterThanOrEqual(b1.t);	// 止まった位置以上（巻き戻っていない）
	await expect.poll(async ()=> (await vidTime(page, 'fore')).t).toBeGreaterThan(f1.t);	// 進んでいる
});

// 読めない動画は終了が来ない。canskip=falseだと打ち切れないので、待たずに進む
test('[wv canskip=false]は、動画が読めなければ待たずに進む', async ({page})=> {
	await page.route(/movie2\.mp4/, r=> r.fulfill({status: 404, body: ''}));
	await page.route('**/prj_movie/main.sn*', r=> r.fulfill({body:
		'[add_lay layer=mes class=txt]\n[current layer=mes]\n[add_lay layer=base class=grp]\n[lay layer=base fn=movie2]\n[wv fn=movie2 canskip=false]\nすすんだ[s]'}));
	await page.goto('/test/e2e/app/index.html?prj=movie');

	await expect.poll(()=> mesStr(page), {timeout: 10_000}).toBe('すすんだ');
});
