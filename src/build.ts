/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2022-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

const [, , ...aCmd] = process.argv;
const watch = aCmd.includes('--watch') ?{} :null;

import {build, type BuildEnvironmentOptions} from 'vite';
import {builtinModules} from 'node:module';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readdirSync, readFileSync} from 'node:fs';

// リポジトリルート（末尾に /）。`import.meta.dir` は Bun 拡張なので標準の ESM で書く
const ROOT = fileURLToPath(new URL('../', import.meta.url));

const oBuild: BuildEnvironmentOptions = {
	target		: 'esnext',

	sourcemap	: true,
	emptyOutDir	: false,
//	minify		: 'terser',
	reportCompressedSize	: false,
	watch,
};
const output = { // entry chunk assets それぞれの書き出し名の指定
	entryFileNames: '[name].js',
	chunkFileNames: '[name].js',
	assetFileNames: '[name].[ext]',
};

const aP = [];

// === ブラウザ用 ===
aP.push(build({
	build: {
		...oBuild,
		lib: {
			entry	: './src/web',
			fileName: _=> 'web.js',
			formats	: ['es'],
		},
		rolldownOptions: {output},
	},
}));

// === アプリ用 ===
aP.push(build({
	build: {
		...oBuild,
		lib: {
			entry	: './src/app',
			fileName: _=> 'app.js',
			formats	: ['es'],
		},
		outDir	: 'dist_app',
		rolldownOptions: {
			external: builtinModules.flatMap(p=> [p, `node:${p}`]),
			output,
		},
	},
}));

// electronの主処理（appMain）とpreloadは**node側で動く**ので、依存はバンドルせず
//	実行時にnode_modulesから読ませる（electron-viteの externalizeDepsPlugin と同じ考え）。
//	・取り込むと、browser条件で解決された版が混じる。実際 electron-store が使う`atomically`は
//	  ブラウザ版が`window.addEventListener('beforeunload', …)`を**モジュール読み込み時に**呼ぶので、
//	  主処理で読むと `ReferenceError: window is not defined` で落ちた
//	・利用側（テンプレ）のバンドラも同じものを二重に取り込まずに済む
const A_APP_EXTERNAL = [
	'electron', /^electron\/.+/,
	// package.json の dependencies のうち、node側で使うもの
	'electron-store', 'fs-extra', 'adm-zip',
	...builtinModules.flatMap(p=> [p, `node:${p}`]),
];

aP.push(build({
	// **node向けに解決する**（本家も electron-vite のプリセットが同じ指定を持つ）。
	//	externalに挙げ切れなかった依存があってもブラウザ版を掴まないための保険
	resolve	: {mainFields: ['module', 'jsnext:main', 'jsnext'], conditions: ['node']},
	build: {
		...oBuild,
		lib: {
			entry	: './src/appMain',
			fileName: _=> 'appMain.js',
			formats	: ['es'],
		},
		outDir	: 'dist_app',
		rolldownOptions: {
			external: A_APP_EXTERNAL,
			output,
		},
	},
}));

aP.push(build({
	resolve	: {mainFields: ['module', 'jsnext:main', 'jsnext'], conditions: ['node']},
	build: {
		...oBuild,
		lib: {
			entry	: './src/preload',
			fileName: _=> 'preload.js',
			formats	: ['es'],
		},
		outDir	: 'dist_app',
		rolldownOptions: {
			external: A_APP_EXTERNAL,
			output,
		},
	},
}));

void Promise.allSettled(aP).then(aRes=> {
	// allSettled はビルドの失敗も握り潰すので、終了コードに反映する
	for (const r of aRes) if (r.status === 'rejected') {
		console.error(r.reason);
		process.exitCode = 1;
	}
	if (watch) return;	// watch 中は毎回の全ファイル型解析が重いので出さない（従来通り）

	// === 型定義（.d.ts）===
	// 本家 skynovel_esm は同じ位置で `vite-plugin-dts` を使う（そちらは動いている）が、
	//	ここは **tsc に直接出させる**。プラグインは vite の build 単位で走るので:
	//	- 4本すべてに付くため、**dist_app/ にも同じ木が出る**。共有モジュール（src/ts/…,
	//	  src/sn/…）の型が2組でき、`bluesnovel` と `bluesnovel/app` の両方を import した
	//	  利用者から見て**別の型**になってしまう
	//	- 出力範囲が tsconfig の include なりなので、**test/**.d.ts と build.d.ts まで
	//	  公開物に混じる**（実測 79 ファイル。tsc 側は src だけの40ファイル）
	//	- ビルド1本につき8秒以上かかる
	//	なので出力先は dist/ 一箇所にし、dist_app/*.js の型は package.json の exports の
	//	types 条件で dist/ 側を指す。ここは status を見て終了コードに反映する
	//	（この Promise.allSettled は例外を握り潰すので、プラグイン方式だと失敗が無言になる）
	//	node_modules/.bin の実行ファイル名は OS や導入方法で違う（Windows の bun は tsc.cmd を
	//	作らない）ので、本体のスクリプトを直接起動する。起動の失敗は status が null になる。
	//	`typescript` は typescript-eslint 用に TS 6 の API を指すので、TS 7 は別名の方を使う
	const {status, error} = spawnSync(
		process.execPath,
		[`${ROOT}node_modules/@typescript/native/bin/tsc`, '-p', `${ROOT}tsconfig.dts.json`],
		{stdio: 'inherit'},
	);
	if (error) console.error(error);
	if (status !== 0) process.exitCode = status ?? 1;

	// === 未参照チャンク検査 ===
	// `emptyOutDir: false`（dist_app/ が3本のbuildで出力先共有のため一括trueにできない）なので、
	//	依存を剥がす等でチャンクが要らなくなっても、過去の出力はビルドし直しても自動では消えない
	//	（実例：2026-08-19 GSAP→motion移行後もdist/gsap.jsが残存。公開パッケージに死蔵93KBが
	//	混入していた）。公開前に気付けるよう、どの.jsからも読み込まれていない.jsを一覧で警告する
	//	（エラーにはしない＝動的importや誤検出の可能性があるため、最終判断は人が行う）
	for (const [dir, aEntry] of <const>[
		[`${ROOT}dist`, ['web.js']],
		[`${ROOT}dist_app`, ['app.js', 'appMain.js', 'preload.js']],
	]) {
		const aFile = readdirSync(dir).filter(f=> f.endsWith('.js'));
		const aTxt = aFile.map(f=> readFileSync(`${dir}/${f}`, 'utf8'));
		const aDead = aFile.filter((f, i)=> ! (<readonly string[]>aEntry).includes(f)
			&& ! aTxt.some((txt, j)=> j !== i && txt.includes(`/${f}"`)));
		if (aDead.length) console.warn(`[build] ${dir} に未参照の疑いがあるチャンク（要確認）: ${aDead.join(', ')}`);
	}
});
