import { n as e } from "./rolldown-runtime.js";
import { a as t } from "./CmnLib.js";
import { n } from "./ConfigBase.js";
// src/ts/Crypto.ts
var r = {
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	webp: "image/webp",
	svg: "image/svg+xml",
	mp4: "video/mp4",
	webm: "video/webm"
}, i = /* @__PURE__ */ new Map();
function a(e) {
	return i.get(e);
}
async function o(e, t, n, a) {
	if (!t || !e || e.startsWith("data:") || e.startsWith("blob:") || e.endsWith(".json")) return e;
	let o = r[/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase() ?? ""];
	if (!o) return e;
	let s = await n(e);
	if (!s.ok) throw Error(`${String(s.status)} ${e} を取得できません`);
	let c = await a(await s.arrayBuffer()), l = new Blob([c], { type: o }), u = URL.createObjectURL(l);
	return i.set(u, l), u;
}
// src/ts/Sprite.ts
var s = /* @__PURE__ */ e({
	aniSpriteClass: () => D,
	aniSpriteCss: () => O,
	getNatSize: () => w,
	loadSheet: () => v,
	parseSheet: () => c,
	setDecFncs: () => m,
	setFetch: () => p,
	setNatSize: () => C,
	setSearchPath: () => g,
	sheetImgSrc: () => x,
	withPicUrl: () => b
});
function c(e, t) {
	let { frames: n, meta: r } = e, i = Object.values(n ?? {}), a = i[0];
	if (!a || !r.size) return;
	let { w: o, h: s } = a.sourceSize ?? a.frame;
	if (o <= 0 || s <= 0) return;
	let c = r.animationSpeed ?? 1;
	return {
		img: t,
		boxW: o,
		boxH: s,
		frames: i.map(({ frame: e, spriteSourceSize: t }) => ({
			x: e.x,
			y: e.y,
			w: e.w,
			h: e.h,
			ox: t?.x ?? 0,
			oy: t?.y ?? 0
		})),
		cnt: i.length,
		sec: i.length / (60 * (c > 0 ? c : 1))
	};
}
var l = (e, t) => fetch(e, t), u = (e, t) => Promise.resolve(t), d = (e) => Promise.resolve(e), f = !1;
function p(e) {
	l = e;
}
function m(e, t, n) {
	u = e, d = t, f = n;
}
var h;
function g(e) {
	h = e;
}
var _ = Object.create(null);
function v(e) {
	return _[e] ??= l(e).then(async (e) => {
		if (!e.ok) throw `${String(e.status)} ${e.statusText}`;
		return u("json", function(e) {
			let t = new Uint8Array(e);
			return t[0] === 255 && t[1] === 254 ? new TextDecoder("utf-16le").decode(e.slice(2)) : t[0] === 254 && t[1] === 255 ? new TextDecoder("utf-16be").decode(e.slice(2)) : new TextDecoder("utf-8").decode(e);
		}(await e.arrayBuffer()));
	}).then((e) => JSON.parse(e)).then(async (t) => c(t, await o(x(e, t), f, l, d))).catch(() => void 0);
}
var y = Object.create(null);
function b(e, t) {
	f ? (y[e] ??= o(e, f, l, d)).then(t, (t) => {
		delete y[e], console.error(`画像を読めません src:${e}`, t);
	}) : t(e);
}
function x(e, r) {
	let i = r.meta.image ?? "";
	if (h) try {
		return h(t(i), n.SP_GSM);
	} catch {}
	return e.replace(/[^/]*$/, "") + i;
}
var S = Object.create(null);
function C(e, t, n) {
	S[e] = {
		w: t,
		h: n
	};
}
function w(e) {
	return S[e];
}
var T = Object.create(null), E = 0;
function D(e, t = document) {
	let n = T[e.img];
	if (n) return n;
	let r = T[e.img] = `sn_ani${String(++E)}`, i = t.createElement("style");
	return i.dataset.sn = "sprite", i.textContent = O(e, r), t.head.appendChild(i), r;
}
function O({ img: e, boxW: t, boxH: n, frames: r, cnt: i, sec: a }, o) {
	let s = ({ x: e, y: r, w: i, h: a, ox: o, oy: s }) => `background-position: ${String(-e + o)}px ${String(-r + s)}px; clip-path: inset(${String(s)}px ${String(t - o - i)}px ${String(n - s - a)}px ${String(o)}px);`;
	return `@keyframes ${o}_f {
${r.map((e, t) => `	${String(Math.round(t / i * 1e6) / 1e4)}% {${s(e)} animation-timing-function: step-end;}`).join("\n")}
	100% {${s(r[0])}}
}
.${o} {
	display: inline-block;
	width: ${String(t)}px;
	height: ${String(n)}px;
	background-image: url(${JSON.stringify(e)});
	background-repeat: no-repeat;
	background-position: 0 0;
	animation: ${o}_f ${String(a)}s infinite;
	/* 不可視 back ページではコマ送りを止める（backpage-perf.md）。既定は running。
		Stage.tsx が back ページの div へ --sn-ani-play:paused を撒き、子孫の全シート
		（grp 基本画像・face・[graph]・待ちマーク）へ一括で効かせる */
	animation-play-state: var(--sn-ani-play, running);
}`;
}
export { C as a, a as c, v as i, D as n, b as o, w as r, o as s, s as t };

//# sourceMappingURL=Sprite.js.map