/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [button]のjump／call=trueの検証（シナリオ：e2e/app/prj_button/main.sn）
//	ユニットテスト（test/ScriptEngine*.test.ts）では追えない、
//	「クリックイベントがStageの読み進めへ伝播しないこと」までブラウザ上で確かめるのが目的。

import {expect, test} from '@playwright/test';
import {SEL_FORE, gotoSn, mesStr, pressKey, snap, waitIdle} from './snPage';
import {must} from '../must';

test.beforeEach(async ({page})=> {await gotoSn(page, 'button')});

test('[button]が文字レイヤ上に並ぶ', async ({page})=> {
	expect(await mesStr(page)).toBe('選んでください。');

	const {aLay} = await snap(page);
	const mes = aLay.find(l=> l.nm === 'mes');
	// 見た目の属性は**書かれた分だけ**styへ入る（[lay]と同じ流儀）が、
	//	**width/heightだけは省略時も既定が入る**（本家 Button.ts:123/:152。CSSの既定＝文字なりの幅が
	//	本家の既定と食い違うため、エンジンの入口で埋めている）
	const DEF = {width: 100, height: 30};
	// fnも省略時に既定が入る属性の1つ：[button]のfnは「省略時は現在のスクリプト」
	//	（本家 hArg.fn ??= scriptFn。ScriptEngine.ts 1995行目付近）なので、このシナリオ自身
	//	（main.sn）のボタンは明示していなくても fn: 'main' を持つ
	expect(mes?.aBtn).toEqual([
		{nm: 'btn_call', text: 'サブルーチンを呼ぶ', label: '*sub', call: true, fn: 'main', sty: DEF},
		{nm: 'btn_jump', text: 'ジャンプする', label: '*goal', call: false, fn: 'main', sty: DEF},
		{nm: 'btn_fcall', text: '別ファイルを呼ぶ', label: '*fcall', call: true, fn: 'sub2', sty: DEF},
		{nm: 'btn_fjump', text: '別ファイルへ飛ぶ', label: '*fjump', call: false, fn: 'sub2', sty: DEF},
		{nm: 'btn_pos', text: '座標指定', label: '*goal', call: false, fn: 'main',
			sty: {left: 250, top: 360, width: 90, height: 30, rotation: 15}},
		{nm: 'btn_off', text: '無効', label: '*goal', call: false, fn: 'main', sty: {...DEF, enabled: false}},
		{nm: 'btn_hint', text: 'ヒント付き', label: '*goal', call: false, fn: 'main', sty: {...DEF,
			hint: 'せつめい', hint_style: 'color: rgb(0, 255, 0);', hint_opt: '{"placement": "bottom"}'}},
		{nm: 'btn_sty', text: '見た目', label: '*goal', call: false, fn: 'main', sty: {...DEF,
			style: 'color: rgb(255, 0, 0);', style_hover: 'color: rgb(0, 128, 0);', style_clicked: 'color: rgb(0, 0, 255);'}},
		// JSON指定はエンジンがCSSへ読み替えるので、ストアに入る時点でCSS
		{nm: 'btn_sty2', text: 'JSON指定', label: '*goal', call: false, fn: 'main', sty: {...DEF, style: 'color: rgb(255, 0, 255);'}},
		// url指定はfn・labelを無視してURLを開く（label省略＝''、fnは省略時の既定'main'が入るが未使用）
		{nm: 'btn_url', text: 'URLを開く', label: '', call: false, fn: 'main', url: 'https://example.com/', sty: DEF},
	]);
	await expect(page.getByText('サブルーチンを呼ぶ')).toBeVisible();
	await expect(page.getByText('ジャンプする')).toBeVisible();
});

test('[button call=true]→[return]で、[l]のイベント待ち状態へ戻る', async ({page})=> {
	// 回帰テスト（2026-07-23修正）：[return]の戻り先を停止点そのものにしたことで、
	//	サブルーチンから戻ったあと「次へ進んでしまう」のではなく[l]待ちが再開する
	await page.getByText('サブルーチンを呼ぶ').click();
	await waitIdle(page);

	expect(await mesStr(page)).toBe('選んでください。＋サブ実行');

	const {wait, isReadBack} = await snap(page);
	expect(wait).toEqual({nm: 'mes', kind: 'l'});	// [l]待ちへ戻っている
	expect(isReadBack).toBe(false);					// ボタンは「読み進め」扱いにしない
	// このプロジェクトにbreakline/breakpage素材は無いので、待ちマーク自体は何も描かない
	//	（本家準拠。TxtLayer.tsx styWaitMark参照）。それでもフォーカス用のプロキシ要素は居る
	await expect(page.locator(`${SEL_FORE} span[data-lay="mes"] [data-wait-focus]`)).toBeVisible();
});

