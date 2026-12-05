/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// MP3はエンコーダが前後に無音を足す。Chromiumはデコード時にヘッダ（Xing/InfoのLAME拡張）を
//	読んで切り詰めるが、WebKitは切り詰めないので、ループに切れ目が出て尺もずれる

export type T_MP3_GAPLESS = {
	rate	: number;	// 元のサンプリング周波数
	raw		: number;	// 無音を含むサンプル数
	delay	: number;	// 先頭の無音サンプル数
	pad		: number;	// 末尾の無音サンプル数
};

const A_RATE: {readonly [ver: number]: readonly number[]} = {
	3: [44100, 48000, 32000],	// MPEG1
	2: [22050, 24000, 16000],	// MPEG2
	0: [11025, 12000, 8000],	// MPEG2.5
};

export function parseMp3Gapless(ab: ArrayBuffer): T_MP3_GAPLESS | null {
	const d = new Uint8Array(ab);
	const at = (i: number)=> d[i] ?? 0;
	const str = (i: number, len: number)=> String.fromCharCode(...d.subarray(i, i +len));

	let i = 0;
	if (str(0, 3) === 'ID3') i = 10 +((at(6) <<21) | (at(7) <<14) | (at(8) <<7) | at(9));
	// 先頭フレーム（Layer III）。ID3の後に詰め物がある場合に備え、少し先まで探す
	const end = Math.min(i +4096, d.length -4);
	while (i < end && ! (at(i) === 0xFF && (at(i +1) & 0xE6) === 0xE2)) ++i;
	if (i >= end) return null;

	const ver = (at(i +1) >>3) & 3;
	const rate = A_RATE[ver]?.[(at(i +2) >>2) & 3];
	if (! rate) return null;

	const mono = (at(i +3) >>6) === 3;
	const tag = i +4 +(ver === 3 ?mono ?17 :32 :mono ?9 :17);
	if (str(tag, 4) !== 'Xing' && str(tag, 4) !== 'Info') return null;

	const flags = at(tag +7);
	if (! (flags & 1)) return null;	// フレーム数が要る
	let p = tag +8;
	if (p +4 > d.length) return null;	// 途中で切れたファイル
	const frames = new DataView(ab).getUint32(p);
	p += 4;
	if (flags & 2) p += 4;
	if (flags & 4) p += 100;
	if (flags & 8) p += 4;

	// LAME拡張：エンコーダ名9バイトから21バイト後に、delayとpadが12bitずつ
	if (p +24 > d.length || ! /^(LAME|Lavc|Lavf)/.test(str(p, 4))) return null;
	const delay = (at(p +21) <<4) | (at(p +22) >>4);
	const pad = ((at(p +22) & 0x0F) <<8) | at(p +23);
	if (delay +pad === 0) return null;

	return {rate, raw: frames *(ver === 3 ?1152 :576), delay, pad};
}

// 切り出し開始はヘッダの delay だけで、デコーダ遅延（529サンプル）は足さない。
//	位置の分かる信号で、切り詰め後の WebKit がサンプル単位で Chromium と一致することを確認した
// デコード結果が「無音を含む長さ」のときだけ切り詰める。
//	ブラウザが切り詰め済みなら長さが合わないので、そのまま返す
export function trimMp3Gapless(ctx: BaseAudioContext, ab: AudioBuffer, g: T_MP3_GAPLESS): AudioBuffer {
	const r = ab.sampleRate /g.rate;	// デコード時に再サンプリングされる
	if (Math.abs(ab.length -g.raw *r) > 2) return ab;

	const start = Math.round(g.delay *r);
	const len = Math.min(Math.round((g.raw -g.delay -g.pad) *r), ab.length -start);
	if (len <= 0) return ab;

	const ret = ctx.createBuffer(ab.numberOfChannels, len, ab.sampleRate);
	for (let c=0; c<ab.numberOfChannels; ++c) {
		ret.copyToChannel(ab.getChannelData(c).subarray(start, start +len), c);
	}
	return ret;
}
