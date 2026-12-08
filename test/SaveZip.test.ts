// bunの型では .rejects の戻り値がPromiseでないが、実際は await が要る
/* eslint-disable @typescript-eslint/await-thenable */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の[export]/[import]の`.spd`（SaveZip.ts と SaveMng のつなぎ）。一時フォルダへ実際に読み書きする

import {readPlayData, zipSave} from '../src/SaveZip';
import {SaveMng, type T_DATA4VARI_TRANSPORT, type T_PLAY_DATA, type T_SaveStore} from '../src/ts/SaveMng';

import {afterEach, beforeEach, expect, it} from 'bun:test';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import AdmZip from 'adm-zip';

let root = '';
beforeEach(()=> {root = mkdtempSync(join(tmpdir(), 'sn_zip_'))});
afterEach(()=> {rmSync(root, {recursive: true, force: true})});

const BIN = Buffer.from('89504e470d0a1a0a', 'hex');
const PNG = `data:image/png;base64,${BIN.toString('base64')}`;
const DATA = {sys: {'const.sn.cfg.ns': 'prj'}, mark: {'1': {json: {a: 'b'}}}, kidoku: {}};

const mkDir = ()=> {
	const dir = join(root, 'storage');
	mkdirSync(join(dir, '1'), {recursive: true});
	writeFileSync(join(dir, 'data.json'), JSON.stringify({...DATA, storage: {}}));
	writeFileSync(join(dir, '1/pic.png'), BIN);
	writeFileSync(join(dir, 'data.json.123.bak'), 'x');
	writeFileSync(join(dir, '.DS_Store'), 'x');
	return dir;
};

it('zipSave_putsOnlyStoreAndUserFiles', async ()=> {
	const out = join(root, 'a.spd');
	await zipSave(mkDir(), 'data.json', out);
	expect(new AdmZip(out).getEntries().map(e=> e.entryName).sort()).toEqual(['1/pic.png', 'data.json']);
});

it('readPlayData_returnsStoreTextAndFiles', async ()=> {
	const out = join(root, 'a.spd');
	await zipSave(mkDir(), 'data.json', out);
	const {tx, files} = await readPlayData(out);
	expect(JSON.parse(tx)).toEqual({...DATA, storage: {}});
	expect(files).toEqual({'1/pic.png': PNG});
});

it('readPlayData_prefersCurrentStore', async ()=> {
	const zip = new AdmZip;
	zip.addFile('data.json', Buffer.from('plain'));
	zip.addFile('data_.json', Buffer.from('enc'));
	const out = join(root, 'd.spd');
	zip.writeZip(out);
	expect((await readPlayData(out, 'data.json')).tx).toBe('plain');
	expect((await readPlayData(out, 'data_.json')).tx).toBe('enc');
});

it('readPlayData_rejectsZipWithoutStore', async ()=> {
	const zip = new AdmZip;
	zip.addFile('pic.png', BIN);
	zip.writeZip(join(root, 'b.spd'));
	await expect(readPlayData(join(root, 'b.spd'))).rejects.toThrow('プレイデータのファイルではありません');
});

it('readPlayData_swpdIsPlainText', async ()=> {
	writeFileSync(join(root, 'c.swpd'), '{"sys":{}}');
	expect(await readPlayData(join(root, 'c.swpd'))).toEqual({tx: '{"sys":{}}'});
});

const mkSys = (crypto: boolean, d: T_PLAY_DATA)=> {
	const aSaved: T_DATA4VARI_TRANSPORT[] = [];
	const sys: T_SaveStore = {
		crypto,
		enc			: tx=> Promise.resolve(`enc:${tx}`),
		dec			: (_ext, tx)=> Promise.resolve(tx.replace(/^enc:/, '')),
		storeLoad	: ()=> Promise.resolve(undefined),
		storeFlush	: (_ns, o)=> {aSaved.push(o); return Promise.resolve()},
		playData	: {export: async ()=> { /* 何もしない */ }, import: ()=> Promise.resolve(d)},
	};
	return {sys, aSaved};
};

// 本家の`.spd`の保存データには storage が無い
it('import_spdTakesStoreAndFiles', async ()=> {
	const {sys} = mkSys(false, {tx: JSON.stringify(DATA), files: {'1/pic.png': PNG}});
	const sm = new SaveMng(sys, 'prj');
	await sm.load();
	const o = await sm.import();
	expect(o.storage).toEqual({'userdata:/1/pic.png': PNG});
	expect(o.mark).toEqual(<never>DATA.mark);
});

it('import_cryptoSpdDecryptsEachField', async ()=> {
	const enc = (v: unknown)=> `enc:${JSON.stringify(v)}`;
	const {sys} = mkSys(true, {tx: JSON.stringify(
		{sys: enc(DATA.sys), mark: enc(DATA.mark), kidoku: enc({}), storage: enc({})}), files: {}});
	const sm = new SaveMng(sys, 'prj');
	await sm.load();
	expect((await sm.import()).mark).toEqual(<never>DATA.mark);
});

it('import_rejectsOtherProject', async ()=> {
	const {sys} = mkSys(false, {tx: JSON.stringify(DATA), files: {}});
	const sm = new SaveMng(sys, 'other');
	await sm.load();
	await expect(sm.import()).rejects.toMatch('別のゲーム');
});

it('export_保存できなければ、書き出さずに失敗する', async ()=> {
	const {sys} = mkSys(false, {tx: ''});
	let isExported = false;
	const sm = new SaveMng({
		...sys,
		storeFlush	: ()=> Promise.reject(new Error('ENOSPC')),
		playData	: {export: ()=> {isExported = true; return Promise.resolve()}, import: ()=> Promise.resolve(undefined)},
	}, 'prj');
	await sm.load();

	await expect(sm.export()).rejects.toContain('ENOSPC');
	expect(isExported).toBe(false);
});