test('[button]クリックで1回しか進まない（Stageの読み進めへ伝播しない）', async ({page})=> {
	// BtnLayerのstopPropagation()が効かないと、Stageのdiv onClick（＝next()）も
	//	同時に発火して二重に進んでしまう。文字列の完全一致で検出する。
	await page.getByText('サブルーチンを呼ぶ').click();
	await waitIdle(page);
	expect(await mesStr(page)).toBe('選んでください。＋サブ実行');

	// [l]待ちへ戻っているので、押すたびに1回分ずつ積み上がる
	await page.getByText('サブルーチンを呼ぶ').click();
	await waitIdle(page);
	expect(await mesStr(page)).toBe('選んでください。＋サブ実行＋サブ実行');
});

test('[button]（call指定なし）はジャンプし、戻ってこない', async ({page})=> {
	await page.getByText('ジャンプする').click();
	await waitIdle(page);

	expect(await mesStr(page)).toBe('選んでください。＋ジャンプ先');

	const {wait} = await snap(page);
	expect(wait).toBeNull();	// ジャンプ先の[s]で停止（マーカーなし）
});

test('[button url=…]はジャンプせず別タブでURLを開く（[link url=]と同じ）', async ({page})=> {
	// 本家 Main.ts:179 resumeByJumpOrCall：url指定時はfn・labelを無視してURLを開く。
	//	location.hrefだとゲームごと終わるので別タブ（[link url=]のe2eと同じ確認）
	const [popup] = await Promise.all([
		page.waitForEvent('popup'),
		page.getByText('URLを開く').click(),
	]);
	expect(popup.url()).toBe('https://example.com/');
	await popup.close();
	expect(await mesStr(page)).toBe('選んでください。');	// シナリオは[l]で止まったまま
});

test('ボタンを押さずキーで進めた場合は、ボタンと無関係に次の停止点へ進む', async ({page})=> {
	for (let i = 0; i < 5; ++i) await pressKey(page, 'Space');	// [l]5つを越えて[s]まで

	expect(await mesStr(page)).toBe('選んでください。＋そのまま進んだ。');
	expect((await snap(page)).wait).toBeNull();
});

// ============ [button fn=…]（別ファイルのラベルへ飛ぶボタン） ============

test('[button fn=… call=true]で別ファイルのサブルーチンを呼び、[l]のイベント待ちへ戻る', async ({page})=> {
	await page.getByText('別ファイルを呼ぶ').click();

	// sub2.snの*fcallを実行してから、mainの[l]へ戻る（読み進めてしまわない）
	await expect.poll(async ()=> mesStr(page)).toBe('選んでください。＋別ファイルのサブ');

	const {wait, isReadBack} = await snap(page);
	expect(wait).toEqual({nm: 'mes', kind: 'l'});
	expect(isReadBack).toBe(false);
});

test('[button fn=…]で別ファイルのラベルへジャンプする', async ({page})=> {
	await page.getByText('別ファイルへ飛ぶ').click();

	await expect.poll(async ()=> mesStr(page)).toBe('選んでください。＋別ファイルへジャンプ');

	const {wait} = await snap(page);
	expect(wait).toBeNull();	// 飛び先は[s]
});

