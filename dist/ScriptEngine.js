import { n as e } from "./rolldown-runtime.js";
import { a as L, c as rt, d as W, l as i, o as a, s as o, t as s, u as c } from "./CmnLib.js";
import { n as l } from "./ConfigBase.js";
import { D as u, i as d, l as f, n as p, t as m, v } from "./PageLog.js";
import { PROTOCOL_USERDATA as g } from "./Config.js";
import { n as _, r as h } from "./Fx.js";
import { r as y } from "./LayCls.js";
// src/sn/CmnInterface.ts
function b() {
	return {
		"const.sn.cfg.ns": "",
		"const.sn.aPageLog": "[]",
		"const.sn.nativeWindow.x": 0,
		"const.sn.nativeWindow.y": 0,
		"const.sn.nativeWindow.w": s.stageW,
		"const.sn.nativeWindow.h": s.stageH,
		"const.sn.save.place": 1,
		"const.sn.sound.BGM.volume": 1,
		"const.sn.sound.SE.volume": 1,
		"const.sn.sound.SYS.volume": 1,
		"sn.auto.msecLineWait": 500,
		"sn.auto.msecLineWait_Kidoku": 500,
		"sn.auto.msecPageWait": 3500,
		"sn.auto.msecPageWait_Kidoku": 3500,
		"sn.skip.mode": "s",
		"sn.sound.BGM.vol_mul_talking": 1,
		"sn.sound.global_volume": (e, t) => 1,
		"sn.sound.movie_volume": (e, t) => 1,
		"sn.tagCh.canskip": !0,
		"sn.tagCh.doWait": !0,
		"sn.tagCh.doWait_Kidoku": !0,
		"sn.tagCh.msecWait": 10,
		"sn.tagCh.msecWait_Kidoku": 10,
		"TextLayer.Back.Alpha": .5
	};
}
// src/ts/VarStore.ts
var ee = { save: "game" }, te = class e {
	#e = Object.create(null);
	#t = Object.create(null);
	#n = /* @__PURE__ */ new Set();
	#r = Object.create(null);
	#i;
	constructor() {
		this.#a();
	}
	#a() {
		for (let [e, t] of Object.entries(b())) this.#e[`sys.${e}`] = typeof t == "function" ? 1 : t;
		Object.assign(this.#e, this.#o);
	}
	#o = {};
	setSysDefault(e) {
		this.#o = Object.fromEntries(Object.entries(e).map(([e, t]) => [`sys.${e}`, t])), Object.assign(this.#e, this.#o);
	}
	defBuiltin(e, t) {
		this.#t[e] = t;
	}
	defSetTrigger(t, n) {
		let { ns: r, key: i } = e.parseName(t);
		this.#r[`${r}.${i}`] = n;
	}
	defSetTriggerSoundVol(e) {
		this.#i = e;
	}
	static REG_NAME = /^(?:(tmp|game|save|sys|mp):)?([^\s:@]+)(@str)?$/;
	static parseName(t) {
		let n = e.REG_NAME.exec(t.trim());
		if (!n) throw `変数名が不正です：${t}`;
		let r = n[1] ?? "tmp";
		return {
			ns: ee[r] ?? r,
			key: e.#s(n[2]),
			atStr: !!n[3]
		};
	}
	static #s(e) {
		let t, n, r = e;
		for (;;) {
			if ((t = r.indexOf("[\"")) < 0) {
				if ((t = r.indexOf("['")) < 0) break;
				n = r.indexOf("']", t + 2);
			} else n = r.indexOf("\"]", t + 2);
			if (n < 0) break;
			r = r.slice(0, t) + "." + r.slice(t + 2, n) + r.slice(n + 2);
		}
		return r;
	}
	get(t, n, r = !1) {
		if (!t.trim()) throw "[変数参照] nameは必須です";
		let { ns: i, key: a, atStr: o } = e.parseName(t);
		if (i === "tmp") {
			let t = this.#t[a];
			if (t) return o ? t() : e.castAuto(t());
		}
		let s = `${i}.${a}`;
		if (s in this.#e) return o || this.#n.has(s) ? this.#e[s] : e.castAuto(this.#e[s]);
		if (r) return this.#e[s] = n, o ? n : e.castAuto(n);
		let c = this.#c(i, a, n);
		return o ? c : e.castAuto(c);
	}
	#c(e, t, n) {
		let r = t.split("."), i = r.length, a = "";
		for (let t = 0; t < i; ++t, a += ".") {
			a += String(r[t]);
			let o = `${e}.${a}`, s, c;
			if (o in this.#e) s = this.#e[o];
			else if (e === "tmp" && this.#t[a]) s = this.#t[a]();
			else continue;
			try {
				c = JSON.parse(String(s));
			} catch {
				if (t + 1 === i) return s;
				continue;
			}
			if (Object.prototype.toString.call(c) !== "[object Object]") {
				if (t + 1 === i) return c;
				continue;
			}
			let l = c, u = t;
			for (; ++u < i;) {
				let e = r[u];
				if (!(e in l)) return n;
				if (l = l[e], Object.prototype.toString.call(l) !== "[object Object]" || u + 1 === i) break;
			}
			return l instanceof Object ? JSON.stringify(l) : l;
		}
		return n;
	}
	static REG_NUMERICLITERAL = /^-?[\d.]+$/;
	static castAuto(t) {
		if (typeof t != "string") return t;
		if (t === "true") return !0;
		if (t === "false") return !1;
		if (t === "null") return null;
		if (t !== "undefined") return e.REG_NUMERICLITERAL.test(t) ? parseFloat(t) : t;
	}
	set(e, t, n = "") {
		this.#l(e, t, n, !0);
	}
	setNochk(e, t, n = "") {
		this.#l(e, t, n, !1);
	}
	#l(t, n, r, i) {
		let { ns: a, key: o } = e.parseName(t);
		if (a === "tmp" && o in this.#t) throw `組み込み変数【${t}】へは代入できません`;
		let s = `${a}.${o}`;
		if (i && o.startsWith("const.") && s in this.#e) throw `変数【${t}】は書き換え不可です`;
		r === "str" ? this.#n.add(s) : this.#n.delete(s);
		let c = e.castTo(n, r);
		if (this.#e[s] = c, this.#r[s]?.(c), a === "sys" && this.#i) {
			let e = /^const\.sn\.sound\.([^.]+)\.volume$/.exec(o);
			e && this.#i(e[1], c);
		}
	}
	static castTo(t, n) {
		switch (n) {
			case "": return t;
			case "num": return e.#u(t);
			case "int": return o(e.#u(t));
			case "uint": return W(e.#u(t));
			case "bool": return t != null && String(t) !== "false" && !!String(t);
			case "str": return t == null ? t : String(t);
			default: throw `cast【${String(n)}】は未定義です`;
		}
	}
	static #u(e) {
		let t = String(e), n = t.startsWith("0x") ? parseInt(t, 16) : parseFloat(t);
		if (Number.isNaN(n)) throw `値【${t}】が数値ではありません`;
		return n;
	}
	cloneMp() {
		let e = {};
		for (let t of Object.keys(this.#e)) t.startsWith("mp.") && (e[t.slice(3)] = this.#e[t]);
		return e;
	}
	setMp(e) {
		this.#d("mp.");
		for (let t of Object.keys(e)) this.#e[`mp.${t}`] = e[t];
	}
	cloneNs(e) {
		let t = `${e}.`, n = {};
		for (let e of Object.keys(this.#e)) if (e.startsWith(t)) {
			let r = e.slice(t.length);
			n[this.#n.has(e) ? `${r}@str` : r] = this.#e[e];
		}
		return n;
	}
	setNs(e, t) {
		let n = `${e}.`;
		this.#d(n), e === "sys" && this.#a();
		for (let [e, r] of Object.entries(t)) {
			let t = e.endsWith("@str"), i = n + (t ? e.slice(0, -4) : e);
			this.#e[i] = r, t && this.#n.add(i);
		}
	}
	dump() {
		let e = {
			tmp: {},
			game: {},
			sys: {},
			mp: {}
		};
		for (let t of Object.keys(this.#e)) {
			let n = t.indexOf("."), r = t.slice(0, n);
			(e[r] ??= {})[t.slice(n + 1)] = this.#e[t];
		}
		return e;
	}
	clearGame() {
		this.#d("game.");
	}
	clearSys() {
		let e = Object.keys(this.#e).filter((e) => /^sys\.const\.sn\.sound\.[^.]+\.volume$/.test(e));
		this.#d("sys."), this.#a();
		for (let [e, t] of Object.entries(this.#r)) e.startsWith("sys.") && t(this.#e[e]);
		for (let t of e) this.#i?.(t.split(".").at(-2), this.#e[t] ?? 1);
	}
	#d(e) {
		for (let t of Object.keys(this.#e)) t.startsWith(e) && (delete this.#e[t], this.#n.delete(t));
	}
}, 
// src/ts/ExprEval.ts
ne = /\[[^\]]+\]/g, re = /^0x[0-9a-fA-F]+/, ie = /^(0|[1-9][0-9]*)\.[0-9]+/, ae = /^(0|[1-9][0-9]*)/, x = /^(true|false)/, S = /^[A-Za-z_][A-Za-z0-9_]*/, C = (e) => Object.prototype.toString.call(e) === "[object String]", oe = {
	"**": {
		bp: 13,
		right: !0
	},
	"*": { bp: 12 },
	"/": { bp: 12 },
	"¥": { bp: 12 },
	"%": { bp: 12 },
	"+": { bp: 11 },
	"-": { bp: 11 },
	">>>": { bp: 10 },
	"<<": { bp: 10 },
	">>": { bp: 10 },
	"<=": { bp: 9 },
	"<": { bp: 9 },
	">=": { bp: 9 },
	">": { bp: 9 },
	"===": { bp: 8 },
	"!==": { bp: 8 },
	"==": { bp: 8 },
	"!=": { bp: 8 },
	"&": { bp: 7 },
	"^": { bp: 6 },
	"|": { bp: 5 },
	"&&": { bp: 4 },
	"||": { bp: 3 },
	":": {
		bp: 2,
		right: !0
	},
	"?": {
		bp: 1,
		right: !0
	}
}, se = class {
	val;
	#e;
	#t;
	#n = /^(?:(?:tmp|sys|game|save|mp):)?[^\s!-/:-@[-^`{-~]+(?:\.[^\s!-/:-@[-^`{-~]+|\[[^\]]+\])*/;
	constructor(e, t = "\\") {
		this.val = e, this.#e = t;
		let n = (e) => `${e}(?:\\${t}["'#\\n]|(?!\\${t}${"[\"'#\\n]".replace(e, "")})[^${e}])*${e}`;
		this.#t = RegExp(`^(?:${n("\"")}|${n("'")}|${n("#")})`);
	}
	#r(e) {
		let t = [], n = 0;
		for (; n < e.length;) {
			let r = e.charCodeAt(n);
			if (r === 32 || r === 9 || r === 10 || r === 13) {
				++n;
				continue;
			}
			let i = e.slice(n), a;
			if ((a = re.exec(i)) || (a = ie.exec(i))) {
				t.push({
					t: "NUM",
					v: ["!num!", Number(a[0])]
				}), n += a[0].length;
				continue;
			}
			if ((a = ae.exec(i)) !== null) {
				t.push({
					t: "NUM",
					v: ["!num!", o(a[0])]
				}), n += a[0].length;
				continue;
			}
			if (i.startsWith("null")) {
				t.push({
					t: "NULL",
					v: ["!str!", null]
				}), n += 4;
				continue;
			}
			if ((a = x.exec(i)) !== null) {
				t.push({
					t: "BOOL",
					v: ["!bool!", a[0] === "true"]
				}), n += a[0].length;
				continue;
			}
			if ((a = this.#t.exec(i)) !== null) {
				t.push({
					t: "STR",
					v: ["!str!", a[0].slice(1, -1).replaceAll(this.#e, "")]
				}), n += a[0].length;
				continue;
			}
			let s = i.slice(0, 3);
			if (s === ">>>" || s === "===" || s === "!==") {
				t.push({ t: s }), n += 3;
				continue;
			}
			let c = i.slice(0, 2);
			if ([
				"**",
				"++",
				"--",
				">>",
				"<<",
				"<=",
				">=",
				"==",
				"!=",
				"&&",
				"||"
			].includes(c)) {
				t.push({ t: c }), n += 2;
				continue;
			}
			let l = i.charAt(0);
			if ("()!~*/%+-<>&^|:?¥".includes(l)) {
				t.push({ t: l }), ++n;
				continue;
			}
			let u = S.exec(i);
			if (u && i.charAt(u[0].length) === "(") t.push({
				t: "FUNC",
				v: u[0]
			}), n += u[0].length;
			else if ((a = this.#n.exec(i)) !== null) {
				let e = a[0];
				i.slice(e.length, e.length + 4) === "@str" && (e += "@str"), t.push({
					t: "VAR",
					v: e
				}), n += e.length;
			} else throw Error(`(ExprEval)不明な文字【${l}】です`);
		}
		return t;
	}
	#i(e) {
		let t = this.#r(e), n = 0, r = () => t[n], i = () => {
			let e = t[n++];
			if (!e) throw Error("(ExprEval)式が終端しています");
			switch (e.t) {
				case "NUM":
				case "NULL":
				case "BOOL":
				case "STR": return e.v;
				case "VAR": return this.#a(e.v);
				case "FUNC": {
					if (r()?.t !== "(") throw Error("(ExprEval)関数呼び出しには開き括弧「(」が要ります");
					++n;
					let t = s(0);
					if (r()?.t !== ")") throw Error("(ExprEval)関数呼び出しの閉じ括弧「)」がありません");
					return ++n, [e.v, t];
				}
				case "(": {
					let e = s(0);
					if (r()?.t !== ")") throw Error("(ExprEval)閉じ括弧「)」がありません");
					return ++n, e;
				}
				default: throw Error(`(ExprEval)想定外のトークン【${e.t}】です`);
			}
		}, a = () => {
			let e = i();
			for (;;) {
				let t = r()?.t;
				if (t === "++") ++n, e = ["PostfixInc", e];
				else if (t === "--") ++n, e = ["PostfixDec", e];
				else break;
			}
			return e;
		}, o = () => {
			let e = r()?.t;
			return e === "!" ? (++n, ["!", o()]) : e === "~" ? (++n, ["~", o()]) : e === "++" ? (++n, ["PrefixInc", o()]) : e === "--" ? (++n, ["PrefixDec", o()]) : e === "-" ? (++n, ["UnaryNegate", o()]) : a();
		}, s = (e) => {
			let t = o();
			for (;;) {
				let i = r(), a = i && oe[i.t];
				if (!a || a.bp < e) break;
				++n;
				let o = s(a.right ? a.bp : a.bp + 1);
				t = [
					i.t,
					t,
					o
				];
			}
			return t;
		}, c = s(0);
		if (n !== t.length) throw Error("(ExprEval)余分なトークンが残っています");
		return c;
	}
	#a(e) {
		let t = e.replaceAll(ne, (e) => "." + String(this.parse(e.slice(1, -1)))), n = this.val.get(t);
		return n == null ? ["!str!", n] : typeof n == "boolean" ? ["!bool!", n] : C(n) ? ["!str!", String(n)] : ["!num!", Number(n)];
	}
	parse(e) {
		let t;
		try {
			t = this.#i(e);
		} catch {
			throw Error(`(ExprEval)文法エラー【${e}】`);
		}
		return t[0] === "!str!" ? this.#d(t[1]) : this.#o(t);
	}
	evalBool(e) {
		let t = this.parse(e);
		return !!t && t !== "false";
	}
	#o(e) {
		let t = e.shift();
		if (t instanceof Array) return this.#o(t);
		let n = this.#c[t];
		return n ? n(e) : Object(null);
	}
	#s = (e) => (t) => e(Number(this.#o(t.shift())), Number(this.#o(t.shift())));
	#c = {
		"!num!": (e) => e.shift(),
		"!str!": (e) => this.#d(e.shift()),
		"!bool!": (e) => e.shift(),
		PostfixInc: () => {
			throw Error("(ExprEval)後置インクリメントは未サポートです");
		},
		PostfixDec: () => {
			throw Error("(ExprEval)後置デクリメントは未サポートです");
		},
		PrefixInc: () => {
			throw Error("(ExprEval)前置インクリメントは未サポートです");
		},
		PrefixDec: () => {
			throw Error("(ExprEval)前置デクリメントは未サポートです");
		},
		"!": (e) => !this.#c.Boolean(e),
		"~": (e) => ~Number(this.#o(e.shift())),
		UnaryNegate: (e) => -this.#c.Number(e),
		"**": this.#s((e, t) => e ** t),
		"*": this.#s((e, t) => e * t),
		"/": this.#s((e, t) => e / t),
		"¥": (e) => Math.floor(this.#c["/"](e)),
		"%": this.#s((e, t) => e % t),
		"+": (e) => {
			let t = this.#o(e.shift()), n = this.#o(e.shift());
			return C(t) || C(n) ? String(t) + String(n) : Number(t) + Number(n);
		},
		"-": this.#s((e, t) => e - t),
		int: (e) => o(this.#l(e.shift())),
		parseInt: (e) => o(this.#c.Number(e)),
		Number: (e) => {
			let t = this.#o(e.shift());
			return C(t) ? this.#l(this.#i(String(t))) : Number(t);
		},
		Boolean: (e) => {
			let t = e.shift();
			return t[0] === "!bool!" ? !!t[1] : !!this.#o(t);
		},
		ceil: (e) => Math.ceil(this.#l(e.shift())),
		floor: (e) => Math.floor(this.#l(e.shift())),
		round: (e) => Math.round(this.#l(e.shift())),
		isNaN: (e) => Number.isNaN(this.#l(e.shift())),
		"<<": this.#s((e, t) => e << t),
		">>": this.#s((e, t) => e >> t),
		">>>": this.#s((e, t) => e >>> t),
		"<": this.#s((e, t) => e < t),
		"<=": this.#s((e, t) => e <= t),
		">": this.#s((e, t) => e > t),
		">=": this.#s((e, t) => e >= t),
		"==": (e) => {
			let t = this.#o(e.shift()), n = this.#o(e.shift());
			return t == null && n == null ? t == n : String(t) === String(n);
		},
		"!=": (e) => !this.#c["=="](e),
		"===": (e) => {
			let t = this.#o(e.shift()), n = this.#o(e.shift());
			return Object.prototype.toString.call(t) === Object.prototype.toString.call(n) && String(t) === String(n);
		},
		"!==": (e) => !this.#c["==="](e),
		"&": this.#s((e, t) => e & t),
		"^": this.#s((e, t) => e ^ t),
		"|": this.#s((e, t) => e | t),
		"&&": (e) => String(this.#o(e.shift())) === "true" && String(this.#o(e.shift())) === "true",
		"||": (e) => String(this.#o(e.shift())) === "true" || String(this.#o(e.shift())) === "true",
		"?": (e) => {
			let t = this.#c.Boolean(e), n = e.shift();
			if (n[0] !== ":") throw Error("(ExprEval)三項演算子の文法エラーです。: が見つかりません");
			return this.#o(n[t ? 1 : 2]);
		},
		":": () => {
			throw Error("(ExprEval)三項演算子の文法エラーです。? が見つかりません");
		}
	};
	#l(e) {
		let t = this.#o(e);
		if (!((e) => Object.prototype.toString.call(e) === "[object Number]")(t)) throw Error(`(ExprEval)引数【${String(t)}】が数値ではありません`);
		return Number(t);
	}
	#u = /(\$((tmp|sys|game|mp):)?[^\s!--/:-@[-^`{-~]+|#\{[^}]+})/g;
	#d(e) {
		return e == null ? e : String(e).replaceAll(this.#u, (e) => String(e.startsWith("$") ? this.val.get(e.slice(1)) : this.parse(e.slice(2, -1))));
	}
	getValAmpersand = (e) => e.startsWith("&") ? String(this.parse(e.slice(1))) : e;
};
// src/sn/AnalyzeTagArg.ts
function w(e, t, n = 0, r = 0, i = 0) {
	let a = e.slice(0, t).split("\n"), o = a.length;
	return {
		ln: r + o - 1,
		ch: o < 2 ? i + 1 + n + t : a.at(-1)?.length ?? 0
	};
}
var T = class {
	#e = /;[^\n]*|(?<key>[^\s="'#|;]+)(?:\s|;[^\n]*\n)*=(?:\s|;[^\n]*\n)*(?:(?<val>[^\s"'#|;]+)|(["'#])(?<val2>.*?)\3)(?:\|(?:(?<def>[^\s"'#;]+)|(["'#])(?<def2>.*?)\6))?|(?<literal>[^\s;]+)/g;
	parse(e) {
		this.#t = {}, this.#n = !1;
		for (let { groups: t } of e.matchAll(this.#e)) {
			let { key: e, val: n, val2: r, def: i, def2: a, literal: o } = t;
			e ? this.#t[e] = {
				val: n ?? r ?? "",
				def: i ?? a
			} : o && (o === "*" ? this.#n = !0 : this.#t[o] = {
				val: "1",
				def: void 0
			});
		}
	}
	parseinDetail(e, t, n, r) {
		let i = {}, a = e.slice(1 + t, -1);
		for (let { groups: e, index: o, 0: s } of a.matchAll(this.#e)) {
			if (!o) continue;
			let { key: c, val: l, val2: u = "", literal: d } = e;
			if (d) {
				if (d.endsWith("=")) {
					let e = d.length - 1, { ch: s } = w(a, o + e, t, n, r);
					i[d.slice(0, -1)] = {
						k_ln: n,
						k_ch: s - e,
						v_ln: n,
						v_ch: s + 1,
						v_len: 0
					};
				}
				continue;
			}
			if (!c) continue;
			let { ln: f, ch: p } = w(a, o, t, n, r), { ln: m, ch: v } = w(a, o + s.lastIndexOf(l ?? u) - +!l, t, n, r);
			i[c] = {
				k_ln: f,
				k_ch: p,
				v_ln: m,
				v_ch: v,
				v_len: l ? l.length : u.length + 2
			};
		}
		return i;
	}
	#t = {};
	get hPrm() {
		return this.#t;
	}
	#n = !1;
	get isKomeParam() {
		return this.#n;
	}
}, 
// src/sn/Grammar.ts
E = /(?<name>[^\s;\]]+)/, ce = /\r\n?/g, le = /^([^\]]+?])(.*)$/s, ue = /^\[let_ml\s/, D = /^\[endlet_ml\s*]/, de = /\n/g;
function O(e) {
	return (e.match(de) ?? []).length;
}
function k(e) {
	let t = E.exec(e.slice(1, -1))?.groups;
	if (!t) throw `タグ記述【${e}】異常です(タグ解析)`;
	let n = t.name;
	return [n, e.slice(1 + n.length, -1)];
}
var A = class {
	cfg;
	constructor(e) {
		this.cfg = e, this.setEscape("");
	}
	#e;
	#t = "";
	get ce() {
		return this.#t;
	}
	setEscape(e) {
		if (this.#u && e in this.#u) throw "[エスケープ文字] char【" + e + "】が登録済みの括弧マクロまたは一文字マクロです";
		let t = (e, t = "") => `(?:[^"'#;\\]]+(?![^"'#;\\]])|(["'#])(?:${t ? `\\${t}.|(?!\\${String(e)})[^\\${t}\\n]` : `(?!\\${String(e)}).`})*\\${String(e)}` + (t ? `(?=[\\s\\];\\${t}]|$)` : "") + "|;[^\\n]*\\n)*", n = [...e ? [e] : [], ""], r = [...n.map((e, n) => "\\[" + t(n + 1, e) + "]"), ...n.map((e, r) => "\\[" + t(n.length + r + 1, e) + ";[^\\n]*]")].join("|"), i = [...["\\]\\n", "\\[\\]"].map((e) => `\\[(?:'[^'\\n]*'|"[^"\\n]*"|[^${e}"'])*(?:'(?![^'\\n]*')[^${e}]*|"(?![^"\\n]*")[^${e}]*)?]`), "\\[(?:[^\\]\\n]*|[^\\[\\]]*)]"].join("|");
		this.#e = RegExp((e ? `\\${e}\\S|` : "") + "\\n+|\\t+|\\[let_ml\\s+[^\\]]+\\].+?(?=\\[endlet_ml[\\]\\s])|" + r + "|" + i + "|\\[|;[^\\n]*|&[^&\\n]+&|&&?(?:[^\"'#;\\n&]+|([\"'#]).*?\\" + String(n.length * 2 + 1) + `)+|^\\*[^\\s\\[&;\\\\]+|[^\\n\\t\\[;${e ? `\\${e}` : ""}]+`, "gs"), this.#n = RegExp(`[\\w\\s;[\\]*=&｜《》${e ? `\\${e}` : ""}]`), this.#d = RegExp(`[\\n\\t;\\[*&${e ? `\\${e}` : ""}]`), this.#t = e;
	}
	bracket2macro(e, t, n, r) {
		let { name: i, text: a } = e;
		if (!i) throw "[bracket2macro] nameは必須です";
		if (!a) throw "[bracket2macro] textは必須です";
		let o = a.at(0);
		if (!o) throw "[bracket2macro] textは必須です";
		if (a.length !== 2) throw "[bracket2macro] textは括弧の前後を示す二文字を指定してください";
		if (!(i in t)) throw `[bracket2macro] 未定義のタグ又はマクロ[${i}]です`;
		this.#u ??= {};
		let s = a.charAt(1);
		if (o in this.#u) throw "[bracket2macro] text【" + o + "】が登録済みの括弧マクロまたは一文字マクロです";
		if (s in this.#u) throw "[bracket2macro] text【" + s + "】が登録済みの括弧マクロまたは一文字マクロです";
		if (this.#n.test(o)) throw "[bracket2macro] text【" + o + "】は括弧マクロに使用できない文字です";
		if (this.#n.test(s)) throw "[bracket2macro] text【" + s + "】は括弧マクロに使用できない文字です";
		this.#u[s] = "0", this.#u[o] = `[${i} text=`, this.addC2M(`\\${o}[^\\${s}]*\\${s}`, `\\${o}\\${s}`), this.#f(n, r);
	}
	char2macro(e, t, n, r) {
		let { char: i, name: a } = e;
		if (!i) throw "[char2macro] charは必須です";
		if (this.#u ??= {}, i in this.#u) throw "[char2macro] char【" + i + "】が登録済みの括弧マクロまたは一文字マクロです";
		if (this.#n.test(i)) throw "[char2macro] char【" + i + "】は一文字マクロに使用できない文字です";
		if (!a) throw "[char2macro] nameは必須です";
		if (!(a in t)) throw `[char2macro] 未定義のタグ又はマクロ[${a}]です`;
		this.#u[i] = `[${a}]`, this.addC2M(`\\${i}`, `\\${i}`), this.#f(n, r);
	}
	#n;
	#r = /* @__PURE__ */ RegExp("");
	#i = "";
	#a = "";
	addC2M(e, t) {
		this.#i += `${e}|`, this.#a += t, this.#r = RegExp(`(${this.#i}[^${this.#a}]+)`, "g");
	}
	resolveScript(e) {
		let t = e.replaceAll(ce, "\n").match(this.#e)?.flatMap((e, t, n) => {
			if (e === "[") {
				let e = 1 + O(n.slice(0, t).join("")), [r] = n.slice(t, t + 20).join("").split("\n");
				throw `タグが閉じていません（${String(e)}行目）【${r.slice(0, 80)}】引用符の対応も確認してください`;
			}
			if (!this.testTagLetml(e)) return e;
			let r = le.exec(e);
			if (!r) return e;
			let [, i, a] = r;
			return [i, a];
		}) ?? [], n = {
			aToken: t,
			len: t.length,
			aLNum: []
		}, r = 1;
		for (let e = 0; e < t.length; ++e) n.aLNum[e] = r, r += O(t[e]);
		return this.#f(n), this.#c(n), n;
	}
	#o = /^\[(call|loadplugin)\s/;
	#s = /\bfn\s*=\s*[^\s\]]+/;
	#c(e) {
		if (this.cfg) {
			for (let t = e.len - 1; t >= 0; --t) {
				let n = e.aToken[t];
				if (!this.#o.test(n)) continue;
				let [r, i] = k(n);
				this.#l.parse(i);
				let o = this.#l.hPrm.fn;
				if (!o) continue;
				let { val: s } = o;
				if (!s.endsWith("*")) continue;
				e.aToken.splice(t, 1, "	", "; " + n), e.aLNum.splice(t, 1, NaN, NaN);
				let c = r === "loadplugin" ? l.CSS : l.SN, u = this.cfg.matchPath("^" + s.slice(0, -1) + ".*", c);
				for (let r of u) {
					let i = n.replace(this.#s, "fn=" + decodeURIComponent(a(r[c])));
					e.aToken.splice(t, 0, i), e.aLNum.splice(t, 0, NaN);
				}
			}
			e.len = e.aToken.length;
		}
	}
	#l = new T();
	testTagLetml(e) {
		return ue.test(e);
	}
	testTagEndLetml(e) {
		return D.test(e);
	}
	#u = void 0;
	#d;
	#f(e, t = 0) {
		if (this.#u) {
			for (let n = e.len - 1; n >= t; --n) {
				let t = e.aToken[n];
				if (this.testNoTxt(t.at(0) ?? "\n")) continue;
				let r = e.aLNum[n], i = t.match(this.#r);
				if (!i) continue;
				let a = 1;
				for (let t = i.length - 1; t >= 0; --t) {
					let o = i[t], s = this.#u[o.at(0) ?? " "];
					s && (o = s + (s.endsWith("]") ? "" : `'${o.slice(1, -1)}']`)), e.aToken.splice(n, a, o), e.aLNum.splice(n, a, r), a = 0;
				}
			}
			e.len = e.aToken.length;
		}
	}
	testNoTxt(e) {
		return this.#d.test(e);
	}
}, 
// src/ts/Script.ts
j = class e {
	fn;
	grm;
	#e;
	get aToken() {
		return this.#e.aToken;
	}
	get aLNum() {
		return this.#e.aLNum;
	}
	#t = Object.create(null);
	constructor(e, t, n = new A()) {
		this.fn = e, this.grm = n, this.#e = n.resolveScript(t), this.#n();
	}
	#n() {
		let e = Object.create(null), t = !1;
		this.aToken.forEach((n, r) => {
			t ? this.grm.testTagEndLetml(n) && (t = !1) : n.charCodeAt(0) === 42 && n.length > 1 ? e[n.trim()] = r + 1 : this.grm.testTagLetml(n) && (t = !0);
		}), this.#t = e;
	}
	get len() {
		return this.#e.aToken.length;
	}
	static #r = /(\*{2,})([^|]*)/;
	static #i = /^\[macro\s/;
	static #a = /^\[endmacro[\s\]]/;
	label2idx(t, n, r = !1) {
		if (t && !t.startsWith("*")) throw `[jump系] labelは*で始まります：${t}`;
		let i = t.match(e.#r);
		if (!i) return this.#t[t];
		let a = i[1];
		if (i[2] === "before") for (let t = n - 1; t >= 0; --t) {
			if (r && e.#i.test(this.aToken[t])) return;
			if (this.aToken[t] === a) return t + 1;
		}
		else if (i[2] === "after") for (let t = n + 1; t < this.len; ++t) {
			if (e.#a.test(this.aToken[t])) return;
			if (this.aToken[t] === a) return t + 1;
		}
	}
	defC2M(e, t, n, r) {
		this.grm[e](t, n, this.#e, r), this.#n();
	}
}, 
// src/sn/RubySpliter.ts
et = /^\w+｜{"/, tt = /^\*.?$/;
function M(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
var N = class e {
	static #e = "ヽ";
	static setting(t) {
		t.sesame && (e.#e = t.sesame);
	}
	static getSesame() {
		return e.#e;
	}
	static destroy() {
		e.#e = "ヽ";
	}
	#t = () => {};
	init(e) {
		this.#t = e;
	}
	static #n;
	static setEscape(t) {
		e.#n = RegExp((t ? `(?<ce>\\${t}\\S)|` : "") + e.#r, "gs");
	}
	static #r = "｜(?<str>[^《\\n]+)《(?<ruby>[^》\\n]+)》|(?:(?<kan>[⺀-⿟々〇〻㐀-鿿豈-﫿]+[ぁ-ヿ]*|[^　｜《》\\n])《(?<kan_ruby>[^》\\n]+)》)|(?<txt>[\\uD800-\\uDBFF][\\uDC00-\\uDFFF]|[^｜《》]+?|.)";
	putTxt(t) {
		for (let { groups: n } of t.matchAll(e.#n)) {
			let { ruby: e, kan_ruby: t, kan: r = "", ce: i, txt: a = "", str: o = "" } = n;
			if (e) this.putTxtRb(M(o), e);
			else if (t) this.putTxtRb(r, t);
			else if (i) this.#t(i.slice(1), "");
			else for (let e of Array.from(a)) this.#t(e, "");
		}
	}
	putTxtRb(t, n) {
		if (et.test(n)) {
			this.#t(t, n);
			return;
		}
		let r = Array.from(t), i = r.length;
		if (tt.test(n)) {
			let t = "center｜" + (n === "*" ? e.#e : n.charAt(1));
			for (let e of r) this.#t(e, t);
			return;
		}
		if (i === 1 || !n.includes(" ")) {
			this.#t(t, M(n));
			return;
		}
		let a = n.split(" "), o = a.length, s = o > i ? o : i;
		for (let e = 0; e < s; ++e) this.#t(e < i ? r[e] : "", e < o ? M(a[e]) : "");
	}
}, 
// src/sn/Areas.ts
P = class e {
	#e = {};
	clear() {
		this.#e = {};
	}
	static from(t) {
		let n = new e();
		return n.#e = { ...t }, n;
	}
	val() {
		return { ...this.#e };
	}
	search(e) {
		return Object.entries(this.#e).some(([t, n]) => e >= parseInt(t) && e <= n);
	}
	record(e) {
		if (!this.search(e)) {
			for (let [t, n] of Object.entries(this.#e)) if (n + 1 === e) {
				String(e + 1) in this.#e ? (this.#e[t] = this.#e[e + 1], delete this.#e[e + 1]) : this.#e[t] = e;
				return;
			}
			String(e + 1) in this.#e ? (this.#e[e] = this.#e[e + 1], delete this.#e[e + 1]) : this.#e[e] = e;
		}
	}
	erase(e) {
		if (this.search(e)) {
			if (String(e) in this.#e) this.#e[e] > e && (this.#e[e + 1] = this.#e[e]), delete this.#e[e];
			else for (let [t, n] of Object.entries(this.#e)) if (!(e < parseInt(t) || n < e)) {
				if (this.#e[t] === e) {
					this.#e[t] = e - 1;
					return;
				}
				this.#e[e + 1] = n, this.#e[t] = e - 1;
				return;
			}
		}
	}
	get count() {
		return Object.keys(this.#e).length;
	}
	toString() {
		let e = "";
		for (let t of Object.keys(this.#e).map((e) => parseInt(e)).sort((e, t) => e - t)) e += t === this.#e[t] ? "," + String(t) : "," + String(t) + "~" + String(this.#e[String(t)]);
		return e;
	}
}, 
// src/ts/Tsy.ts
F = [
	"alpha",
	"left",
	"top",
	"width",
	"height",
	"rotation",
	"scale_x",
	"scale_y",
	"pivot_x",
	"pivot_y"
], I = [
	"alpha",
	"x",
	"y",
	"width",
	"height",
	"scale_x",
	"scale_y",
	"rotate"
], t = {
	alpha: 1,
	left: 0,
	top: 0,
	rotation: 0,
	scale_x: 1,
	scale_y: 1,
	pivot_x: 0,
	pivot_y: 0
};
function R(e, t, n = F) {
	let r = {}, i = (t, n) => {
		if (!n) return;
		let i = n.startsWith("="), a = i ? n.slice(1) : n;
		if (!a) return;
		let [o = "0", s] = a.split(","), c = parseFloat(o);
		if (!Number.isFinite(c)) throw `[${e}] ${t}の値が不正です：${n}`;
		if (s) {
			let r = parseFloat(s);
			if (!Number.isFinite(r)) throw `[${e}] ${t}の値が不正です：${n}`;
			let i = Math.min(c, r), o = Math.max(c, r);
			c = a.includes(".") || /^(alpha|scale_[xy])$/.test(t) ? i + Math.random() * (o - i) : i + Math.floor(Math.random() * (o - i + 1));
		}
		r[t] = {
			v: c,
			rel: i
		};
	};
	for (let e of n) i(e, t[e]);
	return n.includes("left") && (t.left === void 0 && i("left", t.x), t.top === void 0 && i("top", t.y)), r;
}
var z = /\(\s*(?:(?<x>[-=\d.]+)|(['"])(?<x2>.*?)\2)?(?:\s*,\s*(?:(?<y>[-=\d.]+)|(['"])(?<y2>.*?)\5)?(?:\s*,\s*(?:(?<o>[-=\d.]+)|(['"])(?<o2>.*?)\8))?)?|(?<json>\{[^{}]*})/g;
function nt(e, t, n = F) {
	let r = [];
	for (let { groups: i } of t.matchAll(z)) {
		let { x: t, x2: a, y: o, y2: s, o: c, o2: l, json: u } = i, d = {};
		if (u) {
			let t;
			try {
				t = JSON.parse(u);
			} catch (t) {
				throw `[${e}] path内のJSONが不正です：${u} ${String(t)}`;
			}
			for (let [e, n] of Object.entries(t)) d[e] = String(n);
		} else {
			let e = t ?? a;
			e && (d.x = e);
			let n = o ?? s;
			n && (d.y = n);
			let r = c ?? l;
			r && (d.alpha = r);
		}
		r.push(R(e, d, n));
	}
	return r;
}
function B(e) {
	return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
}
var V = {
	"Back.In": (e) => e === 1 ? 1 : e * e * (2.70158 * e - 1.70158),
	"Back.InOut": (e) => (e *= 2) < 1 ? .5 * (e * e * (3.5949095 * e - 2.5949095)) : .5 * ((e -= 2) * e * (3.5949095 * e + 2.5949095) + 2),
	"Back.Out": (e) => e === 0 ? 0 : --e * e * (2.70158 * e + 1.70158) + 1,
	"Bounce.In": (e) => 1 - B(1 - e),
	"Bounce.InOut": (e) => e < .5 ? (1 - B(1 - e * 2)) * .5 : B(e * 2 - 1) * .5 + .5,
	"Bounce.Out": (e) => B(e),
	"Circular.In": (e) => 1 - Math.sqrt(1 - e * e),
	"Circular.InOut": (e) => (e *= 2) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1),
	"Circular.Out": (e) => Math.sqrt(1 - --e * e),
	"Cubic.In": (e) => e * e * e,
	"Cubic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2),
	"Cubic.Out": (e) => --e * e * e + 1,
	"Elastic.In": (e) => e === 0 ? 0 : e === 1 ? 1 : -(2 ** (10 * (e - 1))) * Math.sin((e - 1.1) * 5 * Math.PI),
	"Elastic.InOut": (e) => e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? -.5 * 2 ** (10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) : .5 * 2 ** (-10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) + 1,
	"Elastic.Out": (e) => e === 0 ? 0 : e === 1 ? 1 : 2 ** (-10 * e) * Math.sin((e - .1) * 5 * Math.PI) + 1,
	"Exponential.In": (e) => e === 0 ? 0 : 1024 ** (e - 1),
	"Exponential.InOut": (e) => e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? .5 * 1024 ** (e - 1) : .5 * (-(2 ** (-10 * (e - 1))) + 2),
	"Exponential.Out": (e) => e === 1 ? 1 : 1 - 2 ** (-10 * e),
	"Linear.None": (e) => e,
	"Quadratic.In": (e) => e * e,
	"Quadratic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e : -.5 * (--e * (e - 2) - 1),
	"Quadratic.Out": (e) => e * (2 - e),
	"Quartic.In": (e) => e * e * e * e,
	"Quartic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e * e : -.5 * ((e -= 2) * e * e * e - 2),
	"Quartic.Out": (e) => 1 - --e * e * e * e,
	"Quintic.In": (e) => e * e * e * e * e,
	"Quintic.InOut": (e) => (e *= 2) < 1 ? .5 * e * e * e * e * e : .5 * ((e -= 2) * e * e * e * e + 2),
	"Quintic.Out": (e) => --e * e * e * e * e + 1,
	"Sinusoidal.In": (e) => 1 - Math.sin((1 - e) * Math.PI / 2),
	"Sinusoidal.InOut": (e) => .5 * (1 - Math.sin(Math.PI * (.5 - e))),
	"Sinusoidal.Out": (e) => Math.sin(e * Math.PI / 2)
};
function H(e) {
	if (!e) return "Linear.None";
	if (!V[e]) throw `異常なease指定です：${e}`;
	return e;
}
function n(e) {
	return V[H(e)];
}
function U(e, t) {
	if (t.id) return `frm
${t.id}`;
	let n = t.name ?? t.layer ?? "";
	if (!n) throw `[${e}] トゥイーンが指定されていません（name／layerのどちらも無し）`;
	return n;
}
// src/ts/Txt.ts
function r(e) {
	N.setEscape(e);
}
r("");
var it = [
	"span",
	"add",
	"add_close",
	"grp",
	"tcy",
	"link",
	"endlink",
	"del",
	"gotxt"
];
function G(e) {
	if (e === void 0) return;
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
function K(e) {
	let t = [], n = "", r = "", i, a, o, s, c, l, u = [], d = (e, u, d, f) => {
		let p = n + (c?.style ?? "") + (d?.style ?? ""), m = r + (c?.r_style ?? "") + (d?.r_style ?? ""), v = d?.ch_in_style ?? c?.ch_in_style ?? i, g = d?.ch_out_style ?? c?.ch_out_style ?? a, _ = G(d?.wait) ?? G(c?.wait) ?? o, { ra: h, ruby: y } = u ? function(e) {
			let t = e.indexOf("｜");
			if (t > 0) {
				let n = e.slice(0, t);
				if (J.includes(n)) return {
					ra: n,
					ruby: e.slice(t + 1)
				};
			}
			return { ruby: e };
		}(u) : {
			ra: void 0,
			ruby: void 0
		}, b = h ?? s;
		t.push({
			c: e,
			...y ? { r: y } : {},
			...b ? { ra: b } : {},
			...p ? { s: p } : {},
			...m ? { rs: m } : {},
			...f ? { tcy: f } : {},
			...l ? { lnk: l } : {},
			...v === void 0 ? {} : { cis: v },
			...g === void 0 ? {} : { cos: g },
			..._ === void 0 ? {} : { w: _ }
		});
	}, f = new N();
	return f.init((e, f) => {
		let p = f ? function(e) {
			let t = e.indexOf("｜");
			if (t < 1) return;
			let n = e.slice(0, t);
			if (!it.includes(n)) return;
			let r = e.slice(t + 1);
			try {
				return {
					cmd: n,
					o: r ? JSON.parse(r) : {}
				};
			} catch {
				return {
					cmd: n,
					o: {}
				};
			}
		}(f) : void 0;
		if (!p) {
			d(e, f);
			return;
		}
		let { o: m } = p;
		switch (p.cmd) {
			case "span":
				n = m.style ?? "", r = m.r_style ?? "", i = m.ch_in_style, a = m.ch_out_style, o = G(m.wait), m.r_align && (s = m.r_align);
				break;
			case "add":
				c = m;
				break;
			case "add_close":
				c = void 0;
				break;
			case "link":
				u.push({
					sty: n,
					rSty: r
				}), n += m.style ?? "", r += m.r_style ?? "", l = {
					label: m.label ?? "",
					fn: m.fn ?? "",
					call: m.call === "true",
					arg: m.arg ?? "",
					...m.url ? { url: m.url } : {},
					...m.onenter ? { onenter: m.onenter } : {},
					...m.onleave ? { onleave: m.onleave } : {},
					...m.style_hover ? { sh: m.style_hover } : {},
					...m.style_clicked ? { sc: m.style_clicked } : {},
					...m.r_style_hover ?? m.style_hover ? { rsh: m.r_style_hover ?? m.style_hover } : {},
					...m.r_style_clicked ?? m.r_style ? { rsc: m.r_style_clicked ?? m.r_style } : {},
					...m.hint ? { hint: m.hint } : {},
					...m.hint_style ? { hs: m.hint_style } : {},
					...m.hint_opt ? { ho: m.hint_opt } : {},
					...m.clickse ? {
						clickse: m.clickse,
						clicksebuf: m.clicksebuf
					} : {},
					...m.enterse ? {
						enterse: m.enterse,
						entersebuf: m.entersebuf
					} : {},
					...m.leavese ? {
						leavese: m.leavese,
						leavesebuf: m.leavesebuf
					} : {}
				};
				break;
			case "endlink": {
				let e = u.pop();
				e && (n = e.sty, r = e.rSty), l = void 0;
				break;
			}
			case "tcy":
				d(m.t ?? "", m.r, m, !0);
				break;
			case "grp": m.pic && (d("　", m.r, m), Object.assign(t.at(-1), {
				pic: m.pic,
				...G(m.width) === void 0 ? {} : { gw: G(m.width) },
				...G(m.height) === void 0 ? {} : { gh: G(m.height) },
				...G(m.x) === void 0 ? {} : { gx: G(m.x) },
				...G(m.y) === void 0 ? {} : { gy: G(m.y) }
			}));
		}
	}), f.putTxt(e), t;
}
function q(e) {
	return e.map((e) => e.c).join("");
}
var J = [
	"start",
	"left",
	"center",
	"right",
	"justify",
	"121",
	"even",
	"1ruby"
], 
// src/ts/Log.ts
at = 64, Y = (e) => e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"), X = (e) => Y(e).replaceAll("'", "&#39;");
function Z(e) {
	return function(e) {
		let t = "";
		for (let n of e) {
			if (n.c === "\n") {
				t += "<br/>";
				continue;
			}
			let e = Y(n.c), r = n.r ? `<ruby>${e}<rt${n.rs ? ` style='${X(n.rs)}'` : ""}>${Y(n.r)}</rt></ruby>` : e, i = (n.s ?? "") + (n.tcy ? "text-combine-upright: all;" : "");
			t += i ? `<span style='${X(i)}'>${r}</span>` : r;
		}
		return t;
	}(K(e));
}
var ot = class {
	maxLen;
	#e = [];
	#t = "";
	#n = {};
	#r = "";
	constructor(e = () => at) {
		this.maxLen = e;
	}
	add(e) {
		this.#t += e;
	}
	setPlaceKey(e) {
		e ? this.#r ||= e : this.#r = "";
	}
	placeKeyOf(e) {
		return e < 0 ? "" : e < this.#e.length ? this.#e[e]?.place ?? "" : e === this.#e.length ? this.#r : "";
	}
	setAttr(e) {
		this.#n = e;
	}
	pagebreak() {
		let e = Z(this.#t);
		this.#t = "";
		let t = this.#n;
		this.#n = {};
		let n = this.#r;
		if (this.#r = "", !e) return;
		let r = this.maxLen();
		this.#e.push({
			...t,
			text: e,
			...n ? { place: n } : {}
		}) > r && (this.#e = this.#e.slice(-r));
	}
	reset(e = "") {
		this.#e = [], this.#t = e, this.#n = {}, this.#r = "";
	}
	json() {
		return JSON.stringify([...this.#e, {
			...this.#n,
			text: Z(this.#t),
			...this.#r ? { place: this.#r } : {}
		}]);
	}
	playback(e) {
		try {
			let t = JSON.parse(e);
			this.#e = Array.isArray(t) ? t : [];
		} catch {
			this.#e = [];
		}
		this.#t = "", this.#n = {}, this.#r = "";
	}
}, 
// src/sn/PlgTag.ts
Q = /* @__PURE__ */ new Map();
function st(e) {
	return Q.get(e);
}
function ct(e) {
	return Q.has(e);
}
function lt() {
	return [...Q.keys()];
}
// src/ts/ScriptEngine.ts
var ut = /* @__PURE__ */ e({ ScriptEngine: () => $ }), $ = class e {
	static #e = new T();
	static parseTag(t) {
		let [n, r] = k(t);
		e.#e.parse(r);
		let i = {};
		for (let [t, n] of Object.entries(e.#e.hPrm)) i[t] = n.val;
		return {
			name: n,
			args: i
		};
	}
	#t(t) {
		let [n, r] = k(t), i = e.#e;
		i.parse(r);
		let a = i.hPrm, o = a.cond?.val;
		if (o !== void 0) {
			if (!o || o.startsWith("&")) throw "属性condは「&」が不要です";
			let e = this.#I.parse(o), t = String(e);
			if (!e || t === "null" || t === "undefined" || t === "false") return;
		}
		let s = this.#H.at(-1), c = Object.create(null);
		if (i.isKomeParam) {
			if (!s) throw "属性「*」はマクロのみ有効です";
			Object.assign(c, s.hArgs);
		}
		for (let [e, { val: t, def: n }] of Object.entries(a)) {
			let r = t;
			if (r.startsWith("%")) {
				if (!s) throw "属性「%」はマクロ定義内でのみ使用できます（そのマクロの引数を示す簡略文法であるため）";
				let t = s.hArgs[r.slice(1)];
				if (t) {
					c[e] = t;
					continue;
				}
				if (n === void 0 || n === "null") continue;
				r = n;
			}
			(r = this.#I.getValAmpersand(r)) === "undefined" ? n !== void 0 && (r = this.#I.getValAmpersand(n)) !== "undefined" && (c[e] = r) : c[e] = r;
		}
		return {
			name: n,
			args: c
		};
	}
	static #n(e, t, n) {
		return c(n, `[${e}] ${t}`);
	}
	#r(t, n, r) {
		let i = e.#n(t, n, r);
		if (i <= -1 || i >= 1) return i;
		let { w: a, h: o } = this.#i(), s = n === "left" ? a : o;
		return Number.isFinite(s) ? i * s : i;
	}
	#i() {
		return {
			w: Number(this.#F.get("tmp:const.sn.config.window.width")),
			h: Number(this.#F.get("tmp:const.sn.config.window.height"))
		};
	}
	static #a(t, n, r, i) {
		return r === void 0 ? i : e.#n(t, n, r);
	}
	static #o(e) {
		return e < 0 ? 0 : e > 1 ? 1 : e;
	}
	static #s = /* @__PURE__ */ new Set([
		"playbgm",
		"stopbgm",
		"fadebgm",
		"fadeoutbgm",
		"wl",
		"wb"
	]);
	static #c(t, n) {
		return e.#s.has(t) ? "BGM" : n.buf || "SE";
	}
	static #l = "SYS";
	static #u = 999e3;
	static #d(e, t) {
		let { reg: n, flags: r } = t;
		if (!n) throw `[${e}] regは必須です`;
		return r ? new RegExp(n, r) : new RegExp(n);
	}
	static #f(e) {
		let t = (e ?? "").split(",").map((e) => e.trim()).filter((e) => e !== "");
		return t.length > 0 ? t : null;
	}
	static #p = {
		fill: "color",
		fontSize: "font-size",
		fontFamily: "font-family",
		fontWeight: "font-weight",
		fontStyle: "font-style",
		align: "text-align",
		letterSpacing: "letter-spacing",
		lineHeight: "line-height"
	};
	static #m(t) {
		if (!t.trimStart().startsWith("{")) return t;
		let n;
		try {
			n = JSON.parse(t);
		} catch {
			return t;
		}
		return Object.entries(n).map(([t, n]) => {
			let r = e.#p[t];
			return r ? `${r}: ${typeof n == "number" && r !== "line-height" && r !== "font-weight" ? `${String(n)}px` : String(n)};` : "";
		}).join("");
	}
	static #h = [
		"alpha",
		"x",
		"y",
		"width",
		"height",
		"scale_x",
		"scale_y",
		"rotate"
	];
	static #g = [
		"width",
		"height",
		"rotation",
		"pivot_x",
		"pivot_y",
		"scale_x",
		"scale_y",
		"alpha"
	];
	static #_(t, n) {
		let r = {};
		n.visible !== void 0 && (r.visible = n.visible !== "false");
		for (let i of e.#h) {
			let a = n[i];
			a !== void 0 && Object.assign(r, { [i]: e.#n(t, i, a) });
		}
		return n.b_color !== void 0 && (r.b_color = n.b_color), r;
	}
	static #v(e, t, n) {
		let r = t.path ? nt(e, t.path, n) : void 0;
		return {
			...r?.length ? { aPath: r } : {},
			...t.chain ? { chain: t.chain } : {}
		};
	}
	static argPage(e, t) {
		let n = e.page ?? t;
		if (n === "fore" || n === "back") return n;
		throw `属性 page【${n}】が不正です`;
	}
	static #y(e, t, n) {
		let r = t.page ?? n;
		if (r === "fore" || r === "back" || r === "both") return r;
		throw `[${e}] 属性 page【${r}】が不正です`;
	}
	#b;
	#x = 0;
	#S = "mes";
	#C = Object.create(null);
	#w = Object.create(null);
	#T(e) {
		return e === "back" ? this.#w : this.#C;
	}
	#E = !1;
	get clearOnResume() {
		return this.#E;
	}
	set clearOnResume(e) {
		this.#E = e;
	}
	#D = Object.create(null);
	#O = Object.create(null);
	#k = Object.create(null);
	#A = Object.create(null);
	#j(e, t) {
		this.#A[e] = t, this.#F.setNochk("save:const.sn.loopPlaying", JSON.stringify(this.#A));
	}
	#M = Object.create(null);
	#N = 0;
	forgetFadeOut(e, t) {
		(t === void 0 || this.#M[e]?.gen === t) && delete this.#M[e];
	}
	#P(e) {
		e in this.#A && (delete this.#A[e], this.#F.setNochk(`save:const.sn.sound.${e}.fn`, "")), this.#F.setNochk("save:const.sn.loopPlaying", JSON.stringify(this.#A));
	}
	#F = new te();
	#I = new se(this.#F);
	#L() {
		return !!this.#F.get("mp:const.sn.macro");
	}
	#R = new ot(() => {
		let e = Number(this.#F.get("tmp:const.sn.config.log.max_len"));
		return Number.isFinite(e) && e > 0 ? e : 64;
	});
	get #z() {
		return this.#F.get("game:sn.doRecLog") === !0;
	}
	get chWait() {
		let e = this.#F.get("tmp:const.sn.isKidoku") === !0;
		if (this.#F.get(e ? "sys:sn.tagCh.doWait_Kidoku" : "sys:sn.tagCh.doWait") === !1) return 0;
		let t = Number(this.#F.get(e ? "sys:sn.tagCh.msecWait_Kidoku" : "sys:sn.tagCh.msecWait"));
		return Number.isFinite(t) && t >= 0 ? t : 10;
	}
	nowAutowc() {
		let e = Array.from(String(this.#F.get("save:const.sn.autowc.text") ?? "")), t = String(this.#F.get("save:const.sn.autowc.time") ?? "").split(","), n = {};
		return e.forEach((e, r) => {
			n[e] = W(t[r] ?? 0);
		}), {
			enabled: this.#F.get("save:const.sn.autowc.enabled") === !0,
			h: n
		};
	}
	#B = {
		in: /* @__PURE__ */ new Set([d]),
		out: /* @__PURE__ */ new Set([d])
	};
	#V = [];
	#H = [];
	#U = Object.create(null);
	#W = Object.create(null);
	#G = Object.create(null);
	#K = !1;
	#q = Object.create(null);
	macroPos(t, n) {
		let r = this.#q[t];
		if (r.scr === n) return r.idx;
		let i = n.aToken.flatMap((e, t) => e === r.tkn ? [t] : [])[r.nth] ?? n.aToken.findIndex((n) => {
			if (!n.startsWith("[macro")) return !1;
			let { name: r, args: i } = e.parseTag(n);
			return r === "macro" && i.name === t;
		});
		if (i < 0) throw `マクロ[${t}]の定義が見つかりません`;
		return r.scr = n, r.idx = i + 1, r.idx;
	}
	static REG_NG4MAC_NM = /["'#;\\\]　]+/;
	static RESERVED_TAGS = /* @__PURE__ */ new Set(/* @__PURE__ */ "add_lay.current.add_face.lay.clear_lay.trans.wt.finish_trans.set_cancel_skip.let.let_ml.endlet_ml.let_abs.let_char_at.let_index_of.let_length.let_replace.let_round.let_search.let_substr.tsy.tsy_frame.wait_tsy.stop_tsy.pause_tsy.resume_tsy.quake.stop_quake.wq.title.toggle_full_screen.dump_lay.dump_script.dump_val.dump_stack.pop_stack.clear_text.rec_ch.rec_r.reset_rec.ch_in_style.ch_out_style.autowc.navigate_to.loadplugin.snapshot.close.update_check.window.record_place.save.load.reload_script.copybookmark.erasebookmark.export.import.add_frame.frame.set_frame.let_frame.set_focus.add_filter.clear_filter.enable_filter.def_fx.add_fx.clear_fx.wait_fx.pause_fx.resume_fx.if.elsif.else.endif.r.er.trace.log.jump.call.return.macro.endmacro.char2macro.bracket2macro.button.event.clear_event.enable_event.clearvar.clearsysvar.page.wait.waitclick.l.p.s.ch.endlink.graph.link.ruby2.span.tcy.fadebgm.fadeoutbgm.fadeoutse.fadese.playbgm.playse.stop_allse.stopbgm.stopfadese.stopse.volume.wb.wf.wl.ws.xchgbuf.wv".split("."));
	#J() {
		let t = Object.create(null);
		for (let n of e.RESERVED_TAGS) t[n] = !0;
		for (let e of lt()) t[e] = !0;
		for (let e in this.#q) t[e] = !0;
		return t;
	}
	static registerPlgTag(t, n) {
		if (e.RESERVED_TAGS.has(t)) throw `[${t}]は既存タグ名のため、プラグインタグとして登録できません`;
		if (Q.has(t)) throw `すでに定義済みのタグ[${t}]です`;
		Q.set(t, n);
	}
	constructor(e, t = "") {
		this.#b = e instanceof j ? e : new j(e, t), this.#F.defBuiltin("const.sn.scriptFn", () => this.fn), this.#F.defBuiltin("const.sn.isKidoku", () => this.#K), this.#F.defBuiltin("const.sn.displayState", () => this.#Y), this.#F.defBuiltin("const.Date.getDateStr", () => L()), this.#F.defBuiltin("const.Date.getTime", () => (/* @__PURE__ */ new Date()).getTime()), this.#F.defBuiltin("const.sn.last_page_plain_text", () => function(e) {
			return q(K(e));
		}(this.#C[this.#S] ?? "")), this.#F.defBuiltin("const.sn.last_page_text", () => this.#C[this.#S] ?? ""), this.#F.defBuiltin("const.sn.log.json", () => this.#R.json()), this.#F.defBuiltin("const.sn.key.alternate", () => this.#X.Alt === !0), this.#F.defBuiltin("const.sn.key.command", () => this.#X.Meta === !0), this.#F.defBuiltin("const.sn.key.control", () => this.#X.Control === !0), this.#F.defBuiltin("const.sn.key.end", () => this.#X.End === !0), this.#F.defBuiltin("const.sn.key.escape", () => this.#X.Escape === !0), this.#F.defBuiltin("const.sn.key.back", () => !1), this.#F.defBuiltin("const.sn.Math.PI", () => Math.PI), this.#F.defBuiltin("const.sn.aIfStk.length", () => this.#V.length), this.#F.defBuiltin("const.sn.vctCallStk.length", () => this.#H.length), this.#F.setNochk("save:const.sn.mesLayer", this.#S);
	}
	#Y = !1;
	setFullScr(e) {
		this.#Y = e;
	}
	#X = Object.create(null);
	setKeyDown(e, t) {
		this.#X[e] = t;
	}
	clearKeyDown() {
		this.#X = Object.create(null);
	}
	switchScript(e, t = "", n = 0) {
		let r = t ? this.#Z(e, t, n) : n;
		this.#b = e, this.#x = r;
	}
	#Z(e, t, n) {
		let r = e.label2idx(t, n, this.#L());
		if (r === void 0) throw `ラベル【${t}】がスクリプト【${e.fn}】に見つかりません`;
		return r;
	}
	getVal(e) {
		return this.#F.get(e);
	}
	setValNochk(e, t) {
		this.#F.setNochk(e, t);
	}
	defSetTrigger(e, t) {
		this.#F.defSetTrigger(e, t);
	}
	defSetTriggerSoundVol(e) {
		this.#F.defSetTriggerSoundVol(e);
	}
	defBuiltin(e, t) {
		this.#F.defBuiltin(e, t);
	}
	get fn() {
		return this.#b.fn;
	}
	get idx() {
		return this.#x;
	}
	get lineNum() {
		return this.#b.aLNum[Math.min(this.#x, this.#b.len - 1)] ?? NaN;
	}
	get colNum() {
		let e = Math.min(Math.max(this.#x - 1, 0), this.#b.len - 1), t = this.#b.aLNum[e];
		if (!Number.isFinite(t)) return NaN;
		let n = e;
		for (; n > 0 && this.#b.aLNum[n - 1] === t;) --n;
		let r = 1;
		for (let t = n; t < e; ++t) r += this.#b.aToken[t].length;
		return r;
	}
	get atEnd() {
		return this.#x >= this.#b.len;
	}
	peekUpcomingPicFn() {
		let t = [], n = new Map(Object.entries(this.#D).map(([e, t]) => [e, t.fn]));
		for (let r = this.#x; r < this.#b.len; ++r) {
			let i = this.#b.aToken[r];
			if (i.charCodeAt(0) !== 91) continue;
			let { name: a, args: o } = e.parseTag(i);
			if (a === "l" || a === "p" || a === "s" || a === "waitclick") break;
			if (a === "add_face") {
				o.name && n.set(o.name, o.fn || o.name);
				continue;
			}
			if (a === "trans") {
				let { rule: e } = o;
				e && !e.startsWith("&") && !e.startsWith("%") && t.push(e);
				continue;
			}
			if (a !== "lay") continue;
			let s = o.fn || o.pic;
			if (s && !s.startsWith("&") && !s.startsWith("%") && t.push(s), o.face) for (let e of o.face.split(",")) e.startsWith("&") || e.startsWith("%") || t.push(n.get(e) ?? e);
		}
		return t.filter((e) => !e.startsWith(g));
	}
	peekNextDisplayChar() {
		for (let e = this.#x; e < this.#b.len; ++e) {
			let t = this.#b.aToken[e], n = t.charCodeAt(0);
			if (n !== 9 && n !== 10) return n === 91 || n === 38 || n === 59 || n === 42 && t.length > 1 ? void 0 : t.charAt(0);
		}
	}
	#Q;
	#$;
	#ee = !1;
	get isHalted() {
		return this.#$?.scr === this.#b && this.#$.idx === this.#x;
	}
	get isInHalt() {
		return this.isHalted || this.#H.slice(this.#te()).some((e) => e.halted);
	}
	#te() {
		return this.#H.findLastIndex((e) => e.left) + 1;
	}
	#ne() {
		return this.#H.findLastIndex((e) => e.halted || e.left) + 1;
	}
	static #re = /* @__PURE__ */ new Set([
		"if",
		"elsif",
		"else",
		"s",
		"l",
		"p",
		"waitclick",
		"wait",
		"wt",
		"wv",
		"wait_tsy",
		"wait_fx",
		"wb",
		"wf",
		"wl",
		"ws",
		"wq"
	]);
	#ie(e) {
		return e === "jump" || e === "call" || e === "return" || e === "endmacro" || e === "load" || e === "reload_script" || e === "if" || e === "macro" || e in this.#q;
	}
	halt() {
		this.#$ = {
			scr: this.#b,
			idx: this.#x
		};
	}
	abortJump() {
		let e = this.#Q;
		return e ? (this.#Q = void 0, this.#b = e.scr, this.#x = e.idx, this.#H.splice(0, 1e400, ...e.aCallStk), this.#V.splice(0, 1e400, ...e.aIfStk), this.#F.setMp(e.hMp), this.#U = e.hLocalEvt, this.#ee = !1, this.halt(), !0) : !1;
	}
	leaveHaltedCall() {
		let e = this.#H.findLastIndex((e) => e.halted);
		if (!(e < 0 || this.#H[e].left)) for (let t = e; t < this.#H.length; ++t) this.#H[t] = {
			...this.#H[t],
			left: !0
		};
	}
	jumpToLabel(e) {
		let t = this.#b.label2idx(e, this.#x, this.#L());
		if (t === void 0) throw `[button] ラベル【${e}】が見つかりません`;
		this.#x = t;
	}
	callToLabel(e, t = !0, n = !0) {
		let r = this.#b.label2idx(e, this.#x, this.#L());
		if (r === void 0) throw `[button] ラベル【${e}】が見つかりません`;
		this.#ae(n), t && (this.#E = !1), this.#x = r;
	}
	callToScript(e, t = "", n = !0, r = !0) {
		t && this.#Z(e, t, 0), this.#ae(r), n && (this.#E = !1), this.switchScript(e, t);
	}
	#ae(e) {
		let t = this.isHalted;
		e && !t && --this.#x, this.#_e(this.#x), t && (this.#H.at(-1).halted = { clearOnResume: this.#E });
	}
	nowScrIdx() {
		let e = this.#H[this.#ne()];
		return e ? {
			fn: e.fn,
			idx: e.returnIdx
		} : {
			fn: this.fn,
			idx: this.#x
		};
	}
	#oe = !1;
	noteMark() {
		this.#oe = !0;
	}
	recordPlace() {
		let { fn: e, idx: t } = this.nowScrIdx();
		this.#F.setNochk("save:const.sn.scriptFn", e), this.#F.setNochk("save:const.sn.scriptIdx", t);
	}
	nowMarkPart() {
		this.#F.setNochk("save:const.sn.sLog", this.#R.json()), this.#F.setNochk("save:const.sn.haltFloor", this.#ne() > 0);
		let e = { ...this.#C };
		this.#se !== void 0 && this.#ce(e, this.#se);
		let t = this.#V.slice(0, this.#H[this.#ne()]?.lenIfStk);
		return {
			hSave: this.#F.cloneNs("game"),
			aIfStk: t.slice(Math.max(0, t.lastIndexOf(-1))),
			hTxt: e,
			hTxtBk: { ...this.#w }
		};
	}
	restoreMarkPart(e) {
		if (this.#F.setNs("game", e.hSave), e.hLayCls) {
			for (let e of Object.keys(this.#k)) delete this.#k[e];
			Object.assign(this.#k, e.hLayCls);
		}
		this.#C = Object.assign(Object.create(null), e.hTxt), this.#w = Object.assign(Object.create(null), e.hTxtBk), this.#se = void 0, this.#S = String(this.#F.get("save:const.sn.mesLayer") ?? this.#S), this.#R.playback(String(this.#F.get("save:const.sn.sLog") ?? "[]")), this.#F.setMp({}), this.#$ = void 0, this.#ee = !1, this.#Q = void 0, this.#V.length = 0, this.#V.push(...e.aIfStk), this.#De.length = 0, this.#H.length = 0, e.hSave["const.sn.haltFloor"] && this.#H.push({
			fn: String(e.hSave["const.sn.scriptFn"]),
			returnIdx: Number(e.hSave["const.sn.scriptIdx"]),
			lenIfStk: 0,
			hMp: {},
			hArgs: {},
			scr: this.#b,
			halted: { clearOnResume: !1 }
		}), this.clearEvent();
		for (let e of Object.keys(this.#A)) delete this.#A[e];
		for (let e of Object.keys(this.#M)) this.forgetFadeOut(e);
		try {
			let e = JSON.parse(String(this.#F.get("save:const.sn.loopPlaying", "{}")));
			Object.assign(this.#A, e);
		} catch {}
	}
	cloneSys() {
		return this.#F.cloneNs("sys");
	}
	setSys(e) {
		this.#F.setNs("sys", e);
	}
	setPageLogKey(e) {
		this.#R.setPlaceKey(e);
	}
	#se;
	finishTransTxt() {
		let e = this.#se;
		e !== void 0 && (this.#se = void 0, this.transDone(e));
	}
	transDone(e) {
		this.#ce(this.#C, e);
	}
	#ce(e, t) {
		for (let n of Object.keys(e)) (!t || t.includes(n)) && (e[n] = this.#w[n] ?? "");
	}
	get isKidoku() {
		return this.#K;
	}
	#le() {
		let e = this.#G[this.fn] ??= new P();
		this.#H.length > this.#ne() ? e.record(this.#x) : (this.#K = e.search(this.#x), this.#K || e.record(this.#x));
	}
	#ue() {
		this.#G[this.fn]?.erase(this.#x), this.#K = !1;
	}
	getKidoku() {
		let e = {};
		for (let [t, n] of Object.entries(this.#G)) e[t] = n.val();
		return e;
	}
	setKidoku(e) {
		for (let e in this.#G) delete this.#G[e];
		this.#K = !1;
		for (let [t, n] of Object.entries(e)) this.#G[t] = P.from(n);
	}
	clearKidoku() {
		for (let e of Object.values(this.#G)) e.clear();
		this.#K = !1;
	}
	get autoEnabled() {
		return this.#de("sn.auto.enabled");
	}
	get skipEnabled() {
		return this.#de("sn.skip.enabled");
	}
	get skipAll() {
		return this.#de("sn.skip.all");
	}
	#de(e) {
		return this.#F.get(`tmp:${e}`) === !0;
	}
	get tagLEnabled() {
		return this.#F.get("tmp:sn.tagL.enabled") !== !1;
	}
	cancelAutoSkip() {
		this.#F.set("tmp:sn.skip.enabled", !1), this.#F.set("tmp:sn.skip.all", !1), this.#F.set("tmp:sn.auto.enabled", !1), this.tagLEnabled || this.#F.set("tmp:sn.tagL.enabled", !0);
	}
	get isNextKidoku() {
		let e = this.fn, t = this.#x, n = this.#b.len, r = this.#H.length > this.#ne() ? this.#H.at(-1) : void 0;
		return r && (e = r.fn, t = r.returnIdx, n = r.scr.len), t >= n ? !1 : this.#G[e]?.search(t) ?? !1;
	}
	#fe(e) {
		if (e === "s" || e === "waitclick") this.cancelAutoSkip();
		else {
			if (this.autoEnabled) return {
				mode: "auto",
				msec: this.#me(e === "p")
			};
			if (this.skipEnabled) {
				if (!this.skipAll && !this.isNextKidoku) {
					this.cancelAutoSkip();
					return;
				}
				return e === "p" && this.#pe() !== "s" ? void 0 : {
					mode: "skip",
					msec: 0
				};
			}
		}
	}
	#pe() {
		let e = this.#F.get("sys:sn.skip.mode");
		return e == null ? "s" : String(e);
	}
	#me(e) {
		let t = e ? "sn.auto.msecPageWait" : "sn.auto.msecLineWait", n = Number(this.#F.get(`sys:${t}${this.isKidoku ? "_Kidoku" : ""}`));
		return Number.isFinite(n) && n > 0 ? n : e ? 3500 : 500;
	}
	getEvent(e) {
		let t = e.toLowerCase();
		return this.#U[t] ?? this.#W[t];
	}
	clearEvent(e = !1) {
		if (!e) this.#U = Object.create(null);
		else for (let e in this.#W) delete this.#W[e];
	}
	#he() {
		let e = this.#U;
		return this.#U = Object.create(null), e;
	}
	beginEvent(e) {
		let t = this.getEvent(e);
		if (!t) return;
		this.#F.set("tmp:sn.eventArg", t.arg), this.#F.set("tmp:sn.eventLabel", t.label);
		let n = !t.call && !t.url;
		return this.#ge = n ? this.#U : void 0, n && this.clearEvent(), t;
	}
	#ge;
	restoreRsvEvt() {
		this.#ge && (this.#U = this.#ge), this.#ge = void 0;
	}
	#_e(e, t = !0, n = {}) {
		this.#H.push({
			fn: this.fn,
			returnIdx: e,
			lenIfStk: this.#V.length,
			hMp: this.#F.cloneMp(),
			hArgs: n,
			scr: this.#b,
			...t ? { hEvt: this.#he() } : {}
		}), this.#V.push(-1);
	}
	setCfgInit({ tagch_msecwait: e, auto_msecpagewait: t }, n = "") {
		this.#F.setSysDefault({
			"sn.tagCh.msecWait": e,
			"sn.tagCh.msecWait_Kidoku": e,
			"sn.auto.msecPageWait": t,
			"sn.auto.msecPageWait_Kidoku": t,
			"const.sn.cfg.ns": n
		});
	}
	#ve = {};
	setDebugLog(e) {
		this.#ve = e;
	}
	dumpVars() {
		return this.#F.dump();
	}
	#ye() {
		return `${this.fn}:${String(this.lineNum)} (i:${String(this.#x)} cs:${String(this.#H.length)})`;
	}
	step(t = []) {
		for (this.#$ = void 0, this.#ge = void 0, this.#E && !this.#ee && (this.#E = !1, this.#Ne(), this.#C[this.#S] = "", t.push({
			t: "chgStr",
			nm: this.#S,
			page: "fore",
			str: "",
			hard: !0
		})); this.#ee || this.#x < this.#b.len;) {
			if (this.#ee) return this.#ee = !1, this.halt(), this.cancelAutoSkip(), t.push({
				t: "stop",
				kind: "s",
				key: `${this.fn}:${String(this.#x)}`,
				nm: this.#S
			}), t;
			this.#le();
			let n = this.#b.aToken[this.#x++];
			this.#ve.token && n.trim() !== "" && console.log(`🌱 トークン ${this.#ye()} %c【${n}】`, "background-color:#350;");
			let r = n.charCodeAt(0);
			if (r === 9 || r === 10) continue;
			if (r === 91) {
				let r;
				try {
					r = this.#t(n);
				} catch (t) {
					let r = e.parseTag(n).name;
					throw (this.#ie(r) || e.#re.has(r)) && (--this.#x, this.halt()), t;
				}
				if (!r) continue;
				let { name: i, args: a } = r;
				this.#ve.tag && console.log(`🌲 タグ解析 ${this.#ye()} %c[${i} %o]`, "background-color:#30B;", { ...a });
				let o = this.#x - 1;
				this.#Q = i !== "if" && this.#ie(i) ? {
					scr: this.#b,
					idx: o,
					aCallStk: [...this.#H],
					aIfStk: [...this.#V],
					hMp: this.#F.cloneMp(),
					hLocalEvt: this.#U
				} : void 0;
				try {
					if (this.#Ce(i, a, t) === "stop") return t;
				} catch (t) {
					throw e.#re.has(i) ? (this.#x = o, this.halt()) : this.abortJump(), t;
				}
				continue;
			}
			let i = n, a = this.#b.grm.ce, o = !!a && n.length > 1 && n.startsWith(a);
			if (!o && r === 38) {
				if (!n.endsWith("&")) {
					this.#be(n);
					continue;
				}
				if (n.charAt(1) === "&") throw "「&表示&」書式では「&」指定が不要です";
				let e = this.#I.parse(n.slice(1, -1));
				i = e == null ? "" : String(e);
			} else if (!o && r === 59) continue;
			else if (!o && r === 42 && n.length > 1) continue;
			this.#Me(t, i);
		}
		return t;
	}
	#be(e) {
		let { name: t, text: n, cast: r } = function(e) {
			let t = e.replaceAll("===", "≡").replaceAll("==", "＝").replaceAll("!=", "≠").split("="), n = t.length;
			if (n < 2 || n > 3) throw "「&計算」書式では「=」指定が一つか二つ必要です";
			let [r, i, a] = t;
			if (i.startsWith("&")) throw "「&計算」書式では「&」指定が不要です";
			return {
				name: r.replaceAll("≡", "===").replaceAll("＝", "==").replaceAll("≠", "!="),
				text: i.replaceAll("≡", "===").replaceAll("＝", "==").replaceAll("≠", "!="),
				...n === 3 ? { cast: a.replaceAll("≡", "===").replaceAll("＝", "==").replaceAll("≠", "!=").trim() } : {}
			};
		}(e.slice(1));
		this.#F.set(this.#I.getValAmpersand(t.trim()), this.#I.parse(n), r ?? "");
	}
	#xe(t, n, r, i = !1) {
		let a = t.layer ?? "", o = this.#k[a] ?? "txt", s = o !== "grp" && o !== "txt";
		if (!s) {
			let e = t.fn || t.pic;
			if (e) {
				let i = {
					t: "chgPic",
					nm: a,
					page: r,
					fn: e
				};
				if (t.face !== void 0) {
					let e = [];
					if (t.face) for (let n of t.face.split(",")) {
						if (!n) throw "[lay] face属性に空要素が含まれています";
						e.push(this.#D[n] ?? {
							fn: n,
							dx: 0,
							dy: 0,
							blendmode: u("normal")
						});
					}
					i.aFace = e;
				}
				n.push(i);
			}
			if (t.back_clear !== void 0) t.back_clear === "true" && n.push({
				t: "chgBackClear",
				nm: a,
				page: r
			});
			else {
				if (t.b_alpha !== void 0 || t.b_alpha_isfixed !== void 0) {
					let e = {
						t: "chgBAlpha",
						nm: a,
						page: r
					};
					if (t.b_alpha !== void 0) {
						let n = Number(t.b_alpha);
						if (Number.isNaN(n)) throw `[lay] b_alphaの値が不正です：${t.b_alpha}`;
						e.b_alpha = Math.min(1, Math.max(0, n));
					}
					t.b_alpha_isfixed !== void 0 && (e.isFixed = t.b_alpha_isfixed !== "false"), n.push(e);
				}
				t.b_pic !== void 0 && n.push({
					t: "chgBPic",
					nm: a,
					page: r,
					fn: t.b_pic
				});
			}
		}
		let c = {};
		if (t.visible !== void 0 && (c.visible = t.visible !== "false"), t.alpha !== void 0 && (c.alpha = e.#n("lay", "alpha", t.alpha)), s || t.pos !== "stay") {
			if (!s && t.pos !== void 0) {
				let n = t.pos, { w: r, h: i } = this.#i();
				n === "" || n === "c" ? (c.left = r / 2, c.align_x = "center") : n === "l" ? c.left = 0 : n === "r" ? (c.left = r, c.align_x = "right") : (c.left = e.#n("lay", "pos", n), c.align_x = "center"), c.top = i, c.align_y = "bottom";
			} else if (t.left === void 0 ? t.center === void 0 ? t.right === void 0 ? t.s_right !== void 0 && (c.s_right = this.#r("lay", "left", t.s_right)) : (c.left = this.#r("lay", "left", t.right), c.align_x = "right") : (c.left = this.#r("lay", "left", t.center), c.align_x = "center") : c.left = this.#r("lay", "left", t.left), t.top === void 0 ? t.middle === void 0 ? t.bottom === void 0 ? t.s_bottom !== void 0 && (c.s_bottom = this.#r("lay", "top", t.s_bottom)) : (c.top = this.#r("lay", "top", t.bottom), c.align_y = "bottom") : (c.top = this.#r("lay", "top", t.middle), c.align_y = "middle") : c.top = this.#r("lay", "top", t.top), (t.fn !== void 0 || t.pic !== void 0 || t.face !== void 0) && !("left" in c) && !("s_right" in c) && !("top" in c) && !("s_bottom" in c) && o === "grp") {
				let { w: e, h: t } = this.#i();
				c.left = e / 2, c.align_x = "center", c.top = t, c.align_y = "bottom";
			}
		}
		if (i && s && !("left" in c) && !("s_right" in c) && !("top" in c) && !("s_bottom" in c) && t.width === void 0 && t.height === void 0) {
			let { w: e, h: t } = this.#i();
			c.left = 0, c.top = 0, c.width = e, c.height = t;
		}
		if (t.width !== void 0 && (c.width = e.#n("lay", "width", t.width)), t.height !== void 0 && (c.height = e.#n("lay", "height", t.height)), t.rotation !== void 0 && (c.rotation = e.#n("lay", "rotation", t.rotation)), t.scale_x !== void 0 && (c.scale_x = e.#n("lay", "scale_x", t.scale_x)), t.scale_y !== void 0 && (c.scale_y = e.#n("lay", "scale_y", t.scale_y)), t.pivot_x !== void 0 && (c.pivot_x = e.#n("lay", "pivot_x", t.pivot_x)), t.pivot_y !== void 0 && (c.pivot_y = e.#n("lay", "pivot_y", t.pivot_y)), t.blendmode !== void 0 && (c.blendmode = u(t.blendmode)), !s) {
			if (t.b_color !== void 0 && t.back_clear !== "true" && (c.b_color = rt(t.b_color, "[lay] b_color")), t.style !== void 0 && (c.style = t.style), t.pl !== void 0 && (c.pl = e.#n("lay", "pl", t.pl)), t.pr !== void 0 && (c.pr = e.#n("lay", "pr", t.pr)), t.pt !== void 0 && (c.pt = e.#n("lay", "pt", t.pt)), t.pb !== void 0 && (c.pb = e.#n("lay", "pb", t.pb)), t.ffs !== void 0 && (c.ffs = t.ffs), t.noffs !== void 0 && (c.noffs = t.noffs), t.bura !== void 0 && (c.bura = t.bura !== "false"), t.kinsoku_sol !== void 0 && (c.kinsoku_sol = t.kinsoku_sol), t.kinsoku_eol !== void 0 && (c.kinsoku_eol = t.kinsoku_eol), t.kinsoku_dns !== void 0 && (c.kinsoku_dns = t.kinsoku_dns), t.kinsoku_bura !== void 0 && (c.kinsoku_bura = t.kinsoku_bura), t.break_fixed !== void 0 && (c.break_fixed = t.break_fixed !== "false"), t.break_fixed_left !== void 0 && (c.break_fixed_left = e.#n("lay", "break_fixed_left", t.break_fixed_left)), t.break_fixed_top !== void 0 && (c.break_fixed_top = e.#n("lay", "break_fixed_top", t.break_fixed_top)), N.setting(t), t.r_align !== void 0) {
				if (!J.includes(t.r_align)) throw `[lay] r_alignの値が不正です：${t.r_align}`;
				c.r_align = t.r_align;
			}
			t.in_style !== void 0 && (c.in_style = t.in_style), t.out_style !== void 0 && (c.out_style = t.out_style);
		}
		let l = c.left !== void 0 && c.align_x === void 0, d = c.top !== void 0 && c.align_y === void 0, f = l ? d ? "xy" : "x" : d ? "y" : void 0;
		Object.keys(c).length > 0 && n.push({
			t: "chgLay",
			nm: a,
			page: r,
			sty: c,
			...f ? { reposition: f } : {},
			...!s && t.pos === "stay" ? { stay: !0 } : {}
		}), t.filter !== void 0 && n.push({
			t: "addFilter",
			aLayNm: [a],
			page: r,
			flt: v(t),
			replace: !0
		}), s && n.push({
			t: "layPlg",
			nm: a,
			page: r,
			hArg: { ...t }
		});
	}
	#Se(t, n) {
		let r = t.layer ?? "";
		if ((t.float ?? "false") !== "false") n.push({
			t: "moveLay",
			nm: r,
			mode: "float"
		});
		else if (t.index) {
			let i = e.#n("lay", "index", t.index);
			i && n.push({
				t: "moveLay",
				nm: r,
				mode: "index",
				index: i
			});
		} else t.dive && n.push({
			t: "moveLay",
			nm: r,
			mode: "dive",
			dive: t.dive
		});
	}
	#Ce(t, n, r) {
		let a = this.#b.len;
		switch (t) {
			case "add_lay": {
				let e = n.layer ?? n.nm ?? "";
				if (!e) throw "[add_lay] layerは必須です（試作仕様）";
				let t = (n.class ?? "txt").toLowerCase();
				if (!y(t)) throw `[add_lay] 属性 class【${t}】が不正です。レイヤクラスが登録されていません`;
				let i = t !== "grp" && t !== "txt";
				this.#k[e] = t, this.#C[e] = "", this.#w[e] = "", t === "txt" && this.#F.setNochk(`save:const.sn.layer.${e}.enabled`, !0), r.push({
					t: "addLay",
					cls: t,
					nm: e
				});
				let a = n.layer === void 0 ? {
					...n,
					layer: e
				} : n;
				return this.#xe(a, r, "fore", !0), this.#xe(a, r, "back", !0), this.#Se(a, r), i ? "stop" : "skip";
			}
			case "current": {
				let e = n.layer ?? n.nm ?? this.#S;
				return e !== this.#S && this.#Ne(), this.#S = e, this.#F.setNochk("save:const.sn.mesLayer", this.#S), "skip";
			}
			case "add_face": {
				let e = n.name ?? "";
				if (!e) throw "[add_face] nameは必須です（試作仕様）";
				if (this.#D[e]) throw `[add_face] 同一のname（${e}）に対して複数の画像を割り当てられません`;
				return this.#D[e] = {
					fn: n.fn || e,
					dx: Number(n.dx || "0"),
					dy: Number(n.dy || "0"),
					blendmode: u(n.blendmode || "normal")
				}, "skip";
			}
			case "lay": {
				let t = e.argPage(n, "fore");
				this.#xe(n, r, t), this.#Se(n, r);
				let i = this.#k[n.layer ?? ""] ?? "txt";
				return i !== "grp" && i !== "txt" ? "stop" : "skip";
			}
			case "add_filter": return r.push({
				t: "addFilter",
				aLayNm: e.#f(n.layer),
				page: e.#y("add_filter", n, "fore"),
				flt: v(n),
				replace: !1
			}), "skip";
			case "clear_filter": return r.push({
				t: "clearFilter",
				aLayNm: e.#f(n.layer),
				page: e.#y("clear_filter", n, "fore")
			}), "skip";
			case "enable_filter": return r.push({
				t: "enableFilter",
				aLayNm: e.#f(n.layer),
				page: e.#y("enable_filter", n, "fore"),
				index: e.#a("enable_filter", "index", n.index, 0),
				enabled: (n.enabled ?? "true") !== "false"
			}), "skip";
			case "def_fx": {
				let t = n.name ?? "";
				if (!t) throw "[def_fx] nameは必須です";
				let i = n.glsl ?? "";
				if (!i) throw "[def_fx] glsl=（フラグメントシェーダ）は必須です";
				if (_.includes(t)) throw `[def_fx] name【${t}】は組み込みプリセット名なので使えません`;
				if (t in this.#O) throw `[def_fx] name【${t}】は既に定義済みです`;
				let a = e.#a("def_fx", "duration", n.duration, 0);
				if (a < 0) throw `[def_fx] durationは0以上にしてください：${String(a)}`;
				let o = e.#a("def_fx", "pad", n.pad, 0);
				if (o < 0) throw `[def_fx] padは0以上にしてください：${String(o)}`;
				let s = e.#a("def_fx", "pad_b", n.pad_b, 0);
				if (s < 0) throw `[def_fx] pad_bは0以上にしてください：${String(s)}`;
				let c = (n.keep ?? "false") !== "false";
				return this.#O[t] = {
					duration: a,
					pad: o,
					padB: s,
					keep: c
				}, r.push({
					t: "defFx",
					name: t,
					glsl: i
				}), "skip";
			}
			case "add_fx": return r.push({
				t: "addFx",
				aLayNm: e.#f(n.layer),
				page: e.#y("add_fx", n, "fore"),
				fx: h(n, this.#O)
			}), "skip";
			case "clear_fx": return r.push({
				t: "clearFx",
				aLayNm: e.#f(n.layer),
				page: e.#y("clear_fx", n, "fore"),
				names: e.#f(n.name)
			}), "skip";
			case "wait_fx": {
				let t = e.#f(n.layer), i = e.#f(n.name);
				if (!t && !i) throw "[wait_fx] layer= か name= のどちらかが必要です";
				return r.push({
					t: "waitFx",
					aLayNm: t,
					names: i,
					canskip: (n.canskip ?? "true") !== "false"
				}), "stop";
			}
			case "pause_fx":
			case "resume_fx": {
				let i = e.#f(n.layer), a = e.#f(n.name);
				if (!i && !a) throw `[${t}] layer= か name= のどちらかが必要です`;
				let o = n.index === void 0 ? null : e.#n(t, "index", n.index);
				if (o !== null && !i) throw `[${t}] index= は layer= と併用してください`;
				return r.push({
					t: "enableFx",
					aLayNm: i,
					names: a,
					index: o,
					enabled: t === "resume_fx"
				}), "skip";
			}
			case "clear_lay": {
				let t = e.#y("clear_lay", n, "fore"), i = e.#f(n.layer);
				if (n.layer !== void 0 && i === null) throw "[clear_lay] layer属性が空です";
				if (t !== "back") {
					if ((!i || i.includes(this.#S)) && this.#Ne(), i) for (let e of i) this.#C[e] = "";
					else for (let e of Object.keys(this.#C)) this.#C[e] = "";
				}
				if (t !== "fore") {
					if (i) for (let e of i) this.#w[e] = "";
					else for (let e of Object.keys(this.#w)) this.#w[e] = "";
				}
				return r.push({
					t: "clearLay",
					aLayNm: i,
					page: t
				}), "skip";
			}
			case "trans": {
				let t = n.layer ?? "", i = t ? t.split(",").map((e) => e.trim()).filter((e) => e !== "") : null;
				if (i?.length === 0) throw "[trans] layer属性が空です";
				let a = Number(n.time ?? "0");
				if (!Number.isFinite(a) || a < 0) throw `[trans] timeの値が不正です：${n.time ?? ""}`;
				this.finishTransTxt();
				let o = this.skipEnabled ? 0 : a;
				return o > 0 ? this.#se = i : this.transDone(i), r.push({
					t: "trans",
					aLayNm: i,
					time: o,
					...n.rule === void 0 ? {} : { rule: n.rule },
					...n.vague === void 0 ? {} : { vague: e.#n("trans", "vague", n.vague) },
					...n.glsl === void 0 ? {} : { glsl: n.glsl }
				}), "skip";
			}
			case "wt": return r.push({
				t: "waitTrans",
				canskip: (n.canskip ?? "true") !== "false"
			}), "stop";
			case "finish_trans": return this.finishTransTxt(), r.push({ t: "finishTrans" }), "skip";
			case "set_cancel_skip": return "skip";
			case "quake": {
				let t = this.skipEnabled ? 0 : e.#n("quake", "time", n.time ?? "");
				return t <= 0 || r.push({
					t: "quake",
					msec: t,
					hmax: W(e.#a("quake", "hmax", n.hmax, 10)),
					vmax: W(e.#a("quake", "vmax", n.vmax, 10))
				}), "skip";
			}
			case "stop_quake": return r.push({ t: "stopQuake" }), "skip";
			case "wq": return r.push({
				t: "waitQuake",
				canskip: (n.canskip ?? "true") !== "false"
			}), "stop";
			case "tsy": {
				let { layer: t } = n;
				if (!t) throw "[tsy] layerは必須です";
				let i = this.skipEnabled, a = i ? 0 : e.#n("tsy", "time", n.time ?? ""), o = i ? 0 : e.#a("tsy", "delay", n.delay, 0), s = e.#a("tsy", "repeat", n.repeat, 1), c = e.argPage(n, "fore");
				return n.filter !== void 0 && r.push({
					t: "addFilter",
					aLayNm: [t],
					page: c,
					flt: v(n),
					replace: !0
				}), r.push({
					t: "tsy",
					tw_nm: U("tsy", n),
					nm: t,
					page: c,
					msec: a,
					delay: o,
					ease: H(n.ease),
					repeat: s > 0 ? s - 1 : 1e400,
					yoyo: (n.yoyo ?? "false") !== "false",
					hTo: R("tsy", n),
					backlay: (n.backlay ?? "false") !== "false",
					...e.#v("tsy", n)
				}), "skip";
			}
			case "tsy_frame": {
				let { id: t } = n;
				if (!t) throw "[tsy_frame] idは必須です";
				this.#we("tsy_frame", t);
				let i = this.skipEnabled, a = e.#a("tsy_frame", "repeat", n.repeat, 1);
				return r.push({
					t: "tsyFrame",
					tw_nm: U("tsy_frame", n),
					id: t,
					msec: i ? 0 : e.#n("tsy_frame", "time", n.time ?? ""),
					delay: i ? 0 : e.#a("tsy_frame", "delay", n.delay, 0),
					ease: H(n.ease),
					repeat: a > 0 ? a - 1 : 1e400,
					yoyo: (n.yoyo ?? "false") !== "false",
					hTo: R("tsy_frame", n, I),
					...e.#v("tsy_frame", n, I)
				}), "skip";
			}
			case "wait_tsy": return r.push({
				t: "waitTsy",
				tw_nm: U("wait_tsy", n),
				canskip: (n.canskip ?? "true") !== "false"
			}), "stop";
			case "stop_tsy": return r.push({
				t: "stopTsy",
				tw_nm: U("stop_tsy", n)
			}), "skip";
			case "pause_tsy": return r.push({
				t: "pauseTsy",
				tw_nm: U("pause_tsy", n),
				paused: !0
			}), "skip";
			case "resume_tsy": return r.push({
				t: "pauseTsy",
				tw_nm: U("resume_tsy", n),
				paused: !1
			}), "skip";
			case "let":
				if (n.text === void 0) throw `[let] textは必須です（name:${n.name ?? ""}）`;
				return this.#Te("let", n, n.text), "skip";
			case "let_abs": {
				let t = e.#a("let_abs", "text", n.text, 0);
				return this.#Te("let_abs", n, String(t < 0 ? -t : t)), "skip";
			}
			case "let_round": {
				let t = e.#a("let_round", "text", n.text, 0);
				return this.#Te("let_round", n, String(Math.round(t))), "skip";
			}
			case "let_length": return this.#Te("let_length", n, String((n.text ?? "").length)), "skip";
			case "let_char_at": {
				let t = e.#a("let_char_at", "pos", n.pos, 0);
				return this.#Te("let_char_at", n, (n.text ?? "").charAt(t)), "skip";
			}
			case "let_index_of": {
				let { val: t } = n;
				if (!t) throw "[let_index_of] valは必須です";
				let r = e.#a("let_index_of", "start", n.start, 0);
				return this.#Te("let_index_of", n, String((n.text ?? "").indexOf(t, r))), "skip";
			}
			case "let_substr": {
				let t = e.#a("let_substr", "pos", n.pos, 0), r = n.text ?? "";
				return this.#Te("let_substr", n, n.len === "all" ? r.slice(t) : r.slice(t, t + o(e.#a("let_substr", "len", n.len, 1)))), "skip";
			}
			case "let_replace": return this.#Te("let_replace", n, (n.text ?? "").replace(e.#d("let_replace", n), String(n.val))), "skip";
			case "let_search": return this.#Te("let_search", n, String((n.text ?? "").search(e.#d("let_search", n)))), "skip";
			case "let_ml": {
				let e = n.name ?? "";
				if (!e) throw "[let_ml] nameは必須です";
				let t = "";
				for (; this.#x < a && (t = this.#b.aToken[this.#x]) === ""; ++this.#x);
				if (this.#b.grm.testTagEndLetml(t)) return this.#F.set(e, "", "str"), ++this.#x, "skip";
				if (!this.#b.grm.testTagEndLetml(this.#b.aToken[this.#x + 1] ?? "")) throw `[let_ml] 変数【${e}】の終端・[endlet_ml]がありません`;
				return this.#F.set(e, t, "str"), this.#x += 2, "skip";
			}
			case "endlet_ml": return "skip";
			case "if": return this.#Ee(n), "skip";
			case "elsif":
			case "else":
			case "endif": return this.#Oe(), "skip";
			case "r": {
				let { nm: e, page: t } = this.#je(n);
				return this.#Me(r, "\n", !0, e, t), "skip";
			}
			case "er": return (n.rec_page_break ?? "true") !== "false" && this.#Ne(), this.#C[this.#S] = "", this.#w[this.#S] = "", r.push({
				t: "chgStr",
				nm: this.#S,
				page: "both",
				str: "",
				hard: !0
			}), r.push({
				t: "clearTxtLay",
				nm: this.#S,
				page: "both",
				clearFilter: n.clear_filter === "true"
			}), "skip";
			case "span": {
				if (n.r_align !== void 0 && !J.includes(n.r_align)) throw `[span] r_alignの値が不正です：${n.r_align}`;
				let { nm: t, page: i } = this.#je(n);
				if (n.in_style !== void 0 || n.out_style !== void 0) {
					let e = {};
					n.in_style !== void 0 && (e.in_style = n.in_style), n.out_style !== void 0 && (e.out_style = n.out_style), r.push({
						t: "chgLay",
						nm: t,
						page: i,
						sty: e
					});
				}
				return this.#Me(r, e.#Ae("span", {
					...n,
					layer: void 0,
					page: void 0,
					in_style: void 0,
					out_style: void 0
				}), !0, t, i), "skip";
			}
			case "link": {
				if (!n.url && !n.label && !n.fn) throw "[link] fn・label・urlのいずれかは必須です";
				n.clickse !== void 0 && (n.clicksebuf = n.clicksebuf || e.#l), n.enterse !== void 0 && (n.entersebuf = n.entersebuf || e.#l), n.leavese !== void 0 && (n.leavesebuf = n.leavesebuf || e.#l), n.style ??= "background-color: rgba(255,0,0,0.5);", n.style_hover ??= "background-color: rgba(255,0,0,0.9);", n.style_clicked ??= n.style;
				let { nm: t, page: i } = this.#je(n);
				return this.#Me(r, e.#Ae("link", {
					...n,
					layer: void 0,
					page: void 0
				}), !0, t, i), "skip";
			}
			case "endlink": {
				let { nm: t, page: i } = this.#je(n);
				return this.#Me(r, e.#Ae("endlink", {}), !0, t, i), "skip";
			}
			case "graph": {
				if (!n.pic) throw "[graph] picは必須です";
				let { nm: t, page: i } = this.#je(n);
				return this.#Me(r, e.#Ae("grp", {
					...n,
					layer: void 0,
					page: void 0
				}), !0, t, i), "skip";
			}
			case "tcy": {
				if (!n.t) throw "[tcy] tは必須です";
				let { nm: t, page: i } = this.#je(n);
				return this.#Me(r, e.#Ae("tcy", {
					...n,
					layer: void 0,
					page: void 0
				}), !0, t, i), "skip";
			}
			case "ruby2":
			case "ch": {
				if (t === "ruby2") {
					if (!n.t) throw "[ruby2] tは必須です";
					if (!n.r) throw "[ruby2] rは必須です";
					n.text = `｜${encodeURIComponent(n.t)}《${encodeURIComponent(n.r)}》`, delete n.t, delete n.r;
				}
				let { text: i } = n;
				if (!i) throw `[${t}] textは必須です`;
				let { nm: a, page: o } = this.#je(n);
				return this.#Me(r, e.#Ae("add", {
					...n,
					text: void 0,
					layer: void 0,
					page: void 0
				}) + i.replaceAll("[r]", "\n") + e.#Ae("add_close", {}), n.record !== "false", a, o), "skip";
			}
			case "autowc": {
				let t = n.enabled === void 0 ? this.#F.get("game:const.sn.autowc.enabled") === !0 : n.enabled !== "false";
				this.#F.setNochk("save:const.sn.autowc.enabled", t);
				let { text: i } = n;
				if ("text" in n != "time" in n) throw "[autowc] textとtimeは同時指定必須です";
				if (this.#F.setNochk("save:const.sn.autowc.text", i ?? ""), !i) return this.#F.setNochk("save:const.sn.autowc.time", ""), r.push({
					t: "autowc",
					enabled: t,
					hWait: {}
				}), "skip";
				let a = Array.from(i), o = (n.time ?? "").split(",");
				if (o.length !== a.length) throw "[autowc] text文字数とtimeに記述された待ち時間（コンマ区切り）は同数にして下さい";
				let s = {};
				return a.forEach((t, n) => {
					s[t] = W(e.#n("autowc", "time", o[n] ?? ""));
				}), this.#F.setNochk("save:const.sn.autowc.time", n.time ?? ""), r.push({
					t: "autowc",
					enabled: t,
					hWait: s
				}), "skip";
			}
			case "ch_in_style":
			case "ch_out_style": {
				let e = t === "ch_in_style" ? "in" : "out", { name: i, sty: a } = f(t, n, e === "in");
				if (this.#B[e].has(i)) throw `[${t}] name【${i}】はすでにあります`;
				return this.#B[e].add(i), r.push({
					t: "defChStyle",
					kind: e,
					nm: i,
					sty: a
				}), "skip";
			}
			case "rec_ch": {
				let { text: t, ...r } = n;
				return Object.keys(r).length && this.#R.setAttr(r), t && this.#R.add(e.#Ae("add", {
					...n,
					text: void 0
				}) + t.replaceAll("[r]", "\n") + e.#Ae("add_close", {})), "skip";
			}
			case "rec_r": return this.#R.add("\n"), "skip";
			case "reset_rec": return this.#R.reset(n.text ?? ""), "skip";
			case "trace": return r.push({
				t: "trace",
				text: n.text ?? ""
			}), "skip";
			case "log": return r.push({
				t: "log",
				text: n.text ?? "",
				fn: this.fn,
				lineNum: this.lineNum
			}), "skip";
			case "jump": {
				n.count === "false" && this.#ue();
				let e = n.label ?? "", t = n.fn ?? "";
				if (!e && !t) throw "[jump] fnまたはlabelは必須です";
				for (; this.#V.length > 0 && this.#V.at(-1) !== -1;) this.#V.pop();
				if (t && t !== this.fn) return this.leaveHaltedCall(), r.push({
					t: "loadScript",
					fn: t,
					label: e,
					idx: 0
				}), "stop";
				let i = e ? this.#b.label2idx(e, this.#x, this.#L()) : 0;
				if (i === void 0) throw `[jump] ラベル【${e}】がスクリプト【${this.fn}】に見つかりません`;
				return this.#x = i, "skip";
			}
			case "call": {
				n.count !== "true" && this.#ue();
				let e = n.label ?? "", t = n.fn ?? "";
				if (!e && !t) throw "[call] fnまたはlabelは必須です";
				if (t && t !== this.fn) return this.#_e(this.#x, !0, n), r.push({
					t: "loadScript",
					fn: t,
					label: e,
					idx: 0
				}), "stop";
				let i = e ? this.#b.label2idx(e, this.#x, this.#L()) : 0;
				if (i === void 0) throw `[call] ラベル【${e}】がスクリプト【${this.fn}】に見つかりません`;
				return this.#_e(this.#x, !0, n), this.#x = i, "skip";
			}
			case "return": return this.#ke(r, n);
			case "macro": {
				let t = n.name ?? "";
				if (!t) throw "[macro] nameは必須です（試作仕様）";
				if (e.RESERVED_TAGS.has(t)) throw `[${t}]はタグ名のため、マクロ名として使用できません`;
				if (e.REG_NG4MAC_NM.test(t)) throw `[${t}]はマクロ名として異常です`;
				if (t in this.#q) throw `[macro] マクロ【${t}】は既に定義済みです`;
				let r = this.#b.aToken[this.#x - 1], i = this.#b.aToken.slice(0, this.#x - 1).filter((e) => e === r).length;
				this.#q[t] = {
					fn: this.fn,
					idx: this.#x,
					scr: this.#b,
					tkn: r,
					nth: i
				};
				let o = !1, s = 0, c = !1;
				for (; this.#x < a; ++this.#x) {
					let t = this.#b.aToken[this.#x];
					if (c) {
						this.#b.grm.testTagEndLetml(t) && (c = !1);
						continue;
					}
					if (t.charCodeAt(0) !== 91) continue;
					if (this.#b.grm.testTagLetml(t)) {
						c = !0;
						continue;
					}
					let { name: n } = e.parseTag(t);
					if (n === "macro") ++s;
					else if (n === "endmacro") {
						if (s > 0) --s;
						else {
							++this.#x, o = !0;
							break;
						}
					}
				}
				if (!o) throw `[macro] マクロ【${t}】が[endmacro]で閉じられていません（試作仕様）`;
				return "skip";
			}
			case "char2macro":
			case "bracket2macro": return this.#b.defC2M(t, n, this.#J(), this.#x), "skip";
			case "endmacro": return this.#ke(r);
			case "button": {
				let t = n.layer || this.#S;
				if (!t) throw "[button] layerは必須です（試作仕様）";
				let i = n.label ?? "", a = n.fn ?? this.fn, { pic: o } = n;
				if (!o && !n.text) throw "[button] textまたはpic属性は必須です";
				let s = n.nm, c = n.call === "true", l = e.argPage(n, "back"), d = {};
				n.left === void 0 ? n.center === void 0 ? n.right === void 0 ? n.s_right !== void 0 && (d.s_right = this.#r("button", "left", n.s_right)) : (d.left = this.#r("button", "left", n.right), d.align_x = "right") : (d.left = this.#r("button", "left", n.center), d.align_x = "center") : d.left = this.#r("button", "left", n.left), n.top === void 0 ? n.middle === void 0 ? n.bottom === void 0 ? n.s_bottom !== void 0 && (d.s_bottom = this.#r("button", "top", n.s_bottom)) : (d.top = this.#r("button", "top", n.bottom), d.align_y = "bottom") : (d.top = this.#r("button", "top", n.middle), d.align_y = "middle") : d.top = this.#r("button", "top", n.top);
				for (let t of e.#g) {
					let r = n[t];
					r !== void 0 && Object.assign(d, { [t]: e.#n("button", t, r) });
				}
				return o || (d.width ??= 100, d.height ??= 30), n.enabled !== void 0 && (d.enabled = n.enabled !== "false"), n.blendmode !== void 0 && (d.blendmode = u(n.blendmode)), n.style !== void 0 && (d.style = e.#m(n.style)), n.style_hover !== void 0 && (d.style_hover = e.#m(n.style_hover)), n.style_clicked !== void 0 && (d.style_clicked = e.#m(n.style_clicked)), n.hint !== void 0 && (d.hint = n.hint), n.hint_style !== void 0 && (d.hint_style = n.hint_style), n.hint_opt !== void 0 && (d.hint_opt = n.hint_opt), o !== void 0 && (d.pic = o), n.b_pic !== void 0 && (d.b_pic = n.b_pic), n.clickse !== void 0 && (d.clickse = n.clickse, d.clicksebuf = n.clicksebuf || e.#l), n.enterse !== void 0 && (d.enterse = n.enterse, d.entersebuf = n.entersebuf || e.#l), n.leavese !== void 0 && (d.leavese = n.leavese, d.leavesebuf = n.leavesebuf || e.#l), n.onenter !== void 0 && (d.onenter = n.onenter), n.onleave !== void 0 && (d.onleave = n.onleave), r.push({
					t: "addBtn",
					layerNm: t,
					page: l,
					text: o ? "" : n.text ?? "",
					label: i,
					call: c,
					...s === void 0 ? {} : { nm: s },
					...a ? { fn: a } : {},
					...n.url === void 0 ? {} : { url: n.url },
					...n.arg === void 0 ? {} : { arg: n.arg },
					...Object.keys(d).length > 0 ? { sty: d } : {}
				}), "skip";
			}
			case "page": {
				if (!("clear" in n || "to" in n || "style" in n || "place" in n)) throw "[page] clear,style,to,place いずれかは必須です";
				if (n.key !== void 0 && r.push({
					t: "pageKeys",
					aKey: n.key ? n.key.split(",") : []
				}), n.style !== void 0) return this.#F.setNochk("save:const.sn.styPaging", n.style), r.push({
					t: "pageStyle",
					style: n.style
				}), "skip";
				if (n.clear === "true") return this.#F.setNochk("save:const.sn.styPaging", p), this.setPageLogKey(""), r.push({ t: "clearPageLog" }), "skip";
				if (n.place !== void 0) {
					let t = e.#n("page", "place", n.place);
					if (!Number.isInteger(t) || t < 0) throw `[page] 属性place「${n.place}」は0以上の整数で指定してください`;
					let i = this.#R.placeKeyOf(t);
					return i ? (r.push({
						t: "pageToPlace",
						placeKey: i
					}), "stop") : (r.push({
						t: "trace",
						text: `[page place=${String(t)}] 演じ直せる停止点がまだありません`
					}), "skip");
				}
				if (n.to === void 0) return "skip";
				let t = n.to;
				if (!m.includes(t)) throw `[page] 属性to「${n.to}」は異常です`;
				return r.push({
					t: "pageTo",
					to: t
				}), "stop";
			}
			case "title": {
				let { text: e } = n;
				if (!e) throw "[title] textは必須です";
				return r.push({
					t: "title",
					text: e
				}), "skip";
			}
			case "toggle_full_screen": return r.push(n.key ? {
				t: "fullScrKey",
				key: n.key.toLowerCase()
			} : { t: "toggleFullScr" }), "skip";
			case "navigate_to": {
				let { url: e } = n;
				if (!e) throw "[navigate_to] urlは必須です";
				return r.push({
					t: "navigateTo",
					url: e
				}), "skip";
			}
			case "close": return r.push({ t: "close" }), "skip";
			case "update_check": {
				let { url: e } = n;
				if (!e) throw "[update_check] urlは必須です";
				if (!e.endsWith("/")) throw "[update_check] urlの末尾は/にして下さい";
				return r.push({
					t: "updateCheck",
					url: e
				}), "skip";
			}
			case "window": {
				let t = (e, t) => {
					let n = this.#F.get(`sys:const.sn.nativeWindow.${e}`);
					return n == null ? t : Number(n);
				}, i = (e) => Number(this.#F.get(`tmp:const.sn.config.window.${e}`) ?? 0), a = (t, r, i) => n[t] === void 0 ? n[r] === void 0 ? i : e.#n("window", r, n[r]) : e.#n("window", t, n[t]), o = {
					centering: n.centering === "true",
					x: a("x", "x", t("x", 0)),
					y: a("y", "y", t("y", 0)),
					w: a("width", "w", t("w", i("width"))),
					h: a("height", "h", t("h", i("height")))
				};
				return this.#F.setNochk("sys:const.sn.nativeWindow.x", o.x), this.#F.setNochk("sys:const.sn.nativeWindow.y", o.y), this.#F.setNochk("sys:const.sn.nativeWindow.w", o.w), this.#F.setNochk("sys:const.sn.nativeWindow.h", o.h), r.push({
					t: "window",
					...o
				}), "skip";
			}
			case "loadplugin": {
				let { fn: e } = n;
				if (!e) throw "[loadplugin] fnは必須です";
				if (!e.endsWith(".css")) throw "[loadplugin] サポートされない拡張子です";
				let t = (n.join ?? "true") !== "false";
				return r.push({
					t: "loadPlugin",
					fn: e,
					join: t
				}), t ? "stop" : "skip";
			}
			case "snapshot": return r.push({
				t: "snapshot",
				fn: n.fn ?? "",
				aLayNm: e.#f(n.layer),
				page: e.argPage(n, "fore"),
				width: e.#a("snapshot", "width", n.width, 0),
				height: e.#a("snapshot", "height", n.height, 0),
				smoothing: n.smoothing === "true",
				...n.b_color === void 0 ? {} : { b_color: i(n.b_color, "[snapshot] b_color") }
			}), "stop";
			case "clear_text": {
				let t = n.layer || this.#S, i = e.argPage(n, "fore");
				return t === this.#S && i === "fore" && this.#Ne(), this.#T(i)[t] = "", r.push({
					t: "chgStr",
					nm: t,
					page: i,
					str: "",
					hard: !0
				}), "skip";
			}
			case "dump_val": return r.push({
				t: "trace",
				text: `[dump_val] ${JSON.stringify(this.#F.dump())}`
			}), "skip";
			case "dump_stack": return r.push({
				t: "trace",
				text: `[dump_stack] ${JSON.stringify({
					now: {
						fn: this.fn,
						line: this.lineNum,
						col: this.colNum
					},
					aCallStk: this.#H.map((e) => ({
						fn: e.fn,
						returnIdx: e.returnIdx
					})),
					aIfStk: [...this.#V]
				})}`
			}), "skip";
			case "dump_lay": return r.push({
				t: "dumpLay",
				aLayNm: e.#f(n.layer)
			}), "skip";
			case "dump_script":
				if (!n.set_fnc) throw "set_fncは必須です";
				return r.push({
					t: "dumpScript",
					setFnc: n.set_fnc,
					breakFnc: n.break_fnc ?? "",
					needErr: (n.need_err ?? "true") !== "false"
				}), "skip";
			case "pop_stack":
				if ((n.clear ?? "false") !== "false") this.#H.length = 0;
				else if (!this.#H.pop()) throw "[pop_stack] スタックが空です";
				return this.#V.length = 0, this.#V.push(-1), this.#H.forEach((e, t) => {
					this.#H[t] = {
						...e,
						lenIfStk: 1
					};
				}), this.#F.setMp({}), "skip";
			case "clearvar": return this.#F.clearGame(), "skip";
			case "clearsysvar": return this.#F.clearSys(), this.clearKidoku(), "skip";
			case "record_place": return this.isHalted || (this.recordPlace(), this.#oe = !0, r.push({
				t: "recordPlace",
				part: this.nowMarkPart()
			})), "skip";
			case "save": {
				if (n.place === void 0) throw "[save] placeは必須です";
				let t = e.#n("save", "place", n.place), i = {
					text: "",
					...n
				};
				if (delete i.place, this.isInHalt && !this.#oe) return "skip";
				let a = this.nowMarkPart(), { fn: o, idx: s } = this.nowScrIdx();
				a.hSave["const.sn.scriptFn"] = o, a.hSave["const.sn.scriptIdx"] = s, r.push({
					t: "save",
					place: t,
					json: i,
					part: a
				});
				let c = Number(this.#F.get("sys:const.sn.save.place"));
				return t === c && this.#F.setNochk("sys:const.sn.save.place", c + 1), "skip";
			}
			case "load":
				if (n.index === void 0 && "fn" in n != "label" in n) throw "[load] fnとlabelはセットで指定して下さい";
				return r.push({
					t: "load",
					place: e.#a("load", "place", n.place, 0),
					fn: n.fn ?? "",
					label: n.label ?? "",
					...n.index === void 0 ? {} : { index: e.#n("load", "index", n.index) },
					...n.do_rec === void 0 ? {} : { doRec: n.do_rec !== "false" }
				}), "stop";
			case "reload_script": return r.push({ t: "reloadScript" }), "stop";
			case "copybookmark": {
				let t = e.#n("copybookmark", "from", n.from ?? ""), i = e.#n("copybookmark", "to", n.to ?? "");
				return t === i || r.push({
					t: "copyBookmark",
					from: t,
					to: i
				}), "skip";
			}
			case "erasebookmark": return r.push({
				t: "eraseBookmark",
				place: e.#n("erasebookmark", "place", n.place ?? "")
			}), "skip";
			case "export": return r.push({ t: "exportData" }), "skip";
			case "import": return r.push({ t: "importData" }), "skip";
			case "event": {
				let e = n.key ?? "", t = e.toLowerCase();
				if (!t) throw "[event] keyは必須です";
				let i = t.startsWith("dom="), a = n.global === "true" ? this.#W : this.#U;
				if (n.del === "true") {
					if (n.fn || n.label || n.call) throw "[event] fn/label/callとdelは同時指定できません";
					return delete a[t], i && r.push({
						t: "resvDomEvent",
						rawKey: e,
						key: t,
						del: !0,
						needErr: !1
					}), "skip";
				}
				let o = n.label ?? "", s = n.fn ?? this.fn, { url: c } = n;
				if (!c && !o && !n.fn) throw "[event] fn,label いずれかは必須です";
				return a[t] = {
					fn: s,
					label: o,
					call: n.call === "true",
					arg: n.arg ?? "",
					...c ? { url: c } : {}
				}, i && r.push({
					t: "resvDomEvent",
					rawKey: e,
					key: t,
					del: !1,
					needErr: (n.need_err ?? "true") !== "false"
				}), "skip";
			}
			case "set_focus": {
				let { add: e, del: t, to: i } = n, a = (n.need_err ?? "true") !== "false";
				if (e !== void 0 || t !== void 0) {
					let n = e ?? t ?? "";
					if (!n.startsWith("dom=")) throw `[set_focus] add/delは'dom=…'書式のみです：${n}`;
					return r.push({
						t: "setFocus",
						mode: e === void 0 ? "del" : "add",
						rawKey: n,
						needErr: a
					}), "skip";
				}
				if (!i) throw "[set_focus] add か to は必須です";
				if (i !== "null" && i !== "next" && i !== "prev") throw `[set_focus] to【${i}】が不正です`;
				return r.push({
					t: "setFocus",
					mode: i
				}), "skip";
			}
			case "add_frame": {
				let { id: t, src: i } = n;
				if (!t) throw "[add_frame] idは必須です";
				if (!i) throw "[add_frame] srcは必須です";
				if (this.#F.get(`const.sn.frm.${t}`)) throw `[add_frame] frame【${t}】はすでにあります`;
				return r.push({
					t: "addFrame",
					id: t,
					src: i,
					sty: e.#_("add_frame", n)
				}), "stop";
			}
			case "frame": {
				let { id: t } = n;
				if (!t) throw "[frame] idは必須です";
				this.#we("frame", t);
				let i = (n.float ?? "false") === "false" ? n.index === void 0 ? n.dive ? { mode: "dive" } : void 0 : {
					mode: "index",
					index: e.#n("frame", "index", n.index)
				} : { mode: "float" };
				return r.push({
					t: "frame",
					id: t,
					sty: e.#_("frame", n),
					...i ? { order: i } : {},
					...n.disabled === void 0 ? {} : { disabled: n.disabled !== "false" }
				}), "skip";
			}
			case "set_frame": {
				let { id: e, var_name: t, text: i } = n;
				if (!e) throw "[set_frame] idは必須です";
				if (!t) throw "[set_frame] var_nameは必須です";
				if (!i) throw "[set_frame] textは必須です";
				return this.#we("set_frame", e), this.#F.setNochk(`const.sn.frm.${e}.${t}`, i), r.push({
					t: "setFrame",
					id: e,
					var_name: t,
					text: i
				}), "skip";
			}
			case "let_frame": {
				let { id: e, var_name: t } = n;
				if (!e) throw "[let_frame] idは必須です";
				if (!t) throw "[let_frame] var_nameは必須です";
				return this.#we("let_frame", e), r.push({
					t: "letFrame",
					id: e,
					var_name: t,
					fnc: (n.function ?? "false") !== "false"
				}), "stop";
			}
			case "clear_event": return this.clearEvent(n.global === "true"), "skip";
			case "enable_event": {
				let e = n.layer || this.#S, t = (n.enabled ?? "true") !== "false";
				return this.#F.setNochk(`save:const.sn.layer.${e}.enabled`, t), r.push({
					t: "enableEvent",
					nm: e,
					enabled: t
				}), "skip";
			}
			case "wait": {
				let t = e.#n("wait", "time", n.time ?? "");
				return this.skipEnabled ? (!this.skipAll && !this.isNextKidoku && this.cancelAutoSkip(), "skip") : (r.push({
					t: "wait",
					msec: t,
					canskip: (n.canskip ?? "true") !== "false"
				}), "stop");
			}
			case "l":
			case "p":
			case "s":
			case "waitclick": {
				if (t === "l" && !this.tagLEnabled) return "skip";
				t === "p" && (this.#E = !0);
				let i = this.#fe(t), a = {};
				for (let r of [
					"x",
					"y",
					"width",
					"height"
				]) {
					let i = n[r];
					i !== void 0 && (a[r] = e.#n(t, r, i));
				}
				let o = (t === "l" || t === "p") && n.visible === "false";
				return r.push({
					t: "stop",
					kind: t,
					key: `${this.fn}:${String(this.#x)}`,
					nm: this.#S,
					...i ? { resume: i } : {},
					...Object.keys(a).length > 0 ? { mark: a } : {},
					...o ? { noMark: !0 } : {}
				}), "stop";
			}
			case "playse":
			case "playbgm": {
				let i = t === "playbgm", a = !i && (n.canskip ?? "true") !== "false";
				if (this.skipEnabled && a) return "skip";
				let o = e.#c(t, n), s = n.fn ?? "";
				if (!s) throw `[${t}] fnは必須です`;
				let c = i ? !0 : (n.loop ?? "false") !== "false", l = (n.join ?? "true") !== "false", u = e.#a(t, "speed", n.speed, 1), d = e.#a(t, "pan", n.pan, 0), f = e.#a(t, "start_ms", n.start_ms, 0);
				if (f < 0) throw `[${t}] start_ms:${String(f)} が負の値です`;
				let p = e.#a(t, "ret_ms", n.ret_ms, 0);
				if (p < 0) throw `[${t}] ret_ms:${String(p)} が負の値です`;
				let m = e.#a(t, "end_ms", n.end_ms, e.#u);
				if (m > 0) {
					if (m <= f) throw `[${t}] start_ms:${String(f)} >= end_ms:${String(m)} は異常値です`;
					if (m <= p) throw `[${t}] ret_ms:${String(p)} >= end_ms:${String(m)} は異常値です`;
				}
				let v = `const.sn.sound.${o}.`, g = e.#o(e.#a(t, "volume", n.volume, 1));
				this.#F.setNochk(`save:${v}volume`, g), this.#F.setNochk(`save:${v}fn`, s), this.#F.setNochk(`save:${v}start_ms`, f), this.#F.setNochk(`save:${v}end_ms`, m), this.#F.setNochk(`save:${v}ret_ms`, p);
				let _ = g * Number(this.#F.get(`sys:${v}volume`, 1, !0));
				return c ? this.#j(o, s) : this.#P(o), this.forgetFadeOut(o), r.push({
					t: "playSnd",
					buf: o,
					fn: s,
					loop: c,
					volume: _,
					speed: u,
					pan: d,
					start_ms: f,
					end_ms: m,
					ret_ms: p,
					join: l,
					canskip: a
				}), l ? "stop" : "skip";
			}
			case "stopse":
			case "stopbgm": {
				let i = e.#c(t, n);
				return this.#P(i), this.forgetFadeOut(i), r.push({
					t: "stopSnd",
					buf: i
				}), "skip";
			}
			case "stop_allse":
				for (let e of Object.keys(this.#A)) this.#P(e);
				for (let e of Object.keys(this.#M)) this.forgetFadeOut(e);
				return r.push({ t: "stopAllSnd" }), "skip";
			case "xchgbuf": {
				let t = n.buf || "SE", i = n.buf2 || "SE";
				if (t === i) return "skip";
				let a = {
					volume: 1,
					fn: "",
					start_ms: 0,
					end_ms: e.#u,
					ret_ms: 0
				}, o = `const.sn.sound.${t}.`, s = `const.sn.sound.${i}.`;
				for (let e of Object.keys(a)) {
					let t = this.#F.get(`save:${o}${e}`, a[e]), n = this.#F.get(`save:${s}${e}`, a[e]);
					this.#F.setNochk(`save:${o}${e}`, n), this.#F.setNochk(`save:${s}${e}`, t);
				}
				let c = this.#F.get(`tmp:${o}playing`, !1), l = this.#F.get(`tmp:${s}playing`, !1);
				this.#F.setNochk(`tmp:${o}playing`, l), this.#F.setNochk(`tmp:${s}playing`, c), this.forgetFadeOut(t), this.forgetFadeOut(i);
				let u = this.#A[t], d = this.#A[i];
				return d === void 0 ? delete this.#A[t] : this.#A[t] = d, u === void 0 ? delete this.#A[i] : this.#A[i] = u, this.#F.setNochk("save:const.sn.loopPlaying", JSON.stringify(this.#A)), r.push({
					t: "xchgBufSnd",
					buf: t,
					buf2: i
				}), "skip";
			}
			case "volume": {
				let t = n.buf || "SE", i = `const.sn.sound.${t}.`, a = e.#o(e.#a("volume", "volume", n.volume, 1));
				this.#F.setNochk(`sys:${i}volume`, a);
				let o = Number(this.#F.get(`save:${i}volume`, 1, !0));
				return r.push({
					t: "volumeSnd",
					buf: t,
					volume: o * a
				}), "skip";
			}
			case "fadese":
			case "fadebgm":
			case "fadeoutse":
			case "fadeoutbgm": {
				let i = t === "fadeoutse" || t === "fadeoutbgm", a = e.#c(t, n), o = `const.sn.sound.${a}.`, s = i ? 0 : e.#o(e.#n(t, "volume", n.volume ?? ""));
				this.#F.setNochk(`save:${o}volume`, s);
				let c = Number(this.#F.get(`sys:${o}volume`, 1, !0)), l = (n.stop ?? (s === 0 ? "true" : "false")) !== "false", u = this.skipEnabled, d = u ? 0 : e.#n(t, "time", n.time ?? ""), f = u ? 0 : e.#a(t, "delay", n.delay, 0);
				if (l) {
					let e = this.#A[a] ?? this.#M[a]?.fn;
					e !== void 0 && (this.#M[a] = {
						fn: e,
						gen: ++this.#N
					}), d <= 0 && f <= 0 && this.forgetFadeOut(a), this.#P(a);
				} else {
					let e = this.#M[a]?.fn;
					e !== void 0 && (this.forgetFadeOut(a), this.#j(a, e), this.#F.setNochk(`save:${o}fn`, e));
				}
				return r.push({
					t: "fadeSnd",
					buf: a,
					volume: s * c,
					msec: d,
					delay: f,
					stop: l,
					...l && this.#M[a] ? { gen: this.#M[a].gen } : {}
				}), "skip";
			}
			case "stopfadese": return "skip";
			case "ws":
			case "wl": {
				let i = e.#c(t, n), a = (n.canskip ?? "false") !== "false", o = (n.stop ?? "true") !== "false";
				return r.push({
					t: "waitSnd",
					buf: i,
					canskip: a,
					stop: o
				}), "stop";
			}
			case "wf":
			case "wb": {
				let i = e.#c(t, n), a = (n.canskip ?? "false") !== "false";
				return r.push({
					t: "waitFade",
					buf: i,
					canskip: a
				}), "stop";
			}
			case "wv": {
				let e = n.fn ?? "";
				if (!e) throw "[wv] fnは必須です";
				let t = (n.stop ?? "true") !== "false", i = (n.canskip ?? "true") !== "false";
				return r.push({
					t: "waitVideo",
					fn: e,
					stop: t,
					canskip: i
				}), "stop";
			}
			default: {
				if (ct(t)) return r.push({
					t: "plgTag",
					name: t,
					hArg: { ...n }
				}), "stop";
				let e = this.#q[t];
				return e === void 0 ? "skip" : (this.#_e(this.#x, !1, n), this.#F.setMp({
					...n,
					"const.sn.me_call_scriptFn": this.fn,
					"const.sn.macro": JSON.stringify({ name: t })
				}), e.fn === this.fn ? (this.#x = this.macroPos(t, this.#b), "skip") : (r.push({
					t: "loadScript",
					fn: e.fn,
					label: "",
					idx: e.idx,
					macro: t
				}), "stop"));
			}
		}
	}
	#we(e, t) {
		if (!this.#F.get(`const.sn.frm.${t}`)) throw `[${e}] frame【${t}】が読み込まれていません`;
	}
	#Te(e, t, n) {
		let r = t.name ?? "";
		if (!r) throw `[${e}] nameは必須です`;
		this.#F.set(r, n, t.cast ?? "");
	}
	#Ee(t) {
		let n = t.exp ?? "";
		if (!n) throw "[if] expは必須です（試作仕様）";
		if (n.startsWith("&")) throw "[if] 属性expは「&」が不要です";
		let r = this.#I.evalBool(n) ? this.#x : -1, i = 0, a = !1, o = this.#b.len;
		for (; this.#x < o; ++this.#x) {
			let t = this.#b.aToken[this.#x];
			if (a) {
				this.#b.grm.testTagEndLetml(t) && (a = !1);
				continue;
			}
			if (t.charCodeAt(0) !== 91) continue;
			if (this.#b.grm.testTagLetml(t)) {
				a = !0;
				continue;
			}
			let { name: n, args: o } = e.parseTag(t);
			switch (n) {
				case "if":
					++i;
					continue;
				case "elsif": {
					if (i > 0 || r > -1) continue;
					let e = o.exp ?? "";
					if (!e) throw "[elsif] expは必須です（試作仕様）";
					if (e.startsWith("&")) throw "[elsif] 属性expは「&」が不要です";
					this.#I.evalBool(e) && (r = this.#x + 1);
					continue;
				}
				case "else":
					if (i > 0) continue;
					r === -1 && (r = this.#x + 1);
					continue;
				case "endif":
					if (i > 0) {
						--i;
						continue;
					}
					if (r === -1) ++this.#x;
					else {
						let e = this.#x + 1;
						for (let t = this.#V.length - 1; t >= 0 && this.#V[t] !== -1; --t) if (this.#V[t] === e && this.#De[t] === this.#b) {
							this.#V.splice(t, 1), this.#De.splice(t, 1);
							break;
						}
						this.#De[this.#V.length] = this.#b, this.#V.push(e), this.#x = r;
					}
					return;
			}
		}
		throw "[if] に対応する [endif] が見つかりません（試作仕様）";
	}
	#De = [];
	#Oe() {
		let e = this.#V.at(-1);
		if (e === void 0 || e === -1) throw "[if] に対応していない [elsif]/[else]/[endif] です";
		this.#V.pop(), this.#x = e;
	}
	#ke(e, t = {}) {
		let n = this.#H.pop();
		if (!n) throw "[return] 呼び出し元がありません（[call]/マクロ呼び出しされていないか、既に戻っています）";
		this.#V.length = n.lenIfStk, this.#F.setMp(n.hMp), n.hEvt && (this.#U = n.hEvt);
		let r = t.label ?? "", i = t.fn ?? "";
		if (i || r) {
			if (i && i !== this.fn) return e.push({
				t: "loadScript",
				fn: i,
				label: r,
				idx: 0
			}), "stop";
			let t = r ? this.#b.label2idx(r, this.#x, this.#L()) : 0;
			if (t === void 0) throw `[return] ラベル【${r}】がスクリプト【${this.fn}】に見つかりません`;
			return this.#x = t, "skip";
		}
		return n.halted && (this.#ee = !0, this.#E = n.halted.clearOnResume), n.fn === this.fn ? (this.#x = n.returnIdx, "skip") : (e.push({
			t: "loadScript",
			fn: n.fn,
			label: "",
			idx: n.returnIdx
		}), "stop");
	}
	static #Ae(e, t) {
		return `｜&emsp;《${e}｜${encodeURIComponent(JSON.stringify(t))}》`;
	}
	#je(t) {
		return {
			nm: t.layer || this.#S,
			page: e.argPage(t, "fore")
		};
	}
	#Me(e, t, n = !0, r = this.#S, i = "fore") {
		this.#ve.putCh && n && console.log(`🖊 文字表示 text:\`${t}\` name:\`${r}\``);
		let a = this.#T(i), o = (a[r] ?? "") + t;
		a[r] = o, n && this.#z && r === this.#S && i === "fore" && this.#R.add(t), e.push({
			t: "chgStr",
			nm: r,
			page: i,
			str: o
		});
	}
	#Ne() {
		this.#R.pagebreak();
	}
};
export { $ as ScriptEngine, K as a, j as c, r as i, A as l, st as n, t as o, q as r, n as s, ut as t };

//# sourceMappingURL=ScriptEngine.js.map