// bunの型では .rejects・.resolves の戻り値がPromiseでないが、実際は await が要る
/* eslint-disable @typescript-eslint/await-thenable */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 画像・動画アセット暗号化のうち、ブラウザが要らない部分。
//	decryptPicUrl（ts/Crypto.tsの共通モジュール関数。ScriptMng/Sprite/FrameMngが共有）は
//	fetch/decABを引数で受けるので、SysBase丸ごとや`<img>`無しでテストできる。
//	実際の画像・動画を暗号化構成で読み切る確認はE2E側（test/e2e/crypto.e2e.ts）

import {decryptPicUrl, getDecryptedBlob} from '../src/ts/Crypto';

import {expect, it} from 'bun:test';
import {must} from './must';


// 呼ばれたらtrue、中身は元のArrayBufferにマーカーバイトを1つ足すだけ（本家プラグインの代わり）
function fakeDecAB(calledFlag: {called: boolean}) {
	return (ab: ArrayBuffer): Promise<ArrayBuffer> => {
		calledFlag.called = true;
		const src = new Uint8Array(ab);
		const dst = new Uint8Array(src.length + 1);
		dst.set(src);
		dst[src.length] = 0xFF;
		return Promise.resolve(dst.buffer);
	};
}

it('emptyUrlPassesThrough', async ()=> {
	const fetchCalled = {called: false};
	const fetch = <typeof globalThis.fetch>((_u: string)=> {fetchCalled.called = true; return Promise.resolve(new Response())});
	expect(await decryptPicUrl('', true, fetch, fakeDecAB({called: false}))).toBe('');
	expect(fetchCalled.called).toBe(false);
});

it('dataAndBlobAndJsonUrlsPassThroughWithoutFetch', async ()=> {
	const fetchCalled = {called: false};
	const fetch = <typeof globalThis.fetch>((_u: string)=> {fetchCalled.called = true; return Promise.resolve(new Response())});
	const decAB = fakeDecAB({called: false});

	expect(await decryptPicUrl('data:image/png;base64,AAAA', true, fetch, decAB)).toBe('data:image/png;base64,AAAA');
	expect(await decryptPicUrl('blob:http://localhost/xxx', true, fetch, decAB)).toBe('blob:http://localhost/xxx');
	expect(await decryptPicUrl('/prj/sheet/walk.json', true, fetch, decAB)).toBe('/prj/sheet/walk.json');
	expect(fetchCalled.called).toBe(false);
});

it('unknownExtPassesThroughWithoutFetch', async ()=> {
	const fetchCalled = {called: false};
	const fetch = <typeof globalThis.fetch>((_u: string)=> {fetchCalled.called = true; return Promise.resolve(new Response())});
	expect(await decryptPicUrl('/prj/data.bin', true, fetch, fakeDecAB({called: false}))).toBe('/prj/data.bin');
	expect(fetchCalled.called).toBe(false);
});

it('imageAndMovieExtGoThroughFetchAndDecABToBlobUrl', async ()=> {
	for (const url of [
		'/prj/img/chara.png', '/prj/img/chara.JPG', '/prj/img/chara.webp',
		'/prj/movie/op.mp4', '/prj/movie/op.webm',
	]) {
		const src = new Uint8Array([1, 2, 3]).buffer;
		const fetch = <typeof globalThis.fetch>((u: string)=> {
			expect(u).toBe(url);
			return Promise.resolve(new Response(src));
		});
		const called = {called: false};
		const decAB = fakeDecAB(called);

		const blobUrl = await decryptPicUrl(url, true, fetch, decAB);
		expect(called.called).toBe(true);	// decABを通っている（複合前後でバイト長+1）ことの間接確認
		expect(blobUrl.startsWith('blob:')).toBe(true);
		expect(blobUrl).not.toBe(url);
	}
});

// crypto:falseは画像・動画拡張子でも即座に素通しする（fetch/decABを一切呼ばない）。
//	Sprite.ts/FrameMng.tsがsys.cryptoを直接読めずここへ委ねているため、この分岐が要（本文参照）
it('cryptoFalse_passesThroughEvenForImageExt', async ()=> {
	const fetchCalled = {called: false};
	const fetch = <typeof globalThis.fetch>((_u: string)=> {fetchCalled.called = true; return Promise.resolve(new Response())});
	const called = {called: false};
	const decAB = fakeDecAB(called);

	const url = '/prj/img/chara.png';
	expect(await decryptPicUrl(url, false, fetch, decAB)).toBe(url);
	expect(fetchCalled.called).toBe(false);
	expect(called.called).toBe(false);
});


it('decryptedBlobIsKeptForSnapshot', async ()=> {
	// [snapshot]・[trans glsl=]の撮影は、blob:をfetchせずに元のBlobを読む（アプリ版のCSPが拒否する）
	const fetch = <typeof globalThis.fetch>((_u: string)=> Promise.resolve(new Response(new Uint8Array([1, 2]))));
	const url = await decryptPicUrl('/prj/img/chara.jpg', true, fetch, fakeDecAB({called: false}));
	const blob = getDecryptedBlob(url);
	expect(blob?.type).toBe('image/jpeg');
	expect(new Uint8Array(await must(blob).arrayBuffer())).toEqual(new Uint8Array([1, 2, 0xFF]));
	expect(getDecryptedBlob('blob:http://localhost/xxx')).toBeUndefined();
});

it('httpErrorRejectsSoThatItCanBeRetried', async ()=> {
	// 失敗した応答の本文をBlobにすると、URLごとに覚える側が壊れた画像を使い続ける
	const fetch = <typeof globalThis.fetch>((_u: string)=> Promise.resolve(new Response('Not Found', {status: 404})));
	const called = {called: false};
	await expect(decryptPicUrl('/prj/img/none.png', true, fetch, fakeDecAB(called))).rejects.toThrow('404');
	expect(called.called).toBe(false);
});
