/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 押されたキーの名前（本家 SysBase.modKey() ＋ e.key.toLowerCase()）。
//	修飾キーは alt+ ctrl+ meta+ shift+ の順に前置する（本家と同じ並び順でないと引けない）。
//	本家サンプルの main.sn が [event key=alt+enter] や [event key=Meta+0] を使う。
//	修飾キー自身を押しただけの時に「alt+alt」等にならないよう、e.keyと同じものは前置しない
export function keyName(e: KeyboardEvent): string {
	return	(e.altKey	&& e.key !== 'Alt'		? 'alt+'	: '')
		+	(e.ctrlKey	&& e.key !== 'Control'	? 'ctrl+'	: '')
		+	(e.metaKey	&& e.key !== 'Meta'		? 'meta+'	: '')
		+	(e.shiftKey	&& e.key !== 'Shift'	? 'shift+'	: '')
		+	e.key.toLowerCase();
}
