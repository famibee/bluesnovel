/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 暗号化アセット（sys.arg.crypto）のリソース検査。
//	シナリオと資材は test/e2e/app/mkPrjCrypto.ts が生成する（鍵はE2E専用の使い捨て。
//	test/e2e/app/snsys_pre.ts が最小の複号プラグインとして最終形を持つ）。
//	画像・アニメpngシート・音声・[add_frame]（HTML本体＋フレーム内画像）・[trans rule=]・[graph]の経路を、
//	1本のシナリオで通しで見る。動画は対象外（todo.md「暗号化mp4はffmpeg依存が重い」）。
//	改竄検査（path.jsonの`:id`ハッシュ照合）はConfigBase.ts側のロジックを
//	test/ConfigBase_crypto.test.tsで別途検証済み

import {expect, test, type Page} from '@playwright/test';
import {gainNodeCount, gotoSn, mesStr, pressKey, pressKeyToWaitMark, traceText, waitIdle, waitWaitMark} from './snPage';
import {must} from '../must';

test.beforeEach(async ({page})=> {await gotoSn(page, 'crypto')});

const imgSrc = (page: import('@playwright/test').Page, sel: string)=>
	page.$eval(sel, el=> (<HTMLImageElement>el).getAttribute('src') ?? '');
// [add_frame]はDOMを跨ぐ非同期処理でstep()の途中から一旦返るため、waitIdle()（pressKey内部）
//	だけでは「まだ手前の停止点」と区別できない（frame.e2e.tsと同じ事情）。表示の確定はpollで待つ
const seeText = async (page: import('@playwright/test').Page, s: string)=>
	expect.poll(()=> mesStr(page), {timeout: 10_000}).toBe(s);

test('暗号化画像が復号されてBlob URLで表示される', async ({page})=> {
	expect(await mesStr(page)).toBe('はじめ。');

	await pressKey(page, 'Space');
	expect(await mesStr(page)).toBe('えいぞう。');
	// decryptPicUrl（ts/Crypto.ts）がfetch→decAB→Blob URL化する。エラーが出ていれば
	//	<img>が出ずtraceにも残るので、両方を見て「復号を経て本当に表示できた」ことを確かめる
	const src = await imgSrc(page, '#skynovel [data-page="fore"] img');
	expect(src.startsWith('blob:')).toBe(true);
	expect(await traceText(page)).toBe('');
});

test('暗号化アニメpngシートが.json/シート画像とも復号されて再生される', async ({page})=> {
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	expect(await mesStr(page)).toBe('あにめ。');

	// Sprite.tsのloadSheetは.json本体をsys.decで、meta.imageが指すシート画像は
	//	decryptPicUrl経由でdecABし、CSSのbackground-imageへBlob URLとして埋め込む
	//	（GrpLayer.tsx: sheet && <div className={aniSpriteClass(sheet)}/>）
	await expect.poll(()=> page.$eval(
		'#skynovel [data-page="fore"] div[class^="sn_ani"]',
		el=> getComputedStyle(el).backgroundImage,
	)).toContain('blob:');
	expect(await traceText(page)).toBe('');
});

test('暗号化文字レイヤ枠画像(b_pic)が復号されてBlob URLで表示される', async ({page})=> {
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	expect(await mesStr(page)).toBe('わくがぞう。');

	// ScriptMng#applyAction chgBPicケースがdecryptPicUrl経由でBlob URL化し、
	//	文字レイヤの::before（background-image）へ渡す（TxtLayer.tsx参照）。
	//	#resolveSPages()と違いライブ経路は元々#decryptPic()を通していなかった不具合の確認
	const bg = await page.$eval('#skynovel [data-page="fore"] [data-lay-txt="mes"]',
		el=> getComputedStyle(el, '::before').backgroundImage);
	expect(bg).toContain('blob:');
	expect(await traceText(page)).toBe('');
});

