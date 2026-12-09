import { ScriptEngine as e, a as t, c as n, i as r, l as i, n as a, o, r as s, s as c } from "./ScriptEngine.js";
import "./store.js";
import { a as l, t as u } from "./CmnLib.js";
import { PROTOCOL_USERDATA as d } from "./Config.js";
import { n as f } from "./ConfigBase.js";
import { t as p } from "./fxRegistry.js";
import { r as m, s as h } from "./Sprite.js";
import { n as g, t as _ } from "./keyName.js";
import { n as v } from "./LayCls.js";
import { a as y, i as b, n as x, r as S, t as C } from "./Snapshot.js";
import { h as w, m as ee, r as te } from "./PageLog.js";
// src/ts/FrameMng.ts
function ne(e, t) {
	if (/^([a-z][\w+.-]*:|[/#])/i.test(e)) return e;
	let n = t, r = e.replace(/^\.\//, "");
	for (; r.startsWith("../") && n && !/(^|\/)\.\.?\/$/.test(n);) n = n.replace(/[^/]*\/$/, ""), r = r.slice(3);
	return n + r;
}
var re = /^(button|checkbox|color|file|image|radio|range|reset|submit)$/, ie = /^Arrow(Up|Down|Left|Right)$/, ae = {
	checkbox: (e) => e === " ",
	radio: (e) => e === " " || ie.test(e),
	range: (e) => ie.test(e) || /^(Home|End|Page(Up|Down))$/.test(e),
	color: (e) => e === " " || e === "Enter",
	file: (e) => e === " " || e === "Enter"
};
function T(e) {
	let t = e;
	return t ? t.isContentEditable || t.tagName === "TEXTAREA" || t.closest?.("select") ? !0 : t.tagName === "INPUT" && !re.test(t.type ?? "") : !1;
}
function oe(e, t) {
	if (t === "Escape") return;
	let n = e;
	return n?.closest?.("select") ? "unlessRsv" : T(e) ? n.readOnly ? void 0 : "always" : n?.tagName === "INPUT" && ae[n.type ?? ""]?.(t) ? "unlessRsv" : void 0;
}
var se = class e {
	searchPath;
	fetch;
	dec;
	decAB;
	crypto;
	getUserData;
	hook;
	constructor(e, t, n, r, i, a, o = {
		isRsvKey: () => !1,
		onNative: () => {}
	}) {
		this.searchPath = e, this.fetch = t, this.dec = n, this.decAB = r, this.crypto = i, this.getUserData = a, this.hook = o;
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
	#l = Object.create(null);
	hideAll() {
		for (let [e, { style: t }] of Object.entries(this.#r)) this.#l[e] ??= t.display !== "none", t.display = "none";
	}
	restoreAll() {
		for (let [e, t] of Object.entries(this.#l)) {
			let n = this.#r[e];
			n && (n.style.display = t ? "inline" : "none");
		}
		this.#l = Object.create(null);
	}
	async add(t, n, r) {
		if (this.#r[t]) throw `[add_frame] frame【${t}】はすでにあります`;
		let i = this.#e ?? await this.#n, a = this.searchPath(n, f.HTML), o = await this.fetch(a);
		if (!o.ok) throw `[add_frame] HTMLの読込に失敗しました src:${n} ${o.statusText}`;
		let s = e.#y(await this.dec(a, await o.text()), a), c = document.createElement("iframe");
		c.id = t, c.style.cssText = "position: absolute; border: 0; overflow: hidden; pointer-events: auto;", i.appendChild(c), this.#r[t] = c, this.#i[t] = !1, this.#p(c, this.#a[t] = {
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
		});
		try {
			await new Promise((e, n) => {
				c.onload = () => e(), c.onerror = () => n(/* @__PURE__ */ Error(`[add_frame] frame【${t}】の表示に失敗しました`)), c.srcdoc = s;
			});
		} catch (e) {
			throw c.remove(), delete this.#r[t], delete this.#i[t], delete this.#a[t], e;
		}
		let l = e.#g(a);
		this.#d(t, c, l), c.onload = () => this.#d(t, c, l);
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
	#u = /* @__PURE__ */ new WeakSet();
	#d(t, n, r) {
		let i = n.contentDocument;
		if (!i?.body || this.#u.has(i)) return;
		this.#u.add(i), this.#i[t] && e.#f(i, !0), n.contentWindow.sn_repRes?.((e) => {
			this.#_(r, e.dataset.src ?? "").then((t) => {
				e.src = t;
			});
		});
		for (let e of ["keydown", "keyup"]) i.addEventListener(e, (t) => {
			let n = e === "keydown" && t.isTrusted ? oe(t.target, t.key) : void 0;
			if (n) {
				if (n === "always" || !this.hook.isRsvKey(_(t))) {
					this.hook.onNative();
					return;
				}
				t.preventDefault();
			}
			document.dispatchEvent(new KeyboardEvent(e, {
				key: t.key,
				code: t.code,
				bubbles: !0,
				repeat: t.repeat,
				altKey: t.altKey,
				ctrlKey: t.ctrlKey,
				metaKey: t.metaKey,
				shiftKey: t.shiftKey
			}));
		});
		for (let e of ["pointerdown", "keydown"]) i.addEventListener(e, () => this.hook.onNative(), { capture: !0 });
		i.defaultView?.addEventListener("blur", () => {
			globalThis.dispatchEvent(new Event("blur"));
		}), i.addEventListener("contextmenu", (e) => {
			let t = e.target;
			T(t) || T(t?.closest?.("label")?.control ?? null) ? this.hook.onNative() : (e.preventDefault(), document.dispatchEvent(new MouseEvent("contextmenu", {
				bubbles: !0,
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			})));
		});
		let a = (e) => T(e) || !!e?.closest?.("a, button, input, select, textarea, label, summary"), o = (e) => e.button === 1 && !a(e.target);
		i.addEventListener("mousedown", (e) => {
			o(e) && e.preventDefault();
		}), i.addEventListener("auxclick", (e) => {
			o(e) && document.dispatchEvent(new CustomEvent("sn_frame_middleclick", { detail: {
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			} }));
		});
		let s = /* @__PURE__ */ new WeakSet();
		i.addEventListener("click", (e) => {
			let t = Object.entries(this.#m).some(([t, n]) => this.hook.isRsvKey(t) && n.some(({ el: t }) => t.contains(e.target)));
			e.button === 0 && e.detail > 0 && !a(e.target) && !t && s.add(e);
		}, { capture: !0 }), i.addEventListener("click", (e) => {
			s.has(e) && !e.defaultPrevented && document.dispatchEvent(new CustomEvent("sn_frame_click", { detail: {
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			} }));
		}), i.addEventListener("wheel", (e) => {
			T(e.target) ? this.hook.onNative() : document.dispatchEvent(new CustomEvent("sn_frame_wheel", { detail: {
				deltaX: e.deltaX,
				deltaY: e.deltaY,
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			} }));
		}, { passive: !0 }), i.addEventListener("submit", (e) => {
			let t = e.target, { submitter: n } = e;
			(n?.getAttribute("formmethod") || (t.getAttribute("method") ?? "")).toLowerCase() === "dialog" || t.getAttribute("action") || n?.getAttribute("formaction") || e.preventDefault();
		});
	}
	static #f(e, t) {
		for (let n of e.body.querySelectorAll("input, select, button, textarea")) n.disabled = t;
	}
	frame(t, n, r, i) {
		let a = this.#s("frame", t);
		if (this.#p(a, Object.assign(this.#a[t] ??= {}, n)), n.visible === !1 && document.activeElement === a && g.blur(), r) {
			let { style: e } = a;
			e.zIndex = r.mode === "float" ? String(++this.#o) : r.mode === "index" ? String(r.index ?? 0) : String(-++this.#o);
		}
		if (i !== void 0) {
			this.#i[t] = i;
			let n = a.contentDocument;
			n?.body && e.#f(n, i);
		}
		let o = `const.sn.frm.${t}`, s = {};
		for (let [e, t] of Object.entries(n)) s[`${o}.${e}`] = t;
		return s;
	}
	#p(e, t) {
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
	#m = Object.create(null);
	clearDomLsn() {
		for (let e of Object.keys(this.#m)) this.resvDom("", e, !0, !1, () => {});
	}
	#h = !1;
	resvDom(e, t, n, r, i) {
		for (let { el: e, ev: n, fnc: r } of this.#m[t] ?? []) e.removeEventListener(n, r);
		if (delete this.#m[t], n) return [];
		let { id: a, sel: o, aEl: s } = this.elms(e);
		if (s.length === 0) {
			if (r) throw `[event] HTML内にセレクタ（${o}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
			return [];
		}
		let c = s[0].type || "", l = c === "checkbox" || c === "range" ? ["input"] : c === "text" || c === "textarea" ? ["input", "change"] : ["click", "keydown"], u = [];
		for (let e of s) for (let t of l) {
			let n = (n) => {
				if (!this.getDisabled(a) && (t !== "keydown" || n.key === "Enter")) {
					if (t === "keydown") {
						n.stopImmediatePropagation(), n.preventDefault();
						let { repeat: t } = n;
						if (a === "") {
							let n = e.control ?? e, r = n;
							if (!n.matches(":disabled") && (r.type === "checkbox" || r.type === "radio" && !r.checked)) {
								r.checked = r.type === "radio" || !r.checked;
								for (let e of ["input", "change"]) r.dispatchEvent(new Event(e, { bubbles: !0 }));
							}
							i(e, n, t);
							return;
						}
						this.#h = t;
						try {
							typeof e.click == "function" ? e.click() : e.dispatchEvent(new MouseEvent("click", {
								bubbles: !0,
								cancelable: !0
							}));
						} finally {
							this.#h = !1;
						}
					} else i(e, n.target, this.#h);
				}
			};
			e.addEventListener(t, n), u.push({
				el: e,
				ev: t,
				fnc: n
			});
		}
		return this.#m[t] = u, s;
	}
	resolveDom(e, t) {
		let { sel: n, aEl: r } = this.elms(e);
		if (r.length === 0 && t) throw `[set_focus] HTML内にセレクタ（${n}）に対応する要素が見つかりません。存在しない場合を許容するなら、need_err=false と指定してください`;
		return r;
	}
	static #g(e) {
		return e.slice(0, e.lastIndexOf("/") + 1);
	}
	async #_(e, t) {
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
	static #v = /\s(?:src|href)=(["'])(\S+?)\1/g;
	static #y(t, n) {
		let r = e.#g(n);
		return t.replaceAll(e.#v, (e, t, n) => e.replace(t + n + t, () => t + ne(n, r) + t));
	}
}, E = class {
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
		let n = v(t);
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
// src/ts/SaveMng.ts
function D() {
	return {
		sys: {},
		mark: {},
		kidoku: {},
		storage: {}
	};
}
var ce = ".swpd";
async function le(e, t) {
	return t === void 0 ? void 0 : typeof t == "string" ? JSON.parse(await e("json", t)) : t;
}
var ue = (e) => typeof e.sPages != "string", de = "本家SKYNovelで保存したしおりは読み込めません", fe = (e) => d + String(e);
function pe(e) {
	if (!e.startsWith("userdata:/")) return e;
	let t = [];
	for (let n of e.slice(d.length).split(/[\\/]/)) n !== "" && n !== "." && (n === ".." && t.length > 0 && t.at(-1) !== ".." ? t.pop() : t.push(n));
	return d + t.join("/");
}
var me = (e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [pe(e), t])), he = class {
	sys;
	ns;
	#e = D();
	get data() {
		return this.#e;
	}
	constructor(e, t) {
		this.sys = e, this.ns = t;
	}
	async load() {
		try {
			return await this.#r();
		} finally {
			this.#t = !0;
		}
	}
	#t = !1;
	#n = !1;
	notice = "";
	async #r() {
		let e;
		try {
			e = await this.sys.storeLoad(this.ns);
		} catch (e) {
			throw this.#n = !0, this.#e = D(), e;
		}
		let t = !1;
		if (!e) this.#e = D();
		else try {
			this.#e = this.sys.crypto ? await this.#i(e) : e;
		} catch (e) {
			this.#e = D();
			try {
				if (!this.sys.storeBackup) throw e;
				await this.sys.storeBackup(this.ns);
			} catch (e) {
				throw this.#n = !0, e;
			}
			this.notice = `保存データを復号できないので控えを残し、初期状態から始めます ${String(e)}`, t = !0;
		}
		t ||= !e || !!e.noSys;
		let { userFiles: n } = this.sys;
		if (n) try {
			this.#e.storage = await n.load();
		} catch (e) {
			console.error("SaveMng userFiles load failed:", e), this.#e.storage = {};
		}
		else this.#e.storage = me(this.#e.storage ?? {});
		return t;
	}
	async #i(e) {
		let t = (e) => le(this.sys.dec, e);
		return {
			sys: await t(e.sys),
			mark: await t(e.mark),
			kidoku: await t(e.kidoku),
			storage: await t(e.storage)
		};
	}
	flush(e = !1) {
		!this.#t || this.#s || (e ? (this.#o = !1, this.#l(!0)) : this.sys.storeThrottles ? this.#o || (this.#o = !0, queueMicrotask(this.flushRsv)) : this.#a ? (this.#o = !0, globalThis.addEventListener("pagehide", this.flushRsv)) : (this.#l(), this.#a = setTimeout(() => {
			this.#a = void 0, this.#o && (this.#o = !1, this.flush());
		}, 500)));
	}
	#a;
	#o = !1;
	flushRsv = () => {
		!this.#o || this.#s || (this.#o = !1, this.#l());
	};
	destroy() {
		this.flushRsv(), globalThis.removeEventListener("pagehide", this.flushRsv);
	}
	#s = !1;
	flushed() {
		return this.#c;
	}
	#c = Promise.resolve();
	#l(e = !1) {
		this.#d(this.#u(this.#e, e));
	}
	#u(e, t) {
		let n = JSON.stringify(e.sys), r = JSON.stringify(e.mark), i = JSON.stringify(e.kidoku), { crypto: a, userFiles: o } = this.sys, s = o ? "{}" : JSON.stringify(e.storage);
		return async () => {
			let e = a ? {
				sys: await this.sys.enc(n),
				mark: await this.sys.enc(r),
				kidoku: await this.sys.enc(i),
				storage: await this.sys.enc(s)
			} : {
				sys: JSON.parse(n),
				mark: JSON.parse(r),
				kidoku: JSON.parse(i),
				storage: JSON.parse(s)
			};
			await this.sys.storeFlush(this.ns, e, t);
		};
	}
	#d(e) {
		this.#n || (this.#c = this.#c.then(e).catch((e) => console.error("SaveMng #write failed:", e)));
	}
	getFile(e) {
		return this.#e.storage[pe(e)];
	}
	putFile(e, t) {
		let n = pe(e);
		this.#e.storage[n] = t;
		let { userFiles: r } = this.sys;
		r ? this.#d(() => r.put(n, t)) : this.flush();
	}
	getMark(e) {
		return this.#e.mark[String(e)];
	}
	setMark(e, t, n = !0) {
		this.#e.mark[String(e)] = t, this.flush(n);
	}
	eraseMark(e) {
		delete this.#e.mark[String(e)];
		let t = fe(e);
		for (let e of this.#f(t)) delete this.#e.storage[e];
		let { userFiles: n } = this.sys;
		n && this.#d(() => n.remove(t)), this.flush(!0);
	}
	copyMark(e, t, n = !0) {
		let r = this.getMark(e);
		if (!r) throw `from:${String(e)} のセーブデータは存在しません`;
		if (ue(r)) throw `from:${String(e)} ${de}`;
		let i = fe(e), a = fe(t);
		for (let e of this.#f(i)) this.#e.storage[a + e.slice(i.length)] = this.#e.storage[e];
		let { userFiles: o } = this.sys;
		o && this.#d(() => o.copy(i, a)), this.setMark(t, { ...r }, n);
	}
	#f(e) {
		return Object.keys(this.#e.storage).filter((t) => t.startsWith(e + "/"));
	}
	bookmarkJson() {
		return JSON.stringify(Object.entries(this.#e.mark).filter(([, e]) => !ue(e)).map(([e, t]) => ({
			...t.json,
			place: Number(e)
		})));
	}
	async export() {
		let { crypto: e, enc: t, playData: n } = this.sys, r = `${e ? "" : "no_crypto_"}${this.ns}${ge()}`;
		if (n) {
			let e;
			if (this.#t && !this.#s) {
				let t = this.#u(this.#e, !0);
				this.#d(async () => {
					try {
						await t();
					} catch (t) {
						e = { e: t };
					}
				});
			}
			if (await this.#c, e) throw `保存できないので書き出しません ${String(e.e)}`;
			await n.export(`${r}.spd`);
			return;
		}
		let i = JSON.stringify(this.#e), a = new Blob([e ? await t(i) : i], { type: "text/json" }), o = URL.createObjectURL(a), s = document.createElement("a");
		s.href = o, s.download = r + ce, s.click(), URL.revokeObjectURL(o);
	}
	async import(e) {
		let { playData: t } = this.sys;
		if (t) {
			let n = await t.import();
			if (!n) return new Promise(() => {});
			if (!n.files) return this.importData(await this.#p(n.tx), e);
			let r = JSON.parse(n.tx), i = await this.#i({
				...D(),
				...r,
				storage: {}
			});
			return i.storage = Object.fromEntries(Object.entries(n.files).map(([e, t]) => [d + e, t])), i.sys["const.sn.cfg.ns"] === "" && (i.sys["const.sn.cfg.ns"] = this.ns), this.importData(i, e);
		}
		let n = await new Promise((e, t) => {
			let n = document.createElement("input");
			n.type = "file", n.accept = `${ce}, text/plain`, n.onchange = () => {
				let r = n.files?.[0];
				r ? e(r) : t(/* @__PURE__ */ Error("ファイル選択に失敗しました"));
			}, n.click();
		});
		return this.importData(await this.#p(await n.text()), e);
	}
	async #p(e) {
		try {
			return JSON.parse(e);
		} catch {
			return JSON.parse(await this.sys.dec("json", e));
		}
	}
	async importData(e, t) {
		let n = e?.sys?.["const.sn.cfg.ns"];
		if (n !== this.ns) throw `別のゲーム【プロジェクト名=${String(n)}】のプレイデータです`;
		if (this.#n) throw "セーブデータを読めなかったので、読み込んでも保存できません";
		let { storage: r } = e;
		e = {
			...D(),
			...e,
			storage: r ? me(r) : this.#e.storage
		}, await t?.();
		let i = r ? this.sys.userFiles : void 0, a;
		if (this.#s = !0, this.#d(async () => {
			try {
				await i?.replace(e.storage);
				try {
					await this.#u(e, !0)(), await i?.commit();
				} catch (e) {
					let t = "";
					throw await i?.revert().catch((e) => {
						t = ` ／ ${String(e)}`;
					}), await this.#u(this.#e, !0)().catch((e) => console.error(e)), `${String(e)}${t}`;
				}
			} catch (e) {
				a = { e };
			}
		}), await this.#c, this.#s = !1, this.#o = !1, a) throw this.flush(), `プレイデータを書けないので、読み込みを中止しました ${String(a.e)}`;
		return this.#e = e, this.#l(!0), e;
	}
};
function ge() {
	let e = /* @__PURE__ */ new Date(), t = (e) => String(e).padStart(2, "0");
	return `${String(e.getFullYear())}-${t(e.getMonth() + 1)}-${t(e.getDate())}_${t(e.getHours())}-${t(e.getMinutes())}-${t(e.getSeconds())}`;
}
// src/ts/Font.ts
function _e(e) {
	return e.matchPath(".+", f.FONT).flatMap((e) => Object.values(e)).filter((e) => typeof e == "string").map((t) => `@font-face {
	font-family: ${JSON.stringify(t)};
	src: url(${JSON.stringify(e.searchPath(t, f.FONT))});
}`).join("\n");
}
function ve(e, t = document) {
	let n = _e(e);
	if (!n) return;
	let r = t.createElement("style");
	r.dataset.sn = "font", r.textContent = n, t.head.appendChild(r);
}
// src/sn/Mp3Gapless.ts
var ye = {
	3: [
		44100,
		48e3,
		32e3
	],
	2: [
		22050,
		24e3,
		16e3
	],
	0: [
		11025,
		12e3,
		8e3
	]
};
function be(e) {
	let t = new Uint8Array(e), n = (e) => t[e] ?? 0, r = (e, n) => String.fromCharCode(...t.subarray(e, e + n)), i = 0;
	r(0, 3) === "ID3" && (i = 10 + (n(6) << 21 | n(7) << 14 | n(8) << 7 | n(9)));
	let a = Math.min(i + 4096, t.length - 4);
	for (; i < a && (n(i) !== 255 || (n(i + 1) & 230) != 226);) ++i;
	if (i >= a) return null;
	let o = n(i + 1) >> 3 & 3, s = ye[o]?.[n(i + 2) >> 2 & 3];
	if (!s) return null;
	let c = n(i + 3) >> 6 == 3, l = i + 4 + (o === 3 ? c ? 17 : 32 : c ? 9 : 17);
	if (r(l, 4) !== "Xing" && r(l, 4) !== "Info") return null;
	let u = n(l + 7);
	if (!(u & 1)) return null;
	let d = l + 8;
	if (d + 4 > t.length) return null;
	let f = new DataView(e).getUint32(d);
	if (d += 4, u & 2 && (d += 4), u & 4 && (d += 100), u & 8 && (d += 4), d + 24 > t.length || !/^(LAME|Lavc|Lavf)/.test(r(d, 4))) return null;
	let p = n(d + 21) << 4 | n(d + 22) >> 4, m = (n(d + 22) & 15) << 8 | n(d + 23);
	return p + m === 0 ? null : {
		rate: s,
		raw: f * (o === 3 ? 1152 : 576),
		delay: p,
		pad: m
	};
}
function xe(e, t, n) {
	let r = t.sampleRate / n.rate;
	if (Math.abs(t.length - n.raw * r) > 2) return t;
	let i = Math.round(n.delay * r), a = Math.min(Math.round((n.raw - n.delay - n.pad) * r), t.length - i);
	if (a <= 0) return t;
	let o = e.createBuffer(t.numberOfChannels, a, t.sampleRate);
	for (let e = 0; e < t.numberOfChannels; ++e) o.copyToChannel(t.getChannelData(e).subarray(i, i + a), e);
	return o;
}
// src/ts/SndBuf.ts
var Se = 999e3, Ce = class {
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
}, we = {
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
}, Te = class {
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
		for (let [n, r] of Object.entries(we)) t[n] = e.canPlayType(r) !== "";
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
			}).then((e) => this.decAB(e)).then(async (e) => {
				let t = be(e), r = await n.decodeAudioData(e);
				return t ? xe(n, r, t) : r;
			}), t.catch(() => this.#r.delete(e)), this.#r.set(e, t);
		}
		return t;
	}
	#a = Object.create(null);
	#o = Object.create(null);
	async play(e, t, n, r) {
		let i = this.#a[e];
		if (i && !i.destroyed && i.src === t) return;
		this.stop(e);
		let { ctx: a, gn: o } = this.#n(), s = new Ce(a, o, e, t, n);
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
}, Ee = class {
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
		return De(this.animations, "duration");
	}
	get iterationDuration() {
		return De(this.animations, "iterationDuration");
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
function De(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var Oe = class extends Ee {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
// node_modules/motion-utils/dist/es/array.mjs
function ke(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function Ae(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var je = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function Me(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var O = () => {}, k = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (O = (e, t, n) => {
	!e && typeof console < "u" && console.warn(Me(t, n));
}, k = (e, t, n) => {
	if (!e) throw Error(Me(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var A = {}, Ne = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), Pe = (e) => typeof e == "object" && !!e, Fe = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function Ie(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/motion-utils/dist/es/noop.mjs
var Le = /* @__NO_SIDE_EFFECTS__ */ (e) => e, Re = (...e) => e.reduce((e, t) => (n) => t(e(n))), ze = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, Be = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return ke(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		Ae(this.subscriptions, e);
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
}, j = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, M = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Ve = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, He = /* @__PURE__ */ new Set();
function Ue(e, t, n) {
	e || He.has(t) || (console.warn(Me(t, n)), He.add(t));
}
// node_modules/motion-utils/dist/es/wrap.mjs
var We = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, Ge = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function Ke(e, t, n, r) {
	return e === t && n === r ? Le : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = Ge(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (Ge(s + 1e-7, e, n) - i - r);
		}
		return Ge(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var qe = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, Je = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), Ye = /*@__PURE__*/ Ke(.33, 1.53, .69, .99), Xe = /*@__PURE__*/ Je(Ye), Ze = /*@__PURE__*/ qe(Xe), Qe = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Xe(e) : .5 * (2 - 2 ** (-10 * (e - 1))), $e = (e) => 1 - Math.sin(Math.acos(e)), et = /* @__PURE__ */ Je($e), tt = /* @__PURE__ */ qe($e), nt = /*@__PURE__*/ Ke(.42, 0, 1, 1), rt = /*@__PURE__*/ Ke(0, 0, .58, 1), it = /*@__PURE__*/ Ke(.42, 0, .58, 1), at = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function ot(e, t) {
	return /* @__PURE__ */ at(e) ? e[We(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var st = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", ct = {
	linear: Le,
	easeIn: nt,
	easeInOut: it,
	easeOut: rt,
	circIn: $e,
	circInOut: tt,
	circOut: et,
	backIn: Xe,
	backInOut: Ze,
	backOut: Ye,
	anticipate: Qe
}, lt = (e) => typeof e == "string", ut = (e) => {
	if (/* @__PURE__ */ st(e)) {
		typeof process < "u" && process.env.NODE_ENV !== "production" && k(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
		let [t, n, r, i] = e;
		return /* @__PURE__ */ Ke(t, n, r, i);
	}
	return lt(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && k(ct[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), ct[e]) : e;
}, N = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, dt;
function ft() {
	dt = void 0;
}
var P = {
	now: () => (dt === void 0 && P.set(N.isProcessing || A.useManualTiming ? N.timestamp : performance.now()), dt),
	set: (e) => {
		dt = e, queueMicrotask(ft);
	}
}, pt = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function mt(e, t, n) {
	pt(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var ht = (e, t, n) => e.animate(t, n), gt = (e, t, n) => new Animation(new KeyframeEffect(e, t, n));
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function _t(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var vt = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, yt = 2e4;
function bt(e, t = 50, n = yt, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function xt(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(bt(o), yt);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ M(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var St = 100, Ct = 10, wt = 1, Tt = 800, Et = .3, Dt = .3, Ot = .01, kt = 2, At = .005, jt = .5, Mt = .01, Nt = 10, Pt = .05, Ft = (e) => e < 0 ? 1 / Math.max(1 + e, Pt) : Math.max(1 - e, Pt);
function It(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return zt((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function Lt(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var Rt = 12;
function zt(e, t, n) {
	let r = n;
	for (let n = 1; n < Rt; n++) r -= e(r) / t(r);
	return r;
}
var Bt = .001;
function Vt({ duration: e = Tt, bounce: t = Et }) {
	let n, r;
	process.env.NODE_ENV !== "production" && O(e <= /* @__PURE__ */ j(Nt), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = Ft(t);
	e = je(Mt, Nt, /* @__PURE__ */ M(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = Lt(t, i), o = Math.exp(-r);
		return Bt - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = Lt(t * t, i);
		return (-n(t) + Bt > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = zt(n, r, a), s = o * It(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ j(e)
	};
}
var Ht = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function Ut(e, t) {
	if (Ht(e, t)) return e;
	process.env.NODE_ENV !== "production" && O(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function Wt(e) {
	let t = Ut(e.stiffness), n = Ut(e.damping, !0), r = Ut(e.mass), i = {
		...e,
		stiffness: t ?? St,
		damping: n ?? Ct,
		mass: r ?? wt,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
	};
	if (i.isTimeDefined) {
		if (e.visualDuration) {
			let t = Ft(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * It(t, 2 * Math.PI / 1.2);
			i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
		} else Object.assign(i, Vt(i)), i.isResolvedFromDuration = !0;
		Ht(i.stiffness) && Ht(i.damping, !0) || (i.stiffness = St, i.damping = Ct);
	}
	return i;
}
function Gt(e = Dt, t = Et) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = Wt(n), f = (e) => u ? 0 : -/* @__PURE__ */ M(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ M(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? Ot : kt), g.restDelta = n.restDelta || (e ? At : jt);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = Lt(m, p), t = {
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
			let e = Math.min(bt(S), yt), t = vt((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var Kt = /* @__PURE__ */ Object.assign(Gt, { applyToOptions: (e) => {
	let t = xt(e, 100, Gt);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ j(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function qt({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o ? o(g) : g;
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : e ? _ + t : d;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = Kt({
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
var Jt = [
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
function Yt(e) {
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
var Xt = 40;
function Zt(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of Jt) {
		let t = o[e] = Yt(a);
		s[e] = (e, n = !1, i = !1) => (r || _(), t.schedule(e, n, i));
	}
	let { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: h } = o, g = () => {
		let a = A.useManualTiming, o = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Xt), 1)), n.timestamp = o, n.isProcessing = !0, c.process(n), l.process(n), u.process(n), d.process(n), f.process(n), p.process(n), m.process(n), h.process(n), n.isProcessing = !1, r && t && (i = !1, e(g));
	}, _ = () => {
		r = !0, i = !0, n.isProcessing || e(g);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t = 0; t < Jt.length; t++) o[Jt[t]].cancel(e);
		},
		state: n,
		steps: o
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var Qt = /* @__PURE__ */ Zt(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Le, !0, N), F = Qt.schedule, $t = Qt.cancel, en = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => F.update(t, e),
		stop: () => $t(t),
		now: () => N.isProcessing ? N.timestamp : P.now()
	};
}, tn = (e) => Math.round(e * 1e5) / 1e5, nn = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), rn = (e) => nn(e) ? an.test(e.split("/*")[0].trim()) : !1, an = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function on(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var sn = (e) => typeof e == "number", cn = {
	test: sn,
	parse: parseFloat,
	transform: (e) => e
}, ln = {
	test: sn,
	parse: parseFloat,
	transform: (e) => je(0, 1, e)
}, un = {
	test: sn,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, dn = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, fn = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, pn = (e, t) => (n) => !!(typeof n == "string" && fn.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), mn = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(dn);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, hn = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(je(0, 255, e))
}, gn = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + hn.transform(e) + ", " + hn.transform(t) + ", " + hn.transform(n) + ", " + tn(ln.transform(r)) + ")", _n = {
	test: /*@__PURE__*/ pn("rgb", "red"),
	parse: /*@__PURE__*/ mn("red", "green", "blue"),
	transform: gn
}, vn = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
};
function yn(e) {
	let t = e.length > 5 ? 2 : 1, n = vn(e, 3, t);
	return {
		red: parseInt(vn(e, 0, t), 16),
		green: parseInt(vn(e, 1, t), 16),
		blue: parseInt(vn(e, 2, t), 16),
		alpha: n ? parseInt(n, 16) / 255 : 1
	};
}
var bn = {
	test: /*@__PURE__*/ pn("#"),
	parse: yn,
	transform: gn
}, xn = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), I = /*@__PURE__*/ xn("deg"), Sn = /*@__PURE__*/ xn("%"), L = /*@__PURE__*/ xn("px"), Cn = /*@__PURE__*/ xn("vh"), wn = /*@__PURE__*/ xn("vw"), Tn = {
	...Sn,
	parse: (e) => Sn.parse(e) / 100,
	transform: (e) => Sn.transform(e * 100)
}, En = {
	test: /*@__PURE__*/ pn("hsl", "hue"),
	parse: /*@__PURE__*/ mn("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + Sn.transform(tn(t)) + ", " + Sn.transform(tn(n)) + ", " + tn(ln.transform(r)) + ")"
}, R = {
	test: (e) => _n.test(e) || bn.test(e) || En.test(e),
	parse: (e) => _n.test(e) ? _n.parse(e) : En.test(e) ? En.parse(e) : bn.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? _n.transform(e) : En.transform(e),
	getAnimatableNone: (e) => {
		let t = R.parse(e);
		return t.alpha = 0, R.transform(t);
	}
}, Dn = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, On = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function kn(e) {
	return isNaN(e) && typeof e == "string" && In(e);
}
var An = "number", jn = "color", Mn = "var", Nn = "var(", Pn = "${}", Fn = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function In(e) {
	let t = e.toString();
	return Dn.test(t) || On.test(t);
}
function Ln(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(Fn, (e) => (R.test(e) ? (r.color.push(a), i.push(jn), n.push(R.parse(e))) : e.startsWith(Nn) ? (r.var.push(a), i.push(Mn), n.push(e)) : (r.number.push(a), i.push(An), n.push(parseFloat(e))), ++a, Pn)).split(Pn),
		indexes: r,
		types: i
	};
}
function Rn(e) {
	return Ln(e).values;
}
function zn({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === An ? tn(r[a]) : e === jn ? R.transform(r[a]) : r[a];
		}
		return i;
	};
}
function Bn(e) {
	return zn(Ln(e));
}
var Vn = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : R.test(e) ? R.getAnimatableNone(e) : e;
function Hn(e) {
	let t = Ln(e);
	return zn(t)(t.values.map((e, n) => Vn(e, t.split[n])));
}
var z = {
	test: kn,
	parse: Rn,
	createTransformer: Bn,
	getAnimatableNone: Hn
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function Un(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Wn({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = Un(s, r, e + 1 / 3), a = Un(s, r, e), o = Un(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function Gn(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var Kn = (e, t, n) => e + (t - e) * n, qn = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, Jn = [
	bn,
	_n,
	En
], Yn = (e) => Jn.find((t) => t.test(e));
function Xn(e) {
	let t = Yn(e);
	if (!t) return process.env.NODE_ENV !== "production" && O(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
	let n = t.parse(e);
	return t === En && (n = Wn(n)), n;
}
var Zn = (e, t) => {
	let n = Xn(e), r = Xn(t);
	if (!n || !r) return Gn(e, t);
	let i = { ...n };
	return (e) => (i.red = qn(n.red, r.red, e), i.green = qn(n.green, r.green, e), i.blue = qn(n.blue, r.blue, e), i.alpha = Kn(n.alpha, r.alpha, e), _n.transform(i));
}, Qn = /* @__PURE__ */ new Set(["none", "hidden"]);
function $n(e, t) {
	return Qn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function er(e, t) {
	return (n) => Kn(e, t, n);
}
function tr(e) {
	return typeof e == "number" ? er : typeof e == "string" ? rn(e) ? Gn : R.test(e) ? Zn : ar : Array.isArray(e) ? nr : typeof e == "object" ? R.test(e) ? Zn : rr : Gn;
}
function nr(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => tr(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function rr(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = tr(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function ir(e, t) {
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
var ar = (e, t) => {
	let n = Ln(e), r = Ln(t);
	return n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length ? Qn.has(e) && !r.values.length || Qn.has(t) && !n.values.length ? $n(e, t) : Re(nr(ir(n, r), r.values), zn(r)) : (process.env.NODE_ENV !== "production" && O(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Gn(e, t));
}, or = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function sr(e, t) {
	let n = or.exec(e);
	if (!n) return;
	let r = or.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => tn(Kn(a, o, e)) + i;
}
function cr(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return Kn(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = sr(e, t);
		if (n) return n;
	}
	return tr(e)(e, t);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function lr(e, t, n) {
	let r = [], i = A.mix || cr, a = e.length - 1;
	for (let o = 0; o < a; o++) {
		let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
		t && (a = Re(Array.isArray(t) ? t[o] || Le : t, a)), r.push(a);
	}
	return r;
}
function ur(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && k(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = lr(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ ze(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(je(e[0], e[a - 1], t)) : l;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function dr(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function fr(e, t) {
	return e.map((e) => e * t);
}
// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function pr(e, t) {
	return e.map(() => t || it).splice(0, e.length - 1);
}
function B({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }) {
	let a = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ at(r) ? r.map(ut) : ut(r) || it, s = {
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
	let l = n && n.length === t.length ? n : dr(t);
	if (c >= 0) {
		let n = l[c] * e, r = l[c + 1] * e, i = t[c], a = t[c + 1], u = Array.isArray(o) ? o[c] : o, d = (A.mix || cr)(i, a), f = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (s.value = c && t < n ? d(0) : c < f && (t >= r || !e) ? typeof a == "number" ? a : d(1) : d(u(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), s.done = t >= e, s)
		};
	}
	let u = ur(fr(l, e), t, {
		ease: Array.isArray(o) ? o : pr(t, o),
		mixer: a
	});
	return {
		calculatedDuration: e,
		next: (t) => (s.value = u(t), s.done = t >= e, s)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var mr = {
	decay: qt,
	inertia: qt,
	tween: B,
	keyframes: B,
	spring: Kt
};
function hr(e) {
	typeof e.type == "string" && (e.type = mr[e.type]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function gr(e) {
	let { options: t } = e;
	hr(t);
	let { type: n, repeat: r = 0, repeatDelay: i = 0, repeatType: a, velocity: o = 0 } = t, { keyframes: s } = t, c = n || B;
	if (process.env.NODE_ENV !== "production" && c !== B && k(s.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${s}`, "spring-two-frames"), e.mixKeyframes = void 0, c !== B && typeof s[0] != "number") {
		let n = t.mixer?.(s[0], s[1]) || cr(s[0], s[1]);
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
	})), l.calculatedDuration === null && (l.calculatedDuration = bt(l));
	let { calculatedDuration: u } = l;
	e.calculatedDuration = u, e.resolvedDuration = u + i, e.totalDuration = e.resolvedDuration * (r + 1) - i, e.generator = l;
}
function _r(e, t, n) {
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
		!r && e >= 1 && (r = 1), r === 1 && n--, n = Math.min(n, l + 1), n % 2 && (u === "reverse" ? (r = 1 - r, d && (r -= d / s)) : u === "mirror" && (p = o)), f = je(0, 1, r) * s;
	}
	let m = p.next(f);
	return a && (m.value = a(m.value)), m;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var vr = 40, yr = (e, t) => t - e > vr && !A.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function br(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: P.now(),
		frameTimestamp: N.timestamp,
		frameIsProcessing: N.isProcessing
	};
}
var xr = () => !!globalThis.__MOTION_INSPECT__;
function Sr(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...br("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var Cr = class {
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
}, wr = (e, t) => t && typeof e == "number" ? t.transform(e) : e, Tr = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, Er = {
	rotate: I,
	pathRotation: I,
	rotateX: I,
	rotateY: I,
	rotateZ: I,
	scale: un,
	scaleX: un,
	scaleY: un,
	scaleZ: un,
	skew: I,
	skewX: I,
	skewY: I,
	distance: L,
	translateX: L,
	translateY: L,
	translateZ: L,
	x: L,
	y: L,
	z: L,
	perspective: L,
	transformPerspective: L,
	opacity: ln,
	originX: Tn,
	originY: Tn,
	originZ: L
}, Dr = /* @__PURE__ */ Object.assign({
	borderWidth: L,
	borderTopWidth: L,
	borderRightWidth: L,
	borderBottomWidth: L,
	borderLeftWidth: L,
	borderRadius: L,
	borderTopLeftRadius: L,
	borderTopRightRadius: L,
	borderBottomRightRadius: L,
	borderBottomLeftRadius: L,
	width: L,
	maxWidth: L,
	height: L,
	maxHeight: L,
	top: L,
	right: L,
	bottom: L,
	left: L,
	inset: L,
	insetBlock: L,
	insetBlockStart: L,
	insetBlockEnd: L,
	insetInline: L,
	insetInlineStart: L,
	insetInlineEnd: L,
	padding: L,
	paddingTop: L,
	paddingRight: L,
	paddingBottom: L,
	paddingLeft: L,
	paddingBlock: L,
	paddingBlockStart: L,
	paddingBlockEnd: L,
	paddingInline: L,
	paddingInlineStart: L,
	paddingInlineEnd: L,
	margin: L,
	marginTop: L,
	marginRight: L,
	marginBottom: L,
	marginLeft: L,
	marginBlock: L,
	marginBlockStart: L,
	marginBlockEnd: L,
	marginInline: L,
	marginInlineStart: L,
	marginInlineEnd: L,
	fontSize: L,
	backgroundPositionX: L,
	backgroundPositionY: L
}, Er, {
	zIndex: Tr,
	fillOpacity: ln,
	strokeOpacity: ln,
	numOctaves: Tr
}), V = [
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
], H = /* @__PURE__ */ new Set([...V, "pathRotation"]), Or = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, kr = {}, Ar = (e, t, n = wr(t, Er[e])) => (kr[e] || (kr[e] = (Or[e] || e) + "(")) + n + ")", jr = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function Mr(e, t, n, r = V) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = wr(s, Dr[o]));
		jr(o, s) || (i += (i && " ") + Ar(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + Ar("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var Nr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, Pr = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ Nr([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ Nr([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ Nr([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ Nr([
		.33,
		1.53,
		.69,
		.99
	])
}, Fr = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), Ir = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, Lr = (e) => e.some((e) => typeof e == "string" && Ir.test(e)), Rr = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), zr = /* @__PURE__ */ new Set([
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
]), Br = () => !A.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Vr(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !Rr(e);
}
function Hr(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && Fr.has(n));
	if (!s && !(n && zr.has(n))) return !1;
	let c = t?.owner?.current;
	return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : Br() && (s || Lr(o)) && !r && i !== "mirror" && a !== 0 && Vr(e, n === "transform");
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var Ur = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function Wr(e, t) {
	let n = /* @__PURE__ */ Ie(e);
	return () => Ur[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var Gr = /*@__PURE__*/ Wr(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), Kr = /* @__PURE__ */ new WeakMap(), qr = {}, Jr = /* @__PURE__ */ new Set(), Yr = (e, t) => {
	t ? Jr.add(e) : Jr.delete(e), Jr.size;
}, Xr = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), Zr = (e) => e.size >= 6, Qr = () => Zr(U) || Zr(Xr), $r = /* @__PURE__ */ new Set(), W = 1e3 / 60, ei = W, ti = 0, ni = 0, G = 0, ri = 0, ii = 0, ai = 0, oi = 0, si, ci = () => ri = performance.now(), li = 4, ui = () => {
	let e = performance.now();
	if (!G || e - ri > 500) return oi = 0;
	ai += Math.max(e - oi - li - 1, 0), oi = e, setTimeout(ui, li);
}, di = {
	computer: 2e3,
	touch: 100,
	max: 500
}, fi, pi = () => typeof matchMedia < "u" && (fi ||= matchMedia("(pointer:coarse)")).matches, mi = (e) => Math.max(U.size, Xr.size) > e, hi = () => mi(pi() ? di.touch : di.computer), gi = (e) => ei > W * e && ti > (mi(di.max) && pi() ? mi(di.max * 2) ? 1e400 : W : Math.max(W, ni) / 4), _i = !1, vi = 0, yi = 0, bi = 30, xi = (e) => e.schedule(!0), Si = (e) => {
	_i = e, vi = 12, yi = 0, e ? ($r.forEach(xi), $r.clear()) : Jr.forEach(Ti);
}, Ci = () => {
	let { timestamp: e } = N;
	if (G && e - G < 500 && (ei += (Math.min(e - G, 100) - ei) * .1, ti += (Math.max(ai - ii, 0) - ti) * .1, ni += (ii - ni) * .1, W = Math.max(4, Math.min(W, ei))), G = e, ai = 0, ii = (ri = performance.now()) - e, !si && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		si = e.port2, e.port1.onmessage = () => {
			ii += performance.now() - ri, requestAnimationFrame(ci);
		};
	}
	oi || (oi = ri, setTimeout(ui, li)), si?.postMessage(0), vi && --vi || (_i ? gi(1.1) ? yi = 0 : ++yi >= bi && (bi *= 2, Si(!1)) : gi(1.25) ? Si(!0) : Jr.forEach(Ti));
}, wi = (e) => !!(qr.mark = Oi) && Qr() && !_i && hi() && !!$r.add(e), Ti = (e) => e.isScrolling || wi(e) && e.demote(!0), Ei = (e) => $r.delete(e), Di = () => {
	Xr = U, U = /* @__PURE__ */ new Map(), Xr.forEach((e, t) => e?.animation?.state === "running" && U.set(t, e)), Qr() && hi() ? Ci() : (Si(!0), _i = !1, vi = G = ti = ni = 0, ei = W = 1e3 / 60, bi = 30), Xr.size ? F.postRender(Di) : G = 0;
}, Oi = (e, t) => {
	U.has(e) ? t && U.set(e, t) : (U.size || F.postRender(Di), U.set(e, t));
}, ki = {}, Ai = 50, ji = 16, Mi = 100, Ni = /* @__PURE__ */ new WeakMap(), Pi = (e, t) => {
	let n = Ni.get(e);
	return n?.[0] !== t && Ni.set(e, n = [t, vt(e, t + 1, 1)]), n[1];
}, Fi = (e, t) => {
	if (/* @__PURE__ */ st(e)) return Nr(e);
	let n = typeof e == "string" && Pr[e];
	return n && n[0] !== "c" ? n : Pi(ut(e), t);
}, Ii = (e, t) => e - t, Li = (e) => e.motionValue.owner, Ri = (e) => Kr.get(e), zi = ({ state: e }) => e === "idle" || e === "finished", K = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), Bi = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, q = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, Vi = (e) => {
	let t = "";
	for (let n in e) t += Ar(n, e[n]) + " ";
	return t || "none";
}, Hi = (e, t, n) => !!((e !== "pathRotation" && H.has(e) || n && e !== "transform" && Fr.has(e)) && t?.owner?.current instanceof HTMLElement && Br() && Gr());
function Ui(e) {
	let t = Li(e);
	return (q(t, "transform") || "none") === "none" && !q(t, "pathRotation") && !t.projection?.isProjecting() && Vr(e, !0);
}
function Wi(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d, type: f, delay: p } = o, m = je(2, Ai, Math.ceil(r / 10)), { ease: h, times: g } = o, _ = g || dr(c), v;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || _.length !== c.length || _[0] || _[_.length - 1] !== 1 || _.some((e, t) => t && e <= _[t - 1])) return;
	if (f === B) h ??= "easeInOut", v = _.slice(1).map((e, t) => Fi(/* @__PURE__ */ at(h) ? h[t] || "linear" : h, m));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		_ = [0, 1], v = [vt((i) => (parseFloat(e.sampleTime(p + i * r, !0)) - t) / n, m + 1, 1)];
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
var Gi, Ki = 100, qi = (e) => {
	Gi || queueMicrotask(() => {
		let e = Gi;
		Gi = void 0, e.forEach((e) => e());
	}), (Gi ||= []).push(e);
};
function Ji(e) {
	let t = Li(e.options), n = Ri(t.current) || Yi(t);
	return n.tracks.add(e), n;
}
function Yi(e) {
	let t = e.current, n = /* @__PURE__ */ new Set(), r = {}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c, l = () => se(!0), u = (e) => {
		clearTimeout(c), e === void 0 || (c = setTimeout(l, e));
	}, d, f, p, m = 0, h = 0, g = !1, _ = !1, v = !1, y = !1, b = -1e400, x = (e) => {
		for (let t of n) if (t.name === e) return !0;
	}, S = () => {
		let n = {}, r;
		for (let t of V) {
			let i = q(e, t);
			i !== void 0 && (r = n[t] = i);
		}
		o.forEach((n) => {
			let r = q(e, n);
			r !== void 0 && mt(t, n, r);
		}), r !== void 0 && mt(t, "transform", Mr(n, {}));
	}, C = (e = !0) => {
		e && S(), clearTimeout(c), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, D.isScrolling = !1, Yr(D, !1));
	}, w = (t) => {
		let s = {};
		r = {}, a = [];
		for (let e of n) {
			let { name: n } = e;
			s[n] = e, H.has(n) || (a.push(n), o.add(n), K(e) && (r[n] = e.sampleAt(t)));
		}
		return i = V.filter((n) => {
			let i = s[n];
			if (i && !K(i)) return !0;
			let a = r[n] = i ? i.sampleAt(t) : q(e, n);
			return a !== void 0 && !jr(n, a);
		}), s;
	}, ee = () => {
		let e = i.length ? { transform: [] } : {};
		for (let t of a) e[t] = [];
		return e;
	}, te = (e, n) => {
		let r = gt(t, e, n);
		return r.oncancel = () => f === r && E(), f || Yr(D, !0), f = r;
	}, ne = (e, t) => {
		let n = {}, o, s = [], c = i.concat(a), l = {};
		for (let r of c) {
			let i = e[r];
			if (!i || K(i)) continue;
			let a = Wi(i, t);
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
		s.sort(Ii);
		let u = [], d = ee();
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
			d.transform?.push(Vi(t)), e < s.length - 1 && u.push(i || "linear");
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
	}, re = (e, t) => {
		let o = 1e400, s = [], c = [];
		for (let e of n) {
			if (e.speed < 0) return;
			K(e) || (c.push(e), o = Math.min(o, Bi(e)));
		}
		if (!(o < 1e400)) return;
		let l = o - t, u = Math.max(ji, l / Ai);
		for (let e = t; e < o; e += u) s.push(e);
		s.push(o);
		for (let e of c) {
			let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
			if (!l || u !== "loop") continue;
			let d = n + c / r, f = i / r;
			for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
		}
		s.sort(Ii);
		let d = (t, n) => {
			let i = e[t];
			return i && !K(i) ? i.sampleAt(n) : r[t];
		}, f = ee();
		for (let e of s) {
			let t = {};
			for (let n of i) t[n] = d(n, e);
			f.transform?.push(Vi(t));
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
	}, ie = (e) => {
		s.clear();
		for (let t of n) s.set(t, [
			t.at(e),
			t.speed,
			K(t)
		]);
		let t = w(e), r = ne(t);
		if (r === void 0 && (r = re(t, e)), C(!1), r === null) return S(), !0;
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
				let c = Math.floor((i - Ki) / Ki) * Ki - e;
				if (c > 0) return n.forEach((e) => e.sync()), u(d = c), !0;
			}
		}
		let y = null, b = !1;
		for (let e in g) {
			let t = g[e];
			t.some((e) => e !== t[0]) ? (y ||= {})[e] = t : b = !0;
		}
		b && S(), y && p.length > 2 && (y.offset = p, _?.some((e) => e !== "linear") && (y.easing = _)), m = i - e, h = a * o + v;
		let x = te(y, {
			duration: a,
			iterations: o,
			direction: c,
			endDelay: v,
			easing: p.length > 2 ? "linear" : _?.[0] || "linear",
			fill: "both"
		});
		return f !== 1 && (x.playbackRate = f), x.startTime = P.now() + m, o < 1e400 && (x.onfinish = l), !0;
	}, ae = (e) => {
		s.clear();
		let t = ne(w(P.now()), !0);
		if (C(!1), !t) return t === null ? S() : E(!0);
		let n = t[6];
		n.offset = t[5], n.easing = t[7];
		let r = te(n, {
			duration: 1e3,
			fill: "both"
		});
		r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, D.isScrolling = !0, Ei(D);
	}, T = () => !n.size && (v = !0, Ei(D), Ri(t) === D && Kr.delete(t), D.isJS || C(), !0), oe = () => {
		let t = P.now();
		if (D.isJS || (D.isFinishing = !0, n.forEach((n) => {
			if (n.state !== "running" || n.scrollTimeline) return;
			let { speed: i } = n;
			(i > 0 ? Bi(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = q(e, n.name), s.has(n) || (g = !0));
		}), D.isFinishing = !1), _ = !1, v || (n.forEach((e) => zi(e) && n.delete(e)), T())) return;
		let i = !1;
		for (let e of n) {
			let { scrollTimeline: t } = e;
			if (!e.canAccelerate || i !== !1 && t !== i) return E(!0);
			i = t;
		}
		if (!i && wi(D)) return E(!0);
		D.isJS && (D.isJS = !1, g = !0);
		let a = g, o = y;
		if (g = y = !1, i) return ae(i);
		if (a || !ki.retime?.(n, s, f, d, m, h, u, t, o)) {
			if (o) {
				if (t - b < Mi) return E();
				b = t;
			}
			if (!ie(t)) return E(!0);
		} else if (d !== void 0 && !o) return;
		n.forEach((e) => K(e) && e.sync());
	}, se = (e, t) => {
		v || (g ||= e, y ||= !!t, _ || (_ = !0, N.isProcessing ? F.render(oe, !1, !0) : qi(oe)));
	}, E = (e) => {
		if (!(D.isJS || v)) return n.forEach((t) => {
			t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
		}), D.isJS = !0, s.clear(), C(), n.forEach((e) => zi(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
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
			zi(e) && n.delete(e), T() || se(!0);
		},
		check() {
			if (!D.isJS) {
				for (let t in r) if (q(e, t) !== r[t] && !x(t)) return se(!0, !0);
			}
		}
	};
	return Kr.set(t, D), D;
}
// node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs
var Xi = class extends Cr {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => ea(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.isTransform && (this.canAccelerate = Ui(this.options)), gr(this), this.parent.onTrackReady(this), this.isTransform && this.parent.state === "running" && Zi(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? la(this.parent, this, ra(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || gr(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== qt ? _t(r.keyframes, r, t ? void 0 : r.finalKeyframe) : _r(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (da(e, this), this.generator || gr(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = aa(this, ...t);
			n.playbackRate = e.playbackSpeed, oa(e, n);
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
		this.isDone || (this.update(this.options.type === qt ? this.sampleAt(P.now()) : $i(this)), Qi(this));
	}
};
function Zi(e) {
	sa(e.parent, P.now());
	let t = e.group = Ji(e);
	t.isJS || t.schedule(!1);
}
function Qi(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && Ei(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && fa(t);
}
function $i(e) {
	let { options: t } = e;
	return _t(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
function ea(e) {
	e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), ga(e), xa(e.parent, e));
}
var ta = {}, na = class extends Cr {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new Xi(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		Sr(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		pa(this), this.options.autoplay === !1 ? ma(this) : ha(this, !1, !0), J(this, (e) => oa(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], wi(e))) return e.init();
		let r = aa(e, t, n), { duration: i, iterations: a } = n[0];
		e.calculatedDuration = e.resolvedDuration = i, e.totalDuration = i * a, e.isReady = !0, e.resolver = void 0, this.onTrackReady(e), oa(this, r);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		sa(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = ua(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = la(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			let _ = _r(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== qt && (v = $i(t)), t.update(v), b ? Qi(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		ya(this, "finished"), fa(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || ba(this, e);
		this.isStopped = !0, _a(this), this.state !== "idle" && (ya(this), ia(this, "onStop")), va(this);
	}
};
function ra(e, t) {
	return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function ia(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
function aa(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = ht(t, c, {
		...n,
		delay: s
	});
	return Y(e.native = l, e), l;
}
function oa(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = sa(e, P.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function sa(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = yr(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function J(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
var ca = (e, t) => e.sampleTime(e.at(t), !1, !0);
function la(e, { calculatedDuration: t, options: n }, r, i = ua(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function ua(e) {
	return e.unfollow && /* @__PURE__ */ j(e.iterationDuration);
}
function da(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	if (t.native = void 0, Y(n), !t.isDone && e.startTime !== null) {
		let n = P.now(), i = e.playbackSpeed, a = e.state === "running" && i ? 10 : 0, o = ca(t, n);
		r || Ca(t, o), t.value.setWithVelocity(ca(t, n - a * Math.sign(i)), o, a / Math.abs(i || 1));
	}
	r || n.cancel();
}
function fa(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, ya(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function pa(e) {
	let { driver: t = en, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), ia(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function ma(e) {
	e.state = "paused", e.updateTime(P.now()), e.holdTime = e.currentTime;
}
function ha(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.isTransform || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? Zi(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function ga(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function _a(e) {
	e.tracks.forEach(ga);
}
function va(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function ya(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function ba(e, t) {
	if (t.pooled && Ei(t), t.native) da(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = P.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(ca(t, n)));
	}
}
function xa(e, t) {
	ba(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && ya(e);
}
function Sa() {
	let e = this.track, t = $i(e);
	Y(this), e.options.pseudoElement || (e.update(t), Ca(e, t), this.cancel()), Qi(e);
}
var Ca = (e, t) => {
	let n = e.value.owner.current;
	n && mt(n, e.name, t);
};
function Y(e, t) {
	let n = e.track;
	n?.pooled && Yr(n, !1), t?.pooled && Yr(t, !0), e.track = t, e.onfinish = t ? Sa : null;
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var wa = /* @__PURE__ */ Wr(() => window.ScrollTimeline !== void 0, "scrollTimeline"), X = (e) => e * 180 / Math.PI, Ta = (e) => Da(X(Math.atan2(e[1], e[0]))), Ea = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: Ta,
	rotateZ: Ta,
	skewX: (e) => X(Math.atan(e[1])),
	skewY: (e) => X(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Da = (e) => (e %= 360, e < 0 && (e += 360), e), Oa = Ta, ka = (e) => Math.hypot(e[0], e[1]), Aa = (e) => Math.hypot(e[4], e[5]), ja = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: ka,
	scaleY: Aa,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (ka(e) + Aa(e)) / 2,
	rotateX: (e) => Da(X(Math.atan2(e[6], e[5]))),
	rotateY: (e) => Da(X(Math.atan2(-e[2], e[0]))),
	rotateZ: Oa,
	rotate: Oa,
	skewX: (e) => X(Math.atan(e[4])),
	skewY: (e) => X(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Ma(e) {
	return +!!e.includes("scale");
}
function Na(e, t) {
	if (!e || e === "none") return Ma(t);
	let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return Ma(t);
	let r = (n[1] ? ja : Ea)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var Pa = !1, Fa, Ia;
function La(e) {
	Pa = !0;
	try {
		e();
	} finally {
		Pa = !1, Fa = Ia = void 0;
	}
}
var Ra = (e, t) => (Pa && e === Fa || (Fa = e, Ia = getComputedStyle(e).transform || "none"), Na(Ia, t)), za = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function Ba(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(dn) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!za.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var Va = /\b([a-z-]*)\(.*?\)/gu, Ha = /* @__PURE__ */ Object.assign({}, z, { getAnimatableNone: (e) => {
	let t = e.match(Va);
	return t ? t.map(Ba).join(" ") : e;
} }), Ua = /* @__PURE__ */ Object.assign({}, z, { getAnimatableNone: (e) => {
	let t = z.parse(e);
	return z.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), Wa, Ga, Ka;
function qa(e, t) {
	return e === Wa && t === Ga || (Ka = (e === "filter" || e === "WebkitFilter" ? Ha : e === "mask" || e === "WebkitMask" ? Ua : z).getAnimatableNone(t), Wa = e, Ga = t), Ka;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function Ja(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
var Ya = (e) => e === cn || e === L, Xa = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), Za = /* @__PURE__ */ V.filter((e) => !Xa.has(e));
function Qa(e) {
	let t = [];
	return Za.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = Ma(n);
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var $a = /* @__PURE__ */ new Set(["bottom", "right"]);
function eo(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var to = ({ transform: e }) => Na(e, "x"), no = ({ transform: e }) => Na(e, "y"), ro = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => eo(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => eo(e, i, "y", t, n, r),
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
	x: to,
	y: no,
	translateX: to,
	translateY: no
}, Z = /* @__PURE__ */ new Set(), io = !1, ao = !1, oo = !1;
function so() {
	if (ao) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		Z.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), $a.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = Qa(e);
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
	ao = !1, io = !1, Z.forEach((e) => e.complete(oo)), Z.clear();
}
function co() {
	La(() => Z.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (ao = !0);
	}));
}
function lo() {
	oo = !0, co(), so(), oo = !1;
}
function uo(e, t, n) {
	if (typeof e == "string") {
		if (Ne(e) || Fe(e)) return parseFloat(e);
		if (!z.test(e) && z.test(n)) return qa(t, n);
	}
	return e ?? void 0;
}
function fo(e, t, n, r) {
	e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
}
var po = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (Z.add(this), io || (io = !0, F.read(co), F.resolveKeyframes(so))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = uo(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? fo(r, i, n, t) : r.set(i);
			}
		}
		Ja(e);
	}
	measureInitialState() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Z.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (Z.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
};
// node_modules/motion-dom/dist/es/animation/animate/attach-timeline.mjs
function mo(e, t) {
	e.numPending && lo();
	let n = t.timeline && wa(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && gr(i))), a && n && (Y(a), a.timeline = t.timeline, i.isScrolling = !0, t.onAttach?.(a)), i.isTransform && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var ho = () => {
	ta.attach = mo;
}, go = (e, t, n, r, i, a, o, s, c) => {
	let l, u = 0, d;
	for (let r of e) {
		d = r;
		let e = t.get(r);
		if (!e) return !1;
		let [i, a, o] = e, c = r.at(s), f = K(r);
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
function _o(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function vo(e, t, n) {
	_o(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), J(e, (n, r) => {
		Y(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && ha(e, !0);
}
var yo = {
	get duration() {
		return this.numPending && lo(), /* @__PURE__ */ M(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && lo();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ M(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && _o(this), this.isCancelled = !1, pa(this), J(this, (e, t) => {
			Y(e, t), e.play();
		}), ha(this, !1, !0));
	},
	pause() {
		ma(this), J(this, (e) => oa(this, e)), ha(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), J(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), ya(this), ia(this, "onCancel"), _a(this), this.isCancelling = !1, J(this, (e) => {
			Y(e), e.cancel();
		}, !0), va(this);
	},
	get time() {
		return this.isOffloaded && this.tick(P.now()), /* @__PURE__ */ M(this.currentTime);
	},
	set time(e) {
		vo(this, /* @__PURE__ */ j(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(P.now()), this.playbackSpeed = e, t && vo(this, this.currentTime), J(this, (t) => t.playbackRate = e), ha(this);
	},
	attachTimeline(e) {
		return ta.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, bo = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || lo(), /* @__PURE__ */ M(this.calculatedDuration);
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
}, xo = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, So, Co = () => {
	So || (So = !0, xo(na.prototype, yo), xo(Xi.prototype, bo), ki.retime = go);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function wo(e, t) {
	if (e) return typeof e == "function" ? Gr() ? vt(e, t) : "ease-out" : /* @__PURE__ */ st(e) ? Nr(e) : Array.isArray(e) ? e.map((e) => wo(e, t) || Pr.easeOut) : Pr[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function To(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/index.mjs
var Eo = 30, Do = (e) => !isNaN(parseFloat(e)), Oo = { current: void 0 }, ko = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = P.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Do(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && Ue(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new Be())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new Be());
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
		if (this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = Do(e)), e !== n && (this.dirty(), this.dependents)) for (let e of this.dependents) e.dirty();
	}
	get() {
		Oo.current?.push(this);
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
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Eo) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, Eo), { current: n, prevFrameValue: r } = this;
		return /* @__PURE__ */ Ve(typeof n == "number" && typeof r == "number" ? n - r : parseFloat(n) - parseFloat(r), t);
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
function Ao(e, t) {
	return new ko(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var jo = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (z.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function Mo(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function No(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = jo(i, t), s = jo(a, t);
	return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && O(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : Mo(e) || (n === "spring" || To(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var Po = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, Fo = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), Io = {
	type: "keyframes",
	duration: .8
}, Lo = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, Ro = (e, { keyframes: t }) => t.length > 2 ? Io : H.has(e) ? e.startsWith("scale") ? Fo(t[1]) : Po : Lo;
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function zo(e, t) {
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
function Bo(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : zo(n, e);
}
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
var Vo = /* @__PURE__ */ new Set([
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
function Ho(e) {
	for (let t in e) if (!Vo.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function Uo(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs
function Wo(e) {
	e.autoplay ??= !0, e.delay ??= 0, e.type ??= "keyframes", e.repeat ??= 0, e.repeatDelay ??= 0, e.repeatType ??= "loop";
}
// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
function Go(e, t) {
	if (e === t) return !0;
	let n = 0;
	for (let r in e) {
		if (r !== "delay" && r !== "times" && !Ko(e[r], t[r])) return !1;
		n++;
	}
	for (let e in t) n--;
	return n === 0;
}
var Ko = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function qo(e, t, n, r) {
	let i = {
		ease: "easeOut",
		...t,
		name: e,
		element: r,
		hasOnUpdate: !!t.onUpdate
	};
	i.onUpdate = i.onComplete = i.velocity = void 0, Ho(t) || Object.assign(i, Ro(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ j(i.duration), i.repeatDelay &&= /* @__PURE__ */ j(i.repeatDelay);
	let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(A.instantAnimations || A.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
	return (a || o) && Uo(i), i.allowFlatten = !t.type && !t.ease, Wo(i), {
		transition: t,
		base: i,
		isInstant: a,
		isSkipped: o,
		isLong: n.length > 2,
		target: n[1]
	};
}
function Jo(e) {
	if (!("ease" in e)) {
		let { ease: t } = e.base;
		e.ease = /* @__PURE__ */ at(t) ? t : ut(t);
	}
	return e.ease;
}
function Yo(e, t, n, r, i) {
	let a = e.plans ||= {}, o = a[t];
	return o && Go(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = qo(t, n, r, i)), o;
}
function Xo(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (To(n)) Gr() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== B) return !1;
	let s = wo(t === "anticipate" || t === "backInOut" || t === "circInOut" ? ut(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function Zo(e, t) {
	let n = [...e];
	if (n[0] === null) {
		let e = t.get();
		n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
	}
	return Ja(n), n;
}
function Qo(e, t) {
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
		let n = xt(e, r, Kt);
		t[a] = {
			ease: n.ease,
			duration: /* @__PURE__ */ j(n.duration),
			type: B,
			curve: i
		};
	}
	Object.assign(e, t[a]);
}
function $o(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = No(r, s, c, l);
		if (d || ((A.instantAnimations || !u) && e.update(_t(r, a, o)), r[0] = r[r.length - 1], Uo(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && Qo(a, i), d && !e.isTransform && Hr(a)) {
			hr(a);
			let { plan: r } = e, i = a.type === B ? r.waapi ??= Xo(a, r.base.ease) : Xo(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || po);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(Zo(a.keyframes, n));
}
var es = (e, t, n, r, i, a, o, s) => (c) => {
	let l = Bo(i, t) || {}, u = Array.isArray(r) ? r : [null, r], d = Yo(e, t, l, u, a), { base: f } = d, p = d.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ j(l.delay || i.delay || 0));
	if (f.from !== void 0 && (u[0] = f.from), (d.isSkipped || d.isInstant && !p) && !s && n.get() !== void 0) {
		let e = _t(u, l);
		if (e !== void 0) {
			F.update(() => {
				n.set(e), l.onUpdate?.(e), c(), l.onComplete?.();
			});
			return;
		}
	}
	let m = "velocity" in l ? l.velocity : n.getVelocity(), h = Hi(t, n, o);
	process.env.NODE_ENV !== "production" && xr() && Co();
	let g = e.animation ||= new na(f.driver), _ = g.options;
	f.autoplay === !1 && (_.autoplay = !1), _.startTime ??= f.startTime, (s || f.isSync) && (a = void 0);
	let v = {
		...f,
		element: a,
		ease: h ? f.ease : Jo(d),
		keyframes: u,
		times: l.times,
		delay: p,
		velocity: m,
		motionValue: n
	}, { type: y } = v, b = h && (y === "spring" || y === Kt) && !m && (e.springs ||= {}), x = g.add(v, n, d, c);
	return x.isTransform = h, $o(x, g, n, a, b), x;
}, ts = (e, t, n, r = {}, i, a) => (o) => {
	let s = {}, c = es(s, e, t, n, r, i, !1, a)(o);
	return s.animation?.start(), c;
}, ns = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function rs(e) {
	let t = ns.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
var is = 4;
function as(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && k(n <= is, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = rs(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return Ne(e) ? parseFloat(e) : e;
	}
	return rn(i) ? as(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var os = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...V
]), ss = (e) => !!(e && e.getVelocity), cs = {
	test: (e) => e === "auto",
	parse: (e) => e
}, ls = (e) => (t) => t.test(e), us = [
	cn,
	L,
	Sn,
	I,
	wn,
	Cn,
	cs
], ds = (e) => us.find(ls(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function fs(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || Fe(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var ps = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function ms(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !ps.has(t) && In(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = qa(n, i));
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var hs = class extends po {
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
		for (let t = 0; t < e.length; t++) if (on(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), rn(r))) {
				let i = as(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !os.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = ds(r), o = ds(i);
		if (on(r) !== on(i) && ro[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (Ya(a) && Ya(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else ro[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || fs(e[t])) && n.push(t);
		n.length && ms(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return ro[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
function gs(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ ze(0, t, r);
		e.push(Kn(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var _s = [];
function vs(e) {
	process.env.NODE_ENV !== "production" && k(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), ys(e), _s.unshift(e);
}
function ys(e) {
	Ae(_s, e);
}
function bs(e) {
	return _s.find((t) => t.test(e));
}
function xs(e, t, n = {}, r, i) {
	Co();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= H.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? F.update(() => f.set(s)) : (f.run(es(c, i, f, s, l && os.has(i) ? { type: !1 } : n, r, u)), f.animation && a.push(f.animation), d && !(H.has(i) || Fr.has(i) || i.startsWith("origin") || i.startsWith("transition")) && Oi(r.current, f));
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
function Ss(e, t, n, r, i) {
	return xs((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = ws(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && k(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}
var Cs = (e, t, n, r, i, a) => Ss(e.node(t), n, r, i, a);
function ws(e) {
	let t = Array.isArray(e) ? e[0] : void 0;
	return t === null ? void 0 : t;
}
// node_modules/motion-dom/dist/es/render/store.mjs
var Ts = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function Es(e) {
	return Pe(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function Ds(e) {
	return Pe(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var Q = {};
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function Os(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = t ? t.current : Q.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var ks = () => ({
	min: 0,
	max: 0
}), As = () => ({
	x: ks(),
	y: ks()
}), js = {}, Ms = /* @__PURE__ */ new Map();
function Ns(e) {
	let t = Ms.get(e);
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
		Ms.set(e, t = n);
	}
	return t;
}
var Ps = class {
	constructor(e = F.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = Ns(e);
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
		return !n && t !== void 0 && (n = Ao(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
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
		return As();
	}
	getProps() {
		return js;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function Fs(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new Ps(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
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
var Is = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
}, Ls = (e, t) => wr(e.latestValues[t], Dr[t]), Rs = {}, zs = (e, t, n) => {
	let r = Is(t, "transform", () => {
		let n = [], r = (e) => t.values?.get(e)?.isAnimating(), i = t.scheduleRender ? void 0 : n, { style: a } = e, o = e.ownerSVGElement !== void 0 && e.tagName !== "svg", s = () => {
			Kr.get(e)?.check();
			let { latestValues: c } = t;
			if (c.transform) return;
			let { transformTemplate: l } = t.getProps(), u = Mr(c, l ? {} : Rs, l, i), d = u === "none" && a.transform && a.transform !== "none" && n.some(r);
			a.transform = d ? "translateX(0px)" : u, d && t.schedule?.(s), o && (a.transformOrigin ||= "50% 50%", a.transformBox ||= c.transformBox || t.getProps().style?.transformBox || "fill-box");
		};
		return Object.assign(s, { keys: n });
	}), { keys: i } = r;
	return n && !i.includes(n) && i.splice(0, i.length, ...V.filter((e) => e === n || i.includes(e))), r;
}, Bs = (e, t, n) => H.has(n) ? zs(e, t, n) : n.startsWith("origin") ? Is(t, "origin", () => () => {
	e.style.transformOrigin = `${Ls(t, "originX") ?? "50%"} ${Ls(t, "originY") ?? "50%"} ${Ls(t, "originZ") ?? 0}`;
}) : Vs(e, t, n), Vs = (e, t, n) => {
	let r = Fr.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && qr.mark?.(e, r);
		}
		mt(e, n, Ls(t, n));
	};
}, Hs = (e, t, n, r) => t.set(n, r, Bs(e, t, n)), Us = (e) => Es(e) || Ds(e), Ws = (e, t) => {
	if (H.has(t)) return Ra(e, t);
	let n = getComputedStyle(e), r = pt(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, Gs = /*@__PURE__*/ Fs(Hs, { nodes: Ts });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function Ks(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var qs = [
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
function Js(e, t) {
	if (!(t in e)) return !1;
	let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
	return n && typeof n.set == "function";
}
var Ys = (e, { latestValues: t }, n, r = n) => {
	let i = Js(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = Ks(r));
	let a = Dr[n] || Dr[r];
	return i ? () => {
		e[r] = wr(t[n], Dr[n]);
	} : () => {
		let i = wr(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, Xs = (e) => H.has(e) || e.startsWith("origin") || pt(e), Zs = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !H.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : Is(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? Ys(e, t, n, tc(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (Xs(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? Bs : Ys)(e, t, n);
}, Qs = (e, t, n, r) => t.set(n, r, Zs(e, t, n)), $s = (e, t) => H.has(t) ? Dr[t]?.default || 0 : pt(t) || qs.includes(t) ? Ws(e, t) || e.getAttribute(Ks(t)) || 0 : (t = tc(t), e.getAttribute(Ks(t)) ?? e.getAttribute(t) ?? void 0), ec = /*@__PURE__*/ Fs(Qs, { nodes: Ts });
function tc(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function nc({ top: e, left: t, right: n, bottom: r }) {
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
function rc(e, t) {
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
function ic(e, t) {
	return nc(rc(e.getBoundingClientRect(), t));
}
var ac = (Object.assign(Gs, {
	test: Us,
	read: Ws
}), Object.assign(ec, {
	test: Ds,
	read: $s
}), [Gs, ec]);
function oc() {
	return ic(this.current);
}
function sc(e) {
	let t = ac[+!!Ds(e)], n = Ts.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = hs, n.measureViewportBox = oc, n.read ||= t.read), n;
}
function cc(e, t, n, r = sc(e), i) {
	return Q.current?.track(e), xs((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var lc = /*@__PURE__*/ Fs((e, t, n, r) => t.set(n, r, (t = r.get()) => {
	e[n] = t;
}), {
	test: (e) => Pe(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	},
	sync: !0
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function uc(e, t, n) {
	Co();
	let r = ss(e) ? e : Ao(e);
	return r.run(ts("", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function dc(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function fc(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && dc(t) ? Os(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function pc(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function mc(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function hc(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : mc(t, r) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function gc(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i.at > t && i.at < n && (Ae(e, i), r--);
	}
}
function _c(e, t, n, r, i, a) {
	let o = vc.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && gc(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = Kn(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ ot(n, s)
		});
	}
	vc.set(e, o);
}
var vc = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function yc(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function bc(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var xc = "easeInOut", Sc = 20;
function Cc(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : hc(f, e, d, u);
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
				let c = Ec(e), { delay: l = 0, times: u = dr(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: g = 0, ..._ } = n, { ease: v = t.ease || "easeOut", duration: b } = n;
				r.mixer ||= n.mixer;
				let x = typeof l == "function" ? l(a, s) : l, S = c.length, C = To(d) ? d : i?.[d || "keyframes"];
				if (S <= 2 && C) {
					let e = 100;
					if (S === 2 && kc(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						..._
					};
					b !== void 0 && (n.duration = /* @__PURE__ */ j(b));
					let r = xt(n, e, C);
					v = r.ease, b = r.duration;
				}
				b ??= o;
				let w = f + x;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let ee = u.length - c.length;
				if (ee > 0 && gs(u, ee), c.length === 1 && c.unshift(null), m && typeof process < "u" && process.env.NODE_ENV !== "production" && O(m < Sc, `Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${Sc} or apply repeat at the sequence level instead.`), m && m < Sc) {
					let e = b > 0 ? g / b : 0;
					b = pc(b, m, g);
					let t = [...c], n = [...u];
					v = Array.isArray(v) ? [...v] : [v];
					let r = [...v], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ Je(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), v.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), v.push(e === 0 ? "linear" : /* @__PURE__ */ ot(f, e - 1));
					}
					yc(u, m, e);
				}
				let te = w + b;
				_c(r, c, v, u, w, te), y = Math.max(x + b, y), p = Math.max(te, p);
			};
			if (ss(g)) {
				let e = wc(g, c);
				b(_, v, Tc("default", e));
			} else {
				let e = fc(g, _, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					_ = _, v = v;
					let r = wc(e[n], c);
					for (let e in _) b(_[e], Dc(v, e), Tc(e, r), n, t);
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
			a.sort(bc);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ ze(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(xc)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function wc(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function Tc(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function Ec(e) {
	return Array.isArray(e) ? e : [e];
}
function Dc(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var Oc = (e) => typeof e == "number", kc = (e) => e.every(Oc);
// node_modules/framer-motion/dist/es/animation/animate/subject.mjs
function Ac(e, t) {
	return ss(e) || typeof e == "number" || typeof e == "string" && !dc(t);
}
function jc(e, t, n, r, i) {
	let a = [];
	if (Ac(e, t)) a.push(uc(e, dc(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = fc(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && k(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(...cc(r, t, i, void 0, c)) : a.push(...Cs(bs(r) ?? lc, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function Mc(e, t, n, r) {
	let i = [], a = Cc(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = Ao(0);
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
	}), t, n, { spring: Kt }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...jc(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var Nc = 0;
function $({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
function Pc(e, t) {
	let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
	return n[r] = {
		...n[r],
		at: t
	}, n;
}
var Fc = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function Ic(e) {
	e.pause(), e.time = 0, e.stop();
}
var Lc = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Q.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, Co(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new Oe(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + Nc++,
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
				name: "_m" + Nc++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = $(this.options, n, r), a = $(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return ho(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (Ic(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, Ic(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = Q.current;
		Q.current = this.motionScope;
		let h;
		try {
			h = Mc(this.toSequence(f), {
				defaultTransition: r,
				...d
			}, l, p);
		} finally {
			Q.current = m;
		}
		let g = p.labels, _ = d.duration ?? p.duration, v = p.duration ? _ / p.duration : 1;
		if (g.forEach((e, t) => g.set(t, e * v)), this.markers = [], f.forEach((e, t) => {
			e.time = g.get(t), g.delete(t), _ = Math.max(_, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = g, this.totalDuration = _, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = Ao(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = uc(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new Oe(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = $(this.options, e, n);
		n > b && (n = $(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), Fc(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? Fc(n, r) : r === void 0 ? n : Array.isArray(n) ? Pc(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : mc(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return $(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		return this.pause(), this.time = $(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && Ae(e.animations, this);
		});
	}
};
// node_modules/framer-motion/dist/es/animation/animate/index.mjs
function Rc(e) {
	return Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence);
}
function zc(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	function i(e, i, a) {
		let o = Q.current?.transition, s = {};
		n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r);
		let c;
		if (Rc(e)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new Lc(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new Lc([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, jc(e, i, l, t));
		}
		return c;
	}
	return i;
}
var Bc = /* @__PURE__ */ Object.assign(/* @__PURE__ */ zc(), {
	addEffect: vs,
	removeEffect: ys
}), Vc = class {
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
		if (this.#d || this.#f) return this;
		this.#u?.();
		let e = {};
		for (let t of Object.keys(this.#t)) e[t] = this.#e[t];
		return this.#d = Bc(e, this.#t, {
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
}, Hc = {
	width: /(?:^|;)\s*width\s*:\s*([\d.]+)px/i,
	height: /(?:^|;)\s*height\s*:\s*([\d.]+)px/i
};
function Uc(e, t) {
	let n = e?.match(Hc[t]);
	return n ? Number(n[1]) : void 0;
}
var Wc = /\.(?:mp4|webm)$/i;
function Gc(e) {
	return {
		isSheet: e.endsWith(".json"),
		isMovie: Wc.test(e)
	};
}
function Kc(e) {
	let t = Object.create(null);
	for (let n of JSON.parse(e).aPage[0]) t[n.nm] = n.cls;
	return t;
}
var qc = class _ {
	sys;
	#e;
	constructor(e) {
		this.sys = e, this.#S = new he(e, ""), this.#z = new se((t, n) => e.cfg.searchPath(t, n), (t, n) => e.fetch(t, n), (t, n) => e.dec(t, n), (t) => e.decAB(t), e.crypto, (e) => this.#S.getFile(e), {
			isRsvKey: (e) => this.hasEvent(e),
			onNative: () => this.cancelAuto()
		}), this.#e = document.createElement("span"), this.#e.hidden = !0, this.#e.textContent = "", this.#e.style.cssText = `	z-index: ${String(2 ** 53 - 1)};
			position: absolute; left: 0; top: 0;
			color: black;
			background-color: rgba(255, 255, 255, 0.7);`, document.body.appendChild(this.#e), this.#t.trace = (e) => this.#Vt(e), this.#t.log = (e) => this.#Ut(e, this.#r?.fn ?? "", this.#r?.lineNum ?? NaN);
	}
	destroy() {
		this.#L = !0, ++this.#Ct, this.#s.abort(), this.cancelAuto(), this.#S.destroy(), clearTimeout(this.#_e), clearTimeout(this.#Ce), clearTimeout(this.#Oe), this.#Je(() => !0);
		for (let { tw: e } of Object.values(this.#je)) e.kill();
		for (let { tw: e } of Object.values(this.#it)) e.kill();
		this.#H.stopAll(), this.#oe = void 0, this.#e.remove(), this.#B.destroy(), g.clear(), this.#z.clearDomLsn();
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
		let n = await this.#P(t);
		if (this.#r) this.#r.switchScript(n);
		else {
			let t = this.#r = new e(n);
			this.#h(t);
			let { init: r, debug: i, save_ns: a } = this.sys.cfg.oCfg;
			t.setCfgInit(r, a), t.setDebugLog(i), i.variable && sessionStorage.clear(), this.#c(), t.defSetTrigger("sys:sn.sound.global_volume", (e) => {
				this.#H.setGlobalVol(Number(e)), this.#W();
			}), t.defSetTriggerSoundVol((e, n) => {
				let r = Number(t.getVal(`save:const.sn.sound.${e}.volume`) ?? 1);
				this.#ot(e, r * Number(n));
			}), t.defSetTrigger("sys:sn.sound.movie_volume", () => this.#W()), t.defSetTrigger("save:sn.userFnTail", (e) => {
				let t = String(e);
				if (t.includes("@")) throw "この変数では文字「@」は禁止です";
				this.sys.cfg.userFnTail = t;
			}), await this.#w(t), ve(this.sys.cfg);
		}
		this.go = () => {
			this.#pt && this.#mt > 0 || this.#Z();
		}, this.$trgNext();
	}
	#s = new AbortController();
	#c() {
		let { signal: e } = this.#s;
		globalThis.addEventListener("languagechange", () => {
			this.#d("sn:chgNavLang");
		}, { signal: e }), globalThis.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
			this.#d("sn:chgDarkMode");
		}, { signal: e });
	}
	#l = {};
	#u = /* @__PURE__ */ new WeakMap();
	#d(e) {
		return clearTimeout(this.#l[e]), this.#L ? !1 : this.#J || this.#te || this.#R || this.#oe && !this.#oe.bypassOnCall ? (this.#l[e] = setTimeout(() => this.#d(e), 100), !1) : this.fireEvent(e);
	}
	#f(e) {
		let t = this.sys.cfg.oCfg.save_ns, { tmp: n, game: r, sys: i, mp: a } = e.dumpVars(), { mark: o, kidoku: s } = this.#S.data;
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
	#p = {};
	#m(e, t) {
		setTimeout(() => {
			if (!this.#L) for (let n of this.#U?.querySelectorAll("[data-page] [data-lay-txt]") ?? []) {
				let r = `layer=${n.dataset.layTxt ?? ""} page=${n.closest("[data-page]")?.dataset.page ?? ""}`, i = n.innerHTML;
				if (this.#p[r] === i || (this.#p[r] = i, n.textContent === "")) continue;
				let a = `dumpHtm ${r}(fn=${e} line=${String(t)})`;
				this.sys.outputFile(this.sys.path_downloads + a + ".htm", `<!doctype html><html><head><meta charset=utf-8><title>${a}</title>\n<h1>${a}</h1>\n${i.replaceAll(/(<\/?ruby>)/g, "\n$1\n").replaceAll(/<(br|\/span)>/g, "<$1>\n")}`);
			}
		}, 100);
	}
	#h(e) {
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
			"const.sn.isFirstBoot": () => this.#C,
			"const.sn.needClick2Play": () => this.#H.needClick2Play(),
			"const.sn.sound.codecs": () => this.#H.codecs(),
			"const.sn.bookmark.json": () => this.#S.bookmarkJson(),
			"const.sn.isDarkMode": () => globalThis.matchMedia("(prefers-color-scheme: dark)").matches,
			"const.sn.platform": () => globalThis.navigator.userAgent,
			"const.sn.isPaging": () => this.#g.isPaging,
			"const.sn.aPageLog": () => this.#g.json()
		};
		for (let [t, r] of Object.entries(n)) e.defBuiltin(t, r);
		e.defBuiltin("const.sn.lay", () => {
			let { fore: e, back: t } = this.$fncs.getPages(), n = (e) => {
				if (!e) return;
				let t = e.left ?? 0, n = e.top ?? 0, r = ee(e) ? (() => {
					let t = m(e.src);
					return {
						w: t?.w ?? 0,
						h: t?.h ?? 0
					};
				})() : w(e) ? {
					w: Uc(e.style, "width") ?? u.stageW,
					h: Uc(e.style, "height") ?? u.stageH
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
	#g = new te(() => this.sys.cfg.oCfg.log.max_len);
	#_;
	#v = [];
	#y = !1;
	#b() {
		this.$fncs.setReadBack(this.#g.isPaging || this.#y), this.$fncs.setStyPaging(String(this.#r?.getVal("save:const.sn.styPaging") ?? "") || "color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;");
	}
	page(e) {
		this.#J || this.#te || (this.#$ = !0, this.#x(e).catch(this.#i));
	}
	async #x(e) {
		this.#ee = !0;
		let t = this.#r;
		if (!t) this.#ae();
		else {
			try {
				let n = this.#g.move(e);
				if (!n) {
					this.#b(), this.#ae();
					return;
				}
				this.#y = !0, this.#b();
				let r = this.sys.crypto ? await this.#St(n.mark.sPages, "page", !0) : n.mark.sPages;
				if (this.#L) return;
				t.restoreMarkPart({
					...n.mark,
					hLayCls: Kc(r)
				}), this.$fncs.setAutowc(t.nowAutowc()), t.clearOnResume = n.clearOnResume, this.#wt(r), this.#B.setPageState(this.$fncs.getForeIdx(), !1), this.#B.playback(n.mark.hPlgLay, []), this.#Q = !1, this.#_ = void 0, t.switchScript(await this.#P(n.fn), "", n.idx);
			} catch (e) {
				this.#y = !1, this.#ae(), this.myTrace(`[page] ${String(e)}`, "ET");
				return;
			}
			this.#ae(), this.#Z();
		}
	}
	#S;
	#C = !0;
	async #w(e) {
		this.#S = new he(this.sys, this.sys.cfg.oCfg.save_ns);
		try {
			this.#C = await this.#S.load();
		} catch (e) {
			this.myTrace(`セーブデータを読めません。初期状態で起動し、今回は保存しません ${String(e)}`, "E"), this.#C = !0;
		}
		for (let e of [this.sys.storeNotice, this.#S.notice]) e && this.myTrace(e, "W");
		this.sys.storeNotice = "", this.#C ? e.setKidoku(this.#S.data.kidoku) : (e.setSys(this.#S.data.sys), e.setKidoku(this.#S.data.kidoku), this.#T(e)), e.setValNochk("sys:const.sn.cfg.ns", this.sys.cfg.oCfg.save_ns), this.#O(e), this.#E = !0, this.#k();
	}
	#T(e) {
		this.#H.setGlobalVol(Number(e.getVal("sys:sn.sound.global_volume") ?? 1)), this.#W();
	}
	#E = !1;
	#D;
	setWinInf(e, t, n, r) {
		this.#D = [
			e,
			t,
			n,
			r
		];
		let i = this.#r;
		i && this.#E && (this.#O(i), this.#k());
	}
	#O(e) {
		if (!this.#D) return;
		let [t, n, r, i] = this.#D;
		e.setValNochk("sys:const.sn.nativeWindow.x", t), e.setValNochk("sys:const.sn.nativeWindow.y", n), e.setValNochk("sys:const.sn.nativeWindow.w", r), e.setValNochk("sys:const.sn.nativeWindow.h", i);
	}
	#k() {
		this.#A() && this.#S.flush();
	}
	#A() {
		let e = this.#r;
		return e ? (this.#S.data.sys = e.cloneSys(), this.#S.data.kidoku = e.getKidoku(), this.sys.cfg.oCfg.debug.variable && this.#f(e), !0) : !1;
	}
	async #j() {
		await Promise.resolve(), this.#A(), this.#S.flush(!0), await this.#S.flushed(), this.sys.close();
	}
	#M(e = {}, t = this.#r.nowMarkPart()) {
		return {
			...t,
			sPages: this.$fncs.getPagesJson(),
			hPlgLay: this.#B.record(this.#ve ? {
				aLayNm: this.#ye,
				oldForeIdx: this.$fncs.getForeIdx()
			} : void 0),
			json: e
		};
	}
	#N;
	async #P(e) {
		return this.#n[e] ??= new n(e, await this.#Bt(e), this.#I());
	}
	#F;
	#I() {
		if (this.#F) return this.#F;
		let e = this.#F = new i(this.sys.cfg);
		return e.setEscape(this.sys.cfg.oCfg.init.escape), r(this.sys.cfg.oCfg.init.escape), e;
	}
	go() {}
	#L = !1;
	resumePlg() {
		this.#L || (this.#$ = !1, this.#Z());
	}
	navigateTo(e) {
		try {
			this.sys.openURL(e);
		} catch (e) {
			this.myTrace(`[navigate_to] ${String(e)}`, "E");
		}
	}
	jumpToLabelAndGo(e, t, n = "", r) {
		this.#ee || this.#te || this.#J || (this.#r?.setValNochk("tmp:sn.eventArg", r ?? ""), this.#r?.setValNochk("tmp:sn.eventLabel", e), this.#X(e, t, n).catch(this.#i));
	}
	#R = !1;
	hoverCall(e, t = "") {
		let n = this.#r;
		n && e && (this.#R || this.#pt || this.#$ || this.#te || this.#q || this.#oe && !this.#oe.bypassOnCall || (this.#R = !0, n.setValNochk("tmp:sn.eventArg", ""), n.setValNochk("tmp:sn.eventLabel", e), this.#X(e, !0, t).catch(this.#i).finally(() => {
			this.#R = !1;
		})));
	}
	#z;
	attachFrameBox(e) {
		this.#z.attachBox(e);
	}
	#B = new E();
	attachPlgBox(e, t, n) {
		this.#B.attachBox(e, t, n);
	}
	getVal(e, t) {
		return this.#r?.getVal(e) ?? t;
	}
	#V(e) {
		let t = this.$fncs.getForeIdx();
		return e === "fore" ? t : 1 - t;
	}
	#H = new Te((e, t) => this.myTrace(e, t), (e, t) => this.sys.fetch(e, t), (e) => this.sys.decAB(e));
	unlockAudio() {
		this.#H.unlock();
	}
	needClick2Play() {
		return this.#H.needClick2Play();
	}
	playButtonSe(e, t) {
		if (!e) return;
		let n = this.#Pt("button", e);
		if (!n) return;
		let r = Number(this.#r?.getVal(`sys:const.sn.sound.${t}.volume`) ?? 1);
		this.#H.play(t, n, {
			loop: !1,
			volume: r,
			speed: 1,
			pan: 0,
			start_ms: 0,
			end_ms: Se,
			ret_ms: 0
		}).catch(this.#i);
	}
	#U;
	attachStageBox(e) {
		this.#U = e;
	}
	getMovieVolume() {
		let e = Number(this.#r?.getVal("sys:sn.sound.movie_volume") ?? 1) * Number(this.#r?.getVal("sys:sn.sound.global_volume") ?? 1);
		return e < 0 ? 0 : e > 1 ? 1 : e;
	}
	#W() {
		let e = this.#U;
		if (!e) return;
		let t = this.getMovieVolume();
		for (let n of e.querySelectorAll("video")) n.volume = t;
	}
	#G = /* @__PURE__ */ new Set();
	fireFullScrKey(e) {
		return this.#G.has(e) ? (this.$fncs.toggleFullScr(), !0) : !1;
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
	hasEvent(e) {
		return !this.#K(e) && !!this.#r?.getEvent(e);
	}
	#K(e) {
		return this.#g.isPaging && this.#v.length > 0 && !this.#v.includes(e);
	}
	isUrlEvent(e) {
		return this.hasEvent(e) && !!this.#r?.getEvent(e)?.url;
	}
	fireEvent(e) {
		let t = this.#r;
		if (this.#te) return !0;
		if (!t || this.#ee || this.#K(e)) return !1;
		let n = this.#J ? t.getEvent(e) : void 0;
		if (n) return n.url && this.navigateTo(n.url), !0;
		let r = t.beginEvent(e);
		return r ? r.url ? (this.navigateTo(r.url), !0) : (this.jumpToLabelAndGo(r.label, r.call, r.fn, r.arg), !0) : !1;
	}
	#q = !1;
	get #J() {
		return this.#pt || this.#$ || this.#q || this.#oe !== void 0 && this.#oe === this.#Y;
	}
	#Y;
	async #X(e, t, n) {
		let r = this.#r;
		if (!r) return;
		let i = this.#oe, a = !(i && !i.bypassOnCall && !i.canskip);
		try {
			if (n && (n !== r.fn || !e)) {
				this.#q = !0;
				let i;
				try {
					i = await this.#P(n);
				} finally {
					this.#q = !1;
				}
				t ? r.callToScript(i, e, a, a) : r.switchScript(i, e);
			} else t ? r.callToLabel(e, a, a) : r.jumpToLabel(e);
		} catch (e) {
			this.myTrace(`[button]/[event] ジャンプ先エラー fn:${n || r.fn} ${String(e)}`, "ET");
			return;
		}
		this.#Q = !1, this.#oe?.bypassOnCall ? this.#oe = void 0 : this.#oe && !this.#oe.canskip && (this.#Y = this.#oe), this.#Z(!0);
	}
	#Z(e = !1) {
		if (this.#te) {
			this.#ne = this.#ne === !0 || e;
			return;
		}
		if (this.#q || this.#Q) return;
		let t = this.#oe;
		t && !(e && t.bypassOnCall) ? t.canskip && t.skip() : this.#$ || this.#_t().catch(this.#i);
	}
	#Q = !1;
	#$ = !1;
	#ee = !1;
	#te = !1;
	#ne;
	async #re() {
		for (this.#te = !0; (this.#pt || this.#$) && !this.#L;) await new Promise((e) => setTimeout(e, 20));
	}
	#ie() {
		this.#te = !1;
		let e = this.#ne;
		this.#ne = void 0, e !== void 0 && this.#Z(e);
	}
	#ae() {
		this.#$ = !1, this.#ee = !1;
	}
	#oe;
	#se(e) {
		e ? (e.canskip || (this.#mt = 0), this.#oe = e, this.#Yt(!0)) : this.#le();
	}
	#ce = 0;
	#le() {
		let e = this.#Ct, t = this.#gt = this.#ht;
		++this.#ce, setTimeout(() => {
			--this.#ce, e === this.#Ct && t === this.#ht && this.#Z();
		}, 0);
	}
	#ue(e, t, n) {
		let r = this.#oe;
		r?.kind === e && r.key === t && (this.#oe = void 0, n ? this.#le() : this.#Z());
	}
	#de;
	#fe;
	isKeyRepeat = !1;
	#pe = !1;
	get #me() {
		return this.#pe || this.isKeyRepeat;
	}
	#he(e, t) {
		clearTimeout(this.#de), this.#fe = void 0, this.#pe = e === "skip", this.$fncs.setSkipping(this.#pe), this.$fncs.isTyping() ? this.#fe = {
			mode: e,
			msec: t
		} : this.#ge(e, t);
	}
	#ge(e, t) {
		this.#de = setTimeout(() => {
			this.#de = void 0, e === "skip" && this.$fncs.requestSkip(), this.#Z();
		}, t);
	}
	onTypingDone() {
		if (!this.#fe) return;
		let { mode: e, msec: t } = this.#fe;
		this.#fe = void 0, this.#ge(e, t);
	}
	get isAutoPending() {
		return this.#fe !== void 0 || this.#de !== void 0;
	}
	cancelAuto() {
		clearTimeout(this.#de), this.#de = void 0, this.#fe = void 0, this.#pe = !1, this.$fncs?.setSkipping(!1), this.#r?.cancelAutoSkip();
	}
	#_e;
	#ve = !1;
	#ye = null;
	#be(e, t) {
		clearTimeout(this.#_e), this.#ve = e > 0, this.#ye = t, this.#_e = this.#ve ? setTimeout(() => this.#xe(), e) : void 0, this.#ve && this.#B.setPageState(this.$fncs.getForeIdx(), !0);
	}
	#xe(e = !1) {
		clearTimeout(this.#_e), this.#_e = void 0;
		let t = this.#ve;
		this.#ve = !1;
		let n = this.$fncs.getForeIdx();
		this.$fncs.finishTrans(), t && (e || this.#r?.finishTransTxt(), this.#B.finishTrans(this.#ye, n, [])), this.#ue("trans", void 0, !1);
	}
	#Se(e) {
		this.#se(this.#ve ? {
			kind: "trans",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => {
				this.#xe(), this.$fncs.requestSkip();
			}
		} : void 0);
	}
	#Ce;
	#we = !1;
	#Te(e) {
		clearTimeout(this.#Ce), this.#we = !0, this.#Ce = setTimeout(() => this.#Ee(), e.msec), this.$fncs.startQuake({
			hmax: e.hmax,
			vmax: e.vmax
		});
	}
	#Ee() {
		clearTimeout(this.#Ce), this.#Ce = void 0, this.#we = !1, this.$fncs.finishQuake(), this.#ue("quake", void 0, !1);
	}
	#De(e) {
		this.#se(this.#we ? {
			kind: "quake",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => this.#Ee()
		} : void 0);
	}
	#Oe;
	#ke(e, t) {
		clearTimeout(this.#Oe), this.#Oe = setTimeout(() => this.#Ae(), Math.max(0, e)), this.#se({
			kind: "wait",
			key: void 0,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#Ae()
		});
	}
	#Ae() {
		clearTimeout(this.#Oe), this.#Oe = void 0, this.#ue("wait", void 0, !1);
	}
	#je = Object.create(null);
	#Me(e) {
		let t = this.$fncs.getLaySty(e.nm, e.page), { from: n, aTo: r, aPrp: i } = _.#Pe(e, (e) => {
			let n = t[e] ?? o[e];
			if (n === void 0) throw `[tsy] ${e} は [lay ${e}=…] で寸法を明示したレイヤにしか使えません`;
			return n;
		}), a = [e.hTo, ...e.aPath ?? []], s = (e) => i.includes(e) && a.some((t) => t[e] && !t[e].rel), c = s("left"), l = s("top"), u = c ? l ? "xy" : "x" : l ? "y" : void 0;
		this.#Fe(e, n, r, () => {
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
	#Ne(e) {
		let t = this.#z.getSty(e.id), { from: n, aTo: r, aPrp: i } = _.#Pe(e, (e) => t[e] ?? 0);
		this.#Fe(e, n, r, () => {
			let t = {};
			for (let e of i) Object.assign(t, { [e]: n[e] });
			this.#kt(this.#z.frame(e.id, t));
		});
	}
	static #Pe(e, t) {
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
	#Fe(e, t, n, r, i) {
		let a = e.t === "tsy" ? {
			nm: e.nm,
			page: e.page
		} : {};
		if (e.chain === e.tw_nm) throw `chain=${e.chain} に自分自身は指定できません`;
		let o = this.#je[e.tw_nm];
		o?.tw.kill(), delete this.#je[e.tw_nm];
		let s = o?.aNext ? { aNext: o.aNext } : {}, l = {};
		for (let e of n) Object.assign(l, e);
		let u = () => {
			Object.assign(t, l), r(), i?.();
		};
		if (e.msec <= 0 && e.delay <= 0) {
			u(), this.#Ie(e.tw_nm);
			for (let e of o?.aNext ?? []) e.tw.start();
			return;
		}
		let d = c(e.ease), f = n.map((n) => {
			let i = new Vc(t).to(n, e.msec).delay(e.delay).easing(d).repeat(e.repeat).yoyo(e.yoyo).onUpdate(r);
			return i.onStart(() => {
				let t = this.#je[e.tw_nm]?.aNext;
				this.#je[e.tw_nm] = {
					end: u,
					tw: i,
					...a,
					...t ? { aNext: t } : {}
				};
			}), i;
		});
		for (let e = 0; e < f.length; ++e) {
			let t = f[e], n = f[e + 1];
			n && t.chain(n);
		}
		let p = f[0];
		if (f[f.length - 1].onComplete(() => {
			u(), this.#Ie(e.tw_nm);
		}), this.#je[e.tw_nm] = {
			end: u,
			tw: p,
			...a,
			...s
		}, !e.chain) {
			p.start();
			return;
		}
		let m = this.#je[e.chain];
		if (!m) throw `${e.chain}は存在しない・または終了したトゥイーンです`;
		(m.aNext ??= []).push({
			tw_nm: e.tw_nm,
			tw: p
		});
	}
	#Ie(e) {
		let { aNext: t } = this.#je[e] ?? {};
		delete this.#je[e];
		for (let e of t ?? []) e.tw.start();
		this.#ue("tsy", e, !0);
	}
	#Le(e) {
		let t = this.#je[e];
		t && (t.tw.kill(), t.end()), this.#Ie(e);
	}
	#Re(e, t) {
		for (let [n, r] of Object.entries(this.#je)) r.nm === void 0 || e && !e.includes(r.nm) || t !== "both" && r.page !== t || this.#Be(n);
	}
	#ze() {
		for (let [e, t] of Object.entries(this.#je)) t.nm === void 0 && this.#Be(e);
	}
	#Be(e) {
		let t = this.#je[e];
		if (t) {
			t.tw.kill(), delete this.#je[e];
			for (let e of t.aNext ?? []) this.#je[e.tw_nm]?.tw === e.tw && this.#Be(e.tw_nm);
		}
	}
	#Ve(e, t) {
		this.#se(this.#je[e] ? {
			kind: "tsy",
			key: e,
			canskip: t,
			bypassOnCall: !0,
			skip: () => this.#Le(e)
		} : void 0);
	}
	#He = [];
	#Ue = 0;
	#We(e) {
		if (e.fx.time <= 0) return;
		let t = ++this.#Ue, n = setTimeout(() => this.#Ke(t), e.fx.time);
		this.#He.push({
			id: t,
			timer: n,
			endAt: Date.now() + e.fx.time,
			paused: null,
			aLayNm: e.aLayNm,
			page: e.page,
			name: e.fx.name
		});
	}
	#Ge(e, t) {
		let n = Date.now();
		for (let r of this.#He) if (e(r)) {
			if (t) {
				if (r.paused) continue;
				clearTimeout(r.timer), r.paused = { remainMs: Math.max(0, r.endAt - n) };
			} else {
				if (!r.paused) continue;
				let { remainMs: e } = r.paused;
				r.paused = null, r.endAt = n + e, r.timer = setTimeout(() => this.#Ke(r.id), e);
			}
		}
	}
	#Ke(e) {
		let t = this.#He.findIndex((t) => t.id === e);
		if (t >= 0) {
			let e = this.#He[t];
			clearTimeout(e.timer), this.#He.splice(t, 1), this.#qe(e);
		}
		let n = this.#oe, r = n?.kind === "fx" ? n.key : void 0;
		r && (r.delete(e), r.size > 0 || this.#ue("fx", r, !0));
	}
	#qe(e) {
		this.$fncs.chgFx({
			aLayNm: e.aLayNm ? [...e.aLayNm] : null,
			page: e.page,
			mode: "done",
			names: e.name ? [e.name] : null
		});
	}
	#Je(e) {
		for (let t = this.#He.length; --t >= 0;) {
			let n = this.#He[t];
			e(n) && (clearTimeout(n.timer), this.#He.splice(t, 1));
		}
	}
	#Ye(e, t, n) {
		let r = this.#He.filter((n) => _.#Xe(n, e, t));
		this.#se(r.length === 0 ? void 0 : {
			kind: "fx",
			key: new Set(r.map((e) => e.id)),
			canskip: n,
			bypassOnCall: !0,
			skip: () => this.#Ze()
		});
	}
	static #Xe(e, t, n) {
		return !(n && (!e.name || !n.includes(e.name)) || t && e.aLayNm && !e.aLayNm.some((e) => t.includes(e)));
	}
	#Ze() {
		let e = this.#oe, t = e?.kind === "fx" ? e.key : void 0;
		if (t) {
			for (let e of t) {
				let t = this.#He.findIndex((t) => t.id === e);
				if (t >= 0) {
					let e = this.#He[t];
					clearTimeout(e.timer), this.#He.splice(t, 1), this.#qe(e);
				}
			}
			this.#ue("fx", t, !1);
		}
	}
	async #Qe(e) {
		let t = e.buf === "BGM" ? "playbgm" : "playse", n = this.#Pt(t, e.fn);
		if (!n) return;
		e.buf === "VOICE" && (this.#$e = !0);
		let r = this.#H.play(e.buf, n, e, (e) => {
			this.#r?.setValNochk(`tmp:const.sn.sound.${e}.playing`, !1), e === "VOICE" && !this.#$e && this.#et();
		});
		this.#$e = !1, this.#r?.setValNochk(`tmp:const.sn.sound.${e.buf}.playing`, !0), await r;
	}
	#$e = !1;
	#et() {
		let e = this.#r;
		if (!e?.isDuckingBgm) return;
		e.resetVolMulTalking();
		let t = "const.sn.sound.BGM.", n = Number(e.getVal(`save:${t}volume`) ?? 1), r = Number(e.getVal(`sys:${t}volume`) ?? 1);
		this.#H.setVol("BGM", n * r);
	}
	#tt(e) {
		let t;
		try {
			t = JSON.parse(String(e.getVal("save:const.sn.loopPlaying") ?? "{}"));
		} catch {
			t = {};
		}
		for (let e of this.#H.bufs()) e in t || this.#H.stop(e);
		for (let [n, r] of Object.entries(t)) {
			if (!r) continue;
			let t = `const.sn.sound.${n}.`, i = Number(e.getVal(`save:${t}volume`) ?? 1), a = Number(e.getVal(`sys:${t}volume`) ?? 1);
			this.#Qe({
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
	async #nt(e) {
		try {
			await this.#Qe(e);
		} catch (t) {
			this.#$ = !1, this.myTrace(`[playse] エラー fn:${e.fn} ${String(t)}`, "E");
			return;
		}
		this.#$ = !1, this.#Z();
	}
	#rt(e, t, n) {
		this.#H.waitEnd(e, () => this.#ue("snd", e, !1)) ? this.#se({
			kind: "snd",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				this.#oe = void 0, this.#H.cancelWaitEnd(e), n && this.#H.stop(e), this.#Z();
			}
		}) : this.#se(void 0);
	}
	#it = Object.create(null);
	#at(e) {
		this.#it[e.buf]?.tw.kill(), delete this.#it[e.buf];
		let t = this.#H.gainNode(e.buf), n = () => {
			this.#H.gainNode(e.buf) === t && (this.#H.setVol(e.buf, e.volume), e.stop && this.#H.stop(e.buf));
		};
		if (!t || e.msec <= 0 && e.delay <= 0) {
			n(), this.#st(e.buf);
			return;
		}
		let r = new Vc(t.gain).to({ value: e.volume }, e.msec).delay(e.delay).onComplete(() => {
			n(), this.#st(e.buf);
		}).start();
		this.#it[e.buf] = {
			tw: r,
			end: n,
			act: e,
			t0: performance.now()
		};
	}
	#ot(e, t) {
		let n = this.#it[e];
		if (!n) {
			this.#H.setVol(e, t);
			return;
		}
		let { act: r } = n;
		if (r.stop) return;
		let i = performance.now() - n.t0;
		this.#at({
			...r,
			volume: t,
			delay: Math.max(0, r.delay - i),
			msec: Math.max(0, r.msec - Math.max(0, i - r.delay))
		});
	}
	#st(e) {
		delete this.#it[e], this.#ue("fade", e, !0);
	}
	#ct(e, t) {
		this.#se(this.#it[e] ? {
			kind: "fade",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#lt(e)
		} : void 0);
	}
	#lt(e) {
		let t = this.#it[e];
		t && (t.tw.kill(), t.end()), this.#st(e);
	}
	#ut(e) {
		return this.#U?.querySelector(`video[data-fn="${CSS.escape(e)}"]`) ?? void 0;
	}
	#dt(e, t, n) {
		let r = this.#ut(e);
		if (r && (r.loop || r.ended)) {
			r.ended && n && this.#ft(r), this.#Z();
			return;
		}
		r?.paused && r.play().catch(() => {});
		let i = {
			kind: "video",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				if (this.#oe = void 0, n) {
					let t = this.#ut(e);
					t && this.#ft(t);
				}
				this.#Z();
			}
		};
		this.#se(i);
		let a = !!r, o = 30, s = () => {
			if (this.#oe !== i) return;
			let t = this.#ut(e);
			!t && !a && o > 0 ? (--o, requestAnimationFrame(s)) : !t || t.loop || t.ended || t.error ? (t?.ended && n && this.#ft(t), this.#ue("video", e, !1)) : (a = !0, t.paused && t.play().catch(() => {}), requestAnimationFrame(s));
		};
		requestAnimationFrame(s);
	}
	#ft(e) {
		if (e.pause(), Number.isFinite(e.duration)) {
			e.currentTime = e.duration;
			return;
		}
		let { src: t } = e;
		e.addEventListener("loadedmetadata", () => {
			e.src === t && Number.isFinite(e.duration) && (e.currentTime = e.duration);
		}, { once: !0 });
	}
	#pt = !1;
	#mt = 0;
	#ht = 0;
	#gt = 0;
	get isBusy() {
		return this.#pt || this.#te;
	}
	async #_t() {
		let e = this.#r;
		if (!(!e || this.#L)) {
			if (this.#pt) ++this.#mt;
			else {
				++this.#ht, this.#pt = !0, this.#Yt(!1), this.#_ ??= {
					...e.nowScrIdx(),
					mark: this.#M(),
					clearOnResume: e.clearOnResume
				};
				try {
					for (;;) {
						this.$fncs.setWait(null), this.#Mt = void 0;
						let t;
						try {
							t = e.step();
						} catch (t) {
							this.myTrace(`シナリオ解析エラー fn:${e.fn} ${String(t)}`, "ET");
							return;
						}
						for (let e of t) this.#zt(e);
						let n = t.at(-1);
						if (n?.t === "waitTrans") {
							this.#Se(n.canskip);
							return;
						}
						if (n?.t === "wait") {
							this.#ke(n.msec, n.canskip);
							return;
						}
						if (n?.t === "waitTsy") {
							this.#Ve(n.tw_nm, n.canskip);
							return;
						}
						if (n?.t === "waitFx") {
							this.#Ye(n.aLayNm, n.names, n.canskip);
							return;
						}
						if (n?.t === "waitQuake") {
							this.#De(n.canskip);
							return;
						}
						if (n?.t === "waitSnd") {
							this.#rt(n.buf, n.canskip, n.stop);
							return;
						}
						if (n?.t === "waitFade") {
							this.#ct(n.buf, n.canskip);
							return;
						}
						if (n?.t === "waitVideo") {
							this.#dt(n.fn, n.canskip, n.stop);
							return;
						}
						if (n?.t === "playSnd" && n.join) {
							this.#$ = !0, this.#nt(n).catch(this.#i);
							return;
						}
						if (n?.t === "addFrame" || n?.t === "letFrame") {
							this.#$ = !0, this.#bt(n).catch(this.#i);
							return;
						}
						if (n?.t === "loadPlugin" || n?.t === "snapshot") {
							this.#$ = !0, this.#Tt(n).catch(this.#i);
							return;
						}
						if (n?.t === "load" || n?.t === "reloadScript") {
							this.#$ = !0, this.#xt(n).catch(this.#i);
							return;
						}
						if (n?.t === "pageTo") {
							this.#$ = !0, this.#x(n.to).catch(this.#i);
							return;
						}
						if (n?.t === "pageToPlace") {
							this.#$ = !0, this.#x({ placeKey: n.placeKey }).catch(this.#i);
							return;
						}
						if (n?.t === "plgTag") {
							this.#vt(n);
							return;
						}
						if (t.some((e) => e.t === "layPlg")) {
							this.#yt(t);
							return;
						}
						if (n?.t !== "loadScript") {
							this.sys.isApp && this.sys.cfg.oCfg.debug.dumpHtm && this.#m(e.fn, e.lineNum), e.atEnd ? this.myTrace(`スクリプト終端です fn:${e.fn}`, "I") : this.#Rt();
							return;
						}
						try {
							e.switchScript(await this.#P(n.fn), n.label, n.idx);
						} catch (e) {
							this.myTrace(`[jump系] スクリプト切替エラー fn:${n.fn} ${String(e)}`, "ET");
							return;
						}
					}
				} finally {
					this.#pt = !1, this.#mt > 0 && this.#gt !== this.#ht && (--this.#mt, this.#Z());
				}
			}
		}
	}
	#vt(e) {
		let t = a(e.name);
		if (!t) {
			this.#Z();
			return;
		}
		this.#$ = !0;
		let n;
		try {
			n = t(e.hArg);
		} catch (t) {
			this.#$ = !1, this.myTrace(`[${e.name}] エラー ${String(t)}`, "ET");
			return;
		}
		n || (this.#$ = !1, this.#Z());
	}
	#yt(e) {
		this.#$ = !0;
		let t = !1;
		try {
			for (let n of e) n.t === "layPlg" && (t = this.#B.lay(n.nm, this.#V(n.page), n.hArg) || t);
		} catch (e) {
			this.#$ = !1, this.myTrace(`[lay] エラー ${String(e)}`, "ET");
			return;
		}
		t || (this.#$ = !1, this.#Z());
	}
	async #bt(e) {
		try {
			e.t === "addFrame" ? this.#kt(await this.#z.add(e.id, e.src, e.sty)) : this.#kt({ [`const.sn.frm.${e.id}.${e.var_name}`]: this.#z.get(e.id, e.var_name, e.fnc) });
		} catch (t) {
			this.#$ = !1, this.myTrace(`[${e.t === "addFrame" ? "add_frame" : "let_frame"}] エラー id:${e.id} ${String(t)}`, "ET");
			return;
		}
		this.#$ = !1, this.#Z();
	}
	async #xt(e) {
		this.#ee = !0;
		let t = this.#r;
		if (!t) this.#ae();
		else {
			try {
				let n = e.t === "reloadScript" ? this.#N : this.#S.getMark(e.place);
				if (!n) throw e.t === "reloadScript" ? "[record_place]がまだ実行されていません" : `place=${String(e.place)} は存在しません`;
				if (ue(n)) {
					this.myTrace(`[load] place=${String(e.t === "load" ? e.place : 0)} ${de}`, "W"), this.#ae(), this.#Z();
					return;
				}
				let r = this.sys.crypto ? await this.#St(n.sPages, "load") : n.sPages;
				if (this.#L) return;
				if (t.restoreMarkPart({
					...n,
					hLayCls: Kc(r)
				}), this.$fncs.setAutowc(t.nowAutowc()), this.#tt(t), this.#wt(r), this.#B.setPageState(this.$fncs.getForeIdx(), !1), this.#B.playback(n.hPlgLay, []), this.#g.clear(), this.#_ = void 0, this.#Q = !1, e.t === "load" && e.doRec !== !1 && (this.#N = {
					...n,
					sPages: r
				}), e.t === "load" && e.index !== void 0) {
					let n = await this.#P(e.fn || t.fn);
					t.switchScript(n, "", e.index), this.#ae(), this.#Z();
					return;
				}
				let i = String(t.getVal("save:const.sn.scriptFn") ?? ""), a = Number(t.getVal("save:const.sn.scriptIdx") ?? 0);
				if (!i) throw "再開位置（save:const.sn.scriptFn）が空です";
				delete this.#n[i];
				let o = await this.#P(i);
				if (e.t === "load" && e.label) {
					t.switchScript(o, "", a);
					let n = e.fn && e.fn !== i ? await this.#P(e.fn) : o;
					t.callToScript(n, e.label, !1);
				} else t.switchScript(o, "", a);
			} catch (t) {
				this.#ae(), this.myTrace(`[${e.t === "reloadScript" ? "reload_script" : "load"}] ${String(t)}`, "ET");
				return;
			}
			this.#ae(), this.#Z();
		}
	}
	async #St(e, t, n = !1) {
		let r = JSON.parse(e), i = [], a = (e, n, r) => i.push(this.#Lt(t, n, this.#It(this.#Nt(e, n))).then(r));
		for (let e of r.aPage.flat()) if (ee(e)) {
			e.fn && !(n && e.src) && a("lay", e.fn, (t) => {
				e.src = t;
			});
			for (let t of e.aFace) n && t.src || a("add_face", t.fn, (e) => {
				t.src = e;
			});
			for (let t of e.aFx ?? []) t.tex && !(n && t.texSrc) && a("add_fx", t.tex, (e) => {
				t.texSrc = e;
			});
		} else if (w(e)) {
			e.b_pic && !(n && e.b_src) && a("lay", e.b_pic, (t) => {
				e.b_src = t;
			});
			for (let { sty: t } of e.aBtn) t?.pic && !(n && t.src) && a("button pic", t.pic, (e) => {
				t.src = e;
			}), t?.b_pic && !(n && t.b_src) && a("button b_pic", t.b_pic, (e) => {
				t.b_src = e;
			});
		}
		let o = setTimeout(() => {
			this.#L || this.myTrace(`[${t}] 画像の取得に時間がかかっています`, "W");
		}, 1e4);
		try {
			await Promise.all(i);
		} finally {
			clearTimeout(o);
		}
		return JSON.stringify(r);
	}
	#Ct = 0;
	#wt(e) {
		++this.#Ct, this.#oe?.kind === "snd" && this.#H.cancelWaitEnd(String(this.#oe.key)), this.#oe = void 0, clearTimeout(this.#Oe), clearTimeout(this.#_e), this.#_e = void 0, this.#ve = !1, clearTimeout(this.#Ce), this.#Ce = void 0, this.#we = !1, this.#Re(null, "both"), this.#ze(), this.#Je(() => !0), this.$fncs.replace(e);
	}
	async #Tt(e) {
		try {
			e.t === "loadPlugin" ? await this.#Et(e.fn) : await this.#Dt(e);
		} catch (t) {
			this.myTrace(`[${e.t === "loadPlugin" ? "loadplugin" : "snapshot"}] ${String(t)}`, "E");
		}
		this.#$ = !1, this.#Z();
	}
	async #Et(e) {
		let t = await this.sys.fetch(e);
		if (!t.ok) throw `cssが取得できません fn:${e}`;
		let n = document.createElement("style");
		n.textContent = await t.text(), document.head.appendChild(n);
	}
	async #Dt(e) {
		let t = this.#U;
		if (!t) throw "ステージがまだ表示されていません";
		let n = e.fn.startsWith(d), r = n ? e.fn : C(e.fn || "snapshot"), i = x(r), { stageW: a, stageH: o } = u, s = e.width || a, c = e.height || o, l = "";
		if (e.aLayNm === null && e.page === "fore" && e.b_color === void 0) {
			this.#z.hideAll();
			try {
				l = await this.sys.capturePage(this.#Ot(t), s, c, i);
			} finally {
				this.#z.restoreAll();
			}
		}
		let f = l || await y({
			el: t,
			sw: a,
			sh: o,
			width: s,
			height: c,
			bgColor: e.b_color === void 0 ? u.bgColor : S(e.b_color),
			page: e.page,
			aLayNm: e.aLayNm,
			mime: i,
			smoothing: e.smoothing
		});
		n ? this.#S.putFile(r, f) : b(r, f);
	}
	#Ot(e) {
		let t = e.getBoundingClientRect();
		return {
			x: Math.round(t.x),
			y: Math.round(t.y),
			width: Math.round(t.width),
			height: Math.round(t.height)
		};
	}
	#kt(e) {
		for (let [t, n] of Object.entries(e)) this.#r?.setValNochk(t, n);
	}
	#At = Object.create(null);
	#jt(e) {
		let t = e === "l" ? "breakline" : "breakpage";
		return this.#At[e] ??= this.sys.cfg.matchPath(`^${t}$`, f.SP_GSM).length > 0 ? this.sys.cfg.searchPath(t, f.SP_GSM) : "";
	}
	#Mt;
	#Nt(e, t) {
		if (!t) return "";
		if (t.startsWith("userdata:/")) return this.#S.getFile(t) || (this.myTrace(`[${e}] 保存された画像がありません fn:${t}`, "E"), "");
		try {
			return this.sys.cfg.searchPath(t, f.SP_GSM);
		} catch (n) {
			return this.myTrace(`[${e}] 画像が見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#Pt(e, t) {
		if (!t) return "";
		try {
			return this.sys.cfg.searchPath(t, f.SOUND);
		} catch (n) {
			return this.myTrace(`[${e}] 音声ファイルが見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#Ft = /* @__PURE__ */ new Map();
	#It(e) {
		if (e.startsWith("data:") || e.startsWith("blob:")) return Promise.resolve(e);
		let t = this.#Ft.get(e);
		return t || (t = h(e, this.sys.crypto, this.sys.fetch, (e) => this.sys.decAB(e)), this.#Ft.set(e, t), t.catch(() => this.#Ft.delete(e))), t;
	}
	#Lt(e, t, n) {
		return n.catch((n) => (this.myTrace(`[${e}] 画像を復号できません fn:${t} ${String(n)}`, "E"), ""));
	}
	resolveRuleSrc(e) {
		return this.#It(e);
	}
	#Rt() {
		let e = this.#r;
		if (e) for (let t of new Set(e.peekUpcomingPicFn())) {
			let e;
			try {
				e = this.sys.cfg.searchPath(t, f.SP_GSM);
			} catch {
				continue;
			}
			this.sys.crypto ? this.#It(e).catch(() => {}) : new Image().src = e;
		}
	}
	#zt(e) {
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
					}), this.#B.add(e.nm, e.cls);
				}
				break;
			case "layPlg": break;
			case "chgPic": {
				let t = this.#Nt("lay", e.fn), { isSheet: n, isMovie: r } = Gc(t), i = e.aFace?.map((e) => {
					let t = this.#Nt("add_face", e.fn);
					return {
						...e,
						src: t,
						...Gc(t)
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
				let a = (e, t) => this.#Lt("lay", e, this.#It(t)), o = this.#Ct;
				Promise.all([a(e.fn, t), ...i?.map((e) => a(e.fn, e.src)) ?? []]).then(([t, ...n]) => {
					o === this.#Ct && this.$fncs.fillPic({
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
				let t = this.#Nt("lay b_pic", e.fn);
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
				let n = this.#Ct;
				this.#Lt("lay b_pic", e.fn, this.#It(t)).then((t) => {
					n === this.#Ct && this.$fncs.fillBPic({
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
				this.#xe(!0);
				break;
			case "trans": {
				this.#xe(!0);
				let t = this.$fncs.getForeIdx();
				this.$fncs.startTrans({
					aLayNm: e.aLayNm,
					time: e.time,
					...e.rule ? { ruleSrc: this.#Nt("trans", e.rule) } : {},
					...e.vague === void 0 ? {} : { vague: e.vague },
					...e.glsl === void 0 ? {} : { glslSrc: e.glsl }
				}), e.time <= 0 && this.#B.finishTrans(e.aLayNm, t, []), this.#be(e.time, e.aLayNm);
				break;
			}
			case "waitTrans":
			case "plgTag": break;
			case "chgStr":
				{
					let n = t(e.str);
					for (let e of n) e.pic && (e.src = this.#Nt("graph", e.pic));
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
				let t = e.sty?.pic ? this.#Nt("button pic", e.sty.pic) : void 0, n = e.sty?.b_pic ? this.#Nt("button b_pic", e.sty.b_pic) : void 0, r = this.sys.crypto && (t ?? n) !== void 0, i = e.sty && {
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
					let r = this.#Ct;
					Promise.all([t === void 0 ? void 0 : this.#Lt("button pic", e.sty?.pic ?? "", this.#It(t)), n === void 0 ? void 0 : this.#Lt("button b_pic", e.sty?.b_pic ?? "", this.#It(n))]).then(([t, n]) => {
						r === this.#Ct && this.$fncs.fillBtnPic({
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
				this.#Re(e.aLayNm, e.page), this.#Je((t) => (e.page === "both" || t.page === "both" || t.page === e.page) && _.#Xe(t, e.aLayNm, null)), this.$fncs.clearLay({
					aLayNm: e.aLayNm,
					page: e.page
				}), this.#B.clearLay(e.aLayNm, e.page, this.$fncs.getForeIdx());
				break;
			case "clearTxtLay":
				this.#Re([e.nm], e.page), this.$fncs.clearTxtLay({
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
					}), this.#We(e);
					break;
				}
				let t = this.#Nt("add_fx", e.fx.tex);
				if (!this.sys.crypto) {
					this.$fncs.chgFx({
						aLayNm: e.aLayNm,
						page: e.page,
						mode: "add",
						fx: {
							...e.fx,
							texSrc: t
						}
					}), this.#We(e);
					break;
				}
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "add",
					fx: e.fx
				}), this.#We(e);
				let { tex: n } = e.fx;
				this.#Lt("add_fx", n, this.#It(t)).then((e) => this.$fncs.fillFxTex(n, e));
				break;
			}
			case "clearFx":
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: e.page,
					mode: "clear",
					names: e.names
				}), this.#Je((t) => (e.page === "both" || t.page === "both" || t.page === e.page) && _.#Xe(t, e.aLayNm, e.names));
				break;
			case "enableFx":
				this.$fncs.chgFx({
					aLayNm: e.aLayNm,
					page: "both",
					mode: "enable",
					names: e.names,
					...e.index === null ? {} : { index: e.index },
					enabled: e.enabled
				}), this.#Ge((t) => _.#Xe(t, e.aLayNm, e.names), !e.enabled);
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
				this.#Me(e);
				break;
			case "tsyFrame":
				this.#Ne(e);
				break;
			case "quake":
				this.#Te(e);
				break;
			case "stopQuake":
				this.#Ee();
				break;
			case "waitQuake":
			case "waitTsy":
			case "waitFx": break;
			case "stopTsy":
				this.#Le(e.tw_nm);
				break;
			case "pauseTsy": {
				let t = this.#je[e.tw_nm]?.tw;
				e.paused ? t?.pause() : t?.resume();
				break;
			}
			case "playSnd":
				e.join || this.#Qe(e).catch(this.#i);
				break;
			case "stopSnd":
				this.#H.stop(e.buf);
				break;
			case "stopAllSnd":
				this.#H.stopAll();
				break;
			case "xchgBufSnd":
				this.#lt(e.buf), this.#lt(e.buf2), this.#H.xchgBuf(e.buf, e.buf2);
				break;
			case "duckBgm":
				this.#H.setVol("BGM", e.volume);
				break;
			case "volumeSnd":
				this.#ot(e.buf, e.volume);
				break;
			case "fadeSnd":
				this.#at(e);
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
				e.join || this.#Et(e.fn).catch(this.#i);
				break;
			case "snapshot": break;
			case "recordPlace":
				this.#N = this.#M({}, e.part);
				break;
			case "save":
				this.#A(), this.#S.setMark(e.place, {
					...this.#N ?? this.#M({}, e.part),
					json: e.json
				}, !this.#me);
				break;
			case "load":
			case "reloadScript": break;
			case "copyBookmark":
				{
					let t = this.#S.getMark(e.from);
					if (t && ue(t)) {
						this.myTrace(`[copybookmark] from:${String(e.from)} ${de}`, "W");
						break;
					}
					try {
						this.#S.copyMark(e.from, e.to, !this.#me);
					} catch (e) {
						this.myTrace(`[copybookmark] ${String(e)}`, "ET");
					}
				}
				break;
			case "eraseBookmark":
				this.#S.eraseMark(e.place);
				break;
			case "exportData":
				this.#k(), this.#S.export().then(() => {
					setTimeout(() => this.#d("sn:exported"), 10);
				}).catch((e) => this.myTrace(`[export] ${String(e)}`, "E"));
				break;
			case "importData":
				this.#S.import(() => this.#re()).then((e) => {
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
					this.#O(t), this.#k(), this.#T(t), this.#te = !1;
					let r = t.getEvent("sn:imported");
					this.#d("sn:imported") && !r?.url && (this.#ne = void 0);
				}).catch((e) => this.myTrace(`[import] ${String(e)}`, "E")).finally(() => this.#ie());
				break;
			case "fullScrKey":
				this.#G.add(e.key);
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
				this.#kt(this.#z.frame(e.id, e.sty, e.order, e.disabled));
				break;
			case "setFrame":
				this.#z.set(e.id, e.var_name, e.text);
				break;
			case "resvDomEvent": {
				let t = (n, r) => {
					let i = this.#u.get(n) ?? {};
					this.#u.set(n, i);
					let { type: a, checked: o } = r, s = [
						"range",
						"checkbox",
						"radio",
						"text",
						"textarea"
					].includes(a);
					if (s && clearTimeout(i[e.key]), s && (this.#J || this.#te || this.#ce > 0 || this.#oe && !this.hasEvent(e.key))) {
						let a = this.#Ct;
						i[e.key] = setTimeout(() => {
							a === this.#Ct && !r.disabled && t(n, r);
						}, 100);
					} else if (a !== "radio" || o) {
						if (!this.#J && !this.#te && this.hasEvent(e.key)) for (let [e, t] of Object.entries(n.dataset)) this.#r?.setValNochk(`sn.event.domdata.${e}`, t ?? "");
						this.fireEvent(e.key);
					}
				}, n = this.#z.resvDom(e.rawKey, e.key, e.del, e.needErr, (n, r, i) => {
					this.cancelAuto();
					let a = r.closest?.("label")?.control;
					a && n.contains(a) && !r.closest("a[href], button, input, select, textarea") && !a.matches(":disabled") || i && this.isUrlEvent(e.key) || t(n, r);
				});
				!e.del && n[0] && g.add(n[0]);
				break;
			}
			case "setFocus":
				switch (e.mode) {
					case "add":
						for (let t of this.#z.resolveDom(e.rawKey, e.needErr ?? !0)) g.add(t);
						break;
					case "del":
						for (let t of this.#z.resolveDom(e.rawKey, e.needErr ?? !0)) g.remove(t);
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
				this.#j();
				break;
			case "window":
				this.sys.window(e);
				break;
			case "updateCheck":
				this.sys.updateCheck(e.url);
				break;
			case "clearPageLog":
				this.#g.clear(), this.#_ = void 0, this.#b();
				break;
			case "pageStyle":
				this.#b();
				break;
			case "pageKeys":
				this.#v = e.aKey;
				break;
			case "pageTo":
			case "pageToPlace": break;
			case "trace":
				this.#Vt({ text: e.text });
				break;
			case "log":
				this.#Ut({ text: e.text }, e.fn, e.lineNum);
				break;
			case "dumpScript":
				this.#Jt(e.setFnc, e.breakFnc, e.needErr);
				break;
			case "loadScript": break;
			case "stop": {
				let t = this.#_;
				if (this.#_ = void 0, t && (this.#g.push(t.fn, t.idx, t.mark, t.clearOnResume), this.#r?.setPageLogKey(`${String(t.idx)}:${t.fn}`)), this.#y = !1, this.#b(), e.kind === "waitclick") this.$fncs.setWait({
					nm: e.nm,
					kind: e.kind,
					...e.mark,
					...e.noMark ? { noMark: !0 } : {}
				});
				else if (e.kind === "l" || e.kind === "p") {
					let t = e.kind, n = this.#jt(t);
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
					}), this.#Mt = e.nm, this.#Lt(t, n, this.#It(n)).then((n) => {
						this.#Mt === e.nm && this.$fncs.setWait({
							nm: e.nm,
							kind: t,
							src: n,
							...e.mark,
							...e.noMark ? { noMark: !0 } : {}
						});
					}));
				}
				this.#Q = e.kind === "s", this.#Q && (this.#mt = 0), e.resume ? this.#he(e.resume.mode, e.resume.msec) : (this.#pe = !1, this.$fncs.setSkipping(!1)), this.#k(), this.$fncs.setBackAlpha(Number(this.#r?.getVal("sys:TextLayer.Back.Alpha") ?? 1)), this.$fncs.setNextChHint(this.#r?.peekNextDisplayChar()), this.$fncs.setBtnFont(String(this.#r?.getVal("tmp:sn.button.fontFamily") ?? "") || "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif"), this.#r && this.$fncs.setChWait(this.#r.chWait), this.#Yt(!0);
				break;
			}
		}
	}
	async #Bt(e) {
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
	#Vt(e) {
		return this.myTrace(e.text || `(text is ${String(e.text)})`, "I"), !1;
	}
	#Ht = !0;
	#Ut(e, t, n) {
		let r = "";
		this.#Ht && (this.#Ht = !1, r = `== ${u.plat_desc} ==\n`);
		let i = e.text || `(text is ${String(e.text)})`;
		return this.sys.appendFile(this.sys.path_downloads + "log.txt", `${r}--- ${l("-", "_", "")} [fn:${t} line:${String(n)}] prj:${this.sys.arg.cur}\n${i}\n`), !1;
	}
	#Wt;
	#Gt;
	#Kt = "";
	#qt = Object.create(null);
	#Jt(e, t, n) {
		let r = globalThis, i = r[e];
		if (typeof i != "function") n && this.myTrace(`[dump_script] globalThis に関数 ${e} が見つかりません`, "ET");
		else {
			if (this.#Wt = i, t) {
				let e = r[t];
				typeof e == "function" ? this.#Gt = e : n && this.myTrace(`[dump_script] globalThis に関数 ${t} が見つかりません`, "ET");
			}
			this.#Yt(!0);
		}
	}
	#Yt(e) {
		let t = this.#r;
		if (!this.#Wt || !t) return;
		let n = t.lineNum;
		if (!Number.isFinite(n)) return;
		let r = t.fn;
		r !== this.#Kt && (this.#Kt = r, this.#Wt(this.#qt[r] ??= this.#n[r]?.aToken.join("") ?? "")), this.#Gt?.(n, t.colNum, e);
	}
	myTrace = (e, t = "E") => {
		let n;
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
		let r = `{${t}} ` + e, i = document.createElement("span");
		switch (i.style.cssText = n, i.textContent = r, this.#e.append(i, document.createElement("br")), this.#e.hidden = !1, t) {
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
export { qc as ScriptMng };

//# sourceMappingURL=ScriptMng.js.map