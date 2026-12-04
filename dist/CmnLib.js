// src/sn/CmnLib.ts
function e(e) {
	return parseInt(String(e), 10);
}
function t(e) {
	let t = parseInt(String(e), 10);
	return t < 0 ? -t : t;
}
function n(e = "/", t = " ", n = ":", r = "") {
	let i = /* @__PURE__ */ new Date();
	return String(i.getFullYear()) + e + String(100 + i.getMonth() + 1).slice(1, 3) + e + String(100 + i.getDate()).slice(1, 3) + t + String(100 + i.getHours()).slice(1, 3) + n + String(100 + i.getMinutes()).slice(1, 3) + (r === "" ? "" : r + String(i.getMilliseconds()));
}
function r(e, t, n) {
	let r = e[t];
	if (!(t in e)) {
		if (isNaN(n)) throw `[${e[":タグ名"] ?? ""}]属性 ${t} は必須です`;
		return e[t] = n, n;
	}
	let i = String(r).startsWith("0x") ? parseInt(r) : parseFloat(r);
	if (isNaN(i)) throw `[${e[":タグ名"] ?? ""}]属性 ${t} の値【${String(r)}】が数値ではありません`;
	return e[t] = i, i;
}
function i(e, t) {
	let n = e.trim() === "" ? NaN : e.startsWith("0x") ? parseInt(e.slice(2), 16) : Number(e);
	if (!Number.isFinite(n)) throw `${t}の値が不正です：${e}`;
	return n;
}
var a = {
	black: 0,
	silver: 0xc0c0c0,
	gray: 8421504,
	white: 0xffffff,
	maroon: 8388608,
	red: 0xff0000,
	purple: 8388736,
	fuchsia: 0xff00ff,
	green: 32768,
	lime: 65280,
	olive: 8421376,
	yellow: 0xffff00,
	navy: 128,
	blue: 255,
	teal: 32896,
	aqua: 65535,
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	blanchedalmond: 0xffebcd,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	oldlace: 0xfdf5e6,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	rebeccapurple: 6697881,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	whitesmoke: 0xf5f5f5,
	yellowgreen: 0x9acd32
};
function o(e, t) {
	let n = e.trim();
	if (n === "") throw `${t}の値が不正です：${e}`;
	if (n.startsWith("#")) {
		let e = parseInt(n.slice(1), 16);
		if (Number.isFinite(e)) return e;
	} else {
		let e = n.startsWith("0x") ? parseInt(n.slice(2), 16) : Number(n);
		if (Number.isFinite(e)) return e;
		let t = a[n.toLowerCase()];
		if (t !== void 0) return t;
	}
	throw `${t}の値が不正です：${e}`;
}
function s(e, t) {
	let n = e.trim();
	if (n === "") throw `${t}の値が不正です：${e}`;
	if (n.startsWith("#")) {
		let e = parseInt(n.slice(1), 16);
		if (Number.isFinite(e)) return e;
	} else {
		let e = n.startsWith("0x") ? parseInt(n.slice(2), 16) : Number(n);
		if (Number.isFinite(e)) return e;
		let t = a[n.toLowerCase()];
		if (t !== void 0) return 0xff000000 + t;
	}
	throw `${t}の値が不正です：${e}`;
}
function c(e, t, n) {
	if (!(t in e)) return e[t] = n, n;
	let r = e[t];
	if (r === null) return !1;
	let i = String(r);
	return e[t] = i !== "false" && !!i;
}
function l(e) {
	return typeof e == "number" ? `#${e.toString(16).padStart(6, "0")}` : e;
}
var u = /^[^/.]+$|[^/]+(?=\.)/;
function d(e) {
	return (u.exec(e) ?? [""])[0];
}
var f = class {
	static init() {
		let e = globalThis.navigator.userAgent;
		this.platform = e, this.plat_desc = e, this.isSafari = /safari/i.test(e) && !/chrome|chromium|crios|edg|android|fxios/i.test(e), this.isFirefox = /firefox|fxios/i.test(e), this.isMac = /macintosh|mac os x/i.test(e) && !/iphone|ipad|ipod/i.test(e), this.isMobile = !/windows|macintosh|mac os x/i.test(e) || /iphone|ipad|ipod|android/i.test(e);
	}
	static stageW = 0;
	static stageH = 0;
	static bgColor = "#000000";
	static debugLog = !1;
	static masume = !1;
	static platform;
	static plat_desc;
	static isSafari;
	static isFirefox;
	static isMac;
	static isMobile;
	static hDip = {};
	static isDbg = !1;
	static isPackaged = !1;
	static isDarkMode = !1;
	static cc4ColorName;
};
export { n as a, o as c, t as d, l as i, s as l, c as n, d as o, r, e as s, f as t, i as u };

//# sourceMappingURL=CmnLib.js.map