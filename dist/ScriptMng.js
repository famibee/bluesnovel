import { ScriptEngine as e, a as t, c as n, i as r, n as i, o as a, r as o, s, t as c } from "./ScriptEngine.js";
import { a as l, t as u } from "./CmnLib.js";
import { PROTOCOL_USERDATA as d } from "./Config.js";
import { n as f } from "./ConfigBase.js";
import { t as p } from "./fxRegistry.js";
import { o as m, r as h } from "./Sprite.js";
import { n as g } from "./LayCls.js";
import { t as _ } from "./FocusMng.js";
import { a as v, i as y, n as b, r as x, t as S } from "./Snapshot.js";
import { h as C, m as w, n as ee, r as te } from "./PageLog.js";
import "./store.js";
// src/ts/FrameMng.ts
var ne = class e {
	searchPath;
	fetch;
	dec;
	decAB;
	crypto;
	constructor(e, t, n, r, i) {
		this.searchPath = e, this.fetch = t, this.dec = n, this.decAB = r, this.crypto = i;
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
		}), c.contentDocument?.addEventListener("keydown", (e) => {
			document.dispatchEvent(new KeyboardEvent("keydown", {
				key: e.key,
				code: e.code,
				bubbles: !0,
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			}));
		}), c.contentDocument?.addEventListener("contextmenu", (e) => {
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
		if (this.#l(i, Object.assign(this.#a[e] ??= {}, t)), n) {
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
		if (/^(?:[a-z][a-z\d+\-.]*:|\/)/i.test(t)) return t;
		try {
			let e = this.searchPath(t, f.SP_GSM);
			return await m(e, this.crypto, this.fetch, this.decAB);
		} catch {
			return e + t.replace(/^\.\//, "");
		}
	}
	static #p = /\s(?:src|href)=(["'])(\S+?)\1/g;
	static #m(t, n) {
		let r = e.#d(n);
		return t.replaceAll(e.#p, (e, t, n) => n.startsWith("../") ? r + e.slice(3) : e.replace("./", "").replace(t, t + r));
	}
}, re = class {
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
		let n = g(t);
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
	record() {
		let e = {};
		for (let t of Object.keys(this.#t)) e[t] = {
			cls: this.#t[t],
			fore: this.#e[`${t}:0`].record(),
			back: this.#e[`${t}:1`].record()
		};
		return e;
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
		for (let i of Object.keys(this.#t)) (!e || e.includes(i)) && this.#e[`${i}:${String(t)}`]?.copy(this.#e[`${i}:${String(r)}`], n);
		this.setPageState(r, !1);
	}
	destroy() {
		for (let e of Object.values(this.#e)) e.destroy();
		for (let e of Object.keys(this.#e)) delete this.#e[e];
		for (let e of Object.keys(this.#t)) delete this.#t[e];
		this.#n = 0, this.#r = !1;
	}
};
// src/ts/SaveMng.ts
function T() {
	return {
		sys: {},
		mark: {},
		kidoku: {},
		storage: {}
	};
}
var ie = ".swpd";
async function ae(e, t) {
	return t === void 0 ? void 0 : typeof t == "string" ? JSON.parse(await e("json", t)) : t;
}
var oe = class {
	sys;
	ns;
	#e = T();
	get data() {
		return this.#e;
	}
	constructor(e, t) {
		this.sys = e, this.ns = t;
	}
	async load() {
		let e = await this.sys.storeLoad(this.ns);
		if (!e) return this.#e = T(), !0;
		try {
			this.#e = this.sys.crypto ? await this.#t(e) : e;
		} catch {
			return this.#e = T(), !0;
		}
		return !1;
	}
	async #t(e) {
		let t = (e) => ae(this.sys.dec, e);
		return {
			sys: await t(e.sys),
			mark: await t(e.mark),
			kidoku: await t(e.kidoku),
			storage: await t(e.storage)
		};
	}
	flush() {
		this.#n ? this.#r = !0 : (this.#a(), this.#n = setTimeout(() => {
			this.#n = void 0, this.#r && (this.#r = !1, this.flush());
		}, 500));
	}
	#n;
	#r = !1;
	flushed() {
		return this.#i;
	}
	#i = Promise.resolve();
	#a() {
		let e = JSON.stringify(this.#e.sys), t = JSON.stringify(this.#e.mark), n = JSON.stringify(this.#e.kidoku), r = JSON.stringify(this.#e.storage), { crypto: i } = this.sys;
		this.#i = this.#i.then(async () => {
			let a = i ? {
				sys: await this.sys.enc(e),
				mark: await this.sys.enc(t),
				kidoku: await this.sys.enc(n),
				storage: await this.sys.enc(r)
			} : {
				sys: JSON.parse(e),
				mark: JSON.parse(t),
				kidoku: JSON.parse(n),
				storage: JSON.parse(r)
			};
			await this.sys.storeFlush(this.ns, a);
		}).catch((e) => console.error("SaveMng #write failed:", e));
	}
	getFile(e) {
		return this.#e.storage[e];
	}
	putFile(e, t) {
		this.#e.storage[e] = t, this.flush();
	}
	getMark(e) {
		return this.#e.mark[String(e)];
	}
	setMark(e, t) {
		this.#e.mark[String(e)] = t, this.flush();
	}
	eraseMark(e) {
		delete this.#e.mark[String(e)], this.flush();
	}
	copyMark(e, t) {
		let n = this.getMark(e);
		if (!n) throw `from:${String(e)} のセーブデータは存在しません`;
		this.setMark(t, { ...n });
	}
	bookmarkJson() {
		return JSON.stringify(Object.entries(this.#e.mark).map(([e, t]) => ({
			...t.json,
			place: Number(e)
		})));
	}
	async export() {
		let { crypto: e, enc: t } = this.sys, n = JSON.stringify(this.#e), r = new Blob([e ? await t(n) : n], { type: "text/json" }), i = URL.createObjectURL(r), a = document.createElement("a");
		a.href = i, a.download = `${e ? "" : "no_crypto_"}${this.ns}${se()}${ie}`, a.click(), URL.revokeObjectURL(i);
	}
	async import() {
		let e = await (await new Promise((e, t) => {
			let n = document.createElement("input");
			n.type = "file", n.accept = `${ie}, text/plain`, n.onchange = () => {
				let r = n.files?.[0];
				r ? e(r) : t(/* @__PURE__ */ Error("ファイル選択に失敗しました"));
			}, n.click();
		})).text(), t = await (async () => {
			try {
				return JSON.parse(e);
			} catch {
				return JSON.parse(await this.sys.dec("json", e));
			}
		})(), n = t.sys["const.sn.cfg.ns"];
		if (n !== this.ns) throw `別のゲーム【プロジェクト名=${String(n)}】のプレイデータです`;
		return t.storage ??= {}, this.#e = t, this.flush(), t;
	}
};
function se() {
	let e = /* @__PURE__ */ new Date(), t = (e) => String(e).padStart(2, "0");
	return `${String(e.getFullYear())}-${t(e.getMonth() + 1)}-${t(e.getDate())}_${t(e.getHours())}-${t(e.getMinutes())}-${t(e.getSeconds())}`;
}
// src/ts/Font.ts
function ce(e) {
	return e.matchPath(".+", f.FONT).flatMap((e) => Object.values(e)).filter((e) => typeof e == "string").map((t) => `@font-face {
	font-family: ${JSON.stringify(t)};
	src: url(${JSON.stringify(e.searchPath(t, f.FONT))});
}`).join("\n");
}
function E(e, t = document) {
	let n = ce(e);
	if (!n) return;
	let r = t.createElement("style");
	r.dataset.sn = "font", r.textContent = n, t.head.appendChild(r);
}
// src/ts/SndBuf.ts
var le = 999e3, ue = class {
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
}, de = {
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
}, fe = class {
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
		for (let [n, r] of Object.entries(de)) t[n] = e.canPlayType(r) !== "";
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
		let { ctx: a, gn: o } = this.#n(), s = new ue(a, o, e, t, n);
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
};
// node_modules/motion-utils/dist/es/array.mjs
function pe(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function me(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var D = (e, t, n) => n > t ? t : n < e ? e : n;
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
var A = {}, ge = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), _e = (e) => typeof e == "object" && !!e, ve = (e) => /^0[^.\s]+$/u.test(e);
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
		return pe(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		me(this.subscriptions, e);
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
}, F = (e) => Math.round(e * 1e5) / 1e5, Xe = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), Ze = (e) => Xe(e) ? Qe.test(e.split("/*")[0].trim()) : !1, Qe = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function $e(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var I = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, et = {
	...I,
	transform: (e) => D(0, 1, e)
}, tt = {
	...I,
	default: 1
}, nt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
// node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
function rt(e) {
	return e == null;
}
// node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var it = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, at = (e, t) => (n) => !!(typeof n == "string" && it.test(n) && n.startsWith(e) || t && !rt(n) && Object.prototype.hasOwnProperty.call(n, t)), ot = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(nt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, st = (e) => D(0, 255, e), ct = {
	...I,
	transform: (e) => Math.round(st(e))
}, L = {
	test: /*@__PURE__*/ at("rgb", "red"),
	parse: /*@__PURE__*/ ot("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + ct.transform(e) + ", " + ct.transform(t) + ", " + ct.transform(n) + ", " + F(et.transform(r)) + ")"
}, lt = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function ut(e) {
	let t = e.length > 5 ? 2 : 1, n = lt(e, 3, t);
	return {
		red: parseInt(lt(e, 0, t), 16),
		green: parseInt(lt(e, 1, t), 16),
		blue: parseInt(lt(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var dt = {
	test: /*@__PURE__*/ at("#"),
	parse: ut,
	transform: L.transform
}, ft = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), R = /*@__PURE__*/ ft("deg"), z = /*@__PURE__*/ ft("%"), B = /*@__PURE__*/ ft("px"), pt = /*@__PURE__*/ ft("vh"), mt = /*@__PURE__*/ ft("vw"), ht = {
	...z,
	parse: (e) => z.parse(e) / 100,
	transform: (e) => z.transform(e * 100)
}, V = {
	test: /*@__PURE__*/ at("hsl", "hue"),
	parse: /*@__PURE__*/ ot("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + z.transform(F(t)) + ", " + z.transform(F(n)) + ", " + F(et.transform(r)) + ")"
}, H = {
	test: (e) => L.test(e) || dt.test(e) || V.test(e),
	parse: (e) => L.test(e) ? L.parse(e) : V.test(e) ? V.parse(e) : dt.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? L.transform(e) : V.transform(e),
	getAnimatableNone: (e) => {
		let t = H.parse(e);
		return t.alpha = 0, H.transform(t);
	}
}, gt = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, _t = /*@__PURE__*/ new RegExp(nt.source), vt = /*@__PURE__*/ new RegExp(gt.source, "i");
function yt(e) {
	return isNaN(e) && typeof e == "string" && (_t.test(e) || vt.test(e));
}
var bt = "number", xt = "color", St = "var", Ct = "var(", wt = "${}", Tt = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function Et(e) {
	let t = e.toString();
	return _t.test(t) || vt.test(t);
}
function Dt(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(Tt, (e) => (H.test(e) ? (r.color.push(a), i.push(xt), n.push(H.parse(e))) : e.startsWith(Ct) ? (r.var.push(a), i.push(St), n.push(e)) : (r.number.push(a), i.push(bt), n.push(parseFloat(e))), ++a, wt)).split(wt),
		indexes: r,
		types: i
	};
}
function Ot(e) {
	return Dt(e).values;
}
function kt({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === bt ? F(r[a]) : e === xt ? H.transform(r[a]) : r[a];
		}
		return i;
	};
}
function At(e) {
	return kt(Dt(e));
}
var jt = (e) => typeof e == "number" ? 0 : H.test(e) ? H.getAnimatableNone(e) : e, Mt = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : jt(e);
function Nt(e) {
	let t = Dt(e);
	return kt(t)(t.values.map((e, n) => Mt(e, t.split[n])));
}
var U = {
	test: yt,
	parse: Ot,
	createTransformer: At,
	getAnimatableNone: Nt
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function Pt(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Ft({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = Pt(s, r, e + 1 / 3), a = Pt(s, r, e), o = Pt(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function It(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var W = (e, t, n) => e + (t - e) * n, Lt = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, Rt = [
	dt,
	L,
	V
], zt = (e) => Rt.find((t) => t.test(e));
function Bt(e) {
	let t = zt(e);
	if (!t) return process.env.NODE_ENV !== "production" && O(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === V && (n = Ft(n)), n;
}
var Vt = (e, t) => {
	let n = Bt(e), r = Bt(t);
	if (!n || !r) return It(e, t);
	let i = { ...n };
	return (e) => (i.red = Lt(n.red, r.red, e), i.green = Lt(n.green, r.green, e), i.blue = Lt(n.blue, r.blue, e), i.alpha = W(n.alpha, r.alpha, e), L.transform(i));
}, Ht = /* @__PURE__ */ new Set(["none", "hidden"]);
function Ut(e, t) {
	return Ht.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function Wt(e, t) {
	return (n) => W(e, t, n);
}
function Gt(e) {
	return typeof e == "number" ? Wt : typeof e == "string" ? Ze(e) ? It : H.test(e) ? Vt : Yt : Array.isArray(e) ? Kt : typeof e == "object" ? H.test(e) ? Vt : qt : It;
}
function Kt(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => Gt(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function qt(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = Gt(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function Jt(e, t) {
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
var Yt = (e, t) => {
	let n = Dt(e), r = Dt(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? Ht.has(e) && !r.values.length || Ht.has(t) && !n.values.length ? Ut(e, t) : xe(Kt(Jt(n, r), r.values), kt(r)) : (process.env.NODE_ENV !== "production" && O(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), It(e, t));
}, Xt = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Zt(e, t) {
	let n = Xt.exec(e);
	if (!n) return;
	let r = Xt.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => F(W(a, o, e)) + i;
}
function Qt(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return W(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = Zt(e, t);
		if (n) return n;
	}
	return Gt(e)(e, t);
}
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var $t = [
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
function en(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	};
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
var tn = 40;
function nn(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = $t.reduce((e, t) => (e[t] = en(a), e), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m } = o, h = () => {
		let a = A.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, tn), 1)), n.timestamp = o, n.isProcessing = !0, s.process(n), c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), n.isProcessing = !1, r && t && (i = !1, e(h));
	}, g = () => {
		r = !0, i = !0, n.isProcessing || e(h);
	};
	return {
		schedule: $t.reduce((e, t) => {
			let n = o[t];
			return e[t] = (e, t = !1, i = !1) => (r || g(), n.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < $t.length; t++) o[$t[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: G, cancel: rn, steps: an } = /* @__PURE__ */ nn(typeof requestAnimationFrame < "u" ? requestAnimationFrame : be, !0, N), on = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => G.update(t, e),
		stop: () => rn(t),
		now: () => N.isProcessing ? N.timestamp : P.now()
	};
}, sn = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, cn = 2e4;
function ln(e, t = 50, n = cn, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? Infinity : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function un(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(ln(o), cn);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ M(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var dn = 100, fn = 10, pn = 1, mn = 800, hn = .3, gn = .3, _n = .01, vn = 2, yn = .005, bn = .5, xn = .01, Sn = 10, Cn = .05, wn = (e) => e < 0 ? 1 / Math.max(1 + e, Cn) : Math.max(1 - e, Cn);
function Tn(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return On((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function En(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var Dn = 12;
function On(e, t, n) {
	let r = n;
	for (let n = 1; n < Dn; n++) r -= e(r) / t(r);
	return r;
}
var kn = .001;
function An({ duration: e = mn, bounce: t = hn }) {
	let n, r;
	process.env.NODE_ENV !== "production" && O(e <= /* @__PURE__ */ j(Sn), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = wn(t);
	e = D(xn, Sn, /* @__PURE__ */ M(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = En(t, i), o = Math.exp(-r);
		return kn - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = En(t * t, i);
		return (-n(t) + kn > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = On(n, r, a), s = o * Tn(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ j(e)
	};
}
var jn = (e, t) => (t ? e >= 0 : e > 0) && e < Infinity;
function Mn(e, t) {
	if (jn(e, t)) return e;
	process.env.NODE_ENV !== "production" && O(e === void 0, "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function Nn(e) {
	let t = Mn(e.stiffness), n = Mn(e.damping, !0), r = Mn(e.mass), i = {
		...e,
		stiffness: t ?? dn,
		damping: n ?? fn,
		mass: r ?? pn,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = wn(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * Tn(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, An(i)), i.isResolvedFromDuration = !0;
		jn(i.stiffness) && jn(i.damping, !0) || (i.stiffness = dn, i.damping = fn);
	}
	return i;
}
function Pn(e = gn, t = hn) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = Nn({ ...n }), f = (e) => d ? 0 : -/* @__PURE__ */ M(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ M(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity || 0) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? _n : vn), g.restDelta = n.restDelta || (e ? yn : bn);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = En(m, p), t = {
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
		v = (e) => g.target - Math.exp(-m * e) * (g.delta + (g.velocity + m * g.delta) * e);
		let e = { C: 0 };
		b = () => {
			e.C = g.velocity + m * g.delta;
		}, y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity);
	} else {
		let e = m * Math.sqrt(p * p - 1), t = h - e, n = h + e, r = e < 1 || d ? Infinity : 300 / e, i = (e, t) => Math.exp(t > r ? (h - e) * r - h * t : -e * t), a = {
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
			let e = Math.min(ln(S), cn), t = sn((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		},
		toTransition: () => {}
	};
	return S;
}
var Fn = /* @__PURE__ */ Object.assign(Pn, { applyToOptions: (e) => {
	let t = un(e, 100, Pn);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ j(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function In({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = Fn({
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
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function Ln(e, t, n) {
	let r = [], i = A.mix || Qt, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = xe(Array.isArray(t) ? t[o] || be : t, a)), r.push(a);
	}
	return r;
}
function Rn(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && k(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = Ln(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ Se(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(D(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function zn(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ Se(0, t, r);
		e.push(W(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function K(e) {
	let t = [0];
	return zn(t, e.length - 1), t;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function Bn(e, t) {
	return e.map((e) => e * t);
}
// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function Vn(e, t) {
	return e.map(() => t || Ve).splice(0, e.length - 1);
}
function q({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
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
	if (c >= 0) {
		let r = n && n.length === t.length ? n : K(t), i = r[c] * e, a = r[c + 1] * e, l = t[c], u = t[c + 1], d = Array.isArray(o) ? o[c] : o, f = (A.mix || Qt)(l, u), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < i ? f(0) : c < p && (t >= a || !e) ? typeof u == "number" ? u : f(1) : f(d(t >= a || !e ? 1 : t <= i ? 0 : (t - i) / (a - i))), s.done = t >= e, s)
		};
	}
	let l = Rn(Bn(n && n.length === t.length ? n : K(t), e), t, {
		ease: Array.isArray(o) ? o : Vn(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = l(t), s.done = t >= e, s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var Hn = 5;
function Un(e, t, n) {
	let r = Math.max(t - Hn, 0);
	return /* @__PURE__ */ we(n - e(r), t - r);
}
function Wn(e, t, n = 0) {
	return t <= 0 ? n : e.velocity ? e.velocity(t) : Un((t) => e.next(t).value, t, e.next(t).value);
}
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function Gn(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var Kn = {
	decay: In,
	inertia: In,
	tween: q,
	keyframes: q,
	spring: Fn
};
function qn(e) {
	typeof e.type == "string" && (e.type = Kn[e.type]);
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var Jn = 40, Yn = (e, t) => t - e > Jn && !A.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function Xn(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: P.now(),
		frameTimestamp: N.timestamp,
		frameIsProcessing: N.isProcessing
	};
}
function Zn(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...Xn("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var Qn = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		}), this._finished;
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
}, $n = (e) => e / 100, er = (e) => Math.round(e * 1e4) / 1e4, J = class extends Qn {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options;
			e && e.updatedAt !== P.now() && this.tick(P.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), Zn(this, this.options);
	}
	initAnimation() {
		let { options: e } = this;
		qn(e);
		let { type: t = q, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || q;
		process.env.NODE_ENV !== "production" && s !== q && k(o.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${o}`, "spring-two-frames"), this.mixKeyframes = void 0, s !== q && typeof o[0] != "number" && (this.mixKeyframes = xe($n, e.mixer?.(o[0], o[1]) || Qt(o[0], o[1])), o = [0, 100]);
		let c = s(o === e.keyframes ? e : {
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = ln(c));
		let { calculatedDuration: l } = c;
		this.calculatedDuration = l, this.resolvedDuration = l + r, this.totalDuration = this.resolvedDuration * (n + 1) - r, this.generator = c;
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	tick(e, t = !1) {
		let { generator: n, totalDuration: r, calculatedDuration: i } = this;
		if (this.startTime === null) return n.next(0);
		let { delay: a = 0, keyframes: o, type: s, onUpdate: c, finalKeyframe: l } = this.options;
		this.startTime === this.pendingStartTime && (this.startTime = Yn(this.startTime, e)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let u = this.currentTime - a * (this.playbackSpeed >= 0 ? 1 : -1), d = this.playbackSpeed >= 0 ? u < 0 : u > r;
		this.currentTime = Math.max(u, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
		let f = this.generate(this.currentTime, d), { done: p } = f;
		d || (p = this.playbackSpeed >= 0 ? i < Infinity ? this.currentTime >= r : p : this.currentTime <= 0);
		let m = this.holdTime === null && (this.state === "finished" || this.state === "running" && p);
		return m && s !== In && (f.value = Gn(o, this.options, l, this.speed)), c && c(f.value), m && this.finish(), f;
	}
	at(e) {
		return this.holdTime ?? er((e - this.startTime) * this.playbackSpeed);
	}
	sampleAt(e, t) {
		let { options: n, totalDuration: r } = this, i = this.at(e) - (n.delay || 0);
		return i >= r && n.type !== In ? Gn(n.keyframes, n, t ? void 0 : n.finalKeyframe) : this.generate(Math.max(i, 0), i < 0).value;
	}
	generate(e, t) {
		let { generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o } = this, { keyframes: s, repeat: c, repeatType: l, repeatDelay: u } = this.options, d = e, f = n;
		if (c) {
			let t = Math.min(e, r) / o, n = Math.floor(t), i = t % 1;
			!i && t >= 1 && (i = 1), i === 1 && n--, n = Math.min(n, c + 1), n % 2 && (l === "reverse" ? (i = 1 - i, u && (i -= u / o)) : l === "mirror" && (f = a)), d = D(0, 1, i) * o;
		}
		let p;
		return t ? (this.delayState.value = s[0], p = this.delayState) : p = f.next(d), i && !t && (p.value = i(p.value)), p;
	}
	get duration() {
		return /* @__PURE__ */ M(this.calculatedDuration);
	}
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ M(this.options.delay ?? 0);
	}
	get time() {
		return /* @__PURE__ */ M(this.currentTime);
	}
	set time(e) {
		this.state === "finished" && this.updateFinished(), e = /* @__PURE__ */ j(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		return Wn(this.generator, this.currentTime, this.options.velocity);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(P.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ M(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = on, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? (this.pendingStartTime = n) : this.startTime = n - this.holdTime / (this.playbackSpeed || 1), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(P.now()), this.holdTime = this.currentTime;
	}
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
	}
	finish() {
		this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
	}
	cancel() {
		this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
	}
	teardown() {
		this.state = "idle", this.driver?.stop(), this.driver = void 0, this.startTime = this.holdTime = null;
	}
	sample(e) {
		return this.startTime = 0, this.tick(e, !0);
	}
	attachTimeline(e) {
		return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
	}
}, tr = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function nr(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(nt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!tr.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var rr = /\b([a-z-]*)\(.*?\)/gu, ir = {
	...U,
	getAnimatableNone: (e) => {
		let t = e.match(rr);
		return t ? t.map(nr).join(" ") : e;
	}
}, ar = {
	...U,
	getAnimatableNone: (e) => {
		let t = U.parse(e);
		return U.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, or = {
	...I,
	transform: Math.round
}, sr = {
	rotate: R,
	pathRotation: R,
	rotateX: R,
	rotateY: R,
	rotateZ: R,
	scale: tt,
	scaleX: tt,
	scaleY: tt,
	scaleZ: tt,
	skew: R,
	skewX: R,
	skewY: R,
	distance: B,
	translateX: B,
	translateY: B,
	translateZ: B,
	x: B,
	y: B,
	z: B,
	perspective: B,
	transformPerspective: B,
	opacity: et,
	originX: ht,
	originY: ht,
	originZ: B
}, Y = {
	borderWidth: B,
	borderTopWidth: B,
	borderRightWidth: B,
	borderBottomWidth: B,
	borderLeftWidth: B,
	borderRadius: B,
	borderTopLeftRadius: B,
	borderTopRightRadius: B,
	borderBottomRightRadius: B,
	borderBottomLeftRadius: B,
	width: B,
	maxWidth: B,
	height: B,
	maxHeight: B,
	top: B,
	right: B,
	bottom: B,
	left: B,
	inset: B,
	insetBlock: B,
	insetBlockStart: B,
	insetBlockEnd: B,
	insetInline: B,
	insetInlineStart: B,
	insetInlineEnd: B,
	padding: B,
	paddingTop: B,
	paddingRight: B,
	paddingBottom: B,
	paddingLeft: B,
	paddingBlock: B,
	paddingBlockStart: B,
	paddingBlockEnd: B,
	paddingInline: B,
	paddingInlineStart: B,
	paddingInlineEnd: B,
	margin: B,
	marginTop: B,
	marginRight: B,
	marginBottom: B,
	marginLeft: B,
	marginBlock: B,
	marginBlockStart: B,
	marginBlockEnd: B,
	marginInline: B,
	marginInlineStart: B,
	marginInlineEnd: B,
	fontSize: B,
	backgroundPositionX: B,
	backgroundPositionY: B,
	...sr,
	zIndex: or,
	fillOpacity: et,
	strokeOpacity: et,
	numOctaves: or
}, cr = {
	...Y,
	color: H,
	backgroundColor: H,
	outlineColor: H,
	fill: H,
	stroke: H,
	borderColor: H,
	borderTopColor: H,
	borderRightColor: H,
	borderBottomColor: H,
	borderLeftColor: H,
	filter: ir,
	WebkitFilter: ir,
	mask: ar,
	WebkitMask: ar
}, lr = (e) => cr[e], ur = /*@__PURE__*/ new Set([ir, ar]), dr, fr, pr;
function mr(e, t) {
	if (e === dr && t === fr) return pr;
	let n = lr(e);
	return ur.has(n) || (n = U), pr = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, dr = e, fr = t, pr;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function hr(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var X = (e) => e * 180 / Math.PI, gr = (e) => vr(X(Math.atan2(e[1], e[0]))), _r = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: gr,
	rotateZ: gr,
	skewX: (e) => X(Math.atan(e[1])),
	skewY: (e) => X(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, vr = (e) => (e %= 360, e < 0 && (e += 360), e), yr = gr, br = (e) => Math.hypot(e[0], e[1]), xr = (e) => Math.hypot(e[4], e[5]), Sr = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: br,
	scaleY: xr,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (br(e) + xr(e)) / 2,
	rotateX: (e) => vr(X(Math.atan2(e[6], e[5]))),
	rotateY: (e) => vr(X(Math.atan2(-e[2], e[0]))),
	rotateZ: yr,
	rotate: yr,
	skewX: (e) => X(Math.atan(e[4])),
	skewY: (e) => X(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Cr(e) {
	return +!!e.includes("scale");
}
function wr(e, t) {
	if (!e || e === "none") return Cr(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return Cr(t);
	let r = (n[1] ? Sr : _r)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var Tr = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return wr(n, t);
}, Z = [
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
], Er = /* @__PURE__ */ new Set([...Z, "pathRotation"]), Dr = (e) => e === I || e === B, Or = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), kr = /* @__PURE__ */ Z.filter((e) => !Or.has(e));
function Ar(e) {
	let t = [];
	return kr.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = +!!n.startsWith("scale");
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var jr = /* @__PURE__ */ new Set(["bottom", "right"]);
function Mr(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var Nr = ({ transform: e }) => wr(e, "x"), Pr = ({ transform: e }) => wr(e, "y"), Fr = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => Mr(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => Mr(e, i, "y", t, n, r),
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
	x: Nr,
	y: Pr,
	translateX: Nr,
	translateY: Pr
}, Q = /* @__PURE__ */ new Set(), Ir = !1, Lr = !1, Rr = !1;
function zr() {
	if (Lr) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		Q.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), jr.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = Ar(e);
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
	Lr = !1, Ir = !1, Q.forEach((e) => e.complete(Rr)), Q.clear();
}
function Br() {
	Q.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (Lr = !0);
	});
}
function Vr() {
	Rr = !0, Br(), zr(), Rr = !1;
}
function Hr(e, t, n) {
	if (typeof e == "string") {
		if (ge(e) || ve(e)) return parseFloat(e);
		if (!U.test(e) && U.test(n)) return mr(t, n);
	}
	return e ?? void 0;
}
var Ur = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (Q.add(this), Ir || (Ir = !0, G.read(Br), G.resolveKeyframes(zr))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = Hr(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		hr(e);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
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
}, Wr = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function Gr(e, t, n) {
	Wr(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var Kr = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function qr(e, t) {
	let n = /* @__PURE__ */ ye(e);
	return () => Kr[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var Jr = /* @__PURE__ */ qr(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Yr = /*@__PURE__*/ qr(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), Xr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, Zr = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ Xr([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ Xr([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ Xr([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ Xr([
		.33,
		1.53,
		.69,
		.99
	])
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function Qr(e, t) {
	if (e) return typeof e == "function" ? Yr() ? sn(e, t) : "ease-out" : /* @__PURE__ */ We(e) ? Xr(e) : Array.isArray(e) ? e.map((e) => Qr(e, t) || Zr.easeOut) : Zr[e];
}
// node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function $r(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = Qr(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), e.animate(u, f);
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function ei(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function ti({ type: e, ...t }) {
	return ei(e) && Yr() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var ni = class extends Qn {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e, typeof process < "u" && process.env.NODE_ENV !== "production" && k(typeof e.type != "string", "Mini animate() doesn't support \"type\" as a string.", "mini-spring");
		let c = ti(e);
		this.animation = $r(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
			if (this.animation.onfinish = null, this.finishedTime = this.time, !i) {
				let e = Gn(r, this.options, o, this.speed);
				this.updateMotionValue?.(e), Gr(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		}, Zn(this, e, c);
	}
	play() {
		this.isStopped || (this.manualStartTime = null, this.animation.onfinish = this.onFinish, this.animation.play(), this.state === "finished" && this.updateFinished());
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.isStopped || (this.animation.onfinish = this.onFinish), this.animation.finish?.();
	}
	cancel() {
		this.animation.onfinish = null;
		try {
			this.animation.cancel();
		} catch {}
	}
	stop() {
		this.isStopped || (this.isStopped = !0, this.state !== "idle" && this.finishedTime === null && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel()));
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ M(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ M(e);
	}
	get time() {
		return /* @__PURE__ */ M(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ j(e), t && (this.animation.pause(), this.updateFinished());
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, onAttach: t, observe: n }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = this.onFinish = null, e && Jr() ? (this.animation.timeline = e, t?.(this.animation), be) : n(this);
	}
}, ri = {
	anticipate: Fe,
	backInOut: Pe,
	circInOut: Re
};
function ii(e) {
	return e in ri;
}
function ai(e) {
	typeof e.ease == "string" && ii(e.ease) && (e.ease = ri[e.ease]);
}
var oi = class extends ni {
	constructor(e) {
		ai(e), qn(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	elapsed() {
		return this.state === "running" ? (P.now() - this.startTime) * this.speed : this.time * 1e3;
	}
	sample(e) {
		if (!this.sampler) {
			let { motionValue: e, onUpdate: t, onComplete: n, onPlay: r, onStop: i, element: a, ...o } = this.options;
			this.sampler = new J({
				...o,
				autoplay: !1
			}), this.sampler.stop();
		}
		return this.sampler.sample(Math.max(0, e)).value;
	}
	liveValue() {
		let { state: e } = this;
		if (e === "running" || e === "paused") return this.sample(this.elapsed());
	}
	updateMotionValue(e) {
		let { motionValue: t, element: n, name: r } = this.options;
		if (!t) return;
		if (e !== void 0) {
			t.set(e);
			return;
		}
		let { speed: i } = this, a = this.elapsed(), o = this.state === "running" && i ? D(0, 10, a) : 0, s = this.sample(a);
		n && r && Gr(n, r, s), t.setWithVelocity(this.sample(a - o * Math.sign(i)), s, o / Math.abs(i || 1));
	}
}, si = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (U.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function ci(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function li(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = si(i, t), s = si(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && O(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : ci(e) || (n === "spring" || ei(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function ui(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var di = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), fi = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function pi(e) {
	for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && fi.test(e[t])) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
var mi = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), hi = /* @__PURE__ */ new Set([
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
]), gi = () => !A.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function _i(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e;
	if (!n || !(di.has(n) || hi.has(n))) return !1;
	let c = t?.owner?.current;
	if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
	let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
	return gi() && (di.has(n) || hi.has(n) && pi(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia" && !mi(e);
}
// node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var vi = (e, t) => t && typeof e == "number" ? t.transform(e) : e, yi = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
};
Z.length;
var bi = {}, xi = (e, t, n = vi(t, sr[e])) => (bi[e] || (bi[e] = (yi[e] || e) + "(")) + n + ")", Si = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale"), Ci = /* @__PURE__ */ new WeakMap(), wi = 200, Ti = .001, Ei = .1, Di = .001, Oi = 100, ki = 100, Ai = /* @__PURE__ */ new Set([
	"linear",
	"easeIn",
	"easeOut",
	"easeInOut"
]), ji = (e) => Ai.has(e), Mi = /* @__PURE__ */ new WeakMap(), Ni = (e, t) => {
	let n = Mi.get(e);
	return n?.[0] !== t && (n = [t, "linear(" + K(Array(t + 1)).map((t) => er(e(t)) + " " + er(t * 100) + "%") + ")"], Mi.set(e, n)), n[1];
}, Pi = (e, t) => Math.min(wi, Math.max(2, Math.ceil((t - e) / 10))), Fi = (e, t) => Math.abs(e - t) <= Ti, Ii = (e, t) => e - t, Li = (e, t, n) => K(Array(n + 1)).map((n) => W(e, t, n)), Ri = (e) => e.motionValue.owner, zi = (e) => Ci.get(e), Bi = ({ state: e }) => e === "idle" || e === "finished", Vi = (e, t) => e.latestValues ? e.latestValues[t] : e.getValue(t)?.get(), Hi = ({ name: e, motionValue: t }) => e && Z.includes(e) && t?.owner?.current instanceof HTMLElement && gi() && Yr();
function Ui(e) {
	let t = Ri(e), { onUpdate: n, transformTemplate: r } = t.getProps();
	return !e.isHandoff && !n && !e.hasOnUpdate && !r && e.type !== "inertia" && (Vi(t, "transform") || "none") === "none" && !Vi(t, "pathRotation") && !t.projection?.isProjecting() && !mi(e);
}
var Wi = class {
	constructor(e, t, n, r) {
		this.element = e, this.update = t, this.makeDriver = n, this.animation = r;
	}
	get js() {
		return this.driver ||= this.makeDriver(this.update);
	}
	now() {
		return this.driver || this.makeDriver !== on ? this.js.now() : N.isProcessing ? N.timestamp : P.now();
	}
	start(e = !0) {
		let t = zi(this.element);
		!t || t.isJS ? this.js.start(e) : t.schedule(!1, !e);
	}
	stopJS() {
		this.driver?.stop();
	}
	stop() {
		this.stopJS();
		let e = zi(this.element);
		e && !e.isFinishing && e.release(this.animation);
	}
}, Gi, Ki = class extends J {
	constructor(e) {
		let t = Ri(e).current, { driver: n = on } = e, r, i = Ui(e);
		e.driver = (e) => new Wi(t, e, n, r), super(e), r = this;
		let a = this.driver;
		a && (a.animation = this), this.canAccelerate = i;
		let { stop: o } = this;
		this.stop = () => {
			this.isAccelerated() && this.sync(), o();
		};
	}
	offsets() {
		let { keyframes: e, times: t } = this.options;
		return t || (this.offsetsOf !== e && (this.offsetsOf = e, this.cachedOffsets = K(e)), this.cachedOffsets);
	}
	get group() {
		return zi(Ri(this.options).current);
	}
	get js() {
		return this.driver?.js;
	}
	stopJS() {
		this.driver?.stopJS();
	}
	get name() {
		return this.options.name;
	}
	timing() {
		let { startTime: e, speed: t, totalDuration: n } = this, { delay: r = 0, repeatType: i } = this.options;
		return this.holdTime === null ? n === Infinity ? [e + r / t, this.resolvedDuration * (i === "loop" ? 1 : 2) / t || 1] : [e + (r + n) / t, 0] : [Infinity, 0];
	}
	isAccelerated() {
		let { group: e, state: t } = this;
		return e?.tracks.has(this) && !e.isJS && this.canAccelerate && (t === "running" || t === "paused");
	}
	liveValue() {
		return this.isAccelerated() ? this.sampleAt(P.now()) : void 0;
	}
	tween() {
		let { keyframes: e, type: t, repeat: n, delay: r = 0 } = this.options, i = -1;
		if (n || t !== q || this.holdTime !== null) return;
		for (let t = 1; t < e.length; t++) if (e[t] !== e[t - 1]) {
			if (i >= 0) return;
			i = t - 1;
		}
		let { ease: a } = this.options;
		/* @__PURE__ */ He(a) && (a = a[i]);
		let o = this.offsets(), s = (e) => this.startTime + (r + o[e] * this.totalDuration) / this.speed;
		if (i >= 0) {
			let e = /* @__PURE__ */ We(a) ? Xr(a) : ji(a) ? Zr[a] : qe(a);
			return [
				s(i),
				s(i + 1),
				typeof e == "string" || Fi(e(0), 0) && Fi(e(1), 1) ? e : void 0
			];
		}
	}
	boundaries(e, t) {
		let { startTime: n, speed: r, resolvedDuration: i, options: a } = this, { delay: o = 0, repeat: s = 0, repeatDelay: c = 0, repeatType: l, type: u } = a, d = (u || q) === q ? this.offsets() : [0, 1], f = n + o / r, p = [];
		if (this.holdTime !== null || !(i > 0)) return p;
		for (let n = Math.max(0, Math.floor((e - f) * r / i)); n <= s; n++) {
			let a = f + n * i / r;
			if (a > t) break;
			for (let o of d) {
				let s = a + (n % 2 && l && l !== "loop" ? 1 - o : o) * (i - c) / r;
				s > e && s < t && p.push(s);
			}
		}
		return p;
	}
	numberAt(e) {
		return parseFloat(this.sampleAt(e, !0));
	}
	sync() {
		let e = P.now(), t = this.sampleAt(e, !0);
		this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(e - 10, !0) : t, t, 10);
	}
	play() {
		this.isStopped || ((this.group || Yi(Ri(this.options))).tracks.add(this), super.play());
	}
	pause() {
		super.pause(), this.isAccelerated() && this.group.schedule(!1);
	}
	complete() {
		super.complete();
		let { group: e } = this;
		e && !e.isJS && this.tick(P.now());
	}
	get time() {
		return this.isAccelerated() ? /* @__PURE__ */ M(D(0, this.totalDuration, this.at(P.now()) - (this.options.delay || 0))) : super.time;
	}
	set time(e) {
		(Gi ??= Object.getOwnPropertyDescriptor(J.prototype, "time").set).call(this, e);
	}
	attachTimeline(e) {
		return this.canAccelerate = !1, this.group?.demote(!0), super.attachTimeline(e);
	}
}, qi, Ji = (e) => {
	qi || queueMicrotask(() => {
		let e = qi;
		qi = void 0, e.forEach((e) => e());
	}), (qi ||= []).push(e);
};
function Yi(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = {}, a = [], o = /* @__PURE__ */ new Map(), s = [], c = !1, l = !1, u = !1, d = !1, f = -Infinity, p, m = Infinity, h, g = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, _ = (t, n) => {
		let o = {};
		for (let s of t === void 0 ? Z : a) {
			let a = r.get(s), c = t === void 0 ? Vi(e, s) : a ? a.sampleAt(n > t && !a.timing()[1] ? n : t) : i[s];
			c !== void 0 && (o[s] = c);
		}
		return o;
	}, v = (e, t) => {
		let n = "";
		for (let r in e) {
			let i = e[r];
			t && Si(r, i) || (n += xi(r, i) + " ");
		}
		return (t ? n.trim() : n) || "none";
	}, y = (e, t) => v(_(e, t)), b = (e = _()) => {
		t.style.transform = v(e, !0);
	}, x = (e) => {
		e.onfinish = e.oncancel = null, e.cancel();
	}, S = (e = !0) => {
		clearTimeout(p), m = Infinity, h = void 0, e && b(), s.forEach(({ animation: e }) => x(e)), s = [];
	}, C = (e, n) => new Animation(new KeyframeEffect(t, e, n)), w = (e, t, n = Infinity) => {
		let r = {
			animation: e,
			offset: t,
			end: n
		};
		e.startTime = P.now() + t, n < Infinity && (e.onfinish = () => {
			r.isDone = !0, s.some((e) => e.end === Infinity) && (x(e), s = s.filter((e) => e !== r)), E.schedule(!1);
		}), e.oncancel = () => s.includes(r) && E.demote(), s.push(r);
	}, ee = (e, t, n) => {
		let r = (t, n) => Math.abs(e(n) - e(t)), i = r(t, n);
		for (; n - t > .01;) {
			let e = (t + n) / 2;
			r(t, e) > r(e, n) ? n = e : t = e;
		}
		return r(t, n) > i / 2 ? [t, n] : [];
	}, te = (e, t, n, r) => {
		let i = Pi(t, n);
		if (r.length * 4 > i) return;
		let a;
		for (let r of e) {
			let e = r.numberAt(t), i = (r.numberAt((t + n) / 2) - e) / (r.numberAt(n) - e);
			if (i === i) {
				if (a === void 0) a = i;
				else if (!Fi(i, a)) return;
			}
		}
		let o = Li(t, n, i).concat(r).sort(Ii), s = (e) => /* @__PURE__ */ Se(t, n, e), c, l;
		for (let n of e) {
			let e = n.numberAt(t), r = o.map((t) => n.numberAt(t) - e), i = r[r.length - 1], a = r.some((e) => Math.abs(e) * Ti > Math.abs(i)) ? 0 : i, s = r.map((e) => a ? e / a : e);
			if (a && !c) c = s, l = (t) => (n.numberAt(t) - e) / a;
			else if (s.some((e, t) => !Fi(e, a && c[t]))) return;
		}
		if (!c || c.every((e, t) => Fi(e, s(o[t])))) return "linear";
		let u = [], d = (e, t = l(e)) => u.push(er(t) + " " + er(s(e) * 100) + "%");
		return c.forEach((e, t) => {
			t && Math.abs(e - c[t - 1]) > .2 && ee(l, o[t - 1], o[t]).forEach((e) => d(e)), d(o[t], e);
		}), "linear(" + u + ")";
	}, ne = (e, t, n, r) => {
		let i = [t], a = [], o = n, s = t;
		for (let r of e) {
			let e = r.tween();
			if (e?.[2] !== "linear") {
				let [i, c] = r.timing(), [l, u] = e || [t, c ? n : i];
				o = Math.min(o, l), s = Math.max(s, u), a.push(r);
			}
		}
		o = Math.max(t, o), s = Math.min(n, s);
		let c = (e, t) => a.every((n) => !(Math.abs(n.numberAt((e + t) / 2) - (n.numberAt(e) + n.numberAt(t)) / 2) > (n.name.startsWith("scale") ? Di : Ei))), l = (t, n, r) => {
			if (n - t < 1 || c(t, n)) i.push(n);
			else if (r < 4) l(t, (t + n) / 2, r + 1), l((t + n) / 2, n, r + 1);
			else {
				for (let r of e) i.push(...ee((e) => r.numberAt(e), t, n));
				i.push(n);
			}
		}, u = s > o ? Li(o, s, Math.ceil((s - o) / 100)) : [];
		u.push(n);
		for (let e of r) u.push(e, Math.min(e + .01, n));
		let d = t;
		for (let e of u.sort(Ii)) e > d && l(d, e, 0), d = e;
		return i.sort(Ii);
	}, re = (e) => {
		let t;
		for (let n of e) {
			let e = n.tween();
			if (!e || t && (Math.abs(e[0] - t[0]) > 1 || Math.abs(e[1] - t[1]) > 1)) return;
			t = [
				e[0],
				e[1],
				!t || e[2] === t[2] ? e[2] : void 0
			];
		}
		return t;
	}, T = (e, t, n, r, i = { fill: "both" }, a) => {
		let o = r ? [] : e.flatMap((e) => e.boundaries(t, n)), s = r || te(e, t, n, o), c = s ? [t, n] : ne(e, t, n, o), l = c.map((e) => y(e, a)), u = { transform: l };
		return s || (u.offset = c.map((e) => /* @__PURE__ */ Se(t, n, e))), l.every((e) => e === l[0]) && (b(_(t, a)), u = null), C(u, {
			...i,
			duration: n - t,
			easing: s || "linear"
		});
	}, ie = (e) => {
		let t = P.now() + e;
		t < m && (clearTimeout(p), m = t, p = setTimeout(() => {
			m = Infinity, E.schedule(!1);
		}, e));
	}, ae = (t) => {
		let c = t, l = 0, u = 0, d = [], f = [], p = /* @__PURE__ */ new Set();
		r.clear(), o = /* @__PURE__ */ new Map();
		for (let e of n) {
			r.set(e.name, e);
			let [n, i] = e.timing(), a = n === Infinity;
			if (o.set(e, [
				e.at(t),
				e.speed,
				a
			]), !a) {
				if (e.speed < 0) return;
				if (i) {
					if (l) {
						let e = (n - u) / i;
						if (Math.abs(i - l) > 1 || Math.abs(e - Math.round(e)) * l > 1) return;
					} else l = i, u = n;
					f.push(e);
				} else p.add(n);
				d.push(e), c = Math.max(c, n);
			}
		}
		i = {}, a = Z.filter((t) => {
			if (r.has(t)) return !0;
			let n = i[t] = Vi(e, t);
			return n !== void 0 && !Si(t, n);
		}), S(!1);
		let m = !l && re(d);
		try {
			if (c > t) {
				let e;
				if (m && m[1] > t) {
					let [n, r, i] = m;
					if (n - t > ki) return d.forEach((e) => e.sync()), ie(h = n - t - ki), !0;
					e = typeof i == "string" ? i : i ? Ni(i, Pi(n, r)) : te(d, n, r, []), e && w(T(d, n, r, e, {
						fill: "both",
						endDelay: c - r
					}), n - t, c - n);
				}
				e || w(T(d, t, c), 0, c - t), p.forEach((e) => e < c - 1 && w(C(null, { duration: e - t }), 0, e - t));
			}
			if (l) {
				let e = u + Math.floor((c - u) / l) * l;
				w(T(f, e, e + l, void 0, {
					iterations: Infinity,
					iterationStart: (c - e) / l,
					fill: "forwards"
				}, c), c - t);
			}
		} catch {
			return;
		}
		return s.length || S(), !0;
	}, oe = (e, t) => {
		let r, i = 0;
		for (let t of n) {
			let n = o.get(t);
			if (!n) return !1;
			let [a, c, l] = n, u = t.at(e), d = t.timing()[0] === Infinity;
			if (l) {
				if (d && (u === a || !s.length)) continue;
				return !1;
			}
			let f = (u - a) / c, p = d ? 0 : t.speed / c;
			if (r === void 0) r = f, i = p;
			else if (Math.abs(f - r) > 1 || p !== i) return !1;
		}
		if (r === void 0) return !0;
		if (!s.length) {
			if (h === void 0 || t && i) return !1;
			if (i) {
				let e = (h - r) / i;
				if (e < 1) return !1;
				ie(e);
			}
			return !0;
		}
		for (let { offset: e, end: n, isDone: i } of s) {
			let a = r - e;
			if (n < Infinity && (i ? a < n - 1 : a < 0 && (t || e <= 0) || a >= n)) return !1;
		}
		for (let { animation: t, offset: n, isDone: a } of s) {
			if (a) continue;
			let o = r - n;
			i && t.updatePlaybackRate && t.playState === "running" && Math.abs(Number(t.currentTime) - o) < 20 ? t.playbackRate !== i && t.updatePlaybackRate(i) : i ? (t.playbackRate !== i && (t.playbackRate = i), t.startTime = e - o / i) : (t.startTime = null, t.currentTime = o);
		}
		return !0;
	}, se = () => !n.size && (u = !0, zi(t) === E && Ci.delete(t), E.isJS || S(), !0), ce = () => {
		let t = P.now();
		if (E.isJS || (E.isFinishing = !0, n.forEach((n) => {
			let [r, a] = n.timing();
			n.state === "running" && n.speed > 0 && !a && r <= t + 1 && (n.complete(), i[n.name] = Vi(e, n.name), o.has(n) || (c = !0));
		}), E.isFinishing = !1), l = !1, u || (n.forEach((e) => Bi(e) && n.delete(e)), se())) return;
		for (let e of n) if (!e.canAccelerate) return E.demote(!0);
		E.isJS && (E.isJS = !1, c = !0, n.forEach((e) => e.stopJS()));
		let r = c, a = d;
		if (c = d = !1, r || !oe(t, a)) {
			if (a) {
				if (t - f < Oi) return E.demote();
				f = t;
			}
			if (!ae(t)) return E.demote();
		} else if (h !== void 0 && !a) return;
		n.forEach((e) => e.timing()[0] === Infinity && e.sync());
	}, E = {
		tracks: n,
		isJS: !1,
		isFinishing: !1,
		schedule(e, t) {
			u || (c ||= e, d ||= !!t, l || (l = !0, N.isProcessing ? G.render(ce, !1, !0) : Ji(ce)));
		},
		release(e) {
			Bi(e) && n.delete(e), se() || E.schedule(!0);
		},
		check() {
			if (!E.isJS) {
				for (let t in i) if (Vi(e, t) !== i[t] && !g(t)) return E.schedule(!0, !0);
			}
		},
		demote(e) {
			if (!(E.isJS || u)) return n.forEach((t) => {
				t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
			}), E.isJS = !0, o = /* @__PURE__ */ new Map(), S(), n.forEach((e) => e.state === "running" && e.js?.start()), !0;
		}
	};
	return Ci.set(t, E), E;
}
// node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
var Xi = class extends Qn {
	constructor(e) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = P.now();
		let { keyframes: t, name: n, motionValue: r, element: i } = e, a = e;
		a.autoplay ??= !0, a.delay ??= 0, a.type ??= "keyframes", a.repeat ??= 0, a.repeatDelay ??= 0, a.repeatType ??= "loop";
		let o = i?.KeyframeResolver || Ur;
		this.keyframeResolver = new o(t, (e, t, n) => this.onKeyframesResolved(e, t, a, !n), n, r, i), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, r) {
		this.keyframeResolver = void 0;
		let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
		this.resolvedAt = P.now();
		let u = li(e, i, a, o);
		u || ((A.instantAnimations || !s) && l?.(Gn(e, n, t)), e[0] = e[e.length - 1], ui(n), n.repeat = 0);
		let { onComplete: d } = n;
		n.finalKeyframe = t, n.keyframes = e, n.onComplete = () => {
			d?.(), this.notifyFinished();
		};
		let f = u && !c && _i(n), p = !f && Hi(n);
		r && (f || p || this.resolvedAt !== this.createdAt) && (n.startTime ??= Yn(this.createdAt, this.resolvedAt));
		let m;
		if (f) {
			n.element = n.motionValue?.owner?.current;
			try {
				m = new oi(n);
			} catch {
				m = new J(n);
			}
		} else m = p ? new Ki(n) : new J(n);
		this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline), void 0), this._animation = m;
	}
	get finished() {
		return this._animation ? this._animation.finished : super.finished;
	}
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
	liveValue() {
		return this._animation?.liveValue?.();
	}
	get animation() {
		return this._animation || (this.keyframeResolver?.resume(), Vr()), this._animation;
	}
	get duration() {
		return this.animation.duration;
	}
	get iterationDuration() {
		return this.animation.iterationDuration;
	}
	get time() {
		return this.animation.time;
	}
	set time(e) {
		this.animation.time = e;
	}
	get speed() {
		return this.animation.speed;
	}
	get state() {
		return this.animation.state;
	}
	set speed(e) {
		this.animation.speed = e;
	}
	get startTime() {
		return this.animation.startTime;
	}
	attachTimeline(e) {
		return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
	}
	play() {
		this.animation.play();
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.complete();
	}
	cancel() {
		this._animation?.cancel(), this.keyframeResolver?.cancel();
	}
}, Zi = class {
	constructor(e) {
		this.stop = () => {
			for (let e of this.animations) e.stop();
		}, this.animations = e.filter(Boolean);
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
		return Qi(this.animations, "duration");
	}
	get iterationDuration() {
		return Qi(this.animations, "iterationDuration");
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
function Qi(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var $i = class extends Zi {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
}, ea = 30, ta = (e) => !isNaN(parseFloat(e)), na = { current: void 0 }, ra = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = P.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = P.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = ta(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && Ee(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? this.onChangeSubscribe(t) : ((n = this.events)[e] || (n[e] = new Ce())).add(t);
	}
	onChangeSubscribe(e) {
		let { events: t } = this;
		return !t.change && !this.changeSubscriber ? this.changeSubscriber = e : (t.change || (t.change = new Ce(), t.change.add(this.changeSubscriber), this.changeSubscriber = void 0), t.change.add(e)), () => {
			this.changeSubscriber === e ? this.changeSubscriber = void 0 : t.change?.remove(e), this.stopIfUnobserved();
		};
	}
	stopIfUnobserved() {
		G.read(() => {
			!this.changeSubscriber && !this.events.change?.getSize() && this.stop();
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
		this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		t && (this.updatedAt = P.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
	}
	dirty() {
		let { current: e, changeSubscriber: t } = this;
		t ? t(e) : this.events.change?.notify(e);
	}
	addDependent(e) {
		(this.dependents ||= /* @__PURE__ */ new Set()).add(e);
	}
	removeDependent(e) {
		this.dependents?.delete(e);
	}
	get() {
		na.current?.push(this);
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
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > ea) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, ea);
		return /* @__PURE__ */ we(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
	}
	start(e) {
		return new Promise((t) => this.run(e, t));
	}
	run(e, t) {
		this.stop(), this.hasAnimated = !0;
		let n = !1, r;
		r = e(() => {
			n = !0, this.events.animationComplete?.notify(), this.animation === r && (this.animation = void 0), t?.();
		}), n || (this.animation = r), this.events.animationStart?.notify();
	}
	stop() {
		this.animation && (this.animation.stop(), this.events.animationCancel?.notify()), this.animation = void 0;
	}
	isAnimating() {
		return !!this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
	}
};
function ia(e, t) {
	return new ra(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function aa(e, t) {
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
function oa(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : aa(n, e);
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var sa = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, ca = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), la = {
	type: "keyframes",
	duration: .8
}, ua = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, da = (e, { keyframes: t }) => t.length > 2 ? la : Er.has(e) ? e.startsWith("scale") ? ca(t[1]) : sa : ua, fa = /* @__PURE__ */ new Set([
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
function pa(e) {
	for (let t in e) if (!fa.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var ma = (e, t, n, r = {}, i, a) => (o) => {
	let s = oa(r, e) || {}, c = s.delay || r.delay || 0, { elapsed: l = 0 } = r;
	l -= /* @__PURE__ */ j(c);
	let u = {
		keyframes: Array.isArray(n) ? n : [null, n],
		ease: "easeOut",
		velocity: t.getVelocity(),
		...s,
		delay: -l,
		onUpdate: (e) => {
			t.set(e), s.onUpdate && s.onUpdate(e);
		},
		onComplete: () => {
			o(), s.onComplete && s.onComplete();
		},
		name: e,
		motionValue: t,
		element: a ? void 0 : i,
		hasOnUpdate: !!s.onUpdate
	};
	pa(s) || Object.assign(u, da(e, u)), u.duration &&= /* @__PURE__ */ j(u.duration), u.repeatDelay &&= /* @__PURE__ */ j(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
	let d = !1;
	if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (ui(u), u.delay === 0 && (d = !0)), (A.instantAnimations || A.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, ui(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a && t.get() !== void 0) {
		let e = Gn(u.keyframes, s);
		if (e !== void 0) {
			G.update(() => {
				u.onUpdate(e), u.onComplete();
			});
			return;
		}
	}
	return s.isSync ? new J(u) : new Xi(u);
}, ha = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function ga(e) {
	let t = ha.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var _a = 4;
function va(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && k(n <= _a, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = ga(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return ge(e) ? parseFloat(e) : e;
	}
	return Ze(i) ? va(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var ya = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...Z
]), ba = (e) => !!(e && e.getVelocity), xa = {
	test: (e) => e === "auto",
	parse: (e) => e
}, Sa = (e) => (t) => t.test(e), Ca = [
	I,
	B,
	z,
	R,
	mt,
	pt,
	xa
], wa = (e) => Ca.find(Sa(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function Ta(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || ve(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Ea = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function Da(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !Ea.has(t) && Et(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = mr(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var Oa = class extends Ur {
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
		for (let t = 0; t < e.length; t++) if ($e(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), Ze(r))) {
				let i = va(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !ya.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = wa(r), o = wa(i);
		if ($e(r) !== $e(i) && Fr[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (Dr(a) && Dr(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else Fr[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || Ta(e[t])) && n.push(t);
		n.length && Da(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return Fr[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
}, ka = [];
function Aa(e) {
	process.env.NODE_ENV !== "production" && k(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), ja(e), ka.unshift(e);
}
function ja(e) {
	me(ka, e);
}
function Ma(e) {
	return ka.find((t) => t.test(e));
}
function Na(e, t, n = {}, r) {
	let i = [], { velocity: a, path: o } = n, s = n.reduceMotion ?? r?.shouldReduceMotion;
	o?.animateValues && r && (t = { ...t }, o.animateValues(e, t, n, 0, i));
	for (let o in t) {
		if (o === "transition" || o === "transitionEnd") continue;
		let c = t[o];
		if (c === void 0) continue;
		let l = e(o), u = l.get();
		u !== void 0 && !l.isAnimating() && !Array.isArray(c) && c === u && !a ? G.update(() => l.set(c)) : (l.run(ma(o, l, c, s && ya.has(o) ? { type: !1 } : n, r)), l.animation && i.push(l.animation));
	}
	let { transitionEnd: c } = t;
	if (c) {
		let t = () => G.update(() => {
			for (let t in c) e(t).set(c[t]);
		});
		i.length ? Promise.all(i).then(t) : t();
	}
	return i;
}
function Pa(e, t, n, r, i) {
	let a, o = !1, s = Na((r) => {
		let s = a?.[r] ?? e.get(t, r);
		if (!s) {
			let c;
			if (!i) {
				let i = n[r];
				c = Fa(i) ?? e.read(t, r, i), process.env.NODE_ENV !== "production" && k(c !== void 0, `"${r}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value");
			}
			s = ia(c, { owner: i }), o ? e(t, { [r]: s }) : (a ||= {})[r] = s;
		}
		return s;
	}, n, r, i);
	return o = !0, a && e(t, a), s;
}
function Fa(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function Ia(e) {
	return _e(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function La(e) {
	return _e(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var $ = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function Ra(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : $.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/effects/MotionValueState.mjs
var za = class {
	constructor(e = G.render) {
		this.step = e, this.values = /* @__PURE__ */ new Map(), this.pending = [], this.numPending = 0, this.flush = () => {
			let { pending: e, numPending: t } = this;
			this.numPending = 0;
			for (let n = 0; n < t; n++) e[n]();
		};
	}
	set(e, t, n, r) {
		if (this.values.get(e)?.onRemove(), r) for (let e of this.values.values()) e.value === r && (n = e.render);
		let i = () => n && this.schedule(n);
		t.get() !== void 0 && i();
		let a = t.on("change", i), o = () => {
			a(), n && !r && this.cancel(n), this.values.get(e)?.onRemove === o && this.values.delete(e);
		};
		return this.values.set(e, {
			value: t,
			render: r ? void 0 : n,
			onRemove: o
		}), o;
	}
	get(e) {
		return this.values.get(e)?.value;
	}
	release() {
		let e = /* @__PURE__ */ new Map();
		return this.values.forEach((t, n) => {
			e.set(n, t.value), t.onRemove();
		}), this.transformKeys = this.transformValues = void 0, e;
	}
	schedule(e) {
		let { pending: t, numPending: n } = this;
		for (let r = 0; r < n; r++) if (t[r] === e) return;
		n || this.step(this.flush), t[this.numPending++] = e;
	}
	cancel(e) {
		let { pending: t } = this;
		for (let n = 0; n < this.numPending; n++) if (t[n] === e) {
			t[n] = t[--this.numPending];
			return;
		}
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function Ba(e, { step: t, ...n } = {}) {
	let r = /* @__PURE__ */ new WeakMap();
	return Object.assign((n, i) => {
		let a = r.get(n) ?? new za(t);
		r.set(n, a);
		let o = [];
		for (let t in i) {
			let r = i[t], s = e(n, a, t, r);
			o.push(s);
		}
		return () => {
			for (let e of o) e();
		};
	}, n, {
		get: (e, t) => r.get(e)?.get(t),
		flush: (e) => r.get(e)?.flush(),
		state: (e) => r.get(e)
	});
}
// node_modules/motion-dom/dist/es/effects/style/transform.mjs
function Va(e) {
	let t = "", { transformKeys: n = [], transformValues: r = {} } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e], a = r[i].getCurrent();
		a !== void 0 && (Si(i, a) || (t += (t && " ") + xi(i, a)));
	}
	let i = e.get("pathRotation")?.get();
	return i && (t += (t && " ") + xi("rotate", i)), t || "none";
}
// node_modules/motion-dom/dist/es/effects/style/index.mjs
var Ha = /* @__PURE__ */ new Set([
	"originX",
	"originY",
	"originZ"
]), Ua = (e, t) => vi(e.get(t)?.get(), Y[t]), Wa = (e, t, n, r) => {
	let i, a;
	if (Er.has(n)) {
		if (n !== "pathRotation") {
			let e = t.transformKeys ??= [];
			(t.transformValues ??= {})[n] = r, e.includes(n) || (e.push(n), e.sort((e, t) => Z.indexOf(e) - Z.indexOf(t)));
		}
		t.get("transform") || (!Ia(e) && !t.get("transformBox") && Wa(e, t, "transformBox", new ra("fill-box")), t.set("transform", new ra("none"), () => {
			Ci.get(e)?.check(), e.style.transform = Va(t);
		})), a = t.get("transform");
	} else Ha.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new ra(""), () => {
		let n = Ua(t, "originX") ?? "50%", r = Ua(t, "originY") ?? "50%", i = Ua(t, "originZ") ?? 0;
		e.style.transformOrigin = `${n} ${r} ${i}`;
	}), a = t.get("transformOrigin")) : i = Wr(n) ? () => {
		e.style.setProperty(n, r.getCurrent());
	} : () => {
		e.style[n] = vi(r.getCurrent(), Y[n]);
	};
	return t.set(n, r, i, a);
}, Ga = (e) => Ia(e) || La(e), Ka = (e, t) => {
	if (Er.has(t)) return Tr(e, t);
	let n = getComputedStyle(e), r = Wr(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, qa = /*@__PURE__*/ Ba(Wa, {
	test: Ga,
	read: Ka
});
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function Ja(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var Ya = [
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
function Xa(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var Za = (e, t, n, r, i = n) => {
	let a = Xa(e, i);
	!a && (i.startsWith("data") || i.startsWith("aria")) && (i = Ja(i));
	let o = Y[n] || Y[i], s = a ? () => {
		e[i] = vi(r.get(), Y[n]);
	} : () => {
		let t = vi(r.get(), o);
		t == null ? e.removeAttribute(i) : e.setAttribute(i, String(t));
	};
	return t.set(n, r, s);
};
// node_modules/motion-dom/dist/es/effects/svg/index.mjs
function Qa(e, t, n, r) {
	return G.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, r, () => {
		let t = r.get();
		e.setAttribute("stroke-dashoffset", `${-t}`);
	}) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new ra("1 1"), () => {
		let n = t.get("pathLength")?.get() ?? 1, r = t.get("pathSpacing")?.get();
		e.setAttribute("stroke-dasharray", `${n} ${r ?? 1 - Number(n)}`);
	}), t.set(n, r, void 0, t.get("stroke-dasharray")));
}
var $a = /*@__PURE__*/ Ba((e, t, n, r) => n.startsWith("path") && !Er.has(n) ? Qa(e, t, n, r) : n.startsWith("attr") ? Za(e, t, n, r, eo(n)) : n === "d" ? t.set(n, r, () => {
	let t = r.get()?.replace(/path\(|["')]/g, "");
	t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
}) : (Er.has(n) || Ha.has(n) || Wr(n) || n in e.style ? Wa : Za)(e, t, n, r), {
	test: La,
	read: (e, t) => Er.has(t) ? Y[t]?.default || 0 : Wr(t) || Ya.includes(t) ? Ka(e, t) || e.getAttribute(Ja(t)) || 0 : (t = eo(t), e.getAttribute(Ja(t)) ?? e.getAttribute(t) ?? void 0)
});
function eo(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function to({ top: e, left: t, right: n, bottom: r }) {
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
function no(e, t) {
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
// node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function ro(e, t) {
	return to(no(e.getBoundingClientRect(), t));
}
// node_modules/motion-dom/dist/es/animation/animate/element.mjs
var io = {}, ao = (e) => La(e) ? $a : qa, oo = class {
	constructor(e, t) {
		this.effect = e, this.current = t, this.KeyframeResolver = Oa;
	}
	getValue(e) {
		return this.effect.get(this.current, e);
	}
	readValue(e, t) {
		return this.effect.read(this.current, e, t);
	}
	render() {
		this.effect.flush(this.current);
	}
	measureViewportBox() {
		return ro(this.current);
	}
	getProps() {
		return io;
	}
};
function so(e, t, n, r) {
	if ($.current?.track(e), r) return Na((e) => r.getValue(e, null), t, n, r);
	let i = ao(e);
	return Pa(i, e, t, n, new oo(i, e));
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var co = /*@__PURE__*/ Ba((e, t, n, r) => t.set(n, r, () => {
	e[n] = r.get();
}), {
	test: (e) => _e(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	}
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function lo(e, t, n) {
	let r = ba(e) ? e : ia(e);
	return r.run(ma("", r, t, n)), r.animation;
}
// node_modules/motion-dom/dist/es/render/store.mjs
var uo = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function fo(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function po(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && fo(t) ? Ra(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function mo(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function ho(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function go(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ho(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function _o(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (me(e, i), r--);
	}
}
function vo(e, t, n, r, i, a) {
	_o(e, i, a);
	for (let o = 0; o < t.length; o++) e.push({
		value: t[o],
		at: W(i, a, r[o]),
		easing: /* @__PURE__ */ Ue(n, o)
	});
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function yo(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function bo(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var xo = "easeInOut", So = 20;
function Co(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : go(f, e, d, u);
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
				let c = Eo(e), { delay: l = 0, times: u = K(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: g = 0, ..._ } = n, { ease: v = t.ease || "easeOut", duration: b } = n;
				r.mixer ||= n.mixer;
				let x = typeof l == "function" ? l(a, s) : l, S = c.length, C = ei(d) ? d : i?.[d || "keyframes"];
				if (S <= 2 && C) {
					let e = 100;
					if (S === 2 && ko(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						..._
					};
					b !== void 0 && (n.duration = /* @__PURE__ */ j(b));
					let r = un(n, e, C);
					v = r.ease, b = r.duration;
				}
				b ??= o;
				let w = f + x;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let ee = u.length - c.length;
				if (ee > 0 && zn(u, ee), c.length === 1 && c.unshift(null), m && typeof process < "u" && process.env.NODE_ENV !== "production" && O(m < So, `Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${So} or apply repeat at the sequence level instead.`), m && m < So) {
					let e = b > 0 ? g / b : 0;
					b = mo(b, m, g);
					let t = [...c], n = [...u];
					v = Array.isArray(v) ? [...v] : [v];
					let r = [...v], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ je(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), v.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), v.push(e === 0 ? "linear" : /* @__PURE__ */ Ue(f, e - 1));
					}
					yo(u, m, e);
				}
				let te = w + b;
				vo(r, c, v, u, w, te), y = Math.max(x + b, y), p = Math.max(te, p);
			};
			if (ba(g)) {
				let e = wo(g, c);
				b(_, v, To("default", e));
			} else {
				let e = po(g, _, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					_ = _, v = v;
					let r = e[n], i = wo(r, c);
					for (let e in _) b(_[e], Do(v, e), To(e, i), n, t);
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
			a.sort(bo);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ Se(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(xo)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function wo(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function To(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function Eo(e) {
	return Array.isArray(e) ? e : [e];
}
function Do(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var Oo = (e) => typeof e == "number", ko = (e) => e.every(Oo);
// node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function Ao(e, t) {
	return ba(e) || typeof e == "number" || typeof e == "string" && !fo(t);
}
function jo(e, t, n, r) {
	let i = [];
	if (Ao(e, t)) i.push(lo(e, fo(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return i;
		let a = po(e, t, r), o = a.length;
		process.env.NODE_ENV !== "production" && k(!!o, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < o; e++) {
			let r = a[e], s = { ...n };
			"delay" in s && typeof s.delay == "function" && (s.delay = s.delay(e, o)), r instanceof Element ? i.push(...so(r, t, s, uo.get(r))) : i.push(...Pa(Ma(r) ?? co, r, t, s));
		}
	}
	return i;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function Mo(e, t, n, r) {
	let i = [], a = Co(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = ia(0);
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
	}), t, n, { spring: Fn }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion;
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...jo(n, e, {
			...t,
			reduceMotion: o
		}));
	}), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var No = 0;
function Po({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function Fo(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var Io = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function Lo(e) {
	e.pause(), e.time = 0, e.stop();
}
var Ro = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = $.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new $i(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + No++,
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
				name: "_m" + No++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = Po(this.options, n, r), a = Po(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (Lo(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, Lo(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = $.current;
		$.current = this.motionScope;
		let h;
		try {
			h = Mo(this.toSequence(f), {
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
			let e = this.clock = ia(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = lo(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new $i(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = Po(this.options, e, n);
		n > b && (n = Po(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), Io(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? Io(n, r) : r === void 0 ? n : Array.isArray(n) ? Fo(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : ho(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return Po(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
			this.repeatIndex += o, r?.(), t = i === "loop" ? e ? -1 : Infinity : n;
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
		return this.pause(), this.time = Po(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && me(e.animations, this);
		});
	}
};
// node_modules/framer-motion/dist/es/animation/animate/index.mjs
function zo(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function Bo(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = $.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (zo(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new Ro(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new Ro([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, jo(e, i, l, t));
		}
		return c;
	}
	return i;
}
var Vo = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Bo(), {
	addEffect: Aa,
	removeEffect: ja
}), Ho = class {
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
		return this.#d = Vo(e, this.#t, {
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
}, Uo = {
	width: /(?:^|;)\s*width\s*:\s*([\d.]+)px/i,
	height: /(?:^|;)\s*height\s*:\s*([\d.]+)px/i
};
function Wo(e, t) {
	let n = e?.match(Uo[t]);
	return n ? Number(n[1]) : void 0;
}
var Go = /\.(?:mp4|webm)$/i;
function Ko(e) {
	return {
		isSheet: e.endsWith(".json"),
		isMovie: Go.test(e)
	};
}
var qo = class g {
	sys;
	#e;
	constructor(e) {
		this.sys = e, this.#m = new oe(e, ""), this.#T = new ne((t, n) => e.cfg.searchPath(t, n), (t, n) => e.fetch(t, n), (t, n) => e.dec(t, n), (t) => e.decAB(t), e.crypto), this.#e = document.createElement("span"), this.#e.hidden = !0, this.#e.textContent = "", this.#e.style.cssText = `	z-index: ${2 ** 53 - 1};
			position: absolute; left: 0; top: 0;
			color: black;
			background-color: rgba(255, 255, 255, 0.7);`, document.body.appendChild(this.#e), this.#t.trace = (e) => this.#ut(e), this.#t.log = (e) => this.#ft(e, this.#r?.fn ?? "", this.#r?.lineNum ?? NaN);
	}
	destroy() {
		this.#C = !0, this.cancelAuto(), clearTimeout(this.#U), clearTimeout(this.#Y), clearTimeout(this.#ee), this.#ve(() => !0);
		for (let { tw: e } of Object.values(this.#re)) e.kill();
		for (let { tw: e } of Object.values(this.#De)) e.kill();
		this.#O.stopAll(), this.#I = void 0, this.#e.remove(), this.#E.destroy();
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
		let n = await this.#b(t);
		if (this.#r) this.#r.switchScript(n);
		else {
			let t = this.#r = new e(n);
			this.#s(t), t.defSetTrigger("sys:sn.sound.global_volume", (e) => {
				this.#O.setGlobalVol(Number(e)), this.#A();
			}), t.defSetTriggerSoundVol((e, n) => {
				let r = Number(t.getVal(`save:const.sn.sound.${e}.volume`) ?? 1);
				this.#O.setVol(e, r * Number(n));
			}), t.defSetTrigger("sys:sn.sound.movie_volume", () => this.#A()), t.defSetTrigger("save:sn.userFnTail", (e) => {
				let t = String(e);
				if (t.includes("@")) throw "この変数では文字「@」は禁止です";
				this.sys.cfg.userFnTail = t;
			}), await this.#g(t), E(this.sys.cfg);
		}
		this.go = () => this.#N(), this.$trgNext();
	}
	#s(e) {
		let { oCfg: t } = this.sys.cfg, n = {
			"const.sn.config.window.width": () => u.stageW,
			"const.sn.config.window.height": () => u.stageH,
			"const.sn.config.book.title": () => t.book.title,
			"const.sn.config.book.version": () => t.book.version,
			"const.sn.config.log.max_len": () => t.log.max_len,
			"const.sn.navigator.language": () => globalThis.navigator.language,
			"const.sn.screenResolutionX": () => globalThis.screen.width,
			"const.sn.screenResolutionY": () => globalThis.screen.height,
			"const.sn.isApp": () => !1,
			"const.sn.isDbg": () => !1,
			"const.sn.isDebugger": () => !1,
			"const.sn.isPackaged": () => !1,
			"const.sn.isFirstBoot": () => this.#h,
			"const.sn.needClick2Play": () => this.#O.needClick2Play(),
			"const.sn.sound.codecs": () => this.#O.codecs(),
			"const.sn.bookmark.json": () => this.#m.bookmarkJson(),
			"const.sn.isDarkMode": () => globalThis.matchMedia("(prefers-color-scheme: dark)").matches,
			"const.sn.platform": () => globalThis.navigator.userAgent,
			"const.sn.isPaging": () => this.#c.isPaging,
			"const.sn.aPageLog": () => this.#c.json()
		};
		for (let [t, r] of Object.entries(n)) e.defBuiltin(t, r);
		e.defBuiltin("const.sn.lay", () => {
			let { fore: e, back: t } = this.$fncs.getPages(), n = (e) => {
				if (!e) return;
				let t = e.left ?? 0, n = e.top ?? 0, r = w(e) ? (() => {
					let t = h(e.src);
					return {
						w: t?.w ?? 0,
						h: t?.h ?? 0
					};
				})() : C(e) ? {
					w: Wo(e.style, "width") ?? u.stageW,
					h: Wo(e.style, "height") ?? u.stageH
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
	#c = new te(() => this.sys.cfg.oCfg.log.max_len);
	#l;
	#u = [];
	#d = !1;
	#f() {
		this.$fncs.setReadBack(this.#c.isPaging || this.#d), this.$fncs.setStyPaging(String(this.#r?.getVal("save:const.sn.styPaging") ?? "") || "color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;");
	}
	page(e) {
		this.#F || (this.#F = !0, this.#p(e).catch(this.#i));
	}
	async #p(e) {
		let t = this.#r;
		if (!t) this.#F = !1;
		else {
			try {
				let n = this.#c.move(e);
				if (!n) {
					this.#f(), this.#F = !1;
					return;
				}
				this.#d = !0, this.#f(), t.restoreMarkPart(n.mark), t.clearOnResume = n.clearOnResume, this.#ue(null, "both"), this.#ve(() => !0), this.$fncs.replace(n.mark.sPages), this.#E.setPageState(this.$fncs.getForeIdx(), !1), this.#E.playback(n.mark.hPlgLay, []), this.#P = !1, this.#l = void 0, t.switchScript(await this.#b(n.fn), "", n.idx);
			} catch (e) {
				this.#d = !1, this.#F = !1, this.myTrace(`[page] ${String(e)}`, "ET");
				return;
			}
			this.#F = !1, this.#N();
		}
	}
	#m;
	#h = !0;
	async #g(e) {
		this.#m = new oe(this.sys, this.sys.cfg.oCfg.save_ns);
		try {
			this.#h = await this.#m.load();
		} catch (e) {
			this.myTrace(`セーブデータが壊れています。初期状態で起動します ${String(e)}`, "E"), this.#h = !0;
		}
		this.#h || (e.setSys(this.#m.data.sys), e.setKidoku(this.#m.data.kidoku), this.#O.setGlobalVol(Number(e.getVal("sys:sn.sound.global_volume") ?? 1)), this.#A()), e.setValNochk("sys:const.sn.cfg.ns", this.sys.cfg.oCfg.save_ns), this.#_();
	}
	setWinInf(e, t, n, r) {
		let i = this.#r;
		i && (i.setValNochk("sys:const.sn.nativeWindow.x", e), i.setValNochk("sys:const.sn.nativeWindow.y", t), i.setValNochk("sys:const.sn.nativeWindow.w", n), i.setValNochk("sys:const.sn.nativeWindow.h", r), this.#_());
	}
	#_() {
		let e = this.#r;
		e && (this.#m.data.sys = e.cloneSys(), this.#m.data.kidoku = e.getKidoku(), this.#m.flush());
	}
	#v(e = {}) {
		return {
			...this.#r.nowMarkPart(),
			sPages: this.$fncs.getPagesJson(),
			hPlgLay: this.#E.record(),
			json: e
		};
	}
	#y;
	async #b(e) {
		return this.#n[e] ??= new s(e, await this.#lt(e), this.#S());
	}
	#x;
	#S() {
		if (this.#x) return this.#x;
		let e = this.#x = new n(this.sys.cfg);
		return e.setEscape(this.sys.cfg.oCfg.init.escape), o(this.sys.cfg.oCfg.init.escape), e;
	}
	go() {}
	#C = !1;
	resumePlg() {
		this.#C || (this.#F = !1, this.#N());
	}
	navigateTo(e) {
		globalThis.open(e, "_blank");
	}
	jumpToLabelAndGo(e, t, n = "", r) {
		this.#r?.setValNochk("tmp:sn.eventArg", r ?? ""), this.#r?.setValNochk("tmp:sn.eventLabel", e), this.#M(e, t, n).catch(this.#i);
	}
	#w = !1;
	hoverCall(e, t = "") {
		let n = this.#r;
		n && e && (this.#w || this.#Fe || this.#F || this.#I && !this.#I.bypassOnCall || (this.#w = !0, n.setValNochk("tmp:sn.eventArg", ""), n.setValNochk("tmp:sn.eventLabel", e), this.#M(e, !0, t).catch(this.#i).finally(() => {
			this.#w = !1;
		})));
	}
	#T;
	attachFrameBox(e) {
		this.#T.attachBox(e);
	}
	#E = new re();
	attachPlgBox(e, t, n) {
		this.#E.attachBox(e, t, n);
	}
	getVal(e, t) {
		return this.#r?.getVal(e) ?? t;
	}
	#D(e) {
		let t = this.$fncs.getForeIdx();
		return e === "fore" ? t : 1 - t;
	}
	#O = new fe((e, t) => this.myTrace(e, t), (e, t) => this.sys.fetch(e, t), (e) => this.sys.decAB(e));
	unlockAudio() {
		this.#O.unlock();
	}
	needClick2Play() {
		return this.#O.needClick2Play();
	}
	playButtonSe(e, t) {
		if (!e) return;
		let n = this.#$e("button", e);
		if (!n) return;
		let r = Number(this.#r?.getVal(`sys:const.sn.sound.${t}.volume`) ?? 1);
		this.#O.play(t, n, {
			loop: !1,
			volume: r,
			speed: 1,
			pan: 0,
			start_ms: 0,
			end_ms: le,
			ret_ms: 0
		}).catch(this.#i);
	}
	#k;
	attachStageBox(e) {
		this.#k = e;
	}
	getMovieVolume() {
		let e = Number(this.#r?.getVal("sys:sn.sound.movie_volume") ?? 1) * Number(this.#r?.getVal("sys:sn.sound.global_volume") ?? 1);
		return e < 0 ? 0 : e > 1 ? 1 : e;
	}
	#A() {
		let e = this.#k;
		if (!e) return;
		let t = this.getMovieVolume();
		for (let n of e.querySelectorAll("video")) n.volume = t;
	}
	#j = /* @__PURE__ */ new Set();
	fireFullScrKey(e) {
		return this.#j.has(e) ? (this.$fncs.toggleFullScr(), !0) : !1;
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
		if (!t || this.#c.isPaging && this.#u.length > 0 && !this.#u.includes(e)) return !1;
		let n = t.beginEvent(e);
		return n ? n.url ? (this.navigateTo(n.url), !0) : (this.jumpToLabelAndGo(n.label, n.call, n.fn, n.arg), !0) : !1;
	}
	async #M(e, t, n) {
		let r = this.#r;
		if (r) {
			this.#P = !1;
			try {
				if (n && (n !== r.fn || !e)) {
					let i = await this.#b(n);
					t ? r.callToScript(i, e) : r.switchScript(i, e);
				} else t ? r.callToLabel(e) : r.jumpToLabel(e);
			} catch (e) {
				this.myTrace(`[button]/[event] ジャンプ先エラー fn:${n || r.fn} ${String(e)}`, "ET");
				return;
			}
			this.#N(!0);
		}
	}
	#N(e = !1) {
		if (this.#P) return;
		let t = this.#I;
		this.#w && !e || (t && !(e && t.bypassOnCall) ? t.canskip && t.skip() : this.#F || this.#Le().catch(this.#i));
	}
	#P = !1;
	#F = !1;
	#I;
	#L(e) {
		e ? (this.#I = e, this.#vt(!0)) : setTimeout(() => this.#N(), 0);
	}
	#R(e, t, n) {
		let r = this.#I;
		r?.kind === e && r.key === t && (this.#I = void 0, n ? setTimeout(() => this.#N(), 0) : this.#N());
	}
	#z;
	#B;
	#V(e, t) {
		clearTimeout(this.#z), this.#B = void 0, this.$fncs.setSkipping(e === "skip"), this.$fncs.isTyping() ? this.#B = {
			mode: e,
			msec: t
		} : this.#H(e, t);
	}
	#H(e, t) {
		this.#z = setTimeout(() => {
			this.#z = void 0, e === "skip" && this.$fncs.requestSkip(), this.#N();
		}, t);
	}
	onTypingDone() {
		if (!this.#B) return;
		let { mode: e, msec: t } = this.#B;
		this.#B = void 0, this.#H(e, t);
	}
	get isAutoPending() {
		return this.#B !== void 0 || this.#z !== void 0;
	}
	cancelAuto() {
		clearTimeout(this.#z), this.#z = void 0, this.#B = void 0, this.$fncs?.setSkipping(!1), this.#r?.cancelAutoSkip();
	}
	#U;
	#W = !1;
	#G = null;
	#K(e, t) {
		clearTimeout(this.#U), this.#W = e > 0, this.#G = t, this.#U = this.#W ? setTimeout(() => this.#q(), e) : void 0, this.#W ? this.#E.setPageState(this.$fncs.getForeIdx(), !0) : this.#r?.transDone(t);
	}
	#q() {
		clearTimeout(this.#U), this.#U = void 0;
		let e = this.#W;
		this.#W = !1;
		let t = this.$fncs.getForeIdx();
		this.$fncs.finishTrans(), e && (this.#r?.transDone(this.#G), this.#E.finishTrans(this.#G, t, [])), this.#R("trans", void 0, !1);
	}
	#J(e) {
		this.#L(this.#W ? {
			kind: "trans",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => {
				this.#q(), this.$fncs.requestSkip();
			}
		} : void 0);
	}
	#Y;
	#X = !1;
	#Z(e) {
		clearTimeout(this.#Y), this.#X = !0, this.#Y = setTimeout(() => this.#Q(), e.msec), this.$fncs.startQuake({
			hmax: e.hmax,
			vmax: e.vmax
		});
	}
	#Q() {
		clearTimeout(this.#Y), this.#Y = void 0, this.#X = !1, this.$fncs.finishQuake(), this.#R("quake", void 0, !1);
	}
	#$(e) {
		this.#L(this.#X ? {
			kind: "quake",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => this.#Q()
		} : void 0);
	}
	#ee;
	#te(e, t) {
		clearTimeout(this.#ee), this.#ee = setTimeout(() => this.#ne(), Math.max(0, e)), this.#L({
			kind: "wait",
			key: void 0,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#ne()
		});
	}
	#ne() {
		clearTimeout(this.#ee), this.#ee = void 0, this.#R("wait", void 0, !1);
	}
	#re = Object.create(null);
	#ie(e) {
		let n = this.$fncs.getLaySty(e.nm, e.page), { from: r, aTo: i, aPrp: a } = g.#oe(e, (e) => {
			let r = n[e] ?? t[e];
			if (r === void 0) throw `[tsy] ${e} は [lay ${e}=…] で寸法を明示したレイヤにしか使えません`;
			return r;
		}), o = [e.hTo, ...e.aPath ?? []], s = (e) => a.includes(e) && o.some((t) => t[e] && !t[e].rel), c = s("left"), l = s("top"), u = c ? l ? "xy" : "x" : l ? "y" : void 0;
		this.#se(e, r, i, () => {
			let t = {};
			for (let e of a) Object.assign(t, { [e]: r[e] });
			this.$fncs.chgLay({
				nm: e.nm,
				page: e.page,
				sty: t,
				...u ? { reposition: u } : {}
			});
		}, e.backlay ? () => {
			let t = {};
			for (let e of a) Object.assign(t, { [e]: r[e] });
			this.$fncs.chgLay({
				nm: e.nm,
				page: e.page === "fore" ? "back" : "fore",
				sty: t,
				...u ? { reposition: u } : {}
			});
		} : void 0);
	}
	#ae(e) {
		let t = this.#T.getSty(e.id), { from: n, aTo: r, aPrp: i } = g.#oe(e, (e) => t[e] ?? 0);
		this.#se(e, n, r, () => {
			let t = {};
			for (let e of i) Object.assign(t, { [e]: n[e] });
			this.#qe(this.#T.frame(e.id, t));
		});
	}
	static #oe(e, t) {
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
	#se(e, t, n, r, i) {
		let o = e.t === "tsy" ? {
			nm: e.nm,
			page: e.page
		} : {};
		this.#re[e.tw_nm]?.tw.kill(), delete this.#re[e.tw_nm];
		let s = {};
		for (let e of n) Object.assign(s, e);
		let c = () => {
			Object.assign(t, s), r(), i?.();
		};
		if (e.msec <= 0 && e.delay <= 0) {
			c(), this.#ce(e.tw_nm);
			return;
		}
		let l = a(e.ease), u = n.map((n) => {
			let i = new Ho(t).to(n, e.msec).delay(e.delay).easing(l).repeat(e.repeat).yoyo(e.yoyo).onUpdate(r);
			return i.onStart(() => {
				this.#re[e.tw_nm] = {
					end: c,
					tw: i,
					...o
				};
			}), i;
		});
		for (let e = 0; e < u.length; ++e) {
			let t = u[e], n = u[e + 1];
			n && t.chain(n);
		}
		let d = u[0];
		if (u[u.length - 1].onComplete(() => {
			c(), this.#ce(e.tw_nm);
		}), this.#re[e.tw_nm] = {
			end: c,
			tw: d,
			...o
		}, !e.chain) {
			d.start();
			return;
		}
		let f = this.#re[e.chain];
		if (!f) throw `${e.chain}は存在しない・または終了したトゥイーンです`;
		f.next = () => d.start();
	}
	#ce(e) {
		let { next: t } = this.#re[e] ?? {};
		delete this.#re[e], t?.(), this.#R("tsy", e, !0);
	}
	#le(e) {
		let t = this.#re[e];
		t && (t.tw.kill(), t.end()), this.#ce(e);
	}
	#ue(e, t) {
		for (let [n, r] of Object.entries(this.#re)) r.nm === void 0 || e && !e.includes(r.nm) || t !== "both" && r.page !== t || (r.tw.kill(), delete this.#re[n]);
	}
	#de(e, t) {
		this.#L(this.#re[e] ? {
			kind: "tsy",
			key: e,
			canskip: t,
			bypassOnCall: !0,
			skip: () => this.#le(e)
		} : void 0);
	}
	#fe = [];
	#pe = 0;
	#me(e) {
		if (e.fx.time <= 0) return;
		let t = ++this.#pe, n = setTimeout(() => this.#ge(t), e.fx.time);
		this.#fe.push({
			id: t,
			timer: n,
			endAt: Date.now() + e.fx.time,
			paused: null,
			aLayNm: e.aLayNm,
			page: e.page,
			name: e.fx.name
		});
	}
	#he(e, t) {
		let n = Date.now();
		for (let r of this.#fe) if (e(r)) {
			if (t) {
				if (r.paused) continue;
				clearTimeout(r.timer), r.paused = { remainMs: Math.max(0, r.endAt - n) };
			} else {
				if (!r.paused) continue;
				let { remainMs: e } = r.paused;
				r.paused = null, r.endAt = n + e, r.timer = setTimeout(() => this.#ge(r.id), e);
			}
		}
	}
	#ge(e) {
		let t = this.#fe.findIndex((t) => t.id === e);
		if (t >= 0) {
			let e = this.#fe[t];
			clearTimeout(e.timer), this.#fe.splice(t, 1), this.#_e(e);
		}
		let n = this.#I, r = n?.kind === "fx" ? n.key : void 0;
		r && (r.delete(e), r.size > 0 || this.#R("fx", r, !0));
	}
	#_e(e) {
		this.$fncs.chgFx({
			aLayNm: e.aLayNm ? [...e.aLayNm] : null,
			page: e.page,
			mode: "done",
			names: e.name ? [e.name] : null
		});
	}
	#ve(e) {
		for (let t = this.#fe.length; --t >= 0;) {
			let n = this.#fe[t];
			e(n) && (clearTimeout(n.timer), this.#fe.splice(t, 1));
		}
	}
	#ye(e, t, n) {
		let r = this.#fe.filter((n) => g.#be(n, e, t));
		this.#L(r.length === 0 ? void 0 : {
			kind: "fx",
			key: new Set(r.map((e) => e.id)),
			canskip: n,
			bypassOnCall: !0,
			skip: () => this.#xe()
		});
	}
	static #be(e, t, n) {
		return !(n && (!e.name || !n.includes(e.name)) || t && e.aLayNm && !e.aLayNm.some((e) => t.includes(e)));
	}
	#xe() {
		let e = this.#I, t = e?.kind === "fx" ? e.key : void 0;
		if (t) {
			for (let e of t) {
				let t = this.#fe.findIndex((t) => t.id === e);
				if (t >= 0) {
					let e = this.#fe[t];
					clearTimeout(e.timer), this.#fe.splice(t, 1), this.#_e(e);
				}
			}
			this.#R("fx", t, !1);
		}
	}
	async #Se(e) {
		let t = e.buf === "BGM" ? "playbgm" : "playse", n = this.#$e(t, e.fn);
		n && (this.#r?.setValNochk(`tmp:const.sn.sound.${e.buf}.playing`, !0), await this.#O.play(e.buf, n, e, (e) => {
			this.#r?.setValNochk(`tmp:const.sn.sound.${e}.playing`, !1), e === "VOICE" && this.#Ce();
		}));
	}
	#Ce() {
		let e = this.#r;
		if (!e) return;
		e.resetVolMulTalking();
		let t = "const.sn.sound.BGM.", n = Number(e.getVal(`save:${t}volume`) ?? 1), r = Number(e.getVal(`sys:${t}volume`) ?? 1);
		this.#O.setVol("BGM", n * r);
	}
	#we(e) {
		let t;
		try {
			t = JSON.parse(String(e.getVal("save:const.sn.loopPlaying") ?? "{}"));
		} catch {
			t = {};
		}
		for (let e of this.#O.bufs()) e in t || this.#O.stop(e);
		for (let [n, r] of Object.entries(t)) {
			if (!r) continue;
			let t = `const.sn.sound.${n}.`, i = Number(e.getVal(`save:${t}volume`) ?? 1), a = Number(e.getVal(`sys:${t}volume`) ?? 1);
			this.#Se({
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
	async #Te(e) {
		try {
			await this.#Se(e);
		} catch (t) {
			this.#F = !1, this.myTrace(`[playse] エラー fn:${e.fn} ${String(t)}`, "E");
			return;
		}
		this.#F = !1, this.#N();
	}
	#Ee(e, t, n) {
		this.#O.waitEnd(e, () => this.#R("snd", e, !1)) ? this.#L({
			kind: "snd",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				this.#I = void 0, this.#O.cancelWaitEnd(e), n && this.#O.stop(e), this.#N();
			}
		}) : this.#L(void 0);
	}
	#De = Object.create(null);
	#Oe(e) {
		this.#De[e.buf]?.tw.kill(), delete this.#De[e.buf];
		let t = () => {
			this.#O.setVol(e.buf, e.volume), e.stop && this.#O.stop(e.buf);
		}, n = this.#O.gainNode(e.buf);
		if (!n || e.msec <= 0 && e.delay <= 0) {
			t(), this.#ke(e.buf);
			return;
		}
		let r = new Ho(n.gain).to({ value: e.volume }, e.msec).delay(e.delay).onComplete(() => {
			t(), this.#ke(e.buf);
		}).start();
		this.#De[e.buf] = {
			tw: r,
			end: t
		};
	}
	#ke(e) {
		delete this.#De[e], this.#R("fade", e, !0);
	}
	#Ae(e, t) {
		this.#L(this.#De[e] ? {
			kind: "fade",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#je(e)
		} : void 0);
	}
	#je(e) {
		let t = this.#De[e];
		t && (t.tw.kill(), t.end()), this.#ke(e);
	}
	#Me(e) {
		return this.#k?.querySelector(`video[data-fn="${CSS.escape(e)}"]`) ?? void 0;
	}
	#Ne(e, t, n, r = 30) {
		let i = this.#Me(e);
		if (!i) {
			if (r > 0) {
				requestAnimationFrame(() => this.#Ne(e, t, n, r - 1));
				return;
			}
			this.#N();
			return;
		}
		if (i.loop || i.ended) {
			i.ended && n && this.#Pe(i), this.#N();
			return;
		}
		i.paused && i.play().catch(() => {}), this.#L({
			kind: "video",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				if (this.#I = void 0, n) {
					let t = this.#Me(e);
					t && this.#Pe(t);
				}
				this.#N();
			}
		});
		let a = () => {
			if (this.#I?.kind !== "video" || this.#I.key !== e) return;
			let t = this.#Me(e);
			!t || t.loop || t.ended ? (t?.ended && n && this.#Pe(t), this.#R("video", e, !1)) : (t.paused && t.play().catch(() => {}), requestAnimationFrame(a));
		};
		requestAnimationFrame(a);
	}
	#Pe(e) {
		e.pause(), e.currentTime = e.duration;
	}
	#Fe = !1;
	#Ie = 0;
	async #Le() {
		let e = this.#r;
		if (e) {
			if (this.#Fe) ++this.#Ie;
			else {
				this.#Fe = !0, this.#vt(!1), this.#l ??= {
					...e.nowScrIdx(),
					mark: this.#v(),
					clearOnResume: e.clearOnResume
				};
				try {
					for (;;) {
						this.$fncs.setWait(null), this.#Ze = void 0;
						let t;
						try {
							t = e.step();
						} catch (t) {
							this.myTrace(`シナリオ解析エラー fn:${e.fn} ${String(t)}`, "ET");
							return;
						}
						for (let e of t) this.#ct(e);
						let n = t.at(-1);
						if (n?.t === "waitTrans") {
							this.#J(n.canskip);
							return;
						}
						if (n?.t === "wait") {
							this.#te(n.msec, n.canskip);
							return;
						}
						if (n?.t === "waitTsy") {
							this.#de(n.tw_nm, n.canskip);
							return;
						}
						if (n?.t === "waitFx") {
							this.#ye(n.aLayNm, n.names, n.canskip);
							return;
						}
						if (n?.t === "waitQuake") {
							this.#$(n.canskip);
							return;
						}
						if (n?.t === "waitSnd") {
							this.#Ee(n.buf, n.canskip, n.stop);
							return;
						}
						if (n?.t === "waitFade") {
							this.#Ae(n.buf, n.canskip);
							return;
						}
						if (n?.t === "waitVideo") {
							this.#Ne(n.fn, n.canskip, n.stop);
							return;
						}
						if (n?.t === "playSnd" && n.join) {
							this.#F = !0, this.#Te(n).catch(this.#i);
							return;
						}
						if (n?.t === "addFrame" || n?.t === "letFrame") {
							this.#F = !0, this.#Be(n).catch(this.#i);
							return;
						}
						if (n?.t === "loadPlugin" || n?.t === "snapshot") {
							this.#F = !0, this.#Ue(n).catch(this.#i);
							return;
						}
						if (n?.t === "load" || n?.t === "reloadScript") {
							this.#F = !0, this.#Ve(n).catch(this.#i);
							return;
						}
						if (n?.t === "pageTo") {
							this.#F = !0, this.#p(n.to).catch(this.#i);
							return;
						}
						if (n?.t === "pageToPlace") {
							this.#F = !0, this.#p({ placeKey: n.placeKey }).catch(this.#i);
							return;
						}
						if (n?.t === "plgTag") {
							this.#Re(n);
							return;
						}
						if (t.some((e) => e.t === "layPlg")) {
							this.#ze(t);
							return;
						}
						if (n?.t !== "loadScript") {
							e.atEnd ? this.myTrace(`スクリプト終端です fn:${e.fn}`, "I") : this.#st();
							return;
						}
						try {
							e.switchScript(await this.#b(n.fn), n.label, n.idx);
						} catch (e) {
							this.myTrace(`[jump系] スクリプト切替エラー fn:${n.fn} ${String(e)}`, "ET");
							return;
						}
					}
				} finally {
					this.#Fe = !1, this.#Ie > 0 && (--this.#Ie, this.#N());
				}
			}
		}
	}
	#Re(e) {
		let t = c(e.name);
		if (!t) {
			this.#N();
			return;
		}
		this.#F = !0;
		let n;
		try {
			n = t(e.hArg);
		} catch (t) {
			this.#F = !1, this.myTrace(`[${e.name}] エラー ${String(t)}`, "ET");
			return;
		}
		n || (this.#F = !1, this.#N());
	}
	#ze(e) {
		this.#F = !0;
		let t = !1;
		try {
			for (let n of e) n.t === "layPlg" && (t = this.#E.lay(n.nm, this.#D(n.page), n.hArg) || t);
		} catch (e) {
			this.#F = !1, this.myTrace(`[lay] エラー ${String(e)}`, "ET");
			return;
		}
		t || (this.#F = !1, this.#N());
	}
	async #Be(e) {
		try {
			e.t === "addFrame" ? this.#qe(await this.#T.add(e.id, e.src, e.sty)) : this.#qe({ [`const.sn.frm.${e.id}.${e.var_name}`]: this.#T.get(e.id, e.var_name, e.fnc) });
		} catch (t) {
			this.#F = !1, this.myTrace(`[${e.t === "addFrame" ? "add_frame" : "let_frame"}] エラー id:${e.id} ${String(t)}`, "ET");
			return;
		}
		this.#F = !1, this.#N();
	}
	async #Ve(e) {
		let t = this.#r;
		if (!t) this.#F = !1;
		else {
			try {
				let n = e.t === "reloadScript" ? this.#y : this.#m.getMark(e.place);
				if (!n) throw e.t === "reloadScript" ? "[record_place]がまだ実行されていません" : `place=${String(e.place)} は存在しません`;
				if (t.restoreMarkPart(n), this.#we(t), this.$fncs.replace(n.sPages), e.t === "load" && this.sys.crypto && await this.#He(), this.#E.setPageState(this.$fncs.getForeIdx(), !1), this.#E.playback(n.hPlgLay, []), this.#c.clear(), this.#l = void 0, this.#P = !1, e.t === "load" && e.doRec !== !1 && (this.#y = { ...n }), e.t === "load" && e.index !== void 0) {
					let n = await this.#b(e.fn || t.fn);
					t.switchScript(n, "", e.index), this.#F = !1, this.#N();
					return;
				}
				let r = String(t.getVal("save:const.sn.scriptFn") ?? ""), i = Number(t.getVal("save:const.sn.scriptIdx") ?? 0);
				if (!r) throw "再開位置（save:const.sn.scriptFn）が空です";
				delete this.#n[r];
				let a = await this.#b(r);
				if (e.t === "load" && e.label) {
					t.switchScript(a, "", i);
					let n = e.fn && e.fn !== r ? await this.#b(e.fn) : a;
					t.callToScript(n, e.label, !1);
				} else t.switchScript(a, "", i);
			} catch (t) {
				this.#F = !1, this.myTrace(`[${e.t === "reloadScript" ? "reload_script" : "load"}] ${String(t)}`, "ET");
				return;
			}
			this.#F = !1, this.#N();
		}
	}
	async #He() {
		let { fore: e, back: t } = this.$fncs.getPages(), n = [];
		for (let [r, i] of [[e, "fore"], [t, "back"]]) for (let e of r) if (w(e)) {
			e.fn && n.push((async () => {
				let [t, n] = await Promise.all([this.#et(this.#Qe("lay", e.fn)), Promise.all(e.aFace.map(async (e) => ({
					...e,
					src: await this.#et(this.#Qe("add_face", e.fn))
				})))]);
				this.$fncs.chgPic({
					nm: e.nm,
					page: i,
					fn: e.fn,
					src: t,
					isSheet: e.isSheet,
					isMovie: e.isMovie,
					aFace: n
				});
			})());
			for (let t of e.aFx ?? []) {
				let r = t.tex;
				r && n.push(this.#at(r).then((n) => this.$fncs.chgFx({
					aLayNm: [e.nm],
					page: i,
					mode: "add",
					fx: {
						...t,
						texSrc: n
					}
				})));
			}
		} else if (C(e)) {
			let t = e.b_pic;
			t && n.push(this.#et(this.#Qe("lay", t)).then((n) => this.$fncs.chgBPic({
				nm: e.nm,
				page: i,
				fn: t,
				src: n
			})));
		}
		await Promise.all(n);
	}
	async #Ue(e) {
		try {
			e.t === "loadPlugin" ? await this.#We(e.fn) : await this.#Ge(e);
		} catch (t) {
			this.myTrace(`[${e.t === "loadPlugin" ? "loadplugin" : "snapshot"}] ${String(t)}`, "E");
		}
		this.#F = !1, this.#N();
	}
	async #We(e) {
		let t = await this.sys.fetch(e);
		if (!t.ok) throw `cssが取得できません fn:${e}`;
		let n = document.createElement("style");
		n.textContent = await t.text(), document.head.appendChild(n);
	}
	async #Ge(e) {
		let t = this.#k;
		if (!t) throw "ステージがまだ表示されていません";
		let n = e.fn.startsWith(d), r = n ? e.fn : S(e.fn || "snapshot"), i = b(r), { stageW: a, stageH: o } = u, s = e.width || a, c = e.height || o, l = (e.aLayNm === null && e.page === "fore" && e.b_color === void 0 ? await this.sys.capturePage(this.#Ke(t), s, c, i) : "") || await v({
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
		n ? this.#m.putFile(r, l) : y(r, l);
	}
	#Ke(e) {
		let t = e.getBoundingClientRect();
		return {
			x: Math.round(t.x),
			y: Math.round(t.y),
			width: Math.round(t.width),
			height: Math.round(t.height)
		};
	}
	#qe(e) {
		for (let [t, n] of Object.entries(e)) this.#r?.setValNochk(t, n);
	}
	#Je = Object.create(null);
	#Ye(e) {
		let t = e === "l" ? "breakline" : "breakpage";
		return this.#Je[e] ??= this.sys.cfg.matchPath(`^${t}$`, f.SP_GSM).length > 0 ? this.sys.cfg.searchPath(t, f.SP_GSM) : "";
	}
	#Xe = /* @__PURE__ */ new Map();
	#Ze;
	#Qe(e, t) {
		if (!t) return "";
		if (t.startsWith("userdata:/")) return this.#m.getFile(t) || (this.myTrace(`[${e}] 保存された画像がありません fn:${t}`, "E"), "");
		try {
			return this.sys.cfg.searchPath(t, f.SP_GSM);
		} catch (n) {
			return this.myTrace(`[${e}] 画像が見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#$e(e, t) {
		if (!t) return "";
		try {
			return this.sys.cfg.searchPath(t, f.SOUND);
		} catch (n) {
			return this.myTrace(`[${e}] 音声ファイルが見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#et(e) {
		return m(e, this.sys.crypto, this.sys.fetch, (e) => this.sys.decAB(e));
	}
	#tt = /* @__PURE__ */ new Map();
	#nt = /* @__PURE__ */ new Map();
	#rt = /* @__PURE__ */ new Map();
	#it(e) {
		let t = this.#D(e);
		return () => t === this.$fncs.getForeIdx() ? "fore" : "back";
	}
	#at(e) {
		return this.#et(this.#Qe("add_fx", e));
	}
	#ot = /* @__PURE__ */ new Map();
	#st() {
		let e = this.#r;
		if (e) for (let t of new Set(e.peekUpcomingPicFn())) {
			let e;
			try {
				e = this.sys.cfg.searchPath(t, f.SP_GSM);
			} catch {
				continue;
			}
			this.sys.crypto ? this.#ot.has(e) || this.#ot.set(e, this.#et(e)) : new Image().src = e;
		}
	}
	#ct(e) {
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
					}), this.#E.add(e.nm, e.cls);
				}
				break;
			case "layPlg": break;
			case "chgPic": {
				let t = this.#Qe("lay", e.fn), { isSheet: n, isMovie: r } = Ko(t), i = e.aFace?.map((e) => {
					let t = this.#Qe("add_face", e.fn);
					return {
						...e,
						src: t,
						...Ko(t)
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
				let a = `${e.nm}:${e.page}`, o = (this.#tt.get(a) ?? 0) + 1;
				this.#tt.set(a, o), this.$fncs.chgPic({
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
				let s = this.#it(e.page), c = (e) => {
					let t = this.#ot.get(e);
					return t && this.#ot.delete(e), t ?? this.#et(e);
				};
				Promise.all([c(t), ...i?.map((e) => c(e.src)) ?? []]).then(([t, ...c]) => {
					this.#tt.get(a) === o && this.$fncs.chgPic({
						nm: e.nm,
						page: s(),
						fn: e.fn,
						src: t,
						isSheet: n,
						isMovie: r,
						...i && { aFace: i.map((e, t) => ({
							...e,
							src: c[t] ?? ""
						})) }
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
				let t = this.#Qe("lay b_pic", e.fn);
				if (!this.sys.crypto) {
					this.$fncs.chgBPic({
						nm: e.nm,
						page: e.page,
						fn: e.fn,
						src: t
					});
					break;
				}
				let n = `${e.nm}:${e.page}`, r = (this.#nt.get(n) ?? 0) + 1;
				this.#nt.set(n, r), this.$fncs.chgBPic({
					nm: e.nm,
					page: e.page,
					fn: e.fn,
					src: ""
				});
				let i = this.#it(e.page);
				this.#et(t).then((t) => {
					this.#nt.get(n) === r && this.$fncs.chgBPic({
						nm: e.nm,
						page: i(),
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
				this.#q();
				break;
			case "trans": {
				this.#q();
				let t = this.$fncs.getForeIdx();
				this.$fncs.startTrans({
					aLayNm: e.aLayNm,
					time: e.time,
					...e.rule ? { ruleSrc: this.#Qe("trans", e.rule) } : {},
					...e.vague === void 0 ? {} : { vague: e.vague },
					...e.glsl === void 0 ? {} : { glslSrc: e.glsl }
				}), e.time <= 0 && this.#E.finishTrans(e.aLayNm, t, []), this.#K(e.time, e.aLayNm);
				break;
			}
			case "waitTrans": break;
			case "plgTag": break;
			case "chgStr":
				{
					let t = r(e.str);
					for (let e of t) e.pic && (e.src = this.#Qe("graph", e.pic));
					this.$fncs.chgStr({
						nm: e.nm,
						page: e.page,
						str: i(t),
						aCh: t,
						...e.hard ? { hard: !0 } : {}
					});
				}
				break;
			case "addBtn": {
				let t = e.sty?.pic ? this.#Qe("button pic", e.sty.pic) : void 0, n = e.sty?.b_pic ? this.#Qe("button b_pic", e.sty.b_pic) : void 0, r = this.sys.crypto && (t ?? n) !== void 0, i = e.sty && {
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
					let r = this.#it(e.page);
					Promise.all([t === void 0 ? Promise.resolve(void 0) : this.#et(t), n === void 0 ? Promise.resolve(void 0) : this.#et(n)]).then(([t, n]) => {
						this.$fncs.chgBtnPic({
							layerNm: e.layerNm,
							page: r(),
							nm: a,
							...t === void 0 ? {} : { src: t },
							...n === void 0 ? {} : { b_src: n }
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
				this.#ue(e.aLayNm, e.page), this.#ve((t) => (e.page === "both" || t.page === "both" || t.page === e.page) && g.#be(t, e.aLayNm, null)), this.$fncs.clearLay({
					aLayNm: e.aLayNm,
					page: e.page
				}), this.#E.clearLay(e.aLayNm, e.page, this.$fncs.getForeIdx());
				break;
			case "clearTxtLay":
				this.#ue([e.nm], e.page), this.$fncs.clearTxtLay({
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
					}), this.#me(e);
					break;
				}
				let t = `${e.aLayNm?.join(",") ?? ""}:${e.page}:${e.fx.name}`, n = (this.#rt.get(t) ?? 0) + 1;
				this.#rt.set(t, n);
				let r = e.page === "both" ? (() => "both") : this.#it(e.page);
				this.#at(e.fx.tex).then((i) => {
					this.#rt.get(t) === n && this.$fncs.chgFx({
						aLayNm: e.aLayNm,
						page: r(),
						mode: "add",
						fx: {
							...e.fx,
							texSrc: i
						}
					});
				}).catch((t) => this.myTrace(`[add_fx] tex= の解決に失敗しました fn:${e.fx.tex} ${String(t)}`, "E")), this.#me(e);
				break;
			}
			case "clearFx":
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "clear",
					names: e.names
				}), this.#ve((t) => (e.page === "both" || t.page === "both" || t.page === e.page) && g.#be(t, e.aLayNm, e.names));
				break;
			case "enableFx":
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: "both",
					mode: "enable",
					names: e.names,
					...e.index === null ? {} : { index: e.index },
					enabled: e.enabled
				}), this.#he((t) => g.#be(t, e.aLayNm, e.names), !e.enabled);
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
				this.#ie(e);
				break;
			case "tsyFrame":
				this.#ae(e);
				break;
			case "quake":
				this.#Z(e);
				break;
			case "stopQuake":
				this.#Q();
				break;
			case "waitQuake": break;
			case "waitTsy": break;
			case "waitFx": break;
			case "stopTsy":
				this.#le(e.tw_nm);
				break;
			case "pauseTsy": {
				let t = this.#re[e.tw_nm]?.tw;
				e.paused ? t?.pause() : t?.resume();
				break;
			}
			case "playSnd":
				e.join || this.#Se(e).catch(this.#i);
				break;
			case "stopSnd":
				this.#O.stop(e.buf);
				break;
			case "stopAllSnd":
				this.#O.stopAll();
				break;
			case "xchgBufSnd":
				this.#je(e.buf), this.#je(e.buf2), this.#O.xchgBuf(e.buf, e.buf2);
				break;
			case "duckBgm":
				this.#O.setVol("BGM", e.volume);
				break;
			case "volumeSnd":
				this.#O.setVol(e.buf, e.volume);
				break;
			case "fadeSnd":
				this.#Oe(e);
				break;
			case "waitSnd": break;
			case "waitFade": break;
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
				e.join || this.#We(e.fn).catch(this.#i);
				break;
			case "snapshot": break;
			case "recordPlace":
				this.#y = this.#v();
				break;
			case "save":
				this.#m.setMark(e.place, {
					...this.#y ?? this.#v(),
					json: e.json
				}), this.#_();
				break;
			case "load":
			case "reloadScript": break;
			case "copyBookmark":
				this.#m.copyMark(e.from, e.to);
				break;
			case "eraseBookmark":
				this.#m.eraseMark(e.place);
				break;
			case "exportData":
				this.#_(), this.#m.export(), setTimeout(() => this.fireEvent("sn:exported"), 10);
				break;
			case "importData":
				this.#m.import().then((e) => {
					let t = this.#r;
					t && (t.setSys(e.sys), t.setKidoku(e.kidoku), this.fireEvent("sn:imported"));
				}).catch((e) => this.myTrace(`[import] ${String(e)}`, "E"));
				break;
			case "fullScrKey":
				this.#j.add(e.key);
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
				this.#qe(this.#T.frame(e.id, e.sty, e.order, e.disabled));
				break;
			case "setFrame":
				this.#T.set(e.id, e.var_name, e.text);
				break;
			case "resvDomEvent": {
				let t = this.#T.resvDom(e.rawKey, e.key, e.del, e.needErr, (t) => {
					this.cancelAuto();
					for (let [e, n] of Object.entries(t.dataset)) this.#r?.setValNochk(`sn.event.domdata.${e}`, n ?? "");
					this.fireEvent(e.key);
				});
				!e.del && t[0] && _.add(t[0]);
				break;
			}
			case "setFocus":
				switch (e.mode) {
					case "add":
						for (let t of this.#T.resolveDom(e.rawKey, e.needErr ?? !0)) _.add(t);
						break;
					case "del":
						for (let t of this.#T.resolveDom(e.rawKey, e.needErr ?? !0)) _.remove(t);
						break;
					case "null":
						_.blur();
						break;
					case "next":
						_.next();
						break;
					case "prev": _.prev();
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
				this.#c.clear(), this.#l = void 0, this.#r?.setPageLogKey(""), this.#r?.setValNochk("save:const.sn.styPaging", ee), this.#f();
				break;
			case "pageStyle":
				this.#r?.setValNochk("save:const.sn.styPaging", e.style), this.#f();
				break;
			case "pageKeys":
				this.#u = e.aKey;
				break;
			case "pageTo":
			case "pageToPlace": break;
			case "trace":
				this.#ut({ text: e.text });
				break;
			case "log":
				this.#ft({ text: e.text }, e.fn, e.lineNum);
				break;
			case "dumpScript":
				this.#_t(e.setFnc, e.breakFnc, e.needErr);
				break;
			case "loadScript": break;
			case "stop": {
				let t = this.#l;
				if (this.#l = void 0, t && (this.#c.push(t.fn, t.idx, t.mark, t.clearOnResume), this.#r?.setPageLogKey(`${String(t.idx)}:${t.fn}`)), this.#d = !1, this.#f(), e.kind === "waitclick") this.$fncs.setWait({
					nm: e.nm,
					kind: e.kind,
					...e.mark,
					...e.noMark ? { noMark: !0 } : {}
				});
				else if (e.kind === "l" || e.kind === "p") {
					let t = e.kind, n = this.#Ye(t);
					if (!n || !this.sys.crypto) this.$fncs.setWait({
						nm: e.nm,
						kind: t,
						...n ? { src: n } : {},
						...e.mark,
						...e.noMark ? { noMark: !0 } : {}
					});
					else {
						this.$fncs.setWait({
							nm: e.nm,
							kind: t,
							...e.mark,
							...e.noMark ? { noMark: !0 } : {}
						}), this.#Ze = e.nm;
						let r = this.#Xe.get(t);
						r || (r = this.#et(n), this.#Xe.set(t, r)), r.then((n) => {
							this.#Ze === e.nm && this.$fncs.setWait({
								nm: e.nm,
								kind: t,
								src: n,
								...e.mark,
								...e.noMark ? { noMark: !0 } : {}
							});
						});
					}
				}
				this.#P = e.kind === "s", e.resume ? this.#V(e.resume.mode, e.resume.msec) : this.$fncs.setSkipping(!1), this.#_(), this.$fncs.setBackAlpha(Number(this.#r?.getVal("sys:TextLayer.Back.Alpha") ?? 1)), this.$fncs.setNextChHint(this.#r?.peekNextDisplayChar()), this.$fncs.setBtnFont(String(this.#r?.getVal("tmp:sn.button.fontFamily") ?? "") || "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif"), this.#r && this.$fncs.setChWait(this.#r.chWait), this.#vt(!0);
				break;
			}
		}
	}
	async #lt(e) {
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
	#ut(e) {
		return this.myTrace(e.text || `(text is ${e.text})`, "I"), !1;
	}
	#dt = !0;
	#ft(e, t, n) {
		let r = "";
		return this.#dt && (this.#dt = !1, r = `== ${u.plat_desc} ==\n`), this.sys.appendFile(this.sys.path_downloads + "log.txt", `${r}--- ${l("-", "_", "")} [fn:${t} line:${String(n)}] prj:${this.sys.arg.cur}\n${e.text || `(text is ${String(e.text)})`}\n`), !1;
	}
	#pt;
	#mt;
	#ht = "";
	#gt = Object.create(null);
	#_t(e, t, n) {
		let r = globalThis, i = r[e];
		if (typeof i != "function") n && this.myTrace(`[dump_script] globalThis に関数 ${e} が見つかりません`, "ET");
		else {
			if (this.#pt = i, t) {
				let e = r[t];
				typeof e == "function" ? this.#mt = e : n && this.myTrace(`[dump_script] globalThis に関数 ${t} が見つかりません`, "ET");
			}
			this.#vt(!0);
		}
	}
	#vt(e) {
		let t = this.#r;
		if (!this.#pt || !t) return;
		let n = t.lineNum;
		if (!Number.isFinite(n)) return;
		let r = t.fn;
		r !== this.#ht && (this.#ht = r, this.#pt(this.#gt[r] ??= this.#n[r]?.aToken.join("") ?? "")), this.#mt?.(n, t.colNum, e);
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
export { qo as ScriptMng };

//# sourceMappingURL=ScriptMng.js.map