test('暗号化音声が復号されてデコード・再生できる', async ({page})=> {
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	const before = await gainNodeCount(page);

	await pressKey(page, 'Space');
	expect(await mesStr(page)).toBe('おと。');
	// SndMngの#decodeがdecodeAudioDataの直前でdecABへ通す。復号に失敗すればdecodeAudioDataが
	//	例外を投げてtraceへ出る（[playbgm]エラー）ので、GainNodeが増えた（＝再生まで到達した）ことと
	//	エラーが出ていないことの両方で「暗号化wavを最後まで読み切れた」ことを確認する
	expect(await gainNodeCount(page)).toBe(before + 2);	// 1音でGainNode 2個
	expect(await traceText(page)).toBe('');
});

test('暗号化HTMLフレームと、フレーム内の暗号化画像が復号される', async ({page})=> {
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	await pressKey(page, 'Space');
	await page.keyboard.press('Space');	// [add_frame]の非同期処理を跨ぐのでwaitIdle()は使わない
	await seeText(page, 'ふれーむ。');

	// FrameMng#addがHTML本体をsys.decで複号してsrcdocへ入れる。中の<img data-src=…>は
	//	sn_repResフック経由で#srcOfが非同期にdecryptPicUrlへ通すため、Blob URL化まで少し待つ
	const frame = page.frameLocator('#frm');
	await expect.poll(()=> frame.locator('#p').getAttribute('src')).toMatch(/^blob:/);
	expect(await traceText(page)).toBe('');
});

test('暗号化インライン画像([graph])が静止画・アニメpngシートとも復号される', async ({page})=> {
	for (let i = 0; i < 4; ++i) await pressKey(page, 'Space');
	await page.keyboard.press('Space');
	await seeText(page, 'ふれーむ。');
	await waitWaitMark(page);
	await pressKeyToWaitMark(page, 'Space');

	// 本文内で背景画像を持つ要素のURL。2つとも復号したBlob URLで、画像として読める
	const readBg = ()=> page.$$eval('#skynovel [data-page="fore"] [data-lay-txt="mes"] *', async aEl=> {
		const aUrl = aEl.map(el=> /^url\("(.+)"\)$/.exec(getComputedStyle(el).backgroundImage)?.[1] ?? '')
			.filter(u=> u !== '');
		return Promise.all(aUrl.map(async u=> {
			const img = new Image;
			img.src = u;
			const ok = await img.decode().then(()=> true, ()=> false);
			return `${globalThis.must(u.split(':')[0])}:${String(ok)}`;
		}));
	});
	await expect.poll(readBg, {timeout: 10_000}).toEqual(['blob:true', 'blob:true']);
	expect(await traceText(page)).toBe('');
});

// ボタンの絵（pic=の背景と、b_pic=の::before）のURL
const btnUrls = (page: Page)=> page.$$eval('#skynovel [data-page="fore"] *', aEl=> aEl.flatMap(el=>
	[getComputedStyle(el), getComputedStyle(el, '::before')]
	.map(st=> /^url\("(blob:.+)"\)$/.exec(st.backgroundImage)?.[1] ?? '')
	.filter(u=> u !== '')));
// そのURLが今も生きているか。**img.decode()では見ない**：無効になったBlob URLでも
//	メモリキャッシュの絵で成功してしまう
const alive = (page: Page, aUrl: string[])=> page.evaluate(aUrl=> Promise.all(
	aUrl.map(u=> fetch(u).then(r=> r.ok, ()=> false))), aUrl);
const readAlive = async (page: Page)=> alive(page, await btnUrls(page));
const OK = [true, true, true, true, true];	// 画像レイヤのシート、文字レイヤのb_pic、[graph]、ボタンのpic=とb_pic=

