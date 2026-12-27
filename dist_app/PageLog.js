import { l as e, u as t } from "./CmnLib.js";
// src/ts/Blendmode.ts
var n = {
	normal: "normal",
	add: "plus-lighter",
	"plus-lighter": "plus-lighter",
	multiply: "multiply",
	screen: "screen",
	overlay: "overlay",
	darken: "darken",
	lighten: "lighten",
	"color-dodge": "color-dodge",
	"color-burn": "color-burn",
	"hard-light": "hard-light",
	"soft-light": "soft-light",
	difference: "difference",
	exclusion: "exclusion",
	hue: "hue",
	saturation: "saturation",
	color: "color",
	luminosity: "luminosity"
};
function r(e) {
	let t = n[e];
	if (!t) throw `${e} はサポートされない blendmode です`;
	return t;
}
// src/ts/Filter.ts
function i(t, n, r) {
	let i = t[n];
	return i === void 0 ? r : e(i, `[add_filter] ${n}`);
}
var a = (e) => [
	(e >> 16 & 255) / 255,
	(e >> 8 & 255) / 255,
	(e & 255) / 255
], o = {
	blur: (e) => `blur(${String(i(e, "strength", 8))}px)`,
	brightness: (e) => `brightness(${String(i(e, "b", .5))})`,
	black_and_white: () => "grayscale(1)",
	negative: () => "invert(1)",
	saturate: (e) => `saturate(${String(1 + i(e, "amount", .5))})`,
	sepia: () => "sepia(1)"
}, s = [], c = {
	grayscale: (e) => {
		let t = i(e, "scale", .5);
		return [
			t,
			t,
			t,
			0,
			0,
			t,
			t,
			t,
			0,
			0,
			t,
			t,
			t,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
	},
	contrast: (e) => {
		let t = i(e, "amount", .5) + 1, n = -.5 * (t - 1);
		return [
			t,
			0,
			0,
			0,
			n,
			0,
			t,
			0,
			0,
			n,
			0,
			0,
			t,
			0,
			n,
			0,
			0,
			0,
			1,
			0
		];
	},
	hue: (e) => {
		let t = i(e, "f_rotation", 90) / 180 * Math.PI, n = Math.cos(t), r = Math.sin(t), a = 1 / 3, o = Math.sqrt(a);
		return [
			n + (1 - n) * a,
			a * (1 - n) - o * r,
			a * (1 - n) + o * r,
			0,
			0,
			a * (1 - n) + o * r,
			n + a * (1 - n),
			a * (1 - n) - o * r,
			0,
			0,
			a * (1 - n) - o * r,
			a * (1 - n) + o * r,
			n + a * (1 - n),
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
	},
	to_bgr: () => [
		0,
		0,
		1,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		0
	],
	lsd: () => [
		2,
		-.4,
		.5,
		0,
		0,
		-.5,
		2,
		-.4,
		0,
		0,
		-.4,
		-.5,
		3,
		0,
		0,
		0,
		0,
		0,
		1,
		0
	],
	polaroid: () => [
		1.438,
		-.062,
		-.062,
		0,
		0,
		-.122,
		1.378,
		-.122,
		0,
		0,
		-.016,
		-.016,
		1.483,
		0,
		0,
		0,
		0,
		0,
		1,
		0
	],
	technicolor: () => [
		1.9125277891456083,
		-.8545344976951645,
		-.09155508482755585,
		0,
		.046249425232852304,
		-.3087833385928097,
		1.7658908555458428,
		-.10601743074722245,
		0,
		-.2758903984886823,
		-.231103377548616,
		-.7501899197440212,
		1.847597816108189,
		0,
		.12137623870388682,
		0,
		0,
		0,
		1,
		0
	],
	kodachrome: () => [
		1.1285582396593525,
		-.3967382283601348,
		-.03992559172921793,
		0,
		.24991995145868634,
		-.16404339962244616,
		1.0835251566291304,
		-.05498805115633132,
		0,
		.09698983488904393,
		-.16786010706155763,
		-.5603416277695248,
		1.6014850761964943,
		0,
		.13972481597886063,
		0,
		0,
		0,
		1,
		0
	],
	browni: () => [
		.5997023498159715,
		.34553243048391263,
		-.2708298674538042,
		0,
		.1860075629647401,
		-.037703249837783157,
		.8609577587992641,
		.15059552388459913,
		0,
		-.14497417640467167,
		.24113635128153335,
		-.07441037908422492,
		.44972182064877153,
		0,
		-.029655197167024642,
		0,
		0,
		0,
		1,
		0
	],
	vintage: () => [
		.6279345635605994,
		.3202183420819367,
		-.03965408211312453,
		0,
		.037848179746251466,
		.02578397704808868,
		.6441188644374771,
		.03259127616149294,
		0,
		.029265996770472907,
		.0466055556782719,
		-.0851232987247891,
		.5241648018700465,
		0,
		.020232119953863904,
		0,
		0,
		0,
		1,
		0
	],
	tint: (e) => {
		let [t, n, r] = a(i(e, "f_color", 8947848));
		return [
			t,
			0,
			0,
			0,
			0,
			0,
			n,
			0,
			0,
			0,
			0,
			0,
			r,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
	},
	night: (e) => {
		let t = i(e, "intensity", .5);
		return [
			t * -2,
			-t,
			0,
			0,
			0,
			-t,
			0,
			t,
			0,
			0,
			0,
			t,
			t * 2,
			0,
			0,
			0,
			0,
			0,
			1,
			0
		];
	},
	predator: (e) => {
		let t = i(e, "amount", .5);
		return [
			11.224130630493164 * t,
			-4.794486999511719 * t,
			-2.8746118545532227 * t,
			0,
			.40342438220977783 * t,
			-3.6330697536468506 * t,
			9.193157196044922 * t,
			-2.951810836791992 * t,
			0,
			-1.316135048866272 * t,
			-3.2184197902679443 * t,
			-4.2375030517578125 * t,
			7.476448059082031 * t,
			0,
			.8044459223747253 * t,
			0,
			0,
			0,
			1,
			0
		];
	},
	color_tone: (e) => {
		let t = i(e, "desaturation", .5), n = i(e, "toned", .5), r = i(e, "light_color", 0xffe580), o = i(e, "dark_color", 0xffe580), [s, c, l] = a(r), [u, d, f] = a(o);
		return [
			.3,
			.59,
			.11,
			0,
			0,
			s,
			c,
			l,
			t,
			0,
			u,
			d,
			f,
			n,
			0,
			s - u,
			c - d,
			l - f,
			0,
			0
		];
	},
	color_matrix: (e) => {
		let { matrix: t = "" } = e;
		if (t) {
			let e = t.split(",").map((e) => Number(e));
			if (e.length !== 20) throw `matrix の個数（${String(e.length)}）が 20 ではありません`;
			if (e.some((e) => !Number.isFinite(e))) throw "[add_filter] matrix に数値でない値があります";
			return e;
		}
		return [
			i(e, "rtor", 1),
			i(e, "gtor", 0),
			i(e, "btor", 0),
			i(e, "ator", 0),
			i(e, "pr", 0),
			i(e, "rtog", 0),
			i(e, "gtog", 1),
			i(e, "btog", 0),
			i(e, "atog", 0),
			i(e, "pg", 0),
			i(e, "rtob", 0),
			i(e, "gtob", 0),
			i(e, "btob", 1),
			i(e, "atob", 0),
			i(e, "pb", 0),
			i(e, "rtoa", 0),
			i(e, "gtoa", 0),
			i(e, "btoa", 0),
			i(e, "atoa", 1),
			i(e, "pa", 0)
		];
	}
};
function l(e) {
	let t = 0, n = e.join(",");
	for (let e = 0; e < n.length; ++e) t = Math.imul(t, 31) + n.charCodeAt(e) | 0;
	return `sn_cm_${(t >>> 0).toString(36)}`;
}
var u = (e) => e.join(" ");
function d([e, t]) {
	return `sn_gb_${String(e)}_${String(t)}`;
}
var f = ([e, t]) => `${String(e)} ${String(t)}`;
function p([e, t]) {
	return `sn_nz_${String(e)}_${String(t)}`;
}
function m(e) {
	let { filter: n = "" } = e, a = e.blendmode === void 0 ? void 0 : r(e.blendmode), u = (e.enable_filter ?? "true") !== "false";
	if (n === "blur" && (e.blur_x !== void 0 || e.blur_y !== void 0)) {
		let n = [t(i(e, "blur_x", 2)), t(i(e, "blur_y", 2))];
		return {
			css: `url(#${d(n)})`,
			enabled: u,
			blurXY: n,
			...a === void 0 ? {} : { blendmode: a }
		};
	}
	if (n === "noise") {
		let t = [i(e, "noise", .5), "seed" in e ? Math.trunc(i(e, "seed", 0)) : 0];
		return {
			css: `url(#${p(t)})`,
			enabled: u,
			noise: t,
			...a === void 0 ? {} : { blendmode: a }
		};
	}
	let f = c[n];
	if (f) {
		let t = f(e);
		return {
			css: `url(#${l(t)})`,
			enabled: u,
			mat: t,
			...a === void 0 ? {} : { blendmode: a }
		};
	}
	let m = o[n];
	if (!m) throw s.includes(n) ? `filter【${n}】はbluesnovelでは未対応です（CSSのfilterにもSVGのfeColorMatrixにも相当が無いため）` : "filter が異常です";
	return {
		css: m(e),
		enabled: u,
		...a === void 0 ? {} : { blendmode: a }
	};
}
function h(e) {
	return e.filter((e) => e.enabled && e.mat).map((e) => e.mat);
}
function g(e) {
	return e.filter((e) => e.enabled && e.blurXY).map((e) => e.blurXY);
}
function _(e) {
	return e.filter((e) => e.enabled && e.noise).map((e) => e.noise);
}
// src/components/Lay.ts
var v = [
	"visible",
	"alpha",
	"left",
	"top",
	"align_x",
	"align_y",
	"s_right",
	"s_bottom",
	"width",
	"height",
	"rotation",
	"scale_x",
	"scale_y",
	"flip_x",
	"flip_y",
	"pivot_x",
	"pivot_y",
	"blendmode",
	"aFlt",
	"aFx"
];
function y(e, t) {
	(e.rotation !== void 0 || e.scale_x !== void 0 || e.scale_y !== void 0 || e.pivot_x !== void 0 || e.pivot_y !== void 0) && (t.transform = `rotate(${String(e.rotation ?? 0)}deg) scale(${String(e.scale_x ?? 1)}, ${String(e.scale_y ?? 1)})`, t.transformOrigin = `${String(e.pivot_x ?? 0)}px ${String(e.pivot_y ?? 0)}px`);
}
function b(e) {
	let t = {};
	e.s_right === void 0 ? e.left !== void 0 && (t.left = `${String(e.left - (e.pivot_x ?? 0))}px`) : (t.right = `${String(e.s_right)}px`, t.left = "auto"), e.s_bottom === void 0 ? e.top !== void 0 && (t.top = `${String(e.top - (e.pivot_y ?? 0))}px`) : (t.bottom = `${String(e.s_bottom)}px`, t.top = "auto");
	let n = function(e) {
		if (e.align_x === void 0 && e.align_y === void 0 && !e.flip_x && !e.flip_y) return;
		let t = (e.align_x === "center" ? -50 : e.align_x === "right" ? -100 : 0) + (e.flip_x ?? 0) * 100, n = (e.align_y === "middle" ? -50 : e.align_y === "bottom" ? -100 : 0) + (e.flip_y ?? 0) * 100, r = (e) => e === 0 ? "0" : `${String(e)}%`;
		return `${r(t)} ${r(n)}`;
	}(e);
	n !== void 0 && (t.translate = n), e.alpha !== void 0 && (t.opacity = e.alpha), e.width !== void 0 && (t.width = `${String(e.width)}px`), e.height !== void 0 && (t.height = `${String(e.height)}px`), y(e, t);
	let r = e.blendmode ?? (e.aFlt === void 0 ? void 0 : function(e) {
		let t;
		for (let n of e) n.enabled && n.blendmode !== void 0 && (t = n.blendmode);
		return t;
	}(e.aFlt));
	if (r !== void 0 && (t.mixBlendMode = r), e.aFlt !== void 0) {
		let n = e.aFlt.filter((e) => e.enabled).map((e) => e.css).join(" ");
		n && (t.filter = n);
	}
	return e.visible === !1 && (t.display = "none"), t;
}
function x(e) {
	return e.cls === "grp";
}
function S(e) {
	return e.cls === "txt";
}
var C = !1, w = () => {
	C = !0;
}, T = () => {
	C = !1;
}, E = () => C, 
// src/ts/ChStyle.ts
D = "default", O = {
	wait: 500,
	alpha: 0,
	x: "=0.3",
	y: "=0",
	scale_x: 1,
	scale_y: 1,
	rotate: 0,
	join: !0,
	ease: "ease-out"
}, k = {
	wait: 0,
	alpha: 0,
	x: "=0",
	y: "=0",
	scale_x: 1,
	scale_y: 1,
	rotate: 0,
	join: !1,
	ease: "ease-out"
}, A = /[{\s.,*]/, j = (e, t, n, r) => {
	if (n === void 0) return r;
	let i = Number(n);
	if (!Number.isFinite(i)) throw `[${e}] ${t}【${n}】は数値ではありません`;
	return i;
};
function M(e, t, n) {
	let r = t.name ?? "";
	if (!r) throw `[${e}] nameは必須です`;
	if (A.test(r)) throw `[${e}] name【${r}】に使えない文字が含まれます`;
	return {
		name: r,
		sty: {
			wait: j(e, "wait", t.wait, 500),
			alpha: j(e, "alpha", t.alpha, 0),
			x: t.x ?? "=0",
			y: t.y ?? "=0",
			scale_x: j(e, "scale_x", t.scale_x, 1),
			scale_y: j(e, "scale_y", t.scale_y, 1),
			rotate: j(e, "rotate", t.rotate, 0),
			join: (t.join ?? String(n)) !== "false",
			ease: t.ease ?? "ease-out"
		}
	};
}
function N(e) {
	let t = e.startsWith("="), n = parseFloat(t ? e.slice(1) : e);
	return Number.isFinite(n) ? t ? `${String(n)}em` : `${String(n)}px` : "0px";
}
var P = /^(?:linear|ease|ease-in|ease-out|ease-in-out|cubic-bezier\([^()]+\)|steps\([^()]+\))$/;
function F(e) {
	let t = e.trim();
	return P.test(t) ? t : "ease-out";
}
var I = (e) => ({
	opacity: e.alpha,
	transform: `translate(${N(e.x)}, ${N(e.y)}) scale(${String(e.scale_x)}, ${String(e.scale_y)}) rotate(${String(e.rotate)}deg)`
}), L = {
	opacity: 1,
	transform: "none"
};
function R(e) {
	return {
		keyframes: [I(e), L],
		options: {
			duration: e.wait,
			easing: F(e.ease),
			fill: "backwards"
		}
	};
}
function z(e) {
	return {
		keyframes: [L, I(e)],
		options: {
			duration: e.wait,
			easing: F(e.ease),
			fill: "forwards"
		}
	};
}
// src/ts/PageLog.ts
var B = [
	"oldest",
	"prev",
	"next",
	"newest",
	"exit",
	"load"
], V = "color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;", H = class {
	maxLen;
	constructor(e) {
		this.maxLen = e;
	}
	#e = [];
	#t = -1;
	get len() {
		return this.#e.length;
	}
	get pos() {
		return this.#t;
	}
	get isPaging() {
		return this.#t >= 0 && this.#t < this.#e.length - 1;
	}
	push(e, t, n, r) {
		let i = `${String(t)}:${e}`;
		if (this.#e.some((e) => e.key === i)) return;
		this.#e.push({
			key: i,
			fn: e,
			idx: t,
			mark: n,
			clearOnResume: r
		});
		let a = this.maxLen();
		this.#e.length > a && (this.#e = this.#e.slice(-a)), this.#t = this.#e.length - 1;
	}
	clear() {
		this.#e = [], this.#t = -1;
	}
	move(e) {
		let t = this.#e.length - 1;
		if (!(t < 0)) {
			if (typeof e != "string") {
				let t = this.#e.findIndex((t) => t.key === e.placeKey);
				return this.#t = t < 0 ? 0 : t, this.#e[this.#t];
			}
			switch (e) {
				case "oldest":
					this.#t = 0;
					break;
				case "prev":
					this.#t > 0 && --this.#t;
					break;
				case "next":
					this.#t < t && ++this.#t;
					break;
				case "newest":
				case "exit":
					this.#t = t;
					break;
				case "load": this.#e = this.#e.slice(0, this.#t + 1);
			}
			return this.#e[this.#t];
		}
	}
	json() {
		return JSON.stringify(this.#e.map(({ fn: e, idx: t }, n) => ({
			fn: e,
			idx: t,
			place: n
		})));
	}
};
export { u as C, r as D, _ as E, l as S, p as T, b as _, O as a, f as b, z as c, y as d, T as f, w as g, S as h, D as i, M as l, x as m, V as n, k as o, E as p, H as r, R as s, B as t, v as u, m as v, h as w, g as x, d as y };

//# sourceMappingURL=PageLog.js.map