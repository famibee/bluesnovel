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
	}), r = e.el.cloneNode(!0);
	r.style.transform = "none", r.style.width = `${String(e.sw)}px`, r.style.height = `${String(e.sh)}px`, r.style.backgroundColor = "transparent";
	for (let e of r.querySelectorAll(":scope > [data-page]")) e.style.backgroundColor = "transparent";
	(function(e, t, r, i) {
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
	})(r, e.page, e.aLayNm, t), await s(r);
	let i = await c(new XMLSerializer().serializeToString(r)), a = await c(function() {
		let e = [];
		for (let t of [...document.styleSheets]) try {
			for (let n of [...t.cssRules]) e.push(n.cssText);
		} catch {}
		return e.join("\n");
	}()), o = (t) => f(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${String(e.sw)}" height="${String(e.sh)}"><foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml"><style>${t}</style>${i}</div></foreignObject></svg>`)}`), u = e.width >= e.sw && e.height >= e.sh ? await l(a, i).then(o).catch(() => o(a)) : await o(a), d = document.createElement("canvas");
	d.width = e.width, d.height = e.height;
	let p = d.getContext("2d");
	if (!p) throw "canvasの2Dコンテキストが取れません";
	return p.imageSmoothingEnabled = e.smoothing, p.fillStyle = e.bgColor, p.fillRect(0, 0, e.width, e.height), p.drawImage(u, 0, 0, e.width, e.height), d.toDataURL(e.mime);
}
async function s(e) {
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
async function c(e) {
	let t = /background(?:-image)?\s*:\s*(?:&quot;|[^;])+/g, n = /url\((&quot;|['"])?([^'")]+)\1\)/g, r = [...e.matchAll(t)].flatMap((e) => [...e[0].matchAll(n)].map((e) => e[2])), i = [...new Set(r)].filter((e) => !!e && !e.startsWith("data:"));
	if (!i.length) return e;
	let a = /* @__PURE__ */ new Map();
	return await Promise.all(i.map(async (e) => {
		try {
			a.set(e, await u(e));
		} catch {}
	})), a.size ? e.replace(t, (e) => e.replace(n, (e, t, n) => a.has(n) ? `url(${t}${String(a.get(n))}${t})` : e)) : e;
}
async function l(e, t) {
	let n = /@font-face\s*\{[^}]*\}/g, r = t + e.replace(n, ""), i = [...e.matchAll(n)].map((e) => e[0]).filter((e) => {
		let t = /font-family\s*:\s*(['"]?)([^;'"}]+)\1/.exec(e)?.[2]?.trim();
		return t !== void 0 && r.includes(t);
	});
	for (let t of i) {
		let n = t;
		for (let [e, , r] of t.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) if (r && !r.startsWith("data:")) try {
			n = n.replace(e, `url("${await u(r)}")`);
		} catch {}
		e = e.replace(t, () => n);
	}
	return e;
}
async function u(e) {
	if (e.startsWith("blob:")) {
		let n = t(e);
		if (n) return d(n, e);
		let r = await f(e), i = document.createElement("canvas");
		return i.width = r.naturalWidth, i.height = r.naturalHeight, i.getContext("2d").drawImage(r, 0, 0), i.toDataURL("image/png");
	}
	let n = await fetch(e);
	if (!n.ok) throw `画像が取得できません url:${e}`;
	return d(await n.blob(), e);
}
function d(e, t) {
	return new Promise((n, r) => {
		let i = new FileReader();
		i.onload = () => n(i.result), i.onerror = () => r(/* @__PURE__ */ Error(`画像が読めません url:${t}`)), i.readAsDataURL(e);
	});
}
function f(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = () => n(/* @__PURE__ */ Error("スナップショットの画像化に失敗しました")), r.src = e;
	});
}
function p(e, t) {
	let n = document.createElement("a");
	n.href = t, n.download = e, n.click();
}
export { o as a, p as i, r as n, a as r, i as t };

//# sourceMappingURL=Snapshot.js.map