// ボタンのページを[save place=1]して、書けるまで待つ。返すのは保存時点の絵のURL
async function saveBtnPage(page: Page) {
	for (let i = 0; i < 4; ++i) await pressKey(page, 'Space');
	await page.keyboard.press('Space');
	await seeText(page, 'ふれーむ。');
	await waitWaitMark(page);
	await pressKeyToWaitMark(page, 'Space');	// [graph]のページ
	await pressKeyToWaitMark(page, 'Space');	// ボタンのページ
	await expect.poll(()=> readAlive(page), {timeout: 10_000}).toEqual(OK);
	const aOld = await btnUrls(page);
	await pressKeyToWaitMark(page, 'Space');	// [save]
	// 書き込みは最短500ms間隔にまとめられる（SaveMng.flush()）ので、書けるまで待つ
	await expect.poll(()=> page.evaluate(()=> Object.entries(localStorage)
		.some(([k, v])=> k.includes('bluesnovel_e2e_crypto') && String(v).includes('bpic'))), {timeout: 10_000}).toBe(true);
	return aOld;
}

test('暗号化画像ボタンは、別セッションで[load]しても復号されて表示される', async ({page})=> {
	const aOld = await saveBtnPage(page);

	// 開き直す＝前のセッションのBlob URLは無効になる
	await gotoSn(page, 'crypto');
	await page.keyboard.press('l');
	await seeText(page, 'ぼたん\u3000。');
	await expect.poll(()=> readAlive(page), {timeout: 10_000}).toEqual(OK);
	expect((await btnUrls(page)).filter(u=> aOld.includes(u))).toEqual([]);	// 作り直されている
	expect(await traceText(page)).toBe('');
});

test('[load]で画像1枚の復号に失敗しても、他は表示して先へ進む', async ({page})=> {
	await saveBtnPage(page);
	await gotoSn(page, 'crypto');
	await page.route(/prj_crypto\/bpic\.png/, r=> r.abort());	// 文字レイヤとボタンのb_pic
	await page.keyboard.press('l');
	await seeText(page, 'ぼたん\u3000。');
	await waitWaitMark(page);	// ロードは中断せず、[l]まで流れる
	await expect.poll(async ()=> (await readAlive(page)).filter(Boolean).length, {timeout: 10_000}).toBe(3);	// シートと[graph]とpic=
	expect(await traceText(page)).toContain('bpic');
});

test('暗号化ルール画像が復号されて[trans rule=…]のマスクになる', async ({page})=> {
	for (let i = 0; i < 4; ++i) await pressKey(page, 'Space');
	await page.keyboard.press('Space');
	await seeText(page, 'ふれーむ。');
	await waitWaitMark(page);
	for (let i = 0; i < 3; ++i) await pressKeyToWaitMark(page, 'Space');	// [graph]・ボタン・保存
	await page.keyboard.press('Space');

	await expect(page.locator('#sn_rule_msk image')).toHaveAttribute('href', /^blob:/);
	// マスクはルール画像のloadで掛かる＝復号した中身が画像として読めている
	await expect(page.locator('#skynovel [data-page="fore"]')).toHaveAttribute('style', /sn_rule_msk/);
	expect(await traceText(page)).toBe('');
});

test('[record_place]が復号を待たずに写した画像も、[reload_script]で表示される', async ({page})=> {
	const src = ()=> page.evaluate(()=> document.querySelector('#skynovel [data-page="fore"] [data-lay="bg"] img')?.getAttribute('src') ?? '');
	await page.keyboard.press('r');
	await seeText(page, 'りろーど。');
	await waitWaitMark(page);
	await expect.poll(src).toMatch(/^blob:/);

	await pressKey(page, 'Space');	// [s]（待ちマーカーが消える）
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.store.getState().wait)).toBeNull();
	await page.keyboard.press('t');
	await waitWaitMark(page);	// 読み直して[l]まで流れ直した
	await expect.poll(src).toMatch(/^blob:/);
	expect(await traceText(page)).toBe('');
});

