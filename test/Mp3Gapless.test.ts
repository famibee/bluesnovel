/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {parseMp3Gapless, trimMp3Gapless} from '../src/sn/Mp3Gapless';

import {readFileSync} from 'node:fs';
import {expect, it} from 'bun:test';
import {must} from './must';


const load = (path: string)=> new Uint8Array(readFileSync(`test/${path}`)).buffer;

// 長さだけを持つ AudioBuffer の代わり。中身はサンプル番号
function mkBuf(length: number, sampleRate: number) {
	const data = Float32Array.from({length}, (_, i)=> i);
	return <AudioBuffer><unknown>{
		length, sampleRate, numberOfChannels: 1,
		getChannelData	: ()=> data,
		copyToChannel	: (src: Float32Array)=> {data.set(src)},
	};
}
const ctx = <BaseAudioContext><unknown>{
	createBuffer: (_: number, len: number, rate: number)=> mkBuf(len, rate),
};


it('parse_lame_header', ()=> {
	expect(parseMp3Gapless(load('mat/snd.mp3'))).toEqual({rate: 22050, raw: 89856, delay: 576, pad: 1080});
});

it('parse_non_mp3_is_null', ()=> {
	for (const nm of ['e2e/app/prj_snd/bgm.wav', 'e2e/app/prj_snd/se.wav']) {
		expect(parseMp3Gapless(load(nm))).toBeNull();
	}
});

it('trim_only_untrimmed_buffer', ()=> {
	const g = must(parseMp3Gapless(load('mat/snd.mp3')));
	const t = trimMp3Gapless(ctx, mkBuf(89856, 22050), g);
	expect(t.length).toBe(88200);
	expect(t.getChannelData(0)[0]).toBe(576);

	const done = mkBuf(88200, 22050);	// ブラウザが切り詰め済み
	expect(trimMp3Gapless(ctx, done, g)).toBe(done);
	expect(trimMp3Gapless(ctx, mkBuf(195604, 48000), g).length).toBe(192000);	// 再サンプリング後
});

it('parse_truncated_header', ()=> {
	const d = new Uint8Array(load('mat/snd.mp3'));
	const tag = d.findIndex((_, i)=> String.fromCharCode(...d.subarray(i, i +4)) === 'Info'
		|| String.fromCharCode(...d.subarray(i, i +4)) === 'Xing');
	// フレーム数の4バイトに届かずに切れたファイル。例外にせず、デコードはブラウザに試させる
	for (const len of [tag +4, tag +8, tag +11]) {
		expect(parseMp3Gapless(d.slice(0, len).buffer)).toBeNull();
	}
});
