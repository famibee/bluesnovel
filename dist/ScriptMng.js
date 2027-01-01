import { ScriptEngine as ht, a as _t, c as tn, i as nn, l as i, n as a, o, r as s, s as c } from "./ScriptEngine.js";
import "./store.js";
import { a as l, t as u } from "./CmnLib.js";
import { PROTOCOL_USERDATA as d } from "./Config.js";
import { n as f } from "./ConfigBase.js";
import { t as p } from "./fxRegistry.js";
import { r as m, s as h } from "./Sprite.js";
import { n as g, t as _ } from "./keyName.js";
import { n as v } from "./LayCls.js";
import { a as y, i as b, n as x, r as S, t as C } from "./Snapshot.js";
import { h as w, m as T, r as E } from "./PageLog.js";
var D = /^(button|checkbox|color|file|image|radio|range|reset|submit)$/, ee = /^Arrow(Up|Down|Left|Right)$/, te = {
	checkbox: (e) => e === " ",
	radio: (e) => e === " " || ee.test(e),
	range: (e) => ee.test(e) || /^(Home|End|Page(Up|Down))$/.test(e),
	color: (e) => e === " " || e === "Enter",
	file: (e) => e === " " || e === "Enter"
};
function ne(e) {
	return e ? e.isContentEditable || e.tagName === "TEXTAREA" || e.closest?.("select") ? !0 : e.tagName === "INPUT" && !D.test(e.type ?? "") : !1;
}
function re(e, t) {
	return t === "Escape" ? void 0 : e?.closest?.("select") ? "unlessRsv" : ne(e) ? e.readOnly ? void 0 : "always" : e?.tagName === "INPUT" && te[e.type ?? ""]?.(t) ? "unlessRsv" : void 0;
}
var ie = class e {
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
			let n = e === "keydown" && t.isTrusted ? re(t.target, t.key) : void 0;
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
			ne(t) || ne(t?.closest?.("label")?.control ?? null) ? this.hook.onNative() : (e.preventDefault(), document.dispatchEvent(new MouseEvent("contextmenu", {
				bubbles: !0,
				altKey: e.altKey,
				ctrlKey: e.ctrlKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			})));
		});
		let a = (e) => ne(e) || !!e?.closest?.("a, button, input, select, textarea, label, summary"), o = (e) => e.button === 1 && !a(e.target);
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
			ne(e.target) ? this.hook.onNative() : document.dispatchEvent(new CustomEvent("sn_frame_wheel", { detail: {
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
		return t.replaceAll(e.#v, (e, t, n) => e.replace(t + n + t, () => t + (
		// src/ts/FrameMng.ts
		function(e, t) {
			if (/^([a-z][\w+.-]*:|[/#])/i.test(e)) return e;
			let n = t, r = e.replace(/^\.\//, "");
			for (; r.startsWith("../") && n && !/(^|\/)\.\.?\/$/.test(n);) n = n.replace(/[^/]*\/$/, ""), r = r.slice(3);
			return n + r;
		})(n, r) + t));
	}
}, 
// src/ts/PlgLayMng.ts
ae = class {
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
function O() {
	return {
		sys: {},
		mark: {},
		kidoku: {},
		storage: {}
	};
}
var oe = ".swpd";
async function se(e, t) {
	return t === void 0 ? void 0 : typeof t == "string" ? JSON.parse(await e("json", t)) : t;
}
var ce = (e) => typeof e.sPages != "string", le = "本家SKYNovelで保存したしおりは読み込めません", k = (e) => d + String(e);
function A(e) {
	if (!e.startsWith("userdata:/")) return e;
	let t = [];
	for (let n of e.slice(d.length).split(/[\\/]/)) n !== "" && n !== "." && (n === ".." && t.length > 0 && t.at(-1) !== ".." ? t.pop() : t.push(n));
	return d + t.join("/");
}
var j = (e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [A(e), t])), ue = class {
	sys;
	ns;
	#e = O();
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
			throw this.#n = !0, this.#e = O(), e;
		}
		let t = !1;
		if (!e) this.#e = O();
		else try {
			this.#e = this.sys.crypto ? await this.#i(e) : e;
		} catch (e) {
			this.#e = O();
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
		else this.#e.storage = j(this.#e.storage ?? {});
		return t;
	}
	async #i(e) {
		let t = (e) => se(this.sys.dec, e);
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
		return this.#e.storage[A(e)];
	}
	putFile(e, t) {
		let n = A(e);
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
		let t = k(e);
		for (let e of this.#f(t)) delete this.#e.storage[e];
		let { userFiles: n } = this.sys;
		n && this.#d(() => n.remove(t)), this.flush(!0);
	}
	copyMark(e, t, n = !0) {
		let r = this.getMark(e);
		if (!r) throw `from:${String(e)} のセーブデータは存在しません`;
		if (ce(r)) throw `from:${String(e)} ${le}`;
		let i = k(e), a = k(t);
		for (let e of this.#f(i)) this.#e.storage[a + e.slice(i.length)] = this.#e.storage[e];
		let { userFiles: o } = this.sys;
		o && this.#d(() => o.copy(i, a)), this.setMark(t, { ...r }, n);
	}
	#f(e) {
		return Object.keys(this.#e.storage).filter((t) => t.startsWith(e + "/"));
	}
	bookmarkJson() {
		return JSON.stringify(Object.entries(this.#e.mark).filter(([, e]) => !ce(e)).map(([e, t]) => ({
			...t.json,
			place: Number(e)
		})));
	}
	async export() {
		let { crypto: e, enc: t, playData: n } = this.sys, r = `${e ? "" : "no_crypto_"}${this.ns}${function() {
			let e = /* @__PURE__ */ new Date(), t = (e) => String(e).padStart(2, "0");
			return `${String(e.getFullYear())}-${t(e.getMonth() + 1)}-${t(e.getDate())}_${t(e.getHours())}-${t(e.getMinutes())}-${t(e.getSeconds())}`;
		}()}`;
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
		s.href = o, s.download = r + oe, s.click(), URL.revokeObjectURL(o);
	}
	async import(e) {
		let { playData: t } = this.sys;
		if (t) {
			let n = await t.import();
			if (!n) return new Promise(() => {});
			if (!n.files) return this.importData(await this.#p(n.tx), e);
			let r = JSON.parse(n.tx), i = await this.#i({
				...O(),
				...r,
				storage: {}
			});
			return i.storage = Object.fromEntries(Object.entries(n.files).map(([e, t]) => [d + e, t])), i.sys["const.sn.cfg.ns"] === "" && (i.sys["const.sn.cfg.ns"] = this.ns), this.importData(i, e);
		}
		let n = await new Promise((e, t) => {
			let n = document.createElement("input");
			n.type = "file", n.accept = `${oe}, text/plain`, n.onchange = () => {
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
			...O(),
			...e,
			storage: r ? j(r) : this.#e.storage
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
function de(e, t = document) {
	let n = (
	// src/ts/Font.ts
	function(e) {
		return e.matchPath(".+", f.FONT).flatMap((e) => Object.values(e)).filter((e) => typeof e == "string").map((t) => `@font-face {
	font-family: ${JSON.stringify(t)};
	src: url(${JSON.stringify(e.searchPath(t, f.FONT))});
}`).join("\n");
	})(e);
	if (!n) return;
	let r = t.createElement("style");
	r.dataset.sn = "font", r.textContent = n, t.head.appendChild(r);
}
// src/sn/Mp3Gapless.ts
var fe = {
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
}, 
// src/ts/SndBuf.ts
pe = 999e3, me = class {
	ctx;
	src;
	opt;
	buf;
	constructor(e, t, n, r, i) {
		this.ctx = e, this.src = r, this.opt = i, this.buf = n;
		let a = this.#e = e.createGain(), o = this.gn = e.createGain();
		if (o.gain.value = i.volume, o.connect(a), i.pan !== 0 && typeof e.createStereoPanner == "function") {
			let n = e.createStereoPanner();
			n.pan.value = i.pan < -1 ? -1 : i.pan > 1 ? 1 : i.pan, a.connect(n), n.connect(t);
		} else a.connect(t);
	}
	gn;
	#e;
	set duck(e) {
		this.#e.gain.value = e;
	}
	get loop() {
		return this.opt.loop;
	}
	#t;
	#n = !1;
	get destroyed() {
		return this.#n;
	}
	#r;
	#i;
	set onEnd(e) {
		this.#i = e;
	}
	start(e, t) {
		if (this.#n) return;
		let { loop: n, speed: r, start_ms: i, ret_ms: a } = this.opt, { end_ms: o } = this.opt, s = e.duration * 1e3;
		o === 999e3 ? o = s : o < 0 && (o = s + o);
		let c = this.#t = this.ctx.createBufferSource();
		c.buffer = e, c.playbackRate.value = r, c.loop = n, n ? (c.loopStart = a / 1e3, c.loopEnd = Math.max(o, a + 1) / 1e3) : c.onended = () => {
			this.#t = void 0, this.stop();
		}, c.connect(this.gn);
		let l = i / 1e3;
		n ? c.start(0, l) : (c.start(0, l, Math.max(0, o - i) / 1e3), t && (this.#r = setTimeout(() => this.stop(), Math.max(0, o - i))));
	}
	stop() {
		if (this.#n) return;
		if (this.#n = !0, this.#r &&= (clearTimeout(this.#r), void 0), this.#t) {
			try {
				this.#t.stop();
			} catch {}
			this.#t.disconnect(), this.#t = void 0;
		}
		this.gn.disconnect(), this.#e.disconnect();
		let e = this.#i;
		this.#i = void 0, e?.();
	}
	get volume() {
		return this.gn.gain.value;
	}
	set volume(e) {
		this.gn.gain.value = e;
	}
}, 
// src/ts/SndMng.ts
he = {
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
}, ge = class {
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
		for (let [n, r] of Object.entries(he)) t[n] = e.canPlayType(r) !== "";
		return JSON.stringify(t);
	}
	#r = /* @__PURE__ */ new Map();
	#i(e) {
		let t = this.#r.get(e);
		if (!t) {
			let { ctx: n } = this.#n();
			(t = this.fetch(e).then((e) => {
				if (!e.ok) throw `fetch失敗 ${String(e.status)} ${e.statusText}`;
				return e.arrayBuffer();
			}).then((e) => this.decAB(e)).then(async (e) => {
				let t = function(e) {
					let t = new Uint8Array(e), n = (e) => t[e] ?? 0, r = (e, n) => String.fromCharCode(...t.subarray(e, e + n)), i = 0;
					r(0, 3) === "ID3" && (i = 10 + (n(6) << 21 | n(7) << 14 | n(8) << 7 | n(9)));
					let a = Math.min(i + 4096, t.length - 4);
					for (; i < a && (n(i) !== 255 || (n(i + 1) & 230) != 226);) ++i;
					if (i >= a) return null;
					let o = n(i + 1) >> 3 & 3, s = fe[o]?.[n(i + 2) >> 2 & 3];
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
				}(e), r = await n.decodeAudioData(e);
				return t ? function(e, t, n) {
					let r = t.sampleRate / n.rate;
					if (Math.abs(t.length - n.raw * r) > 2) return t;
					let i = Math.round(n.delay * r), a = Math.min(Math.round((n.raw - n.delay - n.pad) * r), t.length - i);
					if (a <= 0) return t;
					let o = e.createBuffer(t.numberOfChannels, a, t.sampleRate);
					for (let e = 0; e < t.numberOfChannels; ++e) o.copyToChannel(t.getChannelData(e).subarray(i, i + a), e);
					return o;
				}(n, r, t) : r;
			})).catch(() => this.#r.delete(e)), this.#r.set(e, t);
		}
		return t;
	}
	#a = Object.create(null);
	#o = Object.create(null);
	async play(e, t, n, r) {
		let i = this.#a[e];
		if (i && !i.destroyed && i.src === t) return;
		this.stop(e);
		let { ctx: a, gn: o } = this.#n(), s = new me(a, o, e, t, n), c;
		this.#a[e] = s, this.#c(e), s.onEnd = () => {
			let e = s.buf;
			this.#a[e] === s && delete this.#a[e];
			let t = this.#o[e];
			delete this.#o[e], r?.(e), t?.();
		};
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
		r ? (this.#a[e] = r, r.buf = e) : delete this.#a[e], n ? (this.#a[t] = n, n.buf = t) : delete this.#a[t], this.#c(e), this.#c(t);
	}
	#s = 1;
	setDuck(e) {
		this.#s = e, this.#c("BGM");
	}
	#c(e) {
		let t = this.#a[e];
		t && (t.duck = e === "BGM" ? this.#s : 1);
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
}, 
// node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
_e = class {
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
		return et(this.animations, "duration");
	}
	get iterationDuration() {
		return et(this.animations, "iterationDuration");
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
function et(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var tt = class extends _e {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
};
function nt(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var rt = (e, t, n) => n > t ? t : n < e ? e : n;
// node_modules/motion-utils/dist/es/format-error-message.mjs
function it(e, t) {
	return t ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}` : e;
}
// node_modules/motion-utils/dist/es/errors.mjs
var M = () => {}, N = () => {};
typeof process < "u" && process.env.NODE_ENV !== "production" && (M = (e, t, n) => {
	!e && typeof console < "u" && console.warn(it(t, n));
}, N = (e, t, n) => {
	if (!e) throw Error(it(t, n));
});
// node_modules/motion-utils/dist/es/global-config.mjs
var P = {}, 
// node_modules/motion-utils/dist/es/is-numerical-string.mjs
at = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), 
// node_modules/motion-utils/dist/es/is-object.mjs
ot = (e) => typeof e == "object" && !!e, 
// node_modules/motion-utils/dist/es/is-zero-value-string.mjs
st = (e) => /^0[^.\s]+$/u.test(e), 
// node_modules/motion-utils/dist/es/noop.mjs
ct = /*#__NO_SIDE_EFFECTS__*/ (e) => e, 
// node_modules/motion-utils/dist/es/progress.mjs
lt = /*#__NO_SIDE_EFFECTS__*/ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, 
// node_modules/motion-utils/dist/es/subscription-manager.mjs
ut = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return (
		// node_modules/motion-utils/dist/es/array.mjs
		function(e, t) {
			e.indexOf(t) === -1 && e.push(t);
		})(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		nt(this.subscriptions, e);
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
}, 
// node_modules/motion-utils/dist/es/time-conversion.mjs
F = /*#__NO_SIDE_EFFECTS__*/ (e) => e * 1e3, I = /*#__NO_SIDE_EFFECTS__*/ (e) => e / 1e3, 
// node_modules/motion-utils/dist/es/warn-once.mjs
dt = /* @__PURE__ */ new Set(), 
// node_modules/motion-utils/dist/es/wrap.mjs
ft = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, 
// node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs
pt = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
/*#__NO_SIDE_EFFECTS__*/
function mt(e, t, n, r) {
	return e === t && n === r ? ct : (i) => {
		let a = 0, o = 1, s = i;
		for (let t = 0;; t++) {
			s >= a && s <= o || (s = (a + o) / 2);
			let r = pt(s, e, n) - i;
			if (r * r < 1e-28 || t === 40) break;
			r > 0 ? o = s : a = s, s -= r * 1e-7 / (pt(s + 1e-7, e, n) - i - r);
		}
		return pt(s, t, r);
	};
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var e = /*#__NO_SIDE_EFFECTS__*/ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, 
// node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs
gt = /*#__NO_SIDE_EFFECTS__*/ (e) => (t) => 1 - e(1 - t), 
// node_modules/motion-utils/dist/es/easing/back.mjs
t = /*@__PURE__*/ mt(.33, 1.53, .69, .99), en = /*@__PURE__*/ gt(t), n = /*@__PURE__*/ e(en), 
// node_modules/motion-utils/dist/es/easing/anticipate.mjs
r = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * en(e) : .5 * (2 - 2 ** (-10 * (e - 1))), 
// node_modules/motion-utils/dist/es/easing/circ.mjs
rn = (e) => 1 - Math.sin(Math.acos(e)), an = /* @__PURE__ */ gt(rn), on = /* @__PURE__ */ e(rn), 
// node_modules/motion-utils/dist/es/easing/ease.mjs
sn = /*@__PURE__*/ mt(.42, 0, 1, 1), cn = /*@__PURE__*/ mt(0, 0, .58, 1), ln = /*@__PURE__*/ mt(.42, 0, .58, 1), 
// node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs
un = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function dn(e, t) {
	return /* @__PURE__ */ un(e) ? e[ft(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var fn = /*#__NO_SIDE_EFFECTS__*/ (e) => Array.isArray(e) && typeof e[0] == "number", 
// node_modules/motion-utils/dist/es/easing/utils/map.mjs
pn = {
	linear: ct,
	easeIn: sn,
	easeInOut: ln,
	easeOut: cn,
	circIn: rn,
	circInOut: on,
	circOut: an,
	backIn: en,
	backInOut: n,
	backOut: t,
	anticipate: r
}, mn = (e) => /* @__PURE__ */ fn(e) ? (typeof process < "u" && process.env.NODE_ENV !== "production" && N(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length"), /* @__PURE__ */ mt(e[0], e[1], e[2], e[3])) : typeof e == "string" ? (typeof process < "u" && process.env.NODE_ENV !== "production" && N(pn[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"), pn[e]) : e, 
// node_modules/motion-dom/dist/es/frameloop/frame-data.mjs
L = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}, 
// node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
hn;
function gn() {
	hn = void 0;
}
var R = {
	now: () => (hn === void 0 && R.set(L.isProcessing || P.useManualTiming ? L.timestamp : performance.now()), hn),
	set: (e) => {
		hn = e, queueMicrotask(gn);
	}
}, 
// node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
_n = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/effects/style/output.mjs
function er(e, t, n) {
	_n(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
var tr = (e, t, n) => e.animate(t, n);
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function nr(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a, o, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n !== null && (s++ || (a = n), o = n);
	}
	let c = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : s - 1;
	return !c || r === void 0 ? c ? o : a : r;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var rr = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, 
// node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs
ir = 2e4;
function ar(e, t = 50, n = ir, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? 1e400 : i;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function or(e, t = 100, n) {
	let { keyframes: r, velocity: i } = e, a = r && r[r.length - 1] - r[0], o = n({
		...e,
		velocity: i && a ? i * t / a : i,
		keyframes: [0, t]
	}), s = Math.min(ar(o), ir);
	return {
		type: "keyframes",
		ease: (e) => o.next(s * e).value / t,
		duration: /* @__PURE__ */ I(s)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var sr = 100, cr = 10, lr = 1, ur = 800, dr = .3, fr = .3, pr = .01, mr = 2, hr = .005, gr = .5, _r = .01, ei = 10, ti = .05, ni = (e) => e < 0 ? 1 / Math.max(1 + e, ti) : Math.max(1 - e, ti);
function ri(e, t) {
	if (!(e > 1)) return 1;
	let n = Math.sqrt(e * e - 1), r = e - n, i = e + n, a = 2 * n * Math.exp(-t) * (1 + t);
	return oi((e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a, (e) => Math.exp(-i * e) - Math.exp(-r * e), t) / t;
}
function ii(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var ai = 12;
function oi(e, t, n) {
	let r = n;
	for (let n = 1; n < ai; n++) r -= e(r) / t(r);
	return r;
}
var si = .001;
function ci({ duration: e = ur, bounce: t = dr }) {
	let n, r;
	process.env.NODE_ENV !== "production" && M(e <= /* @__PURE__ */ F(ei), "Spring duration must be 10 seconds or less", "spring-duration-limit");
	let i = ni(t);
	e = rt(_r, ei, /* @__PURE__ */ I(e)), i < 1 ? (n = (t) => {
		let n = t * i, r = n * e, a = ii(t, i), o = Math.exp(-r);
		return si - n / a * o;
	}, r = (t) => {
		let r = t * i * e, a = i * i * t * t * e, o = Math.exp(-r), s = ii(t * t, i);
		return (-n(t) + si > 0 ? -1 : 1) * -a * o / s;
	}) : (n = (t) => -.001 + Math.exp(-t * e) * (t * e + 1), r = (t) => Math.exp(-t * e) * (-t * (e * e)));
	let a = 5 / e, o = oi(n, r, a), s = o * ri(i, o * e), c = s * s;
	return {
		stiffness: c,
		damping: i * 2 * Math.sqrt(c),
		duration: /* @__PURE__ */ F(e)
	};
}
var li = (e, t) => (t ? e >= 0 : e > 0) && e < 1e400;
function ui(e, t) {
	if (li(e, t)) return e;
	process.env.NODE_ENV !== "production" && M(e === void 0 || e === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
}
function di(e = fr, t = dr) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: d } = function(e) {
		let t = ui(e.stiffness), n = ui(e.damping, !0), r = ui(e.mass), i = {
			...e,
			stiffness: t ?? sr,
			damping: n ?? cr,
			mass: r ?? lr,
			isResolvedFromDuration: !1,
			isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
		};
		if (i.isTimeDefined) {
			if (e.visualDuration) {
				let t = ni(e.bounce || 0), n = 2 * Math.PI / (e.visualDuration * 1.2) * ri(t, 2 * Math.PI / 1.2);
				i.stiffness = n * n, i.damping = 2 * t * Math.sqrt(i.stiffness);
			} else Object.assign(i, ci(i)), i.isResolvedFromDuration = !0;
			li(i.stiffness) && li(i.damping, !0) || (i.stiffness = sr, i.damping = cr);
		}
		return i;
	}(n), f = (e) => u ? 0 : -/* @__PURE__ */ I(e), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ I(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: f(n.velocity) || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? pr : mr), g.restDelta = n.restDelta || (e ? hr : gr);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = ii(m, p), t = {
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
		velocity: (e) => /* @__PURE__ */ F(y(e)),
		next: (e) => {
			let t = v(e);
			if (u) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ F(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(ar(S), ir), t = rr((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		}
	};
	return S;
}
var fi = /* @__PURE__ */ Object.assign(di, { applyToOptions: (e) => {
	let t = or(e, 100, di);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ F(t.duration), e.type = "keyframes", e;
} });
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function pi({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = n * t, m = d + p, h = o ? o(m) : m;
	h !== m && (p = h - d);
	let g = (e) => -p * Math.exp(-e / r), _ = (e) => {
		let t = g(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? h : e ? h + t : d;
	}, v, y, b = (e) => {
		((e) => e < s || e > c)(f.value) && (v = e, y = fi({
			keyframes: [f.value, ((e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c)(f.value)],
			velocity: -g(e) / r * 1e3,
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return b(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !y && v === void 0 && (t = !0, _(e), b(e)), v !== void 0 && e >= v ? y.next(e - v) : (!t && _(e), f);
		}
	};
}
// node_modules/motion-dom/dist/es/frameloop/order.mjs
var mi = [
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
function hi(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a, o = /* @__PURE__ */ new Set(), s;
	function c(t) {
		o.has(t) && (n.add(t), e());
		try {
			(a = t)(s);
		} catch (e) {
			queueMicrotask(() => {
				throw e;
			});
		}
	}
	let l = {
		schedule: (e, i, s) => {
			let c = s && r, l = c ? t : n;
			return i && o.add(e), c && e !== a && l.delete(e), l.add(e), e;
		},
		cancel: (e) => {
			e !== a && t.delete(e), n.delete(e), o.delete(e);
		},
		process: (e) => {
			if (s = e, r) {
				i = !0;
				return;
			}
			if (!n.size) return;
			r = !0;
			let o = t;
			t = n, n = o, t.forEach(c), t.clear(), a = void 0, r = !1, i && (i = !1, l.process(e));
		}
	};
	return l;
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var gi = /* @__PURE__ */ function(e, t, n = {
	delta: 0,
	timestamp: 0,
	isProcessing: !1
}) {
	let r = !1, i = !0, a = () => r = !0, o = {}, s = {};
	for (let e of mi) {
		let t = o[e] = hi(a);
		s[e] = (e, n, i) => (r || l(), t.schedule(e, n, i));
	}
	let c = () => {
		let a = P.useManualTiming, s = a ? n.timestamp : performance.now();
		r = !1, a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(s - n.timestamp, 40), 1)), n.timestamp = s, n.isProcessing = !0;
		for (let e in o) o[e].process(n);
		n.isProcessing = !1, r && t && (i = !1, e(c));
	}, l = () => {
		r = !0, i = !0, n.isProcessing || e(c);
	};
	return {
		schedule: s,
		cancel: (e) => {
			for (let t in o) o[t].cancel(e);
		},
		state: n,
		steps: o
	};
}(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ct, !0, L), z = gi.schedule, _i = gi.cancel, 
// node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
ea = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => z.update(t, e),
		stop: () => _i(t),
		now: () => L.isProcessing ? L.timestamp : R.now()
	};
}, ta = /*@__PURE__*/ ((e) => (t) => typeof t == "string" && t.startsWith(e))("var(--"), na = (e) => ta(e) ? ra.test(e.split("/*")[0].trim()) : !1, ra = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ia(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var aa = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, 
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
oa = (e) => typeof e == "number", sa = {
	test: oa,
	parse: parseFloat,
	transform: (e) => e
}, ca = {
	test: oa,
	parse: parseFloat,
	transform: (e) => rt(0, 1, e)
}, la = {
	test: oa,
	parse: parseFloat,
	transform: (e) => e,
	default: 1
}, 
// node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs
ua = (e) => Math.round(e * 1e5) / 1e5, 
// node_modules/motion-dom/dist/es/value/types/color/utils.mjs
da = (e, t) => {
	let n = e.match(/-?[\d.]+(?:e[-+]?\d+)?%?/gi);
	for (let e = 0; e < n.length; e++) {
		let r = +n[e];
		n[e] = isNaN(r) ? parseFloat(n[e]) * (e > 2 ? 1 : t) / 100 : r;
	}
	return n;
}, 
// node_modules/motion-dom/dist/es/value/types/color/rgba.mjs
fa = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => Math.round(rt(0, 255, e))
}, pa = ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + fa.transform(e) + ", " + fa.transform(t) + ", " + fa.transform(n) + ", " + ua(ca.transform(r)) + ")", ma = (e) => {
	let [t, n, r, i = 1] = da(e, 255);
	return {
		red: t,
		green: n,
		blue: r,
		alpha: i
	};
}, 
// node_modules/motion-dom/dist/es/value/types/color/hex.mjs
ha = (e, t, n) => {
	let r = e.substring(1 + t * n, 1 + (t + 1) * n);
	return n > 1 ? r : r + r;
}, 
// node_modules/motion-dom/dist/es/value/types/numbers/units.mjs
ga = /*#__NO_SIDE_EFFECTS__*/ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && !t.includes(" "),
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), B = /*@__PURE__*/ ga("deg"), _a = /*@__PURE__*/ ga("%"), V = /*@__PURE__*/ ga("px"), eo = /*@__PURE__*/ ga("vh"), to = /*@__PURE__*/ ga("vw"), no = {
	..._a,
	parse: (e) => _a.parse(e) / 100,
	transform: (e) => _a.transform(e * 100)
}, 
// node_modules/motion-dom/dist/es/value/types/color/hsla.mjs
ro = (e) => {
	let [t, n, r, i = 1] = da(e, 100);
	return {
		hue: t,
		saturation: n,
		lightness: r,
		alpha: i
	};
}, io = ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + _a.transform(ua(t)) + ", " + _a.transform(ua(n)) + ", " + ua(ca.transform(r)) + ")", 
// node_modules/motion-dom/dist/es/value/types/color/index.mjs
H = {
	test: (e) => typeof e == "string" ? aa.test(e) : e?.red !== void 0 || e?.hue !== void 0,
	parse: (e) => {
		var t, n;
		return typeof e == "string" ? e[0] === "#" ? (t = e.length > 5 ? 2 : 1, n = ha(e, 3, t), {
			red: parseInt(ha(e, 0, t), 16),
			green: parseInt(ha(e, 1, t), 16),
			blue: parseInt(ha(e, 2, t), 16),
			alpha: n ? parseInt(n, 16) / 255 : 1
		}) : "rR".includes(e[0]) ? ma(e) : ro(e) : e;
	},
	transform: (e) => typeof e == "string" ? e : "red" in e ? pa(e) : io(e),
	getAnimatableNone: (e) => {
		let t = H.parse(e);
		return t.alpha = 0, H.transform(t);
	}
}, 
// node_modules/motion-dom/dist/es/value/types/complex/index.mjs
ao = /\d|#[a-f]{3}/i, oo = "${}", so = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function co(e) {
	return ao.test(e.toString());
}
function lo(e) {
	let t = [];
	return {
		values: t,
		split: e.toString().replace(so, (e) => {
			let n = parseFloat(e);
			return t.push(isNaN(n) ? H.test(e) ? H.parse(e) : e : n), oo;
		}).split(oo)
	};
}
function uo({ split: e }) {
	return (t) => {
		let n = e[0];
		for (let r = 1; r < e.length; r++) {
			let i = t[r - 1];
			n += (typeof i == "number" ? ua(i) : H.transform(i)) + e[r];
		}
		return n;
	};
}
var fo = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : typeof e == "object" ? {
	...e,
	alpha: 0
} : e, U = {
	test: function(e) {
		return isNaN(e) && typeof e == "string" && co(e);
	},
	parse: function(e) {
		return lo(e).values;
	},
	createTransformer: function(e) {
		return uo(lo(e));
	},
	getAnimatableNone: function(e) {
		let t = lo(e);
		return uo(t)(t.values.map((e, n) => fo(e, t.split[n])));
	}
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function po(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function mo({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = po(s, r, e + 1 / 3), a = po(s, r, e), o = po(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function ho(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var go = (e, t, n) => e + (t - e) * n, _o = (e, t) => (n) => go(e, t, n), es = (e, t) => (n) => ua(go(e, t, n)), 
// node_modules/motion-dom/dist/es/utils/mix/color.mjs
ts = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
};
function ns(e) {
	if (H.test(e)) {
		let t = H.parse(e);
		return "hue" in t ? mo(t) : t;
	}
	process.env.NODE_ENV !== "production" && M(!1, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable");
}
var rs = (e, t) => {
	let n = ns(e), r = ns(t);
	if (!n || !r) return ho(e, t);
	let i = { ...n };
	return (e) => (i.red = ts(n.red, r.red, e), i.green = ts(n.green, r.green, e), i.blue = ts(n.blue, r.blue, e), i.alpha = go(n.alpha, r.alpha, e), pa(i));
}, 
// node_modules/motion-dom/dist/es/utils/mix/visibility.mjs
is = /* @__PURE__ */ new Set(["none", "hidden"]);
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function as(e) {
	return typeof e == "number" ? _o : typeof e == "string" ? na(e) ? ho : H.test(e) ? rs : cs : Array.isArray(e) ? os : typeof e == "object" ? H.test(e) ? rs : ss : ho;
}
function os(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => as(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function ss(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = as(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
var cs = (e, t) => {
	let { values: n } = lo(e), { values: r, split: i } = lo(t), a = {
		number: [],
		object: [],
		string: []
	};
	n.reverse().forEach((e) => a[typeof e].push(e));
	let o = r.map((e) => a[typeof e].pop());
	if (!a.object.length && !a.string.length && !o.includes(void 0)) {
		if (!n.length && !r.length && (is.has(e) || is.has(t))) return function(e, t) {
			return is.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
		}(e, t);
		let a = r.map((e, t) => (typeof e == "number" ? es : typeof e == "string" ? ho : rs)(o[t], e));
		return (e) => {
			let t = i[0];
			for (let n = 0; n < a.length; n++) t += a[n](e) + i[n + 1];
			return t;
		};
	}
	return process.env.NODE_ENV !== "production" && M(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), ho(e, t);
}, 
// node_modules/motion-dom/dist/es/utils/mix/index.mjs
ls = /^-?(?:\d+(?:\.\d*)?|\.\d+)([a-z%]*)$/iu, us = [], ds = 0;
function fs(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return go(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = function(e, t) {
			let n = ls.test(e) && ls.exec(t);
			if (n) {
				let r = parseFloat(e), i = parseFloat(t), a = n[1];
				return (e) => ua(go(r, i, e)) + a;
			}
		}(e, t);
		if (n) return n;
		let r = us.find((n) => n.from === e && n.to === t);
		return r || (r = {
			from: e,
			to: t,
			mixer: as(e)(e, t)
		}, us[ds++ % 4] = r), r.mixer;
	}
	return as(e)(e, t);
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
var ps = (e, t) => (n) => e(t(n));
function ms(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (process.env.NODE_ENV !== "production" && N(a === t.length, "Both input and output ranges must be the same length", "range-length"), a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	if (e[0] > e[a - 1]) {
		e = [...e].reverse(), t = [...t].reverse();
		let n = r;
		n && (r = Array.isArray(n) ? e.slice(1).map((e, t) => /* @__PURE__ */ gt(n[a - 2 - t] || ct)) : /* @__PURE__ */ gt(n));
	}
	let s = function(e, t, n) {
		let r = [], i = P.mix || fs, a = e.length - 1;
		for (let o = 0; o < a; o++) {
			let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]), s = Array.isArray(t) ? t[o] : t;
			r.push(s ? ps(a, s) : a);
		}
		return r;
	}(t, r, i), c = s.length;
	return (r) => {
		if (n && (r = rt(e[0], e[a - 1], r)), o && r < e[0]) return t[0];
		let i = 0;
		if (c > 1) for (; i < a - 2 && !(r < e[i + 1]); i++);
		return s[i](/* @__PURE__ */ lt(e[i], e[i + 1], r));
	};
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function hs(e) {
	let t = [0], n = e.length - 1;
	for (let e = 1; e <= n; e++) t.push(e / n);
	return t;
}
function W(e) {
	return gs(e, fs, ms);
}
function gs({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut", mixer: i }, a, o) {
	let s = typeof t[0] == "number" ? void 0 : i, c = /* @__PURE__ */ un(r) ? r.map(mn) : mn(r) || ln, l = {
		done: !1,
		value: t[0]
	}, u = o ? -1 : 0;
	if (o && !s) {
		for (let e = 1; e < t.length; e++) if (t[e] !== t[e - 1]) {
			if (u >= 0) {
				u = -2;
				break;
			}
			u = e - 1;
		}
	}
	let d = n && n.length === t.length ? n : hs(t);
	if (u >= 0 || !o) {
		let n = d[u] * e, r = d[u + 1] * e, i = t[u], o = t[u + 1], s = Array.isArray(c) ? c[u] : c, f = (P.mix || a)(i, o), p = t.length - 2;
		return {
			calculatedDuration: e,
			next: (t) => (l.value = u && t < n ? f(0) : u < p && (t >= r || !e) ? typeof o == "number" ? o : f(1) : f(s(t >= r || !e ? 1 : t <= n ? 0 : (t - n) / (r - n))), l.done = t >= e, l)
		};
	}
	let f = o((
	// node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
	function(e, t) {
		return e.map((e) => e * t);
	})(d, e), t, {
		ease: Array.isArray(c) ? c : (
		// node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
		function(e, t) {
			return e.map(() => t || ln).splice(0, e.length - 1);
		})(t, c),
		mixer: s
	});
	return {
		calculatedDuration: e,
		next: (t) => (l.value = f(t), l.done = t >= e, l)
	};
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var _s = {
	decay: pi,
	inertia: pi,
	spring: fi
};
function ec(e, t) {
	let { type: n } = e;
	typeof n == "string" && (e.type = n === "tween" || n === "keyframes" ? t : _s[n]);
}
// node_modules/motion-dom/dist/es/animation/track.mjs
function tc(e, t) {
	let { options: n } = e;
	ec(n, W);
	let { type: r, repeat: i = 0, repeatDelay: a = 0, repeatType: o, velocity: s = 0 } = n, { keyframes: c } = n, l = r || W;
	if (t && l === W && o !== "mirror") {
		nc(e, n.duration ?? 300, i, a), e.generator = void 0, e.mixKeyframes = void 0;
		return;
	}
	if (process.env.NODE_ENV !== "production" && l !== W && N(c.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${c}`, "spring-two-frames"), e.mixKeyframes = void 0, l !== W && typeof c[0] != "number") {
		let t = n.mixer?.(c[0], c[1]) || fs(c[0], c[1]);
		e.mixKeyframes = (e) => t(e / 100), c = [0, 100];
	}
	let u = l(c === n.keyframes ? n : {
		...n,
		keyframes: c
	});
	o === "mirror" && (e.mirroredGenerator = l({
		...n,
		keyframes: [...c].reverse(),
		velocity: -s
	})), u.calculatedDuration === null && (u.calculatedDuration = ar(u)), nc(e, u.calculatedDuration, i, a), e.generator = u;
}
function nc(e, t, n, r) {
	e.calculatedDuration = t, e.resolvedDuration = t + r, e.totalDuration = e.resolvedDuration * (n + 1) - r;
}
function rc(e, t, n) {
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
		!r && e >= 1 && (r = 1), r === 1 && n--, (n = Math.min(n, l + 1)) % 2 && (u === "reverse" ? (r = 1 - r, d && (r -= d / s)) : u === "mirror" && (p = o)), f = rt(0, 1, r) * s;
	}
	let m = p.next(f);
	return a && (m.value = a(m.value)), m;
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
var ic = 40, ac = (e, t) => t - e > ic && !P.useManualTiming ? t : e;
// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function oc(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: R.now(),
		frameTimestamp: L.timestamp,
		frameIsProcessing: L.isProcessing
	};
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var sc = class {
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
}, 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/registry.mjs
cc = /* @__PURE__ */ new WeakMap(), lc = {}, 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs
uc = /* @__PURE__ */ new Set(), dc = (e, t) => {
	t ? uc.add(e) : uc.delete(e), uc.size;
}, fc = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map(), pc = (e) => e.size >= 6, mc = () => pc(G) || pc(fc), hc = /* @__PURE__ */ new Set(), K = 1e3 / 60, gc = K, _c = 0, el = 0, q = 0, tl = 0, nl = 0, rl = 0, il = 0, al, ol = () => tl = performance.now(), sl = 4, cl = () => {
	let e = performance.now();
	if (!q || e - tl > 500) return il = 0;
	rl += Math.max(e - il - sl - 1, 0), il = e, setTimeout(cl, sl);
}, ll = {
	computer: 2e3,
	touch: 100,
	max: 500
}, ul, dl = () => typeof matchMedia < "u" && (ul ||= matchMedia("(pointer:coarse)")).matches, fl = (e) => Math.max(G.size, fc.size) > e, pl = () => fl(dl() ? ll.touch : ll.computer), ml = (e) => gc > K * e && _c > (fl(ll.max) && dl() ? fl(ll.max * 2) ? 1e400 : K : Math.max(K, el) / 4), hl = !1, gl = 0, _l = 0, eu = 30, tu = (e) => e.schedule(!0), nu = (e) => {
	hl = e, gl = 12, _l = 0, e ? (hc.forEach(tu), hc.clear()) : uc.forEach(au);
}, ru = () => {
	let { timestamp: e } = L;
	if (q && e - q < 500 && (gc += (Math.min(e - q, 100) - gc) * .1, _c += (Math.max(rl - nl, 0) - _c) * .1, el += (nl - el) * .1, K = Math.max(4, Math.min(K, gc))), q = e, rl = 0, nl = (tl = performance.now()) - e, !al && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
		let e = new MessageChannel();
		al = e.port2, e.port1.onmessage = () => {
			nl += performance.now() - tl, requestAnimationFrame(ol);
		};
	}
	il || (il = tl, setTimeout(cl, sl)), al?.postMessage(0), gl && --gl || (hl ? ml(1.1) ? _l = 0 : ++_l >= eu && (eu *= 2, nu(!1)) : ml(1.25) ? nu(!0) : uc.forEach(au));
}, iu = (e) => !!(lc.mark = cu) && mc() && !hl && pl() && !!hc.add(e), au = (e) => e.isScrolling || iu(e) && e.demote(!0), ou = (e) => hc.delete(e), su = () => {
	fc = G, G = /* @__PURE__ */ new Map(), fc.forEach((e, t) => e?.animation?.state === "running" && G.set(t, e)), mc() && pl() ? ru() : (nu(!0), hl = !1, gl = q = _c = el = 0, gc = K = 1e3 / 60, eu = 30), fc.size ? z.postRender(su) : q = 0;
}, cu = (e, t) => {
	G.has(e) ? t && G.set(e, t) : (G.size || z.postRender(su), G.set(e, t));
}, 
// node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs
lu = class extends sc {
	constructor(e, t, n, r, i) {
		super(), this.parent = e, this.options = t, this.value = n, this.plan = r, this.onDone = i, this.name = t.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => function(e) {
			e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), pd(e), function(e, t) {
				_d(e, t), t.group?.release(t), t.isReady || e.numPending--, t.isDone && (t.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && gd(e);
			}(e.parent, e));
		}(this);
	}
	update(e) {
		this.value.set(e), this.plan.transition.onUpdate?.(e);
	}
	init() {
		this.resolver = void 0, this.isStopped || (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), tc(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && uu(this));
	}
	at(e) {
		return (this.scrollTimeline && this.group?.scrollTime(this)) ?? od(this.parent, this, function(e, t) {
			return e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
		}(this.parent, e));
	}
	sampleAt(e, t) {
		return this.sampleTime(this.at(e), t);
	}
	sampleTime(e, t, n) {
		this.generator || tc(this);
		let { options: r, totalDuration: i } = this;
		return e -= r.delay || 0, !n && e >= i && r.type !== pi ? nr(r.keyframes, r, t ? void 0 : r.finalKeyframe) : rc(this, Math.max(e, 0), e < 0).value;
	}
	isAccelerated() {
		let { group: e } = this;
		return e && !e.isJS && this.canAccelerate && !this.isDone && e.tracks.has(this);
	}
	demote() {
		let { parent: e } = this;
		this.native && (cd(e, this), this.generator || tc(this), e.state === "running" && e.driver?.start());
	}
	schedule() {
		let { parent: e, pooled: t } = this;
		if (!(this.native || this.isDone || this.isStopped || e.isStopped || e.isCancelled || e.unfollow || !t)) try {
			let n = td(this, ...t);
			n.playbackRate = e.playbackSpeed, nd(e, n);
		} catch {}
	}
	sync() {
		id(this, (e) => this.sampleAt(e, !0));
	}
	get grouped() {
		return this.parent;
	}
	liveValue() {
		return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(R.now()) : void 0;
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
		this.isDone || (this.update(this.options.type === pi ? this.sampleAt(R.now()) : fu(this)), du(this));
	}
};
function uu(e) {
	rd(e.parent, R.now());
	let t = e.group = e.composition.join(e);
	t.isJS || t.schedule(!1);
}
function du(e) {
	let { parent: t, group: n } = e;
	e.isDone || t.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && ou(e), e.plan.transition.onComplete?.(), n && !n.isFinishing && n.release(e), (e.native || n) && ld(t);
}
function fu(e) {
	let { options: t } = e;
	return nr(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
var pu = {}, mu = class extends sc {
	constructor(e) {
		super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: e }, this.stop = () => this.stopAnimation();
	}
	updateTime(e) {
		this.currentTime = this.holdTime ?? Math.round(e - this.startTime) * this.playbackSpeed;
	}
	add(e, t, n, r) {
		let i = new lu(this, e, t, n, r);
		return this.tracks.push(i), this.numPending++, i;
	}
	onTrackReady(e, t = e) {
		(function(e, t, n) {
			let r = globalThis.__MOTION_INSPECT__;
			if (r) try {
				r({
					...oc("animation-start", e),
					options: t
				});
			} catch {}
		})(t, e.options), this.numPending--, this.js?.start();
		let { calculatedDuration: n, totalDuration: r, options: i } = e;
		n > this.calculatedDuration && (this.calculatedDuration = n);
		let a = r + (i.delay || 0);
		a > this.totalDuration && (this.totalDuration = a);
	}
	start() {
		ud(this), this.options.autoplay === !1 ? dd(this) : fd(this, !1, !0), Y(this, (e) => nd(this, e));
	}
	pool(e, t, n) {
		if (e.name === "transform" && !n[0].pseudoElement && (e.pooled = [t, n], iu(e))) return e.init();
		e.resolver = void 0;
		let r = _u(e, n), i;
		r && J?.[0] === this && J[1] === t && J[2] === r ? (J[4][e.name] = e.options.keyframes, i = J[3], ed.set(i, (ed.get(i) || 1) + 1), i.effect.setKeyframes(J[4]), X(e.native = i, e)) : (i = td(e, t, n), r && i.effect.setKeyframes && (J || queueMicrotask(() => J = void 0), J = [
			this,
			t,
			r,
			i,
			gu
		]));
		let { duration: a, iterations: o } = n[0];
		e.calculatedDuration = e.resolvedDuration = a, e.totalDuration = a * o, e.isReady = !0, this.onTrackReady(e), nd(this, i);
	}
	get js() {
		return this.isOffloaded ? this.driver : void 0;
	}
	tick(e) {
		if (this.startTime === null) return;
		rd(this, e);
		let { playbackSpeed: t, holdTime: n, totalDuration: r, tracks: i } = this;
		t && (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)), this.updateTime(e);
		let a = this.currentTime, o = t >= 0, s = n === null, c = this.state === "finished" && s, l = this.state === "running" && s, u = sd(this), d = this.numPending, f = 0, p = !1;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if (t.isDone || t.isStopped || !t.isReady) continue;
			let { options: n } = t, r = n.delay || 0, s = t.totalDuration, m = od(this, t, a, u) - (o ? r : -r), h = o ? m < 0 : m > s, g = c ? s : Math.max(m, 0);
			if (p || (p = !0, this.currentTime = g), t.native || !c && !this.isCancelling && t.isAccelerated()) {
				d++, f++;
				continue;
			}
			if (h && !c && t.value.get?.() === n.keyframes[0] && !t.plan.transition.onUpdate && !t.value.passiveEffect) {
				d++;
				continue;
			}
			t.generator || tc(t);
			let _ = rc(t, g, h), { value: v } = _, y = !h && (o ? t.calculatedDuration < 1e400 ? g >= s : _.done : g <= 0), b = c || l && y;
			b && n.type !== pi && (v = fu(t)), t.update(v), b ? du(t) : d++;
		}
		this.numOut &&= (this.tracks = i.filter((e) => !e.isStopped), 0), this.isOffloaded = d > 0 && d === f, !d && (l || c) && this.finish();
	}
	finish() {
		gd(this, "finished"), ld(this);
	}
	stopAnimation() {
		for (let e of this.tracks) e.isStopped || _d(this, e);
		this.isStopped = !0, md(this), this.state !== "idle" && (gd(this), hu(this, "onStop")), hd(this);
	}
};
function hu(e, t) {
	for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
var J, gu, _u = ({ name: e, plan: t, options: { delay: n, times: r, keyframes: i } }, [a, o]) => e !== "transform" && e !== "opacity" || a.pseudoElement || o || r ? "" : [
	a.duration,
	a.easing,
	a.iterations,
	a.direction,
	n,
	i.length,
	t.base.allowFlatten
] + "", ed = /* @__PURE__ */ new WeakMap();
function td(e, t, [n, r]) {
	let { name: i, keyframes: a, times: o, delay: s } = e.options, c = gu = { [i]: a };
	o && (c.offset = o), r && (c.easing = r);
	let l = tr(t, c, {
		...n,
		delay: s
	});
	return X(e.native = l, e), l;
}
function nd(e, t) {
	if (e.isCancelled) return t.cancel();
	e.startTime !== null && (e.state === "paused" ? (t.pause(), t.currentTime = e.holdTime ?? 0) : (t.startTime = rd(e, R.now()), e.holdTime === null || (t.currentTime = e.holdTime)));
}
function rd(e, t) {
	return e.startTime === e.pendingStartTime && (e.startTime = ac(e.startTime, t)), e.pendingStartTime = void 0, e.startTime;
}
function Y(e, t, n) {
	for (let r of e.tracks) {
		let { native: e } = r;
		e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
	}
}
function id(e, t) {
	let n = R.now(), { state: r, playbackSpeed: i } = e.parent, a = t(n);
	return e.value.setWithVelocity(r === "running" && i ? t(n - 10) : a, a, 10), a;
}
var ad = (e, t) => e.sampleTime(e.at(t), !1, !0);
function od(e, { calculatedDuration: t, options: n }, r, i = sd(e)) {
	return i ? r * (t + (n.delay || 0)) / i : r;
}
function sd(e) {
	return e.unfollow && /* @__PURE__ */ F(e.iterationDuration);
}
function cd(e, t) {
	let n = t.native, r = t.options.pseudoElement;
	t.native = void 0, X(n, t, !1), J?.[3] === n && (J = void 0);
	let i = (ed.get(n) || 1) - 1, a = i > 0;
	if (a && ed.set(n, i), a && n.effect.setKeyframes(n.effect.getKeyframes().map(({ [t.name]: e, ...n }) => n)), !t.isDone && e.startTime !== null) {
		let e = id(t, (e) => ad(t, e));
		r || tf(t, e);
	}
	r || a || n.cancel();
}
function ld(e) {
	e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, gd(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function ud(e) {
	let { driver: t = ea, startTime: n } = e.options;
	e.driver ||= t((t) => {
		e.tick(t), e.isOffloaded && e.driver?.stop();
	}), hu(e, "onPlay");
	let r = e.driver.now();
	e.state === "finished" ? (e.updateFinished(), e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime === null ? e.startTime ||= n ?? (e.pendingStartTime = r) : e.startTime = r - e.holdTime / (e.playbackSpeed || 1), e.holdTime = null, e.state = "running", e.driver.start();
}
function dd(e) {
	e.state = "paused", e.updateTime(R.now()), e.holdTime = e.currentTime;
}
function fd(e, t, n) {
	for (let r of e.tracks) {
		let { group: e } = r;
		!r.composition || !r.isReady || r.isStopped || r.isDone || r.scrollTimeline || (n ? uu(r) : e && !e.isJS && e.schedule(!1, t));
	}
}
function pd(e) {
	let { value: t } = e;
	t.animation === e && (t.animation = void 0);
}
function md(e) {
	e.tracks.forEach(pd);
}
function hd(e) {
	for (let t of e.tracks) t.group?.release(t);
}
function gd(e, t = "idle") {
	e.state = t, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function _d(e, t) {
	if (t.pooled && ou(t), t.native) cd(e, t);
	else if (t.isAccelerated()) t.sync();
	else {
		let n = R.now();
		t.isReady && !t.isDone && e.startTime !== null && t.value.updatedAt !== n && (t.value.updatedAt = n, t.update(ad(t, n)));
	}
}
function ef() {
	let e = this.tracks;
	if (X(this), !e[0].options.pseudoElement) {
		for (let t of e) {
			let e = fu(t);
			t.update(e), tf(t, e);
		}
		this.cancel();
	}
	e.forEach((e) => e.isStopped || du(e));
}
var tf = (e, t) => {
	let n = e.value.owner.current;
	n && er(n, e.name, t);
};
function X(e, t, n = !0) {
	let r = e.tracks || [];
	for (let e of t ? [t] : r) e.pooled && dc(e, !!t && n);
	r = t ? r.filter((e) => e !== t).concat(n ? t : []) : [], e.tracks = r.length ? r : void 0, e.onfinish = r.length ? ef : null;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var nf = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function rf(e, t) {
	let n = /* @__PURE__ */ (
	// node_modules/motion-utils/dist/es/memo.mjs
	function(e) {
		let t;
		return () => (t === void 0 && (t = e()), t);
	})(e);
	return () => nf[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var af = /* @__PURE__ */ rf(() => window.ScrollTimeline !== void 0, "scrollTimeline"), 
// node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
of = (e) => e * 180 / Math.PI, sf = (e, t) => {
	let n = of(Math.atan2(e, t));
	return n < 0 ? n + 360 : n;
}, cf = (e) => sf(e[1], e[0]), lf = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scaleZ: () => 1,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: cf,
	rotateZ: cf,
	skewX: (e) => of(Math.atan(e[1])),
	skewY: (e) => of(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, uf = (e) => Math.hypot(e[0], e[1]), df = (e) => Math.hypot(e[4], e[5]), ff = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: uf,
	scaleY: df,
	scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
	scale: (e) => (uf(e) + df(e)) / 2,
	rotateX: (e) => sf(e[6], e[5]),
	rotateY: (e) => sf(-e[2], e[0]),
	rotate: cf,
	rotateZ: cf,
	skewX: (e) => of(Math.atan(e[4])),
	skewY: (e) => of(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function pf(e) {
	return +!!e.includes("scale");
}
function mf(e, t) {
	let n = e !== "none" && e?.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
	if (!n) return pf(t);
	let r = (n[1] ? ff : lf)[t], i = n[2].split(",").map((e) => parseFloat(e));
	return typeof r == "function" ? r(i) : i[r];
}
var hf = !1, gf, _f, 
// node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs
ep = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, 
// node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
tp = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function np(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(ep) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!tp.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var rp = /\b([a-z-]*)\(.*?\)/gu, ip = /* @__PURE__ */ Object.assign({}, U, { getAnimatableNone: (e) => {
	let t = e.match(rp);
	return t ? t.map(np).join(" ") : e;
} }), 
// node_modules/motion-dom/dist/es/value/types/complex/mask.mjs
ap = /* @__PURE__ */ Object.assign({}, U, { getAnimatableNone: (e) => {
	let t = U.parse(e);
	return U.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
		...e,
		alpha: 1
	} : e));
} }), 
// node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs
op, sp, cp;
function lp(e, t) {
	return e === op && t === sp || (cp = (e === "filter" || e === "WebkitFilter" ? ip : e === "mask" || e === "WebkitMask" ? ap : U).getAnimatableNone(t), op = e, sp = t), cp;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function up(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
var Z = [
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
], Q = /* @__PURE__ */ new Set([...Z, "pathRotation"]), 
// node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
dp = (e) => e === sa || e === V, fp = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), pp = /* @__PURE__ */ Z.filter((e) => !fp.has(e)), mp = /* @__PURE__ */ new Set(["bottom", "right"]);
function hp(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var gp = ({ transform: e }) => mf(e, "x"), _p = ({ transform: e }) => mf(e, "y"), em = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => hp(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => hp(e, i, "y", t, n, r),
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
	x: gp,
	y: _p,
	translateX: gp,
	translateY: _p
}, 
// node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
tm = /* @__PURE__ */ new Set(), nm = !1, rm = !1, im = !1;
function am() {
	if (rm) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		tm.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), mp.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = function(e) {
				let t = [];
				return pp.forEach((n) => {
					let r = e.getValue(n);
					if (r !== void 0) {
						let e = r.get(), i = pf(n);
						if (e === i) return;
						t.push([n, e]), r.set(i);
					}
				}), t;
			}(e);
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
	nm = rm = !1, tm.forEach((e) => e.complete(im)), tm.clear();
}
function om() {
	(function(e) {
		hf = !0;
		try {
			e();
		} finally {
			hf = !1, gf = _f = void 0;
		}
	})(() => tm.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (rm = !0);
	}));
}
function sm() {
	im = !0, om(), am(), im = !1;
}
var cm = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (tm.add(this), nm || (nm = !0, z.read(om), z.resolveKeyframes(am))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = function(e, t, n) {
					if (typeof e == "string") {
						if (at(e) || st(e)) return parseFloat(e);
						if (!U.test(e) && U.test(n)) return lp(t, n);
					}
					return e ?? void 0;
				}(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			if (e[0] === void 0 && (e[0] = a), r && i === void 0) {
				let i = e[0];
				e.some((e) => e !== null && e !== i) ? function(e, t, n, r) {
					e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t);
				}(r, i, n, t) : r.set(i);
			}
		}
		up(e);
	}
	measureInitialState() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), tm.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (tm.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
};
// node_modules/motion-dom/dist/es/animation/animate/attach-timeline.mjs
function lm(e, t) {
	e.numPending && sm();
	let n = t.timeline && af(), r = !1;
	for (let i of e.tracks) {
		let { options: e } = i;
		if (i.isStopped) continue;
		n && i.schedule();
		let { native: a } = i;
		i.plan.base.allowFlatten && (a ? a.effect?.updateTiming({ easing: "linear" }) : (e.type = "keyframes", e.ease = "linear", e.duration = i.plan.base.duration, i.isReady && tc(i))), a && n && (X(a), i.isScrolling = !0, a.timeline = t.timeline, t.onAttach?.(a)), i.composition && (n && i.canAccelerate ? i.scrollTimeline = t : i.observe(), i.group?.schedule(!0)), !i.isScrolling && !i.scrollTimeline && (r = !0);
	}
	return r && e.follow(t), () => e.unfollow?.();
}
var um = () => {
	pu.attach = lm;
}, 
// node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
dm = (e, t) => t && typeof e == "number" ? t.transform(e) : e, 
// node_modules/motion-dom/dist/es/value/types/int.mjs
fm = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: Math.round
}, 
// node_modules/motion-dom/dist/es/value/types/maps/transform.mjs
pm = {
	rotate: B,
	pathRotation: B,
	rotateX: B,
	rotateY: B,
	rotateZ: B,
	scale: la,
	scaleX: la,
	scaleY: la,
	scaleZ: la,
	skew: B,
	skewX: B,
	skewY: B,
	distance: V,
	translateX: V,
	translateY: V,
	translateZ: V,
	x: V,
	y: V,
	z: V,
	perspective: V,
	transformPerspective: V,
	opacity: ca,
	originX: no,
	originY: no,
	originZ: V
}, 
// node_modules/motion-dom/dist/es/value/types/maps/number.mjs
mm = /* @__PURE__ */ Object.assign({
	borderWidth: V,
	borderTopWidth: V,
	borderRightWidth: V,
	borderBottomWidth: V,
	borderLeftWidth: V,
	borderRadius: V,
	borderTopLeftRadius: V,
	borderTopRightRadius: V,
	borderBottomRightRadius: V,
	borderBottomLeftRadius: V,
	width: V,
	maxWidth: V,
	height: V,
	maxHeight: V,
	top: V,
	right: V,
	bottom: V,
	left: V,
	inset: V,
	insetBlock: V,
	insetBlockStart: V,
	insetBlockEnd: V,
	insetInline: V,
	insetInlineStart: V,
	insetInlineEnd: V,
	padding: V,
	paddingTop: V,
	paddingRight: V,
	paddingBottom: V,
	paddingLeft: V,
	paddingBlock: V,
	paddingBlockStart: V,
	paddingBlockEnd: V,
	paddingInline: V,
	paddingInlineStart: V,
	paddingInlineEnd: V,
	margin: V,
	marginTop: V,
	marginRight: V,
	marginBottom: V,
	marginLeft: V,
	marginBlock: V,
	marginBlockStart: V,
	marginBlockEnd: V,
	marginInline: V,
	marginInlineStart: V,
	marginInlineEnd: V,
	fontSize: V,
	backgroundPositionX: V,
	backgroundPositionY: V
}, pm, {
	zIndex: fm,
	fillOpacity: ca,
	strokeOpacity: ca,
	numOctaves: fm
}), 
// node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
hm = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, gm = {}, _m = (e, t, n = dm(t, pm[e])) => (gm[e] || (gm[e] = (hm[e] || e) + "(")) + n + ")", eh = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === +!!e.startsWith("scale");
function th(e, t, n, r = Z) {
	let i = "";
	for (let a = 0; a < r.length; a++) {
		let o = r[a], s = e[o];
		if (s === void 0) continue;
		let c = n && (t[o] = dm(s, mm[o]));
		eh(o, s) || (i += (i && " ") + _m(o, s, c || void 0));
	}
	let a = e.pathRotation;
	return a && (i += (i && " ") + _m("rotate", a)), n ? n(t, i) : i || "none";
}
// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var nh = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, 
// node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
rh = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ nh([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ nh([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ nh([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ nh([
		.33,
		1.53,
		.69,
		.99
	])
}, 
// node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
ih = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform"
]), 
// node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs
ah = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, oh = (e) => e.some((e) => typeof e == "string" && ah.test(e)), 
// node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
sh = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, r) => r && e(t[r - 1], n)), 
// node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
ch = /* @__PURE__ */ new Set([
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
]), lh = () => !P.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function uh(e, t) {
	let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
	return !n && !e.hasOnUpdate && (!t || !r) && e.type !== "inertia" && !sh(e);
}
// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var dh = /*@__PURE__*/ rf(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs
fh = {}, ph = /* @__PURE__ */ new Map(), mh = (e, t, n) => {
	e = Math.ceil(e);
	let r = ph.get(e);
	if (!r) {
		let n = r = /* @__PURE__ */ new Set();
		ph.set(e, r), setTimeout(() => {
			ph.delete(e), n.forEach((e) => e());
		}, e - t);
	}
	return r.add(n), () => r.delete(n);
}, hh = /* @__PURE__ */ new WeakMap(), gh = (e, t) => {
	let n = hh.get(e);
	return n?.[0] !== t && hh.set(e, n = [t, rr(e, t + 1, 1)]), n[1];
}, _h = (e, t) => {
	if (/* @__PURE__ */ fn(e)) return nh(e);
	let n = typeof e == "string" && rh[e];
	return n && n[0] !== "c" ? n : gh(mn(e), t);
}, eg = (e, t) => e - t, tg = (e) => e.motionValue.owner, ng = (e) => cc.get(e), rg = ({ state: e }) => e === "idle" || e === "finished", $ = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), ig = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, ag = (e, t) => {
	let n = e.getValue(t);
	return n ? n.get() : e.latestValues?.[t];
}, og = (e) => {
	let t = "";
	for (let n in e) t += _m(n, e[n]) + " ";
	return t || "none";
}, sg = {
	canAccelerate: function(e) {
		let t = tg(e);
		return (ag(t, "transform") || "none") === "none" && !ag(t, "pathRotation") && !t.projection?.isProjecting() && uh(e, !0);
	},
	join: function(e) {
		let t = tg(e.options), n = ng(t.current) || function(e) {
			let t = e.current, n = /* @__PURE__ */ new Set(), r = {}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), c, l = () => k(!0), u = (e) => {
				clearTimeout(c), e === void 0 || (c = setTimeout(l, e));
			}, d, f, p, m = 0, h = 0, g = !1, _ = !1, v, y = !1, b = !1, x = !1, S = !1, C = !1, w = -1e400, T = (e) => {
				for (let t of n) if (t.name === e) return !0;
			}, E = () => {
				let n = {}, r;
				for (let t of Z) {
					let i = ag(e, t);
					i !== void 0 && (r = n[t] = i);
				}
				o.forEach((n) => {
					let r = ag(e, n);
					r !== void 0 && er(t, n, r);
				}), r !== void 0 && er(t, "transform", th(n, {}));
			}, D = (e = !0) => {
				e && E(), clearTimeout(c), v?.(), d = void 0, f && (f.onfinish = f.oncancel = null, f.cancel(), f = p = void 0, j.isScrolling = !1, dc(j, !1));
			}, ee = (t) => {
				let s = {};
				r = {}, a = [];
				for (let e of n) {
					let { name: n } = e;
					s[n] = e, Q.has(n) || (a.push(n), o.add(n), $(e) && (r[n] = e.sampleAt(t)));
				}
				return i = Z.filter((n) => {
					let i = s[n];
					if (i && !$(i)) return !0;
					let a = r[n] = i ? i.sampleAt(t) : ag(e, n);
					return a !== void 0 && !eh(n, a);
				}), s;
			}, te = () => {
				let e = i.length ? { transform: [] } : {};
				for (let t of a) e[t] = [];
				return e;
			}, ne = (e, n) => {
				let r = ((e, t, n) => new Animation(new KeyframeEffect(e, t, n)))(t, e, n);
				return r.oncancel = () => f === r && A(), f || dc(j, !0), f = r;
			}, re = (e, t) => {
				let n = {}, o, s = !1, c = [], l = i.concat(a), u = {};
				for (let r of l) {
					let i = e[r];
					if (!i || $(i)) continue;
					let a = lg(i, t);
					if (!a) return;
					n[r] = a;
					let { curve: o } = i.options;
					o && !(u[o]?.[1] >= a[1]) && (u[o] = a);
				}
				for (let t in n) {
					let r = n[t], i = u[e[t].options.curve];
					if (i && (r[1] = i[1], r[7] = i[7]), o) {
						if (r[2] !== o[2] || r[3] !== o[3] || r[4] !== o[4]) return;
						s ||= Math.abs(r[0] - o[0]) > 1 || Math.abs(r[1] - o[1]) > 1;
					}
					o ||= r;
				}
				if (!o) return null;
				let { 0: d, 1: f, 2: p, 3: m, 4: h } = o, g = Object.values(n);
				if (s) {
					if (p !== 1 || !(h > 0)) return;
					d = Math.min(...g.map((e) => e[0])), f = Math.max(...g.map(([e, t]) => (e - d) * h + t));
					let e = d;
					for (let [t, n] of [...g].sort((e, t) => e[0] - t[0])) {
						if (t > e + 1) return;
						e = Math.max(e, t + n / h);
					}
					for (let e of g) {
						let t = (e[0] - d) * h;
						e[5] = e[5].map((n) => (t + n * e[1]) / f);
					}
				}
				for (let e of g) for (let t of e[5]) c.includes(t) || c.push(t);
				if (c.sort(eg), g.every((e) => e[5].length === c.length)) {
					let e = [], t = te(), i = !0;
					for (let a = 0; a < c.length; a++) {
						let o = {}, s;
						for (let e of l) {
							let c = n[e], l = c ? c[6][a] : r[e];
							c && l !== c[6][a + 1] && (s && s !== c[7][a] && (i = !1), s = c[7][a]), t[e] ? t[e].push(l) : o[e] = l;
						}
						t.transform?.push(og(o)), a < c.length - 1 && e.push(s || "linear");
					}
					if (i) return [
						d,
						f,
						p,
						m,
						h,
						c,
						t,
						e
					];
				}
				let _ = p === 1 && !t, v = (e) => d + e * f / h, b = (e, t) => {
					let n = e.length - 1, r = e.indexOf(t);
					return r >= 0 || t > e[n] ? r >= 0 ? r : n : e.findIndex((e) => e > t) - 1;
				}, x = (e, t) => t >= 0 && t < e.length - 1 && e[t] !== e[t + 1], S = c.slice(1).map((e, r) => {
					let i = "linear", a, o = !0;
					for (let s in n) {
						let { 5: l, 6: u, 7: d } = n[s], f = b(l, c[r]);
						if (!x(u, f)) continue;
						let p = d[f];
						((l[f] !== c[r] || l[f + 1] !== e) && (t || p !== "linear") || a && a !== p) && (o = !1), i = a = p;
					}
					if (o) return i;
				}), C = 0;
				if (S.forEach((e, t) => e === void 0 && (C += c[t + 1] - c[t])), C && !_) return;
				let w = Math.max(32 * h / f, 2 * C / 50), T = [], E = [], D = te(), ee = (t, i, a) => {
					let o = {};
					for (let s of l) {
						let l = r[s];
						if (n[s]) {
							let { 5: r, 6: o } = n[s], u = b(r, c[i]);
							if (l = o[Math.max(u, 0)], x(o, u) && (a || r[u] !== t)) {
								let n = l;
								if (typeof (l = e[s].sampleAt(v(t))) != typeof n) return !0;
							}
						}
						D[s] ? D[s].push(l) : o[s] = l;
					}
					D.transform?.push(og(o)), T.push(t);
				};
				for (let e = 0; e < c.length; e++) {
					if (ee(c[e], e)) return;
					if (e < S.length) {
						let t = S[e];
						if (t === void 0) {
							for (let t = c[e] + w; t < c[e + 1] - w / 2; t += w) if (E.push("linear"), ee(t, e, !0)) return;
						}
						E.push(t || "linear");
					}
				}
				return y = s, [
					d,
					f,
					p,
					m,
					h,
					T,
					D,
					E
				];
			}, ie = (e, t) => {
				let n = [
					t,
					i + "",
					a + ""
				], o;
				for (let t of i.concat(a)) {
					let i = e[t];
					if (i && !$(i)) {
						let { delay: e, velocity: t, times: r, keyframes: a } = i.options;
						n.push(i.plan, i.startTime, i.speed, e, t, r + "", a.length, ...a);
					} else n.push(r[t]);
				}
				if (ug && dg(ug[0], n)) [, o, y] = ug;
				else {
					if (!(o = re(e))) return o;
					ug || z.postRender(() => ug = void 0), ug = [
						n,
						o,
						y
					];
				}
				let s = [...o];
				return s[6] = { ...o[6] }, s;
			}, ae = (e, t) => {
				let o = 1e400, s = [], c = [];
				for (let e of n) {
					if (e.speed < 0) return;
					$(e) || (c.push(e), o = Math.min(o, ig(e)));
				}
				if (!(o < 1e400)) return;
				let l = o - t, u = Math.max(16, l / 50);
				for (let e = t; e < o; e += u) s.push(e);
				s.push(o);
				for (let e of c) {
					let { startTime: n, speed: r, resolvedDuration: i, options: a } = e, { delay: c, repeat: l, repeatType: u } = a;
					if (!l || u !== "loop") continue;
					let d = n + c / r, f = i / r;
					for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f) e > t && s.push(e, e + .01);
				}
				s.sort(eg);
				let d = (t, n) => {
					let i = e[t];
					return i && !$(i) ? i.sampleAt(n) : r[t];
				}, f = te();
				for (let e of s) {
					let t = {};
					for (let n of i) t[n] = d(n, e);
					f.transform?.push(og(t));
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
			}, O = (e) => {
				x = !1, s.clear();
				for (let t of n) s.set(t, [
					t.at(e),
					t.speed,
					$(t)
				]);
				let t = ee(e);
				y = !1;
				let r = ie(t, e);
				if (r === void 0 && (r = ae(t, e)), D(!1), r === null) return E(), !0;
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
						let c = Math.floor((i - pg) / pg) * pg - e;
						if (c > 0) return n.forEach((e) => e.sync()), u(d = c), !0;
					}
				}
				let b = null, S = !1;
				for (let e in g) {
					let t = g[e];
					t.some((e) => e !== t[0]) ? (b ||= {})[e] = t : S = !0;
				}
				S && E(), b && p.length > 2 && (b.offset = p, _?.some((e) => e !== "linear") && (b.easing = _)), m = i - e, h = a * o + v;
				let C = ne(b, {
					duration: a,
					iterations: o,
					direction: c,
					endDelay: v,
					easing: p.length > 2 ? "linear" : _?.[0] || "linear",
					fill: "both"
				});
				return f !== 1 && (C.playbackRate = f), C.startTime = R.now() + m, o < 1e400 && (C.onfinish = l), !0;
			}, oe = (e) => {
				s.clear();
				let t = re(ee(R.now()), !0);
				if (D(!1), !t) return t === null ? E() : A(!0);
				let n = t[6];
				n.offset = t[5], n.easing = t[7];
				let r = ne(n, {
					duration: 1e3,
					fill: "both"
				});
				r.timeline = e.timeline, e.onAttach ? e.onAttach(r) : r.play(), p = r, j.isScrolling = !0, ou(j);
			}, se = () => !n.size && (S = !0, ou(j), ng(t) === j && cc.delete(t), j.isJS || D(), !0), ce = () => {
				let t = R.now();
				if (j.isJS || (j.isFinishing = !0, n.forEach((n) => {
					if (n.state !== "running" || n.scrollTimeline) return;
					let { speed: i } = n;
					(i > 0 ? ig(n) <= t + 1 : i < 0 && n.at(t) <= 1) && (n.complete(), r[n.name] = ag(e, n.name), s.has(n) || (g = !0));
				}), j.isFinishing = !1), _ = !1, S || (n.forEach((e) => rg(e) && n.delete(e)), se())) return;
				let i = !1;
				for (let e of n) {
					let { scrollTimeline: t } = e;
					if (!e.canAccelerate || i !== !1 && t !== i) return A(!0);
					i = t;
				}
				if (!i && iu(j)) return A(!0);
				j.isJS && (j.isJS = !1, g = !0);
				let a = g, o = C, c = b && f;
				if (g = C = b = !1, i) return oe(i);
				if (x ||= !!c, !c && (a || x || !fh.retime?.(n, s, f, d, m, h, u, t, o))) {
					if (o) {
						if (t - w < 100) return A();
						w = t;
					}
					if (!O(t)) return A(!0);
				} else if (d !== void 0 && !o) return;
				le(t), n.forEach((e) => $(e) && e.sync());
			}, le = (e) => {
				if (v?.(), !f || !y) return;
				let t = 1e400, r = 0;
				for (let i of n) {
					if ($(i) || i.speed <= 0) continue;
					let n = ig(i);
					n > e + 1 && (t = Math.min(t, n)), r = Math.max(r, n);
				}
				t < r - 1 && (v = mh(t, e, () => {
					let e = _;
					k(!1), b = !e;
				}));
			}, k = (e, t) => {
				S || (b = !1, g ||= e, C ||= !!t, _ || (_ = !0, L.isProcessing ? z.render(ce, !1, !0) : mg(ce)));
			}, A = (e) => {
				if (n.forEach((t) => {
					t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1);
				}), !(j.isJS || S)) return j.isJS = !0, s.clear(), D(), n.forEach((e) => rg(e) || e.parent.js?.start()), n.forEach((e) => e.scrollTimeline && e.observe()), !0;
			}, j = {
				tracks: n,
				isJS: !1,
				isFinishing: !1,
				schedule: k,
				demote: A,
				scrollTime(e) {
					let t = !j.isJS && p?.effect?.getComputedTiming().progress;
					return typeof t == "number" ? t * e.iterationDuration * 1e3 : void 0;
				},
				release(e) {
					rg(e) && n.delete(e), se() || k(!0);
				},
				check() {
					if (!j.isJS) {
						for (let t in r) if (ag(e, t) !== r[t] && !T(t)) return k(!0, !0);
					}
				}
			};
			return cc.set(t, j), j;
		}(t);
		return n.tracks.add(e), n;
	}
}, cg = (e, t, n) => (e !== "pathRotation" && Q.has(e) || n && e !== "transform" && ih.has(e)) && t.owner?.current instanceof HTMLElement && lh() && typeof KeyframeEffect < "u" && dh() ? sg : void 0;
function lg(e, t) {
	let { startTime: n, calculatedDuration: r, resolvedDuration: i, totalDuration: a, options: o } = e, { speed: s } = e, { keyframes: c, repeat: l, repeatType: u, repeatDelay: d, type: f, delay: p } = o, m = rt(2, 50, Math.ceil(r / 10)), { ease: h, times: g } = o, _ = g || hs(c), v;
	if (!(i < 1e400) || !s || u === "mirror" || t && l || _.length !== c.length || _[0] || _[_.length - 1] !== 1 || _.some((e, t) => t && e <= _[t - 1])) return;
	if (f === W) h ??= "easeInOut", v = _.slice(1).map((e, t) => _h(/* @__PURE__ */ un(h) ? h[t] || "linear" : h, m));
	else {
		let t = parseFloat(c[0]), n = parseFloat(c[1]) - t;
		if (!(Math.abs(n) > 0)) return;
		_ = [0, 1], v = [rr((i) => (parseFloat(e.sampleTime(p + i * r, !0)) - t) / n, m + 1, 1)];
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
var ug, dg = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), fg, pg = 100, mg = (e) => {
	fg || queueMicrotask(() => {
		let e = fg;
		fg = void 0, e.forEach((e) => e());
	}), (fg ||= []).push(e);
}, 
// node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs
hg = (e, t, n, r, i, a, o, s, c) => {
	let l, u = 0, d;
	for (let r of e) {
		d = r;
		let e = t.get(r);
		if (!e) return !1;
		let [i, a, o] = e, c = r.at(s), f = $(r);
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
function gg(e) {
	for (let t of e.tracks) t.isDone && (t.isDone = !1, e.numDone--, t.updateFinished());
}
function _g(e, t, n) {
	gg(e), e.state === "finished" && e.updateFinished(), e.currentTime = t;
	let { driver: r, playbackSpeed: i } = e;
	r ? (e.startTime === null || e.holdTime !== null || !i ? e.holdTime = t : e.startTime = r.now() - t / i, r.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = t, e.tick(t)), Y(e, (n, r) => {
		X(n, r), n.currentTime = t, e.holdTime === null && n.play();
	}), n && fd(e, !0);
}
var e_ = {
	get duration() {
		return this.numPending && sm(), /* @__PURE__ */ I(this.calculatedDuration);
	},
	get iterationDuration() {
		this.numPending && sm();
		let e = 0;
		for (let { calculatedDuration: t, options: n } of this.tracks) e = Math.max(e, t + (n.delay || 0));
		return /* @__PURE__ */ I(e);
	},
	play() {
		this.isStopped || (this.state === "finished" && gg(this), this.isCancelled = !1, ud(this), Y(this, (e, t) => {
			X(e, t), e.play();
		}), fd(this, !1, !0));
	},
	pause() {
		dd(this), Y(this, (e) => nd(this, e)), fd(this);
	},
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), Y(this, (e) => e.finish());
	},
	cancel() {
		this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), gd(this), hu(this, "onCancel"), md(this), this.isCancelling = !1, Y(this, (e) => {
			X(e), e.cancel();
		}, !0), hd(this);
	},
	get time() {
		return this.isOffloaded && this.tick(R.now()), /* @__PURE__ */ I(this.currentTime);
	},
	set time(e) {
		_g(this, /* @__PURE__ */ F(e), !0);
	},
	get speed() {
		return this.playbackSpeed;
	},
	set speed(e) {
		let t = this.playbackSpeed !== e && this.driver;
		t && this.updateTime(R.now()), this.playbackSpeed = e, t && _g(this, this.currentTime), Y(this, (t) => t.playbackRate = e), fd(this);
	},
	attachTimeline(e) {
		return pu.attach(this, e);
	},
	follow(e) {
		this.unfollow ||= (this.driver?.stop(), e.observe(this));
	}
}, t_ = {
	observe() {
		let e = this.scrollTimeline;
		this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
	},
	get duration() {
		return this.isReady || sm(), /* @__PURE__ */ I(this.calculatedDuration);
	},
	get iterationDuration() {
		return this.duration + /* @__PURE__ */ I(this.options.delay || 0);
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
}, n_ = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(t);
	for (let e in n) n[e].enumerable = !1;
	Object.defineProperties(e, n);
}, r_, i_ = () => {
	r_ || (r_ = !0, n_(mu.prototype, e_), n_(lu.prototype, t_), fh.retime = hg);
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function a_(e, t) {
	if (e) return typeof e == "function" ? dh() ? rr(e, t) : "ease-out" : /* @__PURE__ */ fn(e) ? nh(e) : Array.isArray(e) ? e.map((e) => a_(e, t) || rh.easeOut) : rh[e];
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function o_(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/value/utils/as-number.mjs
var s_ = (e) => typeof e == "number" ? e : parseFloat(e), 
// node_modules/motion-dom/dist/es/value/index.mjs
c_ = 30, l_ = (e) => !isNaN(s_(e)), u_ = { current: void 0 }, d_ = class {
	constructor(e, t) {
		this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(e), this.owner = t?.owner, this.prevFrameValue = this.changeSubscriber = this.animation = this.events = void 0;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = R.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = l_(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return process.env.NODE_ENV !== "production" && function(e, t, n) {
			dt.has(t) || (console.warn(it(t, n)), dt.add(t));
		}(!1, "value.onChange(callback) is deprecated. Switch to value.on(\"change\", callback)."), this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? (this.addChangeSubscriber(t), () => this.removeChangeSubscriber(t)) : ((n = this.events ||= {})[e] || (n[e] = new ut())).add(t);
	}
	addChangeSubscriber(e) {
		var t;
		if (!this.events?.change && !this.changeSubscriber) this.changeSubscriber = e;
		else {
			let n = (t = this.events ||= {}).change || (t.change = new ut());
			this.changeSubscriber &&= (n.add(this.changeSubscriber), void 0), n.add(e);
		}
	}
	removeChangeSubscriber(e) {
		this.changeSubscriber === e ? this.changeSubscriber = void 0 : this.events?.change?.remove(e), this.stopIfUnobserved();
	}
	stopIfUnobserved() {
		z.read(() => {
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
		t && (this.updatedAt = R.now(), this.stop()), this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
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
		let t = R.now(), n = this.prev = this.current;
		this.updatedAt !== t && (this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt), this.current = e, this.updatedAt = t, this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = l_(e)), e !== n && (this.dirty(), this.dependents?.forEach((e) => e.dirty()));
	}
	get() {
		u_.current?.push(this);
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
		let e = R.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > c_) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, c_);
		return /* @__PURE__ */ ((e, t) => t ? 1e3 / t * e : 0)(s_(this.current) - s_(this.prevFrameValue), t);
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
function f_(e, t) {
	return new d_(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
var p_ = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (U.test(e) || e === "0") && !e.startsWith("url(")), 
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
m_ = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, h_ = {
	type: "keyframes",
	duration: .8
}, g_ = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, __ = (e, { keyframes: t }) => t.length > 2 ? h_ : Q.has(e) ? e.startsWith("scale") ? ((e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}))(t[1]) : m_ : g_, 
// node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
e1 = /* @__PURE__ */ new Set([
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
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function t1(e) {
	e.duration = 0, e.type = "keyframes";
}
var n1 = (e, t) => e === t || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]);
function r1(e, t) {
	let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e, { duration: o = 300 } = e;
	if (o_(n)) dh() && ({duration: o, ease: t} = n.applyToOptions({ ...e }));
	else if (n !== W) return !1;
	let s = a_(t === "anticipate" || t === "backInOut" || t === "circInOut" ? mn(t) : t, o), c = Array.isArray(s);
	return [{
		duration: o,
		easing: c ? "linear" : s,
		fill: "both",
		iterations: r + 1,
		direction: i === "reverse" ? "alternate" : "normal",
		pseudoElement: a
	}, c ? s : void 0];
}
function i1(e, t, n, r, i) {
	let { options: a } = e, o = (r, o) => {
		let { name: s, type: c, velocity: l, delay: u } = a, d = function(e, t, n, r) {
			let i = e[0];
			if (i === null) return !1;
			if (t === "display" || t === "visibility") return !0;
			let a = e[e.length - 1], o = p_(i, t), s = p_(a, t);
			return !o || !s ? (o !== s && process.env.NODE_ENV !== "production" && M(!1, `You are trying to animate ${t} from "${i}" to "${a}". "${o ? a : i}" is not an animatable value.`, "value-not-animatable"), !1) : (
			// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
			function(e) {
				let t = e[0];
				if (e.length === 1) return !0;
				for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
			})(e) || (n === "spring" || o_(n)) && r;
		}(r, s, c, l);
		if (d || ((P.instantAnimations || !u) && e.update(nr(r, a, o)), r[0] = r[r.length - 1], t1(a), a.repeat = 0), a.finalKeyframe = o, a.keyframes = r, i && d && function(e, t) {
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
				let n = or(e, r, fi);
				t[a] = {
					ease: n.ease,
					duration: /* @__PURE__ */ F(n.duration),
					type: W,
					curve: i
				};
			}
			Object.assign(e, t[a]);
		}(a, i), d && !e.composition && function(e) {
			let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, keyframes: o } = e, s = !!(n && ih.has(n));
			if (!s && !(n && ch.has(n))) return !1;
			let c = t?.owner?.current;
			return !(c instanceof HTMLElement) && !(c instanceof SVGElement) ? !1 : lh() && (s || oh(o)) && !r && i !== "mirror" && a !== 0 && uh(e, n === "transform");
		}(a)) {
			ec(a, W);
			let { plan: r } = e, i = a.type === W ? r.waapi ??= r1(a, r.base.ease) : r1(a, r.base.ease);
			if (e.isStopped || t.isStopped) return;
			if (i) try {
				return t.pool(e, n.owner.current, i);
			} catch {}
		}
		e.init();
	}, s = r && (r.KeyframeResolver || cm);
	if (s) {
		let t = new s(a.keyframes, o, a.name, n, r);
		e.resolver = t, t.scheduleResolve();
	} else o(function(e, t) {
		let n = [...e];
		if (n[0] === null) {
			let e = t.get();
			n[0] = e ?? n[n.length - 1], e === void 0 && t.set(n[0]);
		}
		return up(n), n;
	}(a.keyframes, n));
}
var a1 = (e, t, n, r, i = {}, a, o, s, c) => (l) => {
	let u = e || {}, d = (
	// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
	function(e, t) {
		let n = e?.[t] ?? e?.default ?? e;
		return n === e ? n : (
		// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
		function(e, t) {
			if (e?.inherit && t) {
				let { inherit: n, ...r } = e;
				return {
					...t,
					...r
				};
			}
			return e;
		})(n, e);
	})(i, t) || {}, f = Array.isArray(r) ? r : [null, r], p = function(e, t, n, r, i) {
		let a = e.plans ||= {}, o = a[t];
		return o && (
		// node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs
		function(e, t) {
			if (e === t) return !0;
			let n = 0;
			for (let r in e) {
				if (r !== "delay" && r !== "times" && !n1(e[r], t[r])) return !1;
				n++;
			}
			for (let e in t) n--;
			return n === 0;
		})(o.transition, n) && o.isLong === r.length > 2 && (o.target === r[1] || o.target !== 0 && r[1] !== 0) && o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations || (o = a[t] = function(e, t, n, r) {
			let i = {
				ease: "easeOut",
				...t,
				name: e,
				element: r,
				hasOnUpdate: !!t.onUpdate
			};
			i.onUpdate = i.onComplete = i.velocity = void 0, function(e) {
				for (let t in e) if (!e1.has(t)) return !0;
				return !1;
			}(t) || Object.assign(i, __(e, { keyframes: n })), i.duration &&= /* @__PURE__ */ F(i.duration), i.repeatDelay &&= /* @__PURE__ */ F(i.repeatDelay);
			let a = i.type === !1 || i.duration === 0 && !i.repeatDelay, o = !!(P.instantAnimations || P.skipAnimations || r?.shouldSkipAnimations || t.skipAnimations);
			return (a || o) && t1(i), i.allowFlatten = !t.type && !t.ease, (
			// node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs
			function(e) {
				e.autoplay ??= !0, e.delay ??= 0, e.type ??= "keyframes", e.repeat ??= 0, e.repeatDelay ??= 0, e.repeatType ??= "loop";
			})(i), {
				transition: t,
				base: i,
				isInstant: a,
				isSkipped: o,
				isLong: n.length > 2,
				target: n[1]
			};
		}(t, n, r, i)), o;
	}(u, t, d, f, o), { base: m } = p, h = p.isSkipped ? 0 : -((i.elapsed || 0) - /* @__PURE__ */ F(d.delay || i.delay || 0));
	if (m.from !== void 0 && (f[0] = m.from), (p.isSkipped || p.isInstant && !h) && !c && n.get() !== void 0) {
		let e = nr(f, d);
		if (e !== void 0) {
			z.update(() => {
				n.set(e), d.onUpdate?.(e), l(), d.onComplete?.();
			});
			return;
		}
	}
	let g = "velocity" in d ? d.velocity : n.getVelocity(), _ = a?.(t, n, s);
	process.env.NODE_ENV !== "production" && globalThis.__MOTION_INSPECT__ && i_();
	let v = u.animation ||= new mu(m.driver), y = v.options;
	m.autoplay === !1 && (y.autoplay = !1), y.startTime ??= m.startTime;
	let b = c || m.isSync ? void 0 : o, x = {
		...m,
		element: b,
		ease: _ ? m.ease : function(e) {
			if (!("ease" in e)) {
				let { ease: t } = e.base;
				e.ease = /* @__PURE__ */ un(t) ? t : mn(t);
			}
			return e.ease;
		}(p),
		keyframes: f,
		times: d.times,
		delay: h,
		velocity: g,
		motionValue: n
	}, { type: S } = x, C = _ && (S === "spring" || S === fi) && !g && (u.springs ||= {}), w = v.add(x, n, p, l);
	return w.composition = _, i1(w, v, n, b, C), e || v.start(), w;
}, 
// node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs
o1 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u, s1 = 4;
function c1(e, t, n = 1) {
	process.env.NODE_ENV !== "production" && N(n <= s1, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
	let [r, i] = function(e) {
		let t = o1.exec(e);
		if (!t) return [,];
		let [, n, r, i] = t;
		return [`--${n ?? r}`, i];
	}(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return at(e) ? parseFloat(e) : e;
	}
	return na(i) ? c1(i, t, n + 1) : i;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var l1 = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...Z
]), 
// node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
u1 = (e) => !!(e && e.getVelocity), 
// node_modules/motion-dom/dist/es/value/types/dimensions.mjs
d1 = [
	sa,
	V,
	_a,
	B,
	to,
	eo,
	{
		test: (e) => e === "auto",
		parse: (e) => e
	}
], f1 = (e) => d1.find(((e) => (t) => t.test(e))(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function p1(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || st(e);
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var m1 = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]), 
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
h1 = class extends cm {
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
		for (let t = 0; t < e.length; t++) if (ia(t ? e[t] : r)) return !1;
		return !0;
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t?.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), na(r))) {
				let i = c1(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !l1.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = f1(r), o = f1(i);
		if (ia(r) !== ia(i) && em[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (dp(a) && dp(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else em[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || p1(e[t])) && n.push(t);
		n.length && function(e, t, n) {
			let r = 0, i;
			for (; r < e.length && !i;) {
				let t = e[r];
				typeof t == "string" && !m1.has(t) && co(t) && (i = e[r]), r++;
			}
			if (i && n) for (let r of t) e[r] !== i && (e[r] = lp(n, i));
		}(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return em[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
function g1(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ lt(0, t, r);
		e.push(go(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/animate/effects.mjs
var _1 = [];
function e0(e) {
	nt(_1, e);
}
function t0(e) {
	return _1.find((t) => t.test(e));
}
function n0(e, t, n = {}, r, i) {
	i_();
	let a = [], { velocity: o, path: s } = n, c = i || {}, l = n.reduceMotion ?? r?.shouldReduceMotion;
	s?.animateValues && r && (t = { ...t }, s.animateValues(e, t, n, 0, a));
	let u = !1, d = r?.current instanceof HTMLElement;
	if (d) for (let e in t) u ||= Q.has(e);
	for (let i in t) {
		if (i === "transition" || i === "transitionEnd") continue;
		let s = t[i];
		if (s === void 0) continue;
		let f = e(i), p = f.get();
		p !== void 0 && !f.isAnimating() && !Array.isArray(s) && s === p && !o ? z.update(() => f.set(s)) : (f.run(a1(c, i, f, s, l && l1.has(i) ? { type: !1 } : n, cg, r, u)), f.animation && a.push(f.animation), d && !(Q.has(i) || ih.has(i) || i.startsWith("origin") || i.startsWith("transition")) && cu(r.current, f));
	}
	i || c.animation?.start();
	let { transitionEnd: f } = t;
	if (f) {
		let t = () => z.update(() => {
			for (let t in f) e(t).set(f[t]);
		});
		a.length ? Promise.all(a).then(t) : t();
	}
	return a;
}
var r0 = (e, t, n, r, i, a) => function(e, t, n, r, i) {
	return n0((n) => {
		let r = e.getValue(n);
		if (!r) {
			let i = t[n], a = function(e) {
				let t = Array.isArray(e) ? e[0] : void 0;
				return t === null ? void 0 : t;
			}(i) ?? e.readValue(n, i);
			process.env.NODE_ENV !== "production" && N(a !== void 0, `"${n}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value"), r = e.getValue(n, a);
		}
		return r;
	}, t, n, r, i);
}(e.node(t), n, r, i, a), 
// node_modules/motion-dom/dist/es/render/store.mjs
i0 = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function a0(e) {
	return ot(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/scope/active.mjs
var o0 = {}, 
// node_modules/motion-dom/dist/es/projection/geometry/models.mjs
s0 = () => ({
	min: 0,
	max: 0
}), 
// node_modules/motion-dom/dist/es/node/MotionNode.mjs
c0 = {}, l0 = /* @__PURE__ */ new Map(), u0 = class {
	constructor(e = z.render, t) {
		this.step = e, this.isSync = t, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = function(e) {
			let t = l0.get(e);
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
				l0.set(e, t = n);
			}
			return t;
		}(e);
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
				i && L.isProcessing ? n?.(t) : (r[e] = t, a?.call(this, e), n && this.schedule(n));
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
		return !n && t !== void 0 && (n = f_(t ?? this.getDefaultValue?.(e), { owner: this }), this.addValue(e, n)), n;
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
		return {
			x: s0(),
			y: s0()
		};
	}
	getProps() {
		return c0;
	}
};
// node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
function d0(e, { step: t, sync: n, nodes: r, ...i } = {}) {
	let a = /* @__PURE__ */ new WeakMap(), o = (t) => {
		let n = r?.get(t);
		return n?.bind === e ? n : a.get(t);
	}, s = (s) => {
		let c = o(s);
		return c || (c = new u0(t, n), c.current = s, c.bind = e, c.read = i.read, (r && !r.has(s) ? r : a).set(s, c)), c;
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
var f0 = (e, t, n) => {
	let r = e.shared ||= {};
	return r[t] || ((r[t] = n()).shared = !0), r[t];
}, p0 = {
	cx: V,
	cy: V,
	r: V,
	rx: V,
	ry: V
}, m0 = (e, t) => dm(e.latestValues[t], mm[t] || p0[t]), h0 = {}, g0 = (e, t, n) => {
	let r = f0(t, "transform", () => {
		let n = [], r = t.scheduleRender ? void 0 : n, { style: i } = e, a = e.ownerSVGElement !== void 0 && e.tagName !== "svg", o = () => {
			cc.get(e)?.check();
			let { latestValues: s } = t;
			if (s.transform) return;
			let { transformTemplate: c } = t.getProps(), l = th(s, c ? {} : h0, c, r), u = l === "none" && i.transform && i.transform !== "none" && n.some((e) => t.values?.get(e)?.isAnimating());
			i.transform = u ? "translateX(0px)" : l, u && t.schedule?.(o), a && (i.transformOrigin ||= "50% 50%", i.transformBox ||= s.transformBox || t.getProps().style?.transformBox || "fill-box");
		};
		return o.keys = n, o;
	}), { keys: i } = r, a = n ? Z.indexOf(n) : -1;
	if (a >= 0 && !i.includes(n)) {
		let e = i.length;
		for (; e && Z.indexOf(i[e - 1]) > a;) e--;
		i.splice(e, 0, n);
	}
	return r;
}, _0 = (e, t, n) => Q.has(n) ? g0(e, t, n) : n.startsWith("origin") ? f0(t, "origin", () => () => {
	e.style.transformOrigin = `${m0(t, "originX") ?? "50%"} ${m0(t, "originY") ?? "50%"} ${m0(t, "originZ") ?? 0}`;
}) : ev(e, t, n), ev = (e, t, n) => {
	let r = ih.has(n);
	return () => {
		if (!r) {
			let r = t.values?.get(n);
			r?.isAnimating() && lc.mark?.(e, r);
		}
		er(e, n, m0(t, n));
	};
}, tv = (e, t, n, r) => t.set(n, r, _0(e, t, n)), nv = (e) => ot(e) && "offsetHeight" in e && !("ownerSVGElement" in e) || a0(e), rv = (e, t) => {
	if (Q.has(t)) return hf && e === gf || (gf = e, _f = getComputedStyle(e).transform || "none"), mf(_f, t);
	let n = getComputedStyle(e), r = _n(t) ? n.getPropertyValue(t) : n[t];
	return typeof r == "string" && r.trim() || 0;
}, iv = /*@__PURE__*/ d0(tv, { nodes: i0 });
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function av(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ov = [
	"transform",
	"opacity",
	"clipPath",
	"filter",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
], sv = (e, { latestValues: t }, n, r = n) => {
	let i = (
	// node_modules/motion-dom/dist/es/effects/attr/index.mjs
	function(e, t) {
		if (!(t in e)) return !1;
		let n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
		return n && typeof n.set == "function";
	})(e, r);
	!i && (r.startsWith("data") || r.startsWith("aria")) && (r = av(r));
	let a = mm[n] || mm[r];
	return i ? () => {
		e[r] = dm(t[n], mm[n]);
	} : () => {
		let i = dm(t[n], a);
		i == null ? e.removeAttribute(r) : e.setAttribute(r, String(i));
	};
}, cv = (e, t, n) => {
	let { latestValues: r } = t;
	return n.startsWith("path") && !Q.has(n) ? n === "pathOffset" ? () => {
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-r.pathOffset}`);
	} : f0(t, "dash", () => () => {
		let { pathLength: t = 1, pathSpacing: n } = r;
		e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${t} ${n ?? 1 - Number(t)}`);
	}) : n.startsWith("attr") ? sv(e, t, n, fv(n)) : n === "d" ? () => {
		let t = r.d?.replace(/path\(|["')]/g, "");
		t === void 0 ? e.removeAttribute(n) : e.setAttribute(n, t);
	} : (Q.has(n) || n.startsWith("origin") || _n(n) || n in e.style && (n !== "offset" || e.tagName !== "stop") ? _0 : sv)(e, t, n);
}, lv = (e, t, n, r) => t.set(n, r, cv(e, t, n)), uv = (e, t) => Q.has(t) ? mm[t]?.default || 0 : _n(t) || ov.includes(t) ? rv(e, t) || e.getAttribute(av(t)) || 0 : (t = fv(t), e.getAttribute(av(t)) ?? e.getAttribute(t) ?? void 0), dv = /*@__PURE__*/ d0(lv, { nodes: i0 });
function fv(e) {
	return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function pv({ top: e, left: t, right: n, bottom: r }) {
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
var mv = (Object.assign(iv, {
	test: nv,
	read: rv
}), Object.assign(dv, {
	test: a0,
	read: uv
}), [iv, dv]);
function hv() {
	return (
	// node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs
	function(e, t) {
		return pv(function(e, t) {
			return e;
		}(e.getBoundingClientRect(), t));
	})(this.current);
}
function gv(e) {
	let t = mv[+!!a0(e)], n = i0.get(e) || t.node(e);
	return n.KeyframeResolver || (n.KeyframeResolver = h1, n.measureViewportBox = hv, n.read ||= t.read), n;
}
function _v(e, t, n, r = gv(e), i) {
	return o0.current?.track(e), n0((e) => r.getValue(e, null), t, n, r, i);
}
// node_modules/motion-dom/dist/es/effects/prop/index.mjs
var ey = /*@__PURE__*/ d0((e, t, n, r) => t.set(n, r, (t = r.get()) => {
	e[n] = t;
}), {
	test: (e) => ot(e),
	read: (e, t) => {
		let n = e[t];
		return typeof n == "string" || typeof n == "number" ? n : void 0;
	},
	sync: !0
});
// node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function ty(e, t, n) {
	i_();
	let r = u1(e) ? e : f_(e);
	return r.run(a1(void 0, "", r, t, n)), r.animation;
}
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function ny(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function ry(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && ny(t) ? (
	// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
	function(e, t, n) {
		if (e == null) return [];
		if (e instanceof EventTarget) return [e];
		if (typeof e == "string") {
			let r = t ? t.current : o0.current?.root || document, i = n?.[e] ?? r.querySelectorAll(e);
			return i ? Array.from(i) : [];
		}
		return Array.from(e).filter((e) => e != null);
	})(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function iy(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function ay(e, t) {
	if (t.has(e)) return t.get(e);
	let [, n, r] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
	return t.has(n) ? Math.max(0, t.get(n) + parseFloat(r)) : void 0;
}
function oy(e, t, n, r, i, a) {
	let o = sy.get(e);
	if (o === void 0) {
		o = -1e400;
		for (let { at: t } of e) t > o && (o = t);
	}
	o > i && (
	// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
	function(e, t, n) {
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			i.at > t && i.at < n && (nt(e, i), r--);
		}
	})(e, i, a);
	for (let s = 0; s < t.length; s++) {
		let c = go(i, a, r[s]);
		c > o && (o = c), e.push({
			value: t[s],
			at: c,
			easing: /* @__PURE__ */ dn(n, s)
		});
	}
	sy.set(e, o);
}
var sy = /* @__PURE__ */ new WeakMap();
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function cy(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function ly(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var uy = "easeInOut", dy = 20;
function fy(e, { defaultTransition: t = {}, ...n } = {}, r, i, a) {
	let o = t.duration || .3, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 0, m = (e, n) => {
		let a = n, s = (e) => typeof e == "number" ? n + e : function(e, t, n, r) {
			return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ay(t, r) ?? e;
		}(f, e, d, u);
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
				let c = hy(e), { delay: l = 0, times: u = hs(c), type: d = t.type || "keyframes", repeat: m, repeatType: h, repeatDelay: g = 0, ..._ } = n, { ease: v = t.ease || "easeOut", duration: b } = n;
				r.mixer ||= n.mixer;
				let x = typeof l == "function" ? l(a, s) : l, S = c.length, C = o_(d) ? d : i?.[d || "keyframes"];
				if (S <= 2 && C) {
					let e = 100;
					if (S === 2 && e2(c)) {
						let t = c[1] - c[0];
						e = Math.abs(t);
					}
					let n = {
						...t,
						..._
					};
					b !== void 0 && (n.duration = /* @__PURE__ */ F(b));
					let r = or(n, e, C);
					v = r.ease, b = r.duration;
				}
				b ??= o;
				let w = f + x;
				u.length === 1 && u[0] === 0 && (u[1] = 1);
				let T = u.length - c.length;
				if (T > 0 && g1(u, T), c.length === 1 && c.unshift(null), m && typeof process < "u" && process.env.NODE_ENV !== "production" && M(m < dy, `Sequence segments can't repeat ${m} times — ignoring repeat option. Use a value below ${dy} or apply repeat at the sequence level instead.`), m && m < dy) {
					let e = b > 0 ? g / b : 0;
					b = iy(b, m, g);
					let t = [...c], n = [...u];
					v = Array.isArray(v) ? [...v] : [v];
					let r = [...v], i = h === "reverse" || h === "mirror", a = t, o = r;
					i && (a = [...t].reverse(), h === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ gt(e) : e)));
					for (let s = 0; s < m; s++) {
						let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
						e > 0 && (c.push(c[c.length - 1]), u.push(p), v.push("linear")), c.push(...d);
						for (let e = 0; e < d.length; e++) u.push(n[e] + p), v.push(e === 0 ? "linear" : /* @__PURE__ */ dn(f, e - 1));
					}
					cy(u, m, e);
				}
				let E = w + b;
				oy(r, c, v, u, w, E), y = Math.max(x + b, y), p = Math.max(E, p);
			};
			if (u1(g)) {
				let e = py(g, c);
				b(_, v, my("default", e));
			} else {
				let e = ry(g, _, r, l), t = e.length;
				for (let n = 0; n < t; n++) {
					_ = _, v = v;
					let r = py(e[n], c);
					for (let e in _) b(_[e], gy(v, e), my(e, r), n, t);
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
			a.sort(ly);
			let o = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				o.push(n), c.push(/* @__PURE__ */ lt(0, p, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), o.unshift(o[0]), l.unshift(uy)), c[c.length - 1] !== 1 && (c.push(1), o.push(null)), s.has(r) || s.set(r, {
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
function py(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function my(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function hy(e) {
	return Array.isArray(e) ? e : [e];
}
function gy(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var _y = (e) => typeof e == "number", e2 = (e) => e.every(_y);
function t2(e, t, n, r, i) {
	let a = [];
	if (u1(e) || typeof e == "number" || typeof e == "string" && !ny(t)) a.push(ty(e, ny(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return a;
		let o = ry(e, t, r), s = o.length, c = i || {};
		process.env.NODE_ENV !== "production" && N(!!s, "No valid elements provided.", "no-valid-elements");
		for (let e = 0; e < s; e++) {
			let r = o[e], i = typeof n?.delay == "function" ? {
				...n,
				delay: n.delay(e, s)
			} : n;
			r instanceof Element ? a.push(..._v(r, t, i, void 0, c)) : a.push(...r0(t0(r) ?? ey, r, t, i, void 0, c));
		}
		i || c.animation?.start();
	}
	return a;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function n2(e, t, n, r) {
	let i = [], a = fy(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = f_(0);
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
	}), t, n, { spring: fi }, r), o = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion, s = {};
	return a.forEach(({ keyframes: e, transition: t }, n) => {
		i.push(...t2(n, e, {
			...t,
			reduceMotion: o
		}, void 0, s));
	}), s.animation?.start(), i;
}
// node_modules/framer-motion/dist/es/animation/timeline/index.mjs
var r2 = 0;
function i2({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: r = 0 }, i, a, o) {
	let s = i + t, c = o === void 0;
	if (c) {
		let t = Math.max(0, a - r);
		o = s && t > 0 ? Math.min(e, Math.ceil(t / s - 1e-9) - 1) : 0, a = Math.min(t - o * s, i);
	}
	return n !== "loop" && o % 2 && (a = i - a), [o, c ? a : r + o * s + a];
}
var a2 = (e, t) => t === void 0 ? e : {
	name: e,
	at: t
};
function o2(e) {
	e.pause(), e.time = 0, e.stop();
}
var s2 = class e {
	constructor(e = [], t = {}, n) {
		this.options = t, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = o0.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
			this.flush(), this.group?.stop();
		}, i_(), this.isPaused = t.autoplay === !1, this.newFinished(), e.forEach((e) => this.add(e)), n ? (this.isDirty = !1, this.isWrapped = !0, this.group = new tt(n), this.watch()) : (this.invalidate(), this.flush());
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
				name: "_m" + r2++,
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
				name: "_m" + r2++,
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
		let t = this.resolve(e), n = this.iterationDuration, r = this.time, [i] = i2(this.options, n, r), a = i2(this.options, n, t, i)[1], o = Math.abs(this.speed);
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
		return um(), this.flush(), this.scrollTimeline = e, this.detachScroll = this.group?.attachTimeline(e), () => {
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
		this.group &&= (o2(this.group), void 0), this.isDirty = !1, this.parent = e;
	}
	build() {
		let e = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
		this.isDirty = !1, this.isWrapped = !1;
		let t = this.group, n = 0;
		t && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), t.cancel()) : (n = t.animations.length ? t.time : 0, o2(t)), this.isRebuilding = !1);
		let { defaultTransition: r, onComplete: i, onUpdate: a, onRepeat: o, onReverseComplete: s, autoplay: c, scope: l, ...u } = this.options, d = {};
		l?.reduceMotion !== void 0 && (d.reduceMotion = l.reduceMotion), l?.skipAnimations !== void 0 && (d.skipAnimations = l.skipAnimations), Object.assign(d, u);
		let f = /* @__PURE__ */ new Map(), p = {}, m = o0.current, h;
		o0.current = this.motionScope;
		try {
			h = n2(this.toSequence(f), {
				defaultTransition: r,
				...d
			}, l, p);
		} finally {
			o0.current = m;
		}
		let g = p.labels, _ = d.duration ?? p.duration, v = p.duration ? _ / p.duration : 1;
		if (g.forEach((e, t) => g.set(t, e * v)), this.markers = [], f.forEach((e, t) => {
			e.time = g.get(t), g.delete(t), _ = Math.max(_, e.time), this.markers.push(e);
		}), this.markers.sort((e, t) => e.time - t.time), this.labels = g, this.totalDuration = _, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || a || o) {
			let e = this.clock = f_(0);
			e.on("change", (t) => e === this.clock && this.onClock(t)), h.unshift(this.clockAnimation = ty(e, [0, _], {
				...d,
				duration: _,
				ease: "linear"
			}));
		}
		let y = this.group = new tt(h), { delay: b = 0, repeat: x = 0, repeatDelay: S = 0 } = this.options, [C, w] = i2(this.options, e, n);
		n > b && (n = i2(this.options, _, Math.min(w, _), C)[1]), this.isDone && n < b + (x + 1) * (_ + S) - S && this.newFinished(), this.scrollTimeline ? this.detachScroll = y.attachTimeline(this.scrollTimeline) : (y.speed = this.playbackSpeed, this.isPaused && y.pause(), n && (y.time = n)), this.repeatIndex = this.currentRepeat(), this.prevTime = n || -1, this.watch();
	}
	toSequence(t) {
		return this.entries.map(({ item: n, at: r, marker: i }) => i ? (t.set(i.name, i), a2(i.name, r)) : n instanceof e ? {
			sequence: n.toSequence(t),
			at: r
		} : typeof n == "string" ? a2(n, r) : r === void 0 ? n : Array.isArray(n) ? function(e, t) {
			let n = [...e], r = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
			return n[r] = {
				...n[r],
				at: t
			}, n;
		}(n, r) : {
			...n,
			at: r
		});
	}
	resolve(e) {
		return this.flush(), typeof e == "number" ? e : ay(e, this.labels) ?? this.time;
	}
	currentRepeat() {
		return i2(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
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
		let n = t > e, r = (r) => n ? r > e && r <= t : r < e && r >= t;
		this.stopAt !== void 0 && r(this.stopAt) && (t = this.stopAt);
		let i = n ? this.markers : [...this.markers].reverse();
		for (let e of i) if (r(e.time) && (e.callback?.(n ? 1 : -1), e.pause)) return this.pauseAt(e.time);
		if (this.stopAt !== void 0 && r(this.stopAt)) return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
	}
	pauseAt(e) {
		return this.pause(), this.time = i2(this.options, this.totalDuration, e, this.repeatIndex)[1], !0;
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
			t?.(), e && nt(e.animations, this);
		});
	}
}, c2 = /* @__PURE__ */ Object.assign(/* @__PURE__ */ function(e = {}) {
	let { scope: t, reduceMotion: n, skipAnimations: r } = e;
	return function(e, i, a) {
		let o = o0.current?.transition, s = {}, c;
		if (n !== void 0 && (s.reduceMotion = n), r !== void 0 && (s.skipAnimations = r), Array.isArray(e) && e.some((e) => Array.isArray(e) || e?.sequence)) {
			let r = {
				...s,
				...i,
				scope: t
			};
			o && (r.defaultTransition = {
				...o,
				...r.defaultTransition
			}), r.reduceMotion = i?.reduceMotion ?? r.defaultTransition?.reduceMotion ?? n, c = new s2(e, r);
		} else {
			let { onComplete: n, ...r } = a || {}, l = {
				...s,
				...o,
				...r
			}, { onUpdate: u } = r;
			c = new s2([typeof e == "number" || typeof e == "string" && (typeof i == "string" || Array.isArray(i)) ? [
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
			}, t2(e, i, l, t));
		}
		return c;
	};
}(), {
	addEffect: function(e) {
		process.env.NODE_ENV !== "production" && N(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), e0(e), _1.unshift(e);
	},
	removeEffect: e0
}), 
// src/ts/Tw.ts
l2 = class {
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
		return this.#d = c2(e, this.#t, {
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
}, 
// src/ts/ScriptMng.ts
u2 = {
	width: /(?:^|;)\s*width\s*:\s*([\d.]+)px/i,
	height: /(?:^|;)\s*height\s*:\s*([\d.]+)px/i
};
function d2(e, t) {
	let n = e?.match(u2[t]);
	return n ? Number(n[1]) : void 0;
}
var f2 = /\.(?:mp4|webm)$/i;
function p2(e) {
	return {
		isSheet: e.endsWith(".json"),
		isMovie: f2.test(e)
	};
}
function m2(e) {
	let t = Object.create(null);
	for (let n of JSON.parse(e).aPage[0]) t[n.nm] = n.cls;
	return t;
}
var h2 = class e {
	sys;
	#e;
	constructor(e) {
		this.sys = e, this.#S = new ue(e, ""), this.#z = new ie((t, n) => e.cfg.searchPath(t, n), (t, n) => e.fetch(t, n), (t, n) => e.dec(t, n), (t) => e.decAB(t), e.crypto, (e) => this.#S.getFile(e), {
			isRsvKey: (e) => this.hasEvent(e),
			onNative: () => this.cancelAuto()
		}), this.#e = document.createElement("span"), this.#e.hidden = !0, this.#e.textContent = "", this.#e.style.cssText = `	z-index: ${String(2 ** 53 - 1)};
			position: absolute; left: 0; top: 0;
			color: black;
			background-color: rgba(255, 255, 255, 0.7);`, document.body.appendChild(this.#e), this.#t.trace = (e) => this.#Ut(e), this.#t.log = (e) => this.#Gt(e, this.#r?.fn ?? "", this.#r?.lineNum ?? NaN);
	}
	destroy() {
		this.#L = !0, ++this.#wt, this.#s.abort(), this.cancelAuto(), this.#S.destroy(), clearTimeout(this.#ve), clearTimeout(this.#we), clearTimeout(this.#ke), this.#Ye(() => !0);
		for (let { tw: e } of Object.values(this.#Me)) e.kill();
		for (let { tw: e } of Object.values(this.#it)) e.kill();
		this.#H.stopAll(), this.#se = void 0, this.#e.remove(), this.#B.destroy(), g.clear(), this.#z.clearDomLsn();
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
	async #o(e) {
		let t = await this.#P(e);
		if (this.#r) this.#r.switchScript(t);
		else {
			let e = this.#r = new ht(t);
			this.#h(e);
			let { init: n, debug: r, save_ns: i } = this.sys.cfg.oCfg;
			e.setCfgInit(n, i), e.setDebugLog(r), r.variable && sessionStorage.clear(), this.#c(), e.defSetTrigger("sys:sn.sound.global_volume", (e) => {
				this.#H.setGlobalVol(Number(e)), this.#W();
			}), e.defSetTriggerSoundVol((t, n) => {
				let r = Number(e.getVal(`save:const.sn.sound.${t}.volume`) ?? 1);
				this.#ot(t, r * Number(n));
			}), e.defSetTrigger("sys:sn.sound.movie_volume", () => this.#W()), e.defSetTrigger("save:sn.userFnTail", (e) => {
				let t = String(e);
				if (t.includes("@")) throw "この変数では文字「@」は禁止です";
				this.sys.cfg.userFnTail = t;
			}), await this.#w(e), de(this.sys.cfg);
		}
		this.go = () => {
			this.#mt && this.#ht > 0 || this.#Z();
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
		return clearTimeout(this.#l[e]), this.#L ? !1 : this.#J || this.#ne || this.#R || this.#se && !this.#se.bypassOnCall ? (this.#l[e] = setTimeout(() => this.#d(e), 100), !1) : this.fireEvent(e);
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
				this.sys.outputFile(this.sys.path_downloads + a + ".htm", `<!doctype html><html><head><meta charset=utf-8><title>${a}</title>
<h1>${a}</h1>
${i.replaceAll(/(<\/?ruby>)/g, "\n$1\n").replaceAll(/<(br|\/span)>/g, "<$1>\n")}`);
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
				let t = T(e) ? (() => {
					let t = m(e.src);
					return {
						w: t?.w ?? 0,
						h: t?.h ?? 0
					};
				})() : w(e) ? {
					w: d2(e.style, "width") ?? u.stageW,
					h: d2(e.style, "height") ?? u.stageH
				} : {
					w: 0,
					h: 0
				}, n = (e = 0, t, n) => e ? e - (t ? .5 : +!!n) : 0, r = (e.left ?? 0) + n(e.flip_x, e.align_x === "center", e.align_x === "right" || e.s_right !== void 0) * (e.width ?? t.w), i = (e.top ?? 0) + n(e.flip_y, e.align_y === "middle", e.align_y === "bottom" || e.s_bottom !== void 0) * (e.height ?? t.h);
				return {
					visible: e.visible !== !1,
					alpha: e.alpha ?? 1,
					x: r,
					y: i,
					left: r,
					top: i,
					width: e.width ?? t.w,
					height: e.height ?? t.h
				};
			}, r = {};
			for (let i of e) r[i.nm] = {
				fore: n(i),
				back: n(t.find((e) => e.nm === i.nm))
			};
			return JSON.stringify(r);
		});
	}
	#g = new E(() => this.sys.cfg.oCfg.log.max_len);
	#_;
	#v = [];
	#y = !1;
	#b() {
		this.$fncs.setReadBack(this.#g.isPaging || this.#y), this.$fncs.setStyPaging(String(this.#r?.getVal("save:const.sn.styPaging") ?? "") || "color: yellow; text-shadow: 1px 1px 0 #000, -1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;");
	}
	page(e) {
		this.#J || this.#ne || (this.#ee = !0, this.#x(e).catch(this.#i));
	}
	async #x(e) {
		this.#te = !0;
		let t = this.#r;
		if (!t) this.#oe();
		else {
			try {
				let n = this.#g.move(e);
				if (!n) {
					this.#b(), this.#oe();
					return;
				}
				this.#y = !0, this.#b();
				let r = this.sys.crypto ? await this.#Ct(n.mark.sPages, "page", !0) : n.mark.sPages;
				if (this.#L) return;
				t.restoreMarkPart({
					...n.mark,
					hLayCls: m2(r)
				}), this.$fncs.setAutowc(t.nowAutowc()), t.clearOnResume = n.clearOnResume, this.#Tt(r), this.#B.setPageState(this.$fncs.getForeIdx(), !1), this.#B.playback(n.mark.hPlgLay, []), this.#Q = !1, this.#_ = void 0, t.switchScript(await this.#P(n.fn), "", n.idx);
			} catch (e) {
				this.#y = !1, this.#oe(), t.halt(), this.#$(), this.myTrace(`[page] ${String(e)}`, "ET");
				return;
			}
			this.#oe(), this.#Z();
		}
	}
	#S;
	#C = !0;
	async #w(e) {
		this.#S = new ue(this.sys, this.sys.cfg.oCfg.save_ns);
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
			hPlgLay: this.#B.record(this.#ye ? {
				aLayNm: this.#be,
				oldForeIdx: this.$fncs.getForeIdx()
			} : void 0),
			json: e
		};
	}
	#N;
	async #P(e) {
		try {
			return this.#n[e] ??= new tn(e, await this.#Ht(e), this.#I());
		} catch (e) {
			throw this.#Q = !0, e;
		}
	}
	#F;
	#I() {
		if (this.#F) return this.#F;
		let e = this.#F = new i(this.sys.cfg);
		return e.setEscape(this.sys.cfg.oCfg.init.escape), nn(this.sys.cfg.oCfg.init.escape), e;
	}
	go() {}
	#L = !1;
	resumePlg() {
		this.#L || (this.#ee = !1, this.#Z());
	}
	navigateTo(e) {
		try {
			this.sys.openURL(e);
		} catch (e) {
			this.myTrace(`[navigate_to] ${String(e)}`, "E");
		}
	}
	jumpToLabelAndGo(e, t, n = "", r) {
		this.#te || this.#ne || this.#J || (this.#r?.setValNochk("tmp:sn.eventArg", r ?? ""), this.#r?.setValNochk("tmp:sn.eventLabel", e), this.#X(e, t, n).catch(this.#i));
	}
	#R = !1;
	hoverCall(e, t = "") {
		let n = this.#r;
		n && e && (this.#R || this.#mt || this.#ee || this.#ne || this.#q || this.#se && !this.#se.bypassOnCall || (this.#R = !0, n.setValNochk("tmp:sn.eventArg", ""), n.setValNochk("tmp:sn.eventLabel", e), this.#X(e, !0, t).catch(this.#i).finally(() => {
			this.#R = !1;
		})));
	}
	#z;
	attachFrameBox(e) {
		this.#z.attachBox(e);
	}
	#B = new ae();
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
	#H = new ge((e, t) => this.myTrace(e, t), (e, t) => this.sys.fetch(e, t), (e) => this.sys.decAB(e));
	unlockAudio() {
		this.#H.unlock();
	}
	needClick2Play() {
		return this.#H.needClick2Play();
	}
	playButtonSe(e, t) {
		if (!e) return;
		let n = this.#Ft("button", e);
		if (!n) return;
		let r = Number(this.#r?.getVal(`sys:const.sn.sound.${t}.volume`) ?? 1);
		this.#H.play(t, n, {
			loop: !1,
			volume: r,
			speed: 1,
			pan: 0,
			start_ms: 0,
			end_ms: pe,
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
		return !this.#r?.isInHalt && this.#g.isPaging && this.#v.length > 0 && !this.#v.includes(e);
	}
	isUrlEvent(e) {
		return this.hasEvent(e) && !!this.#r?.getEvent(e)?.url;
	}
	fireEvent(e) {
		let t = this.#r;
		if (this.#ne) return !0;
		if (!t || this.#te || this.#K(e)) return !1;
		let n = this.#J ? t.getEvent(e) : void 0;
		if (n) return n.url && this.navigateTo(n.url), !0;
		let r = t.beginEvent(e);
		return r ? (r.url ? this.navigateTo(r.url) : this.jumpToLabelAndGo(r.label, r.call, r.fn, r.arg), !0) : !1;
	}
	#q = !1;
	get #J() {
		return this.#mt || this.#ee || this.#q || this.#se !== void 0 && this.#se === this.#Y;
	}
	#Y;
	async #X(e, t, n) {
		let r = this.#r;
		if (!r) return;
		let i = this.#se, a = !(i && !i.bypassOnCall && !i.canskip);
		try {
			if (n && (n !== r.fn || !e)) {
				this.#q = !0;
				let i;
				try {
					i = await this.#P(n);
				} finally {
					this.#q = !1;
				}
				if (t) r.callToScript(i, e, a, a);
				else {
					let t = n !== r.fn;
					r.switchScript(i, e), t && r.leaveHaltedCall();
				}
			} else t ? r.callToLabel(e, a, a) : r.jumpToLabel(e);
		} catch (e) {
			r.restoreRsvEvt(), r.halt(), this.#$(), this.myTrace(`[button]/[event] ジャンプ先エラー fn:${n || r.fn} ${String(e)}`, "ET");
			return;
		}
		this.#Q = !1, this.#se?.bypassOnCall ? this.#se = void 0 : this.#se && !this.#se.canskip && (this.#Y = this.#se), this.#Z(!0);
	}
	#Z(e = !1) {
		if (this.#ne) {
			this.#re = this.#re === !0 || e;
			return;
		}
		if (this.#q || this.#Q) return;
		let t = this.#se;
		t && !(e && t.bypassOnCall) ? t.canskip && t.skip() : this.#ee || this.#vt().catch(this.#i);
	}
	#Q = !1;
	#$() {
		this.#Q = !0, this.#ht = 0, this.cancelAuto(), this.$fncs.setWait(null), this.#Nt = void 0, this.#k(), this.#_ = void 0, this.#Zt(!0);
	}
	#ee = !1;
	#te = !1;
	#ne = !1;
	#re;
	async #ie() {
		for (this.#ne = !0; (this.#mt || this.#ee) && !this.#L;) await new Promise((e) => setTimeout(e, 20));
	}
	#ae() {
		this.#ne = !1;
		let e = this.#re;
		this.#re = void 0, e !== void 0 && this.#Z(e);
	}
	#oe() {
		this.#ee = !1, this.#te = !1;
	}
	#se;
	#ce(e) {
		e ? (e.canskip || (this.#ht = 0), this.#se = e, this.#Zt(!0)) : this.#ue();
	}
	#le = 0;
	#ue() {
		let e = this.#wt, t = this.#_t = this.#gt;
		++this.#le, setTimeout(() => {
			--this.#le, e === this.#wt && t === this.#gt && this.#Z();
		}, 0);
	}
	#de(e, t, n) {
		let r = this.#se;
		r?.kind === e && r.key === t && (this.#se = void 0, n ? this.#ue() : this.#Z());
	}
	#fe;
	#pe;
	isKeyRepeat = !1;
	#me = !1;
	get #he() {
		return this.#me || this.isKeyRepeat;
	}
	#ge(e, t) {
		clearTimeout(this.#fe), this.#pe = void 0, this.#me = e === "skip", this.$fncs.setSkipping(this.#me), this.$fncs.isTyping() ? this.#pe = {
			mode: e,
			msec: t
		} : this.#_e(e, t);
	}
	#_e(e, t) {
		this.#fe = setTimeout(() => {
			this.#fe = void 0, e === "skip" && this.$fncs.requestSkip(), this.#Z();
		}, t);
	}
	onTypingDone() {
		if (!this.#pe) return;
		let { mode: e, msec: t } = this.#pe;
		this.#pe = void 0, this.#_e(e, t);
	}
	get isAutoPending() {
		return this.#pe !== void 0 || this.#fe !== void 0;
	}
	cancelAuto() {
		clearTimeout(this.#fe), this.#fe = void 0, this.#pe = void 0, this.#me = !1, this.$fncs?.setSkipping(!1), this.#r?.cancelAutoSkip();
	}
	#ve;
	#ye = !1;
	#be = null;
	#xe(e, t) {
		clearTimeout(this.#ve), this.#ye = e > 0, this.#be = t, this.#ve = this.#ye ? setTimeout(() => this.#Se(), e) : void 0, this.#ye && this.#B.setPageState(this.$fncs.getForeIdx(), !0);
	}
	#Se(e = !1) {
		clearTimeout(this.#ve), this.#ve = void 0;
		let t = this.#ye;
		this.#ye = !1;
		let n = this.$fncs.getForeIdx();
		this.$fncs.finishTrans(), t && (e || this.#r?.finishTransTxt(), this.#B.finishTrans(this.#be, n, [])), this.#de("trans", void 0, !1);
	}
	#Ce(e) {
		this.#ce(this.#ye ? {
			kind: "trans",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => {
				this.#Se(), this.$fncs.requestSkip();
			}
		} : void 0);
	}
	#we;
	#Te = !1;
	#Ee(e) {
		clearTimeout(this.#we), this.#Te = !0, this.#we = setTimeout(() => this.#De(), e.msec), this.$fncs.startQuake({
			hmax: e.hmax,
			vmax: e.vmax
		});
	}
	#De() {
		clearTimeout(this.#we), this.#we = void 0, this.#Te = !1, this.$fncs.finishQuake(), this.#de("quake", void 0, !1);
	}
	#Oe(e) {
		this.#ce(this.#Te ? {
			kind: "quake",
			key: void 0,
			canskip: e,
			bypassOnCall: !1,
			skip: () => this.#De()
		} : void 0);
	}
	#ke;
	#Ae(e, t) {
		clearTimeout(this.#ke), this.#ke = setTimeout(() => this.#je(), Math.max(0, e)), this.#ce({
			kind: "wait",
			key: void 0,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#je()
		});
	}
	#je() {
		clearTimeout(this.#ke), this.#ke = void 0, this.#de("wait", void 0, !1);
	}
	#Me = Object.create(null);
	#Ne(t) {
		let n = this.$fncs.getLaySty(t.nm, t.page), { from: r, aTo: i, aPrp: a } = e.#Fe(t, (e) => {
			let t = n[e] ?? o[e];
			if (t === void 0) throw `[tsy] ${e} は [lay ${e}=…] で寸法を明示したレイヤにしか使えません`;
			return t;
		});
		for (let [e, o] of [["left", "flip_x"], ["top", "flip_y"]]) {
			let s = n[o], c = [t.hTo, ...t.aPath ?? []];
			s && c.some((t) => t[e] && !t[e].rel) && (r[o] = s, a.push(o), c.forEach((t, n) => {
				t[e] && (i[n][o] = t[e].rel ? s : 0);
			}));
		}
		let s = [t.hTo, ...t.aPath ?? []], c = (e) => a.includes(e) && s.some((t) => t[e] && !t[e].rel), l = c("left"), u = c("top"), d = l ? u ? "xy" : "x" : u ? "y" : void 0;
		this.#Ie(t, r, i, () => {
			let e = {};
			for (let t of a) Object.assign(e, { [t]: r[t] });
			this.$fncs.chgLay({
				nm: t.nm,
				page: t.page,
				sty: e,
				byTsy: !0,
				...d ? { reposition: d } : {}
			});
		}, t.backlay ? () => {
			let e = {};
			for (let t of a) Object.assign(e, { [t]: r[t] });
			this.$fncs.chgLay({
				nm: t.nm,
				page: t.page === "fore" ? "back" : "fore",
				sty: e,
				byTsy: !0,
				...d ? { reposition: d } : {}
			});
		} : void 0);
	}
	#Pe(t) {
		let n = this.#z.getSty(t.id), { from: r, aTo: i, aPrp: a } = e.#Fe(t, (e) => n[e] ?? 0);
		this.#Ie(t, r, i, () => {
			let e = {};
			for (let t of a) Object.assign(e, { [t]: r[t] });
			this.#At(this.#z.frame(t.id, e));
		});
	}
	static #Fe(e, t) {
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
	#Ie(e, t, n, r, i) {
		let a = e.t === "tsy" ? {
			nm: e.nm,
			page: e.page
		} : {};
		if (e.chain === e.tw_nm) throw `chain=${e.chain} に自分自身は指定できません`;
		let o = this.#Me[e.tw_nm];
		o?.tw.kill(), delete this.#Me[e.tw_nm];
		let s = o?.aNext ? { aNext: o.aNext } : {}, l = {};
		for (let e of n) Object.assign(l, e);
		let u = () => {
			Object.assign(t, l), r(), i?.();
		};
		if (e.msec <= 0 && e.delay <= 0) {
			u(), this.#Le(e.tw_nm);
			for (let e of o?.aNext ?? []) e.tw.start();
			return;
		}
		let d = c(e.ease), f = n.map((n) => {
			let i = new l2(t).to(n, e.msec).delay(e.delay).easing(d).repeat(e.repeat).yoyo(e.yoyo).onUpdate(r);
			return i.onStart(() => {
				let t = this.#Me[e.tw_nm]?.aNext;
				this.#Me[e.tw_nm] = {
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
			u(), this.#Le(e.tw_nm);
		}), this.#Me[e.tw_nm] = {
			end: u,
			tw: p,
			...a,
			...s
		}, !e.chain) {
			p.start();
			return;
		}
		let m = this.#Me[e.chain];
		if (!m) throw `${e.chain}は存在しない・または終了したトゥイーンです`;
		(m.aNext ??= []).push({
			tw_nm: e.tw_nm,
			tw: p
		});
	}
	#Le(e) {
		let { aNext: t } = this.#Me[e] ?? {};
		delete this.#Me[e];
		for (let e of t ?? []) e.tw.start();
		this.#de("tsy", e, !0);
	}
	#Re(e) {
		let t = this.#Me[e];
		t && (t.tw.kill(), t.end()), this.#Le(e);
	}
	#ze(e, t) {
		for (let [n, r] of Object.entries(this.#Me)) r.nm === void 0 || e && !e.includes(r.nm) || t !== "both" && r.page !== t || this.#Ve(n);
	}
	#Be() {
		for (let [e, t] of Object.entries(this.#Me)) t.nm === void 0 && this.#Ve(e);
	}
	#Ve(e) {
		let t = this.#Me[e];
		if (t) {
			t.tw.kill(), delete this.#Me[e];
			for (let e of t.aNext ?? []) this.#Me[e.tw_nm]?.tw === e.tw && this.#Ve(e.tw_nm);
		}
	}
	#He(e, t) {
		this.#ce(this.#Me[e] ? {
			kind: "tsy",
			key: e,
			canskip: t,
			bypassOnCall: !0,
			skip: () => this.#Re(e)
		} : void 0);
	}
	#Ue = [];
	#We = 0;
	#Ge(e) {
		if (e.fx.time <= 0) return;
		let t = ++this.#We, n = setTimeout(() => this.#qe(t), e.fx.time);
		this.#Ue.push({
			id: t,
			timer: n,
			endAt: Date.now() + e.fx.time,
			paused: null,
			aLayNm: e.aLayNm,
			page: e.page,
			name: e.fx.name
		});
	}
	#Ke(e, t) {
		let n = Date.now();
		for (let r of this.#Ue) if (e(r)) {
			if (t) {
				if (r.paused) continue;
				clearTimeout(r.timer), r.paused = { remainMs: Math.max(0, r.endAt - n) };
			} else {
				if (!r.paused) continue;
				let { remainMs: e } = r.paused;
				r.paused = null, r.endAt = n + e, r.timer = setTimeout(() => this.#qe(r.id), e);
			}
		}
	}
	#qe(e) {
		let t = this.#Ue.findIndex((t) => t.id === e);
		if (t >= 0) {
			let e = this.#Ue[t];
			clearTimeout(e.timer), this.#Ue.splice(t, 1), this.#Je(e);
		}
		let n = this.#se, r = n?.kind === "fx" ? n.key : void 0;
		r && (r.delete(e), r.size > 0 || this.#de("fx", r, !0));
	}
	#Je(e) {
		this.$fncs.chgFx({
			aLayNm: e.aLayNm ? [...e.aLayNm] : null,
			page: e.page,
			mode: "done",
			names: e.name ? [e.name] : null
		});
	}
	#Ye(e) {
		for (let t = this.#Ue.length; --t >= 0;) {
			let n = this.#Ue[t];
			e(n) && (clearTimeout(n.timer), this.#Ue.splice(t, 1));
		}
	}
	#Xe(t, n, r) {
		let i = this.#Ue.filter((r) => e.#Ze(r, t, n));
		this.#ce(i.length === 0 ? void 0 : {
			kind: "fx",
			key: new Set(i.map((e) => e.id)),
			canskip: r,
			bypassOnCall: !0,
			skip: () => this.#Qe()
		});
	}
	static #Ze(e, t, n) {
		return !(n && (!e.name || !n.includes(e.name)) || t && e.aLayNm && !e.aLayNm.some((e) => t.includes(e)));
	}
	#Qe() {
		let e = this.#se, t = e?.kind === "fx" ? e.key : void 0;
		if (t) {
			for (let e of t) {
				let t = this.#Ue.findIndex((t) => t.id === e);
				if (t >= 0) {
					let e = this.#Ue[t];
					clearTimeout(e.timer), this.#Ue.splice(t, 1), this.#Je(e);
				}
			}
			this.#de("fx", t, !1);
		}
	}
	async #$e(e) {
		let t = e.buf === "BGM" ? "playbgm" : "playse", n = this.#Ft(t, e.fn);
		if (!n) return;
		let r = this.#it[e.buf]?.act.stop === !0;
		r && this.#st(e.buf);
		let i = this.#H.play(e.buf, n, e, (e) => {
			this.#r?.setValNochk(`tmp:const.sn.sound.${e}.playing`, !1), this.#et();
		});
		r && this.#H.setVol(e.buf, e.volume), this.#et(), this.#r?.setValNochk(`tmp:const.sn.sound.${e.buf}.playing`, !0), await i;
	}
	#et() {
		let e = this.#H.bufs().includes("VOICE") ? Number(this.#r?.getVal("sys:sn.sound.BGM.vol_mul_talking") ?? 1) : 1;
		this.#H.setDuck(e >= 0 && e <= 1 ? e : e < 0 ? 0 : 1);
	}
	#tt(e) {
		let t;
		try {
			t = JSON.parse(String(e.getVal("save:const.sn.loopPlaying") ?? "{}"));
		} catch {
			t = {};
		}
		for (let e of Object.keys(this.#it)) this.#st(e);
		for (let e of this.#H.bufs()) e in t || this.#H.stop(e);
		for (let [n, r] of Object.entries(t)) {
			if (!r) continue;
			let t = `const.sn.sound.${n}.`, i = Number(e.getVal(`save:${t}volume`) ?? 1), a = Number(e.getVal(`sys:${t}volume`) ?? 1);
			this.#$e({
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
			}).catch(this.#i), this.#H.setVol(n, i * a);
		}
	}
	async #nt(e) {
		try {
			await this.#$e(e);
		} catch (t) {
			this.#ee = !1, this.myTrace(`[playse] エラー fn:${e.fn} ${String(t)}`, "E");
			return;
		}
		this.#ee = !1, this.#Z();
	}
	#rt(e, t, n) {
		this.#H.waitEnd(e, () => this.#de("snd", e, !1)) ? this.#ce({
			kind: "snd",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				this.#se = void 0, this.#H.cancelWaitEnd(e), n && this.#H.stop(e), this.#Z();
			}
		}) : this.#ce(void 0);
	}
	#it = Object.create(null);
	#at(e) {
		this.#it[e.buf]?.tw.kill(), delete this.#it[e.buf];
		let t = this.#H.gainNode(e.buf), n = () => {
			this.#H.gainNode(e.buf) === t && (this.#H.setVol(e.buf, e.volume), e.stop && (this.#H.stop(e.buf), e.gen !== void 0 && this.#r?.forgetFadeOut(e.buf, e.gen)));
		};
		if (!t || e.msec <= 0 && e.delay <= 0) {
			n(), this.#ct(e.buf);
			return;
		}
		let r = new l2(t.gain).to({ value: e.volume }, e.msec).delay(e.delay).onComplete(() => {
			n(), this.#ct(e.buf);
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
		this.#it[e]?.tw.kill(), this.#ct(e);
	}
	#ct(e) {
		delete this.#it[e], this.#de("fade", e, !0);
	}
	#lt(e, t) {
		this.#ce(this.#it[e] ? {
			kind: "fade",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => this.#ut(e)
		} : void 0);
	}
	#ut(e) {
		let t = this.#it[e];
		t && (t.tw.kill(), t.end()), this.#ct(e);
	}
	#dt(e) {
		return this.#U?.querySelector(`video[data-fn="${CSS.escape(e)}"]`) ?? void 0;
	}
	#ft(e, t, n) {
		let r = this.#dt(e);
		if (r && (r.loop || r.ended)) {
			r.ended && n && this.#pt(r), this.#Z();
			return;
		}
		r?.paused && r.play().catch(() => {});
		let i = {
			kind: "video",
			key: e,
			canskip: t,
			bypassOnCall: !1,
			skip: () => {
				if (this.#se = void 0, n) {
					let t = this.#dt(e);
					t && this.#pt(t);
				}
				this.#Z();
			}
		};
		this.#ce(i);
		let a = !!r, o = 30, s = () => {
			if (this.#se !== i) return;
			let t = this.#dt(e);
			!t && !a && o > 0 ? (--o, requestAnimationFrame(s)) : !t || t.loop || t.ended || t.error ? (t?.ended && n && this.#pt(t), this.#de("video", e, !1)) : (a = !0, t.paused && t.play().catch(() => {}), requestAnimationFrame(s));
		};
		requestAnimationFrame(s);
	}
	#pt(e) {
		if (e.pause(), Number.isFinite(e.duration)) {
			e.currentTime = e.duration;
			return;
		}
		let { src: t } = e;
		e.addEventListener("loadedmetadata", () => {
			e.src === t && Number.isFinite(e.duration) && (e.currentTime = e.duration);
		}, { once: !0 });
	}
	#mt = !1;
	#ht = 0;
	#gt = 0;
	#_t = 0;
	get isBusy() {
		return this.#mt || this.#ne;
	}
	async #vt() {
		let e = this.#r;
		if (!(!e || this.#L)) {
			if (this.#mt) ++this.#ht;
			else {
				++this.#gt, this.#mt = !0, this.#Zt(!1), e.isInHalt || (this.#_ ??= {
					...e.nowScrIdx(),
					mark: this.#M(),
					clearOnResume: e.clearOnResume
				});
				try {
					for (;;) {
						this.$fncs.setWait(null), this.#Nt = void 0;
						let t = [];
						try {
							e.step(t);
						} catch (n) {
							this.#Bt(t), e.isHalted && this.#$(), this.myTrace(`シナリオ解析エラー fn:${e.fn} ${String(n)}`, "ET");
							return;
						}
						this.#Bt(t);
						let n = t.at(-1);
						if (n?.t === "waitTrans") {
							this.#Ce(n.canskip);
							return;
						}
						if (n?.t === "wait") {
							this.#Ae(n.msec, n.canskip);
							return;
						}
						if (n?.t === "waitTsy") {
							this.#He(n.tw_nm, n.canskip);
							return;
						}
						if (n?.t === "waitFx") {
							this.#Xe(n.aLayNm, n.names, n.canskip);
							return;
						}
						if (n?.t === "waitQuake") {
							this.#Oe(n.canskip);
							return;
						}
						if (n?.t === "waitSnd") {
							this.#rt(n.buf, n.canskip, n.stop);
							return;
						}
						if (n?.t === "waitFade") {
							this.#lt(n.buf, n.canskip);
							return;
						}
						if (n?.t === "waitVideo") {
							this.#ft(n.fn, n.canskip, n.stop);
							return;
						}
						if (n?.t === "playSnd" && n.join) {
							this.#ee = !0, this.#nt(n).catch(this.#i);
							return;
						}
						if (n?.t === "addFrame" || n?.t === "letFrame") {
							this.#ee = !0, this.#xt(n).catch(this.#i);
							return;
						}
						if (n?.t === "loadPlugin" || n?.t === "snapshot") {
							this.#ee = !0, this.#Et(n).catch(this.#i);
							return;
						}
						if (n?.t === "load" || n?.t === "reloadScript") {
							this.#ee = !0, this.#St(n).catch(this.#i);
							return;
						}
						if (n?.t === "pageTo") {
							this.#ee = !0, this.#x(n.to).catch(this.#i);
							return;
						}
						if (n?.t === "pageToPlace") {
							this.#ee = !0, this.#x({ placeKey: n.placeKey }).catch(this.#i);
							return;
						}
						if (n?.t === "plgTag") {
							this.#yt(n);
							return;
						}
						if (t.some((e) => e.t === "layPlg")) {
							this.#bt(t);
							return;
						}
						if (n?.t !== "loadScript") {
							this.sys.isApp && this.sys.cfg.oCfg.debug.dumpHtm && this.#m(e.fn, e.lineNum), e.atEnd ? this.myTrace(`スクリプト終端です fn:${e.fn}`, "I") : this.#zt();
							return;
						}
						try {
							let t = await this.#P(n.fn);
							e.switchScript(t, n.label, n.macro ? e.macroPos(n.macro, t) : n.idx);
						} catch (t) {
							e.abortJump(), this.#$(), this.myTrace(`[jump系] スクリプト切替エラー fn:${n.fn} ${String(t)}`, "ET");
							return;
						}
					}
				} finally {
					this.#mt = !1, this.#ht > 0 && this.#_t !== this.#gt && (--this.#ht, this.#Z());
				}
			}
		}
	}
	#yt(e) {
		let t = a(e.name), n;
		if (!t) this.#Z();
		else {
			this.#ee = !0;
			try {
				n = t(e.hArg);
			} catch (t) {
				this.#ee = !1, this.myTrace(`[${e.name}] エラー ${String(t)}`, "ET");
				return;
			}
			n || (this.#ee = !1, this.#Z());
		}
	}
	#bt(e) {
		this.#ee = !0;
		let t = !1;
		try {
			for (let n of e) n.t === "layPlg" && (t = this.#B.lay(n.nm, this.#V(n.page), n.hArg) || t);
		} catch (e) {
			this.#ee = !1, this.myTrace(`[lay] エラー ${String(e)}`, "ET");
			return;
		}
		t || (this.#ee = !1, this.#Z());
	}
	async #xt(e) {
		try {
			e.t === "addFrame" ? this.#At(await this.#z.add(e.id, e.src, e.sty)) : this.#At({ [`const.sn.frm.${e.id}.${e.var_name}`]: this.#z.get(e.id, e.var_name, e.fnc) });
		} catch (t) {
			this.#ee = !1, this.myTrace(`[${e.t === "addFrame" ? "add_frame" : "let_frame"}] エラー id:${e.id} ${String(t)}`, "ET");
			return;
		}
		this.#ee = !1, this.#Z();
	}
	async #St(e) {
		this.#te = !0;
		let t = this.#r;
		if (!t) this.#oe();
		else {
			try {
				let n = e.t === "reloadScript" ? this.#N : this.#S.getMark(e.place);
				if (!n) {
					if (e.t === "load") throw `place=${String(e.place)} は存在しません`;
					this.myTrace("[reload_script] [record_place]がまだ実行されていません", "W"), this.#oe(), this.#Z();
					return;
				}
				if (ce(n)) {
					this.myTrace(`[load] place=${String(e.t === "load" ? e.place : 0)} ${le}`, "W"), this.#oe(), this.#Z();
					return;
				}
				let r = this.sys.crypto ? await this.#Ct(n.sPages, "load") : n.sPages;
				if (this.#L) return;
				if (t.restoreMarkPart({
					...n,
					hLayCls: m2(r)
				}), this.$fncs.setAutowc(t.nowAutowc()), this.#tt(t), this.#Tt(r), this.#B.setPageState(this.$fncs.getForeIdx(), !1), this.#B.playback(n.hPlgLay, []), this.#g.clear(), this.#_ = void 0, this.#Q = !1, e.t === "load" && e.doRec !== !1 && (this.#N = {
					...n,
					sPages: r
				}, t.noteMark()), e.t === "load" && e.index !== void 0) {
					let n = await this.#P(e.fn || t.fn);
					t.switchScript(n, "", e.index), this.#oe(), this.#Z();
					return;
				}
				let i = String(t.getVal("save:const.sn.scriptFn") ?? ""), a = Number(t.getVal("save:const.sn.scriptIdx") ?? 0);
				if (!i) throw "再開位置（save:const.sn.scriptFn）が空です";
				for (let t of e.t === "reloadScript" ? Object.keys(this.#n) : [i]) delete this.#n[t];
				let o = await this.#P(i);
				for (let t of e.t === "reloadScript" ? Object.keys(this.#Yt) : [i]) delete this.#Yt[t];
				if (this.#Jt = "", e.t === "load" && e.label) {
					t.switchScript(o, "", a);
					let n = e.fn && e.fn !== i ? await this.#P(e.fn) : o;
					t.callToScript(n, e.label, !1, !1);
				} else t.switchScript(o, "", a);
			} catch (n) {
				this.#oe(), t.halt(), this.#$(), this.myTrace(`[${e.t === "reloadScript" ? "reload_script" : "load"}] ${String(n)}`, "ET");
				return;
			}
			this.#oe(), this.#Z();
		}
	}
	async #Ct(e, t, n = !1) {
		let r = JSON.parse(e), i = [], a = (e, n, r) => i.push(this.#Rt(t, n, this.#Lt(this.#Pt(e, n))).then(r));
		for (let e of r.aPage.flat()) if (T(e)) {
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
	#wt = 0;
	#Tt(e) {
		++this.#wt, this.#se?.kind === "snd" && this.#H.cancelWaitEnd(String(this.#se.key)), this.#se = void 0, clearTimeout(this.#ke), clearTimeout(this.#ve), this.#ve = void 0, this.#ye = !1, clearTimeout(this.#we), this.#we = void 0, this.#Te = !1, this.#ze(null, "both"), this.#Be(), this.#Ye(() => !0), this.$fncs.replace(e);
	}
	async #Et(e) {
		try {
			e.t === "loadPlugin" ? await this.#Dt(e.fn) : await this.#Ot(e);
		} catch (t) {
			this.myTrace(`[${e.t === "loadPlugin" ? "loadplugin" : "snapshot"}] ${String(t)}`, "E");
		}
		this.#ee = !1, this.#Z();
	}
	async #Dt(e) {
		let t = await this.sys.fetch(e);
		if (!t.ok) throw `cssが取得できません fn:${e}`;
		let n = document.createElement("style");
		n.textContent = await t.text(), document.head.appendChild(n);
	}
	async #Ot(e) {
		let t = this.#U;
		if (!t) throw "ステージがまだ表示されていません";
		let n = e.fn.startsWith(d), r = n ? e.fn : C(e.fn || "snapshot"), i = x(r), { stageW: a, stageH: o } = u, s = e.width || a, c = e.height || o, l = "";
		if (e.aLayNm === null && e.page === "fore" && e.b_color === void 0) {
			this.#z.hideAll();
			try {
				l = await this.sys.capturePage(this.#kt(t), s, c, i);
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
		n ? this.#S.putFile(r, f) : await this.sys.savePic(r, f) || b(r, f);
	}
	#kt(e) {
		let t = e.getBoundingClientRect();
		return {
			x: Math.round(t.x),
			y: Math.round(t.y),
			width: Math.round(t.width),
			height: Math.round(t.height)
		};
	}
	#At(e) {
		for (let [t, n] of Object.entries(e)) this.#r?.setValNochk(t, n);
	}
	#jt = Object.create(null);
	#Mt(e) {
		let t = e === "l" ? "breakline" : "breakpage";
		return this.#jt[e] ??= this.sys.cfg.matchPath(`^${t}$`, f.SP_GSM).length > 0 ? this.sys.cfg.searchPath(t, f.SP_GSM) : "";
	}
	#Nt;
	#Pt(e, t) {
		if (!t) return "";
		if (t.startsWith("userdata:/")) return this.#S.getFile(t) || (this.myTrace(`[${e}] 保存された画像がありません fn:${t}`, "E"), "");
		try {
			return this.sys.cfg.searchPath(t, f.SP_GSM);
		} catch (n) {
			return this.myTrace(`[${e}] 画像が見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#Ft(e, t) {
		if (!t) return "";
		try {
			return this.sys.cfg.searchPath(t, f.SOUND);
		} catch (n) {
			return this.myTrace(`[${e}] 音声ファイルが見つかりません fn:${t} ${String(n)}`, "E"), "";
		}
	}
	#It = /* @__PURE__ */ new Map();
	#Lt(e) {
		if (e.startsWith("data:") || e.startsWith("blob:")) return Promise.resolve(e);
		let t = this.#It.get(e);
		return t || (t = h(e, this.sys.crypto, this.sys.fetch, (e) => this.sys.decAB(e)), this.#It.set(e, t), t.catch(() => this.#It.delete(e))), t;
	}
	#Rt(e, t, n) {
		return n.catch((n) => (this.myTrace(`[${e}] 画像を復号できません fn:${t} ${String(n)}`, "E"), ""));
	}
	resolveRuleSrc(e) {
		return this.#Lt(e);
	}
	#zt() {
		let e = this.#r;
		if (e) for (let t of new Set(e.peekUpcomingPicFn())) {
			let e;
			try {
				e = this.sys.cfg.searchPath(t, f.SP_GSM);
			} catch {
				continue;
			}
			this.sys.crypto ? this.#Lt(e).catch(() => {}) : new Image().src = e;
		}
	}
	#Bt(e) {
		for (let t of e) try {
			this.#Vt(t);
		} catch (e) {
			this.#i(e);
		}
	}
	#Vt(t) {
		switch (t.t) {
			case "addLay":
				switch (t.cls) {
					case "grp":
						this.$fncs.addLayer({
							cls: "grp",
							nm: t.nm,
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
							nm: t.nm,
							str: "",
							aCh: [],
							aBtn: [],
							b_alpha: 1,
							enabled: !0
						});
						break;
					default: this.$fncs.addLayer({
						cls: t.cls,
						nm: t.nm,
						plg: !0
					}), this.#B.add(t.nm, t.cls);
				}
				break;
			case "chgPic": {
				let e = this.#Pt("lay", t.fn), { isSheet: n, isMovie: r } = p2(e), i = t.aFace?.map((e) => {
					let t = this.#Pt("add_face", e.fn);
					return {
						...e,
						src: t,
						...p2(t)
					};
				});
				if (!this.sys.crypto) {
					this.$fncs.chgPic({
						nm: t.nm,
						page: t.page,
						fn: t.fn,
						src: e,
						isSheet: n,
						isMovie: r,
						...i && { aFace: i }
					});
					break;
				}
				this.$fncs.chgPic({
					nm: t.nm,
					page: t.page,
					fn: t.fn,
					src: "",
					isSheet: n,
					isMovie: r,
					...i && { aFace: i.map((e) => ({
						...e,
						src: ""
					})) }
				});
				let a = (e, t) => this.#Rt("lay", e, this.#Lt(t)), o = this.#wt;
				Promise.all([a(t.fn, e), ...i?.map((e) => a(e.fn, e.src)) ?? []]).then(([e, ...n]) => {
					o === this.#wt && this.$fncs.fillPic({
						nm: t.nm,
						fn: t.fn,
						src: e,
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
					nm: t.nm,
					page: t.page,
					...t.b_alpha === void 0 ? {} : { b_alpha: t.b_alpha },
					...t.isFixed === void 0 ? {} : { isFixed: t.isFixed }
				});
				break;
			case "chgBPic": {
				if (!t.fn) {
					this.$fncs.chgBPic({
						nm: t.nm,
						page: t.page,
						fn: t.fn,
						src: ""
					});
					break;
				}
				let e = this.#Pt("lay b_pic", t.fn);
				if (!this.sys.crypto) {
					this.$fncs.chgBPic({
						nm: t.nm,
						page: t.page,
						fn: t.fn,
						src: e
					});
					break;
				}
				this.$fncs.chgBPic({
					nm: t.nm,
					page: t.page,
					fn: t.fn,
					src: ""
				});
				let n = this.#wt;
				this.#Rt("lay b_pic", t.fn, this.#Lt(e)).then((e) => {
					n === this.#wt && this.$fncs.fillBPic({
						nm: t.nm,
						fn: t.fn,
						src: e
					});
				});
				break;
			}
			case "chgBackClear":
				this.$fncs.chgBackClear({
					nm: t.nm,
					page: t.page
				});
				break;
			case "finishTrans":
				this.#Se(!0);
				break;
			case "trans": {
				this.#Se(!0);
				let e = this.$fncs.getForeIdx();
				this.$fncs.startTrans({
					aLayNm: t.aLayNm,
					time: t.time,
					...t.rule ? { ruleSrc: this.#Pt("trans", t.rule) } : {},
					...t.vague === void 0 ? {} : { vague: t.vague },
					...t.glsl === void 0 ? {} : { glslSrc: t.glsl }
				}), t.time <= 0 && this.#B.finishTrans(t.aLayNm, e, []), this.#xe(t.time, t.aLayNm);
				break;
			}
			case "chgStr":
				{
					let e = _t(t.str);
					for (let t of e) t.pic && (t.src = this.#Pt("graph", t.pic));
					this.$fncs.chgStr({
						nm: t.nm,
						page: t.page,
						str: s(e),
						aCh: e,
						...t.hard ? { hard: !0 } : {}
					});
				}
				break;
			case "addBtn": {
				let e = t.sty?.pic ? this.#Pt("button pic", t.sty.pic) : void 0, n = t.sty?.b_pic ? this.#Pt("button b_pic", t.sty.b_pic) : void 0, r = this.sys.crypto && (e ?? n) !== void 0, i = t.sty && {
					...t.sty,
					...e === void 0 ? {} : { src: r ? "" : e },
					...n === void 0 ? {} : { b_src: r ? "" : n }
				}, a = this.$fncs.addBtn({
					layerNm: t.layerNm,
					page: t.page,
					...t.nm === void 0 ? {} : { nm: t.nm },
					text: t.text,
					label: t.label,
					...t.call === void 0 ? {} : { call: t.call },
					...t.fn === void 0 ? {} : { fn: t.fn },
					...t.arg === void 0 ? {} : { arg: t.arg },
					...t.url === void 0 ? {} : { url: t.url },
					...i === void 0 ? {} : { sty: i }
				});
				if (r) {
					let r = this.#wt;
					Promise.all([e === void 0 ? void 0 : this.#Rt("button pic", t.sty?.pic ?? "", this.#Lt(e)), n === void 0 ? void 0 : this.#Rt("button b_pic", t.sty?.b_pic ?? "", this.#Lt(n))]).then(([e, n]) => {
						r === this.#wt && this.$fncs.fillBtnPic({
							layerNm: t.layerNm,
							nm: a,
							...t.sty?.pic !== void 0 && e !== void 0 ? {
								pic: t.sty.pic,
								src: e
							} : {},
							...t.sty?.b_pic !== void 0 && n !== void 0 ? {
								b_pic: t.sty.b_pic,
								b_src: n
							} : {}
						});
					});
				}
				break;
			}
			case "chgLay":
				this.$fncs.chgLay({
					nm: t.nm,
					page: t.page,
					sty: t.sty,
					...t.reposition ? { reposition: t.reposition } : {},
					...t.stay ? { stay: !0 } : {}
				});
				break;
			case "defChStyle":
				this.$fncs.defChStyle({
					kind: t.kind,
					nm: t.nm,
					sty: t.sty
				});
				break;
			case "autowc":
				this.$fncs.setAutowc({
					enabled: t.enabled,
					h: t.hWait
				});
				break;
			case "clearLay":
				this.#ze(t.aLayNm, t.page), this.#Ye((n) => (t.page === "both" || n.page === "both" || n.page === t.page) && e.#Ze(n, t.aLayNm, null)), this.$fncs.clearLay({
					aLayNm: t.aLayNm,
					page: t.page
				}), this.#B.clearLay(t.aLayNm, t.page, this.$fncs.getForeIdx());
				break;
			case "clearTxtLay":
				this.#ze([t.nm], t.page), this.$fncs.clearTxtLay({
					nm: t.nm,
					page: t.page,
					clearFilter: t.clearFilter
				});
				break;
			case "addFilter":
				this.$fncs.chgFilter({
					aLayNm: t.aLayNm,
					page: t.page,
					mode: t.replace ? "replace" : "add",
					flt: t.flt
				});
				break;
			case "clearFilter":
				this.$fncs.chgFilter({
					aLayNm: t.aLayNm,
					page: t.page,
					mode: "clear"
				});
				break;
			case "enableFilter":
				this.$fncs.chgFilter({
					aLayNm: t.aLayNm,
					page: t.page,
					mode: "enable",
					index: t.index,
					enabled: t.enabled
				});
				break;
			case "defFx":
				p(t.name, t.glsl);
				break;
			case "addFx": {
				if (t.fx.tex === void 0) {
					this.$fncs.chgFx({
						aLayNm: t.aLayNm,
						page: t.page,
						mode: "add",
						fx: t.fx
					}), this.#Ge(t);
					break;
				}
				let e = this.#Pt("add_fx", t.fx.tex);
				if (!this.sys.crypto) {
					this.$fncs.chgFx({
						aLayNm: t.aLayNm,
						page: t.page,
						mode: "add",
						fx: {
							...t.fx,
							texSrc: e
						}
					}), this.#Ge(t);
					break;
				}
				this.$fncs.chgFx({
					aLayNm: t.aLayNm,
					page: t.page,
					mode: "add",
					fx: t.fx
				}), this.#Ge(t);
				let { tex: n } = t.fx;
				this.#Rt("add_fx", n, this.#Lt(e)).then((e) => this.$fncs.fillFxTex(n, e));
				break;
			}
			case "clearFx":
				this.$fncs.chgFx({
					aLayNm: t.aLayNm,
					page: t.page,
					mode: "clear",
					names: t.names
				}), this.#Ye((n) => (t.page === "both" || n.page === "both" || n.page === t.page) && e.#Ze(n, t.aLayNm, t.names));
				break;
			case "enableFx":
				this.$fncs.chgFx({
					aLayNm: t.aLayNm,
					page: "both",
					mode: "enable",
					names: t.names,
					...t.index === null ? {} : { index: t.index },
					enabled: t.enabled
				}), this.#Ke((n) => e.#Ze(n, t.aLayNm, t.names), !t.enabled);
				break;
			case "moveLay":
				this.$fncs.moveLay({
					nm: t.nm,
					mode: t.mode,
					...t.index === void 0 ? {} : { index: t.index },
					...t.dive === void 0 ? {} : { dive: t.dive }
				});
				break;
			case "enableEvent":
				this.$fncs.enableEvent({
					nm: t.nm,
					enabled: t.enabled
				});
				break;
			case "tsy":
				this.#Ne(t);
				break;
			case "tsyFrame":
				this.#Pe(t);
				break;
			case "quake":
				this.#Ee(t);
				break;
			case "stopQuake":
				this.#De();
				break;
			case "stopTsy":
				this.#Re(t.tw_nm);
				break;
			case "pauseTsy": {
				let e = this.#Me[t.tw_nm]?.tw;
				t.paused ? e?.pause() : e?.resume();
				break;
			}
			case "playSnd":
				t.join || this.#$e(t).catch(this.#i);
				break;
			case "stopSnd":
				this.#H.stop(t.buf);
				break;
			case "stopAllSnd":
				this.#H.stopAll();
				break;
			case "xchgBufSnd":
				this.#ut(t.buf), this.#ut(t.buf2), this.#H.xchgBuf(t.buf, t.buf2), this.#et();
				break;
			case "volumeSnd":
				this.#ot(t.buf, t.volume);
				break;
			case "fadeSnd":
				this.#at(t);
				break;
			case "title":
				this.$fncs.addTitle(t.text);
				break;
			case "toggleFullScr":
				this.$fncs.toggleFullScr();
				break;
			case "navigateTo":
				this.navigateTo(t.url);
				break;
			case "loadPlugin":
				t.join || this.#Dt(t.fn).catch(this.#i);
				break;
			case "recordPlace":
				this.#N = this.#M({}, t.part);
				break;
			case "save":
				this.#A(), this.#S.setMark(t.place, {
					...this.#N ?? this.#M({}, t.part),
					json: t.json
				}, !this.#he);
				break;
			case "copyBookmark":
				{
					let e = this.#S.getMark(t.from);
					if (e && ce(e)) {
						this.myTrace(`[copybookmark] from:${String(t.from)} ${le}`, "W");
						break;
					}
					try {
						this.#S.copyMark(t.from, t.to, !this.#he);
					} catch (e) {
						this.myTrace(`[copybookmark] ${String(e)}`, "ET");
					}
				}
				break;
			case "eraseBookmark":
				this.#S.eraseMark(t.place);
				break;
			case "exportData":
				this.#k(), this.#S.export().then(() => {
					setTimeout(() => this.#d("sn:exported"), 10);
				}).catch((e) => this.myTrace(`[export] ${String(e)}`, "E"));
				break;
			case "importData":
				this.#S.import(() => this.#ie()).then((e) => {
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
					this.#O(t), this.#k(), this.#T(t), this.#ne = !1;
					let r = t.getEvent("sn:imported");
					this.#d("sn:imported") && !r?.url && (this.#re = void 0);
				}).catch((e) => this.myTrace(`[import] ${String(e)}`, "E")).finally(() => this.#ae());
				break;
			case "fullScrKey":
				this.#G.add(t.key);
				break;
			case "dumpLay": {
				let { fore: e, back: n } = this.$fncs.getPages(), r = (e) => t.aLayNm ? e.filter((e) => t.aLayNm.includes(e.nm)) : e;
				this.myTrace(`[dump_lay] ${JSON.stringify({
					fore: r(e),
					back: r(n)
				})}`, "D");
				break;
			}
			case "frame":
				this.#At(this.#z.frame(t.id, t.sty, t.order, t.disabled));
				break;
			case "setFrame":
				this.#z.set(t.id, t.var_name, t.text);
				break;
			case "resvDomEvent": {
				let e = (n, r) => {
					let i = this.#u.get(n) ?? {};
					this.#u.set(n, i);
					let { type: a, checked: o } = r, s = [
						"range",
						"checkbox",
						"radio",
						"text",
						"textarea"
					].includes(a);
					if (s && clearTimeout(i[t.key]), s && (this.#J || this.#ne || this.#le > 0 || this.#se && !this.hasEvent(t.key))) {
						let a = this.#wt;
						i[t.key] = setTimeout(() => {
							a === this.#wt && !r.disabled && e(n, r);
						}, 100);
					} else if (a !== "radio" || o) {
						if (!this.#J && !this.#ne && this.hasEvent(t.key)) for (let [e, t] of Object.entries(n.dataset)) this.#r?.setValNochk(`sn.event.domdata.${e}`, t ?? "");
						this.fireEvent(t.key);
					}
				}, n = this.#z.resvDom(t.rawKey, t.key, t.del, t.needErr, (n, r, i) => {
					this.cancelAuto();
					let a = r.closest?.("label")?.control;
					a && n.contains(a) && !r.closest("a[href], button, input, select, textarea") && !a.matches(":disabled") || i && this.isUrlEvent(t.key) || e(n, r);
				});
				!t.del && n[0] && g.add(n[0]);
				break;
			}
			case "setFocus":
				switch (t.mode) {
					case "add":
						for (let e of this.#z.resolveDom(t.rawKey, t.needErr ?? !0)) g.add(e);
						break;
					case "del":
						for (let e of this.#z.resolveDom(t.rawKey, t.needErr ?? !0)) g.remove(e);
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
			case "close":
				this.#j();
				break;
			case "window":
				this.sys.window(t);
				break;
			case "updateCheck":
				this.sys.updateCheck(t.url);
				break;
			case "clearPageLog":
				this.#g.clear(), this.#_ = void 0, this.#b();
				break;
			case "pageStyle":
				this.#b();
				break;
			case "pageKeys":
				this.#v = t.aKey;
				break;
			case "trace":
				this.#Ut({ text: t.text });
				break;
			case "log":
				this.#Gt({ text: t.text }, t.fn, t.lineNum);
				break;
			case "dumpScript":
				this.#Xt(t.setFnc, t.breakFnc, t.needErr);
				break;
			case "stop": {
				let e = this.#_;
				if (this.#_ = void 0, e && !this.#r?.isInHalt && (this.#g.push(e.fn, e.idx, e.mark, e.clearOnResume), this.#r?.setPageLogKey(`${String(e.idx)}:${e.fn}`)), this.#y = !1, this.#b(), t.kind === "waitclick") this.$fncs.setWait({
					nm: t.nm,
					kind: t.kind,
					...t.mark,
					...t.noMark ? { noMark: !0 } : {}
				});
				else if (t.kind === "l" || t.kind === "p") {
					let e = t.kind, n = this.#Mt(e);
					!n || !this.sys.crypto ? this.$fncs.setWait({
						nm: t.nm,
						kind: e,
						...n ? { src: n } : {},
						...t.mark,
						...t.noMark ? { noMark: !0 } : {}
					}) : (this.$fncs.setWait({
						nm: t.nm,
						kind: e,
						...t.mark,
						...t.noMark ? { noMark: !0 } : {}
					}), this.#Nt = t.nm, this.#Rt(e, n, this.#Lt(n)).then((n) => {
						this.#Nt === t.nm && this.$fncs.setWait({
							nm: t.nm,
							kind: e,
							src: n,
							...t.mark,
							...t.noMark ? { noMark: !0 } : {}
						});
					}));
				}
				this.#Q = t.kind === "s", this.#Q && (this.#ht = 0), t.resume ? this.#ge(t.resume.mode, t.resume.msec) : (this.#me = !1, this.$fncs.setSkipping(!1)), this.#k(), this.$fncs.setBackAlpha(Number(this.#r?.getVal("sys:TextLayer.Back.Alpha") ?? 1)), this.$fncs.setNextChHint(this.#r?.peekNextDisplayChar()), this.$fncs.setBtnFont(String(this.#r?.getVal("tmp:sn.button.fontFamily") ?? "") || "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif"), this.#r && this.$fncs.setChWait(this.#r.chWait), this.#Zt(!0);
			}
		}
	}
	async #Ht(e) {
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
	#Ut(e) {
		return this.myTrace(e.text || `(text is ${String(e.text)})`, "I"), !1;
	}
	#Wt = !0;
	#Gt(e, t, n) {
		let r = "";
		this.#Wt && (this.#Wt = !1, r = `== ${u.plat_desc} ==
`);
		let i = e.text || `(text is ${String(e.text)})`;
		return this.sys.appendFile(this.sys.path_downloads + "log.txt", `${r}--- ${l("-", "_", "")} [fn:${t} line:${String(n)}] prj:${this.sys.arg.cur}
${i}
`), !1;
	}
	#Kt;
	#qt;
	#Jt = "";
	#Yt = Object.create(null);
	#Xt(e, t, n) {
		let r = globalThis, i = r[e];
		if (typeof i != "function") n && this.myTrace(`[dump_script] globalThis に関数 ${e} が見つかりません`, "ET");
		else {
			if (this.#Kt = i, t) {
				let e = r[t];
				typeof e == "function" ? this.#qt = e : n && this.myTrace(`[dump_script] globalThis に関数 ${t} が見つかりません`, "ET");
			}
			this.#Zt(!0);
		}
	}
	#Zt(e) {
		let t = this.#r;
		if (!this.#Kt || !t) return;
		let n = t.lineNum;
		if (!Number.isFinite(n)) return;
		let r = t.fn;
		r !== this.#Jt && (this.#Jt = r, this.#Kt(this.#Yt[r] ??= this.#n[r]?.aToken.join("") ?? "")), this.#qt?.(n, t.colNum, e);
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
export { h2 as ScriptMng };

//# sourceMappingURL=ScriptMng.js.map