test('[trans glsl= rule=]にも復号したルール画像が渡る', async ({page})=> {
	await page.keyboard.press('g');
	const cvs = page.locator('#skynovel canvas');
	await expect(cvs).toHaveCount(1);
	// シェーダはルール画像（左が黒・右が白）をそのまま出す。渡っていなければ全面が透明＝黒
	const bright = async ()=> {
		const box = must(await cvs.boundingBox());
		const b64 = (await page.screenshot({clip: {x: box.x + box.width * 0.9, y: box.y + box.height * 0.5, width: 1, height: 1}})).toString('base64');
		return page.evaluate(async b64=> {
			const img = new Image;
			img.src = `data:image/png;base64,${b64}`;
			await img.decode();
			const ctx = globalThis.must(document.createElement('canvas').getContext('2d'));
			ctx.drawImage(img, 0, 0);
			return globalThis.must(ctx.getImageData(0, 0, 1, 1).data[0]);
		}, b64);
	};
	await expect.poll(bright, {timeout: 10_000}).toBeGreaterThan(180);
	expect(await traceText(page)).toBe('');
});


test('[trans glsl= rule=]のルール画像が取れなくても、ルール無しで演出する', async ({page})=> {
	await page.route(/rule_lr/, r=> r.abort());
	await page.keyboard.press('g');
	await expect.poll(()=> traceText(page)).toContain('ルール画像が読めません');
	await expect(page.locator('#skynovel canvas')).toHaveCount(1);
});

// 画像の取得を、呼ぶまで止めておく
async function holdPic(page: Page, re: RegExp) {
	let release = ()=> { /* 何もしない */ };
	const gate = new Promise<void>(r=> {release = r});
	await page.route(re, async r=> {await gate; await r.continue()});
	return release;
}
const bgState = (page: Page)=> page.evaluate(()=> {
	const s = globalThis.__sn.store.getState();
	const e = s.aPage[s.foreIdx].find(v=> v.nm === 'bg');
	return {fn: e?.fn, blob: e?.src?.startsWith('blob:')};
});

test('復号待ちの[lay]は、[reload_script]で戻した画像を上書きしない', async ({page})=> {
	const release = await holdPic(page, /slow\.png/);
	await page.keyboard.press('j');
	await seeText(page, 'まえ。');
	await waitWaitMark(page);
	await expect.poll(()=> bgState(page)).toEqual({fn: 'pic', blob: true});
	await pressKeyToWaitMark(page, 'Space');	// ろく。
	await pressKeyToWaitMark(page, 'Space');	// あと。（slowは復号待ち）
	await page.keyboard.press('Space');		// [reload_script]
	await seeText(page, 'まえ。ろく。');	// [record_place]の位置から流れ直す
	await waitWaitMark(page);
	const res = page.waitForResponse(/slow\.png/);
	release();
	await (await res).finished();
	await page.waitForTimeout(500);	// 復号の完了（起きないことの確認なので待つ）
	expect(await bgState(page)).toEqual({fn: 'pic', blob: true});
});

test('復号が終わる前に改ページしたページを[page]で演じ直しても、画像が出る', async ({page})=> {
	const release = await holdPic(page, /slow\.png/);
	await page.keyboard.press('q');
	await seeText(page, 'いち。');
	await waitWaitMark(page);
	await pressKeyToWaitMark(page, 'Space');	// に。（ページ先頭の写しはsrcが空）
	release();
	await expect.poll(()=> bgState(page)).toEqual({fn: 'slow', blob: true});
	await page.keyboard.press('Space');
	await seeText(page, 'さん。');
	await page.keyboard.press('PageUp');
	await seeText(page, 'に。');
	await expect.poll(()=> bgState(page)).toEqual({fn: 'slow', blob: true});
	expect(await traceText(page)).toBe('');
});

test('差分絵の復号に失敗しても、基本の絵は表示する', async ({page})=> {
	await page.route(/slow\.png/, r=> r.abort());
	await page.keyboard.press('f');
	await seeText(page, 'ふぇいす。');
	await expect.poll(()=> bgState(page)).toEqual({fn: 'pic', blob: true});
	await expect.poll(()=> traceText(page)).toContain('slow');	// 差分の失敗は、基本の絵より後に届くことがある
});

