/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の[navigate_to]の行き先。os：OSのブラウザなどへ渡す／page：アプリ内の相対指定のページ／
//	deny：開かない（他のスキームは、手元のプログラムを起動できてしまう）
export function urlKind(url: string): 'os' | 'page' | 'deny' {
	// URLの解釈と同じく、前後の空白とタブ・改行は無いものとして見る
	const s = url.replaceAll(/[\t\n\r]/g, '').trim();
	if (s.startsWith('//')) return 'os';

	const scheme = /^([a-z][\d+.a-z-]*):/i.exec(s)?.[1]?.toLowerCase();
	if (scheme === undefined) return 'page';

	return ['http', 'https', 'mailto'].includes(scheme) ?'os' :'deny';
}
