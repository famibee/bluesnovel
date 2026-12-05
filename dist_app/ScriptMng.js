import { ScriptEngine as e, a as t, c as n, i as r, l as i, n as a, o, r as s, s as c } from "./ScriptEngine.js";
import { i as l, t as u } from "./CmnLib.js";
import { n as d } from "./Config.js";
import { n as f } from "./ConfigBase.js";
import { t as p } from "./fxRegistry.js";
import { r as m, s as h } from "./Sprite.js";
import { t as g } from "./FocusMng.js";
import { n as _ } from "./LayCls.js";
import { a as v, i as y, n as b, r as x, t as S } from "./Snapshot.js";
import { i as C, n as w, t as T } from "./SaveMng.js";
import { h as ee, m as te, r as ne } from "./PageLog.js";
import "./store.js";
// src/ts/FrameMng.ts
var re = class e {
	searchPath;
	fetch;
	dec;
	decAB;
	crypto;
	getUserData;
	constructor(e, t, n, r, i, a) {
		this.searchPath = e, this.fetch = t, this.dec = n, this.decAB = r, this.crypto = i, this.getUserData = a;
	}
	#e;
	#t;
	#n = new Promise((e) => {
		this.#t = e;
	});
	attachBox(e) {
		this.#e = e, this.#t?.(e);
	}
	#r = Object.create(null);
	#i = Object.create(null);
	#a = Object.create(null);
	#o = 1;
	getDisabled(e) {
		return this.#i[e] ?? !1;
	}
	getSty(e) {
		return this.#s("tsy_frame", e), this.#a[e] ?? {};
	}
	#s(e, t) {
		let n = this.#r[t];
		if (!n) throw `[${e}] frame【${t}】が読み込まれていません`;
		return n;
	}
	#c(e, t) {
		let n = this.#s(e, t).contentWindow;
		if (!n) throw `[${e}] frame【${t}】の中身がありません`;
		return n;
	}
	async add(t, n, r) {
		if (this.#r[t]) throw `[add_frame] frame【${t}】はすでにあります`;
		let i = this.#e ?? await this.#n, a = this.searchPath(n, f.HTML), o = await this.fetch(a);
		if (!o.ok) throw `[add_frame] HTMLの読込に失敗しました src:${n} ${o.statusText}`;
		let s = e.#m(await this.dec(a, await o.text()), a), c = document.createElement("iframe");
		c.id = t, c.style.cssText = "position: absolute; border: 0; overflow: hidden; pointer-events: auto;", i.appendChild(c), this.#r[t] = c, this.#i[t] = !1, this.#l(c, this.#a[t] = {
			visible: !0,
			alpha: 1,
			x: 0,
			y: 0,
			width: u.stageW,
			height: u.stageH,
			scale_x: 1,
			scale_y: 1,
			rotate: 0,
			...r
		}), await new Promise((e, n) => {
			c.onload = () => e(), c.onerror = () => n(/* @__PURE__ */ Error(`[add_frame] frame【${t}】の表示に失敗しました`)), c.srcdoc = s;
		});
		let l = e.#d(a);
		c.contentWindow.sn_repRes?.((e) => {
			this.#f(l, e.dataset.src ?? "").then((t) => {
				e.src = t;
			});
		});
		for (let e of ["keydown", "keyup"]) c.contentDocument?.addEventListener(e, (t) => {
			document.dispatchEvent(new KeyboardEvent(e, {
				key: t.key,
				code: t.code,
				bubbles: !0,
				altKey: t.altKey,
				ctrlKey: t.ctrlKey,
				metaKey: t.metaKey,
				shiftKey: t.shiftKey
			}));
		});
		c.contentDocument?.addEventListener("contextmenu", (e) => {
			e.preventDefault(), document.dispatchEvent(new MouseEvent("contextmenu", {
				bubbles: !0,
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			}));
		});
		let d = `const.sn.frm.${t}`;
		return {
			[d]: !0,
			[`${d}.alpha`]: r.alpha ?? 1,
			[`${d}.x`]: r.x ?? 0,
			[`${d}.y`]: r.y ?? 0,
			[`${d}.width`]: r.width ?? u.stageW,
			[`${d}.height`]: r.height ?? u.stageH,
			[`${d}.scale_x`]: r.scale_x ?? 1,
			[`${d}.scale_y`]: r.scale_y ?? 1,
			[`${d}.rotate`]: r.rotate ?? 0,
			[`${d}.visible`]: r.visible ?? !0
		};
	}
	frame(e, t, n, r) {
		let i = this.#s("frame", e);
		if (this.#l(i, Object.assign(this.#a[e] ??= {}, t)), t.visible === !1 && document.activeElement === i && g.blur(), n) {
			let { style: e } = i;
			e.zIndex = n.mode === "float" ? String(++this.#o) : n.mode === "index" ? String(n.index ?? 0) : String(-++this.#o);
		}
		if (r !== void 0) {
			this.#i[e] = r;
			let t = i.contentDocument?.body;
			if (t) for (let e of t.querySelectorAll("input, select, button")) e.disabled = r;
		}
		let a = `const.sn.frm.${e}`, o = {};
		for (let [e, n] of Object.entries(t)) o[`${a}.${e}`] = n;
		return o;
	}
	#l(e, t) {
		let n = e.style;
		t.alpha !== void 0 && (n.opacity = String(t.alpha)), t.x !== void 0 && (n.left = `${String(t.x)}px`), t.y !== void 0 && (n.top = `${String(t.y)}px`), t.width !== void 0 && (n.width = `${String(t.width)}px`), t.height !== void 0 && (n.height = `${String(t.height)}px`), (t.scale_x !== void 0 || t.scale_y !== void 0 || t.rotate !== void 0) && (n.transform = `scale(${String(t.scale_x ?? 1)}, ${String(t.scale_y ?? 1)}) rotate(${String(t.rotate ?? 0)}deg)`), t.b_color !== void 0 && (n.backgroundColor = t.b_color), t.visible !== void 0 && (n.display = t.visible ? "inline" : "none");
	}
	set(e, t, n) {
		this.#c("set_frame", e)[t] = n;
	}
	get(e, t, n) {
		let r = this.#c("let_frame", e);
		if (!(t in r)) throw `[let_frame] frame【${e}】に変数/関数【${t}】がありません。変数は var付きにして下さい`;
		let i = r[t];
		return n ? i() : i;
	}
	elms(e) {
		let t = e.slice(4), n = t.indexOf(":");
		if (n < 0) return {
			id: "",
			sel: t,
			aEl: [...document.querySelectorAll(t)]
		};
		let r = t.slice(0, n), i = t.slice(n + 1), a = this.#r[r]?.contentDocument;
		if (!a) throw `[event] frame【${r}】が読み込まれていません`;
		return {
			id: r,
			sel: i,
			aEl: i ? [...a.querySelectorAll(i)] : [a.body]
		};
	}
	#u = Object.create(null);
	resvDom(e, t, n, r, i) {
		for (let { el: e, ev: n, fnc: r } of this.#u[t] ?? []) e.removeEventListener(n, r);
		if (delete this.#u[t], n) return [];
		let { id: a, sel: o, aEl: s } = this.elms(e);
		if (s.length === 0) {
			if (r) throw `[event] HTML内にセレクタ（${o}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
			return [];
		}
		let c = s[0].type || "", l = c === "checkbox" || c === "range" ? ["input"] : c === "text" || c === "textarea" ? ["input", "change"] : ["click", "keydown"], u = [];
		for (let e of s) for (let t of l) {
			let n = (n) => {
				this.getDisabled(a) || (t !== "keydown" || n.key === "Enter") && (t === "keydown" && (n.stopImmediatePropagation(), n.preventDefault()), i(e));
			};
			e.addEventListener(t, n), u.push({
				el: e,
				ev: t,
				fnc: n
			});
		}
		return this.#u[t] = u, s;
	}
	resolveDom(e, t) {
		let { sel: n, aEl: r } = this.elms(e);
		if (r.length === 0 && t) throw `[set_focus] HTML内にセレクタ（${n}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
		return r;
	}
	static #d(e) {
		return e.slice(0, e.lastIndexOf("/") + 1);
	}
	async #f(e, t) {
		if (!t) return "";
		if (t.startsWith("userdata:/")) return this.getUserData(t.replace(/\?.*$/, "")) ?? "";
		if (/^(?:[a-z][a-z\d+\-.]*:|\/)/i.test(t)) return t;
		let n = () => e + t.replace(/^\.\//, ""), r;
		try {
			r = this.searchPath(t, f.SP_GSM);
		} catch {
			return n();
		}
		try {
			return await h(r, this.crypto, this.fetch, this.decAB);
		} catch (e) {
			return console.error(`フレーム内の画像を読めません src:${t}`, e), n();
		}
	}
	static #p = /\s(?:src|href)=(["'])(\S+?)\1/g;
	static #m(t, n) {
		let r = e.#d(n);
		return t.replaceAll(e.#p, (e, t, n) => n.startsWith("../") ? r + e.slice(3) : e.replace("./", "").replace(t, t + r));
	}
}, ie = class {
	#e = Object.create(null);
	#t = Object.create(null);
	#n = 0;
	#r = !1;
	#i(e) {
		return this.#r || e === this.#n;
	}
	setPageState(e, t) {
		this.#n = e, this.#r = t;
		for (let e of Object.keys(this.#e)) this.#e[e].setActive(this.#i(+!e.endsWith(":0")));
	}
	add(e, t) {
		let n = _(t);
		if (!n) throw `[add_lay] 属性 class【${t}】が不正です`;
		for (let r of [0, 1]) {
			let i = n();
			i.layname = e, i.name = `layer:${e} cls:${t} page:${r === 0 ? "A" : "B"}`, i.setActive(this.#i(r)), this.#e[`${e}:${String(r)}`] = i;
		}
		this.#t[e] = t;
	}
	lay(e, t, n) {
		let r = this.#e[`${e}:${String(t)}`];
		if (!r) throw `[lay] 存在しないプラグインレイヤー ${e} です`;
		return r.lay(n);
	}
	clearLay(e, t, n) {
		let r = e ?? Object.keys(this.#t), i = t === "both" ? [0, 1] : [t === "fore" ? n : 1 - n];
		for (let e of r) if (e in this.#t) for (let t of i) this.#e[`${e}:${String(t)}`]?.clearLay({});
	}
	attachBox(e, t, n) {
		let r = this.#e[`${e}:${String(t)}`];
		r && (n ? n.appendChild(r.ctn) : r.ctn.remove());
	}
	dump(e, t) {
		return this.#e[`${e}:${String(t)}`]?.dump() ?? "";
	}
	record(e) {
		let t = {};
		for (let e of Object.keys(this.#t)) t[e] = {
			cls: this.#t[e],
			fore: this.#e[`${e}:0`].record(),
			back: this.#e[`${e}:1`].record()
		};
		if (e) for (let [n, r] of Object.entries(t)) e.aLayNm && !e.aLayNm.includes(n) ? [r.fore, r.back] = [r.back, r.fore] : e.oldForeIdx === 0 ? r.fore = structuredClone(r.back) : r.back = structuredClone(r.fore);
		return t;
	}
	playback(e, t) {
		let n = e ?? {};
		for (let e of Object.keys(this.#t)) e in n || (this.#e[`${e}:0`]?.destroy(), this.#e[`${e}:1`]?.destroy(), delete this.#e[`${e}:0`], delete this.#e[`${e}:1`], delete this.#t[e]);
		for (let e of Object.keys(n)) {
			let { cls: r, fore: i, back: a } = n[e];
			e in this.#t || this.add(e, r), this.#e[`${e}:0`].playback(i, t), this.#e[`${e}:1`].playback(a, t), this.#e[`${e}:0`].setActive(this.#i(0)), this.#e[`${e}:1`].setActive(this.#i(1));
		}
	}
	finishTrans(e, t, n) {
		let r = 1 - t;
		for (let i of Object.keys(this.#t)) e && !e.includes(i) ? this.#a(i) : this.#e[`${i}:${String(t)}`]?.copy(this.#e[`${i}:${String(r)}`], n);
		this.setPageState(r, !1);
	}
	#a(e) {
		let t = `${e}:0`, n = `${e}:1`, r = this.#e[t], i = this.#e[n];
		if (!r || !i) return;
		let a = r.ctn?.parentElement, o = i.ctn?.parentElement;
		this.#e[t] = i, this.#e[n] = r, a?.appendChild(i.ctn), o?.appendChild(r.ctn);
	}
	destroy() {
		for (let e of Object.values(this.#e)) e.destroy();
		for (let e of Object.keys(this.#e)) delete this.#e[e];
		for (let e of Object.keys(this.#t)) delete this.#t[e];
		this.#n = 0, this.#r = !1;
	}
};
// src/ts/Font.ts
function ae(e) {
	return e.matchPath(".+", f.FONT).flatMap((e) => Object.values(e)).filter((e) => typeof e == "string").map((t) => `@font-face {
	font-family: ${JSON.stringify(t)};
	src: url(${JSON.stringify(e.searchPath(t, f.FONT))});
}`).join("\n");
}
function oe(e, t = document) {
	let n = ae(e);
	if (!n) return;
	let r = t.createElement("style");
	r.dataset.sn = "font", r.textContent = n, t.head.appendChild(r);
}
// src/ts/SndBuf.ts
var se = 999e3, E = class {
	ctx;
	src;
	opt;
	buf;
	constructor(e, t, n, r, i) {
		this.ctx = e, this.src = r, this.opt = i, this.buf = n;
		let a = this.gn = e.createGain();
		if (a.gain.value = i.volume, i.pan !== 0 && typeof e.createStereoPanner == "function") {
			let n = e.createStereoPanner();
			n.pan.value = i.pan < -1 ? -1 : i.pan > 1 ? 1 : i.pan, a.connect(n), n.connect(t);
		} else a.connect(t);
	}
	gn;
	get loop() {
		return this.opt.loop;
	}
	#e;
	#t = !1;
	get destroyed() {
		return this.#t;
	}
	#n;
	#r;
	set onEnd(e) {
		this.#r = e;
	}
	start(e, t) {
		if (this.#t) return;
		let { loop: n, speed: r, start_ms: i, ret_ms: a } = this.opt, { end_ms: o } = this.opt, s = e.duration * 1e3;
		o === 999e3 ? o = s : o < 0 && (o = s + o);
		let c = this.#e = this.ctx.createBufferSource();
		c.buffer = e, c.playbackRate.value = r, c.loop = n, n ? (c.loopStart = a / 1e3, c.loopEnd = Math.max(o, a + 1) / 1e3) : c.onended = () => {
			this.#e = void 0, this.stop();
		}, c.connect(this.gn);
		let l = i / 1e3;
		n ? c.start(0, l) : (c.start(0, l, Math.max(0, o - i) / 1e3), t && (this.#n = setTimeout(() => this.stop(), Math.max(0, o - i))));
	}
	stop() {
		if (this.#t) return;
		if (this.#t = !0, this.#n &&= (clearTimeout(this.#n), void 0), this.#e) {
			try {
				this.#e.stop();
			} catch {}
			this.#e.disconnect(), this.#e = void 0;
		}
		this.gn.disconnect();
		let e = this.#r;
		this.#r = void 0, e?.();
	}
	get volume() {
		return this.gn.gain.value;
	}
	set volume(e) {
		this.gn.gain.value = e;
	}
}, D = {
	mp3: "audio/mpeg",
	mpeg: "audio/mpeg",
	opus: "audio/ogg; codecs=\"opus\"",
	ogg: "audio/ogg; codecs=\"vorbis\"",
	oga: "audio/ogg; codecs=\"vorbis\"",
	wav: "audio/wav; codecs=\"1\"",
	aac: "audio/aac",
	caf: "audio/x-caf",
	m4a: "audio/mp4; codecs=\"mp4a.40.2\"",
	mp4: "audio/mp4; codecs=\"mp4a.40.2\"",
	weba: "audio/webm; codecs=\"vorbis\"",
	webm: "audio/webm; codecs=\"vorbis\"",
	dolby: "audio/mp4; codecs=\"ec-3\"",
	flac: "audio/flac"
}, ce = class {
	trace;
	fetch;
	decAB;
	constructor(e, t, n) {
		this.trace = e, this.fetch = t, this.decAB = n;
	}
	#e;
	#t;
	#n() {
		if (this.#e && this.#t) return {
			ctx: this.#e,
			gn: this.#t
		};
		let e = this.#e = new AudioContext(), t = this.#t = e.createGain();
		return t.connect(e.destination), {
			ctx: e,
			gn: t
		};
	}
	unlock() {
		let { ctx: e } = this.#n();
		e.state === "suspended" && e.resume();
	}
	needClick2Play() {
		return this.#n().ctx.state === "suspended";
	}
	setGlobalVol(e) {
		this.#n().gn.gain.value = e < 0 ? 0 : e;
	}
	codecs() {
		let e = document.createElement("audio"), t = {};
		for (let [n, r] of Object.entries(D)) t[n] = e.canPlayType(r) !== "";
		return JSON.stringify(t);
	}
	#r = /* @__PURE__ */ new Map();
	#i(e) {
		let t = this.#r.get(e);
		if (!t) {
			let { ctx: n } = this.#n();
			t = this.fetch(e).then((e) => {
				if (!e.ok) throw `fetch失敗 ${String(e.status)} ${e.statusText}`;
				return e.arrayBuffer();
			}).then((e) => this.decAB(e)).then((e) => n.decodeAudioData(e)), t.catch(() => this.#r.delete(e)), this.#r.set(e, t);
		}
		return t;
	}
	#a = Object.create(null);
	#o = Object.create(null);
	async play(e, t, n, r) {
		let i = this.#a[e];
		if (i && !i.destroyed && i.src === t) return;
		this.stop(e);
		let { ctx: a, gn: o } = this.#n(), s = new E(a, o, e, t, n);
		this.#a[e] = s, s.onEnd = () => {
			let e = s.buf;
			this.#a[e] === s && delete this.#a[e];
			let t = this.#o[e];
			delete this.#o[e], r?.(e), t?.();
		};
		let c;
		try {
			c = await this.#i(t);
		} catch (e) {
			s.destroyed || (this.trace(`[playse] 音声のデコードに失敗しました src:${t} ${String(e)}`, "E"), s.stop());
			return;
		}
		s.start(c, this.needClick2Play());
	}
	stop(e) {
		this.#a[e]?.stop();
	}
	stopAll() {
		for (let e of Object.values(this.#a)) e.stop();
	}
	bufs() {
		return Object.keys(this.#a);
	}
	xchgBuf(e, t) {
		let n = this.#a[e], r = this.#a[t];
		r ? (this.#a[e] = r, r.buf = e) : delete this.#a[e], n ? (this.#a[t] = n, n.buf = t) : delete this.#a[t];
	}
	setVol(e, t) {
		let n = this.#a[e];
		n && (n.volume = t < 0 ? 0 : t > 1 ? 1 : t);
	}
	gainNode(e) {
		return this.#a[e]?.gn;
	}
	waitEnd(e, t) {
		let n = this.#a[e];
		return !n || n.loop ? !1 : (this.#o[e] = t, !0);
	}
	cancelWaitEnd(e) {
		delete this.#o[e];
	}
}, le = class {
	constructor(e) {
		this.stop = () => {
			for (let e of this.animations) e.stop();
		};
		let t = /* @__PURE__ */ new Set();
		for (let n of e) n && t.add(n.grouped || n);
		this.animations = [...t];
	}
	get finished() {
		return Promise.all(this.animations.map((e) => e.finished));
	}
	getAll(e) {
		return this.animations[0][e];
	}
	attachTimeline(e) {
		let t = this.animations.map((t) => t.attachTimeline(e));
		return () => {
			t.forEach((e, t) => {
				e && e(), this.animations[t].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(e) {
		for (let t of this.animations) t.time = e;
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(e) {
		for (let t of this.animations) t.speed = e;
	}
	get state() {
		return this.getAll("state");
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		return ue(this.animations, "duration");
	}
	get iterationDuration() {
		return ue(this.animations, "iterationDuration");
	}
	play() {
		for (let e of this.animations) e.play();
	}
	pause() {
		for (let e of this.animations) e.pause();
	}
	cancel() {
		for (let e of this.animations) e.cancel();
	}
	complete() {
		for (let e of this.animations) e.complete();
	}
};
function ue(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var de = class extends le {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// node_modules/motion-utils/dist/es/array.mjs
function fe(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function pe(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var me = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function he(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var O = () => {}, k = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (O = (e, t, n) => {
	!e && typeof console < "u" && console.warn(he(t, n));
}, k = (e, t, n) => {
	if (!e) throw Error(he(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var A = {}, ge = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), _e = (e) => typeof e == "object" && !!e, ve = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function ye(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/motion-utils/dist/es/noop.mjs
var be = /* @__NO_SIDE_EFFECTS__ */ (e) => e, xe = (...e) => e.reduce((e, t) => (n) => t(e(n))), Se = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, Ce = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return fe(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		pe(this.subscriptions, e);
	}
	notify(e, t, n) {
		let r = this.subscriptions.length;
		if (r) {
			if (r === 1) this.subscriptions[0](e, t, n);
			else for (let i = 0; i < r; i++) {
				let r = this.subscriptions[i];
				r && r(e, t, n);
			}
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}, j = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, M = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, we = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, Te = /* @__PURE__ */ new Set();
function Ee(e, t, n) {
	e || Te.has(t) || (console.warn(he(t, n)), Te.add(t));
}
// node_modules/motion-utils/dist/es/wrap.mjs
var De = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, Oe = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function ke(e, t, n, r) {
	return e === t && n === r ? be : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = Oe(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (Oe(s + 1e-7, e, n) - i - r);
		}
		return Oe(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var Ae = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, je = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), Me = /*@__PURE__*/ ke(.33, 1.53, .69, .99), Ne = /*@__PURE__*/ je(Me), Pe = /*@__PURE__*/ Ae(Ne), Fe = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Ne(e) : .5 * (2 - 2 ** (-10 * (e - 1))), Ie = (e) => 1 - Math.sin(Math.acos(e)), Le = /* @__PURE__ */ je(Ie), Re = /* @__PURE__ */ Ae(Ie), ze = /*@__PURE__*/ ke(.42, 0, 1, 1), Be = /*@__PURE__*/ ke(0, 0, .58, 1), Ve = /*@__PURE__*/ ke(.42, 0, .58, 1), He = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function Ue(e, t) {
	return /* @__PURE__ */ He(e) ? e[De(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var We = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", Ge = {
	linear: be,
	easeIn: ze,
	easeInOut: Ve,
	easeOut: Be,
	circIn: Ie,
	circInOut: Re,
	circOut: Le,
	backIn: Ne,
	backInOut: Pe,
	backOut: Me,
	anticipate: Fe
}, Ke = (e) => typeof e == "string", qe = (e) => {
	if (/* @__PURE__ */ We(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && k(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ ke(t, n, r, i);
	}
	return Ke(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && k(Ge[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), Ge[e]) : e;
}, N = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, Je;
function Ye() {
	Je = void 0;
}
var P = {
	now: () => (Je === void 0 && P.set(N.isProcessing || A.useManualTiming ? N.timestamp : performance.now()), Je),
	set: (e) => {
		Je = e, queueMicrotask(Ye);
	}
}, Xe = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function Ze(e, t, n) {
	Xe(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var Qe = (e, t, n) => e.animate(t, n), $e = (e, t, n) => new Animation(new KeyframeEffect(e, t, n));
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function et(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var tt = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, nt = 2e4;
function rt(e, t = 50, n = nt, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function it(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(rt(o), nt);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ M(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var at = 100, ot = 10, st = 1, ct = 800, lt = .3, ut = .3, dt = .01, ft = 2, pt = .005, mt = .5, ht = .01, gt = 10, _t = .05, vt = (e) => e < 0 ? 1 / Math.max(1 + e, _t) : Math.max(1 - e, _t);
function yt(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return St((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function bt(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var xt = 12;
function St(e, t, n) {
	let r = n;
	for (let n = 1; n < xt; n++) r -= e(r) / t(r);
	return r;
}
var Ct = .001;
function wt({ duration: e = ct, bounce: t = lt }) {
	let n, r;
	process.env.NODE_ENV !== "production" && O(e <= /* @__PURE__ */ j(gt), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = vt(t);
	e = me(ht, gt, /* @__PURE__ */ M(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = bt(t, i), o = Math.exp(-r);
		return Ct - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = bt(t * t, i);
		return (-n(t) + Ct > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = St(n, r, a), s = o * yt(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ j(e)
	};
}
var Tt = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function Et(e, t) {
	if (Tt(e, t)) return e;
	process.env.NODE_ENV !== "production" && O(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function Dt(e) {
	let t = Et(e.stiffness), n = Et(e.damping, !0), r = Et(e.mass), i = {
		...e,
		stiffness: t ?? at,
		damping: n ?? ot,
		mass: r ?? st,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = vt(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * yt(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, wt(i)), i.isResolvedFromDuration = !0;
		Tt(i.stiffness) && Tt(i.damping, !0) || (i.stiffness = at, i.damping = ot);
	}
	return i;
}
function Ot(e = ut, t = lt) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = Dt(n), f = (e) => u ? 0 : -/* @__PURE__ */ M(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ M(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? dt : ft), g.restDelta = n.restDelta || (e ? pt : mt);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = bt(m, p), t = {
			A: 0,
			sinC: 0,
			cosC: 0,
			t: -1,
			env: 0,
			sin: 0,
			cos: 0
		};
		b = () => {
			t.A = (g.velocity + h * g.delta) / e, t.sinC = h * t.A + g.delta * e, t.cosC = h * g.delta - t.A * e;
		};
		let n = (n) => {
			n !== t.t && (t.t = n, t.env = Math.exp(-h * n), t.sin = Math.sin(e * n), t.cos = Math.cos(e * n));
		};
		v = (e) => (n(e), g.target - t.env * (t.A * t.sin + g.delta * t.cos)), y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos));
	} else if (p === 1) {
		let e = { C: 0 };
		b = () => {
			e.C = g.velocity + m * g.delta;
		}, v = (t) => g.target - Math.exp(-m * t) * (g.delta + e.C * t), y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity);
	} else {
		let e = m * Math.sqrt(p * p - 1), t = h - e, n = h + e, r = e < 1 || d ? 1e400 : 300 / e, i = (e, t) => Math.exp(t > r ? (h - e) * r - h * t : -e * t), a = {
			S: 0,
			F: 0
		};
		b = () => {
			let t = (g.velocity + h * g.delta) / e;
			a.S = (g.delta + t) / 2, a.F = (g.delta - t) / 2;
		}, v = (e) => g.target - a.S * i(t, e) - a.F * i(n, e), y = (e) => t * a.S * i(t, e) + n * a.F * i(n, e);
	}
	b();
	let x = u && l || null, S = {
		calculatedDuration: x,
		retarget: (e, t) => {
			g.target = e[e.length - 1], g.delta = g.target - e[0], g.velocity = f(t), n.restSpeed && n.restDelta || _(), S.calculatedDuration = x, a.done = !1, b();
		},
		velocity: (e) => /* @__PURE__ */ j(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ j(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(rt(S), nt), t = tt((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var kt = /* @__PURE__ */ Object.assign(Ot, { applyToOptions: (e) => {
	let t = it(e, 100, Ot);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ j(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function At({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = kt({
			keyframes: [f.value, m(f.value)],
			velocity: -v(e) / r * 1e3,
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return S(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !x && b === void 0 && (t = !0, y(e), S(e)), b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f);
		}
	};
}
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var jt = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
// node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function Mt(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s;
	function c(t) {
		o.has(t) && (n.add(t), e()), (a = t)(s);
	}
	let l = {
		schedule: (e, i = !1, s = !1) => {
			let c = s && r, l = c ? t : n;
			return i && o.add(e), c && e !== a && l.delete(e), l.add(e), e;
		},
		cancel: (e) => {
			n.delete(e), o.delete(e);
		},
		process: (e) => {
			if (s = e, r) {
				i = !0;
				return;
			}
			r = !0;
			let o = t;
			t = n, n = o, t.forEach(c), t.clear(), a = void 0, r = !1, i && (i = !1, l.process(e));
		}
	};
	return l;
}
// node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var Nt = 40;
function Pt(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of jt) {
		let t = o[e] = Mt(a);
		s[e] = (e, n = !1, i = !1) => (r || _(), t.schedule(e, n, i));
	}
	let { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: h } = o, g = () => {
		let a = A.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Nt), 1)), n.timestamp = o, n.isProcessing = !0, c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), h.process(n), n.isProcessing = !1, r && t && (i = !1, e(g));
	}, _ = () => {
		r = !0, i = !0, n.isProcessing || e(g);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t = 0; t < jt.length; t++) o[jt[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var Ft = /* @__PURE__ */ Pt(typeof requestAnimationFrame < "u" ? requestAnimationFrame : be, !0, N), F = Ft.schedule, It = Ft.cancel, Lt = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => F.update(t, e),
		stop: () => It(t),
		now: () => N.isProcessing ? N.timestamp : P.now()
	};
}, I = (e) => Math.round(e * 1e5) / 1e5, Rt = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), zt = (e) => Rt(e) ? Bt.test(e.split("/*")[0].trim()) : !1, Bt = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Vt(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var Ht = (e) => typeof e == "number", Ut = {
	test: Ht,
	parse: parseFloat,
	transform: (e) => e
}, Wt = {
	test: Ht,
	parse: parseFloat,
	transform: (e) => me(0, 1, e)
}, Gt = {
	test: Ht,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, Kt = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, qt = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, Jt = (e, t) => (n) => !!(typeof n == "string" && qt.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), Yt = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(Kt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, Xt = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(me(0, 255, e))
}, Zt = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + Xt.transform(e) + ", " + Xt.transform(t) + ", " + Xt.transform(n) + ", " + I(Wt.transform(r)) + ")", Qt = {
	test: /*@__PURE__*/ Jt("rgb", "red"),
	parse: /*@__PURE__*/ Yt("red", "green", "blue"),
	transform: Zt
}, $t = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function en(e) {
	let t = e.length > 5 ? 2 : 1, n = $t(e, 3, t);
	return {
		red: parseInt($t(e, 0, t), 16),
		green: parseInt($t(e, 1, t), 16),
		blue: parseInt($t(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var tn = {
	test: /*@__PURE__*/ Jt("#"),
	parse: en,
	transform: Zt
}, nn = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), L = /*@__PURE__*/ nn("deg"), rn = /*@__PURE__*/ nn("%"), R = /*@__PURE__*/ nn("px"), an = /*@__PURE__*/ nn("vh"), on = /*@__PURE__*/ nn("vw"), sn = {
	...rn,
	parse: (e) => rn.parse(e) / 100,
	transform: (e) => rn.transform(e * 100)
}, cn = {
	test: /*@__PURE__*/ Jt("hsl", "hue"),
	parse: /*@__PURE__*/ Yt("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + rn.transform(I(t)) + ", " + rn.transform(I(n)) + ", " + I(Wt.transform(r)) + ")"
}, z = {
	test: (e) => Qt.test(e) || tn.test(e) || cn.test(e),
	parse: (e) => Qt.test(e) ? Qt.parse(e) : cn.test(e) ? cn.parse(e) : tn.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Qt.transform(e) : cn.transform(e),
	getAnimatableNone: (e) => {
		let t = z.parse(e);
		return t.alpha = 0, z.transform(t);
	}
}, ln = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, un = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function dn(e) {
	return isNaN(e) && typeof e == "string" && vn(e);
}
var fn = "number", pn = "color", mn = "var", hn = "var(", gn = "${}", _n = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function vn(e) {
	let t = e.toString();
	return ln.test(t) || un.test(t);
}
function yn(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(_n, (e) => (z.test(e) ? (r.color.push(a), i.push(pn), n.push(z.parse(e))) : e.startsWith(hn) ? (r.var.push(a), i.push(mn), n.push(e)) : (r.number.push(a), i.push(fn), n.push(parseFloat(e))), ++a, gn)).split(gn),
		indexes: r,
		types: i
	};
}
function bn(e) {
	return yn(e).values;
}
function xn({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === fn ? I(r[a]) : e === pn ? z.transform(r[a]) : r[a];
		}
		return i;
	};
}
function Sn(e) {
	return xn(yn(e));
}
var Cn = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : z.test(e) ? z.getAnimatableNone(e) : e;
function wn(e) {
	let t = yn(e);
	return xn(t)(t.values.map((e, n) => Cn(e, t.split[n])));
}
var B = {
	test: dn,
	parse: bn,
	createTransformer: Sn,
	getAnimatableNone: wn
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function Tn(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function En({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = Tn(s, r, e + 1 / 3), a = Tn(s, r, e), o = Tn(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function Dn(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var On = (e, t, n) => e + (t - e) * n, kn = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, An = [
	tn,
	Qt,
	cn
], jn = (e) => An.find((t) => t.test(e));
function Mn(e) {
	let t = jn(e);
	if (!t) return process.env.NODE_ENV !== "production" && O(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === cn && (n = En(n)), n;
}
var Nn = (e, t) => {
	let n = Mn(e), r = Mn(t);
	if (!n || !r) return Dn(e, t);
	let i = { ...n };
	return (e) => (i.red = kn(n.red, r.red, e), i.green = kn(n.green, r.green, e), i.blue = kn(n.blue, r.blue, e), i.alpha = On(n.alpha, r.alpha, e), Qt.transform(i));
}, Pn = /* @__PURE__ */ new Set(["none", "hidden"]);
function Fn(e, t) {
	return Pn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function In(e, t) {
	return (n) => On(e, t, n);
}
function Ln(e) {
	return typeof e == "number" ? In : typeof e == "string" ? zt(e) ? Dn : z.test(e) ? Nn : Vn : Array.isArray(e) ? Rn : typeof e == "object" ? z.test(e) ? Nn : zn : Dn;
}
function Rn(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => Ln(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function zn(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = Ln(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function Bn(e, t) {
	let n = [], r = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < t.values.length; i++) {
		let a = t.types[i], o = e.indexes[a][r[a]], s = e.values[o] ?? 0;
		n[i] = s, r[a]++;
	}
	return n;
}
var Vn = (e, t) => {
	let n = yn(e), r = yn(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? Pn.has(e) && !r.values.length || Pn.has(t) && !n.values.length ? Fn(e, t) : xe(Rn(Bn(n, r), r.values), xn(r)) : (process.env.NODE_ENV !== "production" && O(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Dn(e, t));
}, Hn = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Un(e, t) {
	let n = Hn.exec(e);
	if (!n) return;
	let r = Hn.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => I(On(a, o, e)) + i;
}
function Wn(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return On(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = Un(e, t);
		if (n) return n;
	}
	return Ln(e)(e, t);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function Gn(e, t, n) {
	let r = [], i = A.mix || Wn, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = xe(Array.isArray(t) ? t[o] || be : t, a)), r.push(a);
	}
	return r;
}
function Kn(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && k(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = Gn(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ Se(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(me(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function qn(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function Jn(e, t) {
	return e.map((e) => e * t);
}
// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function Yn(e, t) {
	return e.map(() => t || Ve).splice(0, e.length - 1);
}
function V({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
	let a = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ He(r) ? r.map(qe) : qe(r) || Ve, s = {
		done: !1,
		value: t[0]
	}, c = -1;
	if (!a) {
		for (let e = 1; e < t.length; e++) if (t[e] !== t[e - 1]) {
			if (c >= 0) {
				c = -2;
				break;
			}
			c = e - 1;
		}
	}
	let l = n && n.length === t.length ? n : qn(t);
	if (c >= 0) {
		let n = l[c] * e, r = l[c + 1] * e, i = t[c], a = t[c + 1], u = Array.isArray(o) ? o[c] : o, d = (A.mix || Wn)(i, a), f = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < n ? d(0) : c < f && (t >= r || !e) ? typeof a == "number" ? a : d(1) : d(u(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), s.done = t >= e, s)
		};
	}
	let u = Kn(Jn(l, e), t, {
		ease: Array.isArray(o) ? o : Yn(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = u(t), s.done = t >= e, s)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var Xn = {
	decay: At,
	inertia: At,
	tween: V,
	keyframes: V,
	spring: kt
};
function Zn(e) {
	typeof e.type == "string" && (e.type = Xn[e.type]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function Qn(e) {
	let { options: t } = e;
	Zn(t);
	let { type: n, repeat: r = 0, repeatDelay: i = 0, repeatType: a, velocity: o = 0 } = t, { keyframes: s } = t, c = n || V;
	if (process.env.NODE_ENV !== "production" && c !== V && k(s.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${s}`, "spring-two-frames"), e.mixKeyframes = void 0, c !== V && typeof s[0] != "number") {
		let n = t.mixer?.(s[0], s[1]) || Wn(s[0], s[1]);
		e.mixKeyframes = (e) => n(e / 100), s = [0, 100];
	}
	let l = c(s === t.keyframes ? t : {
		...t,
		keyframes: s
	});
	a === "mirror" && (e.mirroredGenerator = c({
		...t,
		keyframes: [...s].reverse(),
		velocity: -o
	})), l.calculatedDuration === null && (l.calculatedDuration = rt(l));
	let { calculatedDuration: u } = l;
	e.calculatedDuration = u, e.resolvedDuration = u + i, e.totalDuration = e.resolvedDuration * (r + 1) - i, e.generator = l;
}
function $n(e, t, n) {
	let { generator: r, totalDuration: i, mixKeyframes: a, mirroredGenerator: o, resolvedDuration: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d } = e.options;
	if (n) {
		let t = e.delayState ||= {
			done: !1,
			value: void 0
		};
		return t.value = c[0], t;
	}
	let f = t, p = r;
	if (l) {
		let e = Math.min(t, i) / s, n = Math.floor(e), r = e % 1;
		!r && e >= 1 && (r = 1), r === 1 && n--, n = Math.min(n, l + 1), n % 2 && (u === "reverse" ? (r = 1 - r, d && (r -= d / s)) : u === "mirror" && (p = o)), f = me(0, 1, r) * s;
	}
	let m = p.next(f);
	return a && (m.value = a(m.value)), m;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var er = 40, tr = (e, t) => t - e > er && !A.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function nr(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: P.now(),
		frameTimestamp: N.timestamp,
		frameIsProcessing: N.isProcessing
	};
}
var rr = () => !!globalThis.__MOTION_INSPECT__;
function ir(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...nr("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var ar = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		});
	}
	updateFinished() {
		this._finished = this._resolve = void 0, this.isResolved = !1;
	}
	notifyFinished() {
		this.isResolved = !0, this._resolve?.();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, or = (e, t) => t && typeof e == "number" ? t.transform(e) : e, sr = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, cr = {
	rotate: L,
	pathRotation: L,
	rotateX: L,
	rotateY: L,
	rotateZ: L,
	scale: Gt,
	scaleX: Gt,
	scaleY: Gt,
	scaleZ: Gt,
	skew: L,
	skewX: L,
	skewY: L,
	distance: R,
	translateX: R,
	translateY: R,
	translateZ: R,
	x: R,
	y: R,
	z: R,
	perspective: R,
	transformPerspective: R,
	opacity: Wt,
	originX: sn,
	originY: sn,
	originZ: R
}, lr = /* @__PURE__ */ Object.assign({
	borderWidth: R,
	borderTopWidth: R,
	borderRightWidth: R,
	borderBottomWidth: R,
	borderLeftWidth: R,
	borderRadius: R,
	borderTopLeftRadius: R,
	borderTopRightRadius: R,
	borderBottomRightRadius: R,
	borderBottomLeftRadius: R,
	width: R,
	maxWidth: R,
	height: R,
	maxHeight: R,
	top: R,
	right: R,
	bottom: R,
	left: R,
	inset: R,
	insetBlock: R,
	insetBlockStart: R,
	insetBlockEnd: R,
	insetInline: R,
	insetInlineStart: R,
	insetInlineEnd: R,
	padding: R,
	paddingTop: R,
	paddingRight: R,
	paddingBottom: R,
	paddingLeft: R,
	paddingBlock: R,
	paddingBlockStart: R,
	paddingBlockEnd: R,
	paddingInline: R,
	paddingInlineStart: R,
	paddingInlineEnd: R,
	margin: R,
	marginTop: R,
	marginRight: R,
	marginBottom: R,
	marginLeft: R,
	marginBlock: R,
	marginBlockStart: R,
	marginBlockEnd: R,
	marginInline: R,
	marginInlineStart: R,
	marginInlineEnd: R,
	fontSize: R,
	backgroundPositionX: R,
	backgroundPositionY: R
}, cr, {
	zIndex: sr,
	fillOpacity: Wt,
	strokeOpacity: Wt,
	numOctaves: sr
}), H = [
	"transformPerspective",
	"x",
	"y",
	"z",
	"translateX",
	"translateY",
	"translateZ",
	"scale",
	"scaleX",
	"scaleY",
	"scaleZ",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skew",
	"skewX",
	"skewY"
], U = /* @__PURE__ */ new Set([...H, "pathRotation"]), ur = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, dr = {}, fr = (e, t, n = or(t, cr[e])) => (dr[e] || (dr[e] = (ur[e] || e) + "(")) + n + ")", pr = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function mr(e, t, n, r = H) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = or(s, lr[o]));
		pr(o, s) || (i += (i && " ") + fr(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + fr("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var hr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, gr = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ hr([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ hr([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ hr([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ hr([
		.33,
		1.53,
		.69,
		.99
	])
}, _r = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), vr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, yr = (e) => e.some((e) => typeof e == "string" && vr.test(e)), br = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), xr = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]), Sr = () => !A.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Cr(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !br(e);
}
function wr(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && _r.has(n));
	if (!s && !(n && xr.has(n))) return !1;
	let c = t?.owner?.current;
	return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : Sr() && (s || yr(o)) && !r && i !== "mirror" && a !== 0 && Cr(e, n === "transform");
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var Tr = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function Er(e, t) {
	let n = /* @__PURE__ */ ye(e);
	return () => Tr[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var Dr = /*@__PURE__*/ Er(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), Or = /* @__PURE__ */ new WeakMap(), kr = {}, Ar = /* @__PURE__ */ new Set(), jr = (e, t) => {
	t ? Ar.add(e) : Ar.delete(e), Ar.size;
}, Mr = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), Nr = (e) => e.size >= 6, Pr = () => Nr(W) || Nr(Mr), Fr = /* @__PURE__ */ new Set(), G = 1e3 / 60, Ir = G, Lr = 0, Rr = 0, K = 0, zr = 0, Br = 0, Vr = 0, Hr = 0, Ur, Wr = () => zr = performance.now(), Gr = 4, Kr = () => {
	let e = performance.now();
	if (!K || e - zr > 500) return Hr = 0;
	Vr += Math.max(e - Hr - Gr - 1, 0), Hr = e, setTimeout(Kr, Gr);
}, qr = {
	computer: 2e3,
	touch: 100,
	max: 500
}, Jr, Yr = () => typeof matchMedia < "u" && (Jr ||= matchMedia("(pointer:coarse)")).matches, Xr = (e) => Math.max(W.size, Mr.size) > e, Zr = () => Xr(Yr() ? qr.touch : qr.computer), Qr = (e) => Ir > G * e && Lr > (Xr(qr.max) && Yr() ? Xr(qr.max * 2) ? 1e400 : G : Math.max(G, Rr) / 4), $r = !1, ei = 0, ti = 0, ni = 30, ri = (e) => e.schedule(!0), ii = (e) => {
	$r = e, ei = 12, ti = 0, e ? (Fr.forEach(ri), Fr.clear()) : Ar.forEach(si);
}, ai = () => {
	let { timestamp: e } = N;
	if (K && e - K < 500 && (Ir += (Math.min(e - K, 100) - Ir) * .1, Lr += (Math.max(Vr - Br, 0) - Lr) * .1, Rr += (Br - Rr) * .1, G = Math.max(4, Math.min(G, Ir))), K = e, Vr = 0, Br = (zr = performance.now()) - e, !Ur && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		Ur = e.port2, e.port1.onmessage = () => {
			Br += performance.now() - zr, requestAnimationFrame(Wr);
		};
	}
	Hr || (Hr = zr, setTimeout(Kr, Gr)), Ur?.postMessage(0), ei && --ei || ($r ? Qr(1.1) ? ti = 0 : ++ti >= ni && (ni *= 2, ii(!1)) : Qr(1.25) ? ii(!0) : Ar.forEach(si));
}, oi = (e) => !!(kr.mark = ui) && Pr() && !$r && Zr() && !!Fr.add(e), si = (e) => e.isScrolling || oi(e) && e.demote(!0), ci = (e) => Fr.delete(e), li = () => {
	Mr = W, W = /* @__PURE__ */ new Map(), Mr.forEach((e, t) => e?.animation?.state === "running" && W.set(t, e)), Pr() && Zr() ? ai() : (ii(!0), $r = !1, ei = K = Lr = Rr = 0, Ir = G = 1e3 / 60, ni = 30), Mr.size ? F.postRender(li) : K = 0;
}, ui = (e, t) => {
	W.has(e) ? t && W.set(e, t) : (W.size || F.postRender(li), W.set(e, t));
}, di = {}, fi = 50, pi = 16, mi = 100, hi = /* @__PURE__ */ new WeakMap(), gi = (e, t) => {
	let n = hi.get(e);
	return n?.[0] !== t && hi.set(e, n = [t, tt(e, t + 1, 1)]), n[1];
}, _i = (e, t) => {
	if (/* @__PURE__ */ We(e)) return hr(e);
	let n = typeof e == "string" && gr[e];
	return n && n[0] !== "c" ? n : gi(qe(e), t);
}, vi = (e, t) => e - t, yi = (e) => e.motionValue.owner, bi = (e) => Or.get(e), xi = ({ state: e }) => e === "idle" || e === "finished", q = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), Si = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, J = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, Ci = (e) => {
	let t = "";
	for (let n in e) t += fr(n, e[n]) + " ";
	return t || "none";
}, wi = (e, t, n) => !!((e !== "pathRotation" && U.has(e) || n && e !== "transform" && _r.has(e)) && t?.owner?.current instanceof HTMLElement && Sr() && Dr());
function Ti(e) {
	let t = yi(e);
	return (J(t, "transform") || "none") === "none" && !J(t, "pathRotation") && !t.projection?.isProjecting() && Cr(e, !0);
}
function Ei(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d, type: f, delay: p } = o, m = me(2, fi, Math.ceil(r / 10)), { ease: h, times: g } = o, _ = g || qn(c), v;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || _.length !== c.length || _[0] || _[_.length - 1] !== 1 || _.some((e, t) => t && e <= _[t - 1])) return;
	if (f === V) h ??= "easeInOut", v = _.slice(1).map((e, t) => _i(/* @__PURE__ */ He(h) ? h[t] || "linear" : h, m));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		_ = [0, 1], v = [tt((i) => (parseFloat(e.sampleTime(p + i * r, !0)) - t) / n, m + 1, 1)];
	}
	let y = c, b = n + p / s, x = l ? i : a, S = l + 1, C = u === "reverse", w = () => {
		_.unshift(0), y = [y[0], ...y], v.unshift("linear");
	};
	if (t) {
		if (p) {
			let e = a / (p + a);
			_ = _.map((t) => 1 - e + t * e), w();
		}
		b = x = 0, S = s = 1;
	} else if (l && d) {
		let e = r / i, t = C ? (1 - e) / 2 : 0;
		_ = [..._.map((n) => t + n * e), 1], y = [...y, y[y.length - 1]], v.push("linear"), C && (w(), b -= t * i / s), S -= 1 - e - t;
	}
	return [
		b,
		x,
		S,
		l && C ? "alternate" : "normal",
		s,
		_,
		y,
		v
	];
}
var Di, Oi = 100, ki = (e) => {
	Di || queueMicrotask(() => {
		let e = Di;
		Di = void 0, e.forEach((e) => e());
	}), (Di ||= []).push(e);
};
function Ai(e) {
	let t = yi(e.options), n = bi(t.current) || ji(t);
	return n.tracks.add(e), n;
}
function ji(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = {}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c, l = () => se(!0), u = (e) => {
		clearTimeout(c), e === void 0 || (c = setTimeout(l, e));
	}, d, f, p, m = 0, h = 0, g = !1, _ = !1, v = !1, y = !1, b = -1e400, x = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, S = () => {
		let n = {}, r;
		for (let t of H) {
			let i = J(e, t);
			i !== void 0 && (r = n[t] = i);
		}
		o.forEach((n) => {
			let r = J(e, n);
			r !== void 0 && Ze(t, n, r);
		}), r !== void 0 && Ze(t, "transform", mr(n, {}));
	}, C = (e = !0) => {
		e && S(), clearTimeout(c), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, D.isScrolling = !1, jr(D, !1));
	}, w = (t) => {
		let s = {};
		r = {}, a = [];
		for (let e of n) {
			let { name: n } = e;
			s[n] = e, U.has(n) || (a.push(n), o.add(n), q(e) && (r[n] = e.sampleAt(t)));
		}
		return i = H.filter((n) => {
			let i = s[n];
			if (i && !q(i)) return !0;
			let a = r[n] = i ? i.sampleAt(t) : J(e, n);
			return a !== void 0 && !pr(n, a);
		}), s;
	}, T = () => {
		let e = i.length ? { transform: [] } : {};
		for (let t of a) e[t] = [];
		return e;
	}, ee = (e, n) => {
		let r = $e(t, e, n);
		return r.oncancel = () => f === r && E(), f || jr(D, !0), f = r;
	}, te = (e, t) => {
		let n = {}, o, s = [], c = i.concat(a), l = {};
		for (let r of c) {
			let i = e[r];
			if (!i || q(i)) continue;
			let a = Ei(i, t);
			if (!a) return;
			n[r] = a;
			let { curve: o } = i.options;
			o && !(l[o]?.[1] >= a[1]) && (l[o] = a);
		}
		for (let t in n) {
			let r = n[t], i = l[e[t].options.curve];
			if (i && (r[1] = i[1], r[7] = i[7]), o && (Math.abs(r[0] - o[0]) > 1 || Math.abs(r[1] - o[1]) > 1 || r[2] !== o[2] || r[3] !== o[3] || r[4] !== o[4])) return;
			o ||= r;
			for (let e of r[5]) s.includes(e) || s.push(e);
		}
		if (!o) return null;
		s.sort(vi);
		let u = [], d = T();
		for (let e = 0; e < s.length; e++) {
			let t = {}, i;
			for (let a of c) {
				let o = n[a], c = r[a];
				if (o) {
					let t = o[5], n = o[6], r = t.indexOf(s[e]), a = r >= 0;
					a || (r = t.findIndex((t) => t > s[e]) - 1), c = n[r];
					let l = c !== n[r + 1];
					if (!a && l) return;
					if (a && l && e < s.length - 1 && t[r + 1] === s[e + 1]) {
						let e = o[7][r];
						if (i && i !== e) return;
						i = e;
					}
				}
				d[a] ? d[a].push(c) : t[a] = c;
			}
			d.transform?.push(Ci(t)), e < s.length - 1 && u.push(i || "linear");
		}
		return [
			o[0],
			o[1],
			o[2],
			o[3],
			o[4],
			s,
			d,
			u
		];
	}, ne = (e, t) => {
		let o = 1e400, s = [], c = [];
		for (let e of n) {
			if (e.speed < 0) return;
			q(e) || (c.push(e), o = Math.min(o, Si(e)));
		}
		if (!(o < 1e400)) return;
		let l = o - t, u = Math.max(pi, l / fi);
		for (let e = t; e < o; e += u) s.push(e);
		s.push(o);
		for (let e of c) {
			let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
			if (!l || u !== "loop") continue;
			let d = n + c / r, f = i / r;
			for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
		}
		s.sort(vi);
		let d = (t, n) => {
			let i = e[t];
			return i && !q(i) ? i.sampleAt(n) : r[t];
		}, f = T();
		for (let e of s) {
			let t = {};
			for (let n of i) t[n] = d(n, e);
			f.transform?.push(Ci(t));
			for (let t of a) f[t].push(d(t, e));
		}
		return [
			t,
			l,
			1,
			"normal",
			1,
			s.map((e) => (e - t) / l),
			f
		];
	}, re = (e) => {
		s.clear();
		for (let t of n) s.set(t, [
			t.at(e),
			t.speed,
			q(t)
		]);
		let t = w(e), r = te(t);
		if (r === void 0 && (r = ne(t, e)), C(!1), r === null) return S(), !0;
		if (!r) return;
		let [i, a, o, c, f, p, g, _] = r, v = 0;
		if (o === 1 && f > 0) {
			let t = Object.values(g), r = (e) => t.map((t) => t[e]) + "", o = 0, s = p.length - 1;
			for (; o < s && r(o + 1) === r(o);) o++;
			for (; s > o && r(s - 1) === r(s);) s--;
			if (o < s) {
				let t = p[o], r = p[s] - t;
				i += t * a / f, v = (1 - p[s]) * a, a *= r, p = p.slice(o, s + 1).map((e) => (e - t) / r);
				for (let e in g) g[e] = g[e].slice(o, s + 1);
				_ &&= _.slice(o, s);
				let c = Math.floor((i - Oi) / Oi) * Oi - e;
				if (c > 0) return n.forEach((e) => e.sync()), u(d = c), !0;
			}
		}
		let y = null, b = !1;
		for (let e in g) {
			let t = g[e];
			t.some((e) => e !== t[0]) ? (y ||= {})[e] = t : b = !0;
		}
		b && S(), y && p.length > 2 && (y.offset = p, _?.some((e) => e !== "linear") && (y.easing = _)), m = i - e, h = a * o + v;
		let x = ee(y, {
			duration: a,
			iterations: o,
			direction: c,
			endDelay: v,
			easing: p.length > 2 ? "linear" : _?.[0] || "linear",
			fill: "both"
		});
		return f !== 1 && (x.playbackRate = f), x.startTime = P.now() + m, o < 1e400 && (x.onfinish = l), !0;
	}, ie = (e) => {
		s.clear();
		let t = te(w(P.now()), !0);
		if (C(!1), !t) return t === null ? S() : E(!0);
		let n = t[6];
		n.offset = t[5], n.easing = t[7];
		let r = ee(n, {
			duration: 1e3,
			fill: "both"
		});
		r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, D.isScrolling = !0, ci(D);
	}, ae = () => !n.size && (v = !0, ci(D), bi(t) === D && Or.delete(t), D.isJS || C(), !0), oe = () => {
		let t = P.now();
		if (D.isJS || (D.isFinishing = !0, n.forEach((n) => {
			if (n.state !== "running" || n.scrollTimeline) return;
			let { speed: i } = n;
			(i > 0 ? Si(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = J(e, n.name), s.has(n) || (g = !0));
		}), D.isFinishing = !1), _ = !1, v || (n.forEach((e) => xi(e) && n.delete(e)), ae())) return;
		let i = !1;
		for (let e of n) {
			let { scrollTimeline: t } = e;
			if (!e.canAccelerate || i !== !1 && t !== i) return E(!0);
			i = t;
		}
		if (!i && oi(D)) return E(!0);
		D.isJS && (D.isJS = !1, g = !0);
		let a = g, o = y;
		if (g = y = !1, i) return ie(i);
		if (a || !di.retime?.(n, s, f, d, m, h, u, t, o)) {
			if (o) {
				if (t - b < mi) return E();
				b = t;
			}
			if (!re(t)) return E(!0);
		} else if (d !== void 0 && !o) return;
		n.forEach((e) => q(e) && e.sync());
	}, se = (e, t) => {
		v || (g ||= e, y ||= !!t, _ || (_ = !0, N.isProcessing ? F.render(oe, !1, !0) : ki(oe)));
	}, E = (e) => {
		if (!(D.isJS || v)) return n.forEach((t) => {
			t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
		}), D.isJS = !0, s.clear(), C(), n.forEach((e) => xi(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
	}, D = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule: se,
		demote: E,
		scrollTime(e) {
			let t = !D.isJS && p?.effect?.getComputedTiming().progress;
			return typeof t == "number" ? t * e.iterationDuration * 1e3 : void 0;
		},
		release(e) {
			xi(e) && n.delete(e), ae() || se(!0);
		},
		check() {
			if (!D.isJS) {
				for (let t in r) if (J(e, t) !== r[t] && !x(t)) return se(!0, !0);
			}
		}
	};
	return Or.set(t, D), D;
}
// node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs
var Mi = class extends ar {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => Ii(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.isTransform && (this.canAccelerate = Ti(this.options)), Qn(this), this.parent.onTrackReady(this), this.isTransform && this.parent.state === "running" && Ni(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? Gi(this.parent, this, zi(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || Qn(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== At ? et(r.keyframes, r, t ? void 0 : r.finalKeyframe) : $n(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (qi(e, this), this.generator || Qn(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = Vi(this, ...t);
			n.playbackRate = e.playbackSpeed, Hi(e, n);
		} catch {}
	}
	sync() {
		let e = P.now(), t = this.sampleAt(e, !0);
		this.value.setWithVelocity(this.parent.holdTime === null ? this.sampleAt(e - 10, !0) : t, t, 10);
	}
	get grouped() {
		return this.parent;
	}
	liveValue() {
		return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(P.now()) : void 0;
	}
	get state() {
		return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
	}
	get startTime() {
		return this.parent.startTime;
	}
	get speed() {
		return this.parent.playbackSpeed;
	}
	set speed(e) {
		this.parent.speed = e;
	}
	complete() {
		this.isDone || (this.update(this.options.type === At ? this.sampleAt(P.now()) : Fi(this)), Pi(this));
	}
};
function Ni(e) {
	Ui(e.parent, P.now());
	let t = e.group = Ai(e);
	t.isJS || t.schedule(!1);
}
function Pi(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && ci(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && Ji(t);
}
function Fi(e) {
	let { options: t } = e;
	return et(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
function Ii(e) {
	e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), Qi(e), ra(e.parent, e));
}
var Li = {}, Ri = class extends ar {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new Mi(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		ir(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		Yi(this), this.options.autoplay === !1 ? Xi(this) : Zi(this, !1, !0), Y(this, (e) => Hi(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], oi(e))) return e.init();
		let r = Vi(e, t, n), { duration: i, iterations: a } = n[0];
		e.calculatedDuration = e.resolvedDuration = i, e.totalDuration = i * a, e.isReady = !0, e.resolver = void 0, this.onTrackReady(e), Hi(this, r);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		Ui(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = Ki(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = Gi(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			let _ = $n(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== At && (v = Fi(t)), t.update(v), b ? Pi(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		ta(this, "finished"), Ji(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || na(this, e);
		this.isStopped = !0, $i(this), this.state !== "idle" && (ta(this), Bi(this, "onStop")), ea(this);
	}
};
function zi(e, t) {
	return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function Bi(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
function Vi(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = Qe(t, c, {
		...n,
		delay: s
	});
	return X(e.native = l, e), l;
}
function Hi(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = Ui(e, P.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function Ui(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = tr(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function Y(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
var Wi = (e, t) => e.sampleTime(e.at(t), !1, !0);
function Gi(e, { calculatedDuration: t, options: n }, r, i = Ki(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function Ki(e) {
	return e.unfollow && /* @__PURE__ */ j(e.iterationDuration);
}
function qi(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	if (t.native = void 0, X(n), !t.isDone && e.startTime !== null) {
		let n = P.now(), i = e.playbackSpeed, a = e.state === "running" && i ? 10 : 0, o = Wi(t, n);
		r || aa(t, o), t.value.setWithVelocity(Wi(t, n - a * Math.sign(i)), o, a / Math.abs(i || 1));
	}
	r || n.cancel();
}
function Ji(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, ta(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function Yi(e) {
	let { driver: t = Lt, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), Bi(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function Xi(e) {
	e.state = "paused", e.updateTime(P.now()), e.holdTime = e.currentTime;
}
function Zi(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.isTransform || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? Ni(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function Qi(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function $i(e) {
	e.tracks.forEach(Qi);
}
function ea(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function ta(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function na(e, t) {
	if (t.pooled && ci(t), t.native) qi(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = P.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(Wi(t, n)));
	}
}
function ra(e, t) {
	na(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && ta(e);
}
function ia() {
	let e = this.track, t = Fi(e);
	X(this), e.options.pseudoElement || (e.update(t), aa(e, t), this.cancel()), Pi(e);
}
var aa = (e, t) => {
	let n = e.value.owner.current;
	n && Ze(n, e.name, t);
};
function X(e, t) {
	let n = e.track;
	n?.pooled && jr(n, !1), t?.pooled && jr(t, !0), e.track = t, e.onfinish = t ? ia : null;
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var oa = /* @__PURE__ */ Er(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Z = (e) => e * 180 / Math.PI, sa = (e) => la(Z(Math.atan2(e[1], e[0]))), ca = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: sa,
	rotateZ: sa,
	skewX: (e) => Z(Math.atan(e[1])),
	skewY: (e) => Z(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, la = (e) => (e %= 360, e < 0 && (e += 360), e), ua = sa, da = (e) => Math.hypot(e[0], e[1]), fa = (e) => Math.hypot(e[4], e[5]), pa = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: da,
	scaleY: fa,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (da(e) + fa(e)) / 2,
	rotateX: (e) => la(Z(Math.atan2(e[6], e[5]))),
	rotateY: (e) => la(Z(Math.atan2(-e[2], e[0]))),
	rotateZ: ua,
	rotate: ua,
	skewX: (e) => Z(Math.atan(e[4])),
	skewY: (e) => Z(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function ma(e) {
	return +!!e.includes("scale");
}
function ha(e, t) {
	if (!e || e === "none") return ma(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return ma(t);
	let r = (n[1] ? pa : ca)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var ga = !1, _a, va;
function ya(e) {
	ga = !0;
	try {
		e();
	} finally {
		ga = !1, _a = va = void 0;
	}
}
var ba = (e, t) => (ga && e === _a || (_a = e, va = getComputedStyle(e).transform || "none"), ha(va, t)), xa = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function Sa(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(Kt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!xa.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var Ca = /\b([a-z-]*)\(.*?\)/gu, wa = /* @__PURE__ */ Object.assign({}, B, { getAnimatableNone: (e) => {
	let t = e.match(Ca);
	return t ? t.map(Sa).join(" ") : e;
} }), Ta = /* @__PURE__ */ Object.assign({}, B, { getAnimatableNone: (e) => {
	let t = B.parse(e);
	return B.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), Ea, Da, Oa;
function ka(e, t) {
	return e === Ea && t === Da || (Oa = (e === "filter" || e === "WebkitFilter" ? wa : e === "mask" || e === "WebkitMask" ? Ta : B).getAnimatableNone(t), Ea = e, Da = t), Oa;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function Aa(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
var ja = (e) => e === Ut || e === R, Ma = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), Na = /* @__PURE__ */ H.filter((e) => !Ma.has(e));
function Pa(e) {
	let t = [];
	return Na.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = ma(n);
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var Fa = /* @__PURE__ */ new Set(["bottom", "right"]);
function Ia(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var La = ({ transform: e }) => ha(e, "x"), Ra = ({ transform: e }) => ha(e, "y"), za = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => Ia(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => Ia(e, i, "y", t, n, r),
	top: ({ top: e }) => parseFloat(e),
	left: ({ left: e }) => parseFloat(e),
	bottom: ({ top: e }, t) => {
		let { y: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	right: ({ left: e }, t) => {
		let { x: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	x: La,
	y: Ra,
	translateX: La,
	translateY: Ra
}, Q = /* @__PURE__ */ new Set(), Ba = !1, Va = !1, Ha = !1;
function Ua() {
	if (Va) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		Q.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), Fa.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = Pa(e);
			t.length && (r.set(e, t), e.render());
		}), e.forEach((e) => e.measureInitialState()), t.forEach((e) => {
			e.render();
			let t = r.get(e);
			t && t.forEach(([t, n]) => {
				e.getValue(t)?.set(n);
			});
		}), e.forEach((e) => e.measureEndState()), e.forEach((e) => {
			e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
		});
	}
	Va = !1, Ba = !1, Q.forEach((e) => e.complete(Ha)), Q.clear();
}
function Wa() {
	ya(() => Q.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (Va = !0);
	}));
}
function Ga() {
	Ha = !0, Wa(), Ua(), Ha = !1;
}
function Ka(e, t, n) {
	if (typeof e == "string") {
		if (ge(e) || ve(e)) return parseFloat(e);
		if (!B.test(e) && B.test(n)) return ka(t, n);
	}
	return e ?? void 0;
}
function qa(e, t, n, r) {
	e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
}
var Ja = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (Q.add(this), Ba || (Ba = !0, F.read(Wa), F.resolveKeyframes(Ua))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = Ka(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? qa(r, i, n, t) : r.set(i);
			}
		}
		Aa(e);
	}
	measureInitialState() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Q.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (Q.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
};
// node_modules/motion-dom/dist/es/animation/animate/attach-timeline.mjs
function Ya(e, t) {
	e.numPending && Ga();
	let n = t.timeline && oa(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && Qn(i))), a && n && (X(a), a.timeline = t.timeline, i.isScrolling = !0, t.onAttach?.(a)), i.isTransform && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var Xa = () => {
	Li.attach = Ya;
}, Za = (e, t, n, r, i, a, o, s, c) => {
	let l, u = 0, d;
	for (let r of e) {
		d = r;
		let e = t.get(r);
		if (!e) return !1;
		let [i, a, o] = e, c = r.at(s), f = q(r);
		if (o) {
			if (f && (c === i || !n)) continue;
			return !1;
		}
		let p = (c - i) / a, m = f ? 0 : r.speed / a;
		if (l === void 0) l = p, u = m;
		else if (Math.abs(p - l) > 1 || m !== u) return !1;
	}
	if (r !== void 0) {
		if (l === void 0 || c && u) return !1;
		if (o(), u < 0) o(d.at(s) / -d.speed + 16);
		else if (u) {
			let e = (r - l) / u;
			if (e < 1) return !1;
			o(e);
		}
		return !0;
	}
	if (l === void 0 || !n) return !0;
	let f = l - i;
	return f < 0 && (c || i <= 0) || f >= a ? !1 : (u ? n.updatePlaybackRate && n.playState === "running" && Math.abs(Number(n.currentTime) - f) < 20 ? n.playbackRate !== u && n.updatePlaybackRate(u) : (n.playbackRate !== u && (n.playbackRate = u), n.startTime = s - f / u) : (n.startTime = null, n.currentTime = f), !0);
};
// node_modules/motion-dom/dist/es/animation/playback.mjs
function Qa(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function $a(e, t, n) {
	Qa(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), Y(e, (n, r) => {
		X(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && Zi(e, !0);
}
var eo = {
	get duration() {
		return this.numPending && Ga(), /* @__PURE__ */ M(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && Ga();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ M(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && Qa(this), this.isCancelled = !1, Yi(this), Y(this, (e, t) => {
			X(e, t), e.play();
		}), Zi(this, !1, !0));
	},
	pause() {
		Xi(this), Y(this, (e) => Hi(this, e)), Zi(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), Y(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), ta(this), Bi(this, "onCancel"), $i(this), this.isCancelling = !1, Y(this, (e) => {
			X(e), e.cancel();
		}, !0), ea(this);
	},
	get time() {
		return this.isOffloaded && this.tick(P.now()), /* @__PURE__ */ M(this.currentTime);
	},
	set time(e) {
		$a(this, /* @__PURE__ */ j(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(P.now()), this.playbackSpeed = e, t && $a(this, this.currentTime), Y(this, (t) => t.playbackRate = e), Zi(this);
	},
	attachTimeline(e) {
		return Li.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, to = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || Ga(), /* @__PURE__ */ M(this.calculatedDuration);
	},
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ M(this.options.delay || 0);
	},
	get time() {
		return this.parent.time;
	},
	set time(e) {
		this.parent.time = e;
	},
	play() {
		this.parent.play();
	},
	pause() {
		this.parent.pause();
	},
	cancel() {
		this.parent.cancel();
	},
	attachTimeline(e) {
		return this.parent.attachTimeline(e);
	}
}, no = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, ro, io = () => {
	ro || (ro = !0, no(Ri.prototype, eo), no(Mi.prototype, to), di.retime = Za);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function ao(e, t) {
	if (e) return typeof e == "function" ? Dr() ? tt(e, t) : "ease-out" : /* @__PURE__ */ We(e) ? hr(e) : Array.isArray(e) ? e.map((e) => ao(e, t) || gr.easeOut) : gr[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function oo(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/index.mjs
var so = 30, co = (e) => !isNaN(parseFloat(e)), lo = { current: void 0 }, uo = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = P.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = co(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && Ee(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new Ce())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new Ce());
			this.changeSubscriber &&= (n.add(this.changeSubscriber), void 0), n.add(e);
		}
	}
	removeChangeSubscriber(e) {
		this.changeSubscriber === e ? this.changeSubscriber = void 0 : this.events?.change?.remove(e), this.stopIfUnobserved();
	}
	stopIfUnobserved() {
		F.read(() => {
			!this.changeSubscriber && !this.events?.change?.getSize() && this.stop();
		});
	}
	clearListeners() {
		this.changeSubscriber = void 0;
		for (let e in this.events) this.events[e].clear();
	}
	attach(e, t) {
		this.passiveEffect = e, this.stopPassiveEffect = t;
	}
	set(e) {
		this.passiveEffect ? this.passiveEffect(e, this.boundUpdateAndNotify ||= (e) => this.updateAndNotify(e)) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		t && (this.updatedAt = P.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
	}
	dirty() {
		let { current: e, changeSubscriber: t } = this;
		t ? t(e) : this.events?.change?.notify(e);
	}
	addDependent(e) {
		(this.dependents ||= /* @__PURE__ */ new Set()).add(e);
	}
	removeDependent(e) {
		this.dependents?.delete(e);
	}
	updateAndNotify(e) {
		let t = P.now(), n = this.prev = this.current;
		if (this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = co(e)), e !== n && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
	}
	get() {
		lo.current?.push(this);
		let e = this.animation?.liveValue?.();
		return e === void 0 ? this.current : e;
	}
	getCurrent() {
		return this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		let e = P.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > so) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, so), { current: n, prevFrameValue: r } = this;
		return /* @__PURE__ */ we(typeof n == "number" && typeof r == "number" ? n - r : parseFloat(n) - parseFloat(r), t);
	}
	start(e) {
		return new Promise((t) => this.run(e, t));
	}
	run(e, t) {
		this.stop(), this.hasAnimated = !0;
		let n = !1, r;
		r = e(() => {
			n = !0, this.events?.animationComplete?.notify(), this.animation === r && (this.animation = void 0), t?.();
		}), n || (this.animation = r), this.events?.animationStart?.notify();
	}
	stop() {
		this.animation && (this.animation.stop(), this.events?.animationCancel?.notify()), this.animation = void 0;
	}
	isAnimating() {
		return !!this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events?.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
	}
};
function fo(e, t) {
	return new uo(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var po = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (B.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function mo(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function ho(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = po(i, t), s = po(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && O(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : mo(e) || (n === "spring" || oo(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var go = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, _o = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), vo = {
	type: "keyframes",
	duration: .8
}, yo = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, bo = (e, { keyframes: t }) => t.length > 2 ? vo : U.has(e) ? e.startsWith("scale") ? _o(t[1]) : go : yo;
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function xo(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function So(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : xo(n, e);
}
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
var Co = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed",
	"out",
	"mixer"
]);
function wo(e) {
	for (let t in e) if (!Co.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function To(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs
function Eo(e) {
	e.autoplay ??= !0, e.delay ??= 0, e.type ??= "keyframes", e.repeat ??= 0, e.repeatDelay ??= 0, e.repeatType ??= "loop";
}
// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
function Do(e, t) {
	if (e === t) return !0;
	let n = 0;
	for (let r in e) {
		if (r !== "delay" && r !== "times" && !Oo(e[r], t[r])) return !1;
		n++;
	}
	for (let e in t) n--;
	return n === 0;
}
var Oo = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function ko(e, t, n, r) {
	let i = {
		ease: "easeOut",
		...t,
		name: e,
		element: r,
		hasOnUpdate: !!t.onUpdate
	};
	i.onUpdate = i.onComplete = i.velocity = void 0, wo(t) || Object.assign(i, bo(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ j(i.duration), i.repeatDelay &&= /* @__PURE__ */ j(i.repeatDelay);
	let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(A.instantAnimations || A.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
	return (a || o) && To(i), i.allowFlatten = !t.type && !t.ease, Eo(i), {
		transition: t,
		base: i,
		isInstant: a,
		isSkipped: o,
		isLong: n.length > 2,
		target: n[1]
	};
}
function Ao(e) {
	if (!("ease" in e)) {
		let { ease: t } = e.base;
		e.ease = /* @__PURE__ */ He(t) ? t : qe(t);
	}
	return e.ease;
}
function jo(e, t, n, r, i) {
	let a = e.plans ||= {}, o = a[t];
	return o && Do(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = ko(t, n, r, i)), o;
}
function Mo(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (oo(n)) Dr() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== V) return !1;
	let s = ao(t === "anticipate" || t === "backInOut" || t === "circInOut" ? qe(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function No(e, t) {
	let n = [...e];
	if (n[0] === null) {
		let e = t.get();
		n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
	}
	return Aa(n), n;
}
function Po(e, t) {
	let { keyframes: n } = e, r = Math.abs(parseFloat(n[1]) - parseFloat(n[0])) || 100, i = [
		e.stiffness,
		e.damping,
		e.mass,
		e.duration,
		e.bounce,
		e.visualDuration,
		e.restDelta,
		e.restSpeed
	] + "", a = i + r;
	if (!t[a]) {
		let n = it(e, r, kt);
		t[a] = {
			ease: n.ease,
			duration: /* @__PURE__ */ j(n.duration),
			type: V,
			curve: i
		};
	}
	Object.assign(e, t[a]);
}
function Fo(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = ho(r, s, c, l);
		if (d || ((A.instantAnimations || !u) && e.update(et(r, a, o)), r[0] = r[r.length - 1], To(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && Po(a, i), d && !e.isTransform && wr(a)) {
			Zn(a);
			let { plan: r } = e, i = a.type === V ? r.waapi ??= Mo(a, r.base.ease) : Mo(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || Ja);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(No(a.keyframes, n));
}
var Io = (e, t, n, r, i, a, o, s) => (c) => {
	let l = So(i, t) || {}, u = Array.isArray(r) ? r : [null, r], d = jo(e, t, l, u, a), { base: f } = d, p = d.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ j(l.delay || i.delay || 0));
	if (f.from !== void 0 && (u[0] = f.from), (d.isSkipped || d.isInstant && !p) && !s && n.get() !== void 0) {
		let e = et(u, l);
		if (e !== void 0) {
			F.update(() => {
				n.set(e), l.onUpdate?.(e), c(), l.onComplete?.();
			});
			return;
		}
	}
	let m = "velocity" in l ? l.velocity : n.getVelocity(), h = wi(t, n, o);
	process.env.NODE_ENV !== "production" && rr() && io();
	let g = e.animation ||= new Ri(f.driver), _ = g.options;
	f.autoplay === !1 && (_.autoplay = !1), _.startTime ??= f.startTime, (s || f.isSync) && (a = void 0);
	let v = {
		...f,
		element: a,
		ease: h ? f.ease : Ao(d),
		keyframes: u,
		times: l.times,
		delay: p,
		velocity: m,
		motionValue: n
	}, { type: y } = v, b = h && (y === "spring" || y === kt) && !m && (e.springs ||= {}), x = g.add(v, n, d, c);
	return x.isTransform = h, Fo(x, g, n, a, b), x;
}, Lo = (e, t, n, r = {}, i, a) => (o) => {
	let s = {}, c = Io(s, e, t, n, r, i, !1, a)(o);
	return s.animation?.start(), c;
}, Ro = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function zo(e) {
	let t = Ro.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var Bo = 4;
function Vo(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && k(n <= Bo, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = zo(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return ge(e) ? parseFloat(e) : e;
	}
	return zt(i) ? Vo(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var Ho = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...H
]), Uo = (e) => !!(e && e.getVelocity), Wo = {
	test: (e) => e === "auto",
	parse: (e) => e
}, Go = (e) => (t) => t.test(e), Ko = [
	Ut,
	R,
	rn,
	L,
	on,
	an,
	Wo
], qo = (e) => Ko.find(Go(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function Jo(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || ve(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Yo = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function Xo(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !Yo.has(t) && vn(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = ka(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var Zo = class extends Ja {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i, !0);
	}
	scheduleResolve() {
		if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement)) return this.complete();
		super.scheduleResolve();
	}
	canReadNow() {
		let { unresolvedKeyframes: e, element: t, motionValue: n } = this, r = e[0] ?? n?.get();
		if (!t?.current || r === void 0) return !1;
		for (let t = 0; t < e.length; t++) if (Vt(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), zt(r))) {
				let i = Vo(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !Ho.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = qo(r), o = qo(i);
		if (Vt(r) !== Vt(i) && za[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (ja(a) && ja(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else za[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || Jo(e[t])) && n.push(t);
		n.length && Xo(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return za[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
	}
	measureInitialState() {
		let { element: e, unresolvedKeyframes: t, name: n } = this;
		if (!e?.current) return;
		n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), t[0] = this.measuredOrigin;
		let r = t[t.length - 1];
		r !== void 0 && this.motionValue?.jump(r, !1);
	}
	measureEndState() {
		let { element: e, unresolvedKeyframes: t } = this;
		if (!e?.current) return;
		this.motionValue?.jump(this.measuredOrigin, !1);
		let n = t.length - 1, r = t[n];
		t[n] = this.measure(), r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r), this.resolveNoneKeyframes();
	}
};
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function Qo(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ Se(0, t, r);
		e.push(On(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var $o = [];
function es(e) {
	process.env.NODE_ENV !== "production" && k(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), ts(e), $o.unshift(e);
}
function ts(e) {
	pe($o, e);
}
function ns(e) {
	return $o.find((t) => t.test(e));
}
function rs(e, t, n = {}, r, i) {
	io();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= U.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? F.update(() => f.set(s)) : (f.run(Io(c, i, f, s, l && Ho.has(i) ? { type: !1 } : n, r, u)), f.animation && a.push(f.animation), d && !(U.has(i) || _r.has(i) || i.startsWith("origin") || i.startsWith("transition")) && ui(r.current, f));
	}
	i || c.animation?.start();
	let { transitionEnd: f } = t;
	if (f) {
		let t = () => F.update(() => {
			for (let t in f) e(t).set(f[t]);
		});
		a.length ? Promise.all(a).then(t) : t();
	}
	return a;
}
function is(e, t, n, r, i) {
	return rs((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = os(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && k(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}
var as = (e, t, n, r, i, a) => is(e.node(t), n, r, i, a);
function os(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/motion-dom/dist/es/render/store.mjs
var ss = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function cs(e) {
	return _e(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function ls(e) {
	return _e(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var $ = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function us(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : $.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var ds = () => ({
	min: 0,
	max: 0
}), fs = () => ({
	x: ds(),
	y: ds()
}), ps = {}, ms = /* @__PURE__ */ new Map();
function hs(e) {
	let t = ms.get(e);
	if (!t) {
		let n = {
			nodes: [],
			flush: () => {
				let { nodes: t } = n;
				n.nodes = [];
				for (let e = 0; e < t.length; e++) t[e].flush();
				n.nodes.length && e(n.flush);
			}
		};
		ms.set(e, t = n);
	}
	return t;
}
var gs = class {
	constructor(e = F.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = hs(e);
	}
	set(e, t, n) {
		this.unbind(e);
		let { latestValues: r, isSync: i, onChange: a } = this, o = {
			render: n,
			value: t,
			onChange: void 0
		};
		if (this.bindings[e] = o, t) {
			this.values.set(e, t);
			let s = t.get();
			s !== void 0 && (r[e] = s, n && !this.isSilent && this.schedule(n)), t.addChangeSubscriber(o.onChange = (t) => {
				i && N.isProcessing ? n?.(t) : (r[e] = t, a?.call(this, e), n && this.schedule(n));
			});
		} else n && this.schedule(n);
		return () => {
			this.bindings[e] === o && (this.unbind(e), this.values.delete(e));
		};
	}
	unbind(e) {
		let t = this.bindings[e];
		if (!t) return;
		let { render: n } = t;
		if (this.stop(t), n) {
			if (n.shared) this.schedule(n);
			else {
				let { pending: e } = this;
				for (let t = 0; t < this.numPending; t++) e[t] === n && (e[t] = e[--this.numPending]);
			}
		}
		this.bindings[e] = void 0;
	}
	stop({ value: e, onChange: t, stop: n }) {
		t && e.removeChangeSubscriber(t), n?.();
	}
	bindValue(e, t) {
		this.bind ? this.bind(this.current, this, e, t) : this.set(e, t);
	}
	addValue(e, t) {
		if (t === this.values.get(e)) return;
		if (this.current) return this.bindValue(e, t);
		this.unbind(e), this.values.set(e, t);
		let n = t.get();
		n !== void 0 && (this.latestValues[e] = n);
	}
	removeValue(e) {
		this.unbind(e), this.values.delete(e), delete this.latestValues[e];
	}
	getValue(e, t) {
		let n = this.values.get(e);
		return !n && t !== void 0 && (n = fo(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
	}
	readValue(e, t) {
		return this.latestValues[e] ?? (this.current && this.read?.(this.current, e, t));
	}
	queue(e) {
		let { pending: t, numPending: n } = this;
		for (let r = 0; r < n; r++) if (t[r] === e) return;
		t[this.numPending++] = e;
	}
	requestFlush() {
		if (this.isScheduled) return;
		this.isScheduled = !0;
		let { batch: e } = this;
		e.nodes.length || this.step(e.flush, !1, !0), e.nodes.push(this);
	}
	schedule(e) {
		this.requestFlush(), this.queue(e);
	}
	flush() {
		this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
		let { pending: e, numPending: t } = this;
		this.numPending = 0;
		for (let n = 0; n < t; n++) e[n]();
	}
	queueAll(e) {
		let { bindings: t, latestValues: n } = this;
		for (let r in t) {
			let i = t[r]?.render;
			i && n[r] !== void 0 && (!e || e(r)) && this.queue(i);
		}
	}
	render() {
		this.current && (this.isAllPending = !0, this.flush());
	}
	measureViewportBox() {
		return fs();
	}
	getProps() {
		return ps;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function _s(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new gs(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
	};
	return Object.assign((t, n) => {
		let r = s(t), i = [];
		for (let a in n) i.push(e(t, r, a, n[a]));
		return () => {
			for (let e of i) e();
		};
	}, i, {
		get: (e, t) => o(e)?.getValue(t),
		flush: (e) => o(e)?.flush(),
		state: o,
		node: s
	});
}
// node_modules/motion-dom/dist/es/effects/style/index.mjs
var vs = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
}, ys = (e, t) => or(e.latestValues[t], lr[t]), bs = {}, xs = (e, t, n) => {
	let r = vs(t, "transform", () => {
		let n = [], r = (e) => t.values?.get(e)?.isAnimating(), i = t.scheduleRender ? void 0 : n, { style: a } = e, o = e.ownerSVGElement !== void 0 && e.tagName !== "svg", s = () => {
			Or.get(e)?.check();
			let { latestValues: c } = t;
			if (c.transform) return;
			let { transformTemplate: l } = t.getProps(), u = mr(c, l ? {} : bs, l, i), d = u === "none" && a.transform && a.transform !== "none" && n.some(r);
			a.transform = d ? "translateX(0px)" : u, d && t.schedule?.(s), o && (a.transformOrigin ||= "50% 50%", a.transformBox ||= c.transformBox || t.getProps().style?.transformBox || "fill-box");
		};
		return Object.assign(s, { keys: n });
	}), { keys: i } = r;
	return n && !i.includes(n) && i.splice(0, i.length, ...H.filter((e) => e === n || i.includes(e))), r;
}, Ss = (e, t, n) => U.has(n) ? xs(e, t, n) : n.startsWith("origin") ? vs(t, "origin", () => () => {
	e.style.transformOrigin = `${ys(t, "originX") ?? "50%"} ${ys(t, "originY") ?? "50%"} ${ys(t, "originZ") ?? 0}`;
}) : Cs(e, t, n), Cs = (e, t, n) => {
	let r = _r.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && kr.mark?.(e, r);
		}
		Ze(e, n, ys(t, n));
	};
}, ws = (e, t, n, r) => t.set(n, r, Ss(e, t, n)), Ts = (e) => cs(e) || ls(e), Es = (e, t) => {
	if (U.has(t)) return ba(e, t);
	let n = getComputedStyle(e), r = Xe(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, Ds = /*@__PURE__*/ _s(ws, { nodes: ss });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function Os(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ks = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
// node_modules/motion-dom/dist/es/effects/attr/index.mjs
function As(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var js = (e, { latestValues: t }, n, r = n) => {
	let i = As(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = Os(r));
	let a = lr[n] || lr[r];
	return i ? () => {
		e[r] = or(t[n], lr[n]);
	} : () => {
		let i = or(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, Ms = (e) => U.has(e) || e.startsWith("origin") || Xe(e), Ns = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !U.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : vs(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? js(e, t, n, Ls(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (Ms(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? Ss : js)(e, t, n);
}, Ps = (e, t, n, r) => t.set(n, r, Ns(e, t, n)), Fs = (e, t) => U.has(t) ? lr[t]?.default || 0 : Xe(t) || ks.includes(t) ? Es(e, t) || e.getAttribute(Os(t)) || 0 : (t = Ls(t), e.getAttribute(Os(t)) ?? e.getAttribute(t) ?? void 0), Is = /*@__PURE__*/ _s(Ps, { nodes: ss });
function Ls(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function Rs({ top: e, left: t, right: n, bottom: r }) {
	return {
		x: {
			min: t,
			max: n
		},
		y: {
			min: e,
			max: r
		}
	};
}
function zs(e, t) {
	if (!t) return e;
	let n = t({
		x: e.left,
		y: e.top
	}), r = t({
		x: e.right,
		y: e.bottom
	});
	return {
		top: n.y,
		left: n.x,
		bottom: r.y,
		right: r.x
	};
}
// node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs
function Bs(e, t) {
	return Rs(zs(e.getBoundingClientRect(), t));
}
var Vs = (Object.assign(Ds, {
	test: Ts,
	read: Es
}), Object.assign(Is, {
	test: ls,
	read: Fs
}), [Ds, Is]);
function Hs() {
	return Bs(this.current);
}
function Us(e) {
	let t = Vs[+!!ls(e)], n = ss.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = Zo, n.measureViewportBox = Hs, n.read ||= t.read), n;
}
function Ws(e, t, n, r = Us(e), i) {
	return $.current?.track(e), rs((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var Gs = /*@__PURE__*/ _s((e, t, n, r) => t.set(n, r, (t = r.get()) => {
	e[n] = t;
}), {
	test: (e) => _e(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	},
	sync: !0
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function Ks(e, t, n) {
	io();
	let r = Uo(e) ? e : fo(e);
	return r.run(Lo("", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function qs(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function Js(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && qs(t) ? us(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function Ys(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function Xs(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function Zs(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : Xs(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function Qs(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (pe(e, i), r--);
	}
}
function $s(e, t, n, r, i, a) {
	let o = ec.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && Qs(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = On(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ Ue(n, s)
		});
	}
	ec.set(e, o);
}
var ec = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function tc(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function nc(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var rc = "easeInOut", ic = 20;
function ac(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : Zs(f, e, d, u);
		for (let n = 0; n < e.length; n++) {
			let h = e[n];
			if (typeof h == "string") {
				u.set(h, f);
				continue;
			}
			if (!Array.isArray(h)) {
				let e = h.at === void 0 ? f : s(h.at);
				"sequence" in h ? (d = f = e, f = m(h.sequence, e), d = e, a = Math.max(a, f)) : u.set(h.name, e);
				continue;
			}
			let [g, _, v = {}] = h;
			v.at !== void 0 && (f = s(v.at));
			let y = 0, b = (e, n, r, a = 0, s = 0) => {
				let c = cc(e), { delay: l = 0, times: u = qn(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: g = 0, ..._ } = n, { ease: v = t.ease || "easeOut", duration: b } = n;
				r.mixer ||= n.mixer;
				let x = typeof l == "function" ? l(a, s) : l, S = c.length, C = oo(d) ? d : i?.[d || "keyframes"];
				if (S <= 2 && C) {
					let e = 100;
					if (S === 2 && dc(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						..._
					};
					b !== void 0 && (n.duration = /* @__PURE__ */ j(b));
					let r = it(n, e, C);
					v = r.ease, b = r.duration;
				}
				b ??= o;
				let w = f + x;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let T = u.length - c.length;
				if (T > 0 && Qo(u, T), c.length === 1 && c.unshift(null), m && typeof process < "u" && process.env.NODE_ENV !== "production" && O(m < ic, `Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${ic} or apply repeat at the sequence level instead.`), m && m < ic) {
					let e = b > 0 ? g / b : 0;
					b = Ys(b, m, g);
					let t = [...c], n = [...u];
					v = Array.isArray(v) ? [...v] : [v];
					let r = [...v], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ je(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), v.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), v.push(e === 0 ? "linear" : /* @__PURE__ */ Ue(f, e - 1));
					}
					tc(u, m, e);
				}
				let ee = w + b;
				$s(r, c, v, u, w, ee), y = Math.max(x + b, y), p = Math.max(ee, p);
			};
			if (Uo(g)) {
				let e = oc(g, c);
				b(_, v, sc("default", e));
			} else {
				let e = Js(g, _, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					_ = _, v = v;
					let r = oc(e[n], c);
					for (let e in _) b(_[e], lc(v, e), sc(e, r), n, t);
				}
			}
			d = f, f += y, a = Math.max(a, f);
		}
		return a;
	};
	m(e, 0), a && (a.duration = p, a.labels = u);
	let { type: h, ...g } = t;
	return c.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(nc);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ Se(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(rc)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
				keyframes: {},
				transition: {}
			});
			let u = s.get(r);
			u.keyframes[i] = o, u.transition[i] = {
				...g,
				duration: p,
				ease: l,
				times: c,
				mixer: a.mixer || t.mixer,
				...n
			};
		}
	}), s;
}
function oc(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function sc(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function cc(e) {
	return Array.isArray(e) ? e : [e];
}
function lc(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var uc = (e) => typeof e == "number", dc = (e) => e.every(uc);
// node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function fc(e, t) {
	return Uo(e) || typeof e == "number" || typeof e == "string" && !qs(t);
}
function pc(e, t, n, r, i) {
	let a = [];
	if (fc(e, t)) a.push(Ks(e, qs(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = Js(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && k(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(...Ws(r, t, i, void 0, c)) : a.push(...as(ns(r) ?? Gs, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function mc(e, t, n, r) {
	let i = [], a = ac(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = fo(0);
			return n.on("change", t), e.length === 1 ? [n, [0, 1]] : e.length === 2 ? [
				n,
				[0, 1],
				e[1]
			] : [
				n,
				e[1],
				e[2]
			];
		}
		return e;
	}), t, n, { spring: kt }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...pc(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var hc = 0;
function gc({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function _c(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var vc = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function yc(e) {
	e.pause(), e.time = 0, e.stop();
}
var bc = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = $.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, io(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new de(n), this.watch()) : (this.invalidate(), this.flush());
	}
	add(t, n) {
		return t instanceof e && t.adopt(this), this.push({
			item: t,
			at: n
		});
	}
	call(e, t) {
		return this.push({
			item: e,
			at: t,
			marker: {
				name: "_m" + hc++,
				time: 0,
				callback: e
			}
		});
	}
	addPause(e, t) {
		return this.push({
			item: t || {},
			at: e,
			marker: {
				name: "_m" + hc++,
				time: 0,
				callback: t,
				pause: !0
			}
		});
	}
	move(e, t) {
		return this.entries.forEach((n) => {
			n.item === e && (n.at = t);
		}), this.invalidate();
	}
	remove(t) {
		return t instanceof e && (t.parent = void 0), this.entries = this.entries.filter((e) => e.item !== t), this.invalidate();
	}
	clear() {
		return this.entries = [], this.invalidate();
	}
	getLabelTime(e) {
		return this.flush(), this.labels.get(e);
	}
	seek(e) {
		return this.time = this.resolve(e), this;
	}
	playTo(e) {
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = gc(this.options, n, r), a = gc(this.options, n, t, i)[1], o = Math.abs(this.speed);
		return this.speed = a < r ? -o : o, this.stopAt = t, this.clock || this.invalidate(), this.play(), this;
	}
	reverse() {
		return this.speed = -this.speed, this.play(), this;
	}
	get progress() {
		return this.duration ? this.time / this.duration : 0;
	}
	set progress(e) {
		this.time = e * this.duration;
	}
	get time() {
		return this.active()?.time ?? 0;
	}
	set time(e) {
		this.flush(), this.prevTime = e, this.group && (this.group.time = e), this.repeatIndex = this.currentRepeat();
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		this.playbackSpeed = e, this.group && (this.group.speed = e);
	}
	get duration() {
		return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
	}
	get iterationDuration() {
		return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
	}
	get state() {
		return this.active()?.state ?? "idle";
	}
	get startTime() {
		return this.active()?.startTime ?? null;
	}
	play() {
		this.flush(), this.isPaused = !1, this.group?.play(), this.isDone && (this.newFinished(), this.watch());
	}
	pause() {
		this.flush(), this.isPaused = !0, this.group?.pause();
	}
	cancel() {
		this.flush(), this.group?.cancel();
	}
	complete() {
		this.flush(), this.group?.complete();
	}
	attachTimeline(e) {
		return Xa(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
			this.scrollTimeline = void 0, this.detachScroll?.();
		};
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
	active() {
		return this.flush(), this.group?.animations.length ? this.group : void 0;
	}
	push(e) {
		return this.entries.push(e), this.invalidate();
	}
	invalidate() {
		return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
	}
	flush() {
		this.isDirty && !this.parent && !this.isKilled && this.build();
	}
	adopt(e) {
		this.group &&= (yc(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, yc(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = $.current;
		$.current = this.motionScope;
		let h;
		try {
			h = mc(this.toSequence(f), {
				defaultTransition: r,
				...d
			}, l, p);
		} finally {
			$.current = m;
		}
		let g = p.labels, _ = d.duration ?? p.duration, v = p.duration ? _ / p.duration : 1;
		if (g.forEach((e, t) => g.set(t, e * v)), this.markers = [], f.forEach((e, t) => {
			e.time = g.get(t), g.delete(t), _ = Math.max(_, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = g, this.totalDuration = _, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = fo(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = Ks(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new de(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = gc(this.options, e, n);
		n > b && (n = gc(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), vc(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? vc(n, r) : r === void 0 ? n : Array.isArray(n) ? _c(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : Xs(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return gc(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
	}
	onClock(e) {
		let t = this.prevTime;
		if (this.prevTime = e, this.isRebuilding) return;
		let { onUpdate: n, onRepeat: r, repeatType: i = "loop" } = this.options;
		n?.(e);
		let a = this.currentRepeat(), o = a > this.repeatIndex ? 1 : -1;
		for (; a !== this.repeatIndex;) {
			let e = this.speed > 0 == (i === "loop" || !(this.repeatIndex % 2)), n = e ? this.totalDuration : 0;
			if (this.cross(t, n)) return;
			this.repeatIndex += o, r?.(), t = i === "loop" ? e ? -1 : 1e400 : n;
		}
		this.cross(t, e);
	}
	cross(e, t) {
		if (e === t) return;
		let n = t > e, r = (r) => n ? r > e && r <= t : r < e && r >= t, i = n ? this.markers : [...this.markers].reverse();
		for (let e of i) if (r(e.time) && (e.callback?.(n ? 1 : -1), e.pause)) return this.pauseAt(e.time);
		if (this.stopAt !== void 0 && r(this.stopAt)) return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
	}
	pauseAt(e) {
		return this.pause(), this.time = gc(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
	}
	watch() {
		let e = this.group;
		e.finished.then(() => {
			if (e !== this.group || this.isDone) return;
			this.isDone = !0;
			let { onComplete: t, onReverseComplete: n } = this.options, r = this.speed < 0 && n || t, i = this.resolveFinished;
			r?.(), i();
		});
	}
	newFinished() {
		this.isDone = !1, this.finished = new Promise((e) => {
			this.resolveFinished = e;
		});
		let { scope: e } = this.options, t = this.motionScope?.add(() => {
			this.isKilled = !0, this.stop();
		});
		e?.animations.push(this), this.finished.then(() => {
			t?.(), e && pe(e.animations, this);
		});
	}
};
// node_modules/framer-motion/dist/es/animation/animate/index.mjs
function xc(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function Sc(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = $.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (xc(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new bc(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new bc([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
				u || (() => {}),
				Array.isArray(i) ? i : [e, i],
				{
					...l,
					onUpdate: void 0
				}
			] : [
				e,
				i,
				l
			]], {
				...s,
				onComplete: n,
				scope: t
			}, pc(e, i, l, t));
		}
		return c;
	}
	return i;
}
var Cc = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Sc(), {
	addEffect: es,
	removeEffect: ts
}), wc = class {
	#e;
	#t = {};
	#n = 0;
	#r = 0;
	#i = (e) => e;
	#a = 0;
	#o = !1;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f = !1;
	constructor(e) {
		this.#e = e;
	}
	to(e, t) {
		return this.#t = e, this.#n = Math.max(t, 0) / 1e3, this;
	}
	onUpdate(e) {
		return this.#s = e, this;
	}
	onComplete(e) {
		return this.#c = e, this;
	}
	easing(e) {
		return this.#i = e, this;
	}
	delay(e) {
		return this.#r = e / 1e3, this;
	}
	repeat(e) {
		return this.#a = e, this;
	}
	yoyo(e) {
		return this.#o = e, this;
	}
	chain(e) {
		return this.#l = e, this;
	}
	onStart(e) {
		return this.#u = e, this;
	}
	start() {
		if (this.#d) return this;
		this.#u?.();
		let e = {};
		for (let t of Object.keys(this.#t)) e[t] = this.#e[t];
		return this.#d = Cc(e, this.#t, {
			duration: this.#n,
			delay: this.#r,
			ease: this.#i,
			repeat: this.#a,
			...this.#o ? { repeatType: "reverse" } : {},
			reduceMotion: !1,
			onUpdate: () => {
				this.#f || (Object.assign(this.#e, e), this.#s?.(this.#e));
			},
			onComplete: () => this.#p()
		}), this;
	}
	#p() {
		this.#f || (Object.assign(this.#e, this.#t), this.#s?.(this.#e), this.#f = !0, this.#c?.(), this.#l?.start());
	}
	kill() {
		let e = this;
		for (; e;) e.#d?.stop(), e.#f = !0, e = e.#l;
	}
	pause() {
		return this.#d?.pause(), this;
	}
	resume() {
		return this.#d?.play(), this;
	}
}, Tc = {
	width: /(?:^|;)\s*width\s*:\s*([\d.]+)px/i,
	height: /(?:^|;)\s*height\s*:\s*([\d.]+)px/i
};
function Ec(e, t) {
	let n = e?.match(Tc[t]);
	return n ? Number(n[1]) : void 0;
}
var Dc = /\.(?:mp4|webm)$/i;
function Oc(e) {
	return {
		isSheet: e.endsWith(".json"),
		isMovie: Dc.test(e)
	};
}
var kc = class _ {
	sys;
	#e;
	constructor(e) {
		this.sys = e, this.#x = new w(e, ""), this.#I = new re((t, n) => e.cfg.searchPath(t, n), (t, n) => e.fetch(t, n), (t, n) => e.dec(t, n), (t) => e.decAB(t), e.crypto, (e) => this.#x.getFile(e)), this.#e = document.createElement("span"), this.#e.hidden = !0, this.#e.textContent = "", this.#e.style.cssText = `	z-index: ${2 ** 53 - 1};
			position: absolute; left: 0; top: 0;
			color: black;
			background-color: rgba(255, 255, 255, 0.7);`, document.body.appendChild(this.#e), this.#t.trace = (e) => this.#Tt(e), this.#t.log = (e) => this.#Dt(e, this.#r?.fn ?? "", this.#r?.lineNum ?? NaN);
	}
	destroy() {
		this.#P = !0, ++this.#st, this.#s.abort(), this.cancelAuto(), clearTimeout(this.#se), clearTimeout(this.#pe), clearTimeout(this.#ve), this.#Ie(() => !0);
		for (let { tw: e } of Object.values(this.#xe)) e.kill();
		for (let { tw: e } of Object.values(this.#Ge)) e.kill();
		this.#z.stopAll(), this.#$ = void 0, this.#e.remove(), this.#L.destroy();
	}
	attachTsx(e, t, n) {
		this.$trgNext = e, this.$fncs = t, this.#t = n, this.#t.title = ({ text: e }) => {
			if (!e) throw "[title] textは必須です";
			return t.addTitle(e), !1;
		};
	}
	$trgNext;
	$fncs;
	#t = Object.create(null);
	#n = Object.create(null);
	#r;
	#i = (e) => {
		e !== this.#a && this.myTrace(`内部エラー ${e instanceof Error ? e.stack ?? e.message : String(e)}`, "E");
	};
	#a;
	load(e) {
		this.#o(e).catch(this.#i);
	}
	async #o(t) {
		let n = await this.#j(t);
		if (this.#r) this.#r.switchScript(n);
		else {
			let t = this.#r = new e(n);
			this.#m(t);
			let { init: r, debug: i } = this.sys.cfg.oCfg;
			t.setCfgInit(r), t.setDebugLog(i), i.variable && sessionStorage.clear(), this.#c(), t.defSetTrigger("sys:sn.sound.global_volume", (e) => {
				this.#z.setGlobalVol(Number(e)), this.#V();
			}), t.defSetTriggerSoundVol((e, n) => {
				let r = Number(t.getVal(`save:const.sn.sound.${e}.volume`) ?? 1);
				this.#z.setVol(e, r * Number(n));
			}), t.defSetTrigger("sys:sn.sound.movie_volume", () => this.#V()), t.defSetTrigger("save:sn.userFnTail", (e) => {
				let t = String(e);
				if (t.includes("@")) throw "この変数では文字「@」は禁止です";
				this.sys.cfg.userFnTail = t;
			}), await this.#C(t), oe(this.sys.cfg);
		}
		this.go = () => this.#W(), this.$trgNext();
	}
	#s = new AbortController();
	#c() {
		let { signal: e } = this.#s;
		globalThis.addEventListener("languagechange", () => {
			this.#u("sn:chgNavLang");
		}, { signal: e }), globalThis.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
			this.#u("sn:chgDarkMode");
		}, { signal: e });
	}
	#l = {};
	#u(e) {
		return clearTimeout(this.#l[e]), this.#P ? !1 : this.#$e || this.#K || this.#J || this.#F || this.#$ && !this.#$.bypassOnCall ? (this.#l[e] = setTimeout(() => this.#u(e), 100), !1) : this.fireEvent(e);
	}
	#d(e) {
		let t = this.sys.cfg.oCfg.save_ns, { tmp: n, game: r, sys: i, mp: a } = e.dumpVars(), { mark: o, kidoku: s } = this.#x.data;
		try {
			for (let [e, c] of Object.entries({
				sys: i,
				save: r,
				tmp: n,
				mp: a,
				mark: o,
				kidoku: s
			})) sessionStorage.setItem(`${t}_${e}`, JSON.stringify(c));
		} catch (e) {
			console.warn(`debug.variable の書き出しに失敗しました ${String(e)}`);
		}
	}
	#f = {};
	#p(e, t) {
		setTimeout(() => {
			if (!this.#P) for (let n of this.#B?.querySelectorAll("[data-page] [data-lay-txt]") ?? []) {
				let r = `layer=${n.dataset.layTxt ?? ""} page=${n.closest("[data-page]")?.dataset.page ?? ""}`, i = n.innerHTML;
				if (this.#f[r] === i || (this.#f[r] = i, n.textContent === "")) continue;
				let a = `dumpHtm ${r}(fn=${e} line=${String(t)})`;
				this.sys.outputFile(this.sys.path_downloads + a + ".htm", `<!doctype html><html><head><meta charset=utf-8><title>${a}</title>\n<h1>${a}</h1>\n${i.replaceAll(/(<\/?ruby>)/g, "\n$1\n").replaceAll(/<(br|\/span)>/g, "<$1>\n")}`);
			}
		}, 100);
	}
	#m(e) {
		let { oCfg: t } = this.sys.cfg, n = {
			"const.sn.config.window.width": () => u.stageW,
			"const.sn.config.window.height": () => u.stageH,
			"const.sn.config.book.title": () => t.book.title,
			"const.sn.config.book.version": () => t.book.version,
			"const.sn.config.log.max_len": () => t.log.max_len,
			"const.sn.navigator.language": () => globalThis.navigator.language,
			"const.sn.screenResolutionX": () => globalThis.screen.availWidth,
			"const.sn.screenResolutionY": () => globalThis.screen.availHeight,
			"const.sn.isApp": () => this.sys.isApp,
			"const.sn.isDbg": () => u.isDbg,
			"const.sn.isDebugger": () => this.sys.isDebugger,
			"const.sn.isPackaged": () => u.isPackaged,
			"const.sn.isFirstBoot": () => this.#S,
			"const.sn.needClick2Play": () => this.#z.needClick2Play(),
			"const.sn.sound.codecs": () => this.#z.codecs(),
			"const.sn.bookmark.json": () => this.#x.bookmarkJson(),
			"const.sn.isDarkMode": () => globalThis.matchMedia("(prefers-color-scheme: dark)").matches,
			"const.sn.platform": () => globalThis.navigator.userAgent,
			"const.sn.isPaging": () => this.#h.isPaging,
			"const.sn.aPageLog": () => this.#h.json()
		};
		for (let [t, r] of Object.entries(n)) e.defBuiltin(t, r);
		e.defBuiltin("const.sn.lay", () => {
			let { fore: e, back: t } = this.$fncs.getPages(), n = (e) => {
				if (!e) return;
				let t = e.left ?? 0, n = e.top ?? 0, r = te(e) ? (() => {
					let t = m(e.src);
					return {
						w: t?.w ?? 0,
						h: t?.h ?? 0
					};
				})() : ee(e) ? {
					w: Ec(e.style, "width") ?? u.stageW,
					h: Ec(e.style, "height") ?? u.stageH
				} : {
					w: 0,
					h: 0
				};
				return {
					visible: e.visible !== !1,
					alpha: e.alpha ?? 1,
					x: t,
					y: n,
					left: t,
					top: n,
					width: e.width ?? r.w,
					height: e.height ?? r.h
				};
			}, r = {};
			for (let i of e) r[i.nm] = {
				fore: n(i),
				back: n(t.find((e) => e.nm === i.nm))
			};
			return JSON.stringify(r);
		});
	}
	#h = new ne(() => this.sys.cfg.oCfg.log.max_len);
	#g;
	#_ = [];
	#v = !1;
	#y() {
		this.$fncs.setReadBack(this.#h.isPaging || this.#v), this.$fncs.setStyPaging(String(this.#r?.getVal("save:const.sn.styPaging") ?? "") || "color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;");
	}
	page(e) {
		this.#K || this.#J || (this.#K = !0, this.#b(e).catch(this.#i));
	}
	async #b(e) {
		this.#q = !0;
		let t = this.#r;
		if (!t) this.#Q();
		else {
			try {
				let n = this.#h.move(e);
				if (!n) {
					this.#y(), this.#Q();
					return;
				}
				this.#v = !0, this.#y();
				let r = this.sys.crypto ? await this.#ot(n.mark.sPages, "page", !0) : n.mark.sPages;
				if (this.#P) return;
				t.restoreMarkPart(n.mark), t.clearOnResume = n.clearOnResume, this.#ct(r), this.#L.setPageState(this.$fncs.getForeIdx(), !1), this.#L.playback(n.mark.hPlgLay, []), this.#G = !1, this.#g = void 0, t.switchScript(await this.#j(n.fn), "", n.idx);
			} catch (e) {
				this.#v = !1, this.#Q(), this.myTrace(`[page] ${String(e)}`, "ET");
				return;
			}
			this.#Q(), this.#W();
		}
	}
	#x;
	#S = !0;
	async #C(e) {
		this.#x = new w(this.sys, this.sys.cfg.oCfg.save_ns);
		try {
			this.#S = await this.#x.load();
		} catch (e) {
			this.myTrace(`セーブデータを読めません。初期状態で起動し、今回は保存しません ${String(e)}`, "E"), this.#S = !0;
		}
		for (let e of [this.sys.storeNotice, this.#x.notice]) e && this.myTrace(e, "W");
		this.sys.storeNotice = "", this.#S ? e.setKidoku(this.#x.data.kidoku) : (e.setSys(this.#x.data.sys), e.setKidoku(this.#x.data.kidoku), this.#w(e)), e.setValNochk("sys:const.sn.cfg.ns", this.sys.cfg.oCfg.save_ns), this.#D(e), this.#T = !0, this.#O();
	}
	#w(e) {
		this.#z.setGlobalVol(Number(e.getVal("sys:sn.sound.global_volume") ?? 1)), this.#V();
	}
	#T = !1;
	#E;
	setWinInf(e, t, n, r) {
		this.#E = [
			e,
			t,
			n,
			r
		];
		let i = this.#r;
		i && this.#T && (this.#D(i), this.#O());
	}
	#D(e) {
		if (!this.#E) return;
		let [t, n, r, i] = this.#E;
		e.setValNochk("sys:const.sn.nativeWindow.x", t), e.setValNochk("sys:const.sn.nativeWindow.y", n), e.setValNochk("sys:const.sn.nativeWindow.w", r), e.setValNochk("sys:const.sn.nativeWindow.h", i);
	}
	#O() {
		let e = this.#r;
		e && (this.#x.data.sys = e.cloneSys(), this.#x.data.kidoku = e.getKidoku(), this.sys.cfg.oCfg.debug.variable && this.#d(e), this.#x.flush());
	}
	#k(e = {}, t = this.#r.nowMarkPart()) {
		return {
			...t,
			sPages: this.$fncs.getPagesJson(),
			hPlgLay: this.#L.record(this.#ce ? {
				aLayNm: this.#le,
				oldForeIdx: this.$fncs.getForeIdx()
			} : void 0),
			json: e
		};
	}
	#A;
	async #j(e) {
		return this.#n[e] ??= new n(e, await this.#wt(e), this.#N());
	}
	#M;
	#N() {
		if (this.#M) return this.#M;
		let e = this.#M = new i(this.sys.cfg);
		return e.setEscape(this.sys.cfg.oCfg.init.escape), r(this.sys.cfg.oCfg.init.escape), e;
	}
	go() {}
	#P = !1;
	resumePlg() {
		this.#P || (this.#K = !1, this.#W());
	}
	navigateTo(e) {
		globalThis.open(e, "_blank");
	}
	jumpToLabelAndGo(e, t, n = "", r) {
		this.#q || this.#J || (this.#r?.setValNochk("tmp:sn.eventArg", r ?? ""), this.#r?.setValNochk("tmp:sn.eventLabel", e), this.#U(e, t, n).catch(this.#i));
	}
	#F = !1;
	hoverCall(e, t = "") {
		let n = this.#r;
		n && e && (this.#F || this.#$e || this.#K || this.#J || this.#$ && !this.#$.bypassOnCall || (this.#F = !0, n.setValNochk("tmp:sn.eventArg", ""), n.setValNochk("tmp:sn.eventLabel", e), this.#U(e, !0, t).catch(this.#i).finally(() => {
			this.#F = !1;
		})));
	}
	#I;
	attachFrameBox(e) {
		this.#I.attachBox(e);
	}
	#L = new ie();
	attachPlgBox(e, t, n) {
		this.#L.attachBox(e, t, n);
	}
	getVal(e, t) {
		return this.#r?.getVal(e) ?? t;
	}
	#R(e) {
		let t = this.$fncs.getForeIdx();
		return e === "fore" ? t : 1 - t;
	}
	#z = new ce((e, t) => this.myTrace(e, t), (e, t) => this.sys.fetch(e, t), (e) => this.sys.decAB(e));
	unlockAudio() {
		this.#z.unlock();
	}
	needClick2Play() {
		return this.#z.needClick2Play();
	}
	playButtonSe(e, t) {
		if (!e) return;
		let n = this.#vt("button", e);
		if (!n) return;
		let r = Number(this.#r?.getVal(`sys:const.sn.sound.${t}.volume`) ?? 1);
		this.#z.play(t, n, {
			loop: !1,
			volume: r,
			speed: 1,
			pan: 0,
			start_ms: 0,
			end_ms: se,
			ret_ms: 0
		}).catch(this.#i);
	}
	#B;
	attachStageBox(e) {
		this.#B = e;
	}
	getMovieVolume() {
		let e = Number(this.#r?.getVal("sys:sn.sound.movie_volume") ?? 1) * Number(this.#r?.getVal("sys:sn.sound.global_volume") ?? 1);
		return e < 0 ? 0 : e > 1 ? 1 : e;
	}
	#V() {
		let e = this.#B;
		if (!e) return;
		let t = this.getMovieVolume();
		for (let n of e.querySelectorAll("video")) n.volume = t;
	}
	#H = /* @__PURE__ */ new Set();
	fireFullScrKey(e) {
		return this.#H.has(e) ? (this.$fncs.toggleFullScr(), !0) : !1;
	}
	setFullScr(e) {
		this.#r?.setFullScr(e);
	}
	setKeyDown(e, t) {
		this.#r?.setKeyDown(e, t);
	}
	clearKeyDown() {
		this.#r?.clearKeyDown();
	}
	fireEvent(e) {
		let t = this.#r;
		if (this.#J) return !0;
		if (!t || this.#q || this.#h.isPaging && this.#_.length > 0 && !this.#_.includes(e)) return !1;
		let n = t.beginEvent(e);
		return n ? n.url ? (this.navigateTo(n.url), !0) : (this.jumpToLabelAndGo(n.label, n.call, n.fn, n.arg), !0) : !1;
	}
	async #U(e, t, n) {
		let r = this.#r;
		if (r) {
			this.#G = !1;
			try {
				if (n && (n !== r.fn || !e)) {
					let i = await this.#j(n);
					t ? r.callToScript(i, e) : r.switchScript(i, e);
				} else t ? r.callToLabel(e) : r.jumpToLabel(e);
			} catch (e) {
				this.myTrace(`[button]/[event] ジャンプ先エラー fn:${n || r.fn} ${String(e)}`, "ET");
				return;
			}
			this.#W(!0);
		}
	}
	#W(e = !1) {
		if (this.#J) {
			this.#Y = this.#Y === !0 || e;
			return;
		}
		if (this.#G) return;
		let t = this.#$;
		this.#F && !e || (t && !(e && t.bypassOnCall) ? t.canskip && t.skip() : this.#K || this.#tt().catch(this.#i));
	}
	#G = !1;
	#K = !1;
	#q = !1;
	#J = !1;
	#Y;
	async #X() {
		for (this.#J = !0; (this.#$e || this.#K) && !this.#P;) await new Promise((e) => setTimeout(e, 20));
	}
	#Z() {
		this.#J = !1;
		let e = this.#Y;
		this.#Y = void 0, e !== void 0 && this.#W(e);
	}
	#Q() {
		this.#K = !1, this.#q = !1;
	}
	#$;
	#ee(e) {
		e ? (this.#$ = e, this.#Nt(!0)) : this.#te();
	}
	#te() {
		let e = this.#st;
		setTimeout(() => {
			e === this.#st && this.#W();
		}, 0);
	}
	#ne(e, t, n) {
		let r = this.#$;
		r?.kind === e && r.key === t && (this.#$ = void 0, n ? this.#te() : this.#W());
	}
	#re;
	#ie;
	#ae(e, t) {
		clearTimeout(this.#re), this.#ie = void 0, this.$fncs.setSkipping(e === "skip"), this.$fncs.isTyping() ? this.#ie = {
			mode: e,
			msec: t
		} : this.#oe(e, t);
	}
	#oe(e, t) {
		this.#re = setTimeout(() => {
			this.#re = void 0, e === "skip" && this.$fncs.requestSkip(), this.#W();
		}, t);
	}
	onTypingDone() {
		if (!this.#ie) return;
		let { mode: e, msec: t } = this.#ie;
		this.#ie = void 0, this.#oe(e, t);
	}
	get isAutoPending() {
		return this.#ie !== void 0 || this.#re !== void 0;
	}
	cancelAuto() {
		clearTimeout(this.#re), this.#re = void 0, this.#ie = void 0, this.$fncs?.setSkipping(!1), this.#r?.cancelAutoSkip();
	}
	#se;
	#ce = !1;
	#le = null;
	#ue(e, t) {
		clearTimeout(this.#se), this.#ce = e > 0, this.#le = t, this.#se = this.#ce ? setTimeout(() => this.#de(), e) : void 0, this.#ce && this.#L.setPageState(this.$fncs.getForeIdx(), !0);
	}
	#de(e = !1) {
		clearTimeout(this.#se), this.#se = void 0;
		let t = this.#ce;
		this.#ce = !1;
		let n = this.$fncs.getForeIdx();
		this.$fncs.finishTrans(), t && (e || this.#r?.finishTransTxt(), this.#L.finishTrans(this.#le, n, [])), this.#ne("trans", void 0, !1);
	}
	#fe(e) {
		this.#ee(this.#ce ? {
			kind: "trans",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => {
				this.#de(), this.$fncs.requestSkip();
			}
		} : void 0);
	}
	#pe;
	#me = !1;
	#he(e) {
		clearTimeout(this.#pe), this.#me = !0, this.#pe = setTimeout(() => this.#ge(), e.msec), this.$fncs.startQuake({
			hmax: e.hmax,
			vmax: e.vmax
		});
	}
	#ge() {
		clearTimeout(this.#pe), this.#pe = void 0, this.#me = !1, this.$fncs.finishQuake(), this.#ne("quake", void 0, !1);
	}
	#_e(e) {
		this.#ee(this.#me ? {
			kind: "quake",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => this.#ge()
		} : void 0);
	}
	#ve;
	#ye(e, t) {
		clearTimeout(this.#ve), this.#ve = setTimeout(() => this.#be(), Math.max(0, e)), this.#ee({
			kind: "wait",
			key: void 0,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#be()
		});
	}
	#be() {
		clearTimeout(this.#ve), this.#ve = void 0, this.#ne("wait", void 0, !1);
	}
	#xe = Object.create(null);
	#Se(e) {
		let t = this.$fncs.getLaySty(e.nm, e.page), { from: n, aTo: r, aPrp: i } = _.#we(e, (e) => {
			let n = t[e] ?? o[e];
			if (n === void 0) throw `[tsy] ${e} は [lay ${e}=…] で寸法を明示したレイヤにしか使えません`;
			return n;
		}), a = [e.hTo, ...e.aPath ?? []], s = (e) => i.includes(e) && a.some((t) => t[e] && !t[e].rel), c = s("left"), l = s("top"), u = c ? l ? "xy" : "x" : l ? "y" : void 0;
		this.#Te(e, n, r, () => {
			let t = {};
			for (let e of i) Object.assign(t, { [e]: n[e] });
			this.$fncs.chgLay({
				nm: e.nm,
				page: e.page,
				sty: t,
				...u ? { reposition: u } : {}
			});
		}, e.backlay ? () => {
			let t = {};
			for (let e of i) Object.assign(t, { [e]: n[e] });
			this.$fncs.chgLay({
				nm: e.nm,
				page: e.page === "fore" ? "back" : "fore",
				sty: t,
				...u ? { reposition: u } : {}
			});
		} : void 0);
	}
	#Ce(e) {
		let t = this.#I.getSty(e.id), { from: n, aTo: r, aPrp: i } = _.#we(e, (e) => t[e] ?? 0);
		this.#Te(e, n, r, () => {
			let t = {};
			for (let e of i) Object.assign(t, { [e]: n[e] });
			this.#pt(this.#I.frame(e.id, t));
		});
	}
	static #we(e, t) {
		let n = [e.hTo, ...e.aPath ?? []], r = [...new Set(n.flatMap((e) => Object.keys(e)))], i = {};
		for (let e of r) i[e] = t(e);
		return {
			from: i,
			aTo: n.map((e) => {
				let t = {};
				for (let [n, r] of Object.entries(e)) r && (t[n] = r.rel ? i[n] + r.v : r.v);
				return t;
			}),
			aPrp: r
		};
	}
	#Te(e, t, n, r, i) {
		let a = e.t === "tsy" ? {
			nm: e.nm,
			page: e.page
		} : {};
		this.#xe[e.tw_nm]?.tw.kill(), delete this.#xe[e.tw_nm];
		let o = {};
		for (let e of n) Object.assign(o, e);
		let s = () => {
			Object.assign(t, o), r(), i?.();
		};
		if (e.msec <= 0 && e.delay <= 0) {
			s(), this.#Ee(e.tw_nm);
			return;
		}
		let l = c(e.ease), u = n.map((n) => {
			let i = new wc(t).to(n, e.msec).delay(e.delay).easing(l).repeat(e.repeat).yoyo(e.yoyo).onUpdate(r);
			return i.onStart(() => {
				this.#xe[e.tw_nm] = {
					end: s,
					tw: i,
					...a
				};
			}), i;
		});
		for (let e = 0; e < u.length; ++e) {
			let t = u[e], n = u[e + 1];
			n && t.chain(n);
		}
		let d = u[0];
		if (u[u.length - 1].onComplete(() => {
			s(), this.#Ee(e.tw_nm);
		}), this.#xe[e.tw_nm] = {
			end: s,
			tw: d,
			...a
		}, !e.chain) {
			d.start();
			return;
		}
		let f = this.#xe[e.chain];
		if (!f) throw `${e.chain}は存在しない・または終了したトゥイーンです`;
		f.next = () => d.start();
	}
	#Ee(e) {
		let { next: t } = this.#xe[e] ?? {};
		delete this.#xe[e], t?.(), this.#ne("tsy", e, !0);
	}
	#De(e) {
		let t = this.#xe[e];
		t && (t.tw.kill(), t.end()), this.#Ee(e);
	}
	#Oe(e, t) {
		for (let [n, r] of Object.entries(this.#xe)) r.nm === void 0 || e && !e.includes(r.nm) || t !== "both" && r.page !== t || (r.tw.kill(), delete this.#xe[n]);
	}
	#ke(e, t) {
		this.#ee(this.#xe[e] ? {
			kind: "tsy",
			key: e,
			canskip: t,
			bypassOnCall: !0,
			skip: () => this.#De(e)
		} : void 0);
	}
	#Ae = [];
	#je = 0;
	#Me(e) {
		if (e.fx.time <= 0) return;
		let t = ++this.#je, n = setTimeout(() => this.#Pe(t), e.fx.time);
		this.#Ae.push({
			id: t,
			timer: n,
			endAt: Date.now() + e.fx.time,
			paused: null,
			aLayNm: e.aLayNm,
			page: e.page,
			name: e.fx.name
		});
	}
	#Ne(e, t) {
		let n = Date.now();
		for (let r of this.#Ae) if (e(r)) {
			if (t) {
				if (r.paused) continue;
				clearTimeout(r.timer), r.paused = { remainMs: Math.max(0, r.endAt - n) };
			} else {
				if (!r.paused) continue;
				let { remainMs: e } = r.paused;
				r.paused = null, r.endAt = n + e, r.timer = setTimeout(() => this.#Pe(r.id), e);
			}
		}
	}
	#Pe(e) {
		let t = this.#Ae.findIndex((t) => t.id === e);
		if (t >= 0) {
			let e = this.#Ae[t];
			clearTimeout(e.timer), this.#Ae.splice(t, 1), this.#Fe(e);
		}
		let n = this.#$, r = n?.kind === "fx" ? n.key : void 0;
		r && (r.delete(e), r.size > 0 || this.#ne("fx", r, !0));
	}
	#Fe(e) {
		this.$fncs.chgFx({
			aLayNm: e.aLayNm ? [...e.aLayNm] : null,
			page: e.page,
			mode: "done",
			names: e.name ? [e.name] : null
		});
	}
	#Ie(e) {
		for (let t = this.#Ae.length; --t >= 0;) {
			let n = this.#Ae[t];
			e(n) && (clearTimeout(n.timer), this.#Ae.splice(t, 1));
		}
	}
	#Le(e, t, n) {
		let r = this.#Ae.filter((n) => _.#Re(n, e, t));
		this.#ee(r.length === 0 ? void 0 : {
			kind: "fx",
			key: new Set(r.map((e) => e.id)),
			canskip: n,
			bypassOnCall: !0,
			skip: () => this.#ze()
		});
	}
	static #Re(e, t, n) {
		return !(n && (!e.name || !n.includes(e.name)) || t && e.aLayNm && !e.aLayNm.some((e) => t.includes(e)));
	}
	#ze() {
		let e = this.#$, t = e?.kind === "fx" ? e.key : void 0;
		if (t) {
			for (let e of t) {
				let t = this.#Ae.findIndex((t) => t.id === e);
				if (t >= 0) {
					let e = this.#Ae[t];
					clearTimeout(e.timer), this.#Ae.splice(t, 1), this.#Fe(e);
				}
			}
			this.#ne("fx", t, !1);
		}
	}
	async #Be(e) {
		let t = e.buf === "BGM" ? "playbgm" : "playse", n = this.#vt(t, e.fn);
		n && (this.#r?.setValNochk(`tmp:const.sn.sound.${e.buf}.playing`, !0), await this.#z.play(e.buf, n, e, (e) => {
			this.#r?.setValNochk(`tmp:const.sn.sound.${e}.playing`, !1), e === "VOICE" && this.#Ve();
		}));
	}
	#Ve() {
		let e = this.#r;
		if (!e) return;
		e.resetVolMulTalking();
		let t = "const.sn.sound.BGM.", n = Number(e.getVal(`save:${t}volume`) ?? 1), r = Number(e.getVal(`sys:${t}volume`) ?? 1);
		this.#z.setVol("BGM", n * r);
	}
	#He(e) {
		let t;
		try {
			t = JSON.parse(String(e.getVal("save:const.sn.loopPlaying") ?? "{}"));
		} catch {
			t = {};
		}
		for (let e of this.#z.bufs()) e in t || this.#z.stop(e);
		for (let [n, r] of Object.entries(t)) {
			if (!r) continue;
			let t = `const.sn.sound.${n}.`, i = Number(e.getVal(`save:${t}volume`) ?? 1), a = Number(e.getVal(`sys:${t}volume`) ?? 1);
			this.#Be({
				t: "playSnd",
				buf: n,
				fn: r,
				loop: !0,
				volume: i * a,
				speed: 1,
				pan: 0,
				start_ms: Number(e.getVal(`save:${t}start_ms`) ?? 0),
				end_ms: Number(e.getVal(`save:${t}end_ms`) ?? 999e3),
				ret_ms: Number(e.getVal(`save:${t}ret_ms`) ?? 0),
				join: !1,
				canskip: !1
			}).catch(this.#i);
		}
	}
	async #Ue(e) {
		try {
			await this.#Be(e);
		} catch (t) {
			this.#K = !1, this.myTrace(`[playse] エラー fn:${e.fn} ${String(t)}`, "E");
			return;
		}
		this.#K = !1, this.#W();
	}
	#We(e, t, n) {
		this.#z.waitEnd(e, () => this.#ne("snd", e, !1)) ? this.#ee({
			kind: "snd",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				this.#$ = void 0, this.#z.cancelWaitEnd(e), n && this.#z.stop(e), this.#W();
			}
		}) : this.#ee(void 0);
	}
	#Ge = Object.create(null);
	#Ke(e) {
		this.#Ge[e.buf]?.tw.kill(), delete this.#Ge[e.buf];
		let t = () => {
			this.#z.setVol(e.buf, e.volume), e.stop && this.#z.stop(e.buf);
		}, n = this.#z.gainNode(e.buf);
		if (!n || e.msec <= 0 && e.delay <= 0) {
			t(), this.#qe(e.buf);
			return;
		}
		let r = new wc(n.gain).to({ value: e.volume }, e.msec).delay(e.delay).onComplete(() => {
			t(), this.#qe(e.buf);
		}).start();
		this.#Ge[e.buf] = {
			tw: r,
			end: t
		};
	}
	#qe(e) {
		delete this.#Ge[e], this.#ne("fade", e, !0);
	}
	#Je(e, t) {
		this.#ee(this.#Ge[e] ? {
			kind: "fade",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#Ye(e)
		} : void 0);
	}
	#Ye(e) {
		let t = this.#Ge[e];
		t && (t.tw.kill(), t.end()), this.#qe(e);
	}
	#Xe(e) {
		return this.#B?.querySelector(`video[data-fn="${CSS.escape(e)}"]`) ?? void 0;
	}
	#Ze(e, t, n, r = 30) {
		let i = this.#Xe(e);
		if (!i) {
			if (r > 0) {
				let i = this.#st;
				requestAnimationFrame(() => {
					i === this.#st && this.#Ze(e, t, n, r - 1);
				});
				return;
			}
			this.#W();
			return;
		}
		if (i.loop || i.ended) {
			i.ended && n && this.#Qe(i), this.#W();
			return;
		}
		i.paused && i.play().catch(() => {}), this.#ee({
			kind: "video",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				if (this.#$ = void 0, n) {
					let t = this.#Xe(e);
					t && this.#Qe(t);
				}
				this.#W();
			}
		});
		let a = () => {
			if (this.#$?.kind !== "video" || this.#$.key !== e) return;
			let t = this.#Xe(e);
			!t || t.loop || t.ended ? (t?.ended && n && this.#Qe(t), this.#ne("video", e, !1)) : (t.paused && t.play().catch(() => {}), requestAnimationFrame(a));
		};
		requestAnimationFrame(a);
	}
	#Qe(e) {
		if (e.pause(), Number.isFinite(e.duration)) {
			e.currentTime = e.duration;
			return;
		}
		let { src: t } = e;
		e.addEventListener("loadedmetadata", () => {
			e.src === t && Number.isFinite(e.duration) && (e.currentTime = e.duration);
		}, { once: !0 });
	}
	#$e = !1;
	#et = 0;
	async #tt() {
		let e = this.#r;
		if (!(!e || this.#P)) {
			if (this.#$e) ++this.#et;
			else {
				this.#$e = !0, this.#Nt(!1), this.#g ??= {
					...e.nowScrIdx(),
					mark: this.#k(),
					clearOnResume: e.clearOnResume
				};
				try {
					for (;;) {
						this.$fncs.setWait(null), this.#gt = void 0;
						let t;
						try {
							t = e.step();
						} catch (t) {
							this.myTrace(`シナリオ解析エラー fn:${e.fn} ${String(t)}`, "ET");
							return;
						}
						for (let e of t) this.#Ct(e);
						let n = t.at(-1);
						if (n?.t === "waitTrans") {
							this.#fe(n.canskip);
							return;
						}
						if (n?.t === "wait") {
							this.#ye(n.msec, n.canskip);
							return;
						}
						if (n?.t === "waitTsy") {
							this.#ke(n.tw_nm, n.canskip);
							return;
						}
						if (n?.t === "waitFx") {
							this.#Le(n.aLayNm, n.names, n.canskip);
							return;
						}
						if (n?.t === "waitQuake") {
							this.#_e(n.canskip);
							return;
						}
						if (n?.t === "waitSnd") {
							this.#We(n.buf, n.canskip, n.stop);
							return;
						}
						if (n?.t === "waitFade") {
							this.#Je(n.buf, n.canskip);
							return;
						}
						if (n?.t === "waitVideo") {
							this.#Ze(n.fn, n.canskip, n.stop);
							return;
						}
						if (n?.t === "playSnd" && n.join) {
							this.#K = !0, this.#Ue(n).catch(this.#i);
							return;
						}
						if (n?.t === "addFrame" || n?.t === "letFrame") {
							this.#K = !0, this.#it(n).catch(this.#i);
							return;
						}
						if (n?.t === "loadPlugin" || n?.t === "snapshot") {
							this.#K = !0, this.#lt(n).catch(this.#i);
							return;
						}
						if (n?.t === "load" || n?.t === "reloadScript") {
							this.#K = !0, this.#at(n).catch(this.#i);
							return;
						}
						if (n?.t === "pageTo") {
							this.#K = !0, this.#b(n.to).catch(this.#i);
							return;
						}
						if (n?.t === "pageToPlace") {
							this.#K = !0, this.#b({ placeKey: n.placeKey }).catch(this.#i);
							return;
						}
						if (n?.t === "plgTag") {
							this.#nt(n);
							return;
						}
						if (t.some((e) => e.t === "layPlg")) {
							this.#rt(t);
							return;
						}
						if (n?.t !== "loadScript") {
							this.sys.isApp && this.sys.cfg.oCfg.debug.dumpHtm && this.#p(e.fn, e.lineNum), e.atEnd ? this.myTrace(`スクリプト終端です fn:${e.fn}`, "I") : this.#St();
							return;
						}
						try {
							e.switchScript(await this.#j(n.fn), n.label, n.idx);
						} catch (e) {
							this.myTrace(`[jump系] スクリプト切替エラー fn:${n.fn} ${String(e)}`, "ET");
							return;
						}
					}
				} finally {
					this.#$e = !1, this.#et > 0 && (--this.#et, this.#W());
				}
			}
		}
	}
	#nt(e) {
		let t = a(e.name);
		if (!t) {
			this.#W();
			return;
		}
		this.#K = !0;
		let n;
		try {
			n = t(e.hArg);
		} catch (t) {
			this.#K = !1, this.myTrace(`[${e.name}] エラー ${String(t)}`, "ET");
			return;
		}
		n || (this.#K = !1, this.#W());
	}
	#rt(e) {
		this.#K = !0;
		let t = !1;
		try {
			for (let n of e) n.t === "layPlg" && (t = this.#L.lay(n.nm, this.#R(n.page), n.hArg) || t);
		} catch (e) {
			this.#K = !1, this.myTrace(`[lay] エラー ${String(e)}`, "ET");
			return;
		}
		t || (this.#K = !1, this.#W());
	}
	async #it(e) {
		try {
			e.t === "addFrame" ? this.#pt(await this.#I.add(e.id, e.src, e.sty)) : this.#pt({ [`const.sn.frm.${e.id}.${e.var_name}`]: this.#I.get(e.id, e.var_name, e.fnc) });
		} catch (t) {
			this.#K = !1, this.myTrace(`[${e.t === "addFrame" ? "add_frame" : "let_frame"}] エラー id:${e.id} ${String(t)}`, "ET");
			return;
		}
		this.#K = !1, this.#W();
	}
	async #at(e) {
		this.#q = !0;
		let t = this.#r;
		if (!t) this.#Q();
		else {
			try {
				let n = e.t === "reloadScript" ? this.#A : this.#x.getMark(e.place);
				if (!n) throw e.t === "reloadScript" ? "[record_place]がまだ実行されていません" : `place=${String(e.place)} は存在しません`;
				if (C(n)) {
					this.myTrace(`[load] place=${String(e.t === "load" ? e.place : 0)} ${T}`, "W"), this.#Q(), this.#W();
					return;
				}
				let r = this.sys.crypto ? await this.#ot(n.sPages, "load") : n.sPages;
				if (this.#P) return;
				if (t.restoreMarkPart(n), this.#He(t), this.#ct(r), this.#L.setPageState(this.$fncs.getForeIdx(), !1), this.#L.playback(n.hPlgLay, []), this.#h.clear(), this.#g = void 0, this.#G = !1, e.t === "load" && e.doRec !== !1 && (this.#A = {
					...n,
					sPages: r
				}), e.t === "load" && e.index !== void 0) {
					let n = await this.#j(e.fn || t.fn);
					t.switchScript(n, "", e.index), this.#Q(), this.#W();
					return;
				}
				let i = String(t.getVal("save:const.sn.scriptFn") ?? ""), a = Number(t.getVal("save:const.sn.scriptIdx") ?? 0);
				if (!i) throw "再開位置（save:const.sn.scriptFn）が空です";
				delete this.#n[i];
				let o = await this.#j(i);
				if (e.t === "load" && e.label) {
					t.switchScript(o, "", a);
					let n = e.fn && e.fn !== i ? await this.#j(e.fn) : o;
					t.callToScript(n, e.label, !1);
				} else t.switchScript(o, "", a);
			} catch (t) {
				this.#Q(), this.myTrace(`[${e.t === "reloadScript" ? "reload_script" : "load"}] ${String(t)}`, "ET");
				return;
			}
			this.#Q(), this.#W();
		}
	}
	async #ot(e, t, n = !1) {
		let r = JSON.parse(e), i = [], a = (e, n, r) => i.push(this.#xt(t, n, this.#bt(this.#_t(e, n))).then(r));
		for (let e of r.aPage.flat()) if (te(e)) {
			e.fn && !(n && e.src) && a("lay", e.fn, (t) => e.src = t);
			for (let t of e.aFace) n && t.src || a("add_face", t.fn, (e) => t.src = e);
			for (let t of e.aFx ?? []) t.tex && !(n && t.texSrc) && a("add_fx", t.tex, (e) => t.texSrc = e);
		} else if (ee(e)) {
			e.b_pic && !(n && e.b_src) && a("lay", e.b_pic, (t) => e.b_src = t);
			for (let { sty: t } of e.aBtn) t?.pic && !(n && t.src) && a("button pic", t.pic, (e) => t.src = e), t?.b_pic && !(n && t.b_src) && a("button b_pic", t.b_pic, (e) => t.b_src = e);
		}
		let o = setTimeout(() => {
			this.#P || this.myTrace(`[${t}] 画像の取得に時間がかかっています`, "W");
		}, 1e4);
		try {
			await Promise.all(i);
		} finally {
			clearTimeout(o);
		}
		return JSON.stringify(r);
	}
	#st = 0;
	#ct(e) {
		++this.#st, this.#$?.kind === "snd" && this.#z.cancelWaitEnd(String(this.#$.key)), this.#$ = void 0, clearTimeout(this.#ve), clearTimeout(this.#se), this.#se = void 0, this.#ce = !1, clearTimeout(this.#pe), this.#pe = void 0, this.#me = !1, this.#Oe(null, "both"), this.#Ie(() => !0), this.$fncs.replace(e);
	}
	async #lt(e) {
		try {
			e.t === "loadPlugin" ? await this.#ut(e.fn) : await this.#dt(e);
		} catch (t) {
			this.myTrace(`[${e.t === "loadPlugin" ? "loadplugin" : "snapshot"}] ${String(t)}`, "E");
		}
		this.#K = !1, this.#W();
	}
	async #ut(e) {
		let t = await this.sys.fetch(e);
		if (!t.ok) throw `cssが取得できません fn:${e}`;
		let n = document.createElement("style");
		n.textContent = await t.text(), document.head.appendChild(n);
	}
	async #dt(e) {
		let t = this.#B;
		if (!t) throw "ステージがまだ表示されていません";
		let n = e.fn.startsWith(d), r = n ? e.fn : S(e.fn || "snapshot"), i = b(r), { stageW: a, stageH: o } = u, s = e.width || a, c = e.height || o, l = (e.aLayNm === null && e.page === "fore" && e.b_color === void 0 ? await this.sys.capturePage(this.#ft(t), s, c, i) : "") || await v({
			el: t,
			sw: a,
			sh: o,
			width: s,
			height: c,
			bgColor: e.b_color === void 0 ? "black" : x(e.b_color),
			page: e.page,
			aLayNm: e.aLayNm,
			mime: i,
			smoothing: e.smoothing
		});
		n ? this.#x.putFile(r, l) : y(r, l);
	}
	#ft(e) {
		let t = e.getBoundingClientRect();
		return {
			x: Math.round(t.x),
			y: Math.round(t.y),
			width: Math.round(t.width),
			height: Math.round(t.height)
		};
	}
	#pt(e) {
		for (let [t, n] of Object.entries(e)) this.#r?.setValNochk(t, n);
	}
	#mt = Object.create(null);
	#ht(e) {
		let t = e === "l" ? "breakline" : "breakpage";
		return this.#mt[e] ??= this.sys.cfg.matchPath(`^${t}$`, f.SP_GSM).length > 0 ? this.sys.cfg.searchPath(t, f.SP_GSM) : "";
	}
	#gt;
	#_t(e, t) {
		if (!t) return "";
		if (t.startsWith("userdata:/")) return this.#x.getFile(t) || (this.myTrace(`[${e}] 保存された画像がありません fn:${t}`, "E"), "");
		try {
			return this.sys.cfg.searchPath(t, f.SP_GSM);
		} catch (n) {
			return this.myTrace(`[${e}] 画像が見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#vt(e, t) {
		if (!t) return "";
		try {
			return this.sys.cfg.searchPath(t, f.SOUND);
		} catch (n) {
			return this.myTrace(`[${e}] 音声ファイルが見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#yt = /* @__PURE__ */ new Map();
	#bt(e) {
		if (e.startsWith("data:") || e.startsWith("blob:")) return Promise.resolve(e);
		let t = this.#yt.get(e);
		return t || (t = h(e, this.sys.crypto, this.sys.fetch, (e) => this.sys.decAB(e)), this.#yt.set(e, t), t.catch(() => this.#yt.delete(e))), t;
	}
	#xt(e, t, n) {
		return n.catch((n) => (this.myTrace(`[${e}] 画像を復号できません fn:${t} ${String(n)}`, "E"), ""));
	}
	resolveRuleSrc(e) {
		return this.#bt(e);
	}
	#St() {
		let e = this.#r;
		if (e) for (let t of new Set(e.peekUpcomingPicFn())) {
			let e;
			try {
				e = this.sys.cfg.searchPath(t, f.SP_GSM);
			} catch {
				continue;
			}
			this.sys.crypto ? this.#bt(e).catch(() => {}) : new Image().src = e;
		}
	}
	#Ct(e) {
		switch (e.t) {
			case "addLay":
				switch (e.cls) {
					case "grp":
						this.$fncs.addLayer({
							cls: "grp",
							nm: e.nm,
							fn: "",
							src: "",
							isSheet: !1,
							isMovie: !1,
							aFace: []
						});
						break;
					case "txt":
						this.$fncs.addLayer({
							cls: "txt",
							nm: e.nm,
							str: "",
							aCh: [],
							aBtn: [],
							b_alpha: 1,
							enabled: !0
						});
						break;
					default: this.$fncs.addLayer({
						cls: e.cls,
						nm: e.nm,
						plg: !0
					}), this.#L.add(e.nm, e.cls);
				}
				break;
			case "layPlg": break;
			case "chgPic": {
				let t = this.#_t("lay", e.fn), { isSheet: n, isMovie: r } = Oc(t), i = e.aFace?.map((e) => {
					let t = this.#_t("add_face", e.fn);
					return {
						...e,
						src: t,
						...Oc(t)
					};
				});
				if (!this.sys.crypto) {
					this.$fncs.chgPic({
						nm: e.nm,
						page: e.page,
						fn: e.fn,
						src: t,
						isSheet: n,
						isMovie: r,
						...i && { aFace: i }
					});
					break;
				}
				this.$fncs.chgPic({
					nm: e.nm,
					page: e.page,
					fn: e.fn,
					src: "",
					isSheet: n,
					isMovie: r,
					...i && { aFace: i.map((e) => ({
						...e,
						src: ""
					})) }
				});
				let a = (e, t) => this.#xt("lay", e, this.#bt(t)), o = this.#st;
				Promise.all([a(e.fn, t), ...i?.map((e) => a(e.fn, e.src)) ?? []]).then(([t = "", ...n]) => {
					o === this.#st && this.$fncs.fillPic({
						nm: e.nm,
						fn: e.fn,
						src: t,
						aFace: i?.map((e, t) => ({
							fn: e.fn,
							src: n[t] ?? ""
						})) ?? []
					});
				});
				break;
			}
			case "chgBAlpha":
				this.$fncs.chgBAlpha({
					nm: e.nm,
					page: e.page,
					...e.b_alpha === void 0 ? {} : { b_alpha: e.b_alpha },
					...e.isFixed === void 0 ? {} : { isFixed: e.isFixed }
				});
				break;
			case "chgBPic": {
				if (!e.fn) {
					this.$fncs.chgBPic({
						nm: e.nm,
						page: e.page,
						fn: e.fn,
						src: ""
					});
					break;
				}
				let t = this.#_t("lay b_pic", e.fn);
				if (!this.sys.crypto) {
					this.$fncs.chgBPic({
						nm: e.nm,
						page: e.page,
						fn: e.fn,
						src: t
					});
					break;
				}
				this.$fncs.chgBPic({
					nm: e.nm,
					page: e.page,
					fn: e.fn,
					src: ""
				});
				let n = this.#st;
				this.#xt("lay b_pic", e.fn, this.#bt(t)).then((t) => {
					n === this.#st && this.$fncs.fillBPic({
						nm: e.nm,
						fn: e.fn,
						src: t
					});
				});
				break;
			}
			case "chgBackClear":
				this.$fncs.chgBackClear({
					nm: e.nm,
					page: e.page
				});
				break;
			case "finishTrans":
				this.#de(!0);
				break;
			case "trans": {
				this.#de(!0);
				let t = this.$fncs.getForeIdx();
				this.$fncs.startTrans({
					aLayNm: e.aLayNm,
					time: e.time,
					...e.rule ? { ruleSrc: this.#_t("trans", e.rule) } : {},
					...e.vague === void 0 ? {} : { vague: e.vague },
					...e.glsl === void 0 ? {} : { glslSrc: e.glsl }
				}), e.time <= 0 && this.#L.finishTrans(e.aLayNm, t, []), this.#ue(e.time, e.aLayNm);
				break;
			}
			case "waitTrans":
			case "plgTag": break;
			case "chgStr":
				{
					let n = t(e.str);
					for (let e of n) e.pic && (e.src = this.#_t("graph", e.pic));
					this.$fncs.chgStr({
						nm: e.nm,
						page: e.page,
						str: s(n),
						aCh: n,
						...e.hard ? { hard: !0 } : {}
					});
				}
				break;
			case "addBtn": {
				let t = e.sty?.pic ? this.#_t("button pic", e.sty.pic) : void 0, n = e.sty?.b_pic ? this.#_t("button b_pic", e.sty.b_pic) : void 0, r = this.sys.crypto && (t ?? n) !== void 0, i = e.sty && {
					...e.sty,
					...t === void 0 ? {} : { src: r ? "" : t },
					...n === void 0 ? {} : { b_src: r ? "" : n }
				}, a = this.$fncs.addBtn({
					layerNm: e.layerNm,
					page: e.page,
					...e.nm === void 0 ? {} : { nm: e.nm },
					text: e.text,
					label: e.label,
					...e.call === void 0 ? {} : { call: e.call },
					...e.fn === void 0 ? {} : { fn: e.fn },
					...e.arg === void 0 ? {} : { arg: e.arg },
					...e.url === void 0 ? {} : { url: e.url },
					...i === void 0 ? {} : { sty: i }
				});
				if (r) {
					let r = this.#st;
					Promise.all([t === void 0 ? void 0 : this.#xt("button pic", e.sty?.pic ?? "", this.#bt(t)), n === void 0 ? void 0 : this.#xt("button b_pic", e.sty?.b_pic ?? "", this.#bt(n))]).then(([t, n]) => {
						r === this.#st && this.$fncs.fillBtnPic({
							layerNm: e.layerNm,
							nm: a,
							...e.sty?.pic !== void 0 && t !== void 0 ? {
								pic: e.sty.pic,
								src: t
							} : {},
							...e.sty?.b_pic !== void 0 && n !== void 0 ? {
								b_pic: e.sty.b_pic,
								b_src: n
							} : {}
						});
					});
				}
				break;
			}
			case "chgLay":
				this.$fncs.chgLay({
					nm: e.nm,
					page: e.page,
					sty: e.sty,
					...e.reposition ? { reposition: e.reposition } : {}
				});
				break;
			case "defChStyle":
				this.$fncs.defChStyle({
					kind: e.kind,
					nm: e.nm,
					sty: e.sty
				});
				break;
			case "autowc":
				this.$fncs.setAutowc({
					enabled: e.enabled,
					h: e.hWait
				});
				break;
			case "clearLay":
				this.#Oe(e.aLayNm, e.page), this.#Ie((t) => (e.page === "both" || t.page === "both" || t.page === e.page) && _.#Re(t, e.aLayNm, null)), this.$fncs.clearLay({
					aLayNm: e.aLayNm,
					page: e.page
				}), this.#L.clearLay(e.aLayNm, e.page, this.$fncs.getForeIdx());
				break;
			case "clearTxtLay":
				this.#Oe([e.nm], e.page), this.$fncs.clearTxtLay({
					nm: e.nm,
					page: e.page,
					clearFilter: e.clearFilter
				});
				break;
			case "addFilter":
				this.$fncs.chgFilter({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: e.replace ? "replace" : "add",
					flt: e.flt
				});
				break;
			case "clearFilter":
				this.$fncs.chgFilter({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "clear"
				});
				break;
			case "enableFilter":
				this.$fncs.chgFilter({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "enable",
					index: e.index,
					enabled: e.enabled
				});
				break;
			case "defFx":
				p(e.name, e.glsl);
				break;
			case "addFx": {
				if (e.fx.tex === void 0) {
					this.$fncs.chgFx({
						aLayNm: e.aLayNm,
						page: e.page,
						mode: "add",
						fx: e.fx
					}), this.#Me(e);
					break;
				}
				let t = this.#_t("add_fx", e.fx.tex);
				if (!this.sys.crypto) {
					this.$fncs.chgFx({
						aLayNm: e.aLayNm,
						page: e.page,
						mode: "add",
						fx: {
							...e.fx,
							texSrc: t
						}
					}), this.#Me(e);
					break;
				}
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "add",
					fx: e.fx
				}), this.#Me(e);
				let { tex: n } = e.fx;
				this.#xt("add_fx", n, this.#bt(t)).then((e) => this.$fncs.fillFxTex(n, e));
				break;
			}
			case "clearFx":
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "clear",
					names: e.names
				}), this.#Ie((t) => (e.page === "both" || t.page === "both" || t.page === e.page) && _.#Re(t, e.aLayNm, e.names));
				break;
			case "enableFx":
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: "both",
					mode: "enable",
					names: e.names,
					...e.index === null ? {} : { index: e.index },
					enabled: e.enabled
				}), this.#Ne((t) => _.#Re(t, e.aLayNm, e.names), !e.enabled);
				break;
			case "moveLay":
				this.$fncs.moveLay({
					nm: e.nm,
					mode: e.mode,
					...e.index === void 0 ? {} : { index: e.index },
					...e.dive === void 0 ? {} : { dive: e.dive }
				});
				break;
			case "enableEvent":
				this.$fncs.enableEvent({
					nm: e.nm,
					enabled: e.enabled
				});
				break;
			case "wait": break;
			case "tsy":
				this.#Se(e);
				break;
			case "tsyFrame":
				this.#Ce(e);
				break;
			case "quake":
				this.#he(e);
				break;
			case "stopQuake":
				this.#ge();
				break;
			case "waitQuake":
			case "waitTsy":
			case "waitFx": break;
			case "stopTsy":
				this.#De(e.tw_nm);
				break;
			case "pauseTsy": {
				let t = this.#xe[e.tw_nm]?.tw;
				e.paused ? t?.pause() : t?.resume();
				break;
			}
			case "playSnd":
				e.join || this.#Be(e).catch(this.#i);
				break;
			case "stopSnd":
				this.#z.stop(e.buf);
				break;
			case "stopAllSnd":
				this.#z.stopAll();
				break;
			case "xchgBufSnd":
				this.#Ye(e.buf), this.#Ye(e.buf2), this.#z.xchgBuf(e.buf, e.buf2);
				break;
			case "duckBgm":
				this.#z.setVol("BGM", e.volume);
				break;
			case "volumeSnd":
				this.#z.setVol(e.buf, e.volume);
				break;
			case "fadeSnd":
				this.#Ke(e);
				break;
			case "waitSnd":
			case "waitFade":
			case "waitVideo": break;
			case "title":
				this.$fncs.addTitle(e.text);
				break;
			case "toggleFullScr":
				this.$fncs.toggleFullScr();
				break;
			case "navigateTo":
				this.navigateTo(e.url);
				break;
			case "loadPlugin":
				e.join || this.#ut(e.fn).catch(this.#i);
				break;
			case "snapshot": break;
			case "recordPlace":
				this.#A = this.#k({}, e.part);
				break;
			case "save":
				this.#x.setMark(e.place, {
					...this.#A ?? this.#k({}, e.part),
					json: e.json
				}), this.#O();
				break;
			case "load":
			case "reloadScript": break;
			case "copyBookmark":
				{
					let t = this.#x.getMark(e.from);
					if (t && C(t)) {
						this.myTrace(`[copybookmark] from:${String(e.from)} ${T}`, "W");
						break;
					}
					try {
						this.#x.copyMark(e.from, e.to);
					} catch (e) {
						this.myTrace(`[copybookmark] ${String(e)}`, "ET");
					}
				}
				break;
			case "eraseBookmark":
				this.#x.eraseMark(e.place);
				break;
			case "exportData":
				this.#O(), this.#x.export(), setTimeout(() => this.#u("sn:exported"), 10);
				break;
			case "importData":
				this.#x.import(() => this.#X()).then((e) => {
					let t = this.#r;
					if (!t) return;
					let n = [
						"x",
						"y",
						"w",
						"h"
					].map((e) => `sys:const.sn.nativeWindow.${e}`).map((e) => [e, t.getVal(e)]);
					t.setSys(e.sys), t.setKidoku(e.kidoku);
					for (let [e, r] of n) typeof r == "number" && t.setValNochk(e, r);
					this.#D(t), this.#O(), this.#w(t), this.#J = !1;
					let r = t.getEvent("sn:imported");
					this.#u("sn:imported") && !r?.url && (this.#Y = void 0);
				}).catch((e) => this.myTrace(`[import] ${String(e)}`, "E")).finally(() => this.#Z());
				break;
			case "fullScrKey":
				this.#H.add(e.key);
				break;
			case "dumpLay": {
				let { fore: t, back: n } = this.$fncs.getPages(), r = (t) => e.aLayNm ? t.filter((t) => e.aLayNm.includes(t.nm)) : t;
				this.myTrace(`[dump_lay] ${JSON.stringify({
					fore: r(t),
					back: r(n)
				})}`, "D");
				break;
			}
			case "frame":
				this.#pt(this.#I.frame(e.id, e.sty, e.order, e.disabled));
				break;
			case "setFrame":
				this.#I.set(e.id, e.var_name, e.text);
				break;
			case "resvDomEvent": {
				let t = this.#I.resvDom(e.rawKey, e.key, e.del, e.needErr, (t) => {
					this.cancelAuto();
					for (let [e, n] of Object.entries(t.dataset)) this.#r?.setValNochk(`sn.event.domdata.${e}`, n ?? "");
					this.fireEvent(e.key);
				});
				!e.del && t[0] && g.add(t[0]);
				break;
			}
			case "setFocus":
				switch (e.mode) {
					case "add":
						for (let t of this.#I.resolveDom(e.rawKey, e.needErr ?? !0)) g.add(t);
						break;
					case "del":
						for (let t of this.#I.resolveDom(e.rawKey, e.needErr ?? !0)) g.remove(t);
						break;
					case "null":
						g.blur();
						break;
					case "next":
						g.next();
						break;
					case "prev": g.prev();
				}
				break;
			case "addFrame":
			case "letFrame": break;
			case "close":
				this.sys.close();
				break;
			case "window":
				this.sys.window(e);
				break;
			case "updateCheck":
				this.sys.updateCheck(e.url);
				break;
			case "clearPageLog":
				this.#h.clear(), this.#g = void 0, this.#y();
				break;
			case "pageStyle":
				this.#y();
				break;
			case "pageKeys":
				this.#_ = e.aKey;
				break;
			case "pageTo":
			case "pageToPlace": break;
			case "trace":
				this.#Tt({ text: e.text });
				break;
			case "log":
				this.#Dt({ text: e.text }, e.fn, e.lineNum);
				break;
			case "dumpScript":
				this.#Mt(e.setFnc, e.breakFnc, e.needErr);
				break;
			case "loadScript": break;
			case "stop": {
				let t = this.#g;
				if (this.#g = void 0, t && (this.#h.push(t.fn, t.idx, t.mark, t.clearOnResume), this.#r?.setPageLogKey(`${String(t.idx)}:${t.fn}`)), this.#v = !1, this.#y(), e.kind === "waitclick") this.$fncs.setWait({
					nm: e.nm,
					kind: e.kind,
					...e.mark,
					...e.noMark ? { noMark: !0 } : {}
				});
				else if (e.kind === "l" || e.kind === "p") {
					let t = e.kind, n = this.#ht(t);
					!n || !this.sys.crypto ? this.$fncs.setWait({
						nm: e.nm,
						kind: t,
						...n ? { src: n } : {},
						...e.mark,
						...e.noMark ? { noMark: !0 } : {}
					}) : (this.$fncs.setWait({
						nm: e.nm,
						kind: t,
						...e.mark,
						...e.noMark ? { noMark: !0 } : {}
					}), this.#gt = e.nm, this.#xt(t, n, this.#bt(n)).then((n) => {
						this.#gt === e.nm && this.$fncs.setWait({
							nm: e.nm,
							kind: t,
							src: n,
							...e.mark,
							...e.noMark ? { noMark: !0 } : {}
						});
					}));
				}
				this.#G = e.kind === "s", e.resume ? this.#ae(e.resume.mode, e.resume.msec) : this.$fncs.setSkipping(!1), this.#O(), this.$fncs.setBackAlpha(Number(this.#r?.getVal("sys:TextLayer.Back.Alpha") ?? 1)), this.$fncs.setNextChHint(this.#r?.peekNextDisplayChar()), this.$fncs.setBtnFont(String(this.#r?.getVal("tmp:sn.button.fontFamily") ?? "") || "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif"), this.#r && this.$fncs.setChWait(this.#r.chWait), this.#Nt(!0);
				break;
			}
		}
	}
	async #wt(e) {
		try {
			let t = this.sys.cfg.searchPath(e, f.SCRIPT), n = "";
			try {
				n = this.sys.cfg.searchPath(e + "@", f.SCRIPT);
			} catch {}
			if (!n) {
				let e = await this.sys.fetch(t);
				if (!e.ok) throw Error(e.statusText);
				return await this.sys.dec(t, await e.text());
			}
			let [r, i] = await Promise.all([this.sys.fetch(t), this.sys.fetch(n)]);
			if (!r.ok) throw Error(r.statusText);
			if (!i.ok) throw Error(i.statusText);
			let [a, o] = await Promise.all([this.sys.dec(t, await r.text()), this.sys.dec(n, await i.text())]), s = a.split("\n"), c = o.split("\n");
			for (let e = 0; e < c.length && e < s.length; ++e) c[e] ||= s[e] ?? "";
			return c.join("\n");
		} catch (t) {
			throw this.myTrace(`[load] スクリプト読込に失敗しました fn:${e} ${String(t)}`, "ET"), t;
		}
	}
	#Tt(e) {
		return this.myTrace(e.text || `(text is ${e.text})`, "I"), !1;
	}
	#Et = !0;
	#Dt(e, t, n) {
		let r = "";
		return this.#Et && (this.#Et = !1, r = `== ${u.plat_desc} ==\n`), this.sys.appendFile(this.sys.path_downloads + "log.txt", `${r}--- ${l("-", "_", "")} [fn:${t} line:${String(n)}] prj:${this.sys.arg.cur}\n${e.text || `(text is ${String(e.text)})`}\n`), !1;
	}
	#Ot;
	#kt;
	#At = "";
	#jt = Object.create(null);
	#Mt(e, t, n) {
		let r = globalThis, i = r[e];
		if (typeof i != "function") n && this.myTrace(`[dump_script] globalThis に関数 ${e} が見つかりません`, "ET");
		else {
			if (this.#Ot = i, t) {
				let e = r[t];
				typeof e == "function" ? this.#kt = e : n && this.myTrace(`[dump_script] globalThis に関数 ${t} が見つかりません`, "ET");
			}
			this.#Nt(!0);
		}
	}
	#Nt(e) {
		let t = this.#r;
		if (!this.#Ot || !t) return;
		let n = t.lineNum;
		if (!Number.isFinite(n)) return;
		let r = t.fn;
		r !== this.#At && (this.#At = r, this.#Ot(this.#jt[r] ??= this.#n[r]?.aToken.join("") ?? "")), this.#kt?.(n, t.colNum, e);
	}
	myTrace = (e, t = "E") => {
		let n = "";
		switch (t) {
			case "D":
				n = "color:#05A;";
				break;
			case "W":
				n = "color:#F80;";
				break;
			case "F":
				n = "color:#B00;";
				break;
			case "ET":
			case "E":
				n = "color:#F30;";
				break;
			default: n = "";
		}
		let r = `{${t}} ` + e;
		switch (this.#e.innerHTML += `<span style='${n}'>${r}</span><br/>`, this.#e.hidden = !1, t) {
			case "D":
				u.isDarkMode && (n = "color:#49F;");
				break;
			case "W":
			case "F": break;
			case "ET":
			case "E":
				if (this.#t.title({ text: e }), t === "ET") throw this.#a = r;
				break;
			default: n = "";
		}
		console.info("%c " + r, n);
	};
};
export { kc as ScriptMng };

//# sourceMappingURL=ScriptMng.js.map