test('[button left=/top=]は絶対配置になり、width/height/rotationもCSSへ落ちる', async ({page})=> {
	// 本家 theme/title.sn のタイトルボタンと同じ書き方。
	//	**left/topを書いた時だけ**絶対配置（本家は常に絶対配置で省略時0,0だが、
	//	座標指定なしで複数並べる試作シナリオが全部重なってしまうため）。
	//	**getByRoleで取る**：文字はtxtRef側（1階層下、fit倍率のtransform専用）へ包んであるため、
	//	getByTextだと文字を直接持つtxtRef側（position/width等を持たない）を拾ってしまう
	//	（2026-08-24、fit二重スケール修正でDOMを2階層化した際に発覚。BtnLayer.tsx参照）
	const btn = page.getByRole('button', {name: '座標指定'});
	const box = await btn.evaluate(e=> {
		const s = getComputedStyle(e);
		return {pos: s.position, left: s.left, top: s.top, w: s.width, h: s.height, fs: s.fontSize};
	});
	expect(box).toEqual({pos: 'absolute', left: '250px', top: '360px',
		w: '90px', h: '30px', fs: '30px'});

	// rotation=15度。本体（getByRole）にはfitは合成されない（fitはtxtRef側だけの倍率）ので、
	//	理屈上はrotate(15deg)そのままのはずだが、他の変形と同じ考え方で角度だけ復元して確かめる
	//	（atan2(m1,m0)＝θ。scale_x/scale_y未指定なので常に1、相殺は不要だが以前の書き方を踏襲）
	const m = /matrix\(([^)]+)\)/.exec(await btn.evaluate(e=> getComputedStyle(e).transform))?.[1]?.split(', ').map(Number);
	const deg = Math.atan2(must(must(m)[1]), must(must(m)[0])) * 180 / Math.PI;
	expect(deg).toBeCloseTo(15, 1);
});

test('座標指定していないボタンは流し込み配置のまま', async ({page})=> {
	expect(await page.getByRole('button', {name: 'ジャンプする'}).evaluate(e=> getComputedStyle(e).position))
		.toBe('relative');
});

test('[button enabled=false]は灰色でクリックを受けない', async ({page})=> {
	const st = await page.getByText('無効').evaluate(e=> {
		const s = getComputedStyle(e);
		return {color: s.color, pe: s.pointerEvents};
	});
	expect(st).toEqual({color: 'rgb(128, 128, 128)', pe: 'none'});

	// pointer-events: none なので、その位置のクリックはステージへ抜けて「読み進め」になる
	await page.getByText('無効').click({force: true});
	await waitIdle(page);
	for (let i = 0; i < 4; ++i) await pressKey(page, 'Space');	// 残りの[l]を越えて[s]まで
	expect(await mesStr(page)).toBe('選んでください。＋そのまま進んだ。');
});

test('[button hint=…]はマウスを乗せると吹き出しを出す', async ({page})=> {
	// 吹き出しは画面に1つを使い回す（Hint.ts）。位置決めは test/Hint.test.ts が持つので、
	//	ここで見るのは「乗せたら出て、外したら消える」ことと hint_style／hint_opt の反映
	const hint = page.locator('body > div.sn_hint');
	await expect(hint).toHaveCount(0);	// まだ作られてもいない

	await page.getByText('ヒント付き').hover();
	await expect(hint).toBeVisible();
	expect(await hint.textContent()).toBe('せつめい');
	expect(await hint.evaluate(el=> getComputedStyle(el).color)).toBe('rgb(0, 255, 0)');

	// hint_optのplacement=bottomなので、ボタンより下に出る
	const rb = must(await page.getByText('ヒント付き').boundingBox());
	const rh = must(await hint.boundingBox());
	expect(rh.y).toBeGreaterThan(rb.y + rb.height);

	// 外したら消える（本家もpointerout/pointerdownで消す）
	await page.mouse.move(0, 0);
	await expect(hint).toBeHidden();
});

test('hint未指定のボタンでは吹き出しを出さない', async ({page})=> {
	await page.getByText('ジャンプする').hover();
	await expect(page.locator('body > div.sn_hint')).toBeHidden();
});

test('[button style=/style_hover=]はCSSとして当たる（ホバー・フォーカスも）', async ({page})=> {
	// getByRole：style/style_hoverはcolor等の見た目CSSなのでtxtRef（内側）で見ても値自体は
	//	継承で同じに見えるが、outlineStyleは本体（tabIndex持ち）側でしか意味を持たないためgetByRoleで統一する
	const btn = page.getByRole('button', {name: '見た目'});
	// 色は transition: color 0.3s で変わるので、落ち着くまで待って比べる
	const color = ()=> btn.evaluate(el=> getComputedStyle(el).color);
	const seeColor = async (c: string)=> {
		await expect.poll(async ()=> color(), {timeout: 5_000}).toBe(c);
	};

	await seeColor('rgb(255, 0, 0)');		// style
	await btn.hover();
	await seeColor('rgb(0, 128, 0)');		// style_hover
	await page.mouse.move(0, 0);
	await seeColor('rgb(255, 0, 0)');

	// フォーカスでもホバーと同じ見た目（本家 EventMng.ts:435 の hv／nr 相当）。
	//	ただし効くのは**キー操作由来**のフォーカスだけ（FocusMng.tsのmodality判定。data-focus-ring。
	//	クリックでのフォーカス残留がホバー色を固定してしまう不具合の対策。8d03d7c参照）なので、
	//	素の`.focus()`（プログラム的フォーカス）だけでは付かない。実際のkeydownを一度挟んで
	//	modalityをキー操作扱いにしてから focus() する
	await page.keyboard.down('Shift');
	await page.keyboard.up('Shift');
	await btn.focus();
	await seeColor('rgb(0, 128, 0)');
	expect(await btn.evaluate(el=> getComputedStyle(el).outlineStyle)).toBe('none');
});