test('使ったことのあるルール画像は、先読みで取り直さない', async ({page})=> {
	let cnt = 0;
	page.on('request', r=> {if (r.url().endsWith('rule_lr.png')) ++cnt});
	await page.keyboard.press('u');
	await seeText(page, 'いちど。');
	await waitWaitMark(page);
	await page.keyboard.press('Space');
	await seeText(page, 'にど。');
	expect(cnt).toBe(1);
});

test('復号待ちの[add_fx tex=]も[record_place]の写しに入り、[reload_script]で残る', async ({page})=> {
	const release = await holdPic(page, /slow\.png/);
	await page.keyboard.press('x');
	await seeText(page, 'えふぇくと。');
	await waitWaitMark(page);
	await page.keyboard.press('Space');	// [reload_script]（texの復号を待つ）
	release();
	await expect.poll(()=> page.evaluate(()=> {
		const s = globalThis.__sn.store.getState();
		const f = s.aPage[s.foreIdx].find(v=> v.nm === 'bg')?.aFx?.[0];
		return (f?.texSrc ?? '').startsWith('blob:');
	})).toBe(true);
	expect(await traceText(page)).toBe('');
});

test('[load]は画像の復号が済むまで画面を差し替えない', async ({page})=> {
	await saveBtnPage(page);
	await gotoSn(page, 'crypto');
	const release = await holdPic(page, /bpic\.png/);
	await page.keyboard.press('l');
	await page.waitForTimeout(500);	// 差し替えが起きないことの確認
	expect(await btnUrls(page)).toEqual([]);	// しおりのボタンも死んだURLもまだ画面に無い
	release();
	await seeText(page, 'ぼたん　。');
	await expect.poll(()=> readAlive(page), {timeout: 10_000}).toEqual(OK);
});

test('[reload_script]を繰り返しても、同じ画像のBlob URLは作り直さない', async ({page})=> {
	await page.keyboard.press('r');
	await seeText(page, 'りろーど。');
	await expect.poll(()=> bgState(page)).toEqual({fn: 'pic', blob: true});
	const src = ()=> page.evaluate(()=> document.querySelector('#skynovel [data-page="fore"] [data-lay="bg"] img')?.getAttribute('src') ?? '');
	await expect.poll(src).toContain('blob:');	// ストアへ入ってからDOMへ出るまでに間がある
	const org = await src();
	await waitIdle(page);	// 文字送り中のSpaceは「瞬時完了」で消費されるので、終わるまで待つ
	await pressKey(page, 'Space');	// [s]
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.store.getState().wait)).toBeNull();
	await page.keyboard.press('t');
	await waitWaitMark(page);
	expect(await src()).toBe(org);
});

test('[add_fx tex=]のテクスチャが届くまで、uTex2は透明', async ({page})=> {
	const release = await holdPic(page, /slow\.png/);
	await page.keyboard.press('z');
	await seeText(page, 'てくす。');
	const cvs = page.locator('#skynovel [data-page="fore"] [data-lay="bg"] canvas');
	await expect(cvs).toHaveCount(1);
	// canvasが描き始めると基本の<img>は隠れる
	await expect(page.locator('#skynovel [data-page="fore"] [data-lay="bg"] img')).toHaveCSS('visibility', 'hidden');
	const sum = async ()=> {
		const b64 = (await cvs.screenshot()).toString('base64');
		return page.evaluate(async b64=> {
			const img = new Image;
			img.src = `data:image/png;base64,${b64}`;
			await img.decode();
			const c = document.createElement('canvas');
			c.width = img.width; c.height = img.height;
			const ctx = globalThis.must(c.getContext('2d'));
			ctx.drawImage(img, 0, 0);
			return ctx.getImageData(0, 0, c.width, c.height).data.reduce((m, v, i)=> i % 4 === 3 ? m : Math.max(m, v), 0);
		}, b64);
	};
	expect(await sum()).toBeLessThan(10);	// 黒い背景だけ＝基本の絵をuTex2として読んでいない
	release();
	await expect.poll(sum, {timeout: 10_000}).toBeGreaterThan(100);
});

