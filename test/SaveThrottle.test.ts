/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版main側の保存の間引き（SaveThrottle.ts）

import {SaveThrottle} from '../src/SaveThrottle';

import {expect, it} from 'bun:test';

const wait = (msec: number)=> new Promise<void>(re=> setTimeout(re, msec));

it('put_writesFirstAtOnceAndLatestLater', async ()=> {
	const a: number[] = [];
	const th = new SaveThrottle<number>(v=> a.push(v), 20);
	th.put(1);
	th.put(2);
	th.put(3);
	expect(a).toEqual([1]);
	await wait(60);
	expect(a).toEqual([1, 3]);
});

it('flush_writesPendingBeforeClose', ()=> {
	const a: number[] = [];
	const th = new SaveThrottle<number>(v=> a.push(v), 20);
	th.put(1);
	th.put(2);
	th.flush();
	th.flush();
	expect(a).toEqual([1, 2]);
});

// 後回しの古い値が、後から上書きしない
it('putNow_dropsPending', async ()=> {
	const a: number[] = [];
	const th = new SaveThrottle<number>(v=> a.push(v), 20);
	th.put(1);
	th.put(2);
	th.put(3, true);
	await wait(60);
	expect(a).toEqual([1, 3]);
});

it('putNow_throwsToCaller', ()=> {
	const th = new SaveThrottle<number>(()=> {throw new Error('full')});
	expect(()=> th.put(1, true)).toThrow('full');
});