test('pixiのTextStyle JSON指定もCSSへ読み替える', async ({page})=> {
	// ギャラリーのサンプルが`{"fill": "…"}`で書くための互換（主要キーのみ）
	expect(await page.getByText('JSON指定').evaluate(el=> getComputedStyle(el).color))
		.toBe('rgb(255, 0, 255)');
});

test('sn.button.fontFamilyで全ボタンの文字フォントを差し替えられる', async ({page})=> {
	// 本家 LayerMng.ts:209 の val.defValTrg('tmp:sn.button.fontFamily', …)。
	//	変数はエンジンが持つので、ScriptMngが停止点ごとにストアへ写す
	const font = ()=> page.getByText('ジャンプする').evaluate(el=> getComputedStyle(el).fontFamily);
	expect(await font()).toContain('Hiragino Sans');	// 既定（本家 CmnInterface.ts:349 と同じスタック）

	for (let i = 0; i < 5; ++i) await pressKey(page, 'Space');
	expect(await mesStr(page)).toBe('選んでください。＋そのまま進んだ。');
	expect(await font()).toBe('monospace');
});

// ============ レイヤ単位の指定がボタンにも効くか ============

test('[lay visible=false]はボタンも隠し、alphaも効く', async ({page})=> {
	// 本家はボタンが文字レイヤのコンテナ（Layer.ctn）の子なので、コンテナへ掛けた分が
	//	そのままボタンにも乗る。分家もボタン箱をレイヤベース（TxtLayer.tsx styBase）の実子に
	//	することで同じ構造にした（2026-09-16。以前は本文spanの兄弟で橋渡しが必要だった）。
	//	テンプレの[sys_menu visible=false]でシステムボタンが消えなかったのがこれ
	const btn = page.getByRole('button', {name: 'ジャンプする'});
	await expect(btn).toBeVisible();

	await pressKey(page, 'Space');	// [lay visible=false]
	await expect(btn).toBeHidden();

	await pressKey(page, 'Space');	// [lay visible=true alpha=0.5]
	await expect(btn).toBeVisible();
	// opacityはレイヤベース（ボタン箱のさらに親）が持つ
	expect(await btn.evaluate(el=> getComputedStyle(globalThis.must(el.closest('[data-lay]'))).opacity)).toBe('0.5');
});

test('[lay layer=... left=/top=]は、座標指定あり/なし両方のボタンに追従する', async ({page})=> {
	// 本家はボタンが文字レイヤのコンテナ（Layer.ctn）の子なので、レイヤの位置（x/y）が
	//	動けば座標指定の有無を問わず自動で追従する。分家もボタン箱をレイヤベースの実子にした
	//	ことで同じ構造になり、座標指定あり・なし（流し込み）とも追加の橋渡し無しで追従する
	//	（2026-09-16。以前は本文spanの兄弟で個別の継ぎ足しが必要だった）。
	//	sn_kowloonのタイトル画面で、[txt_lay_fullscreen top=40]によるレイヤ移動がボタンに
	//	反映されず本家より上に詰まって見える不具合の回帰確認（2026-09-15）
	for (let i = 0; i < 2; ++i) await pressKey(page, 'Space');	// visible=false→true=alpha0.5

	// 窓寸法(prj.json 800x600)とステージ実寸の比からcvsScaleを逆算し、boundingBoxの
	//	実測px（拡縮後）を論理px（シナリオで書いた値）へ戻す（resize.e2e.tsと同じ手法）
	const scale = must(await page.locator('#skynovel').boundingBox()).width / 800;

	const posBtn = page.getByRole('button', {name: '座標指定'});
	const flowBtn = page.getByRole('button', {name: 'ジャンプする'});
	const posBefore = await posBtn.boundingBox();
	const flowBefore = await flowBtn.boundingBox();

	await pressKey(page, 'Space');	// [lay layer=mes left=300 top=200]

	// 座標指定あり：[button left=250 top=360]にレイヤのleft=300/top=200がそのまま加算される
	const posAfter = await posBtn.boundingBox();
	expect((must(posAfter).x - must(posBefore).x) / scale).toBeCloseTo(300, 0);
	expect((must(posAfter).y - must(posBefore).y) / scale).toBeCloseTo(200, 0);

	// 座標指定なし（流し込み配置）：top:70%の基準点自体がleft/top分だけ動く
	const flowAfter = await flowBtn.boundingBox();
	expect((must(flowAfter).x - must(flowBefore).x) / scale).toBeCloseTo(300, 0);
	expect((must(flowAfter).y - must(flowBefore).y) / scale).toBeCloseTo(200, 0);

	await pressKey(page, 'Space');
});

