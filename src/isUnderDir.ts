/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import path, {type posix, type win32} from 'node:path';

// p が dir 自身または dir の配下か。区切り文字を決め打ちせず path.relative で判定する
//	（`startsWith(dir + '/')` は、Windowsの path.resolve が `\` 区切りを返すため常に偽になり、
//	アプリ版の全リクエストが403になっていた）。pth の既定は実行中のOSの path（Windowsなら win32）。テストで別流儀を試すための差し込み口
export function isUnderDir(dir: string, p: string, pth: typeof posix | typeof win32 = path): boolean {
	const rel = pth.relative(pth.resolve(dir), p);
	return rel !== '..' && ! rel.startsWith('..' + pth.sep) && ! pth.isAbsolute(rel);
}
