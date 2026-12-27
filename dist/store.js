import { n as e, r as t } from "./rolldown-runtime.js";
import { a as n, h as r, i, m as a, n as o, o as s, u as c } from "./PageLog.js";
import { t as l } from "./react.js";
// src/ts/Hyphenation.ts
var u = "、。，．）］｝〉」』】〕”〟ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ！？!?‼⁉・ーゝゞヽヾ々", d = {
	sol: u,
	eol: "［（｛〈「『【〔“〝",
	dns: "─‥…",
	bura: u
}, f = /* @__PURE__ */ new Map();
function p(e) {
	let t = f.get(e);
	return t || (t = RegExp(`[${e.replaceAll(/[\\\]^-]/g, "\\$&")}]`), f.set(e, t)), t;
}
var m = class {
	#e;
	#t;
	#n;
	#r;
	constructor(e) {
		this.#e = p(e?.sol ?? d.sol), this.#t = p(e?.eol ?? d.eol), this.#n = p(e?.dns ?? d.dns), this.#r = p(e?.bura ?? d.bura);
	}
	i2pi(e, t) {
		let n = t - 1;
		return e[n]?.rt ? n - 1 : n;
	}
	hyphAlg(e, t, n, r, i) {
		let a = r;
		if (!this.#t.test(n)) {
			if (this.#e.test(i)) for (; (a = this.i2pi(e, a)) >= 0 && this.#e.test(e[a].ch););
			else if (!(n === i && this.#n.test(n))) return {
				cont: !0,
				ins: a + 1
			};
		}
		for (a = t; (a = this.i2pi(e, a)) >= 0 && this.#t.test(e[a].ch););
		return {
			cont: !1,
			ins: a + 1
		};
	}
	hyphAlgBura(e, t, n, r) {
		let i = this.i2pi(e, t), { ch: a } = e[i];
		if (this.#r.test(a) || this.#e.test(a)) {
			let r = t;
			(this.#r.test(n) || this.#e.test(n)) && ++r;
			let i = this.i2pi(e, r), { ch: a } = e[i], { ch: o } = e[r];
			if (a === o && this.#n.test(o)) return {
				cont: !1,
				ins: i
			};
			if (!this.#t.test(a)) return {
				cont: !1,
				ins: r
			};
			r = i;
			do
				if (!this.#t.test(e[r].ch)) break;
			while ((r = this.i2pi(e, r)) >= 0);
			return {
				cont: !1,
				ins: r + 1
			};
		}
		let o = this.i2pi(e, i);
		if (r >= 3) {
			let { ch: t } = e[o];
			if (this.#n.test(a) && t === a) return {
				cont: !1,
				ins: o
			};
			if (this.#t.test(t)) {
				let t = o;
				for (; (t = this.i2pi(e, t)) >= 0 && this.#t.test(e[t].ch););
				return {
					cont: !1,
					ins: t + 1
				};
			}
		}
		return {
			cont: !1,
			ins: i
		};
	}
	scan(e, t, n, r) {
		let i = -1e400;
		for (let a = r; a < e.length; ++a) {
			if (e[a].rt) continue;
			let r = t[a];
			if (i <= r || e[a].afterBr) {
				i = r;
				continue;
			}
			let o = this.i2pi(e, a), s = e[o].ch, c = a, { cont: l, ins: u } = n ? this.hyphAlgBura(e, o, s, a) : this.hyphAlg(e, o, s, a, e[a].ch);
			if (l) {
				i = r, a = u - 1;
				continue;
			}
			let d = u + 2;
			return d < c && (d = c), {
				ins: u,
				resumeAt: d
			};
		}
		return null;
	}
}, 
// node_modules/zustand/esm/vanilla.mjs
h = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, 
// node_modules/zustand/esm/react.mjs
g = /* @__PURE__ */ t(l(), 1), _ = (e) => e;
function v(e, t = _) {
	let n = g.useSyncExternalStore(e.subscribe, g.useCallback(() => t(e.getState()), [e, t]), () => t(e.getInitialState()));
	return g.useDebugValue(n), n;
}
var y = (e) => {
	let t = e ? h(e) : h, n = (e) => v(t, e);
	return Object.assign(n, t), n;
}, 
// src/store/store.tsx
b = /* @__PURE__ */ e({
	DEF_BTN_FONT: () => C,
	resetStore: () => N,
	useStore: () => j
}), x = (e = 1, t, n) => e < 0 ? t ? (e * e + 1) / 2 : n ? 1 : e * e : 0, S = [
	"alpha",
	"blendmode",
	"pivot_x",
	"pivot_y",
	"rotation",
	"scale_x",
	"scale_y",
	"flip_x",
	"flip_y"
], C = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif";
function w(e, t) {
	let n = t === "fore" ? e.foreIdx : 1 - e.foreIdx;
	return {
		idx: n,
		aLay: [...e.aPage[n]]
	};
}
function T(e, t, n) {
	let r = [e.aPage[0], e.aPage[1]];
	return r[t] = n, { aPage: r };
}
function E(e, t, n) {
	if (t === "both") return { aPage: e.aPage.map((e) => {
		let t = [...e];
		return n(t), t;
	}) };
	let { idx: r, aLay: i } = w(e, t);
	return n(i), T(e, r, i);
}
function D(e, t, n) {
	if (!t) e.forEach(n);
	else for (let r of t) {
		let t = e.find((e) => e.nm === r);
		if (!t) throw `存在しないレイヤ ${r} です`;
		n(t);
	}
}
function O(e, t, n) {
	let r = !1, i = e.aPage.map((e) => e.map((e) => {
		if (e.nm !== t) return e;
		let i = n(e);
		return r ||= i !== e, i;
	}));
	return r ? { aPage: i } : {};
}
function k(e, t) {
	let n = e.foreIdx, r = 1 - n, i = e.aPage[n], a = e.aPage[r], o = (e) => t !== null && !t.includes(e), s = (e, t) => e.map((e) => o(e.nm) ? t.find((t) => t.nm === e.nm) ?? e : e), c = [[], []];
	return c[r] = s(a, i), c[n] = s(i, a), c[n] = c[n].map((e) => o(e.nm) ? e : structuredClone(c[r].find((t) => t.nm === e.nm) ?? e)), {
		aPage: c,
		foreIdx: r,
		trans: null
	};
}
function A(e, t, n) {
	let r = e.find((e) => e.nm === t);
	if (!r) throw `存在しないレイヤ ${t} です`;
	if (r.cls !== n) throw `${t} は${n === "grp" ? "画像" : "文字"}レイヤではありません`;
	return r;
}
var j = y((e, t) => ({
	txt: "",
	addTxt: (t) => e((e) => ({ txt: e.txt + t })),
	clearTxt: () => e(() => ({ txt: "" })),
	aPage: [[], []],
	foreIdx: 0,
	hChIn: { [i]: n },
	hChOut: { [i]: s },
	defChStyle: ({ kind: t, nm: n, sty: r }) => e((e) => t === "in" ? { hChIn: {
		...e.hChIn,
		[n]: r
	} } : { hChOut: {
		...e.hChOut,
		[n]: r
	} }),
	chWait: 10,
	setChWait: (t) => e(() => ({ chWait: t })),
	autowc: {
		enabled: !1,
		h: {}
	},
	setAutowc: (t) => e(() => ({ autowc: t })),
	replace: (t) => e(() => ({
		...JSON.parse(t),
		trans: null,
		quake: null
	})),
	addLayer: (t) => e((e) => {
		if (e.aPage[0].some((e) => e.nm === t.nm)) throw `レイヤ名 ${t.nm} は既に使用されています（既存の${e.aPage[0].find((e) => e.nm === t.nm).cls}レイヤと重複）`;
		return { aPage: [[...e.aPage[0], structuredClone(t)], [...e.aPage[1], structuredClone(t)]] };
	}),
	addBtn: ({ layerNm: t, page: n, nm: r, text: i, label: a, call: o, fn: s, arg: c, url: l, sty: u }) => (e((e) => {
		let { idx: d, aLay: f } = w(e, n), p = A(f, t, "txt");
		if (r === void 0) r = `${a || s || "btn"}#${String(p.aBtn.length)}`;
		else if (p.aBtn.some((e) => e.nm === r)) throw `ボタン名 ${r} はレイヤ ${t} 内で既に使用されています`;
		return p.aBtn = [...p.aBtn, {
			nm: r,
			text: i,
			label: a,
			...o === void 0 ? {} : { call: o },
			...s === void 0 ? {} : { fn: s },
			...c === void 0 ? {} : { arg: c },
			...l === void 0 ? {} : { url: l },
			...u === void 0 ? {} : { sty: u }
		}], T(e, d, f);
	}), r),
	chgPic: ({ nm: t, page: n, fn: r, src: i, isSheet: a, isMovie: o, aFace: s }) => e((e) => {
		let { idx: c, aLay: l } = w(e, n), u = A(l, t, "grp");
		return u.fn = r, u.src = i, u.isSheet = a, u.isMovie = o, s !== void 0 && (u.aFace = s), T(e, c, l);
	}),
	chgBAlpha: ({ nm: t, page: n, b_alpha: r, isFixed: i }) => e((e) => {
		let { idx: a, aLay: o } = w(e, n), s = A(o, t, "txt");
		return r !== void 0 && (s.b_alpha = r), i !== void 0 && (s.b_alpha_isfixed = i), T(e, a, o);
	}),
	chgBPic: ({ nm: t, page: n, fn: r, src: i }) => e((e) => {
		let { idx: a, aLay: o } = w(e, n), s = A(o, t, "txt");
		return s.b_pic = r, s.b_src = i, T(e, a, o);
	}),
	chgBackClear: ({ nm: t, page: n }) => e((e) => {
		let { idx: r, aLay: i } = w(e, n), a = A(i, t, "txt");
		return delete a.b_color, a.b_alpha = 0, a.b_alpha_isfixed = !1, delete a.b_pic, delete a.b_src, T(e, r, i);
	}),
	chgLay: ({ nm: t, page: n, sty: i, reposition: a, byTsy: o, stay: s }) => e((e) => {
		let { idx: c, aLay: l } = w(e, n), u = l.find((e) => e.nm === t);
		if (!u) throw `存在しないレイヤ ${t} です`;
		if (!r(u) && (i.b_color !== void 0 || i.style !== void 0 || i.ffs !== void 0 || i.noffs !== void 0 || i.bura !== void 0 || i.r_align !== void 0 || i.kinsoku_sol !== void 0 || i.kinsoku_eol !== void 0 || i.kinsoku_dns !== void 0 || i.kinsoku_bura !== void 0 || i.break_fixed !== void 0 || i.break_fixed_left !== void 0 || i.break_fixed_top !== void 0 || i.pl !== void 0 || i.pr !== void 0 || i.pt !== void 0 || i.pb !== void 0)) throw `${t} は文字レイヤではありません（b_color/style/ffs/noffs/bura/r_align/kinsoku_*/break_fixed*/pl/pr/pt/pbは文字レイヤ専用）`;
		r(u) && (i.kinsoku_eol !== void 0 || i.kinsoku_dns !== void 0 || i.kinsoku_bura !== void 0) && function(e, t, n) {
			for (let t of n) if (e.includes(t)) throw `禁則の競合があります。文字 ${t} がぶら下げ と 行末禁則 の両方に含まれます`;
			for (let e of n) if (t.includes(e)) throw `禁則の競合があります。文字 ${e} がぶら下げ と 分割禁止 の両方に含まれます`;
		}(i.kinsoku_eol ?? u.kinsoku_eol ?? d.eol, i.kinsoku_dns ?? u.kinsoku_dns ?? d.dns, i.kinsoku_bura ?? u.kinsoku_bura ?? d.bura), (a === "x" || a === "xy") && delete u.align_x, (a === "y" || a === "xy") && delete u.align_y;
		let f = r(u) && i.style !== void 0 ? {
			...i,
			style: i.style ? function(e, t) {
				let n = (e) => {
					let t = /* @__PURE__ */ new Map();
					for (let n of e.split(";")) {
						let e = n.indexOf(":");
						if (e < 0) continue;
						let r = n.slice(0, e).trim(), i = n.slice(e + 1).trim();
						r && i && t.set(r, i);
					}
					return t;
				}, r = n(e ?? "");
				for (let [e, i] of n(t)) r.set(e, i);
				return [...r].map(([e, t]) => `${e}: ${t};`).join(" ");
			}(u.style, i.style) : ""
		} : i;
		if (Object.assign(u, f), o) (a === "x" || a === "xy") && i.flip_x === void 0 && delete u.flip_x, (a === "y" || a === "xy") && i.flip_y === void 0 && delete u.flip_y;
		else if (u.cls === "grp" && !s) {
			if (i.scale_x !== void 0 || i.left !== void 0 || i.s_right !== void 0) {
				let e = x(u.scale_x, u.align_x === "center", u.align_x === "right" || u.s_right !== void 0);
				e ? u.flip_x = e : delete u.flip_x;
			}
			if (i.scale_y !== void 0 || i.top !== void 0 || i.s_bottom !== void 0) {
				let e = x(u.scale_y, u.align_y === "middle", u.align_y === "bottom" || u.s_bottom !== void 0);
				e ? u.flip_y = e : delete u.flip_y;
			}
		}
		return T(e, c, l);
	}),
	getLaySty: (e, n) => {
		let r = t(), i = r.aPage[n === "fore" ? r.foreIdx : 1 - r.foreIdx].find((t) => t.nm === e);
		if (!i) throw `存在しないレイヤ ${e} です`;
		let a = {};
		for (let e of c) i[e] !== void 0 && Object.assign(a, { [e]: i[e] });
		return a;
	},
	getForeIdx: () => t().foreIdx,
	getPages: () => {
		let e = t();
		return {
			fore: e.aPage[e.foreIdx],
			back: e.aPage[1 - e.foreIdx]
		};
	},
	getPagesJson: () => {
		let e = t(), { aPage: n, foreIdx: r } = e.trans ? {
			...e,
			...k(e, e.trans.aLayNm)
		} : e;
		return JSON.stringify({
			aPage: n,
			foreIdx: r
		});
	},
	enableEvent: ({ nm: t, enabled: n }) => e((e) => E(e, "both", (e) => {
		A(e, t, "txt").enabled = n;
	})),
	clearTxtLay: ({ nm: t, page: n, clearFilter: r }) => e((e) => E(e, n, (e) => {
		let n = A(e, t, "txt");
		n.aBtn.length > 0 && (n.aBtn = []);
		for (let e of S) delete n[e];
		r && delete n.aFlt;
	})),
	clearLay: ({ aLayNm: t, page: n }) => e((e) => {
		let i = (e) => {
			for (let t of c) t !== "visible" && t !== "left" && t !== "top" && t !== "align_x" && t !== "align_y" && t !== "s_right" && t !== "s_bottom" && delete e[t];
			a(e) ? (e.fn = "", e.src = "", e.aFace = []) : r(e) && (e.str = "", e.aCh = [], e.clrGen = (e.clrGen ?? 0) + 1, e.aBtn = [], delete e.b_color, delete e.style, delete e.ffs, delete e.noffs, delete e.r_align, delete e.b_pic, delete e.b_src, delete e.b_alpha_isfixed, e.b_alpha = 1, delete e.pl, delete e.pr, delete e.pt, delete e.pb);
		};
		return E(e, n, (e) => D(e, t, i));
	}),
	moveLay: ({ nm: t, mode: n, index: r, dive: i }) => e((e) => {
		let a = e.aPage[0], o = a.findIndex((e) => e.nm === t);
		if (o < 0) throw `存在しないレイヤ ${t} です`;
		let s;
		switch (n) {
			case "float":
				s = a.length - 1;
				break;
			case "index":
				s = Math.min(Math.max(0, r ?? 0), a.length - 1);
				break;
			case "dive": {
				if (t === i) throw `[lay] 属性 layerとdiveが同じ【${i}】です`;
				let e = a.findIndex((e) => e.nm === i);
				if (e < 0) throw `[lay] 属性 dive【${String(i)}】が不正です。レイヤーがありません`;
				s = e > o ? e - 1 : e;
			}
		}
		return s === o ? {} : { aPage: e.aPage.map((e) => {
			let t = [...e];
			return t.splice(s, 0, ...t.splice(o, 1)), t;
		}) };
	}),
	chgFilter: ({ aLayNm: t, page: n, mode: r, flt: i, index: a, enabled: o }) => e((e) => {
		let s = (e) => {
			switch (r) {
				case "add":
					e.aFlt = [...e.aFlt ?? [], i];
					break;
				case "replace":
					e.aFlt = [i];
					break;
				case "clear":
					delete e.aFlt;
					break;
				case "enable": {
					let t = [...e.aFlt ?? []], n = a ?? 0;
					if (t.length === 0) throw `${e.nm} にフィルターがありません`;
					if (t.length <= n) throw `${e.nm} のフィルターの個数（${String(t.length)}）を越えています`;
					t[n] = {
						...t[n],
						enabled: o ?? !0
					}, e.aFlt = t;
				}
			}
		};
		return E(e, n, (e) => D(e, t, s));
	}),
	chgFx: ({ aLayNm: t, page: n, mode: r, fx: i, names: o, index: s, enabled: c }) => e((e) => {
		let l = (e) => {
			if (!a(e)) {
				if (r === "add") throw `[add_fx] ${e.nm} はgrpレイヤ（立ち絵）ではありません`;
				return;
			}
			if (r === "clear") {
				if (!o) {
					delete e.aFx;
					return;
				}
				let t = (e.aFx ?? []).filter((e) => !e.name || !o.includes(e.name));
				t.length > 0 ? e.aFx = t : delete e.aFx;
				return;
			}
			if (r === "done") {
				let t = e.aFx;
				if (!t) return;
				e.aFx = t.map((e) => !(e.time > 0) || e.done ? e : (o ? o.includes(e.name) : !e.name || /^#fx\d+$/.test(e.name)) ? {
					...e,
					done: !0
				} : e);
				return;
			}
			if (r === "enable") {
				let t = e.aFx ?? [];
				if (t.length === 0) return;
				let n = c ?? !0;
				if (s !== void 0) {
					if (s < 0 || s >= t.length) throw `${e.nm} の fx の個数（${String(t.length)}）を越えています`;
					e.aFx = t.map((e, t) => t === s ? {
						...e,
						enabled: n
					} : e);
				} else e.aFx = o ? t.map((e) => e.name && o.includes(e.name) ? {
					...e,
					enabled: n
				} : e) : t.map((e) => ({
					...e,
					enabled: n
				}));
				return;
			}
			let t = [...e.aFx ?? []], n = i;
			if (!n.name) {
				let e = t.reduce((e, t) => {
					let n = /^#fx(\d+)$/.exec(t.name);
					return n ? Math.max(e, Number(n[1])) : e;
				}, 0);
				n = {
					...n,
					name: `#fx${String(e + 1)}`
				};
			}
			let l = t.findIndex((e) => e.name === n.name);
			l >= 0 ? t[l] = n : t.push(n), e.aFx = t;
		};
		return E(e, n, (e) => D(e, t, l));
	}),
	fillPic: ({ nm: t, fn: n, src: r, aFace: i }) => e((e) => O(e, t, (e) => {
		if (!a(e)) return e;
		let t = e.fn === n && !e.src && r !== "", o = (e) => e.src ? void 0 : i.find((t) => t.fn === e.fn && t.src);
		return !t && !e.aFace?.some(o) ? e : {
			...e,
			...t ? { src: r } : {},
			...e.aFace ? { aFace: e.aFace.map((e) => {
				let t = o(e);
				return t ? {
					...e,
					src: t.src
				} : e;
			}) } : {}
		};
	})),
	fillBPic: ({ nm: t, fn: n, src: i }) => e((e) => O(e, t, (e) => r(e) && e.b_pic === n && !e.b_src && i ? {
		...e,
		b_src: i
	} : e)),
	fillBtnPic: ({ layerNm: t, nm: n, pic: i, src: a, b_pic: o, b_src: s }) => e((e) => O(e, t, (e) => {
		if (!r(e)) return e;
		let t = !1, c = e.aBtn.map((e) => {
			if (e.nm !== n || !e.sty) return e;
			let r = {
				...a && e.sty.pic === i && !e.sty.src ? { src: a } : {},
				...s && e.sty.b_pic === o && !e.sty.b_src ? { b_src: s } : {}
			};
			return Object.keys(r).length === 0 ? e : (t = !0, {
				...e,
				sty: {
					...e.sty,
					...r
				}
			});
		});
		return t ? {
			...e,
			aBtn: c
		} : e;
	})),
	fillFxTex: (t, n) => e((e) => {
		let r = (e) => e.tex === t && !e.texSrc;
		return { aPage: e.aPage.map((e) => e.map((e) => a(e) && e.aFx?.some(r) ? {
			...e,
			aFx: e.aFx.map((e) => r(e) ? {
				...e,
				texSrc: n
			} : e)
		} : e)) };
	}),
	chgStr: ({ nm: t, page: n, str: r, aCh: i, hard: a }) => e((e) => E(e, n, (e) => {
		let n = A(e, t, "txt");
		n.str = r, n.aCh = i, a && (n.clrGen = (n.clrGen ?? 0) + 1);
	})),
	trans: null,
	startTrans: ({ aLayNm: t, time: n, ruleSrc: r, vague: i, glslSrc: a }) => e((e) => n <= 0 ? k(e, t) : { trans: {
		seq: (e.trans?.seq ?? 0) + 1,
		aLayNm: t,
		time: n,
		...r === void 0 ? {} : { ruleSrc: r },
		...i === void 0 ? {} : { vague: i },
		...a === void 0 ? {} : { glslSrc: a }
	} }),
	finishTrans: () => e((e) => e.trans ? k(e, e.trans.aLayNm) : {}),
	quake: null,
	startQuake: ({ hmax: t, vmax: n }) => e((e) => ({ quake: {
		seq: (e.quake?.seq ?? 0) + 1,
		hmax: t,
		vmax: n
	} })),
	finishQuake: () => e(() => ({ quake: null })),
	title: "",
	addTitle: (t) => e(() => ({ title: t })),
	fullScr: !1,
	setFullScr: (t) => e(() => ({ fullScr: t })),
	toggleFullScr: () => e((e) => ({ fullScr: !e.fullScr })),
	isReadBack: !1,
	setReadBack: (t) => e(() => ({ isReadBack: t })),
	styPaging: o,
	setStyPaging: (t) => e(() => ({ styPaging: t })),
	isTyping: !1,
	setIsTyping: (t) => e(() => ({ isTyping: t })),
	backAlpha: 1,
	setBackAlpha: (t) => e(() => ({ backAlpha: t })),
	nextChHint: void 0,
	setNextChHint: (t) => e(() => ({ nextChHint: t })),
	btnFont: C,
	setBtnFont: (t) => e(() => ({ btnFont: t })),
	skipReq: 0,
	requestSkip: () => e((e) => ({ skipReq: e.skipReq + 1 })),
	skipping: !1,
	setSkipping: (t) => e(() => ({ skipping: t })),
	wait: null,
	setWait: (t) => e(() => ({ wait: t }))
})), M = j.getState();
function N() {
	j.setState(M, !0);
}
export { C as DEF_BTN_FONT, m as n, N as resetStore, b as t, j as useStore };

//# sourceMappingURL=store.js.map