test('[load]の画像の取得が返らない時は、トレースで知らせる', async ({page})=> {
	await saveBtnPage(page);
	await gotoSn(page, 'crypto');
	const release = await holdPic(page, /bpic\.png/);
	await page.keyboard.press('l');
	await expect.poll(()=> traceText(page), {timeout: 15_000}).toContain('時間がかかっています');
	release();
	await seeText(page, 'ぼたん　。');
});

test('[load]の復号待ちの間にプロジェクトを畳むと、画面へ書き込まない', async ({page})=> {
	await saveBtnPage(page);
	await gotoSn(page, 'crypto');
	const release = await holdPic(page, /bpic\.png/);
	const req = page.waitForRequest(/bpic\.png/);
	await page.keyboard.press('l');
	await req;
	await page.evaluate(()=> globalThis.__sn.stop());
	const res = page.waitForResponse(/bpic\.png/);
	release();
	await (await res).finished();
	await page.waitForTimeout(500);	// 書き込みが起きないことの確認
	expect(await page.evaluate(()=> globalThis.__sn.store.getState().aPage)).toEqual([[], []]);
});

test('blob:をfetchできないCSPでも、画面の撮影に復号した画像が入る', async ({page})=> {
	// アプリ版テンプレートのCSPはconnect-srcがdefault-src 'self'で、blob:のfetchが拒否される
	await page.route(/index\.html\?prj=crypto/, async r=> {
		const res = await r.fetch();
		await r.fulfill({response: res, headers: {...res.headers(), 'content-security-policy': 'connect-src \'self\' ws://localhost:5199'}});
	});
	const aErr: string[] = [];
	page.on('console', m=> {if (m.text().includes('Content Security Policy')) aErr.push(m.text())});
	await gotoSn(page, 'crypto');
	await page.keyboard.press('r');
	await seeText(page, 'りろーど。');
	await expect.poll(()=> bgState(page)).toEqual({fn: 'pic', blob: true});
	await page.keyboard.press('g');	// [trans glsl=]は表ページを撮影する
	await expect(page.locator('#skynovel canvas')).toHaveCount(1);
	await page.waitForTimeout(500);	// 撮影の完了（エラーが出ないことの確認）
	expect(aErr).toEqual([]);
});

// 指定の面（fore/back）の、bgの画像・mesの枠画像・ボタンb3の画像が復号済みか
const picState = (page: Page, side: 'fore' | 'back')=> page.evaluate(side=> {
	const s = globalThis.__sn.store.getState();
	const a = s.aPage[side === 'fore' ? s.foreIdx : s.foreIdx === 0 ? 1 : 0];
	const bg = a.find(v=> v.nm === 'bg'), mes = a.find(v=> v.nm === 'mes');
	const ok = (u: string | undefined)=> (u ?? '').startsWith('blob:');
	return {bg: bg?.fn === 'slow' && ok(bg.src), bPic: mes?.b_pic === 'slow' && ok(mes.b_src),
		btn: ok(mes?.aBtn?.find(b=> b.nm === 'b3')?.sty?.src)};
}, side);

test('復号待ちに別レイヤの[trans]が挟まっても、画像は置いた面へ入る', async ({page})=> {
	const release = await holdPic(page, /slow\.png/);
	await page.keyboard.press('v');
	await seeText(page, 'まち。');
	await waitWaitMark(page);
	release();
	await expect.poll(()=> picState(page, 'back')).toEqual({bg: true, bPic: true, btn: true});
	await page.keyboard.press('Space');
	await seeText(page, 'でた。');
	await expect.poll(()=> picState(page, 'fore')).toEqual({bg: true, bPic: true, btn: true});
	expect(await traceText(page)).toBe('');
});

test('復号待ちのまま[trans]で写したページにも、画像が入る', async ({page})=> {
	const release = await holdPic(page, /slow\.png/);
	await page.keyboard.press('b');
	await seeText(page, 'うつし。');
	release();
	for (const side of <const>['fore', 'back']) {
		await expect.poll(()=> picState(page, side)).toMatchObject({bg: true, bPic: true});
	}
	expect(await traceText(page)).toBe('');
});
