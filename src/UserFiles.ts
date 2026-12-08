/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の userdata:/ の中身（[snapshot]のサムネイル等）を実ファイルで持つ（主処理側）。
//	本家 SysApp.ts:521 savePic() と同じく userData/storage/ へ平文で置く。
//	Electronに依らないので単体テストできる

import {createHash} from 'node:crypto';
import {cp, readdir, readFile, rename, rm, rmdir, mkdir, stat, writeFile} from 'node:fs/promises';
import {basename, dirname, extname, relative, resolve, sep} from 'node:path';

const hMime: {[ext: string]: string} = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp'};

// 同じフォルダに居る保存データ（本家アプリ版と同じ並び。appMain_cmnのStore）。壊れて退避した物も含む
//	macOS／Windowsは大文字小文字を区別せず、Windowsは末尾の点と空白を落とすので、その書き方も同じ扱い
export const isStoreFile = (fn: string)=> /^data_?\.json(\..*)?$/i.test(fn.replace(/[. ]+$/, ''));
// OSが勝手に作るファイル
export const isOsFile = (fn: string)=> fn === '.DS_Store' || fn.startsWith('._');

// 拡張子が無い・食い違うファイル名でも表示できるよう、先頭の署名を先に見る
export function mimeOf(b: Buffer, fn: string): string {
	if (b.subarray(0, 4).toString('hex') === '89504e47') return 'image/png';
	if (b.subarray(0, 3).toString('hex') === 'ffd8ff') return 'image/jpeg';
	if (b.subarray(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
	return hMime[extname(fn).toLowerCase()] ?? 'application/octet-stream';
}

async function write(p: string, dataUrl: string) {
	await mkdir(dirname(p), {recursive: true});
	await writeFile(p, Buffer.from(dataUrl.slice(dataUrl.indexOf(',') +1), 'base64'));
}

async function move(from: string, to: string) {
	await mkdir(dirname(to), {recursive: true});
	await rename(from, to);
}

export class UserFiles {
	readonly #dir: string;
	constructor(dir: string) {this.#dir = resolve(dir)}

	// 置き場の外を指すファイル名（`../`等）は受け付けない
	#path(fn: string): string {
		const p = resolve(this.#dir, fn);
		if (! p.startsWith(this.#dir + sep)) throw new Error(`userdata:/ の外は指定できません fn:${fn}`);
		if (isStoreFile(relative(this.#dir, p))) throw new Error(`保存データと同じ名前は指定できません fn:${fn}`);
		return p;
	}
	#readdir(recursive: boolean) {
		return readdir(this.#dir, {recursive, withFileTypes: true})
			.catch((e: unknown)=> {
				if ((<{code?: string}>e).code === 'ENOENT') return [];	// まだ何も置いていない
				throw e;
			});
	}

	// 読めなかったファイル。中身を手元に持てていないので、[import]でも消さない
	#unreadable = new Set<string>;
	#cantList = false;
	readBytes = (p: string)=> readFile(p);	// テストが差し替える
	async load(): Promise<{[fn: string]: string}> {
		await this.#recover().catch((e: unknown)=> console.error('userdata:/ の入れ替えの後始末に失敗しました', e));
		this.#unreadable.clear();
		this.#cantList = true;
		const a = await this.#readdir(true);
		this.#cantList = false;
		const h: {[fn: string]: string} = {};
		await Promise.all(a.filter(d=> d.isFile() && ! isOsFile(d.name)).map(async d=> {
			const p = resolve(d.parentPath, d.name);
			const fn = relative(this.#dir, p).split(sep).join('/');
			if (isStoreFile(fn)) return;
			try {
				const b = await this.readBytes(p);
				h[fn] = `data:${mimeOf(b, fn)};base64,${b.toString('base64')}`;
			}
			catch (e) {	// 1枚のせいで全部を失わせない
				this.#unreadable.add(p);
				console.error(`userdata:/ を読めません fn:${fn}`, e);
			}
		}));
		return h;
	}

	async put(fn: string, dataUrl: string): Promise<void> {await write(this.#path(fn), dataUrl)}

	// [import]：本家はzipの展開前にstorageフォルダを消す（本家 appMain unzip）。
	//	こちらは隣の仮フォルダへ全部書けてから入れ替え、前の中身は退けておく。保存データも
	//	書けたら commit()、書けなければ revert()（容量不足・使えない名前・他のアプリが
	//	掴んでいる等で、前の中身を失わない）。確定するまで`.swap-`の印を置く
	#swap: {id: string; aOld: string[]; aNew: string[]} | undefined;
	#sib(kind: 'import' | 'old' | 'swap' | 'done' | 'kept', id: string) {return `${this.#dir}.${kind}-${id}`}
	async replace(all: {[fn: string]: string}): Promise<void> {
		const a = Object.entries(all).map(([fn, v])=> <const>[this.#path(fn), v]);	// 書く前に全部確かめる
		if (this.#cantList) throw new Error('userdata:/ の一覧を読めなかったので、入れ替えません');
		// 読めなかったファイルは残すので、同じ名前（大文字小文字違いを含む）は置けない
		const sUn = new Set([...this.#unreadable].map(p=> p.toLowerCase()));
		const hit = a.find(([p])=> sUn.has(p.toLowerCase()));
		if (hit) throw new Error(`読めなかったファイルと同じ名前があるので、入れ替えません fn:${relative(this.#dir, hit[0])}`);

		const id = String(Date.now());
		const tmp = this.#sib('import', id), old = this.#sib('old', id);
		const swap = this.#swap = {id, aOld: <string[]>[], aNew: <string[]>[]};
		const inDir = (to: string, p: string)=> resolve(to, relative(this.#dir, p));
		try {
			for (const [p, v] of a) await write(inDir(tmp, p), v);
			await writeFile(this.#sib('swap', id), JSON.stringify({
				sig		: await this.#storeSig(),
				aNew	: a.map(([p])=> relative(this.#dir, p)),
			}));

			const aDir: string[] = [];
			for (const d of await this.#readdir(true)) {
				const p = resolve(d.parentPath, d.name);
				if (isStoreFile(relative(this.#dir, p))) continue;
				if (d.isDirectory()) aDir.push(p);
				else if (! this.#unreadable.has(p)) {await move(p, inDir(old, p)); swap.aOld.push(p)}
			}
			// 空になったフォルダを深い方から消す
			for (const p of aDir.sort((a, b)=> b.length - a.length)) await rmdir(p).catch((e: unknown)=> {
				if ((<{code?: string}>e).code !== 'ENOTEMPTY') throw e;
			});

			for (const [p] of a) {
				await move(inDir(tmp, p), p).then(()=> {swap.aNew.push(p)}, (e: unknown)=> {
					// 大文字小文字だけ違う名前は同じファイル（先の1回で移し終えている）
					if ((<{code?: string}>e).code !== 'ENOENT') throw e;
				});
			}
		}
		catch (e) {
			await this.revert(e);
			throw e;
		}
		finally {await this.#tidy(tmp)}
	}
	async commit(): Promise<void> {
		if (! this.#swap) return;

		const {id} = this.#swap;
		await rm(this.#sib('swap', id), {force: true});	// ここが確定。消せなければ投げる
		this.#swap = undefined;
		const done = this.#sib('done', id);
		await rename(this.#sib('old', id), done).then(()=> this.#tidy(done), (e: unknown)=> {
			if ((<{code?: string}>e).code !== 'ENOENT') console.error('退けた画像を片付けられません', e);
		});
	}
	async revert(cause?: unknown): Promise<void> {
		if (! this.#swap) return;

		const {id, aOld, aNew} = this.#swap;
		this.#swap = undefined;
		const old = this.#sib('old', id);
		// 1件の失敗で残りを置き去りにしないよう、全部試す
		let ng = 0;
		const cntNg = ()=> {++ng};
		for (const p of aNew) await rm(p, {force: true}).catch(cntNg);
		for (const p of aOld) await move(resolve(old, relative(this.#dir, p)), p).catch(cntNg);
		if (ng === 0) {
			await this.#tidy(old);
			await this.#tidy(this.#sib('swap', id));
			return;
		}
		// このまま遊ぶと新しい画像が増えるので、次の起動で自動では戻さない
		const kept = this.#sib('kept', id);
		await rename(old, kept);
		await this.#tidy(this.#sib('swap', id));
		// eslint-disable-next-line @typescript-eslint/no-base-to-string -- 何が投げられても文字にして添える
		throw new Error(`${String(ng)}件を元へ戻せませんでした。前の中身は ${kept} にあります ${String(cause ?? '')}`);
	}
	// 作業用の物の片付け。入れ替えの成否はもう決まっているので、失敗しても投げない
	rmAfter = (p: string)=> rm(p, {recursive: true, force: true});	// テストが差し替える
	#tidy(p: string) {return this.rmAfter(p).catch((e: unknown)=> console.error(`作業用の物を消せません ${p}`, e))}
	// 同じフォルダの保存データの指紋。印に書いておき、書き換わったかを後で見る
	async #storeSig() {
		const a = await Promise.all(['data.json', 'data_.json'].map(nm=> readFile(resolve(this.#dir, nm))
			.then(b=> createHash('sha1').update(b).digest('hex'), ()=> '-')));
		return a.join(' ');
	}
	// [import]の入れ替えを確定する前に終了した跡を片付ける。保存データが前のままなら
	//	退けた画像を戻し、書き換わっていれば（確定の直前に終了）取り込んだ画像のままにする
	async #recover() {
		const parent = dirname(this.#dir), base = basename(this.#dir);
		const a = await readdir(parent).catch(()=> <string[]>[]);
		for (const nm of a) {	// 仮フォルダ（.import-）を片付ける前に。どこまで移したかをそこで見る
			if (! nm.startsWith(`${base}.swap-`)) continue;

			const id = nm.slice(`${base}.swap-`.length), old = this.#sib('old', id);
			try {
				const {sig, aNew} = <{sig: string; aNew: string[]}>JSON.parse(await readFile(resolve(parent, nm), 'utf8'));
				if (sig === await this.#storeSig()) await this.#restore(id, aNew);
				else await this.#tidy(old);
			}
			catch (e) {	// 毎回やり直すと、その後に撮った画像を戻してしまう。残して一度で終える
				console.error(`退けた画像を戻せません。前の中身は ${this.#sib('kept', id)} にあります`, e);
				await rename(old, this.#sib('kept', id)).catch((e2: unknown)=> console.error(e2));
			}
			await this.#tidy(this.#sib('swap', id));
		}
		for (const nm of a) {
			if (nm.startsWith(`${base}.import-`) || nm.startsWith(`${base}.done-`)) await this.#tidy(resolve(parent, nm));
		}
	}
	async #restore(id: string, aNew: string[]) {
		const old = this.#sib('old', id), tmp = this.#sib('import', id);
		const has = (p: string)=> stat(p).then(()=> true, (e: unknown)=> {
			if ((<{code?: string}>e).code === 'ENOENT') return false;
			throw e;
		});
		// 移し終えた取り込み分（仮フォルダから無くなっている物）を消す
		for (const fn of aNew) if (! await has(resolve(tmp, fn))) await rm(this.#path(fn), {force: true});
		if (! await has(old)) return;

		for (const d of await readdir(old, {recursive: true, withFileTypes: true})) {
			if (d.isDirectory()) continue;
			const from = resolve(d.parentPath, d.name);
			await move(from, resolve(this.#dir, relative(old, from)));
		}
		await this.#tidy(old);
	}

	// [copybookmark]／[erasebookmark]：しおり番号のフォルダごと（本家 SysApp.ts:223-232）
	async copy(from: string, to: string): Promise<void> {
		const f = this.#path(from), t = this.#path(to);
		await cp(f, t, {recursive: true}).catch((e: unknown)=> {
			if ((<{code?: string}>e).code !== 'ENOENT') throw e;	// 画像を置いていないしおり
		});
	}
	async remove(dir: string): Promise<void> {
		await rm(this.#path(dir), {recursive: true, force: true});
	}
}
