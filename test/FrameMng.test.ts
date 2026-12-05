/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// [add_frame]のうち、DOMを要らない部分

import {nativeKeyOf, path4Frm} from '../src/ts/FrameMng';

import {expect, it} from 'bun:test';


it('path4Frm', ()=> {
	const d = 'prj/frames/';
	expect(path4Frm('a.png', d)).toBe('prj/frames/a.png');
	expect(path4Frm('./a.png', d)).toBe('prj/frames/a.png');
	expect(path4Frm('lib/b.js', d)).toBe('prj/frames/lib/b.js');
	expect(path4Frm('../image/a.png', d)).toBe('prj/image/a.png');
	expect(path4Frm('../../a.png', d)).toBe('a.png');
	expect(path4Frm('../../../a.png', d)).toBe('../a.png');
	expect(path4Frm('${v}.mp4', d)).toBe('prj/frames/${v}.mp4');
	for (const v of ['https://example.com/', 'data:image/png;base64,AA', '/a.png', '#top', 'mailto:a']) {
		expect(path4Frm(v, d)).toBe(v);
	}
});

it('nativeKeyOf', ()=> {
	const el = (tagName: string, o: object = {})=> ({tagName, closest: ()=> null, ...o}) as unknown as EventTarget;
	expect(nativeKeyOf(el('INPUT', {type: 'text'}), ' ')).toBe('always');
	expect(nativeKeyOf(el('TEXTAREA'), 'Enter')).toBe('always');
	expect(nativeKeyOf(el('INPUT', {type: 'text'}), 'Escape')).toBeUndefined();
	expect(nativeKeyOf(el('INPUT', {type: 'text', readOnly: true}), ' ')).toBeUndefined();
	expect(nativeKeyOf(el('INPUT', {type: 'checkbox'}), ' ')).toBe('unlessRsv');
	expect(nativeKeyOf(el('INPUT', {type: 'checkbox'}), 'Enter')).toBeUndefined();
	expect(nativeKeyOf(el('INPUT', {type: 'range'}), 'ArrowLeft')).toBe('unlessRsv');
	expect(nativeKeyOf(el('BUTTON'), 'Enter')).toBeUndefined();
	expect(nativeKeyOf(el('DIV'), ' ')).toBeUndefined();
});