test('[lay layer=... rotation=/scale_*=]はボタンにも構造的に伝わる（3層化の本題そのもの）', async ({page})=> {
	// TxtLayer.tsxの3層化（レイヤベース／文字表示／ボタン群）により、ボタン箱がレイヤベースの
	//	実子になったため、本家同様レイヤの回転・拡縮もボタンへ構造的に伝わるようになった
	//	（以前はstyBtnCmn/styBtnPosCmnが意図的にtransform/transformOriginを持ち込んでいなかった）
	for (let i = 0; i < 3; ++i) await pressKey(page, 'Space');	// visible=false→true=alpha0.5→left/top

	const posBtn = page.getByRole('button', {name: '座標指定'});
	const flowBtn = page.getByRole('button', {name: 'ジャンプする'});
	// boundingBox（軸並行外接矩形）の幅・高さは回転角度そのものに依存して非線形に変わるため
	//	比較に使えない（座標指定ボタン自身が持つrotation=15度と、レイヤのrotation=20度が
	//	合成されて35度になり、外接矩形の縦横比自体が変わる）。祖先を辿ってtransformを
	//	実際に合成し、その行列の線形部分（等方拡大+回転ならa,b成分のノルムが拡大率そのもの）
	//	から「実際に効いている拡大率」を求めれば、回転角度に関わらず正確に検証できる
	const effectiveScale = (loc: import('@playwright/test').Locator)=> loc.evaluate(el=> {
		let m = new DOMMatrix();
		for (let e: Element | null = el; e; e = e.parentElement) {
			const t = getComputedStyle(e).transform;
			if (t !== 'none') m = new DOMMatrix(t).multiply(m);
		}
		return Math.sqrt(m.a * m.a + m.b * m.b);
	});
	const posBefore = await effectiveScale(posBtn);
	const flowBefore = await effectiveScale(flowBtn);

	await pressKey(page, 'Space');	// [lay layer=mes rotation=20 scale_x=1.5 scale_y=1.5]

	const posAfter = await effectiveScale(posBtn);
	const flowAfter = await effectiveScale(flowBtn);
	expect(posAfter / posBefore).toBeCloseTo(1.5, 5);
	expect(flowAfter / flowBefore).toBeCloseTo(1.5, 5);
});

// 飛び先が無いボタンはエラーを表示するだけ。[s]の停止は保つ
for (const attr of ['label=*nai', 'fn=sub2 label=*nai call=true', 'fn=nai']) {
	test(`飛び先が無い[button ${attr}]を押しても、[s]を越えない`, async ({page})=> {
		await page.route('**/prj_button/main.sn*', route=> route.fulfill({body:
			`[add_lay layer=mes class=txt]\n[current layer=mes]\n[button page=fore nm=ng text="ない" ${attr}]\nとまり[s]\n[er]こえた[s]`}));
		await gotoSn(page, 'button');
		await page.locator(`${SEL_FORE} :text("ない")`).first().click();
		await page.waitForTimeout(300);
		await page.keyboard.press('ArrowDown');	// Spaceは、フォーカスの残るボタンが受ける
		await page.waitForTimeout(500);

		expect(await mesStr(page)).toBe('とまり');
	});
}
