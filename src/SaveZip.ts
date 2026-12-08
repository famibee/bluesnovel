/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の[export]/[import]。本家と同じく、保存データのフォルダをzipにした`.spd`
//	（本家 appMain_cmn の zip/unzip）。Electronに依らないので単体テストできる（主処理側）。
//	本家との違い：
//	・書き出すのは今の保存データと userdata:/ の中身だけ（控えやOSが作るファイルは入れない）
//	・読み込みはフォルダへ展開せず中身を返す。別ゲームの確認と、失敗時に前の中身を残す入れ替えは
//	  web版と同じ経路（SaveMng.importData → UserFiles.replace）

import {isOsFile, isStoreFile, mimeOf} from './UserFiles';
import type {T_PLAY_DATA} from './ts/SaveMng';

import {readdir, readFile} from 'node:fs/promises';
import {extname, relative, resolve, sep} from 'node:path';
import AdmZip from 'adm-zip';


// dir＝保存データのフォルダ、store＝保存データのファイル名（data.json／data_.json）
export async function zipSave(dir: string, store: string, out: string): Promise<void> {
	const zip = new AdmZip;
	for (const d of await readdir(dir, {recursive: true, withFileTypes: true})) {
		if (! d.isFile() || isOsFile(d.name)) continue;
		const p = resolve(d.parentPath, d.name);
		const fn = relative(dir, p).split(sep).join('/');
		if (fn !== store && isStoreFile(fn)) continue;

		zip.addFile(fn, await readFile(p));
	}
	await zip.writeZipPromise(out);
}

//	store＝今の構成の保存データのファイル名。本家はフォルダごとzipにするので、暗号化の有無を
//	切り替えたことがあると data.json と data_.json の両方が入る。今の構成の方を使う
export async function readPlayData(inp: string, store = 'data.json'): Promise<T_PLAY_DATA> {
	// 以前の分家アプリ版が書き出した`.swpd`（web版と同じJSON）も読めるまま
	if (extname(inp).toLowerCase() === '.swpd') return {tx: await readFile(inp, 'utf8')};

	let tx: string | undefined;
	const files: {[fn: string]: string} = {};
	for (const e of new AdmZip(inp).getEntries()) {	// 壊れていれば例外
		const fn = e.entryName;
		const nm = fn.slice(fn.lastIndexOf('/') +1);
		if (e.isDirectory || isOsFile(nm) || fn.startsWith('__MACOSX/')) continue;

		if (fn === 'data.json' || fn === 'data_.json') {
			if (fn === store || tx === undefined) tx = e.getData().toString('utf8');
		}
		else if (! isStoreFile(fn)) {
			const b = e.getData();
			files[fn] = `data:${mimeOf(b, fn)};base64,${b.toString('base64')}`;
		}
	}
	if (tx === undefined) throw new Error('プレイデータのファイルではありません');

	return {tx, files};
}
