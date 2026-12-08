/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 読み込み中の入力（キーの押しっぱなし・ホイール・[event]の予約・[button]）の扱い。
//	別ファイルの読み込み中に来た進行要求は予約として数える（ScriptMng #runStep()）ので、
//	リピートまで数えると離した後も読み進み続け、[s]で余った予約は後の[button]の飛び先を読み進める。
//	シナリオは各テストが書き、page.routeで差し込む（prj_keyrepの.snは置き場だけ）

import {expect, test, type Page} from '@playwright/test';
import {SEL_FORE, gotoSn, mesStr, snap, traceText, waitIdle, waitWaitMark} from './snPage';
import {must} from '../must';

const HEAD = '[add_lay layer=mes class=txt]\n[current layer=mes]\nはじめ[p]\n[er]';

// 開いて最初の[p]で止める。gated（既定sub.sn）の応答はrelease()を呼ぶまで返さない
async function open(page: Page, main: string, sub = '[s]', gated: 'sub.sn' | 'frm.htm' = 'sub.sn') {
	let release!: ()=> void;
	const gate = new Promise<void>(re=> {release = re});
	let requested = false;
	await page.route('**/prj_keyrep/main.sn*', route=> route.fulfill({body: HEAD + main}));
	await page.route('**/prj_keyrep/sub.sn*', route=> route.fulfill({body: sub}));
	await page.route(`**/prj_keyrep/${gated}*`, async route=> {
		requested = true;
		await gate;
		await route.fallback();
	});
	await gotoSn(page, 'keyrep');
	await waitWaitMark(page);
	return {release, waitRequest: ()=> expect.poll(()=> requested).toBe(true)};
}

// 押しっぱなし。2回目以降のdown()はe.repeat=trueになる
async function hold(page: Page, cnt = 20) {
	for (let i = 0; i < cnt; ++i) await page.keyboard.down('ArrowDown');
}

// その本文に着き、その後も動かないこと
async function stays(page: Page, str: string) {
	await expect.poll(()=> mesStr(page), {timeout: 10_000}).toBe(str);
	await waitIdle(page);
	await page.waitForTimeout(500);
	expect(await mesStr(page)).toBe(str);
}

const SUB_P = 'いち[p]\n[er]に[p]\n[er]さん[p]\n[er]し[s]';
const SUB_S = '[button page=fore nm=btn text="とぶ" label=*go]\nとまり[s]\n*go\n[er]いち[p]\n[er]に[p]\n[er]さん[s]';

test('読み込み中に押し続けて離しても、飛び先の最初の[p]で止まる', async ({page})=> {
	const {release, waitRequest} = await open(page, '[jump fn=sub]', SUB_P);
	await hold(page);	// 最初の1回で[jump]の読み込みが始まり、残りは読み込み中のリピート
	await waitRequest();
	await hold(page);
	await page.keyboard.up('ArrowDown');
	release();

	await stays(page, 'いち');
});

