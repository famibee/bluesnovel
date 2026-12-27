// src/ts/Fx.ts
var e = [
	"wave",
	"rgbShift",
	"snow",
	"rain",
	"fireworks",
	"blur",
	"grayscale",
	"sepia",
	"negative",
	"tint"
], t = {
	wave: {
		amp: 6,
		freq: 2
	},
	rgbShift: { shift: 4 },
	snow: {
		amp: 1,
		freq: 3
	},
	rain: {
		amp: 2,
		freq: 2,
		shift: 6
	},
	fireworks: {
		amp: 1,
		freq: 1,
		p1: .25,
		p2: 0
	},
	blur: { amp: 8 },
	grayscale: { amp: 1 },
	sepia: { amp: 1 },
	negative: { amp: 1 },
	tint: { amp: 1 }
}, n = {
	fireworks: 4e3,
	blur: 800,
	grayscale: 800,
	sepia: 800,
	negative: 800,
	tint: 800
}, r = {
	blur: !0,
	grayscale: !0,
	sepia: !0,
	negative: !0,
	tint: !0
}, i = [
	"amp",
	"freq",
	"shift",
	"p1",
	"p2",
	"p3",
	"p4"
];
function a(e, t, n) {
	let r = e[t];
	if (r === void 0) return n;
	let i = Number(r);
	if (!Number.isFinite(i)) throw `[add_fx] ${t} の値が不正です：${r}`;
	return i;
}
function o(o, s) {
	var c;
	let l = o.fx ?? "";
	if (!l) throw "[add_fx] fx=（プリセット名）が必要です";
	if (!e.includes(l) && !(s && l in s)) throw `[add_fx] fx【${l}】は未対応です（組み込み：${e.join(" / ")}／または [def_fx] で定義した名前）`;
	let u = typeof (c = s?.[l]) == "number" ? { duration: c } : c ?? {}, d = { ...t[l] };
	for (let e of i) o[e] !== void 0 && (d[e] = a(o, e, 0));
	let f = (o.loop ?? "true") !== "false", p = a(o, "time", 0);
	if (!f && p <= 0) {
		let e = n[l] ?? u.duration;
		if (!e) throw `[add_fx] loop=false を使うには [def_fx name=${l} duration=…]（ms）の宣言が必要です`;
		p = e;
	}
	let m = (o.reverse ?? "false") !== "false", h = (o.keep ?? String(r[l] ?? u.keep ?? !1)) !== "false";
	return {
		name: o.name ?? "",
		fx: l,
		time: p,
		speed: a(o, "speed", 1),
		enabled: (o.enabled ?? "true") !== "false",
		params: d,
		...o.color === void 0 ? {} : { color: function(e) {
			let t = e.trim();
			if (t.includes(",")) {
				let n = t.split(",").map((e) => Number(e.trim()));
				if (n.length === 3 && n.every((e) => Number.isFinite(e))) return [
					n[0],
					n[1],
					n[2]
				].map((e) => Math.min(1, Math.max(0, e)));
				throw `[add_fx] color= の値が不正です：${e}`;
			}
			let n = t.startsWith("#") ? t.slice(1) : t.startsWith("0x") ? t.slice(2) : t, r = parseInt(n, 16);
			if (n.length !== 6 || !Number.isFinite(r)) throw `[add_fx] color= の値が不正です：${e}`;
			return [
				(r >> 16 & 255) / 255,
				(r >> 8 & 255) / 255,
				(r & 255) / 255
			];
		}(o.color) },
		...o.tex === void 0 ? {} : { tex: o.tex },
		...u.pad ? { pad: u.pad } : {},
		...u.padB ? { padB: u.padB } : {},
		...m ? { reverse: !0 } : {},
		...h ? { keep: !0 } : {}
	};
}
export { e as n, o as r, i as t };

//# sourceMappingURL=Fx.js.map