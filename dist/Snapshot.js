import { a as e } from "./CmnLib.js";
import { c as t } from "./Sprite.js";
// src/ts/Snapshot.ts
var n = /* @__PURE__ */ new Set([
	"IFRAME",
	"SCRIPT",
	"VIDEO"
]);
function r(e) {
	return /\.jpe?g$/i.test(e) ? "image/jpeg" : "image/png";
}
function i(t) {
	let n = e("-", "_", "", "_"), r = /\.\w+$/.exec(t);
	return r ? t.slice(0, r.index) + n + r[0] : `${t}${n}.png`;
}
function a(e) {
	let t = (e >>> 24) / 255;
	return `rgba(${String(e >> 16 & 255)}, ${String(e >> 8 & 255)}, ${String(e & 255)}, ${String(t)})`;
}
async function o(e) {
	let t = [...e.el.querySelectorAll("canvas")].map((e) => {
		try {
			return e.toDataURL("image/png");
		} catch {
			return null;
		}
	}), n = e.el.cloneNode(!0);
	n.style.transform = "none", n.style.width = `${String(e.sw)}px`, n.style.height = `${String(e.sh)}px`, s(n, e.page, e.aLayNm, t), await c(n);
	let r = await l(new XMLSerializer().serializeToString(n)), i = await l(f()), a = `<svg xmlns="http://www.w3.org/2000/svg" width="${String(e.sw)}" height="${String(e.sh)}"><foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml"><style>${i}</style>${r}</div></foreignObject></svg>`, o = await p(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`), u = document.createElement("canvas");
	u.width = e.width, u.height = e.height;
	let d = u.getContext("2d");
	if (!d) throw "canvasの2Dコンテキストが取れません";
	return d.imageSmoothingEnabled = e.smoothing, d.fillStyle = e.bgColor, d.fillRect(0, 0, e.width, e.height), d.drawImage(o, 0, 0, e.width, e.height), u.toDataURL(e.mime);
}
function s(e, t, r, i) {
	let a = 0;
	for (let o of [...e.querySelectorAll("*")]) {
		if (o.tagName === "CANVAS") {
			let e = i[a++];
			if (!e) {
				o.remove();
				continue;
			}
			let t = document.createElement("img");
			t.src = e, t.className = o.className;
			let n = o.getAttribute("style");
			n && t.setAttribute("style", n), o.replaceWith(t);
			continue;
		}
		if (n.has(o.tagName)) {
			o.remove();
			continue;
		}
		let e = o.dataset.page;
		if (e !== void 0 && e !== t) {
			o.remove();
			continue;
		}
		e === t && (o.style.visibility = "visible", o.style.opacity = "1");
		let s = o.dataset.lay;
		s !== void 0 && r && !r.includes(s) && o.remove();
	}
}
async function c(e) {
	let t = [...e.querySelectorAll("img")];
	await Promise.all(t.map(async (e) => {
		let { src: t } = e;
		if (t && !t.startsWith("data:")) try {
			e.setAttribute("src", await u(t));
		} catch {
			e.remove();
		}
	}));
}
async function l(e) {
	let t = /background(?:-image)?\s*:\s*(?:&quot;|[^;])+/g, n = /url\((&quot;|['"])?([^'")]+)\1\)/g, r = [...e.matchAll(t)].flatMap((e) => [...e[0].matchAll(n)].map((e) => e[2])), i = [...new Set(r)].filter((e) => !!e && !e.startsWith("data:"));
	if (!i.length) return e;
	let a = /* @__PURE__ */ new Map();
	return await Promise.all(i.map(async (e) => {
		try {
			a.set(e, await u(e));
		} catch {}
	})), a.size ? e.replace(t, (e) => e.replace(n, (e, t, n) => a.has(n) ? `url(${t}${a.get(n)}${t})` : e)) : e;
}
async function u(e) {
	if (e.startsWith("blob:")) {
		let n = t(e);
		if (n) return d(n, e);
		let r = await p(e), i = document.createElement("canvas");
		return i.width = r.naturalWidth, i.height = r.naturalHeight, i.getContext("2d").drawImage(r, 0, 0), i.toDataURL("image/png");
	}
	let n = await fetch(e);
	if (!n.ok) throw `画像が取得できません url:${e}`;
	return d(await n.blob(), e);
}
function d(e, t) {
	return new Promise((n, r) => {
		let i = new FileReader();
		i.onload = () => n(String(i.result)), i.onerror = () => r(/* @__PURE__ */ Error(`画像が読めません url:${t}`)), i.readAsDataURL(e);
	});
}
function f() {
	let e = [];
	for (let t of [...document.styleSheets]) try {
		for (let n of [...t.cssRules]) e.push(n.cssText);
	} catch {}
	return e.join("\n");
}
function p(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = () => n(/* @__PURE__ */ Error("スナップショットの画像化に失敗しました")), r.src = e;
	});
}
function m(e, t) {
	let n = document.createElement("a");
	n.href = t, n.download = e, n.click();
}
export { o as a, m as i, r as n, a as r, i as t };

//# sourceMappingURL=Snapshot.js.map