test('読み込み中に1回押した分は捨てない', async ({page})=> {
	const {release, waitRequest} = await open(page, '[jump fn=sub]', SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	await page.keyboard.press('ArrowDown');
	release();

	await stays(page, 'に');
});

test('読み込み中に何度押しても、後で消化するのは1回', async ({page})=> {
	const {release, waitRequest} = await open(page, '[jump fn=sub]', SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	for (let i = 0; i < 3; ++i) await page.keyboard.press('ArrowDown');
	release();

	await stays(page, 'に');
});

for (const [title, act] of <const>[
	['押し続け', async (page: Page)=> {await hold(page); await page.keyboard.up('ArrowDown')}],
	['何度か押し直し', async (page: Page)=> {for (let i = 0; i < 3; ++i) await page.keyboard.press('ArrowDown')}],
]) {
	test(`読み込み中に${title}て[s]に着いたら、後の[button]の飛び先は最初の[p]で止まる`, async ({page})=> {
		const {release, waitRequest} = await open(page, '[jump fn=sub]', SUB_S);
		await page.keyboard.press('ArrowDown');
		await waitRequest();
		await act(page);
		release();
		await stays(page, 'とまり');

		await page.getByRole('button', {name: 'とぶ'}).click();
		await stays(page, 'いち');
	});
}

test('canskip=falseの[wait_tsy]中に押し続けても飛ばない', async ({page})=> {
	await open(page, '[tsy layer=mes alpha=0.5 time=6000]\n[wait_tsy layer=mes canskip=false]\nおわり[p]\n[er]つぎ[s]');
	const t0 = Date.now();
	await hold(page);
	await page.waitForTimeout(500);
	await hold(page);
	await page.keyboard.up('ArrowDown');
	expect(Date.now() - t0).toBeLessThan(6000);	// 以下はトゥイーン中の確認
	expect(await mesStr(page)).toBe('');

	await stays(page, 'おわり');
});

test('[call]から戻った後の[s]は、クリックや押し続けで越えられない', async ({page})=> {
	const {release, waitRequest} = await open(page, '[call fn=sub]\nとまり[s]\n[er]こえた[s]', 'よばれ[p]\n[er][return]');
	await hold(page);
	await waitRequest();
	await hold(page);
	await page.keyboard.up('ArrowDown');
	release();
	await stays(page, 'よばれ');

	await page.keyboard.press('ArrowDown');
	await stays(page, 'とまり');
	await page.locator('#skynovel').click();
	await hold(page);
	await page.keyboard.up('ArrowDown');
	await stays(page, 'とまり');
});

// ホイールには繰り返しの区別が無く、タッチパッドは1回の操作で何件も出すので、読み込み中は全部捨てる
test('読み込み中のホイール入力は捨て、飛び先の最初の[p]で止まる', async ({page})=> {
	const {release, waitRequest} = await open(page, '[jump fn=sub]', SUB_P);
	await page.locator('#skynovel').hover();
	await page.mouse.wheel(0, 100);	// 下回し＝読み進め
	await waitRequest();
	for (let i = 0; i < 5; ++i) await page.mouse.wheel(0, 100);
	await page.waitForTimeout(300);	// wheel()は配送を待たないので、読み込み中に届かせる
	release();

	await stays(page, 'いち');
});

// 読み込み中の[event]の予約と[button]は捨てる（本家と同じ）。受けると、予約先が読み込みの続きに
//	上書きされて消えたり、[return]が処理中のタグ（[add_frame]等）を再実行したりする
const EV = '\n*ev\n[er]よやく[p]\n[er][return]';
const rsv = (attr: string)=> `[event global=true ${attr} label=*ev]\n`;
const pressA = (page: Page)=> page.keyboard.press('a');

for (const [title, attr, act] of <const>[
	['キーのcall予約', 'key=a call=true', pressA],
	['キーのjump予約', 'key=a', pressA],
	['右クリックの予約', 'key=rightclick call=true', (page: Page)=> page.locator('#skynovel').click({button: 'right'})],
]) {
	test(`読み込み中の${title}は捨て、読み込み後は効く`, async ({page})=> {
		const {release, waitRequest} = await open(page, rsv(attr) + '[jump fn=sub]' + EV, SUB_P);
		await page.keyboard.press('ArrowDown');
		await waitRequest();
		await act(page);
		release();
		await stays(page, 'いち');

		await act(page);
		await stays(page, 'よやく');
	});
}

test('読み込み中の[button]は捨てる', async ({page})=> {
	const {release, waitRequest} = await open(page,
		'[button page=fore nm=b text="ボタン" label=*ev call=true]\n[jump fn=sub]' + EV, SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	await page.getByRole('button', {name: 'ボタン'}).click();
	release();

	await stays(page, 'いち');
});

for (const [title, attr] of <const>[['call', 'key=a call=true'], ['jump', 'key=a']]) {
	test(`[add_frame]の読み込み中の${title}予約は捨てる`, async ({page})=> {
		const {release, waitRequest} = await open(page,
			rsv(attr) + '[add_frame id=f src=frm]\nもどった[p]\n[er]つぎ[s]' + EV, '[s]', 'frm.htm');
		await page.keyboard.press('ArrowDown');
		await waitRequest();
		await pressA(page);
		release();

		await stays(page, 'もどった');
		expect(await traceText(page)).not.toContain('{ET}');
	});
}

test('読み込みに失敗しても、予約は効かなくならない', async ({page})=> {
	const {release} = await open(page, rsv('key=a call=true') + '[add_frame id=f src=frm]\nもどった[s]' + EV, '[s]', 'frm.htm');
	await page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({status: 404}));	// 後勝ちなのでこちらが応える
	release();
	await page.keyboard.press('ArrowDown');
	await expect.poll(()=> traceText(page)).toContain('{ET}');

	await pressA(page);
	await stays(page, 'よやく');
});

// 操作でない通知（sn:）は捨てず、読み込みが済んでから実行する
test('[button fn=]の読み込み中の通知は、読み込み後に実行する', async ({page})=> {
	const {release, waitRequest} = await open(page,
		'[event global=true key=sn:chgNavLang call=true label=*ev]\n'
		+ '[button page=fore nm=b text="ボタン" fn=sub]\nまち[s]' + EV, 'いち[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まち');
	await page.getByRole('button', {name: 'ボタン'}).click();
	await waitRequest();
	await page.evaluate(()=> {globalThis.dispatchEvent(new Event('languagechange'))});
	await page.waitForTimeout(300);
	release();

	await stays(page, 'よやく');
});

// ホイールは[event]のupwheel/downwheelの予約があればそれを実行し、無ければ読み進め・読み戻り
async function wheel(page: Page, deltaY: number, cnt = 1) {
	await page.locator('#skynovel').hover();
	for (let i = 0; i < cnt; ++i) await page.mouse.wheel(0, deltaY);
}

for (const [key, deltaY] of <const>[['upwheel', -100], ['downwheel', 100]]) {
	test(`${key}の予約があれば実行する。一回しの残りは読み進め・読み戻りにしない`, async ({page})=> {
		await open(page, `[event key=${key} label=*ev]\nまえ[p]\n[er]つぎ[s]\n*ev\n[er]よやく[p]\n[er]こえた[s]`);
		await page.keyboard.press('ArrowDown');
		await stays(page, 'まえ');
		await wheel(page, deltaY, 5);	// jumpで予約は消えるので、2件目以降は予約が無い

		await stays(page, 'よやく');
	});
}

test('ホイールの予約が無ければ、読み進め・読み戻りする', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'いち');
	await wheel(page, 100);	// 下回し＝読み進め（本家と同じ向き）
	await stays(page, 'に');
	await wheel(page, -100);
	await stays(page, 'いち');
});

test('予約の無いホイールは、立て続けの入力なら1回だけ読み進む', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[p]\n[er]さん[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'いち');
	await wheel(page, 100, 5);

	await stays(page, 'に');
});

test('予約の無いホイールは、回し続ければ続けて読み進む', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[p]\n[er]さん[p]\n[er]し[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'いち');
	await page.locator('#skynovel').hover();
	for (let i = 0; i < 12; ++i) {	// 250msより短い間隔で回し続ける
		await page.mouse.wheel(0, 100);
		await page.waitForTimeout(100);
	}

	await expect.poll(()=> mesStr(page)).toBe('し');
});

test('横だけのホイール入力では、読み進めも読み戻りもしない', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'いち');
	await page.locator('#skynovel').hover();
	await page.mouse.wheel(100, 0);

	await stays(page, 'いち');
});

// タッチパッドの横スクロールは、縦も少し混じる
test('横が大きいホイール入力では、読み進めも読み戻りもしない', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'いち');
	await page.locator('#skynovel').hover();
	await page.mouse.wheel(100, 8);	// 下向きが混じる＝読み進めになりうる

	await stays(page, 'いち');
});

test('読み込み中のホイールの予約は捨てる', async ({page})=> {
	const {release, waitRequest} = await open(page, rsv('key=upwheel call=true') + '[jump fn=sub]' + EV, SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	await wheel(page, -100);
	await page.waitForTimeout(300);
	release();

	await stays(page, 'いち');
});

// 読み戻り（PageUp）も読み込み中は捨てる。受けるとページを演じ直している最中に読み込みの続きが
//	位置を上書きする
const MAIN_BACK = 'まえ[p]\n[er]';

test('[jump]の読み込み中のPageUpは捨てる', async ({page})=> {
	const {release, waitRequest} = await open(page, MAIN_BACK + '[jump fn=sub]', SUB_P);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	await page.keyboard.press('PageUp');
	await page.waitForTimeout(300);
	expect(await mesStr(page)).toBe('');	// 読み込み中に画面が戻らない
	expect((await snap(page)).isReadBack).toBe(false);
	release();

	await stays(page, 'いち');
	expect((await snap(page)).isReadBack).toBe(false);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'に');
});

