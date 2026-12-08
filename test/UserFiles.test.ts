// bunの型では .rejects の戻り値がPromiseでないが、実際は await が要る
/* eslint-disable @typescript-eslint/await-thenable */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の userdata:/ の置き場（UserFiles.ts）。一時フォルダへ実際に読み書きする

import {UserFiles} from '../src/UserFiles';

import {afterEach, beforeEach, expect, it} from 'bun:test';
import {existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

let root = '';
beforeEach(()=> {root = mkdtempSync(join(tmpdir(), 'sn_uf_'))});
afterEach(()=> {rmSync(root, {recursive: true, force: true})});

const PNG = `data:image/png;base64,${Buffer.from('89504e470d0a1a0a', 'hex').toString('base64')}`;
const swap = async (uf: UserFiles, all: {[fn: string]: string})=> {await uf.replace(all); await uf.commit()};
const JPG = `data:image/jpeg;base64,${Buffer.from('ffd8ffe000104a46', 'hex').toString('base64')}`;
// locked.png だけ読めないようにする（chmodはWindowsで読み取りを禁止できない）
const lock = (uf: UserFiles)=> {
	uf.readBytes = async p=> {
		if (p.endsWith('locked.png')) throw new Error('EBUSY');
		return readFile(p);
	};
};

it('load_emptyWhenNoDir', async ()=> {
	expect(await new UserFiles(join(root, 'storage')).load()).toEqual({});
});

it('put_writesImageFileAndLoadReadsBack', async ()=> {
	const uf = new UserFiles(join(root, 'storage'));
	await uf.put('1000/pic.jpg', JPG);
	await uf.put('noext', PNG);
	expect(readFileSync(join(root, 'storage/1000/pic.jpg')).toString('hex')).toBe('ffd8ffe000104a46');
	expect(await uf.load()).toEqual({'1000/pic.jpg': JPG, noext: PNG});
});

it('replace_removesOldFiles', async ()=> {
	const uf = new UserFiles(join(root, 'storage'));
	await uf.put('old.png', PNG);
	await swap(uf, {'new.jpg': JPG});
	expect(await uf.load()).toEqual({'new.jpg': JPG});
});

it('put_rejectsOutsideOfDir', async ()=> {
	const uf = new UserFiles(join(root, 'storage'));
	await uf.put('keep.png', PNG);
	await expect(uf.put('../out.png', PNG)).rejects.toThrow();
	await expect(uf.replace({'../out.png': PNG})).rejects.toThrow();
	expect(existsSync(join(root, 'out.png'))).toBe(false);
	expect(Object.keys(await uf.load())).toEqual(['keep.png']);	// 断った入れ替えでは消さない
});

it('storeFiles_areNotUserFiles', async ()=> {
	// 本家アプリ版と同じく保存データ（data.json／data_.json）が同じフォルダに居る。
	//	画像として読まず、[import]の入れ替えでも消さず、同じ名前では書かせない
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('old.png', PNG);
	for (const fn of ['data.json', 'data_.json', 'data.json.1.bak']) writeFileSync(join(dir, fn), '{}');
	expect(Object.keys(await uf.load())).toEqual(['old.png']);

	await swap(uf, {'new.jpg': JPG});
	expect(readdirSync(dir).sort()).toEqual(['data.json', 'data.json.1.bak', 'data_.json', 'new.jpg']);
	await expect(uf.put('data.json', PNG)).rejects.toThrow();
	await expect(uf.replace({'data_.json': PNG})).rejects.toThrow();
});

it('copy_and_remove_folder', async ()=> {
	// [copybookmark]／[erasebookmark]（本家 SysApp.ts:223-232）
	const uf = new UserFiles(join(root, 'storage'));
	await uf.put('1/pic.jpg', JPG);
	await uf.put('2/other.png', PNG);
	await uf.copy('1', '2');
	await uf.copy('9', '3');	// 元が無ければ何もしない
	expect(Object.keys(await uf.load()).sort()).toEqual(['1/pic.jpg', '2/other.png', '2/pic.jpg']);

	await uf.remove('2');
	await uf.remove('9');
	expect(Object.keys(await uf.load())).toEqual(['1/pic.jpg']);
	await expect(uf.remove('..')).rejects.toThrow();
	await expect(uf.remove('.')).rejects.toThrow();
});

it('storeFiles_大文字小文字や末尾の点・空白の違いでも書かせない', async ()=> {
	// macOS／Windowsは大文字小文字を区別せず、Windowsは末尾の点と空白を落とす＝data.jsonを上書きする
	const uf = new UserFiles(join(root, 'storage'));
	for (const fn of ['Data.json', 'DATA_.JSON', 'data.json.', 'data.json ']) await expect(uf.put(fn, PNG)).rejects.toThrow();
});

it('load_ドットで始まる名前も読み返せる（OSが勝手に作る物は読まない）', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('.thumb.png', PNG);
	writeFileSync(join(dir, '.DS_Store'), 'x');
	writeFileSync(join(dir, '._thumb.png'), 'x');
	expect(Object.keys(await uf.load())).toEqual(['.thumb.png']);
});

