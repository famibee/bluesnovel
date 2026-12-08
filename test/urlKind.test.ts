/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {urlKind} from '../src/urlKind';

import {expect, it} from 'bun:test';

for (const [url, kind] of <const>[
	['https://example.com/', 'os'],
	['HTTP://example.com/', 'os'],
	['mailto:a@example.com', 'os'],
	['//example.com/', 'os'],
	['manual/index.htm', 'page'],
	['./a.htm?x=a:b', 'page'],
	['file:///etc/hosts', 'deny'],
	['steam://run/1', 'deny'],
	[' fi\tle:///etc/hosts', 'deny'],
]) it(`urlKind ${JSON.stringify(url)}は${kind}`, ()=> {expect(urlKind(url)).toBe(kind)});