test('[button fn=]の読み込み中のPageUpは捨てる', async ({page})=> {
	const {release, waitRequest} = await open(page,
		MAIN_BACK + '[button page=fore nm=b text="ボタン" fn=sub]\nまち[s]', SUB_P);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まち');
	await page.getByRole('button', {name: 'ボタン'}).click();
	await waitRequest();
	await page.keyboard.press('PageUp');
	await page.waitForTimeout(300);
	expect(await mesStr(page)).toBe('まち');	// 読み込み中に画面が戻らない
	expect((await snap(page)).isReadBack).toBe(false);
	release();

	await expect.poll(()=> mesStr(page)).toContain('いち');
	await waitIdle(page);
	expect((await snap(page)).isReadBack).toBe(false);
});

// 回し続けている間に着いた画面の予約は実行しない（タッチパッドの慣性で予約先へ飛ばないように）
test('回し始めでないホイールは、予約を実行しない', async ({page})=> {
	await open(page, '[event key=downwheel label=*ev]\nつぎ[s]\n*ev\n[er]よやく[s]');
	await wheel(page, 100);	// 予約の無い画面で読み進める
	await expect.poll(()=> mesStr(page)).toBe('つぎ');
	await page.mouse.wheel(0, 100);	// 続き
	await stays(page, 'つぎ');
	await page.mouse.wheel(0, 100);	// 止まってから回し直す

	await stays(page, 'よやく');
});

test('予約の無いホイール操作でも、オート読みは止まる', async ({page})=> {
	await open(page, '&sn.auto.enabled = true\nいち[p]\n[er]に[s]');
	await page.keyboard.press('ArrowDown');
	await expect.poll(()=> mesStr(page)).toBe('いち');
	// waitIdle()は使えない（自動進行が済むまで待つ）。文字送りだけ待ち、オートの待ち時間内に回す
	await page.waitForTimeout(800);
	expect(await mesStr(page)).toBe('いち');
	await wheel(page, -100);	// 読み戻る
	await expect.poll(()=> mesStr(page)).toBe('はじめ');
	await page.waitForTimeout(5000);	// 改ページのオート待ち（既定3500ms）より長く

	expect(await mesStr(page)).toBe('はじめ');
});

// URLを開くだけの予約は位置を動かさないので、読み込み中でも捨てない
test('読み込み中でも、[event url=]の予約はURLを開く', async ({page})=> {
	const {release, waitRequest} = await open(page, '[event key=a url=about:blank]\n[jump fn=sub]', SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	const popup = page.waitForEvent('popup', {timeout: 3000});
	await pressA(page);
	await popup;
	release();

	await stays(page, 'いち');
});

// ===== フレーム内の入力（親のdocumentへ中継する分） =====
const FRM = '[add_frame id=f src=frm width=300 height=200]\n';
const routeFrm = (page: Page)=> page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
	body: '<!DOCTYPE html><html><body tabindex="0" style="height:200px"><button data-id="A">A</button><button data-id="B">B</button></body></html>'}));
const inFrm = (page: Page, sel: string)=> page.frameLocator('#skynovel iframe').locator(sel);
const frmBody = (page: Page)=> inFrm(page, 'body');

test('フレーム内で押し続けて離しても、飛び先の最初の[p]で止まる', async ({page})=> {
	await routeFrm(page);
	const {release, waitRequest} = await open(page, `${FRM}まえ[p]\n[er][jump fn=sub]`, SUB_P);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await frmBody(page).focus();
	await hold(page);
	await waitRequest();
	await hold(page);
	await page.keyboard.up('ArrowDown');
	release();

	await stays(page, 'いち');
});

// 捨てるクリックで、実行中の処理が読む値だけが差し替わらないように
test('読み込み中に捨てたdom=予約のクリックは、sn.event.domdataも変えない', async ({page})=> {
	await routeFrm(page);
	const {release, waitRequest} = await open(page,
		`${FRM}[event global=true key=dom=f:button label=*ev]\nまえ[s]\n*ev\n[er][jump fn=sub]`, '&sn.event.domdata.id&[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	const btn = page.frameLocator('#skynovel iframe').locator('button');
	await btn.nth(0).click();
	await waitRequest();
	await btn.nth(1).click();
	release();

	await stays(page, 'A');
});

test('フレームの上のホイールは、予約があれば実行し、無ければ何もしない', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key=downwheel label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await frmBody(page).hover();
	await page.mouse.wheel(0, -100);	// upwheelの予約は無い
	await stays(page, 'まえ');
	await page.mouse.wheel(0, 100);

	await stays(page, 'よやく');
});

// フレーム内の左クリックは、[event key=click]の予約だけを実行する
const clickFrm = (page: Page)=> frmBody(page).click({position: {x: 100, y: 150}});	// 部品の無い所

test('フレーム内の左クリックは、clickの予約があれば実行する', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key=click label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, 'button').first().click();	// 部品の上は中継しない
	await stays(page, 'まえ');
	await clickFrm(page);

	await stays(page, 'よやく');
});

test('フレーム内のel.click()は、clickの予約を実行しない', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key=click label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await frmBody(page).evaluate(el=> {(<HTMLElement>el).click()});

	await stays(page, 'まえ');
});

test('フレーム内の左クリックは、予約が無ければ読み進めない', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}まえ[p]\n[er]つぎ[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await clickFrm(page);

	await stays(page, 'まえ');
});

test('フレーム内のdom=予約の要素のクリックは、clickの予約を重ねて実行しない', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key=dom=f:body label=*dom]\n[event global=true key=click label=*ev]\nまえ[s]\n`
		+ '*dom\n[er]どむ[s]\n*ev\n[er]よやく[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await clickFrm(page);

	await stays(page, 'どむ');
});

// [clear_event]で消えたdom=予約のリスナは残るが、clickの予約の邪魔はしない
test('消えたdom=予約の要素の上でも、clickの予約は実行する', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key=dom=f:body label=*dom]\n[clear_event]\n[jump label=*next]\n*dom\n[er]どむ[s]\n`
		+ '*next\n[event key=click label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await clickFrm(page);

	await stays(page, 'よやく');
});