it('load_1枚読めなくても残りは読む。読めなかった物は[import]で消さない', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/locked.png', PNG);
	await uf.put('1/ok.png', PNG);
	lock(uf);
	const org = console.error;
	console.error = ()=> { /* 想定した知らせ */ };
	try {expect(Object.keys(await uf.load())).toEqual(['1/ok.png'])}
	finally {console.error = org}

	await swap(uf, {'2/new.png': PNG});
	expect(existsSync(join(dir, '1/locked.png'))).toBe(true);
	expect(existsSync(join(dir, '1/ok.png'))).toBe(false);
});

it('replace_途中で書けなければ、前の中身を残して失敗にする', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/old.png', PNG);
	await expect(uf.replace({'2/a': PNG, '2/a/b.png': PNG})).rejects.toThrow();
	expect(Object.keys(await uf.load())).toEqual(['1/old.png']);
	expect(readdirSync(root)).toEqual(['storage']);
});

it('replace_入れ替えの途中で失敗しても、前の中身へ戻す', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/locked.png', PNG);
	await uf.put('1/old.png', PNG);
	lock(uf);	// 読めない物は残るので、その下には置けない
	const org = console.error;
	console.error = ()=> { /* 想定した知らせ */ };
	try {await uf.load()}
	finally {console.error = org}

	await expect(uf.replace({'0/new.png': PNG, '1/locked.png/x.png': PNG})).rejects.toThrow();
	expect(existsSync(join(dir, '1/old.png'))).toBe(true);
	expect(existsSync(join(dir, '0/new.png'))).toBe(false);
	expect(readdirSync(root)).toEqual(['storage']);	// 作業用のフォルダを残さない
});

it('replace_読めなかったファイルと同じ名前を含むなら、何も変えずに失敗にする', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/locked.png', PNG);
	await uf.put('1/old.png', PNG);
	lock(uf);
	const org = console.error;
	console.error = ()=> { /* 想定した知らせ */ };
	try {await uf.load()}
	finally {console.error = org}

	await expect(uf.replace({'1/Locked.png': PNG})).rejects.toThrow('同じ名前');
	expect(existsSync(join(dir, '1/old.png'))).toBe(true);
});

it('replace_入れ替えた後の片付けに失敗しても、成功とする', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/old.png', PNG);
	const org = console.error;
	console.error = ()=> { /* 想定した知らせ */ };
	uf.rmAfter = ()=> Promise.reject(new Error('EBUSY'));
	try {await swap(uf, {'2/new.png': PNG})}
	finally {console.error = org}
	expect(Object.keys(await uf.load())).toEqual(['2/new.png']);
});

it('load_入れ替えの途中で終了していたら、退けてあった前の中身へ戻す', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/new.png', PNG);	// 移し終えた分
	await new UserFiles(`${dir}.old-123`).put('1/old.png', PNG);
	await new UserFiles(`${dir}.old-123`).put('1/new.png', JPG);
	await new UserFiles(`${dir}.import-123`).put('2/rest.png', PNG);
	await new UserFiles(`${dir}.done-100`).put('9/gone.png', PNG);	// 済んだ入れ替えの片付け残り
	writeFileSync(`${dir}.swap-123`, JSON.stringify({sig: '- -', aNew: ['1/new.png', '2/rest.png']}));	// 確定していない印

	const h = await uf.load();
	expect(Object.keys(h).sort()).toEqual(['1/new.png', '1/old.png']);
	expect(h['1/new.png']).toStartWith('data:image/jpeg');
	expect(readdirSync(root)).toEqual(['storage']);
});

it('revert_保存データを書けなかった時は、前の画像へ戻す', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/old.png', PNG);
	await uf.replace({'2/new.png': PNG});
	await uf.revert();
	expect(Object.keys(await uf.load())).toEqual(['1/old.png']);
	expect(readdirSync(root)).toEqual(['storage']);
});

it('load_確定していない印の無い退避先は、戻さない', async ()=> {
	// 確定した後の片付け残りや、戻しきれず利用者へ場所を知らせた物
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/new.png', PNG);
	await new UserFiles(`${dir}.old-123`).put('1/new.png', JPG);
	expect((await uf.load())['1/new.png']).toStartWith('data:image/png');
});

it('load_保存データが書かれた後で終了していたら、画像は戻さない', async ()=> {
	// 印を消す前に落ちた場合。保存データは取り込んだ内容になっている
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/old.png', PNG);
	writeFileSync(join(dir, 'data.json'), '{"sys":"old"}');
	await uf.replace({'2/new.png': PNG});
	writeFileSync(join(dir, 'data.json'), '{"sys":"new"}');

	expect(Object.keys(await new UserFiles(dir).load())).toEqual(['2/new.png']);
	expect(readdirSync(root)).toEqual(['storage']);
});

it('load_保存データを書く前に終了していたら、画像を戻し、取り込んだ分は消す', async ()=> {
	const dir = join(root, 'storage');
	const uf = new UserFiles(dir);
	await uf.put('1/old.png', PNG);
	writeFileSync(join(dir, 'data.json'), '{"sys":"old"}');
	await uf.replace({'2/new.png': PNG});

	expect(Object.keys(await new UserFiles(dir).load())).toEqual(['1/old.png']);
	expect(readdirSync(root)).toEqual(['storage']);
});