test('飛ばせない待ちの間のcall予約から戻ると、待ち直さず次へ進む', async ({page})=> {
	await open(page, '[event key=a call=true label=*ev]\n[wait time=4000 canskip=false]\nあと[s]\n'
		+ '*ev\n[er]よやく[p]\n[er][return]');
	await page.keyboard.press('ArrowDown');
	await page.waitForTimeout(500);
	await pressA(page);
	await stays(page, 'よやく');
	await page.keyboard.press('ArrowDown');

	await expect.poll(()=> mesStr(page), {timeout: 2000}).toBe('あと');	// 待ち直すなら4秒かかる
});

test('飛ばせない待ちに入ったら、貯まった進行要求は捨てる', async ({page})=> {
	const {release, waitRequest} = await open(page, '[jump fn=sub]', '[wait time=300 canskip=false]' + SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('ArrowDown');
	release();

	await stays(page, 'いち');
});

// [page key=…]で外れたキーの予約は「無い」のと同じ。上回しだけ回し始め限定にならないように
test('読み戻り中、通らないホイール予約があっても続けて読み戻れる', async ({page})=> {
	await open(page, '[page clear=true key=pageup,pagedown]\n[event global=true call=true key=upwheel label=*ev]\n'
		+ 'いち[p]\n[er]に[p]\n[er]さん[p]\n[er]よん[p]\n[er]ご[s]\n*ev\n[return]');
	// [page clear=true]を置いたページ（いち）は履歴に残らないので、戻れるのは「に」まで
	for (const str of ['いち', 'に', 'さん', 'よん', 'ご']) {
		await page.keyboard.press('ArrowDown');
		await stays(page, str);
	}
	await page.keyboard.press('PageUp');
	await stays(page, 'よん');
	await wheel(page, -100);
	await expect.poll(()=> mesStr(page)).toBe('さん');
	await page.waitForTimeout(300);
	await page.mouse.wheel(0, -100);	// 続けて回す

	await stays(page, 'に');
});

// プロジェクトを畳んだら、documentへ張った受け口も外す。残ると、旧作の予約が引かれる
test('プロジェクトを畳むと、フレーム内ホイールの受け口が外れる', async ({page})=> {
	await page.addInitScript(()=> {
		const s = new Set<unknown>();
		globalThis.__cntWheel = ()=> s.size;
		const add = document.addEventListener.bind(document), del = document.removeEventListener.bind(document);
		document.addEventListener = (t: string, f: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions)=> {if (t === 'sn_frame_wheel') s.add(f); add(t, f, o)};
		document.removeEventListener = (t: string, f: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions)=> {if (t === 'sn_frame_wheel') s.delete(f); del(t, f, o)};
	});
	await open(page, 'いち[s]');
	const cnt = ()=> page.evaluate(()=> globalThis.__cntWheel());
	expect(await cnt()).toBe(1);
	await page.evaluate(()=> globalThis.__sn.stop());

	await expect.poll(cnt).toBe(0);
});

test('修飾キー付きのホイール（ピンチを含む）は、予約が無ければ本文を動かさない', async ({page})=> {
	await open(page, 'いち[p]\n[er]に[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'いち');
	await page.keyboard.down('Control');
	await wheel(page, 100);
	await stays(page, 'いち');
	await wheel(page, -100);
	await stays(page, 'いち');
	await page.keyboard.up('Control');
});

// 通らない予約はフレーム内の部品に譲る（部品が動かず、中継したキーが読み進めになる）
test('読み戻り中、[page key=]で外したキーはフレーム内の部品が使える', async ({page})=> {
	await page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
		body: '<!DOCTYPE html><html><body><input type="range" value="50" min="0" max="100"></body></html>'}));
	await open(page, `${FRM}[page clear=true key=pageup]\n[event global=true call=true key=arrowdown label=*ev]\n`
		+ 'いち[p]\n[er]に[p]\n[er]さん[p]\n[er]よん[s]\n*ev\n[return]');
	for (const str of ['いち', 'に', 'さん', 'よん']) {
		await page.keyboard.press('Enter');
		await stays(page, str);
	}
	await page.keyboard.press('PageUp');
	await stays(page, 'さん');
	const range = page.frameLocator('#skynovel iframe').locator('input');
	await range.focus();
	await page.keyboard.press('ArrowDown');

	await expect(range).toHaveValue('49');
	await stays(page, 'さん');
});

// 手動の操作はオート読みを止める。止めないと、飛び先の停止点を仕込み済みのタイマーが越える
for (const [title, act] of <const>[
	['[button]のクリック', (page: Page)=> page.locator(`${SEL_FORE} :text("とぶ")`).first().click()],
	['スワイプ', async (page: Page)=> {
		await page.mouse.move(700, 300);
		await page.mouse.down();
		await page.mouse.move(100, 300, {steps: 5});
		await page.mouse.up();
	}],
]) {
	test(`${title}で、オート読みは止まる`, async ({page})=> {
		await open(page, '&sn.auto.enabled = true\n[event key=swipeleft label=*ev]\n'
			+ '[button page=fore nm=btn text="とぶ" label=*ev]\nいち[p]\n[er]に[s]\n*ev\n[er]よやく[p]\n[er]こえた[s]');
		await page.keyboard.press('ArrowDown');
		await expect.poll(()=> mesStr(page)).toBe('いち');
		await page.waitForTimeout(800);
		await act(page);
		await expect.poll(()=> mesStr(page)).toBe('よやく');
		await page.waitForTimeout(5000);

		expect(await mesStr(page)).toBe('よやく');
	});
}

// 飛ばせない待ちの間のcall予約は、位置が動くだけで待ちが明けてから走る。2回目まで受けると、
//	1回目の飛び先の直前を戻り先に積み、[return]がサブルーチンへ入り直す
test('飛ばせない待ちの間にcall予約を2回押しても、1回だけ実行する', async ({page})=> {
	await open(page, `${rsv('key=a call=true')}[wait time=1500 canskip=false]まえ[p]\n[er]おわり[s]${EV}`);
	await page.keyboard.press('ArrowDown');
	await page.waitForTimeout(200);
	await pressA(page);
	await page.waitForTimeout(100);
	await pressA(page);
	await stays(page, 'よやく');
	await page.keyboard.press('ArrowDown');	// [return]で待ちへ戻る

	await stays(page, 'まえ');
});

// ホバーコール中の内部の続行（[let_frame]の後など）まで捨てない
test('onenterのサブルーチンは、[let_frame]を挟んでも[return]まで進む', async ({page})=> {
	await page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
		body: '<!DOCTYPE html><html><body><script>var v = 1;</script></body></html>'}));
	await open(page, `${FRM}[button page=fore nm=btn text="のる" label=*x onenter=*hov]\nまえ[s]\n*x\n[s]\n`
		+ '*hov\n[let_frame id=f var_name=v]\n[trace text=ホバー済][return]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator(`${SEL_FORE} :text("のる")`).first().hover();

	await expect.poll(()=> traceText(page)).toContain('ホバー済');
});

for (const [key, act] of <const>[
	['middleclick', (page: Page)=> page.mouse.click(500, 300, {button: 'middle'})],
	['shift+click', async (page: Page)=> {
		await page.keyboard.down('Shift');
		await page.mouse.click(500, 300);
		await page.keyboard.up('Shift');
	}],
]) {
	test(`${key}の予約を実行する`, async ({page})=> {
		await open(page, `[event key=${key} label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]`);
		await page.keyboard.press('ArrowDown');
		await stays(page, 'まえ');
		await act(page);

		await stays(page, 'よやく');
	});
}

test('フレーム内をマウスで操作しても、オート読みは止まる', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}&sn.auto.enabled = true\nいち[p]\n[er]に[s]`);
	await page.keyboard.press('ArrowDown');
	await expect.poll(()=> mesStr(page)).toBe('いち');
	await page.waitForTimeout(800);
	await frmBody(page).click({position: {x: 100, y: 150}});
	await page.waitForTimeout(5000);

	expect(await mesStr(page)).toBe('いち');
});

// ステージの外で離した分の起点が残ると、後で離すだけのpointerupがスワイプになる
test('ステージの外で離した操作は、後のスワイプ判定に残らない', async ({page})=> {
	await open(page, '[event key=swipeleft label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const ev = (to: Element, type: string, x: number)=> to.dispatchEvent(new PointerEvent(type,
			{bubbles: true, pointerType: 'mouse', pointerId: 1, isPrimary: true, clientX: x, clientY: 300}));
		ev(el, 'pointerdown', 900);
		ev(document.body, 'pointerup', 950);	// 外で離した
		ev(el, 'pointerup', 100);	// 次に外から押したまま入ってきて離した分
	});

	await stays(page, 'まえ');
});

test('読み込み中に[event url=]のキーを押しっぱなしにしても、開くのは1回', async ({page})=> {
	const {release, waitRequest} = await open(page, '[event key=a url=about:blank]\n[jump fn=sub]', SUB_P);
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	let cnt = 0;
	page.on('popup', ()=> {++cnt});
	for (let i = 0; i < 5; ++i) await page.keyboard.down('a');	// 2回目以降はrepeat
	await page.keyboard.up('a');
	await page.waitForTimeout(1000);
	release();

	expect(cnt).toBe(1);
});

test('中ボタンのドラッグは、スワイプの予約だけを実行する', async ({page})=> {
	await open(page, '[event key=swipeleft label=*sw global=true][event key=middleclick label=*mid global=true]\nまえ[s]\n'
		+ '*sw\n[er]スワイプ[s]\n*mid\n[er]中[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.mouse.move(900, 300);
	await page.mouse.down({button: 'middle'});
	await page.mouse.move(100, 300, {steps: 5});
	await page.mouse.up({button: 'middle'});

	await stays(page, 'スワイプ');
});

test('[button]の上の中クリックは、画面のmiddleclick予約を実行しない', async ({page})=> {
	await open(page, '[event key=middleclick label=*mid]\n[button page=fore nm=btn text="ぼたん" label=*x]\n'
		+ 'まえ[s]\n*x\n[s]\n*mid\n[er]中[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator(`${SEL_FORE} :text("ぼたん")`).first().click({button: 'middle'});

	await stays(page, 'まえ');
});

test('右ボタンのドラッグは、rightclickの予約だけを実行する', async ({page})=> {
	await open(page, '[event key=swipeleft label=*sw global=true][event key=rightclick label=*rc global=true]\nまえ[s]\n'
		+ '*sw\n[er]スワイプ[s]\n*rc\n[er]右[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.mouse.move(900, 300);
	await page.mouse.down({button: 'right'});
	await page.mouse.move(100, 300, {steps: 5});
	await page.mouse.up({button: 'right'});

	await stays(page, '右');
});

test('[button url=]で決定キーを押しっぱなしにしても、開くのは1回', async ({page})=> {
	await open(page, '[button page=fore nm=btn text="ぼたん" url=about:blank]\nまえ[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	let cnt = 0;
	page.on('popup', ()=> {++cnt});
	await page.locator(`${SEL_FORE} [role=button]`).first().focus();
	for (let i = 0; i < 5; ++i) await page.keyboard.down('Enter');
	await page.keyboard.up('Enter');
	await page.waitForTimeout(1000);

	expect(cnt).toBe(1);
});

test('フレーム内の中クリックで、middleclickの予約を実行する', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key=middleclick label=*mid]\nまえ[s]\n*mid\n[er]中[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await frmBody(page).click({position: {x: 100, y: 150}, button: 'middle'});

	await stays(page, '中');
});

// macはShift+ホイールが横スクロール（deltaXだけ）になる
test('deltaXだけのshift+ホイールで、shift+downwheelの予約を実行する', async ({page})=> {
	await open(page, '[event key=shift+downwheel label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.mouse.move(500, 300);
	await page.keyboard.down('Shift');
	await page.mouse.wheel(100, 0);
	await page.keyboard.up('Shift');

	await stays(page, 'よやく');
});

// スライダーは離した後にinputが来ないので、捨てると画面のつまみと値がずれる
test('読み込み中に届いたフレームのスライダー操作は、後で実行する', async ({page})=> {
	await page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
		body: '<!DOCTYPE html><html><body><input type="range" id="sld" min="0" max="100"></body></html>'}));
	const {release, waitRequest} = await open(page,
		`${FRM}[event global=true call=true key='dom=f:#sld' label=*ev]\nまえ[s]\n*ev\n[call fn=sub]\n[trace text=実行]\n[return]`, '[return]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	const sld = page.frameLocator('#skynovel iframe').locator('#sld');
	await sld.fill('10');
	await waitRequest();
	await sld.fill('90');
	release();

	await expect.poll(async ()=> (await traceText(page)).split('実行').length - 1).toBe(2);
});

// 画面を描き替える予約はclickが出ないので、url予約で見る
test('[button]の上のドラッグがスワイプの予約を実行したら、ボタンは押さない', async ({page})=> {
	await open(page, '[event key=swipeleft url=about:blank]\n[button page=fore nm=btn text="ぼたん" x=100 y=100 width=500 height=60 url=about:blank]\nまえ[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	let cnt = 0;
	page.on('popup', ()=> {++cnt});
	const box = must(await page.locator(`${SEL_FORE} [role=button]`).first().boundingBox());
	const y = box.y + box.height / 2;
	await page.mouse.move(box.x + box.width / 2 + 150, y);
	await page.mouse.down();
	await page.mouse.move(box.x + box.width / 2 - 150, y, {steps: 5});
	await page.mouse.up();
	await page.waitForTimeout(1000);

	expect(cnt).toBe(1);
});

test('フレームの[event url=]で決定キーを押しっぱなしにしても、開くのは1回', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event global=true key=dom=f:button url=about:blank]\nまえ[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	let cnt = 0;
	page.on('popup', ()=> {++cnt});
	await page.frameLocator('#skynovel iframe').locator('button').first().focus();
	for (let i = 0; i < 5; ++i) await page.keyboard.down('Enter');
	await page.keyboard.up('Enter');
	await page.waitForTimeout(1000);

	expect(cnt).toBe(1);
});

// タッチの長押しやmacのctrl+ドラッグは、contextmenuの後にpointerupが来る
test('contextmenuを出した操作は、スワイプにしない', async ({page})=> {
	await open(page, '[event key=swipeleft label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const ini = {bubbles: true, pointerType: 'touch', pointerId: 1, isPrimary: true, clientY: 300};
		el.dispatchEvent(new PointerEvent('pointerdown', {...ini, clientX: 900}));
		el.dispatchEvent(new MouseEvent('contextmenu', {bubbles: true, cancelable: true}));
		el.dispatchEvent(new PointerEvent('pointerup', {...ini, clientX: 100}));
	});

	await stays(page, 'まえ');
});

// 読み込み中に届いた値の通知（スライダー・ラジオ）。*evはsubの読み込み中に次の操作を受ける
for (const [title, body, sel, act, cnt] of <const>[
	['idの無い複数のスライダーの操作は、それぞれ後で実行する',
		'<input type="range" class="v" min="0" max="100"><input type="range" class="v" min="0" max="100"><input type="range" class="v" min="0" max="100">',
		'.v', [(page: Page)=> inFrm(page, 'input').nth(1).fill('20'), (page: Page)=> inFrm(page, 'input').nth(2).fill('30')], 3],
	['読み込み中に選んだラジオボタンは、後で実行する',
		'<input type="radio" name="r" class="v" checked><input type="radio" name="r" class="v"><input type="radio" name="r" class="v">',
		'.v', [(page: Page)=> inFrm(page, 'input').nth(1).click(), (page: Page)=> inFrm(page, 'input').nth(2).click()], 2],	// 途中の項目は実行しない
]) {
	test(title, async ({page})=> {
		await page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
			body: `<!DOCTYPE html><html><body>${body}</body></html>`}));
		const {release, waitRequest} = await open(page,
			`${FRM}[event global=true call=true key='dom=f:${sel}' label=*ev]\nまえ[s]\n*ev\n[call fn=sub]\n[trace text=実行]\n[return]`, '[return]');
		await page.keyboard.press('ArrowDown');
		await stays(page, 'まえ');
		if (title.startsWith('id')) await inFrm(page, 'input').nth(0).fill('10');
		else await inFrm(page, 'input').nth(0).click();
		await waitRequest();
		for (const f of act) await f(page);
		release();

		const run = async ()=> (await traceText(page)).split('実行').length - 1;
		await expect.poll(run).toBe(cnt);
		await page.waitForTimeout(500);
		expect(await run()).toBe(cnt);
	});
}

test('先に[set_focus]したフレームの要素のurl予約は、決定キーを押し続けても1回だけ開く', async ({page})=> {
	await page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
		body: '<!DOCTYPE html><html><body><div id="lnk" tabindex="0">link</div></body></html>'}));
	await open(page, `${FRM}[set_focus add='dom=f:#lnk']\n[event global=true key='dom=f:#lnk' url=about:blank]\nまえ[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	let cnt = 0;
	page.on('popup', ()=> {++cnt});
	await inFrm(page, '#lnk').focus();
	for (let i = 0; i < 5; ++i) await page.keyboard.down('Enter');
	await page.keyboard.up('Enter');
	await page.waitForTimeout(1000);

	expect(cnt).toBe(1);
});

const routeBody = (page: Page, body: string)=> page.route('**/prj_keyrep/frm.htm*', route=> route.fulfill({contentType: 'text/html',
	body: `<!DOCTYPE html><html><body>${body}</body></html>`}));
const cntRun = async (page: Page, str = '実行')=> (await traceText(page)).split(str).length - 1;

test('未選択のラジオボタンで決定キーを押すと、選んで予約を実行する', async ({page})=> {
	await routeBody(page, '<input type="radio" name="r" checked><input type="radio" name="r" id="b">');
	await open(page, `${FRM}[event global=true call=true key='dom=f:input' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#b').focus();
	await page.keyboard.press('Enter');
	await page.waitForTimeout(500);

	expect(await inFrm(page, '#b').isChecked()).toBe(true);
	expect(await cntRun(page)).toBe(1);
});

test('同じ部品に当たる2つの[event dom=]は、読み込み中の操作をどちらも後で実行する', async ({page})=> {
	await routeBody(page, '<input type="range" id="sld" class="v" min="0" max="100">');
	const {release, waitRequest} = await open(page,
		`${FRM}[event global=true call=true key='dom=f:#sld' label=*a]\n[event global=true call=true key='dom=f:.v' label=*b]\nまえ[s]\n`
		+ '*a\n[call fn=sub]\n[trace text=甲]\n[return]\n*b\n[trace text=乙]\n[return]', '[return]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#sld').fill('10');	// 甲の読み込み中に、乙の分も待たせる
	await waitRequest();
	await inFrm(page, '#sld').fill('90');
	release();

	await expect.poll(()=> cntRun(page, '甲')).toBeGreaterThanOrEqual(2);
});

// 処理の中の[wait]中は予約が消費済み。そこで来た最後の値を捨てない
test('値を反映する処理の[wait]中に動かしたスライダーは、後で実行する', async ({page})=> {
	await routeBody(page, '<input type="range" id="sld" min="0" max="100">');
	await open(page, `${FRM}*top\n[event key='dom=f:#sld' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n[wait time=800 canskip=false]\n[jump label=*top]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#sld').fill('10');
	await page.waitForTimeout(200);
	await inFrm(page, '#sld').fill('90');

	await expect.poll(()=> cntRun(page)).toBe(2);
});

// [wait]を繰り返す演出の画面でも、予約が引けるなら値の通知はすぐ実行する
test('[wait]を繰り返す画面でも、フレームのラジオボタンの予約はすぐ実行する', async ({page})=> {
	await routeBody(page, '<input type="radio" name="r" checked><input type="radio" name="r" id="b">');
	await open(page, `${FRM}[event global=true call=true key='dom=f:input' label=*ev]\n*lp\n[wait time=2000]\n[jump label=*lp]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await page.waitForTimeout(500);
	await inFrm(page, '#b').click();

	await expect.poll(()=> cntRun(page), {timeout: 1000}).toBe(1);
});

test('値を反映する処理の[wait_tsy]中に動かしたスライダーは、後で実行する', async ({page})=> {
	await routeBody(page, '<input type="range" id="sld" min="0" max="100">');
	await open(page, `[add_lay layer=0 class=grp]\n${FRM}*top\n[event key='dom=f:#sld' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n`
		+ '[tsy layer=0 x=100 time=800]\n[wait_tsy layer=0]\n[jump label=*top]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#sld').fill('10');
	await page.waitForTimeout(200);
	await inFrm(page, '#sld').fill('90');

	await expect.poll(()=> cntRun(page)).toBe(2);
});

test('先に[set_focus]した要素の決定キーは、HTMLのonclickと予約を1回ずつ実行する', async ({page})=> {
	await routeBody(page, '<div id="item" tabindex="0" onclick="this.textContent += \'+\'">item</div>');
	await open(page, `${FRM}[set_focus add='dom=f:#item']\n[event global=true call=true key='dom=f:#item' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#item').focus();
	await page.keyboard.press('Enter');
	await page.waitForTimeout(500);

	expect(await inFrm(page, '#item').textContent()).toBe('item+');
	expect(await cntRun(page)).toBe(1);
});

test('同じ部品に当たる2つの予約は、決定キーでもクリックと同じく両方実行する', async ({page})=> {
	await routeBody(page, '<button id="ok">ok</button>');
	await open(page, `${FRM}[event global=true call=true key='dom=f:button' label=*a]\n[event global=true call=true key='dom=f:#ok' label=*b]\nまえ[s]\n`
		+ '*a\n[trace text=甲]\n[return]\n*b\n[trace text=乙]\n[return]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#ok').focus();
	await page.keyboard.press('Enter');

	await expect.poll(async ()=> [await cntRun(page, '甲'), await cntRun(page, '乙')]).toEqual([1, 1]);
});

// SVG要素にはclick()が無い
test('フレームのSVG要素の予約は、決定キーでも実行する', async ({page})=> {
	await routeBody(page, '<svg id="ic" tabindex="0" width="50" height="50"><rect width="50" height="50"/></svg>');
	await open(page, `${FRM}[event global=true call=true key='dom=f:#ic' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#ic').focus();
	await page.keyboard.press('Enter');

	await expect.poll(()=> cntRun(page)).toBe(1);
});

// 待つものの無い[wt]は続きを後回しにする。読み込み中の1回は、その続きに吸収させない
test('読み込み中に押した1回は、飛び先の空の[wt]を挟んでも消化する', async ({page})=> {
	const {release, waitRequest} = await open(page, '[jump fn=sub]', '[wt]\nいち[p]\n[er]に[s]');
	await page.keyboard.press('ArrowDown');
	await waitRequest();
	await page.keyboard.press('ArrowDown');
	release();

	await stays(page, 'に');
});

test('ラジオ群の入れ物への予約も、読み込み中の選択を後で実行する', async ({page})=> {
	await routeBody(page, '<div id="grp"><input type="radio" name="r" checked><input type="radio" name="r"><input type="radio" name="r"></div>');
	const {release, waitRequest} = await open(page,
		`${FRM}[event global=true call=true key='dom=f:#grp' label=*ev]\nまえ[s]\n*ev\n[call fn=sub]\n[trace text=実行]\n[return]`, '[return]');
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, 'input').nth(1).click();
	await waitRequest();
	await inFrm(page, 'input').nth(2).click();
	release();

	await expect.poll(()=> cntRun(page)).toBe(2);
});

test('通常の予約とurl予約が重なる要素で決定キーを押し続けても、開くのは1回', async ({page})=> {
	await routeBody(page, '<button id="help" class="btn">?</button>');
	await open(page, `${FRM}[event global=true call=true key='dom=f:.btn' label=*se]\n[event global=true key='dom=f:#help' url=about:blank]\nまえ[s]\n*se\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	let cnt = 0;
	page.on('popup', ()=> {++cnt});
	await inFrm(page, '#help').focus();
	for (let i = 0; i < 5; ++i) await page.keyboard.down('Enter');
	await page.keyboard.up('Enter');
	await page.waitForTimeout(1000);

	expect(cnt).toBe(1);
});

test('本体の要素へのdom=予約を決定キーで押しても、読み進めは起きない', async ({page})=> {
	await open(page, `[event key='dom=#myBtn' label=*ev]\nまえ[s]\n*ev\n[er]いち[p]\n[er]に[s]`);
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const b = document.createElement('button');
		b.id = 'myBtn';
		el.append(b);
	});
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator('#myBtn').focus();
	await page.keyboard.press('Enter');

	await stays(page, 'いち');
});

// 受け付けないクリックで、実行中の処理が読む値だけが差し替わらないように
test('予約の処理の[wait]中のクリックは、sn.event.domdataを変えない', async ({page})=> {
	await routeFrm(page);
	await open(page, `${FRM}[event key='dom=f:button' label=*ev]\nまえ[s]\n*ev\n[wait time=800 canskip=false]\n[er]&sn.event.domdata.id&[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, 'button').nth(0).click();
	await page.waitForTimeout(200);
	await inFrm(page, 'button').nth(1).click();

	await stays(page, 'A');
});

// ラジオ群の入れ物#grpへの予約。labelの文字を押すとclickは2回届く
const GRP = '<div id="grp" style="padding:20px"><label><input type="radio" name="r" checked>A</label><br><label><input type="radio" name="r">B</label><br><label><input type="radio" name="r">C</label></div>';
const EV_GRP = `[event global=true call=true key='dom=f:#grp' label=*ev]\nまえ[s]\n*ev\n[call fn=sub]\n[trace text=実行]\n[return]`;

for (const [title, second, cnt] of <const>[
	['入れ物の中のlabelの文字を押しても、予約は1回だけ実行する', undefined, 1],
	['読み込み中に入れ物の余白を押しても、保留した選択は取り消さない', async (page: Page)=> {
		await inFrm(page, 'input').nth(2).click();
		await inFrm(page, '#grp').click({position: {x: 5, y: 5}});
	}, 2],
]) {
	test(title, async ({page})=> {
		await routeBody(page, GRP);
		const {release, waitRequest} = await open(page, FRM + EV_GRP, '[return]');
		await page.keyboard.press('ArrowDown');
		await stays(page, 'まえ');
		const w = must(await inFrm(page, 'label').nth(1).boundingBox()).width;
		await inFrm(page, 'label').nth(1).click({position: {x: w - 4, y: 8}});	// 文字の上
		await waitRequest();
		await second?.(page);
		release();

		await expect.poll(()=> cntRun(page)).toBe(cnt);
		await page.waitForTimeout(500);
		expect(await cntRun(page)).toBe(cnt);
	});
}

test('入れ物の予約を登録し直した後も、決定キーはそのラジオを1回だけ実行する', async ({page})=> {
	await routeBody(page, GRP);
	const ev = `[event global=true call=true key='dom=f:#grp' label=*ev]\n`;
	await open(page, `${FRM}${ev}${ev}まえ[s]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, 'input').nth(0).focus();
	await page.keyboard.press('Enter');
	await page.waitForTimeout(500);

	expect(await inFrm(page, 'input').nth(0).isChecked()).toBe(true);
	expect(await cntRun(page)).toBe(1);
});

test('本体の未選択ラジオボタンへのdom=予約は、決定キーで選んで実行する', async ({page})=> {
	await open(page, `[event key='dom=#r1' label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]`);
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const b = document.createElement('input');
		b.type = 'radio';
		b.id = 'r1';
		el.append(b);
	});
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator('#r1').focus();
	await page.keyboard.press('Enter');

	await stays(page, 'よやく');
	expect(await page.locator('#r1').isChecked()).toBe(true);
});

// ゲームパッドの決定は合成のEnter
test('スライダーでゲームパッドの決定を押しても、値は変わらない', async ({page})=> {
	await routeBody(page, '<input type="range" id="sld" min="0" max="100" value="50">');
	await open(page, `${FRM}[event global=true call=true key='dom=f:#sld' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#sld').evaluate(el=> el.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', code: 'Enter', bubbles: true, cancelable: true})));
	await page.waitForTimeout(500);

	expect(await inFrm(page, '#sld').inputValue()).toBe('50');
	expect(await cntRun(page)).toBe(0);
});

test('入力欄でゲームパッドの決定を押しても、カーソルは動かない', async ({page})=> {
	await routeBody(page, '<input type="text" id="nm" value="abcd">');
	await open(page, `${FRM}[set_focus add='dom=f:#nm']\nまえ[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	const pos = await inFrm(page, '#nm').evaluate(el=> {
		const t = <HTMLInputElement>el;
		t.setSelectionRange(1, 1);
		t.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', code: 'Enter', bubbles: true, cancelable: true}));
		return t.selectionStart;
	});

	expect(pos).toBe(1);
});

test('入れ物の予約は、label内のリンクを押しても実行する', async ({page})=> {
	await routeBody(page, '<div id="box"><label><input type="checkbox">同意 <a href="javascript:void(0)">規約</a></label></div>');
	await open(page, `${FRM}[event global=true call=true key='dom=f:#box' label=*ev]\nまえ[s]\n*ev\n[trace text=実行]\n[return]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, 'a').click();

	await expect.poll(()=> cntRun(page)).toBe(1);
});

test('ゲームパッドの決定でも、リンクのonclickのreturn falseは効く', async ({page})=> {
	await routeBody(page, '<a id="lnk" href="#" onclick="this.textContent = \'済\'; return false">link</a>');
	await open(page, `${FRM}[set_focus add='dom=f:#lnk']\nまえ[s]`);
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await inFrm(page, '#lnk').evaluate(el=> el.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', code: 'Enter', bubbles: true, cancelable: true})));
	await page.waitForTimeout(1000);

	expect(await inFrm(page, '#lnk').textContent()).toBe('済');
});

test('本体のlabelへのdom=予約は、中の部品で決定キーを押しても実行する', async ({page})=> {
	await open(page, `[event key='dom=#lb' label=*ev]\nまえ[s]\n*ev\n[er]よやく[s]`);
	await page.locator('#skynovel > div').first().evaluate(el=> {
		const l = document.createElement('label');
		l.id = 'lb';
		l.innerHTML = '<input type="checkbox">同意';
		el.append(l);
	});
	await page.keyboard.press('ArrowDown');
	await stays(page, 'まえ');
	await page.locator('#lb input').focus();
	await page.keyboard.press('Enter');

	await stays(page, 'よやく');
	expect(await page.locator('#lb input').isChecked()).toBe(true);
});

// 画像を書いている間の入力は捨てる。数えると、書き終わった後に読み進める
test('[import]で画像を書いている間のホイールは捨てる', async ({page})=> {
	await page.addInitScript(()=> {globalThis.__holdImport = true});
	await open(page, '[import]\nまえ[p]\n[er]つぎ[s]');
	const chooser = page.waitForEvent('filechooser');
	await page.keyboard.press('ArrowDown');
	const fc = await chooser;
	await stays(page, 'まえ');
	await fc.setFiles({name: 'a.swpd', mimeType: 'text/plain', buffer: Buffer.from(JSON.stringify(
		{sys: {'const.sn.cfg.ns': 'bluesnovel_e2e_keyrep'}, mark: {}, kidoku: {}, storage: {}}))});
	await expect.poll(()=> page.evaluate(()=> globalThis.__sn.isImportHeld())).toBe(true);

	await page.locator('#skynovel').hover();
	await page.mouse.wheel(0, 100);
	await page.waitForTimeout(300);	// 回し直し。wheel()は配送を待たないので、書いている間に届かせる
	await page.mouse.wheel(0, 100);
	await page.waitForTimeout(300);
	await page.evaluate(()=> globalThis.__sn.releaseImport());
	await stays(page, 'まえ');

	await page.mouse.wheel(0, 100);	// 書き終われば読み進める
	await stays(page, 'つぎ');
});
