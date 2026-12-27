import { r as e, t } from "./rolldown-runtime.js";
import { d as w, n as O, t as i } from "./CmnLib.js";
import { C as a, E as o, S as s, T as c, _ as l, a as u, b as d, c as f, d as p, f as m, g as h, h as g, m as _, o as v, p as y, s as b, w as x, x as S, y as C } from "./PageLog.js";
import { t as n } from "./react.js";
import { a as T, allowClick as E, c as D, d as r, f as k, i as A, l as j, m as M, modKeyName as N, n as P, o as F, p as I, r as L, s as R, setDesignMode as z, suppressClick as ee, u as te } from "./Main.js";
import { a as B, i as ne, n as re, o as ie } from "./Sprite.js";
import { n as V, useStore as H } from "./store.js";
import { n as ae } from "./keyName.js";
// node_modules/react-use/esm/useToggle.js
var U = /* @__PURE__ */ e(n()), W = /* @__PURE__ */ e(n(), 1), oe = function(e, t) {
	return typeof t == "boolean" ? t : !e;
}, se = function(e) {
	return U.useReducer(oe, e);
}, 
// node_modules/react-use/esm/useIsomorphicLayoutEffect.js
ce = r ? U.useLayoutEffect : U.useEffect, 
// node_modules/react-use/esm/useFullscreen.js
le = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	(function() {
		var e = typeof window < "u" && window.document !== void 0 ? window.document : {}, n = t !== void 0 && t.exports, r = (function() {
			for (var t, n = [
				[
					"requestFullscreen",
					"exitFullscreen",
					"fullscreenElement",
					"fullscreenEnabled",
					"fullscreenchange",
					"fullscreenerror"
				],
				[
					"webkitRequestFullscreen",
					"webkitExitFullscreen",
					"webkitFullscreenElement",
					"webkitFullscreenEnabled",
					"webkitfullscreenchange",
					"webkitfullscreenerror"
				],
				[
					"webkitRequestFullScreen",
					"webkitCancelFullScreen",
					"webkitCurrentFullScreenElement",
					"webkitCancelFullScreen",
					"webkitfullscreenchange",
					"webkitfullscreenerror"
				],
				[
					"mozRequestFullScreen",
					"mozCancelFullScreen",
					"mozFullScreenElement",
					"mozFullScreenEnabled",
					"mozfullscreenchange",
					"mozfullscreenerror"
				],
				[
					"msRequestFullscreen",
					"msExitFullscreen",
					"msFullscreenElement",
					"msFullscreenEnabled",
					"MSFullscreenChange",
					"MSFullscreenError"
				]
			], r = 0, i = n.length, a = {}; r < i; r++) if ((t = n[r]) && t[1] in e) {
				for (r = 0; r < t.length; r++) a[n[0][r]] = t[r];
				return a;
			}
			return !1;
		})(), i = {
			change: r.fullscreenchange,
			error: r.fullscreenerror
		}, a = {
			request: function(t, n) {
				return new Promise(function(i, a) {
					var o = function() {
						this.off("change", o), i();
					}.bind(this);
					this.on("change", o), t ||= e.documentElement;
					var s = t[r.requestFullscreen](n);
					s instanceof Promise && s.then(o).catch(a);
				}.bind(this));
			},
			exit: function() {
				return new Promise(function(t, n) {
					if (!this.isFullscreen) t();
					else {
						var i = function() {
							this.off("change", i), t();
						}.bind(this);
						this.on("change", i);
						var a = e[r.exitFullscreen]();
						a instanceof Promise && a.then(i).catch(n);
					}
				}.bind(this));
			},
			toggle: function(e, t) {
				return this.isFullscreen ? this.exit() : this.request(e, t);
			},
			onchange: function(e) {
				this.on("change", e);
			},
			onerror: function(e) {
				this.on("error", e);
			},
			on: function(t, n) {
				var r = i[t];
				r && e.addEventListener(r, n, !1);
			},
			off: function(t, n) {
				var r = i[t];
				r && e.removeEventListener(r, n, !1);
			},
			raw: r
		};
		r ? (Object.defineProperties(a, {
			isFullscreen: { get: function() {
				return !!e[r.fullscreenElement];
			} },
			element: {
				enumerable: !0,
				get: function() {
					return e[r.fullscreenElement];
				}
			},
			isEnabled: {
				enumerable: !0,
				get: function() {
					return !!e[r.fullscreenEnabled];
				}
			}
		}), n ? t.exports = a : window.screenfull = a) : n ? t.exports = { isEnabled: !1 } : window.screenfull = { isEnabled: !1 };
	})();
})))()), ue = function(e, t, n) {
	n === void 0 && (n = {});
	var r = n.video, i = n.onClose, a = i === void 0 ? k : i, o = U.useState(t), s = o[0], c = o[1];
	return ce(function() {
		if (t && e.current) {
			var n = function() {
				r?.current && I(r.current, "webkitendfullscreen", n), a();
			}, i = function() {
				if (le.default.isEnabled) {
					var e = le.default.isFullscreen;
					c(e), e || a();
				}
			};
			if (le.default.isEnabled) {
				try {
					le.default.request(e.current), c(!0);
				} catch (e) {
					a(e), c(!1);
				}
				le.default.on("change", i);
			} else r && r.current && r.current.webkitEnterFullscreen ? (r.current.webkitEnterFullscreen(), M(r.current, "webkitendfullscreen", n), c(!0)) : (a(), c(!1));
			return function() {
				if (c(!1), le.default.isEnabled) try {
					le.default.off("change", i), le.default.exit();
				} catch {}
				else r && r.current && r.current.webkitExitFullscreen && (I(r.current, "webkitendfullscreen", n), r.current.webkitExitFullscreen());
			};
		}
	}, [
		t,
		r,
		e
	]), s;
}, de = function(e) {
	(function(e) {
		return "touches" in e;
	})(e) && e.touches.length < 2 && e.preventDefault && e.preventDefault();
}, fe = function(e, t) {
	var n = t === void 0 ? {} : t, r = n.isPreventDefault, i = r === void 0 || r, a = n.delay, o = a === void 0 ? 300 : a, s = U.useRef(), c = U.useRef(), l = U.useCallback(function(t) {
		i && t.target && (M(t.target, "touchend", de, { passive: !1 }), c.current = t.target), s.current = setTimeout(function() {
			return e(t);
		}, o);
	}, [
		e,
		o,
		i
	]), u = U.useCallback(function() {
		s.current && clearTimeout(s.current), i && c.current && I(c.current, "touchend", de);
	}, [i]);
	return {
		onMouseDown: function(e) {
			return l(e);
		},
		onTouchStart: function(e) {
			return l(e);
		},
		onMouseUp: u,
		onMouseLeave: u,
		onTouchEnd: u
	};
}, 
// node_modules/react-use/esm/useMount.js
pe = function(e) {
	te(function() {
		e();
	});
};
// node_modules/@egjs/agent/dist/agent.esm.js
function me(e, t) {
	for (var n = e.length, r = 0; r < n; ++r) if (t(e[r], r)) return !0;
	return !1;
}
function he(e, t) {
	for (var n = e.length, r = 0; r < n; ++r) if (t(e[r], r)) return e[r];
	return null;
}
function ge(e) {
	var t = e;
	if (t === void 0) {
		if (typeof navigator > "u" || !navigator) return "";
		t = navigator.userAgent || "";
	}
	return t.toLowerCase();
}
function _e(e, t) {
	try {
		return new RegExp(e, "g").exec(t);
	} catch {
		return null;
	}
}
function et(e) {
	return e.replace(/_/g, ".");
}
function tt(e, t) {
	var n = null, r = "-1";
	return me(e, function(e) {
		var i = _e("(" + e.test + ")((?:\\/|\\s|:)([0-9|\\.|_]+))?", t);
		return !i || e.brand ? !1 : (n = e, r = i[3] || "-1", e.versionAlias ? r = e.versionAlias : e.versionTest && (r = function(e, t) {
			var n = _e("(" + e + ")((?:\\/|\\s|:)([0-9|\\.|_]+))", t);
			return n ? n[3] : "";
		}(e.versionTest.toLowerCase(), t) || r), r = et(r), !0);
	}), {
		preset: n,
		version: r
	};
}
function nt(e, t) {
	var n = {
		brand: "",
		version: "-1"
	};
	return me(e, function(e) {
		var r = rt(t, e);
		return r ? (n.brand = e.id, n.version = e.versionAlias || r.version, n.version !== "-1") : !1;
	}), n;
}
function rt(e, t) {
	return he(e, function(e) {
		var n = e.brand;
		return _e("" + t.test, n.toLowerCase());
	});
}
var it = [
	{
		test: "phantomjs",
		id: "phantomjs"
	},
	{
		test: "whale",
		id: "whale"
	},
	{
		test: "edgios|edge|edg",
		id: "edge"
	},
	{
		test: "msie|trident|windows phone",
		id: "ie",
		versionTest: "iemobile|msie|rv"
	},
	{
		test: "miuibrowser",
		id: "miui browser"
	},
	{
		test: "samsungbrowser",
		id: "samsung internet"
	},
	{
		test: "samsung",
		id: "samsung internet",
		versionTest: "version"
	},
	{
		test: "chrome|crios",
		id: "chrome"
	},
	{
		test: "firefox|fxios",
		id: "firefox"
	},
	{
		test: "android",
		id: "android browser",
		versionTest: "version"
	},
	{
		test: "safari|iphone|ipad|ipod",
		id: "safari",
		versionTest: "version"
	}
], at = [
	{
		test: "(?=.*applewebkit/(53[0-7]|5[0-2]|[0-4]))(?=.*\\schrome)",
		id: "chrome",
		versionTest: "chrome"
	},
	{
		test: "chromium",
		id: "chrome"
	},
	{
		test: "whale",
		id: "chrome",
		versionAlias: "-1",
		brand: !0
	}
], ot = [{
	test: "applewebkit",
	id: "webkit",
	versionTest: "applewebkit|safari"
}], st = [
	{
		test: "(?=(iphone|ipad))(?!(.*version))",
		id: "webview"
	},
	{
		test: "(?=(android|iphone|ipad))(?=.*(naver|daum|; wv))",
		id: "webview"
	},
	{
		test: "webview",
		id: "webview"
	}
], ct = [
	{
		test: "windows phone",
		id: "windows phone"
	},
	{
		test: "windows 2000",
		id: "window",
		versionAlias: "5.0"
	},
	{
		test: "windows nt",
		id: "window"
	},
	{
		test: "win32|windows",
		id: "window"
	},
	{
		test: "iphone|ipad|ipod",
		id: "ios",
		versionTest: "iphone os|cpu os"
	},
	{
		test: "macos|macintel|mac os x",
		id: "mac"
	},
	{
		test: "android|linux armv81",
		id: "android"
	},
	{
		test: "tizen",
		id: "tizen"
	},
	{
		test: "webos|web0s",
		id: "webos"
	}
];
function lt(e) {
	return !!tt(st, e).preset;
}
// node_modules/framework-utils/dist/utils.esm.js
function ut(e) {
	return [...arguments].slice(1).map(function(t) {
		return t.split(" ").map(function(t) {
			return t ? "" + e + t : "";
		}).join(" ");
	}).join(" ");
}
function dt(e, t) {
	return function(n) {
		n && (e[t] = n);
	};
}
function ft(e, t, n) {
	return function(r) {
		r && (e[t][n] = r);
	};
}
// node_modules/@daybrush/utils/dist/utils.esm.js
var pt = "function", mt = "string", ht = "number", gt = "undefined", _t = typeof window !== gt, en = typeof document < "u" && document, tn = [
	{
		open: "(",
		close: ")"
	},
	{
		open: "\"",
		close: "\""
	},
	{
		open: "'",
		close: "'"
	},
	{
		open: "\\\"",
		close: "\\\""
	},
	{
		open: "\\'",
		close: "\\'"
	}
], nn = 1e-7;
1 / nn;
var rn = {
	cm: function(e) {
		return e * 96 / 2.54;
	},
	mm: function(e) {
		return e * 96 / 254;
	},
	in: function(e) {
		return e * 96;
	},
	pt: function(e) {
		return e * 96 / 72;
	},
	pc: function(e) {
		return e * 96 / 6;
	},
	"%": function(e, t) {
		return e * t / 100;
	},
	vw: function(e, t) {
		return t === void 0 && (t = window.innerWidth), e / 100 * t;
	},
	vh: function(e, t) {
		return t === void 0 && (t = window.innerHeight), e / 100 * t;
	},
	vmax: function(e, t) {
		return t === void 0 && (t = Math.max(window.innerWidth, window.innerHeight)), e / 100 * t;
	},
	vmin: function(e, t) {
		return t === void 0 && (t = Math.min(window.innerWidth, window.innerHeight)), e / 100 * t;
	}
};
function an() {
	for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
	for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
	return r;
}
function on(e, t, n, r) {
	return (e * r + t * n) / (n + r);
}
function sn(e) {
	return typeof e === gt;
}
function cn(e) {
	return e && typeof e == "object";
}
function ln(e) {
	return Array.isArray(e);
}
function un(e) {
	return typeof e === mt;
}
function dn(e) {
	return typeof e === ht;
}
function fn(e) {
	return typeof e === pt;
}
function pn(e, t) {
	return (t === "" || t == " ") && (e === "" || e == " ") || e === t;
}
function mn(e, t, n, r, i) {
	return hn(e, t, n) ? n : function(e, t, n, r, i) {
		for (var a = function(n) {
			var a = t[n].trim();
			if (a === e.close && !hn(e, t, n)) return { value: n };
			var s = n, c = ar(i, function(e) {
				return e.open === a;
			});
			if (c && (s = mn(c, t, n, r, i)), s === -1) return o = n, "break";
			o = n = s;
		}, o, s = n; s < r; ++s) {
			var c = a(s);
			if (s = o, typeof c == "object") return c.value;
			if (c === "break") break;
		}
		return -1;
	}(e, t, n + 1, r, i);
}
function hn(e, t, n) {
	if (!e.ignore) return null;
	var r = t.slice(Math.max(n - 3, 0), n + 3).join("");
	return new RegExp(e.ignore).exec(r);
}
function gn(e, t) {
	var n = un(t) ? { separator: t } : t, r = n.separator, i = r === void 0 ? "," : r, a = n.isSeparateFirst, o = n.isSeparateOnlyOpenClose, s = n.isSeparateOpenClose, c = s === void 0 ? o : s, l = n.openCloseCharacters, u = l === void 0 ? tn : l, d = u.map(function(e) {
		var t = e.open, n = e.close;
		return t === n ? t : t + "|" + n;
	}).join("|"), f = "(\\s*" + i + "\\s*|" + d + "|\\s+)", p = new RegExp(f, "g"), m = e.split(p).filter(function(e) {
		return e && e !== "undefined";
	}), h = m.length, g = [], _ = [];
	function v() {
		return _.length ? (g.push(_.join("")), _ = [], !0) : !1;
	}
	for (var y = function(t) {
		var n = m[t].trim(), r = t, s = ar(u, function(e) {
			return e.open === n;
		}), l = ar(u, function(e) {
			return e.close === n;
		});
		if (s) {
			if ((r = mn(s, m, t, h, u)) !== -1 && c) return v() && a || (g.push(m.slice(t, r + 1).join("")), t = r, a) ? (b = t, "break") : (b = t, "continue");
		} else if (l && !hn(l, m, t)) {
			var d = an(u);
			return d.splice(u.indexOf(l), 1), { value: gn(e, {
				separator: i,
				isSeparateFirst: a,
				isSeparateOnlyOpenClose: o,
				isSeparateOpenClose: c,
				openCloseCharacters: d
			}) };
		} else if (pn(n, i) && !o) return v(), a ? (b = t, "break") : (b = t, "continue");
		r === -1 && (r = h - 1), _.push(m.slice(t, r + 1).join("")), b = t = r;
	}, b, x = 0; x < h; ++x) {
		var S = y(x);
		if (x = b, typeof S == "object") return S.value;
		if (S === "break") break;
	}
	return _.length && g.push(_.join("")), g;
}
function _n(e) {
	return gn(e, "");
}
function er(e) {
	return gn(e, ",");
}
function tr(e) {
	var t = /([^(]*)\(([\s\S]*)\)([\s\S]*)/g.exec(e);
	return !t || t.length < 4 ? {} : {
		prefix: t[1],
		value: t[2],
		suffix: t[3]
	};
}
function nr(e) {
	var t = /^([^\d|e|\-|\+]*)((?:\d|\.|-|e-|e\+)+)(\S*)$/g.exec(e);
	if (!t) return {
		prefix: "",
		unit: "",
		value: NaN
	};
	var n = t[1], r = t[2];
	return {
		prefix: n,
		unit: t[3],
		value: parseFloat(r)
	};
}
function rr() {
	return Date.now ? Date.now() : (/* @__PURE__ */ new Date()).getTime();
}
function ir(e, t, n) {
	n === void 0 && (n = -1);
	for (var r = e.length, i = 0; i < r; ++i) if (t(e[i], i, e)) return i;
	return n;
}
function ar(e, t, n) {
	var r = ir(e, t);
	return r > -1 ? e[r] : n;
}
var or = /*#__PURE__*/ function() {
	var e = rr(), t = _t && (window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame);
	return t ? t.bind(window) : function(t) {
		var n = rr();
		return setTimeout(function() {
			t(n - e);
		}, 1e3 / 60);
	};
}(), sr = /*#__PURE__*/ function() {
	var e = _t && (window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.msCancelAnimationFrame);
	return e ? e.bind(window) : function(e) {
		clearTimeout(e);
	};
}();
function cr(e) {
	return Object.keys(e);
}
function lr(e, t) {
	var n = nr(e), r = n.value, i = n.unit;
	if (cn(t)) {
		var a = t[i];
		if (a) {
			if (fn(a)) return a(r);
			if (rn[i]) return rn[i](r, a);
		}
	} else if (i === "%") return r * t / 100;
	return rn[i] ? rn[i](r) : r;
}
function ur(e, t, n) {
	return Math.max(t, Math.min(e, n));
}
function dr(e, t, n, r) {
	return r === void 0 && (r = e[0] / e[1]), [[G(t[0], 1e-7), G(t[0] / r, 1e-7)], [G(t[1] * r, 1e-7), G(t[1], 1e-7)]].filter(function(e) {
		return e.every(function(e, r) {
			var i = t[r], a = G(i, 1e-7);
			return n ? e <= i || e <= a : e >= i || e >= a;
		});
	})[0] || e;
}
function fr(e, t, n, r) {
	if (!r) return e.map(function(e, r) {
		return ur(e, t[r], n[r]);
	});
	var i = e[0], a = e[1], o = r === !0 ? i / a : r, s = dr(e, t, !1, o), c = s[0], l = s[1], u = dr(e, n, !0, o), d = u[0], f = u[1];
	return i < c || a < l ? (i = c, a = l) : (i > d || a > f) && (i = d, a = f), [i, a];
}
function pr(e) {
	for (var t = e.length, n = 0, r = t - 1; r >= 0; --r) n += e[r];
	return t ? n / t : 0;
}
function mr(e, t) {
	var n = t[0] - e[0], r = t[1] - e[1], i = Math.atan2(r, n);
	return i >= 0 ? i : i + Math.PI * 2;
}
function hr(e) {
	var t = function(e) {
		return [0, 1].map(function(t) {
			return pr(e.map(function(e) {
				return e[t];
			}));
		});
	}(e), n = mr(t, e[0]), r = mr(t, e[1]);
	return n < r && r - n < Math.PI || n > r && r - n < -Math.PI ? 1 : -1;
}
function gr(e, t) {
	return Math.sqrt(((t ? t[0] : 0) - e[0]) ** 2 + ((t ? t[1] : 0) - e[1]) ** 2);
}
function G(e, t) {
	if (!t) return e;
	var n = 1 / t;
	return Math.round(e / t) / n;
}
function _r(e, t) {
	return e.forEach(function(n, r) {
		e[r] = G(e[r], t);
	}), e;
}
function ei(e, t) {
	return e.classList ? e.classList.contains(t) : !!e.className.match(RegExp("(\\s|^)" + t + "(\\s|$)"));
}
function ti(e, t) {
	e.classList ? e.classList.add(t) : e.className += " " + t;
}
function ni(e, t) {
	if (e.classList) e.classList.remove(t);
	else {
		var n = RegExp("(\\s|^)" + t + "(\\s|$)");
		e.className = e.className.replace(n, " ");
	}
}
function ri(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ii(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function ai(e) {
	return e?.ownerDocument || en;
}
function oi(e) {
	return ai(e).documentElement;
}
function si(e) {
	return ai(e).body;
}
function ci(e) {
	return e?.ownerDocument?.defaultView || window;
}
function li(e) {
	return e && "postMessage" in e && "blur" in e && "self" in e;
}
function ui(e) {
	return cn(e) && e.nodeName && e.nodeType && "ownerDocument" in e;
}
// node_modules/@scena/matrix/dist/matrix.esm.js
function di(e, t, n, r, i, a) {
	for (var o = 0; o < i; ++o) {
		var s = n + o * i, c = r + o * i;
		e[s] += e[c] * a, t[s] += t[c] * a;
	}
}
function fi(e, t, n, r, i) {
	for (var a = 0; a < i; ++a) {
		var o = n + a * i, s = r + a * i, c = e[o], l = t[o];
		e[o] = e[s], e[s] = c, t[o] = t[s], t[s] = l;
	}
}
function pi(e, t, n, r, i) {
	for (var a = 0; a < r; ++a) {
		var o = n + a * r;
		e[o] /= i, t[o] /= i;
	}
}
function mi(e, t, n) {
	n === void 0 && (n = Math.sqrt(e.length));
	for (var r = e.slice(), i = 0; i < n; ++i) r[i * n + t - 1] = 0, r[(t - 1) * n + i] = 0;
	return r[(t - 1) * (n + 1)] = 1, r;
}
function hi(e, t) {
	t === void 0 && (t = Math.sqrt(e.length));
	for (var n = e.slice(), r = ha(t), i = 0; i < t; ++i) {
		var a = t * i + i;
		if (!G(n[a], 1e-7)) {
			for (var o = i + 1; o < t; ++o) if (n[t * i + o]) {
				fi(n, r, i, o, t);
				break;
			}
		}
		if (!G(n[a], 1e-7)) return [];
		pi(n, r, i, t, n[a]);
		for (var o = 0; o < t; ++o) {
			var s = o, c = n[o + i * t];
			G(c, 1e-7) && i !== o && di(n, r, s, i, t, -c);
		}
	}
	return r;
}
function gi(e, t) {
	t === void 0 && (t = Math.sqrt(e.length));
	for (var n = [], r = e[t * t - 1], i = 0; i < t - 1; ++i) n[i] = e[t * (t - 1) + i] / r;
	return n[t - 1] = 0, n;
}
function _i(e, t) {
	for (var n = e.slice(), r = e.length; r < t - 1; ++r) n[r] = 0;
	return n[t - 1] = 1, n;
}
function ea(e, t, n) {
	if (t === void 0 && (t = Math.sqrt(e.length)), t === n) return e;
	for (var r = ha(n), i = Math.min(t, n), a = 0; a < i - 1; ++a) {
		for (var o = 0; o < i - 1; ++o) r[a * n + o] = e[a * t + o];
		r[(a + 1) * n - 1] = e[(a + 1) * t - 1], r[(n - 1) * n + a] = e[(t - 1) * t + a];
	}
	return r[n * n - 1] = e[t * t - 1], r;
}
function ta(e) {
	var t = [...arguments].slice(1), n = ha(e);
	return t.forEach(function(t) {
		n = na(n, t, e);
	}), n;
}
function na(e, t, n) {
	n === void 0 && (n = Math.sqrt(e.length));
	var r = [], i = e.length / n, a = t.length / i;
	if (!i) return t;
	if (!a) return e;
	for (var o = 0; o < n; ++o) for (var s = 0; s < a; ++s) {
		r[s * n + o] = 0;
		for (var c = 0; c < i; ++c) r[s * n + o] += e[c * n + o] * t[s * i + c];
	}
	return r;
}
function ra(e, t) {
	for (var n = Math.min(e.length, t.length), r = e.slice(), i = 0; i < n; ++i) r[i] = r[i] + t[i];
	return r;
}
function K(e, t) {
	for (var n = Math.min(e.length, t.length), r = e.slice(), i = 0; i < n; ++i) r[i] = r[i] - t[i];
	return r;
}
function ia(e, t) {
	return t === void 0 && (t = e.length === 6), t ? [
		e[0],
		e[1],
		0,
		e[2],
		e[3],
		0,
		e[4],
		e[5],
		1
	] : e;
}
function aa(e, t) {
	return t === void 0 && (t = e.length === 9), t ? [
		e[0],
		e[1],
		e[3],
		e[4],
		e[6],
		e[7]
	] : e;
}
function oa(e, t, n) {
	n === void 0 && (n = t.length);
	var r = na(e, t, n), i = r[n - 1];
	return r.map(function(e) {
		return e / i;
	});
}
function sa(e, t) {
	return na(e, [
		1,
		0,
		0,
		0,
		0,
		Math.cos(t),
		Math.sin(t),
		0,
		0,
		-Math.sin(t),
		Math.cos(t),
		0,
		0,
		0,
		0,
		1
	], 4);
}
function ca(e, t) {
	return na(e, [
		Math.cos(t),
		0,
		-Math.sin(t),
		0,
		0,
		1,
		0,
		0,
		Math.sin(t),
		0,
		Math.cos(t),
		0,
		0,
		0,
		0,
		1
	], 4);
}
function la(e, t) {
	return na(e, ma(t, 4));
}
function ua(e, t) {
	var n = t[0], r = n === void 0 ? 1 : n, i = t[1], a = i === void 0 ? 1 : i, o = t[2];
	return na(e, [
		r,
		0,
		0,
		0,
		0,
		a,
		0,
		0,
		0,
		0,
		o === void 0 ? 1 : o,
		0,
		0,
		0,
		0,
		1
	], 4);
}
function da(e, t) {
	return oa(ma(t, 3), _i(e, 3));
}
function fa(e, t) {
	var n = t[0], r = n === void 0 ? 0 : n, i = t[1], a = i === void 0 ? 0 : i, o = t[2];
	return na(e, [
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		r,
		a,
		o === void 0 ? 0 : o,
		1
	], 4);
}
function pa(e, t) {
	return na(e, t, 4);
}
function ma(e, t) {
	var n = Math.cos(e), r = Math.sin(e), i = ha(t);
	return i[0] = n, i[1] = r, i[t] = -r, i[t + 1] = n, i;
}
function ha(e) {
	for (var t = e * e, n = [], r = 0; r < t; ++r) n[r] = r % (e + 1) ? 0 : 1;
	return n;
}
function ga(e, t) {
	for (var n = ha(t), r = Math.min(e.length, t - 1), i = 0; i < r; ++i) n[(t + 1) * i] = e[i];
	return n;
}
function _a(e, t) {
	for (var n = ha(t), r = Math.min(e.length, t - 1), i = 0; i < r; ++i) n[t * (t - 1) + i] = e[i];
	return n;
}
function eo(e, t, n, r, i, a, o, s) {
	var c = e[0], l = e[1], u = t[0], d = t[1], f = n[0], p = n[1], m = r[0], h = r[1], g = i[0], _ = i[1], v = a[0], y = a[1], b = o[0], x = o[1], S = s[0], C = s[1], w = hi([
		c,
		0,
		u,
		0,
		f,
		0,
		m,
		0,
		l,
		0,
		d,
		0,
		p,
		0,
		h,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		0,
		c,
		0,
		u,
		0,
		f,
		0,
		m,
		0,
		l,
		0,
		d,
		0,
		p,
		0,
		h,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		-g * c,
		-_ * c,
		-v * u,
		-y * u,
		-b * f,
		-x * f,
		-S * m,
		-C * m,
		-g * l,
		-_ * l,
		-v * d,
		-y * d,
		-b * p,
		-x * p,
		-S * h,
		-C * h
	], 8);
	if (!w.length) return [];
	var T = na(w, [
		g,
		_,
		v,
		y,
		b,
		x,
		S,
		C
	], 8);
	return T[8] = 1, ea(function(e, t) {
		t === void 0 && (t = Math.sqrt(e.length));
		for (var n = [], r = 0; r < t; ++r) for (var i = 0; i < t; ++i) n[i * t + r] = e[t * r + i];
		return n;
	}(T), 3, 4);
}
// node_modules/css-to-mat/dist/css-to-mat.esm.js
var to = function() {
	return (to = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}).apply(this, arguments);
};
function no(e, t) {
	return t === void 0 && (t = 0), ro(io(e, t));
}
function ro(e) {
	var t = [
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1
	];
	return e.forEach(function(e) {
		var n = e.matrixFunction, r = e.functionValue;
		n && (t = n(t, r));
	}), t;
}
function io(e, t) {
	return t === void 0 && (t = 0), (ln(e) ? e : _n(e)).map(function(e) {
		var n = tr(e), r = n.prefix, i = n.value, a = null, o = r, s = "";
		if (r === "translate" || r === "translateX" || r === "translate3d") {
			var c = cn(t) ? to(to({}, t), { "o%": t["%"] }) : {
				"%": t,
				"o%": t
			}, l = er(i).map(function(e, n) {
				return c["%"] = n === 0 && "x%" in c ? t["x%"] : n === 1 && "y%" in c ? t["y%"] : t["o%"], lr(e, c);
			}), u = l[0], d = l[1], f = d === void 0 ? 0 : d, p = l[2], m = p === void 0 ? 0 : p;
			a = fa, s = [
				u,
				f,
				m
			];
		} else if (r === "translateY") {
			var f = lr(i, cn(t) ? to({ "%": t["y%"] }, t) : { "%": t });
			a = fa, s = [
				0,
				f,
				0
			];
		} else if (r === "translateZ") {
			var m = parseFloat(i);
			a = fa, s = [
				0,
				0,
				m
			];
		} else if (r === "scale" || r === "scale3d") {
			var h = er(i).map(function(e) {
				return parseFloat(e);
			}), g = h[0], _ = h[1], v = _ === void 0 ? g : _, y = h[2], b = y === void 0 ? 1 : y;
			a = ua, s = [
				g,
				v,
				b
			];
		} else if (r === "scaleX") {
			var g = parseFloat(i);
			a = ua, s = [
				g,
				1,
				1
			];
		} else if (r === "scaleY") {
			var v = parseFloat(i);
			a = ua, s = [
				1,
				v,
				1
			];
		} else if (r === "scaleZ") {
			var b = parseFloat(i);
			a = ua, s = [
				1,
				1,
				b
			];
		} else if (r === "rotate" || r === "rotateZ" || r === "rotateX" || r === "rotateY") {
			var x = nr(i), S = x.unit, C = x.value, w = S === "rad" ? C : C * Math.PI / 180;
			r === "rotate" || r === "rotateZ" ? (o = "rotateZ", a = la) : r === "rotateX" ? a = sa : r === "rotateY" && (a = ca), s = w;
		} else if (r === "matrix3d") a = pa, s = er(i).map(function(e) {
			return parseFloat(e);
		});
		else if (r === "matrix") {
			var T = er(i).map(function(e) {
				return parseFloat(e);
			});
			a = pa, s = [
				T[0],
				T[1],
				0,
				0,
				T[2],
				T[3],
				0,
				0,
				0,
				0,
				1,
				0,
				T[4],
				T[5],
				0,
				1
			];
		} else o = "";
		return {
			name: r,
			functionName: o,
			value: i,
			matrixFunction: a,
			functionValue: s
		};
	});
}
// node_modules/@egjs/list-differ/dist/list-differ.esm.js
var ao = /*#__PURE__*/ function() {
	function e() {
		this.keys = [], this.values = [];
	}
	var t = e.prototype;
	return t.get = function(e) {
		return this.values[this.keys.indexOf(e)];
	}, t.set = function(e, t) {
		var n = this.keys, r = this.values, i = n.indexOf(e), a = i === -1 ? n.length : i;
		n[a] = e, r[a] = t;
	}, e;
}(), oo = /*#__PURE__*/ function() {
	function e() {
		this.object = {};
	}
	var t = e.prototype;
	return t.get = function(e) {
		return this.object[e];
	}, t.set = function(e, t) {
		this.object[e] = t;
	}, e;
}(), so = typeof Map == "function", co = /*#__PURE__*/ function() {
	function e() {}
	var t = e.prototype;
	return t.connect = function(e, t) {
		this.prev = e, this.next = t, e && (e.next = this), t && (t.prev = this);
	}, t.disconnect = function() {
		var e = this.prev, t = this.next;
		e && (e.next = t), t && (t.prev = e);
	}, t.getIndex = function() {
		for (var e = this, t = -1; e;) e = e.prev, ++t;
		return t;
	}, e;
}(), lo = /*#__PURE__*/ function() {
	function e(e, t, n, r, i, a, o, s) {
		this.prevList = e, this.list = t, this.added = n, this.removed = r, this.changed = i, this.maintained = a, this.changedBeforeAdded = o, this.fixed = s;
	}
	var t = e.prototype;
	return Object.defineProperty(t, "ordered", {
		get: function() {
			return this.cacheOrdered || this.caculateOrdered(), this.cacheOrdered;
		},
		enumerable: !0,
		configurable: !0
	}), Object.defineProperty(t, "pureChanged", {
		get: function() {
			return this.cachePureChanged || this.caculateOrdered(), this.cachePureChanged;
		},
		enumerable: !0,
		configurable: !0
	}), t.caculateOrdered = function() {
		var e = function(e, t) {
			var n = [], r = [];
			return e.forEach(function(e) {
				var t = e[0], i = e[1], a = new co();
				n[t] = a, r[i] = a;
			}), n.forEach(function(e, t) {
				e.connect(n[t - 1]);
			}), e.filter(function(e, n) {
				return !t[n];
			}).map(function(e, t) {
				var i = e[0], a = e[1];
				if (i === a) return [0, 0];
				var o = n[i], s = r[a - 1], c = o.getIndex();
				return o.disconnect(), s ? o.connect(s, s.next) : o.connect(void 0, n[0]), [c, o.getIndex()];
			});
		}(this.changedBeforeAdded, this.fixed), t = this.changed, n = [];
		this.cacheOrdered = e.filter(function(e, r) {
			var i = e[0], a = e[1], o = t[r], s = o[0], c = o[1];
			if (i !== a) return n.push([s, c]), !0;
		}), this.cachePureChanged = n;
	}, e;
}();
function uo(e, t, n) {
	var r = so ? Map : n ? oo : ao, i = n || function(e) {
		return e;
	}, a = [], o = [], s = [], c = e.map(i), l = t.map(i), u = new r(), d = new r(), f = [], p = [], m = {}, h = [], g = 0, _ = 0;
	return c.forEach(function(e, t) {
		u.set(e, t);
	}), l.forEach(function(e, t) {
		d.set(e, t);
	}), c.forEach(function(e, t) {
		var n = d.get(e);
		n === void 0 ? (++_, o.push(t)) : m[n] = _;
	}), l.forEach(function(e, t) {
		var n = u.get(e);
		n === void 0 ? (a.push(t), ++g) : (s.push([n, t]), _ = m[t] || 0, f.push([n - _, t - g]), p.push(t === n), n !== t && h.push([n, t]));
	}), o.reverse(), new lo(e, t, a, o, h, s, f, p);
}
var fo = /*#__PURE__*/ function() {
	function e(e, t) {
		e === void 0 && (e = []), this.findKeyCallback = t, this.list = [].slice.call(e);
	}
	var t = e.prototype;
	return t.update = function(e) {
		var t = [].slice.call(e), n = uo(this.list, t, this.findKeyCallback);
		return this.list = t, n;
	}, e;
}(), 
// node_modules/@egjs/children-differ/dist/children-differ.esm.js
po = function(e, t) {
	return po = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, po(e, t);
}, mo = typeof Map == "function" ? void 0 : function() {
	var e = 0;
	return function(t) {
		return t.__DIFF_KEY__ ||= ++e;
	};
}(), ho = /*#__PURE__*/ function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		po(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t) {
		return t === void 0 && (t = []), e.call(this, t, mo) || this;
	}
	return t;
}(fo), 
// node_modules/@scena/event-emitter/dist/event-emitter.esm.js
go = function() {
	return (go = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}).apply(this, arguments);
}, _o = /*#__PURE__*/ function() {
	function e() {
		this._events = {};
	}
	var t = e.prototype;
	return t.on = function(e, t) {
		if (cn(e)) for (var n in e) this.on(n, e[n]);
		else this._addEvent(e, t, {});
		return this;
	}, t.off = function(e, t) {
		if (!e) this._events = {};
		else if (cn(e)) for (var n in e) this.off(n);
		else if (!t) this._events[e] = [];
		else {
			var r = this._events[e];
			if (r) {
				var i = ir(r, function(e) {
					return e.listener === t;
				});
				i > -1 && r.splice(i, 1);
			}
		}
		return this;
	}, t.once = function(e, t) {
		var n = this;
		return t && this._addEvent(e, t, { once: !0 }), new Promise(function(t) {
			n._addEvent(e, t, { once: !0 });
		});
	}, t.emit = function(e, t) {
		var n = this;
		t === void 0 && (t = {});
		var r = this._events[e];
		if (!e || !r) return !0;
		var i = !1;
		return t.eventType = e, t.stop = function() {
			i = !0;
		}, t.currentTarget = this, function() {
			for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
			for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
			return r;
		}(r).forEach(function(r) {
			r.listener(t), r.once && n.off(e, r.listener);
		}), !i;
	}, t.trigger = function(e, t) {
		return t === void 0 && (t = {}), this.emit(e, t);
	}, t._addEvent = function(e, t, n) {
		var r = this._events;
		r[e] = r[e] || [], r[e].push(go({ listener: t }, n));
	}, e;
}(), 
// node_modules/@scena/dragscroll/dist/dragscroll.esm.js
es = function(e, t) {
	return es = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, es(e, t);
}, ts = function() {
	return (ts = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}).apply(this, arguments);
};
function ns(e, t) {
	return e.addEventListener("scroll", t), function() {
		e.removeEventListener("scroll", t);
	};
}
function rs(e) {
	if (!e) return null;
	if (un(e)) return document.querySelector(e);
	if (fn(e)) return e();
	if (e instanceof Element) return e;
	if ("current" in e) return e.current;
	if ("value" in e) return e.value;
}
var is = /*#__PURE__*/ function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		es(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t._startRect = null, t._startPos = [], t._prevTime = 0, t._timer = 0, t._prevScrollPos = [0, 0], t._isWait = !1, t._flag = !1, t._currentOptions = null, t._lock = !1, t._unregister = null, t._onScroll = function() {
			var e = t._currentOptions;
			!t._lock && e && t.emit("scrollDrag", { next: function(n) {
				t.checkScroll({
					container: e.container,
					inputEvent: n
				});
			} });
		}, t;
	}
	var n = t.prototype;
	return n.dragStart = function(e, t) {
		var n = rs(t.container);
		if (!n) this._flag = !1;
		else {
			var r = 0, i = 0, a = 0, o = 0;
			if (n === document.body) a = window.innerWidth, o = window.innerHeight;
			else {
				var s = n.getBoundingClientRect();
				r = s.top, i = s.left, a = s.width, o = s.height;
			}
			this._flag = !0, this._startPos = [e.clientX, e.clientY], this._startRect = {
				top: r,
				left: i,
				width: a,
				height: o
			}, this._prevScrollPos = this._getScrollPosition([0, 0], t), this._currentOptions = t, this._registerScrollEvent(t);
		}
	}, n.drag = function(e, t) {
		if (clearTimeout(this._timer), this._flag) {
			var n = e.clientX, r = e.clientY, i = t.threshold, a = i === void 0 ? 0 : i, o = this, s = o._startRect, c = o._startPos;
			this._currentOptions = t;
			var l = [0, 0];
			return s.top > r - a ? (c[1] > s.top || r < c[1]) && (l[1] = -1) : s.top + s.height < r + a && (c[1] < s.top + s.height || r > c[1]) && (l[1] = 1), s.left > n - a ? (c[0] > s.left || n < c[0]) && (l[0] = -1) : s.left + s.width < n + a && (c[0] < s.left + s.width || n > c[0]) && (l[0] = 1), !l[0] && !l[1] ? !1 : this._continueDrag(ts(ts({}, t), {
				direction: l,
				inputEvent: e,
				isDrag: !0
			}));
		}
	}, n.checkScroll = function(e) {
		var t = this;
		if (this._isWait) return !1;
		var n = e.prevScrollPos, r = n === void 0 ? this._prevScrollPos : n, i = e.direction, a = e.throttleTime, o = a === void 0 ? 0 : a, s = e.inputEvent, c = e.isDrag, l = this._getScrollPosition(i || [0, 0], e), u = l[0] - r[0], d = l[1] - r[1], f = i || [u ? Math.abs(u) / u : 0, d ? Math.abs(d) / d : 0];
		return this._prevScrollPos = l, this._lock = !1, !u && !d ? !1 : (this.emit("move", {
			offsetX: f[0] ? u : 0,
			offsetY: f[1] ? d : 0,
			inputEvent: s
		}), o && c && (clearTimeout(this._timer), this._timer = window.setTimeout(function() {
			t._continueDrag(e);
		}, o)), !0);
	}, n.dragEnd = function() {
		this._flag = !1, this._lock = !1, clearTimeout(this._timer), this._unregisterScrollEvent();
	}, n._getScrollPosition = function(e, t) {
		var n = t.container, r = t.getScrollPosition;
		return (r === void 0 ? function(e) {
			var t = e.container;
			return t === document.body ? [t.scrollLeft || document.documentElement.scrollLeft, t.scrollTop || document.documentElement.scrollTop] : [t.scrollLeft, t.scrollTop];
		} : r)({
			container: rs(n),
			direction: e
		});
	}, n._continueDrag = function(e) {
		var t = this, n, r = e.container, i = e.direction, a = e.throttleTime, o = e.useScroll, s = e.isDrag, c = e.inputEvent;
		if (!(!this._flag || s && this._isWait)) {
			var l = rr(), u = Math.max(a + this._prevTime - l, 0);
			if (u > 0) return clearTimeout(this._timer), this._timer = window.setTimeout(function() {
				t._continueDrag(e);
			}, u), !1;
			this._prevTime = l;
			var d = this._getScrollPosition(i, e);
			this._prevScrollPos = d, s && (this._isWait = !0), o || (this._lock = !0);
			var f = {
				container: rs(r),
				direction: i,
				inputEvent: c
			};
			return (n = e.requestScroll) == null || n.call(e, f), this.emit("scroll", f), this._isWait = !1, o || this.checkScroll(ts(ts({}, e), {
				prevScrollPos: d,
				direction: i,
				inputEvent: c
			}));
		}
	}, n._registerScrollEvent = function(e) {
		this._unregisterScrollEvent();
		var t = e.checkScrollEvent;
		if (t) {
			var n = t === !0 ? ns : t, r = rs(e.container);
			this._unregister = t === !0 && (r === document.body || r === document.documentElement) ? ns(window, this._onScroll) : n(r, this._onScroll);
		}
	}, n._unregisterScrollEvent = function() {
		var e;
		(e = this._unregister) == null || e.call(this), this._unregister = null;
	}, t;
}(_o);
function as(e) {
	return G(e, nn);
}
function os(e) {
	return e.length < 3 ? 0 : Math.abs(function(e) {
		for (var t = e.length, n = 0, r = t - 1; r >= 0; --r) n += e[r];
		return n;
	}(e.map(function(t, n) {
		var r = e[n + 1] || e[0];
		return t[0] * r[1] - r[0] * t[1];
	}))) / 2;
}
function ss(e, t) {
	var n = t.width, r = t.height, i = t.left, a = t.top, o = cs(e), s = o.minX, c = o.minY, l = o.maxX, u = o.maxY, d = n / (l - s), f = r / (u - c);
	return e.map(function(e) {
		return [i + (e[0] - s) * d, a + (e[1] - c) * f];
	});
}
function cs(e) {
	var t = e.map(function(e) {
		return e[0];
	}), n = e.map(function(e) {
		return e[1];
	});
	return {
		minX: Math.min.apply(Math, t),
		minY: Math.min.apply(Math, n),
		maxX: Math.max.apply(Math, t),
		maxY: Math.max.apply(Math, n)
	};
}
function ls(e, t, n) {
	var r = e[0], i = e[1], a = cs(t), o = a.minX, s = a.maxX, c = [[o, i], [s, i]], l = us(c[0], c[1]), u = ps(t), d = [];
	if (u.forEach(function(t) {
		var n = us(t[0], t[1]), r = t[0];
		(function(e, t) {
			return e.every(function(e, n) {
				return as(e - t[n]) === 0;
			});
		})(l, n) ? d.push({
			pos: e,
			line: t,
			type: "line"
		}) : fs(ds(l, n), [c, t]).forEach(function(e) {
			t.some(function(t) {
				return function(e, t) {
					return !as(e[0] - t[0]) && !as(e[1] - t[1]);
				}(t, e);
			}) ? d.push({
				pos: e,
				line: t,
				type: "point"
			}) : as(r[1] - i) !== 0 && d.push({
				pos: e,
				line: t,
				type: "intersection"
			});
		});
	}), !n && ar(d, function(e) {
		return e[0] === r;
	})) return !0;
	var f = 0, p = {};
	return d.forEach(function(e) {
		var t = e.pos, n = e.type, a = e.line;
		if (!(t[0] > r)) {
			if (n === "intersection") ++f;
			else if (n !== "line" && n === "point") {
				var o = ar(a, function(e) {
					return e[1] !== i;
				}), s = p[t[0]], c = o[1] > i ? 1 : -1;
				s ? s !== c && ++f : p[t[0]] = c;
			}
		}
	}), f % 2 == 1;
}
function us(e, t) {
	var n = e[0], r = e[1], i = t[0], a = t[1], o = i - n, s = a - r;
	Math.abs(o) < 1e-7 && (o = 0), Math.abs(s) < 1e-7 && (s = 0);
	var c = 0, l = 0, u = 0;
	return o ? s ? (c = -s / o, l = 1, u = -c * n - r) : (l = 1, u = -r) : s && (c = -1, u = n), [
		c,
		l,
		u
	];
}
function ds(e, t) {
	var n = e[0], r = e[1], i = e[2], a = t[0], o = t[1], s = t[2], c = n === 0 && a === 0, l = r === 0 && o === 0, u = [];
	if (c && l) return [];
	if (c) {
		var d = -i / r;
		return d === -s / o ? [[-1e400, d], [1e400, d]] : [];
	}
	if (l) {
		var f = -i / n;
		return f === -s / a ? [[f, -1e400], [f, 1e400]] : [];
	}
	if (n === 0) {
		var p = -i / r, m = -(o * p + s) / a;
		u = [[m, p]];
	} else if (a === 0) {
		var p = -s / o, m = -(r * p + i) / n;
		u = [[m, p]];
	} else if (r === 0) {
		var m = -i / n, p = -(a * m + s) / o;
		u = [[m, p]];
	} else if (o === 0) {
		var m = -s / a, p = -(n * m + i) / r;
		u = [[m, p]];
	} else {
		var m = (r * s - o * i) / (o * n - r * a), p = -(n * m + i) / r;
		u = [[m, p]];
	}
	return u.map(function(e) {
		return [e[0], e[1]];
	});
}
function fs(e, t) {
	var n = t.map(function(e) {
		return [0, 1].map(function(t) {
			return [Math.min(e[0][t], e[1][t]), Math.max(e[0][t], e[1][t])];
		});
	}), r = [];
	if (e.length === 2) {
		var i = e[0], a = i[0], o = i[1];
		if (!as(a - e[1][0])) {
			var s = Math.max.apply(Math, n.map(function(e) {
				return e[1][0];
			})), c = Math.min.apply(Math, n.map(function(e) {
				return e[1][1];
			}));
			if (as(s - c) > 0) return [];
			r = [[a, s], [a, c]];
		} else if (!as(o - e[1][1])) {
			var l = Math.max.apply(Math, n.map(function(e) {
				return e[0][0];
			})), u = Math.min.apply(Math, n.map(function(e) {
				return e[0][1];
			}));
			if (as(l - u) > 0) return [];
			r = [[l, o], [u, o]];
		}
	}
	return r.length || (r = e.filter(function(e) {
		var t = e[0], r = e[1];
		return n.every(function(e) {
			return 0 <= as(t - e[0][0]) && 0 <= as(e[0][1] - t) && 0 <= as(r - e[1][0]) && 0 <= as(e[1][1] - r);
		});
	})), r.map(function(e) {
		return [as(e[0]), as(e[1])];
	});
}
function ps(e) {
	return (
	// node_modules/overlap-area/dist/overlap-area.esm.js
	function() {
		for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
		for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
		return r;
	})(e.slice(1), [e[0]]).map(function(t, n) {
		return [e[n], t];
	});
}
// node_modules/gesto/dist/gesto.esm.js
var ms = function(e, t) {
	return ms = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, ms(e, t);
}, hs = function() {
	return (hs = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}).apply(this, arguments);
};
function gs(e) {
	return function(e, t) {
		var n = t[0] - e[0], r = t[1] - e[1], i = Math.atan2(r, n);
		return i >= 0 ? i : i + Math.PI * 2;
	}([e[0].clientX, e[0].clientY], [e[1].clientX, e[1].clientY]) / Math.PI * 180;
}
function _s(e) {
	return e ? e.touches ? function(e) {
		for (var t = Math.min(e.length, 2), n = [], r = 0; r < t; ++r) n.push(nc(e[r]));
		return n;
	}(e.touches) : [nc(e)] : [];
}
function ec(e, t, n) {
	var r = n.length, i = rc(e, r), a = i.clientX, o = i.clientY, s = i.originalClientX, c = i.originalClientY, l = rc(t, r), u = l.clientX, d = l.clientY, f = rc(n, r), p = f.clientX, m = f.clientY;
	return {
		clientX: s,
		clientY: c,
		deltaX: a - u,
		deltaY: o - d,
		distX: a - p,
		distY: o - m
	};
}
function tc(e) {
	return Math.sqrt((e[0].clientX - e[1].clientX) ** 2 + (e[0].clientY - e[1].clientY) ** 2);
}
function nc(e) {
	return {
		clientX: e.clientX,
		clientY: e.clientY
	};
}
function rc(e, t) {
	t === void 0 && (t = e.length);
	for (var n = {
		clientX: 0,
		clientY: 0,
		originalClientX: 0,
		originalClientY: 0
	}, r = Math.min(e.length, t), i = 0; i < r; ++i) {
		var a = e[i];
		n.originalClientX += "originalClientX" in a ? a.originalClientX : a.clientX, n.originalClientY += "originalClientY" in a ? a.originalClientY : a.clientY, n.clientX += a.clientX, n.clientY += a.clientY;
	}
	return t ? {
		clientX: n.clientX / t,
		clientY: n.clientY / t,
		originalClientX: n.originalClientX / t,
		originalClientY: n.originalClientY / t
	} : n;
}
var ic = /*#__PURE__*/ function() {
	function e(e) {
		this.prevClients = [], this.startClients = [], this.movement = 0, this.length = 0, this.startClients = e, this.prevClients = e, this.length = e.length;
	}
	return e.prototype.getAngle = function(e) {
		return e === void 0 && (e = this.prevClients), gs(e);
	}, e.prototype.getRotation = function(e) {
		return e === void 0 && (e = this.prevClients), gs(e) - gs(this.startClients);
	}, e.prototype.getPosition = function(e, t) {
		e === void 0 && (e = this.prevClients);
		var n = ec(e || this.prevClients, this.prevClients, this.startClients), r = n.deltaX, i = n.deltaY;
		return this.movement += Math.sqrt(r * r + i * i), this.prevClients = e, n;
	}, e.prototype.getPositions = function(e) {
		e === void 0 && (e = this.prevClients);
		for (var t = this.prevClients, n = this.startClients, r = Math.min(this.length, t.length), i = [], a = 0; a < r; ++a) i[a] = ec([e[a]], [t[a]], [n[a]]);
		return i;
	}, e.prototype.getMovement = function(e) {
		var t = this.movement;
		if (!e) return t;
		var n = rc(e, this.length), r = rc(this.prevClients, this.length), i = n.clientX - r.clientX, a = n.clientY - r.clientY;
		return Math.sqrt(i * i + a * a) + t;
	}, e.prototype.getDistance = function(e) {
		return e === void 0 && (e = this.prevClients), tc(e);
	}, e.prototype.getScale = function(e) {
		return e === void 0 && (e = this.prevClients), tc(e) / tc(this.startClients);
	}, e.prototype.move = function(e, t) {
		this.startClients.forEach(function(n) {
			n.clientX -= e, n.clientY -= t;
		}), this.prevClients.forEach(function(n) {
			n.clientX -= e, n.clientY -= t;
		});
	}, e;
}(), ac = ["textarea", "input"], oc = /*#__PURE__*/ function(e) {
	(function(e, t) {
		function n() {
			this.constructor = e;
		}
		ms(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(t, n) {
		n === void 0 && (n = {});
		var r = e.call(this) || this;
		r.options = {}, r.flag = !1, r.pinchFlag = !1, r.data = {}, r.isDrag = !1, r.isPinch = !1, r.clientStores = [], r.targets = [], r.prevTime = 0, r.doubleFlag = !1, r._useMouse = !1, r._useTouch = !1, r._useDrag = !1, r._dragFlag = !1, r._isTrusted = !1, r._isMouseEvent = !1, r._isSecondaryButton = !1, r._preventMouseEvent = !1, r._prevInputEvent = null, r._isDragAPI = !1, r._isIdle = !0, r._preventMouseEventId = 0, r._window = window, r.onDragStart = function(e, t) {
			if (t === void 0 && (t = !0), r.flag || e.cancelable !== !1) {
				var n = e.type.indexOf("drag") >= -1;
				if (!(r.flag && n)) {
					r._isDragAPI = !0;
					var i = r.options, a = i.container, o = i.pinchOutside, s = i.preventWheelClick, c = i.preventRightClick, l = i.preventDefault, u = i.checkInput, d = i.dragFocusedInput, f = i.preventClickEventOnDragStart, p = i.preventClickEventOnDrag, m = i.preventClickEventByCondition, h = r._useTouch, g = !r.flag;
					if (r._isSecondaryButton = e.which === 3 || e.button === 2, s && (e.which === 2 || e.button === 1) || c && (e.which === 3 || e.button === 2)) return r.stop(), !1;
					if (g) {
						var _ = r._window.document.activeElement, v = e.target;
						if (v) {
							var y = v.tagName.toLowerCase(), b = ac.indexOf(y) > -1, x = v.isContentEditable;
							if (b || x) {
								if (u || !d && _ === v) return !1;
								if (_ && (_ === v || x && _.isContentEditable && _.contains(v))) {
									if (d) v.blur();
									else return !1;
								}
							} else if ((l || e.type === "touchstart") && _) {
								var S = _.tagName.toLowerCase();
								(_.isContentEditable || ac.indexOf(S) > -1) && _.blur();
							}
							(f || p || m) && ri(r._window, "click", r._onClick, !0);
						}
						r.clientStores = [new ic(_s(e))], r._isIdle = !1, r.flag = !0, r.isDrag = !1, r._isTrusted = t, r._dragFlag = !0, r._prevInputEvent = e, r.data = {}, r.doubleFlag = rr() - r.prevTime < 200, r._isMouseEvent = function(e) {
							return e && (e.type.indexOf("mouse") > -1 || "button" in e);
						}(e), !r._isMouseEvent && r._preventMouseEvent && r._allowMouseEvent(), (r._preventMouseEvent || r.emit("dragStart", hs(hs({
							data: r.data,
							datas: r.data,
							inputEvent: e,
							isMouseEvent: r._isMouseEvent,
							isSecondaryButton: r._isSecondaryButton,
							isTrusted: t,
							isDouble: r.doubleFlag
						}, r.getCurrentStore().getPosition()), {
							preventDefault: function() {
								e.preventDefault();
							},
							preventDrag: function() {
								r._dragFlag = !1;
							}
						}))) === !1 && r.stop(), r._isMouseEvent && r.flag && l && e.preventDefault();
					}
					if (!r.flag) return !1;
					var C = 0;
					if (g ? (r._attchDragEvent(), h && o && (C = setTimeout(function() {
						ri(a, "touchstart", r.onDragStart, { passive: !1 });
					}))) : h && o && ii(a, "touchstart", r.onDragStart), r.flag && function(e) {
						return e.touches && e.touches.length >= 2;
					}(e)) {
						if (clearTimeout(C), g && e.touches.length !== e.changedTouches.length) return;
						r.pinchFlag || r.onPinchStart(e);
					}
				}
			}
		}, r.onDrag = function(e, t) {
			if (r.flag) {
				var n = r.options.preventDefault;
				!r._isMouseEvent && n && e.preventDefault(), r._prevInputEvent = e;
				var i = _s(e), a = r.moveClients(i, e, !1);
				if (r._dragFlag) {
					if ((r.pinchFlag || a.deltaX || a.deltaY) && (r._preventMouseEvent || r.emit("drag", hs(hs({}, a), {
						isScroll: !!t,
						inputEvent: e
					}))) === !1) {
						r.stop();
						return;
					}
					r.pinchFlag && r.onPinch(e, i);
				}
				r.getCurrentStore().getPosition(i, !0);
			}
		}, r.onDragEnd = function(e) {
			if (r.flag) {
				var t = r.options, n = t.pinchOutside, i = t.container, a = t.preventClickEventOnDrag, o = t.preventClickEventOnDragStart, s = t.preventClickEventByCondition, c = r.isDrag;
				(a || o || s) && requestAnimationFrame(function() {
					r._allowClickEvent();
				}), !s && !o && a && !c && r._allowClickEvent(), r._useTouch && n && ii(i, "touchstart", r.onDragStart), r.pinchFlag && r.onPinchEnd(e);
				var l = e?.touches ? _s(e) : [];
				l.length === 0 || !r.options.keepDragging ? r.flag = !1 : r._addStore(new ic(l));
				var u = r._getPosition(), d = rr(), f = !c && r.doubleFlag;
				r._prevInputEvent = null, r.prevTime = c || f ? 0 : d, r.flag || (r._dettachDragEvent(), r._preventMouseEvent || r.emit("dragEnd", hs({
					data: r.data,
					datas: r.data,
					isDouble: f,
					isDrag: c,
					isClick: !c,
					isMouseEvent: r._isMouseEvent,
					isSecondaryButton: r._isSecondaryButton,
					inputEvent: e,
					isTrusted: r._isTrusted
				}, u)), r.clientStores = [], r._isMouseEvent || (r._preventMouseEvent = !0, clearTimeout(r._preventMouseEventId), r._preventMouseEventId = setTimeout(function() {
					r._preventMouseEvent = !1;
				}, 200)), r._isIdle = !0);
			}
		}, r.onBlur = function() {
			r.onDragEnd();
		}, r._allowClickEvent = function() {
			ii(r._window, "click", r._onClick, !0);
		}, r._onClick = function(e) {
			r._allowClickEvent(), r._allowMouseEvent(), (0, r.options.preventClickEventByCondition)?.(e) || (e.stopPropagation(), e.preventDefault());
		}, r._onContextMenu = function(e) {
			r.options.preventRightClick ? r.onDragEnd(e) : e.preventDefault();
		}, r._passCallback = function() {};
		var i = [].concat(t), a = i[0];
		r._window = li(a) ? a : ci(a), r.options = hs({
			checkInput: !1,
			container: a && !("document" in a) ? ci(a) : a,
			preventRightClick: !0,
			preventWheelClick: !0,
			preventClickEventOnDragStart: !1,
			preventClickEventOnDrag: !1,
			preventClickEventByCondition: null,
			preventDefault: !0,
			checkWindowBlur: !1,
			keepDragging: !1,
			pinchThreshold: 0,
			events: ["touch", "mouse"]
		}, n);
		var o = r.options, s = o.container, c = o.events, l = o.checkWindowBlur;
		if (r._useDrag = c.indexOf("drag") > -1, r._useTouch = c.indexOf("touch") > -1, r._useMouse = c.indexOf("mouse") > -1, r.targets = i, r._useDrag && i.forEach(function(e) {
			ri(e, "dragstart", r.onDragStart);
		}), r._useMouse && (i.forEach(function(e) {
			ri(e, "mousedown", r.onDragStart), ri(e, "mousemove", r._passCallback);
		}), ri(s, "contextmenu", r._onContextMenu)), l && ri(ci(), "blur", r.onBlur), r._useTouch) {
			var u = { passive: !1 };
			i.forEach(function(e) {
				ri(e, "touchstart", r.onDragStart, u), ri(e, "touchmove", r._passCallback, u);
			});
		}
		return r;
	}
	return t.prototype.stop = function() {
		this.isDrag = !1, this.data = {}, this.clientStores = [], this.pinchFlag = !1, this.doubleFlag = !1, this.prevTime = 0, this.flag = !1, this._isIdle = !0, this._allowClickEvent(), this._dettachDragEvent(), this._isDragAPI = !1;
	}, t.prototype.getMovement = function(e) {
		return this.getCurrentStore().getMovement(e) + this.clientStores.slice(1).reduce(function(e, t) {
			return e + t.movement;
		}, 0);
	}, t.prototype.isDragging = function() {
		return this.isDrag;
	}, t.prototype.isIdle = function() {
		return this._isIdle;
	}, t.prototype.isFlag = function() {
		return this.flag;
	}, t.prototype.isPinchFlag = function() {
		return this.pinchFlag;
	}, t.prototype.isDoubleFlag = function() {
		return this.doubleFlag;
	}, t.prototype.isPinching = function() {
		return this.isPinch;
	}, t.prototype.scrollBy = function(e, t, n, r) {
		r === void 0 && (r = !0), this.flag && (this.clientStores[0].move(e, t), r && this.onDrag(n, !0));
	}, t.prototype.move = function(e, t) {
		var n = e[0], r = e[1], i = this.getCurrentStore().prevClients;
		return this.moveClients(i.map(function(e) {
			var t = e.clientX, i = e.clientY;
			return {
				clientX: t + n,
				clientY: i + r,
				originalClientX: t,
				originalClientY: i
			};
		}), t, !0);
	}, t.prototype.triggerDragStart = function(e) {
		this.onDragStart(e, !1);
	}, t.prototype.setEventData = function(e) {
		var t = this.data;
		for (var n in e) t[n] = e[n];
		return this;
	}, t.prototype.setEventDatas = function(e) {
		return this.setEventData(e);
	}, t.prototype.getCurrentEvent = function(e) {
		return e === void 0 && (e = this._prevInputEvent), hs(hs({
			data: this.data,
			datas: this.data
		}, this._getPosition()), {
			movement: this.getMovement(),
			isDrag: this.isDrag,
			isPinch: this.isPinch,
			isScroll: !1,
			inputEvent: e
		});
	}, t.prototype.getEventData = function() {
		return this.data;
	}, t.prototype.getEventDatas = function() {
		return this.data;
	}, t.prototype.unset = function() {
		var e = this, t = this.targets, n = this.options.container;
		this.off(), ii(this._window, "blur", this.onBlur), this._useDrag && t.forEach(function(t) {
			ii(t, "dragstart", e.onDragStart);
		}), this._useMouse && (t.forEach(function(t) {
			ii(t, "mousedown", e.onDragStart);
		}), ii(n, "contextmenu", this._onContextMenu)), this._useTouch && (t.forEach(function(t) {
			ii(t, "touchstart", e.onDragStart);
		}), ii(n, "touchstart", this.onDragStart)), this._prevInputEvent = null, this._allowClickEvent(), this._dettachDragEvent();
	}, t.prototype.onPinchStart = function(e) {
		var t = this, n = this.options.pinchThreshold;
		if (!(this.isDrag && this.getMovement() > n)) {
			var r = new ic(_s(e));
			this.pinchFlag = !0, this._addStore(r), this.emit("pinchStart", hs(hs({
				data: this.data,
				datas: this.data,
				angle: r.getAngle(),
				touches: this.getCurrentStore().getPositions()
			}, r.getPosition()), {
				inputEvent: e,
				isTrusted: this._isTrusted,
				preventDefault: function() {
					e.preventDefault();
				},
				preventDrag: function() {
					t._dragFlag = !1;
				}
			})) === !1 && (this.pinchFlag = !1);
		}
	}, t.prototype.onPinch = function(e, t) {
		if (!(!this.flag || !this.pinchFlag || t.length < 2)) {
			var n = this.getCurrentStore();
			this.isPinch = !0, this.emit("pinch", hs(hs({
				data: this.data,
				datas: this.data,
				movement: this.getMovement(t),
				angle: n.getAngle(t),
				rotation: n.getRotation(t),
				touches: n.getPositions(t),
				scale: n.getScale(t),
				distance: n.getDistance(t)
			}, n.getPosition(t)), {
				inputEvent: e,
				isTrusted: this._isTrusted
			}));
		}
	}, t.prototype.onPinchEnd = function(e) {
		if (this.pinchFlag) {
			var t = this.isPinch;
			this.isPinch = !1, this.pinchFlag = !1;
			var n = this.getCurrentStore();
			this.emit("pinchEnd", hs(hs({
				data: this.data,
				datas: this.data,
				isPinch: t,
				touches: n.getPositions()
			}, n.getPosition()), { inputEvent: e }));
		}
	}, t.prototype.getCurrentStore = function() {
		return this.clientStores[0];
	}, t.prototype.moveClients = function(e, t, n) {
		var r = this._getPosition(e, n), i = this.isDrag;
		(r.deltaX || r.deltaY) && (this.isDrag = !0);
		var a = !1;
		return !i && this.isDrag && (a = !0), hs(hs({
			data: this.data,
			datas: this.data
		}, r), {
			movement: this.getMovement(e),
			isDrag: this.isDrag,
			isPinch: this.isPinch,
			isScroll: !1,
			isMouseEvent: this._isMouseEvent,
			isSecondaryButton: this._isSecondaryButton,
			inputEvent: t,
			isTrusted: this._isTrusted,
			isFirstDrag: a
		});
	}, t.prototype._addStore = function(e) {
		this.clientStores.splice(0, 0, e);
	}, t.prototype._getPosition = function(e, t) {
		var n = this.getCurrentStore().getPosition(e, t), r = this.clientStores.slice(1).reduce(function(e, t) {
			var n = t.getPosition();
			return e.distX += n.distX, e.distY += n.distY, e;
		}, n), i = r.distX, a = r.distY;
		return hs(hs({}, n), {
			distX: i,
			distY: a
		});
	}, t.prototype._attchDragEvent = function() {
		var e = this._window, t = this.options.container, n = { passive: !1 };
		this._isDragAPI && (ri(t, "dragover", this.onDrag, n), ri(e, "dragend", this.onDragEnd)), this._useMouse && (ri(t, "mousemove", this.onDrag), ri(e, "mouseup", this.onDragEnd)), this._useTouch && (ri(t, "touchmove", this.onDrag, n), ri(e, "touchend", this.onDragEnd, n), ri(e, "touchcancel", this.onDragEnd, n));
	}, t.prototype._dettachDragEvent = function() {
		var e = this._window, t = this.options.container;
		this._isDragAPI && (ii(t, "dragover", this.onDrag), ii(e, "dragend", this.onDragEnd)), this._useMouse && (ii(t, "mousemove", this.onDrag), ii(e, "mouseup", this.onDragEnd)), this._useTouch && (ii(t, "touchstart", this.onDragStart), ii(t, "touchmove", this.onDrag), ii(e, "touchend", this.onDragEnd), ii(e, "touchcancel", this.onDragEnd));
	}, t.prototype._allowMouseEvent = function() {
		this._preventMouseEvent = !1, clearTimeout(this._preventMouseEventId);
	}, t;
}(_o), sc = 
// node_modules/css-styled/dist/styled.esm.js
function(e) {
	for (var t = 5381, n = e.length; n;) t = t * 33 ^ e.charCodeAt(--n);
	return t >>> 0;
}, 
// node_modules/react-css-styled/dist/styled.esm.js
cc = function() {
	return (cc = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}).apply(this, arguments);
};
function lc(e, t) {
	var n = function(e) {
		var t = "rCS" + function(e) {
			return sc(e).toString(36);
		}(e);
		return {
			className: t,
			inject: function(n, r) {
				r === void 0 && (r = {});
				var i = function(e) {
					if (e && e.getRootNode) {
						var t = e.getRootNode();
						if (t.nodeType === 11) return t;
					}
				}(n), a = (i || n.ownerDocument || document).querySelector(`style[data-styled-id="${t}"]`);
				if (!a) a = function(e, t, n, r, i) {
					var a = ai(r), o = a.createElement("style");
					return o.setAttribute("type", "text/css"), o.setAttribute("data-styled-id", e), o.setAttribute("data-styled-count", "1"), n.nonce && o.setAttribute("nonce", n.nonce), o.innerHTML = function(e, t, n) {
						return n.original ? t : t.replace(/([^};{\s}][^};{]*|^\s*){/gm, function(t, n) {
							var r = n.trim();
							return (r ? er(r) : [""]).map(function(t) {
								var n = t.trim();
								return n.indexOf("@") === 0 ? n : n.indexOf(":global") > -1 ? n.replace(/\:global/g, "") : n.indexOf(":host") > -1 ? `${n.replace(/\:host/g, `.${e}`)}` : n ? `.${e} ${n}` : `.${e}`;
							}).join(", ") + " {";
						});
					}(e, t, n), (i || a.head || a.body).appendChild(o), o;
				}(t, e, r, n, i);
				else {
					var o = parseFloat(a.getAttribute("data-styled-count")) || 0;
					a.setAttribute("data-styled-count", `${o + 1}`);
				}
				return { destroy: function() {
					var e, t = parseFloat(a.getAttribute("data-styled-count")) || 0;
					t <= 1 ? (a.remove ? a.remove() : (e = a.parentNode) == null || e.removeChild(a), a = null) : a.setAttribute("data-styled-count", `${t - 1}`);
				} };
			}
		};
	}(t), r = n.className;
	return U.forwardRef(function(t, i) {
		var a = t.className, o = a === void 0 ? "" : a;
		t.cspNonce;
		var s = function(e, t) {
			var n = {};
			for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
			if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
			return n;
		}(t, ["className", "cspNonce"]), c = U.useRef();
		return U.useImperativeHandle(i, function() {
			return c.current;
		}, []), U.useEffect(function() {
			var e = n.inject(c.current, { nonce: t.cspNonce });
			return function() {
				e.destroy();
			};
		}, []), U.createElement(e, cc({
			ref: c,
			"data-styled-id": r,
			className: `${o} ${r}`
		}, s));
	});
}
// node_modules/react-moveable/dist/moveable.esm.js
var uc = function(e, t) {
	return uc = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
	}, uc(e, t);
};
function dc(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
	function n() {
		this.constructor = e;
	}
	uc(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var q = function() {
	return (q = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}).apply(this, arguments);
};
function fc(e) {
	var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
	if (n) return n.call(e);
	if (e && typeof e.length == "number") return { next: function() {
		return e && r >= e.length && (e = void 0), {
			value: e && e[r++],
			done: !e
		};
	} };
	throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function J(e, t) {
	var n = typeof Symbol == "function" && e[Symbol.iterator];
	if (!n) return e;
	var r = n.call(e), i, a = [], o;
	try {
		for (; (t === void 0 || t-- > 0) && !(i = r.next()).done;) a.push(i.value);
	} catch (e) {
		o = { error: e };
	} finally {
		try {
			i && !i.done && (n = r.return) && n.call(r);
		} finally {
			if (o) throw o.error;
		}
	}
	return a;
}
function Y(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
function pc(e, t) {
	return q({
		events: [],
		props: [],
		name: e
	}, t);
}
var mc = [
	"n",
	"w",
	"s",
	"e"
], hc = [
	"n",
	"w",
	"s",
	"e",
	"nw",
	"ne",
	"sw",
	"se"
], gc = function(e) {
	return function() {
		if (typeof navigator > "u" || !navigator || !navigator.userAgentData) return !1;
		var e = navigator.userAgentData, t = e.brands || e.uaList;
		return !!(t && t.length);
	}() ? function(e) {
		var t = navigator.userAgentData, n = (t.uaList || t.brands).slice(), r = t.mobile || !1, i = n[0], a = (t.platform || navigator.platform).toLowerCase(), o = {
			name: i.brand,
			version: i.version,
			majorVersion: -1,
			webkit: !1,
			webkitVersion: "-1",
			chromium: !1,
			chromiumVersion: "-1",
			webview: !!nt(st, n).brand || lt(ge())
		}, s = {
			name: "unknown",
			version: "-1",
			majorVersion: -1
		};
		o.webkit = !o.chromium && me(ot, function(e) {
			return rt(n, e);
		});
		var c = nt(at, n);
		if (o.chromium = !!c.brand, o.chromiumVersion = c.version || "-1", !o.chromium) {
			var l = nt(ot, n);
			o.webkit = !!l.brand, o.webkitVersion = l.version || "-1";
		}
		var u = he(ct, function(e) {
			return RegExp("" + e.test, "g").exec(a);
		});
		s.name = u ? u.id : "";
		var d = nt(it, n);
		return o.name = d.brand || o.name, o.version = (d.brand, d.version), o.webkit && (s.name = r ? "ios" : "mac"), s.name === "ios" && o.webview && (o.version = "-1"), s.version = et(s.version), o.version = et(o.version), s.majorVersion = parseInt(s.version, 10), o.majorVersion = parseInt(o.version, 10), {
			browser: o,
			os: s,
			isMobile: r,
			isHints: !0
		};
	}() : function(e) {
		var t = ge(e), n = !!/mobi/g.exec(t), r = {
			name: "unknown",
			version: "-1",
			majorVersion: -1,
			webview: lt(t),
			chromium: !1,
			chromiumVersion: "-1",
			webkit: !1,
			webkitVersion: "-1"
		}, i = {
			name: "unknown",
			version: "-1",
			majorVersion: -1
		}, a = tt(it, t), o = a.preset, s = a.version, c = tt(ct, t), l = c.preset, u = c.version, d = tt(at, t);
		if (r.chromium = !!d.preset, r.chromiumVersion = d.version, !r.chromium) {
			var f = tt(ot, t);
			r.webkit = !!f.preset, r.webkitVersion = f.version;
		}
		return l && (i.name = l.id, i.version = u, i.majorVersion = parseInt(u, 10)), o && (r.name = o.id, r.version = s, r.webview && i.name === "ios" && r.name !== "safari" && (r.webview = !1)), r.majorVersion = parseInt(r.version, 10), {
			browser: r,
			os: i,
			isMobile: n,
			isHints: !1
		};
	}(e);
}(), _c = gc.browser.webkit, el = _c && (function() {
	var e = typeof window > "u" ? { userAgent: "" } : window.navigator, t = /applewebkit\/([^\s]+)/g.exec(e.userAgent.toLowerCase());
	return t ? parseFloat(t[1]) < 605 : !1;
})(), tl = gc.browser.name, nl = parseInt(gc.browser.version, 10), rl = tl === "chrome", il = gc.browser.chromium, al = parseInt(gc.browser.chromiumVersion, 10) || 0, ol = rl && nl >= 109 || il && al >= 109, sl = tl === "firefox", cl = parseInt(gc.browser.webkitVersion, 10) >= 612 || nl >= 15, ll = "moveable-", ul = `
{
position: absolute;
width: 1px;
height: 1px;
left: 0;
top: 0;
z-index: 3000;
--moveable-color: #4af;
--zoom: 1;
--zoompx: 1px;
--moveable-line-padding: 0;
--moveable-control-padding: 0;
will-change: transform;
outline: 1px solid transparent;
}
.control-box {
z-index: 0;
}
.line, .control {
position: absolute;
left: 0;
top: 0;
will-change: transform;
}
.control {
width: 14px;
height: 14px;
border-radius: 50%;
border: 2px solid #fff;
box-sizing: border-box;
background: #4af;
background: var(--moveable-color);
margin-top: -7px;
margin-left: -7px;
border: 2px solid #fff;
z-index: 10;
}
.around-control {
position: absolute;
will-change: transform;
width: calc(var(--moveable-control-padding, 20) * 1px);
height: calc(var(--moveable-control-padding, 20) * 1px);
left: calc(var(--moveable-control-padding, 20) * -0.5px);
top: calc(var(--moveable-control-padding, 20) * -0.5px);
box-sizing: border-box;
background: transparent;
z-index: 8;
cursor: alias;
transform-origin: center center;
}
${hc.map(function(e) {
	var t = "", n = "", r = "center", i = "center", a = "calc(var(--moveable-control-padding, 20) * -1px)";
	return e.indexOf("n") > -1 && (t = `top: ${a};`, i = "bottom"), e.indexOf("s") > -1 && (t = "top: 0px;", i = "top"), e.indexOf("w") > -1 && (n = `left: ${a};`, r = "right"), e.indexOf("e") > -1 && (n = "left: 0px;", r = "left"), `.around-control[data-direction*="${e}"] {
        ${n}${t}
        transform-origin: ${r} ${i};
    }`;
}).join("\n")}
.padding {
position: absolute;
top: 0px;
left: 0px;
width: 100px;
height: 100px;
transform-origin: 0 0;
}
.line {
width: 1px;
height: 1px;
background: #4af;
background: var(--moveable-color);
transform-origin: 0px 50%;
}
.line.edge {
z-index: 1;
background: transparent;
}
.line.dashed {
box-sizing: border-box;
background: transparent;
}
.line.dashed.horizontal {
border-top: 1px dashed #4af;
border-top-color: #4af;
border-top-color: var(--moveable-color);
}
.line.dashed.vertical {
border-left: 1px dashed #4af;
border-left-color: #4af;
border-left-color: var(--moveable-color);
}
.line.vertical {
transform: translateX(-50%);
}
.line.horizontal {
transform: translateY(-50%);
}
.line.vertical.bold {
width: 2px;
}
.line.horizontal.bold {
height: 2px;
}

.control.origin {
border-color: #f55;
background: #fff;
width: 12px;
height: 12px;
margin-top: -6px;
margin-left: -6px;
pointer-events: none;
}
${[
	0,
	15,
	30,
	45,
	60,
	75,
	90,
	105,
	120,
	135,
	150,
	165
].map(function(e) {
	return `
.direction[data-rotation="${e}"], :global .view-control-rotation${e} {
${function(e) {
		var t = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" viewBox="0 0 32 32" ><path d="M 16,5 L 12,10 L 14.5,10 L 14.5,22 L 12,22 L 16,27 L 20,22 L 17.5,22 L 17.5,10 L 20, 10 L 16,5 Z" stroke-linejoin="round" stroke-width="1.2" fill="black" stroke="white" style="transform:rotate(${e}deg);transform-origin: 16px 16px"></path></svg>`, n = Math.round(e / 45) * 45 % 180, r = "ns-resize";
		return n === 135 ? r = "nwse-resize" : n === 45 ? r = "nesw-resize" : n === 90 && (r = "ew-resize"), `cursor:${r};cursor: url('${t}') 16 16, ${r};`;
	}(e)}
}
`;
}).join("\n")}

.line.direction:before {
content: "";
position: absolute;
width: 100%;
height: calc(var(--moveable-line-padding, 0) * 1px);
bottom: 0;
left: 0;
}
.group {
z-index: -1;
}
.area {
position: absolute;
}
.area-pieces {
position: absolute;
top: 0;
left: 0;
display: none;
}
.area.avoid, .area.pass {
pointer-events: none;
}
.area.avoid+.area-pieces {
display: block;
}
.area-piece {
position: absolute;
}

${el ? ":global svg *:before {\ncontent:\"\";\ntransform-origin: inherit;\n}" : ""}
`, dl = [
	[
		0,
		1,
		2
	],
	[
		1,
		0,
		3
	],
	[
		2,
		0,
		3
	],
	[
		3,
		1,
		2
	]
], fl = 1e-4, pl = 1e-7, ml = 1e-9, hl = 10 ** 10, gl = -hl, _l = {
	n: [0, -1],
	e: [1, 0],
	s: [0, 1],
	w: [-1, 0],
	nw: [-1, -1],
	ne: [1, -1],
	sw: [-1, 1],
	se: [1, 1]
}, eu = {
	n: [0, 1],
	e: [1, 3],
	s: [3, 2],
	w: [2, 0],
	nw: [0],
	ne: [1],
	sw: [2],
	se: [3]
}, tu = {
	n: 0,
	s: 180,
	w: 270,
	e: 90,
	nw: 315,
	ne: 45,
	sw: 225,
	se: 135
}, nu = [
	"isMoveableElement",
	"updateRect",
	"updateTarget",
	"destroy",
	"dragStart",
	"isInside",
	"hitTest",
	"setState",
	"getRect",
	"request",
	"isDragging",
	"getManager",
	"forceUpdate",
	"waitToChangeTarget",
	"updateSelectors",
	"getTargets",
	"stopDrag",
	"getControlBoxElement",
	"getMoveables",
	"getDragElement"
];
function ru(e, t, n, r, i, a) {
	a === void 0 && (a = "draggable");
	var o = t.gestos[a]?.move(n, e.inputEvent) ?? {}, s = o.originalDatas || o.datas, c = s[a] || (s[a] = {});
	return q(q({}, i ? t0(t, o) : o), {
		isPinch: !!r,
		parentEvent: !0,
		datas: c,
		originalDatas: e.originalDatas
	});
}
var iu = /*#__PURE__*/ function() {
	function e(e) {
		var t;
		e === void 0 && (e = "draggable"), this.ableName = e, this.prevX = 0, this.prevY = 0, this.startX = 0, this.startY = 0, this.isDrag = !1, this.isFlag = !1, this.datas = { draggable: {} }, this.datas = (t = {}, t[e] = {}, t);
	}
	return e.prototype.dragStart = function(e, t) {
		this.isDrag = !1, this.isFlag = !1;
		var n = t.originalDatas;
		return this.datas = n, n[this.ableName] || (n[this.ableName] = {}), q(q({}, this.move(e, t.inputEvent)), { type: "dragstart" });
	}, e.prototype.drag = function(e, t) {
		return this.move([e[0] - this.prevX, e[1] - this.prevY], t);
	}, e.prototype.move = function(e, t) {
		var n, r, i = !1;
		if (!this.isFlag) this.prevX = e[0], this.prevY = e[1], this.startX = e[0], this.startY = e[1], n = e[0], r = e[1], this.isFlag = !0;
		else {
			var a = this.isDrag;
			n = this.prevX + e[0], r = this.prevY + e[1], (e[0] || e[1]) && (this.isDrag = !0), !a && this.isDrag && (i = !0);
		}
		return this.prevX = n, this.prevY = r, {
			type: "drag",
			clientX: n,
			clientY: r,
			inputEvent: t,
			isFirstDrag: i,
			isDrag: this.isDrag,
			distX: n - this.startX,
			distY: r - this.startY,
			deltaX: e[0],
			deltaY: e[1],
			datas: this.datas[this.ableName],
			originalDatas: this.datas,
			parentEvent: !0,
			parentGesto: this
		};
	}, e;
}();
function au(e, t, n, r) {
	var i = e.length === 16 ? 4 : 3, a = J(a_(e, n, r, i), 4), o = J(a[0], 2), s = o[0], c = o[1], l = J(a[1], 2), u = l[0], d = l[1], f = J(a[2], 2), p = f[0], m = f[1], h = J(a[3], 2), g = h[0], _ = h[1], v = J(i_(e, t, i), 2), y = v[0], b = v[1], x = Math.min(s, u, p, g), S = Math.min(c, d, m, _), C = Math.max(s, u, p, g), w = Math.max(c, d, m, _);
	s = s - x || 0, u = u - x || 0, p = p - x || 0, g = g - x || 0, c = c - S || 0, d = d - S || 0, m = m - S || 0, _ = _ - S || 0, y = y - x || 0, b = b - S || 0;
	var T = g0(e[0] * e[i + 1]);
	return {
		left: x,
		top: S,
		right: C,
		bottom: w,
		origin: [y, b],
		pos1: [s, c],
		pos2: [u, d],
		pos3: [p, m],
		pos4: [g, _],
		direction: T
	};
}
function ou(e, t) {
	var n = t.clientX, r = t.clientY, i = t.datas, a = e.state, o = a.moveableClientRect, s = a.rootMatrix, c = a.is3d, l = a.pos1, u = o.left, d = o.top, f = c ? 4 : 3, p = J(K(e0(s, [n - u, r - d], f), l), 2), m = J(fu({
		datas: i,
		distX: p[0],
		distY: p[1]
	}), 2);
	return [m[0], m[1]];
}
function su(e, t) {
	var n = t.datas, r = e.state, i = r.allMatrix, a = r.beforeMatrix, o = r.is3d, s = r.left, c = r.top, l = r.origin, u = r.offsetMatrix, d = r.targetMatrix, f = r.transformOrigin, p = o ? 4 : 3;
	n.is3d = o, n.matrix = i, n.targetMatrix = d, n.beforeMatrix = a, n.offsetMatrix = u, n.transformOrigin = f, n.inverseMatrix = hi(i, p), n.inverseBeforeMatrix = hi(a, p), n.absoluteOrigin = _i(ra([s, c], l), p), n.startDragBeforeDist = oa(n.inverseBeforeMatrix, n.absoluteOrigin, p), n.startDragDist = oa(n.inverseMatrix, n.absoluteOrigin, p);
}
function cu(e, t, n) {
	var r = t.datas, i = t.originalDatas.beforeRenderable, a = r.transformIndex, o = i.nextTransforms, s = o.length, c = i.nextTransformAppendedIndexes, l = -1;
	a === -1 ? (n === "translate" ? l = 0 : n === "rotate" && (l = ir(o, function(e) {
		return e.match(/scale\(/g);
	})), l === -1 && (l = o.length), r.transformIndex = l) : l = ar(c, function(e) {
		return e.index === a && e.functionName === n;
	}) ? a : a + c.filter(function(e) {
		return e.index < a;
	}).length;
	var u = function(e, t, n) {
		var r = io(e, {
			"x%": function(e) {
				return e / 100 * t.offsetWidth;
			},
			"y%": function(e) {
				return e / 100 * t.offsetHeight;
			}
		}), i = e.slice(0, n < 0 ? void 0 : n), a = e.slice(0, n < 0 ? void 0 : n + 1), o = e[n] || "", s = n < 0 ? [] : e.slice(n), c = n < 0 ? [] : e.slice(n + 1), l = r.slice(0, n < 0 ? void 0 : n), u = r.slice(0, n < 0 ? void 0 : n + 1), d = r[n] ?? io([""])[0], f = n < 0 ? [] : r.slice(n), p = n < 0 ? [] : r.slice(n + 1), m = d ? [d] : [], h = ro(l), g = ro(u), _ = ro(f), v = ro(p), y = na(h, _, 4);
		return {
			transforms: e,
			beforeFunctionMatrix: h,
			beforeFunctionMatrix2: g,
			targetFunctionMatrix: ro(m),
			afterFunctionMatrix: _,
			afterFunctionMatrix2: v,
			allFunctionMatrix: y,
			beforeFunctions: l,
			beforeFunctions2: u,
			targetFunction: m[0],
			afterFunctions: f,
			afterFunctions2: p,
			beforeFunctionTexts: i,
			beforeFunctionTexts2: a,
			targetFunctionText: o,
			afterFunctionTexts: s,
			afterFunctionTexts2: c
		};
	}(o, e.state, l), d = u.targetFunction, f = n === "rotate" ? "rotateZ" : n;
	r.beforeFunctionTexts = u.beforeFunctionTexts, r.afterFunctionTexts = u.afterFunctionTexts, r.beforeTransform = u.beforeFunctionMatrix, r.beforeTransform2 = u.beforeFunctionMatrix2, r.targetTansform = u.targetFunctionMatrix, r.afterTransform = u.afterFunctionMatrix, r.afterTransform2 = u.afterFunctionMatrix2, r.targetAllTransform = u.allFunctionMatrix, d.functionName === f ? (r.afterFunctionTexts.splice(0, 1), r.isAppendTransform = !1) : s > l && (r.isAppendTransform = !0, i.nextTransformAppendedIndexes = Y(Y([], J(c), !1), [{
		functionName: n,
		index: l,
		isAppend: !0
	}], !1));
}
function lu(e, t, n) {
	return `${e.beforeFunctionTexts.join(" ")} ${e.isAppendTransform ? n : t} ${e.afterFunctionTexts.join(" ")}`;
}
function uu(e, t, n) {
	var r = e.beforeTransform, i = e.afterTransform, a = e.beforeTransform2, o = e.afterTransform2, s = e.targetAllTransform, c = n ? na(s, t, 4) : na(t, s, 4);
	return na(na(hi(n ? a : r, 4), c, 4), hi(n ? o : i, 4), 4);
}
function du(e) {
	var t = e.datas, n = e.distX, r = e.distY, i = t.inverseBeforeMatrix, a = t.is3d, o = t.startDragBeforeDist, s = t.absoluteOrigin, c = a ? 4 : 3;
	return K(oa(i, ra(s, [n, r]), c), o);
}
function fu(e, t) {
	var n = e.datas, r = e.distX, i = e.distY, a = n.inverseBeforeMatrix, o = n.inverseMatrix, s = n.is3d, c = n.startDragBeforeDist, l = n.startDragDist, u = n.absoluteOrigin, d = s ? 4 : 3;
	return K(oa(t ? a : o, ra(u, [r, i]), d), t ? c : l);
}
function pu(e) {
	var t = [];
	return e[1] >= 0 && (e[0] >= 0 && t.push(3), e[0] <= 0 && t.push(2)), e[1] <= 0 && (e[0] >= 0 && t.push(1), e[0] <= 0 && t.push(0)), t;
}
function mu(e, t) {
	var n = (t + 1) / 2;
	return [on(e[0][0], e[1][0], n, 1 - n), on(e[0][1], e[1][1], n, 1 - n)];
}
function hu(e, t) {
	return mu([mu([e[0], e[1]], t[0]), mu([e[2], e[3]], t[0])], t[1]);
}
function gu(e, t, n, r) {
	return na(e, dg(t, r, n), r);
}
function _u(e, t) {
	var n = rd(t);
	return {
		setTransform: function(r, i) {
			i === void 0 && (i = -1), n.startTransforms = ln(r) ? r : _n(r), td(e, t, i);
		},
		setTransformIndex: function(n) {
			td(e, t, n);
		}
	};
}
function ed(e, t, n) {
	td(e, t, ir(rd(t).startTransforms, function(e) {
		return e.indexOf(`${n}(`) === 0;
	}));
}
function td(e, t, n) {
	var r = rd(t), i = t.datas;
	if (i.transformIndex = n, n !== -1) {
		var a = r.startTransforms[n];
		if (a) {
			var o = e.state;
			i.startValue = io([a], {
				"x%": function(e) {
					return e / 100 * o.offsetWidth;
				},
				"y%": function(e) {
					return e / 100 * o.offsetHeight;
				}
			})[0].functionValue;
		}
	}
}
function nd(e, t) {
	var n = rd(e);
	n.nextTransforms = _n(t);
}
function rd(e) {
	return e.originalDatas.beforeRenderable;
}
function id(e) {
	return e.originalDatas.beforeRenderable.nextTransforms;
}
function ad(e) {
	return (id(e) || []).join(" ");
}
function od(e) {
	return rd(e).nextStyle;
}
function sd(e, t, n, r, i) {
	nd(i, t);
	var a = mm.drag(e, ru(i, e.state, n, r, !1)), o = a ? a.transform : t;
	return q(q({
		transform: t,
		drag: a
	}, s1({ transform: o }, i)), { afterTransform: o });
}
function cd(e, t, n, r, i, a) {
	return function(e, t, n, r) {
		r === void 0 && (r = e.state.allMatrix);
		var i = e.state, a = i.width, o = i.height, s = i.is3d ? 4 : 3, c = [a / 2 * (1 + t[0]) + n[0], o / 2 * (1 + t[1]) + n[1]];
		return i_(r, c, s);
	}(e, n, r, function(e, t, n, r) {
		var i = e.transformOrigin, a = e.offsetMatrix, o = e.is3d ? 4 : 3, s;
		if (un(n)) {
			var c = t.beforeTransform, l = t.afterTransform;
			s = ea(r ? no(n) : na(na(c, no([n]), 4), l, 4), 4, o);
		} else s = n;
		return gu(a, s, i, o);
	}(e.state, i, t, a));
}
function ld(e, t, n, r, i, a, o) {
	var s = cd(e, t, n, i, a, o), c = e.state, l = c.left, u = c.top, d = e.props.groupable, f = d ? l : 0, p = d ? u : 0;
	return K(K(r, s), [f, p]);
}
function ud(e) {
	if (e && e.getRootNode) {
		var t = e.getRootNode();
		if (t.nodeType === 11) return t;
	}
}
function dd(e) {
	var t = e("scale"), n = e("rotate"), r = e("translate"), i = [];
	return r && r !== "0px" && r !== "none" && i.push(`translate(${r.split(/\s+/).join(",")})`), n && n !== "1" && n !== "none" && i.push(`rotate(${n})`), t && t !== "1" && t !== "none" && i.push(`scale(${t.split(/\s+/).join(",")})`), i;
}
function fd(e, t, n) {
	for (var r = e, i = [], a = oi(e) || si(e), o = !n && e === t || e === a, s = o, c = !1, l = 3, u, d, f, p = !1, m = mg(t, t, !0).offsetParent, h = 1; r && !s;) {
		s = o;
		var g = _d(r), _ = g("position"), v = pg(r), y = _ === "fixed", b = dd(g), x = ia(ug(v)), S = void 0, C = !1, w = !1, T = 0, E = 0, D = 0, O = 0, k = {
			hasTransform: !1,
			fixedContainer: null
		};
		y && (p = !0, k = e_(r), m = k.fixedContainer);
		var A = x.length;
		!c && (A === 16 || b.length) && (c = !0, l = 4, _g(i), f &&= ea(f, 3, 4)), c && A === 9 && (x = ea(x, 3, 4));
		var j = hg(r, e), M = j.tagName, N = j.hasOffset, P = j.isSVG, F = j.origin, I = j.targetOrigin, L = J(j.offset, 2), R = L[0], z = L[1];
		M === "svg" && !r.ownerSVGElement && f && (i.push({
			type: "target",
			target: r,
			matrix: r_(r, l)
		}), i.push({
			type: "offset",
			target: r,
			matrix: ha(l)
		}));
		var ee = parseFloat(g("zoom")) || 1;
		if (y) S = k.fixedContainer, C = !0;
		else {
			var te = mg(r, t, !1, !0, g), B = te.offsetZoom;
			if (S = te.offsetParent, C = te.isEnd, w = te.isStatic, h *= B, (te.isCustomElement || B !== 1) && w) R -= S.offsetLeft, z -= S.offsetTop;
			else if ((sl || ol) && te.parentSlotElement) {
				for (var ne = S, re = 0, ie = 0; ne && ud(ne);) re += ne.offsetLeft, ie += ne.offsetTop, ne = ne.offsetParent;
				R -= re, z -= ie;
			}
		}
		if (_c && !cl && N && !P && w && (_ === "relative" || _ === "static") && (R -= S.offsetLeft, z -= S.offsetTop, o ||= C), y) N && k.hasTransform && (D = S.clientLeft, O = S.clientTop);
		else if (N && m !== S && (T = S.clientLeft, E = S.clientTop), N && S === a) {
			var V = gg(r, !1);
			R += V[0], z += V[1];
		}
		if (i.push({
			type: "target",
			target: r,
			matrix: dg(x, l, F)
		}), b.length && (i.push({
			type: "offset",
			target: r,
			matrix: ha(l)
		}), i.push({
			type: "target",
			target: r,
			matrix: dg(no(b), l, F)
		})), N) {
			var H = r === e, ae = H ? 0 : r.scrollLeft, U = H ? 0 : r.scrollTop;
			i.push({
				type: "offset",
				target: r,
				matrix: _a([R - ae + T - D, z - U + E - O], l)
			});
		} else i.push({
			type: "offset",
			target: r,
			origin: F
		});
		if (ee !== 1 && i.push({
			type: "zoom",
			target: r,
			matrix: dg(ga([ee, ee], l), l, [0, 0])
		}), f ||= x, u ||= F, d ||= I, s || y) break;
		r = S, o = C, n && r !== a || (s = o);
	}
	return f ||= ha(l), u ||= [0, 0], d ||= [0, 0], {
		zoom: h,
		offsetContainer: m,
		matrixes: i,
		targetMatrix: f,
		transformOrigin: u,
		targetOrigin: d,
		is3d: c,
		hasFixed: p
	};
}
var pd = null, md = null, hd = null;
function gd(e) {
	e ? (window.Map && (pd = /* @__PURE__ */ new Map(), md = /* @__PURE__ */ new Map()), hd = []) : md = hd = pd = null;
}
function _d(e) {
	var t = pd?.get(e);
	if (!t) {
		var n = ci(e).getComputedStyle(e);
		if (!pd) return function(e) {
			return n[e];
		};
		t = {
			style: n,
			cached: {}
		}, pd.set(e, t);
	}
	var r = t.cached, i = t.style;
	return function(e) {
		return e in r || (r[e] = i[e]), r[e];
	};
}
function ef(e, t, n) {
	var r = n.originalDatas;
	r.groupable = r.groupable || {};
	var i = r.groupable;
	i.childDatas = i.childDatas || [];
	var a = i.childDatas;
	return e.moveables.map(function(e, r) {
		return a[r] = a[r] || {}, a[r][t] = a[r][t] || {}, q(q({}, n), {
			isRequestChild: !0,
			datas: a[r][t],
			originalDatas: a[r]
		});
	});
}
function tf(e, t, n, r, i, a, o) {
	var s = !!n.match(/Start$/g), c = !!n.match(/End$/g), l = i.isPinch, u = i.datas, d = ef(e, t.name, i), f = e.moveables, p = [], m = d.map(function(e, i) {
		var d = f[i], m = d.state, h = m.gestos, g = e;
		if (s) g = new iu(o).dragStart(r, e), p.push(g);
		else {
			if (h[o] || (h[o] = u.childGestos[i]), !h[o]) return;
			g = ru(e, m, r, l, a, o), p.push(g);
		}
		var _ = t[n](d, q(q({}, g), { parentFlag: !0 }));
		return c && (h[o] = null), _;
	});
	return s && (u.childGestos = f.map(function(e) {
		return e.state.gestos[o];
	})), {
		eventParams: m,
		childEvents: p
	};
}
function nf(e, t, n, r, i, a) {
	i === void 0 && (i = function(e, t) {
		return t;
	});
	var o = !!n.match(/End$/g), s = ef(e, t.name, r), c = e.moveables;
	return s.map(function(e, r) {
		var s = c[r], l = e;
		l = i(s, e);
		var u = t[n](s, q(q({}, l), { parentFlag: !0 }));
		return u && a && a(s, e, u, r), o && (s.state.gestos = {}), u;
	});
}
function rf(e, t, n, r) {
	var i = n.fixedDirection, a = n.fixedPosition, o = hu(r.datas.startPositions || i1(t.state), i), s = J(oa(ma(-e.rotation / 180 * Math.PI, 3), [
		o[0] - a[0],
		o[1] - a[1],
		1
	], 3), 2), c = s[0], l = s[1];
	return r.datas.originalX = c, r.datas.originalY = l, r;
}
function af(e, t, n, r) {
	var i = e.getState(), a = i.renderPoses, o = i.rotation, s = i.direction, c = f_(e.props, t).zoom, l = rg(o / Math.PI * 180), u = {}, d = e.renderState;
	d.renderDirectionMap ||= {};
	var f = d.renderDirectionMap;
	n.forEach(function(e) {
		var t = e.dir;
		u[t] = !0;
	});
	var p = g0(s);
	return n.map(function(e) {
		var n = e.data, i = e.classNames, s = e.dir, d = eu[s];
		if (!d || !u[s]) return null;
		f[s] = !0;
		var m = (G(l, 15) + p * tu[s] + 720) % 180, h = {};
		return cr(n).forEach(function(e) {
			h[`data-${e}`] = n[e];
		}), r.createElement("div", q({
			className: X.apply(void 0, Y([
				"control",
				"direction",
				s,
				t
			], J(i), !1)),
			"data-rotation": m,
			"data-direction": s
		}, h, {
			key: `direction-${s}`,
			style: d_.apply(void 0, Y([o, c], J(d.map(function(e) {
				return a[e];
			})), !1))
		}));
	});
}
function of(e, t, n, r) {
	var i = f_(e.props, n), a = i.renderDirections, o = a === void 0 ? t : a, s = i.displayAroundControls;
	if (!o) return [];
	var c = o === !0 ? hc : o;
	return Y(Y([], J(s ? df(e, r, n, c) : []), !1), J(af(e, n, c.map(function(e) {
		return {
			data: {},
			classNames: [],
			dir: e
		};
	}), r)), !1);
}
function sf(e, t, n, r, i, a) {
	var o = [...arguments].slice(6), s = mr(n, r), c = t ? G(s / Math.PI * 180, 15) % 180 : -1;
	return e.createElement("div", {
		key: `line-${a}`,
		className: X.apply(void 0, Y([
			"line",
			"direction",
			t ? "edge" : "",
			t
		], J(o), !1)),
		"data-rotation": c,
		"data-line-key": a,
		"data-direction": t,
		style: u_(n, r, i, s)
	});
}
function cf(e, t, n, r, i) {
	return (n === !0 ? mc : n).map(function(n, a) {
		var o = J(eu[n], 2), s = o[0], c = o[1];
		if (c != null) return sf(e, n, r[s], r[c], i, `${t}Edge${a}`, t);
	}).filter(Boolean);
}
function lf(e) {
	return function(t, n) {
		var r = f_(t.props, e).edge;
		return r && (r === !0 || r.length) ? Y(Y([], J(cf(n, e, r, t.getState().renderPoses, t.props.zoom)), !1), J(function(e, t, n) {
			return of(e, [
				"nw",
				"ne",
				"sw",
				"se"
			], t, n);
		}(t, e, n)), !1) : uf(t, e, n);
	};
}
function uf(e, t, n) {
	return of(e, hc, t, n);
}
function df(e, t, n, r) {
	var i = e.renderState;
	i.renderDirectionMap ||= {};
	var a = e.getState(), o = a.renderPoses, s = a.rotation, c = a.direction, l = i.renderDirectionMap, u = e.props.zoom, d = g0(c), f = s / Math.PI * 180;
	return (r || cr(l)).map(function(e) {
		var r = eu[e];
		if (!r) return null;
		var i = (G(f, 15) + d * tu[e] + 720) % 180, a = ["around-control"];
		return n && a.push("direction", n), t.createElement("div", {
			className: X.apply(void 0, Y([], J(a), !1)),
			"data-rotation": i,
			"data-direction": e,
			key: `direction-around-${e}`,
			style: d_.apply(void 0, Y([s, u], J(r.map(function(e) {
				return o[e];
			})), !1))
		});
	});
}
function ff(e, t, n) {
	var r = e || {}, i = r.position, a = i === void 0 ? "client" : i, o = r.left, s = o === void 0 ? -1e400 : o, c = r.top, l = c === void 0 ? -1e400 : c, u = r.right, d = u === void 0 ? 1e400 : u, f = r.bottom, p = {
		position: a,
		left: s,
		top: l,
		right: d,
		bottom: f === void 0 ? 1e400 : f
	};
	return {
		vertical: mf(p, t, !0),
		horizontal: mf(p, n, !1)
	};
}
function pf(e, t) {
	var n = e.state, r = n.containerClientRect, i = r.clientHeight, a = r.clientWidth, o = r.clientLeft, s = r.clientTop, c = n.snapOffset, l = c.left, u = c.top, d = c.right, f = c.bottom, p = t || e.props.bounds || {}, m = (p.position || "client") === "css", h = p.left, g = h === void 0 ? -1e400 : h, _ = p.top, v = _ === void 0 ? -1e400 : _, y = p.right, b = y === void 0 ? m ? -1e400 : 1e400 : y, x = p.bottom, S = x === void 0 ? m ? -1e400 : 1e400 : x;
	return m && (b = a + d - l - b, S = i + f - u - S), {
		left: g + l - o,
		right: b + l - o,
		top: v + u - s,
		bottom: S + u - s
	};
}
function mf(e, t, n) {
	var r = e[n ? "left" : "top"], i = e[n ? "right" : "bottom"], a = Math.min.apply(Math, Y([], J(t), !1)), o = Math.max.apply(Math, Y([], J(t), !1)), s = [];
	return r + 1 > a && s.push({
		direction: "start",
		isBound: !0,
		offset: a - r,
		pos: r
	}), i - 1 < o && s.push({
		direction: "end",
		isBound: !0,
		offset: o - i,
		pos: i
	}), s.length || s.push({
		isBound: !1,
		offset: 0,
		pos: 0
	}), s.sort(function(e, t) {
		return $(t.offset) - $(e.offset);
	});
}
function hf(e, t, n) {
	return (n ? e.map(function(e) {
		return da(e, n);
	}) : e).some(function(e) {
		return e[0] < t.left && $(e[0] - t.left) > .1 || e[0] > t.right && $(e[0] - t.right) > .1 || e[1] < t.top && $(e[1] - t.top) > .1 || e[1] > t.bottom && $(e[1] - t.bottom) > .1;
	});
}
var gf = [
	"left",
	"right",
	"center"
], _f = [
	"top",
	"bottom",
	"middle"
], ep = {
	left: "start",
	right: "end",
	center: "center",
	top: "start",
	bottom: "end",
	middle: "center"
}, tp = {
	start: "left",
	end: "right",
	center: "center"
}, np = {
	start: "top",
	end: "bottom",
	center: "middle"
};
function rp() {
	return {
		left: !1,
		top: !1,
		right: !1,
		bottom: !1
	};
}
function ip(e, t) {
	var n = e.props, r = n.snappable, i = n.bounds, a = n.innerBounds, o = n.verticalGuidelines, s = n.horizontalGuidelines, c = n.snapGridWidth, l = n.snapGridHeight, u = e.state, d = u.guidelines, f = u.enableSnap;
	return !r || !f || t && r !== !0 && r.indexOf(t) < 0 ? !1 : !!(c || l || i || a || d && d.length || o && o.length || s && s.length);
}
function ap(e) {
	return e === !1 ? {} : e === !0 || !e ? {
		left: !0,
		right: !0,
		top: !0,
		bottom: !0
	} : e;
}
function op(e, t) {
	var n = function(e, t) {
		var n = ap(e), r = {};
		for (var i in n) i in t && n[i] && (r[i] = t[i]);
		return r;
	}(e, t), r = _f.filter(function(e) {
		return e in n;
	}), i = gf.filter(function(e) {
		return e in n;
	});
	return {
		horizontalNames: r,
		verticalNames: i,
		horizontal: r.map(function(e) {
			return n[e];
		}),
		vertical: i.map(function(e) {
			return n[e];
		})
	};
}
var sp = "snapRotationThreshold", cp = "snapRotationDegrees", lp = "snapHorizontalThreshold", up = "snapVerticalThreshold";
function dp(e, t, n, r, i, a, o) {
	r === void 0 && (r = []), i === void 0 && (i = []);
	var s = e.props, c = e.state.snapThresholdInfo?.multiples || [1, 1], l = m1(o, s[lp], 5), u = m1(a, s[up], 5);
	return fp(e.state.guidelines, t, n, r, i, l, u, c);
}
function fp(e, t, n, r, i, a, o, s) {
	return {
		vertical: gp(e, "vertical", t, o * s[0], r),
		horizontal: gp(e, "horizontal", n, a * s[1], i)
	};
}
function pp(e) {
	var t = "";
	return e === -1 || e === "top" || e === "left" ? t = "start" : e === 0 || e === "center" || e === "middle" ? t = "center" : (e === 1 || e === "right" || e === "bottom") && (t = "end"), t;
}
function mp(e, t, n, r) {
	var i = op(e.props.snapDirections, t), a = dp(e, i.vertical, i.horizontal, i.verticalNames.map(function(e) {
		return pp(e);
	}), i.horizontalNames.map(function(e) {
		return pp(e);
	}), n, r), o = pp(i.horizontalNames[a.horizontal.index]), s = pp(i.verticalNames[a.vertical.index]);
	return {
		vertical: q(q({}, a.vertical), { direction: s }),
		horizontal: q(q({}, a.horizontal), { direction: o })
	};
}
function hp(e) {
	var t = e.isSnap;
	if (!t) return {
		isSnap: !1,
		offset: 0,
		dist: -1,
		pos: 0,
		guideline: null
	};
	var n = e.posInfos[0], r = n.guidelineInfos[0], i = r.offset, a = r.dist, o = r.guideline;
	return {
		isSnap: t,
		offset: i,
		dist: a,
		pos: n.pos,
		guideline: o
	};
}
function gp(e, t, n, r, i) {
	if (i === void 0 && (i = []), !e || !e.length) return {
		isSnap: !1,
		index: -1,
		direction: "",
		posInfos: []
	};
	var a = t === "vertical" ? 0 : 1, o = n.map(function(n, o) {
		var s = i[o] || "";
		return {
			pos: n,
			index: o,
			guidelineInfos: e.map(function(e) {
				var t = n - e.pos[a];
				return {
					offset: t,
					dist: $(t),
					guideline: e,
					direction: s
				};
			}).filter(function(e) {
				var n = e.guideline, i = e.dist;
				return !(n.type !== t || i > r);
			}).sort(function(e, t) {
				return e.dist - t.dist;
			}),
			direction: s
		};
	}).filter(function(e) {
		return e.guidelineInfos.length > 0;
	}).sort(function(e, t) {
		return e.guidelineInfos[0].dist - t.guidelineInfos[0].dist;
	}), s = o.length > 0;
	return {
		isSnap: s,
		index: s ? o[0].index : -1,
		direction: o[0]?.direction ?? "",
		posInfos: o
	};
}
function _p(e, t) {
	var n = $(e.offset), r = $(t.offset);
	return e.isBound && t.isBound ? r - n : e.isBound ? -1 : t.isBound ? 1 : e.isSnap && t.isSnap ? r - n : e.isSnap ? -1 : t.isSnap || n < pl ? 1 : r < pl ? -1 : n - r;
}
function em(e, t) {
	return e.slice().sort(function(e, n) {
		var r = e.sign[t], i = n.sign[t], a = e.offset[t], o = n.offset[t];
		return r ? i ? _p({
			isBound: e.isBound,
			isSnap: e.isSnap,
			offset: a
		}, {
			isBound: n.isBound,
			isSnap: n.isSnap,
			offset: o
		}) : -1 : 1;
	})[0];
}
function tm(e, t) {
	var n = pr([t[0][0], t[1][0]]), r = pr([t[0][1], t[1][1]]);
	return {
		vertical: n <= e[0],
		horizontal: r <= e[1]
	};
}
function nm(e, t) {
	var n = J(t, 2), r = n[0], i = n[1], a = i[0] - r[0], o = i[1] - r[1];
	$(a) < pl && (a = 0), $(o) < pl && (o = 0);
	var s, c;
	return a ? (s = o ? o / a * (e[0] - r[0]) + r[1] : r[1], c = e[1]) : (s = r[0], c = e[0]), s - c;
}
function rm(e, t, n, r) {
	return r === void 0 && (r = pl), e.every(function(e) {
		var i = nm(e, t);
		return i <= 0 === n || $(i) <= r;
	});
}
function im(e, t, n, r, i) {
	return i === void 0 && (i = 0), r && t - i <= e || !r && e <= n + i ? {
		isBound: !0,
		offset: r ? t - e : n - e
	} : {
		isBound: !1,
		offset: 0
	};
}
function am(e, t, n, r, i, a) {
	var o = J(t, 2), s = o[0], c = o[1], l = e[0], u = n[0], d = n[1], f = i0(d[1] - u[1]), p = i0(d[0] - u[0]), m = -s / c;
	if (!p) {
		if (a && !s) return {
			isBound: !1,
			offset: 0
		};
		if (c) return im(m * (u[0] - l[0]) + l[1], u[1], d[1], r, i);
		var h = u[0] - l[0], g = $(h) <= (i || 0);
		return {
			isBound: g,
			offset: g ? h : 0
		};
	}
	if (!f) {
		if (a && !c) return {
			isBound: !1,
			offset: 0
		};
		if (s) return im((u[1] - l[1]) / m + l[0], u[0], d[0], r, i);
		var h = u[1] - l[1], g = $(h) <= (i || 0);
		return {
			isBound: g,
			offset: g ? h : 0
		};
	}
	return {
		isBound: !1,
		offset: 0
	};
}
function om(e, t, n) {
	return t.map(function(t) {
		var r = function(e, t) {
			var n = t.line, r = t.centerSign, i = t.verticalSign, a = t.horizontalSign, o = t.lineConstants, s = e.props.innerBounds;
			if (!s) return {
				isAllBound: !1,
				isBound: !1,
				isVerticalBound: !1,
				isHorizontalBound: !1,
				offset: [0, 0]
			};
			var c = s.left, l = s.top, u = s.width, d = s.height, f = [[c, l], [c, l + d]], p = [[c, l], [c + u, l]], m = [[c + u, l], [c + u, l + d]], h = [[c, l + d], [c + u, l + d]];
			if (rm([
				[c, l],
				[c + u, l],
				[c, l + d],
				[c + u, l + d]
			], n, r)) return {
				isAllBound: !1,
				isBound: !1,
				isVerticalBound: !1,
				isHorizontalBound: !1,
				offset: [0, 0]
			};
			var g = am(n, o, p, i), _ = am(n, o, h, i), v = am(n, o, f, a), y = am(n, o, m, a), b = g.isBound && _.isBound, x = g.isBound || _.isBound, S = v.isBound && y.isBound, C = v.isBound || y.isBound, w = _1(g.offset, _.offset), T = _1(v.offset, y.offset), E = [0, 0], D = !1, O = !1;
			return $(T) < $(w) ? (E = [w, 0], D = x, O = b) : (E = [0, T], D = C, O = S), {
				isAllBound: O,
				isVerticalBound: x,
				isHorizontalBound: C,
				isBound: D,
				offset: E
			};
		}(e, t), i = r.isBound, a = r.offset, o = r.isVerticalBound, s = r.isHorizontalBound, c = t.multiple;
		return {
			sign: c,
			isBound: i,
			isVerticalBound: o,
			isHorizontalBound: s,
			isSnap: !1,
			offset: fu({
				datas: n,
				distX: a[0],
				distY: a[1]
			}).map(function(e, t) {
				return e * (c[t] ? 2 / c[t] : 0);
			})
		};
	});
}
function sm(e, t, n, r) {
	var i = e.state, a = a_(i.allMatrix, 100, 100, i.is3d ? 4 : 3), o = hu(a, [0, 0]);
	return function(e, t) {
		var n = [], r = e[0], i = e[1];
		return r && i ? n.push([
			[0, i * 2],
			e,
			[-r, i]
		], [
			[r * 2, 0],
			e,
			[r, -i]
		]) : r ? (n.push([
			[r * 2, 0],
			[r, 1],
			[r, -1]
		]), t && n.push([
			[0, -1],
			[r, -1],
			[-r, -1]
		], [
			[0, 1],
			[r, 1],
			[-r, 1]
		])) : i ? (n.push([
			[0, i * 2],
			[1, i],
			[-1, i]
		]), t && n.push([
			[-1, 0],
			[-1, i],
			[-1, -i]
		], [
			[1, 0],
			[1, i],
			[1, -i]
		])) : n.push([
			[-1, 0],
			[-1, -1],
			[-1, 1]
		], [
			[1, 0],
			[1, -1],
			[1, 1]
		], [
			[0, -1],
			[-1, -1],
			[1, -1]
		], [
			[0, 1],
			[-1, 1],
			[1, 1]
		]), n;
	}(n, r).map(function(e) {
		var n = J(e, 3), r = n[0], i = n[1], s = n[2], c = [hu(a, i), hu(a, s)], l = function(e) {
			var t = J(e, 2), n = t[0], r = t[1], i = r[0] - n[0], a = r[1] - n[1];
			Math.abs(i) < 1e-7 && (i = 0), Math.abs(a) < 1e-7 && (a = 0);
			var o = 0, s = 0, c = 0;
			return i ? a ? (o = -a / i, s = 1, c = o * n[0] - n[1]) : (s = 1, c = -n[1]) : (o = -1, c = n[0]), [
				o,
				s,
				c
			].map(function(e) {
				return G(e, nn);
			});
		}(c), u = tm(o, c), d = u.vertical, f = u.horizontal;
		return {
			multiple: r,
			centerSign: nm(o, c) <= 0,
			verticalSign: d,
			horizontalSign: f,
			lineConstants: l,
			line: [hu(t, i), hu(t, s)]
		};
	});
}
function cm(e, t, n, r) {
	var i = r ? e.map(function(e) {
		return da(e, r);
	}) : e;
	return [
		[i[0], i[1]],
		[i[1], i[3]],
		[i[3], i[2]],
		[i[2], i[0]]
	].some(function(e) {
		return !rm(t, e, nm(n, e) <= 0);
	});
}
function lm(e, t, n, r, i) {
	var a = function(e, t, n, r) {
		var i = t[0] - e[0], a = t[1] - e[1];
		if ($(i) < 1e-7 && (i = 0), $(a) < 1e-7 && (a = 0), !i) return r ? [0, 0] : [0, n];
		if (!a) return r ? [n, 0] : [0, 0];
		var o = a / i, s = e[1] - o * e[0];
		return r ? [n, o * (t[0] + n) + s - t[1]] : [(t[1] + n - s) / o - t[0], n];
	}(e, t, n, r);
	if (!a) return {
		isOutside: !1,
		offset: [0, 0]
	};
	var o = gr(e, t), s = gr(a, e), c = gr(a, t), l = s > o || c > o, u = J(fu({
		datas: i,
		distX: a[0],
		distY: a[1]
	}), 2);
	return {
		offset: [u[0], u[1]],
		isOutside: l
	};
}
function um(e, t) {
	return e.isBound ? e.offset : t.isSnap ? hp(t).offset : 0;
}
function dm(e, t, n, r) {
	r === void 0 && (r = n);
	var i = ff(pf(e), r.vertical, r.horizontal), a = i.horizontal, o = i.vertical, s = t ? {
		horizontal: {
			isSnap: !1,
			index: -1
		},
		vertical: {
			isSnap: !1,
			index: -1
		}
	} : dp(e, n.vertical, n.horizontal, void 0, void 0, void 0, void 0), c = s.horizontal, l = s.vertical, u = um(a[0], c), d = um(o[0], l), f = $(u), p = $(d);
	return {
		horizontal: {
			isBound: a[0].isBound,
			isSnap: c.isSnap,
			snapIndex: c.index,
			offset: u,
			dist: f,
			bounds: a,
			snap: c
		},
		vertical: {
			isBound: o[0].isBound,
			isSnap: l.isSnap,
			snapIndex: l.index,
			offset: d,
			dist: p,
			bounds: o,
			snap: l
		}
	};
}
function fm(e, t, n, r, i, a, o) {
	o === void 0 && (o = [1, 1]);
	var s = ff(t, n, r), c = s.horizontal, l = s.vertical, u = fp(e, n, r, [], [], i, a, o), d = u.horizontal, f = u.vertical, p = um(c[0], d), m = um(l[0], f), h = $(p), g = $(m);
	return {
		horizontal: {
			isBound: c[0].isBound,
			isSnap: d.isSnap,
			snapIndex: d.index,
			offset: p,
			dist: h,
			bounds: c,
			snap: d
		},
		vertical: {
			isBound: l[0].isBound,
			isSnap: f.isSnap,
			snapIndex: f.index,
			offset: m,
			dist: g,
			bounds: l,
			snap: f
		}
	};
}
function pm(e, t) {
	return e.isBound ? e.offset : t.isSnap ? t.offset : 0;
}
var mm = {
	name: "draggable",
	props: [
		"draggable",
		"throttleDrag",
		"throttleDragRotate",
		"hideThrottleDragRotateLine",
		"startDragRotate",
		"edgeDraggable"
	],
	events: [
		"dragStart",
		"drag",
		"dragEnd",
		"dragGroupStart",
		"dragGroup",
		"dragGroupEnd"
	],
	requestStyle: function() {
		return [
			"left",
			"top",
			"right",
			"bottom"
		];
	},
	requestChildStyle: function() {
		return [
			"left",
			"top",
			"right",
			"bottom"
		];
	},
	render: function(e, t) {
		var n = e.props, r = n.hideThrottleDragRotateLine, i = n.throttleDragRotate, a = n.zoom, o = e.getState(), s = o.dragInfo, c = o.beforeOrigin;
		if (r || !i || !s) return [];
		var l = s.dist;
		if (!l[0] && !l[1]) return [];
		var u = c_(l), d = mr(l, [0, 0]);
		return [t.createElement("div", {
			className: X("line", "horizontal", "dragline", "dashed"),
			key: "dragRotateGuideline",
			style: {
				width: `${u}px`,
				transform: `translate(${c[0]}px, ${c[1]}px) rotate(${d}rad) scaleY(${a})`
			}
		})];
	},
	dragStart: function(e, t) {
		var n = t.datas, r = t.parentEvent, i = t.parentGesto, a = e.state, o = a.gestos, s = a.style;
		if (o.draggable) return !1;
		o.draggable = i || e.targetGesto, n.datas = {}, n.left = parseFloat(s.left || "") || 0, n.top = parseFloat(s.top || "") || 0, n.bottom = parseFloat(s.bottom || "") || 0, n.right = parseFloat(s.right || "") || 0, n.startValue = [0, 0], su(e, t), ed(e, t, "translate"), function(e, t) {
			t.absolutePoses = i1(e.state);
		}(e, n), n.prevDist = [0, 0], n.prevBeforeDist = [0, 0], n.isDrag = !1, n.deltaOffset = [0, 0];
		var c = Z(e, t, q({ set: function(e) {
			n.startValue = e;
		} }, _u(e, t)));
		return (r || Q(e, "onDragStart", c)) === !1 ? (o.draggable = null, n.isPinch = !1) : (n.isDrag = !0, e.state.dragInfo = {
			startRect: e.getRect(),
			dist: [0, 0]
		}), n.isDrag ? c : !1;
	},
	drag: function(e, t) {
		if (t) {
			cu(e, t, "translate");
			var n = t.datas, r = t.parentEvent, i = t.parentFlag, a = t.isPinch, o = t.deltaOffset, s = t.useSnap, c = t.isRequest, l = t.isGroup, u = t.parentThrottleDrag, d = t.distX, f = t.distY, p = n.isDrag, m = n.prevDist, h = n.prevBeforeDist, g = n.startValue;
			if (p) {
				o && (d += o[0], f += o[1]);
				var _ = e.props, v = _.parentMoveable, y = l ? 0 : _.throttleDrag || u || 0, b = r ? 0 : _.throttleDragRotate || 0, x = 0, S = !1, C = !1, w = !1, T = !1;
				if (!r && b > 0 && (d || f)) {
					var E = _.startDragRotate || 0, D = G(E + mr([0, 0], [d, f]) * 180 / Math.PI, b) - E, O = f * Math.abs(Math.cos((D - 90) / 180 * Math.PI)), k = c_([d * Math.abs(Math.cos(D / 180 * Math.PI)), O]);
					x = D * Math.PI / 180, d = k * Math.cos(x), f = k * Math.sin(x);
				}
				if (!a && !r && !i) {
					var A = J(function(e, t, n, r, i, a) {
						if (!ip(e, "draggable")) return [{
							isSnap: !1,
							isBound: !1,
							offset: 0
						}, {
							isSnap: !1,
							isBound: !1,
							offset: 0
						}];
						var o = r1(a.absolutePoses, [t, n]), s = o_(o), c = s.left, l = s.right, u = s.top, d = s.bottom, f = {
							horizontal: o.map(function(e) {
								return e[1];
							}),
							vertical: o.map(function(e) {
								return e[0];
							})
						}, p = dm(e, i, op(ap(e.props.snapDirections), {
							left: c,
							right: l,
							top: u,
							bottom: d,
							center: (c + l) / 2,
							middle: (u + d) / 2
						}), f), m = p.vertical, h = p.horizontal, g = function(e, t, n) {
							var r, i = om(e, sm(e, t, [0, 0], !1).map(function(e) {
								return q(q({}, e), { multiple: e.multiple.map(function(e) {
									return $(e) * 2;
								}) });
							}), n), a = em(i, 0), o = em(i, 1), s = 0, c = 0, l = a.isVerticalBound || o.isVerticalBound, u = a.isHorizontalBound || o.isHorizontalBound;
							return (l || u) && (r = J(function(e, t) {
								var n = e.datas, r = e.distX, i = e.distY;
								n.beforeMatrix;
								var a = n.matrix, o = n.is3d;
								n.startDragBeforeDist;
								var s = n.startDragDist, c = n.absoluteOrigin, l = o ? 4 : 3;
								return K(oa(a, ra(s, [r, i]), l), c);
							}({
								datas: n,
								distX: -a.offset[0],
								distY: -o.offset[1]
							}), 2), s = r[0], c = r[1]), {
								vertical: {
									isBound: l,
									offset: s
								},
								horizontal: {
									isBound: u,
									offset: c
								}
							};
						}(e, o, a), _ = g.vertical, v = g.horizontal, y = m.isSnap, b = h.isSnap, x = m.isBound || _.isBound, S = h.isBound || v.isBound, C = _1(m.offset, _.offset), w = _1(h.offset, v.offset), T = J(function(e, t, n, r, i) {
							var a = J(t, 2), o = a[0], s = a[1], c = J(n, 2), l = c[0], u = c[1], d = J(r, 2), f = d[0], p = d[1], m = J(i, 2), h = m[0], g = m[1], _ = -h, v = -g;
							if (e && o && s) {
								v = _ = 0;
								var y = [];
								if (l && u ? y.push([0, g], [h, 0]) : l ? y.push([h, 0]) : u ? y.push([0, g]) : f && p ? y.push([0, g], [h, 0]) : f ? y.push([h, 0]) : p && y.push([0, g]), y.length) {
									y.sort(function(e, t) {
										return c_(K([o, s], e)) - c_(K([o, s], t));
									});
									var b = y[0];
									if (b[0] && $(o) > 1e-7) _ = -b[0], v = s * $(o + _) / $(o) - s;
									else if (b[1] && $(s) > 1e-7) {
										var x = s;
										v = -b[1], _ = o * $(s + v) / $(x) - o;
									}
									if (e && u && l) {
										if ($(_) > 1e-7 && $(_) < $(h)) {
											var S = $(h) / $(_);
											_ *= S, v *= S;
										} else if ($(v) > 1e-7 && $(v) < $(g)) {
											var S = $(g) / $(v);
											_ *= S, v *= S;
										} else _ = _1(-h, _), v = _1(-g, v);
									}
								}
							} else _ = o || l ? -h : 0, v = s || u ? -g : 0;
							return [_, v];
						}(r, [t, n], [x, S], [y, b], [C, w]), 2), E = T[0], D = T[1];
						return [{
							isBound: x,
							isSnap: y,
							offset: E
						}, {
							isBound: S,
							isSnap: b,
							offset: D
						}];
					}(e, d, f, b, !s && c || o, n), 2), j = A[0], M = A[1];
					S = j.isSnap, C = j.isBound, w = M.isSnap, T = M.isBound;
					var N = j.offset, P = M.offset;
					d += N, f += P;
				}
				var F = ra(du({
					datas: n,
					distX: d,
					distY: f
				}), g), I = ra(function(e) {
					var t = e.datas, n = J(du({
						datas: t,
						distX: e.distX,
						distY: e.distY
					}), 2);
					return oa(uu(t, function(e, t) {
						for (var n = ha(t), r = 0; r < 3; ++r) n[12 + r] = e[r] || 0;
						return n;
					}([n[0], n[1]], 4)), _i([
						0,
						0,
						0
					], 4), 4);
				}({
					datas: n,
					distX: d,
					distY: f
				}), g);
				_r(I, pl), _r(F, pl), b || (!S && !C && (I[0] = G(I[0], y), F[0] = G(F[0], y)), !w && !T && (I[1] = G(I[1], y), F[1] = G(F[1], y)));
				var L = K(F, g), R = K(I, g), z = K(R, m), ee = K(L, h);
				n.prevDist = R, n.prevBeforeDist = L, n.passDelta = z, n.passDist = R;
				var te = n.left + L[0], B = n.top + L[1], ne = n.right - L[0], re = n.bottom - L[1], ie = lu(n, `translate(${I[0]}px, ${I[1]}px)`, `translate(${R[0]}px, ${R[1]}px)`);
				if (nd(t, ie), e.state.dragInfo.dist = r ? [0, 0] : R, r || v || !z.every(function(e) {
					return !e;
				}) || !ee.some(function(e) {
					return !e;
				})) {
					var V = e.state, H = V.width, ae = V.height, U = Z(e, t, q({
						transform: ie,
						dist: R,
						delta: z,
						translate: I,
						beforeDist: L,
						beforeDelta: ee,
						beforeTranslate: F,
						left: te,
						top: B,
						right: ne,
						bottom: re,
						width: H,
						height: ae,
						isPinch: a
					}, s1({ transform: ie }, t)));
					return !r && Q(e, "onDrag", U), U;
				}
			}
		}
	},
	dragAfter: function(e, t) {
		var n = t.datas, r = n.deltaOffset;
		return r[0] || r[1] ? (n.deltaOffset = [0, 0], this.drag(e, q(q({}, t), { deltaOffset: r }))) : !1;
	},
	dragEnd: function(e, t) {
		var n = t.parentEvent, r = t.datas;
		if (e.state.dragInfo = null, r.isDrag) {
			r.isDrag = !1;
			var i = l1(e, t, {});
			return !n && Q(e, "onDragEnd", i), i;
		}
	},
	dragGroupStart: function(e, t) {
		var n = t.datas, r = t.clientX, i = t.clientY, a = this.dragStart(e, t);
		if (!a) return !1;
		var o = tf(e, this, "dragStart", [r || 0, i || 0], t, !1, "draggable"), s = o.childEvents, c = o.eventParams;
		n.isDrag = Q(e, "onDragGroupStart", q(q({}, a), {
			targets: e.props.targets,
			events: c
		})) !== !1;
		var l = s[0]?.datas.startValue ?? [0, 0];
		return n.throttleOffset = [l[0] % 1, l[1] % 1], n.isDrag ? a : !1;
	},
	dragGroup: function(e, t) {
		if (t.datas.isDrag) {
			var n = this.drag(e, q(q({}, t), { parentThrottleDrag: e.props.throttleDrag })), r = t.datas.passDelta, i = tf(e, this, "drag", r, t, !1, "draggable").eventParams;
			if (n) {
				var a = q({
					targets: e.props.targets,
					events: i
				}, n);
				return Q(e, "onDragGroup", a), a;
			}
		}
	},
	dragGroupEnd: function(e, t) {
		var n = t.isDrag;
		if (t.datas.isDrag) {
			this.dragEnd(e, t);
			var r = tf(e, this, "dragEnd", [0, 0], t, !1, "draggable").eventParams;
			return Q(e, "onDragGroupEnd", l1(e, t, {
				targets: e.props.targets,
				events: r
			})), n;
		}
	},
	request: function(e) {
		var t = {}, n = e.getRect(), r = 0, i = 0, a = !1;
		return {
			isControl: !1,
			requestStart: function(e) {
				return a = e.useSnap, {
					datas: t,
					useSnap: a
				};
			},
			request: function(e) {
				return "x" in e ? r = e.x - n.left : "deltaX" in e && (r += e.deltaX), "y" in e ? i = e.y - n.top : "deltaY" in e && (i += e.deltaY), {
					datas: t,
					distX: r,
					distY: i,
					useSnap: a
				};
			},
			requestEnd: function() {
				return {
					datas: t,
					isDrag: !0,
					useSnap: a
				};
			}
		};
	},
	unset: function(e) {
		e.state.gestos.draggable = null, e.state.dragInfo = null;
	}
};
function hm(e, t) {
	return {
		fixedPosition: hu(e, t),
		fixedDirection: t,
		fixedOffset: [0, 0]
	};
}
function gm(e, t) {
	var n = e.allMatrix, r = e.is3d, i = e.width, a = e.height, o = r ? 4 : 3, s = [i ? -1 + t[0] / (i / 2) : 0, a ? -1 + t[1] / (a / 2) : 0];
	return {
		fixedPosition: i_(n, t, o),
		fixedDirection: s,
		fixedOffset: [i ? 0 : t[0], a ? 0 : t[1]]
	};
}
var _m = o0("resizable"), eh = {
	name: "resizable",
	ableGroup: "size",
	canPinch: !0,
	props: [
		"resizable",
		"throttleResize",
		"renderDirections",
		"displayAroundControls",
		"keepRatio",
		"resizeFormat",
		"keepRatioFinally",
		"edge",
		"checkResizableError"
	],
	events: [
		"resizeStart",
		"beforeResize",
		"resize",
		"resizeEnd",
		"resizeGroupStart",
		"beforeResizeGroup",
		"resizeGroup",
		"resizeGroupEnd"
	],
	render: lf("resizable"),
	dragControlCondition: _m,
	viewClassName: a0("resizable"),
	dragControlStart: function(e, t) {
		var n = t.inputEvent, r = t.isPinch, i = t.isGroup, a = t.parentDirection, o = t.parentGesto, s = t.datas, c = t.parentFixedDirection, l = t.parentEvent, u = t1(a, r, n, s), d = e.state, f = d.target, p = d.width, m = d.height, h = d.gestos;
		if (!u || !f || h.resizable) return !1;
		h.resizable = o || e.controlGesto, !r && su(e, t), s.datas = {}, s.direction = u, s.startOffsetWidth = p, s.startOffsetHeight = m, s.prevWidth = 0, s.prevHeight = 0, s.minSize = [0, 0], s.startWidth = d.inlineCSSWidth || d.cssWidth, s.startHeight = d.inlineCSSHeight || d.cssHeight, s.maxSize = [1e400, 1e400], i || (s.minSize = [d.minOffsetWidth, d.minOffsetHeight], s.maxSize = [d.maxOffsetWidth, d.maxOffsetHeight]);
		var g = e.props.transformOrigin || "% %";
		function _(e) {
			s.ratio = e && isFinite(e) ? e : 0;
		}
		function v(e) {
			var t = hm(s.startPositions, e);
			s.fixedDirection = t.fixedDirection, s.fixedPosition = t.fixedPosition, s.fixedOffset = t.fixedOffset;
		}
		function y(t) {
			var n = gm(e.state, t);
			s.fixedDirection = n.fixedDirection, s.fixedPosition = n.fixedPosition, s.fixedOffset = n.fixedOffset;
		}
		function b(e) {
			s.minSize = [lr(`${e[0]}`, 0) || 0, lr(`${e[1]}`, 0) || 0];
		}
		function x(e) {
			var t = [e[0] || 1e400, e[1] || 1e400];
			(!dn(t[0]) || isFinite(t[0])) && (t[0] = lr(`${t[0]}`, 0) || 1e400), (!dn(t[1]) || isFinite(t[1])) && (t[1] = lr(`${t[1]}`, 0) || 1e400), s.maxSize = t;
		}
		s.transformOrigin = g && un(g) ? g.split(" ") : g, s.startOffsetMatrix = d.offsetMatrix, s.startTransformOrigin = d.transformOrigin, s.isWidth = t?.parentIsWidth ?? (!u[0] && !u[1] || u[0] || !u[1]), s.startPositions = i1(e.state), _(p / m), v(c || [-u[0], -u[1]]), s.setFixedDirection = v, s.setFixedPosition = y, s.setMin = b, s.setMax = x;
		var S = Z(e, t, {
			direction: u,
			startRatio: s.ratio,
			set: function(e) {
				var t = J(e, 2), n = t[0], r = t[1];
				s.startWidth = n, s.startHeight = r;
			},
			setMin: b,
			setMax: x,
			setRatio: _,
			setFixedDirection: v,
			setFixedPosition: y,
			setOrigin: function(e) {
				s.transformOrigin = e;
			},
			dragStart: mm.dragStart(e, new iu().dragStart([0, 0], t))
		}), C = l || Q(e, "onResizeStart", S);
		return s.startFixedDirection = s.fixedDirection, s.startFixedPosition = s.fixedPosition, C !== !1 && (s.isResize = !0, e.state.snapRenderInfo = {
			request: t.isRequest,
			direction: u
		}), s.isResize ? S : !1;
	},
	dragControl: function(e, t) {
		var n, r = t.datas, i = t.parentFlag, a = t.isPinch, o = t.parentKeepRatio, s = t.dragClient, c = t.parentDist, l = t.useSnap, u = t.isRequest, d = t.isGroup, f = t.parentEvent, p = t.resolveMatrix, m = r.isResize, h = r.transformOrigin, g = r.startWidth, _ = r.startHeight, v = r.prevWidth, y = r.prevHeight, b = r.minSize, x = r.maxSize, S = r.ratio, C = r.startOffsetWidth, w = r.startOffsetHeight, T = r.isWidth;
		if (!m) return;
		if (p) {
			var E = e.state.is3d, D = r.startOffsetMatrix, O = r.startTransformOrigin, k = E ? 4 : 3, A = no(id(t)), j = Math.sqrt(A.length);
			k !== j && (A = ea(A, j, k));
			var M = gu(D, A, O, k);
			r.startPositions = a_(M, C, w, k), r.nextTargetMatrix = A, r.nextAllMatrix = M;
		}
		var N = f_(e.props, "resizable"), P = N.resizeFormat, F = N.throttleResize, I = F === void 0 ? +!i : F, L = N.parentMoveable, R = N.keepRatioFinally, z = r.direction, ee = z, te = 0, B = 0;
		!z[0] && !z[1] && (ee = [1, 1]);
		var ne = S && (o ?? N.keepRatio) || !1;
		function re() {
			var e = r.fixedDirection, n = d0(ee, ne, r, t);
			te = n.distWidth, B = n.distHeight;
			var i = ee[0] - e[0] || ne ? Math.max(C + te, pl) : C, a = ee[1] - e[1] || ne ? Math.max(w + B, pl) : w;
			return ne && C && w && (T ? a = i / S : i = a * S), [i, a];
		}
		var ie = J(re(), 2), V = ie[0], H = ie[1];
		f || (r.setFixedDirection(r.fixedDirection), Q(e, "onBeforeResize", Z(e, t, {
			startFixedDirection: r.startFixedDirection,
			startFixedPosition: r.startFixedPosition,
			setFixedDirection: function(e) {
				var t;
				return r.setFixedDirection(e), t = J(re(), 2), V = t[0], H = t[1], [V, H];
			},
			setFixedPosition: function(e) {
				var t;
				return r.setFixedPosition(e), t = J(re(), 2), V = t[0], H = t[1], [V, H];
			},
			boundingWidth: V,
			boundingHeight: H,
			setSize: function(e) {
				var t = J(e, 2);
				V = t[0], H = t[1];
			}
		}, !0)));
		var ae = s;
		s || (ae = !i && a ? function(e, t) {
			return hu(i1(e.state), t);
		}(e, [0, 0]) : r.fixedPosition);
		var U = [0, 0];
		a || (U = function(e, t, n, r, i, a, o) {
			if (!ip(e, "resizable")) return [0, 0];
			var s = o.fixedDirection, c = o.nextAllMatrix, l = e.state, u = l.allMatrix, d = l.is3d;
			return ng(e, function(e, r) {
				return _h(c || u, t + e, n + r, s, i, d);
			}, t, n, r, i, a, o);
		}(e, V, H, z, ae, !l && u, r)), c && (!c[0] && (U[0] = 0), !c[1] && (U[1] = 0));
		function W() {
			var e;
			P && (e = J(P([V, H]), 2), V = e[0], H = e[1]), V = G(V, I), H = G(H, I);
		}
		if (ne) {
			ee[0] && ee[1] && U[0] && U[1] && ($(U[0]) > $(U[1]) ? U[1] = 0 : U[0] = 0);
			var oe = !U[0] && !U[1];
			oe && W(), ee[0] && !ee[1] || U[0] && !U[1] || oe && T ? (V += U[0], H = V / S) : (!ee[0] && ee[1] || !U[0] && U[1] || oe && !T) && (H += U[1], V = H * S);
		} else V += U[0], H += U[1], V = Math.max(0, V), H = Math.max(0, H);
		n = J(fr([V, H], b, x, ne ? S : !1), 2), V = n[0], H = n[1], W(), ne && (d || R) && (T ? H = V / S : V = H * S), te = V - C, B = H - w;
		var se = [te - v, B - y];
		r.prevWidth = te, r.prevHeight = B;
		var ce = function(e, t, n, r, i, a) {
			var o = e.props.groupable, s = e.state, c = s.transformOrigin, l = s.offsetMatrix, u = s.is3d, d = s.width, f = s.height, p = s.left, m = s.top, h = a.fixedDirection, g = a.nextTargetMatrix || s.targetMatrix, _ = u ? 4 : 3, v = function(e, t, n, r, i, a) {
				return r === void 0 && (r = t), i === void 0 && (i = n), a === void 0 && (a = [0, 0]), e ? e.map(function(e, o) {
					var s = nr(e), c = s.value, l = s.unit, u = o ? i : r, d = o ? n : t;
					return e === "%" || isNaN(c) ? d * (u ? a[o] / u : 0) : l === "%" ? d * c / 100 : c;
				}) : a;
			}(i, t, n, d, f, c), y = o ? p : 0, b = o ? m : 0;
			return K(function(e, t, n, r, i, a) {
				var o = hu(a_(t, n, r, i), a);
				return [e[0] - o[0], e[1] - o[1]];
			}(r, gu(l, g, v, _), t, n, _, h), [y, b]);
		}(e, V, H, ae, h, r);
		if (!(!L && se.every(function(e) {
			return !e;
		}) && ce.every(function(e) {
			return !e;
		}))) {
			var le = mm.drag(e, ru(t, e.state, ce, !!a, !1, "draggable")), ue = le.transform, de = g + te, fe = _ + B, pe = Z(e, t, q({
				width: de,
				height: fe,
				offsetWidth: Math.round(V),
				offsetHeight: Math.round(H),
				startRatio: S,
				boundingWidth: V,
				boundingHeight: H,
				direction: z,
				dist: [te, B],
				delta: se,
				isPinch: !!a,
				drag: le
			}, c1({
				style: {
					width: `${de}px`,
					height: `${fe}px`
				},
				transform: ue
			}, le, t)));
			return !f && Q(e, "onResize", pe), pe;
		}
	},
	dragControlAfter: function(e, t) {
		var n = t.datas, r = n.isResize, i = n.startOffsetWidth, a = n.startOffsetHeight, o = n.prevWidth, s = n.prevHeight;
		if (r && e.props.checkResizableError !== !1) {
			var c = e.state, l = c.width, u = c.height, d = l - (i + o), f = u - (a + s), p = $(d) > 3, m = $(f) > 3;
			if (p && (n.startWidth += d, n.startOffsetWidth += d, n.prevWidth += d), m && (n.startHeight += f, n.startOffsetHeight += f, n.prevHeight += f), p || m) return this.dragControl(e, t);
		}
	},
	dragControlEnd: function(e, t) {
		var n = t.datas, r = t.parentEvent;
		if (n.isResize) {
			n.isResize = !1;
			var i = l1(e, t, {});
			return !r && Q(e, "onResizeEnd", i), i;
		}
	},
	dragGroupControlCondition: _m,
	dragGroupControlStart: function(e, t) {
		var n = t.datas, r = this.dragControlStart(e, q(q({}, t), { isGroup: !0 }));
		if (!r) return !1;
		var i = ef(e, "resizable", t), a = n.startOffsetWidth, o = n.startOffsetHeight;
		function s() {
			var e = n.minSize;
			i.forEach(function(t) {
				var n = t.datas, r = n.minSize, i = n.startOffsetWidth, s = n.startOffsetHeight, c = a * (i ? r[0] / i : 0), l = o * (s ? r[1] / s : 0);
				e[0] = Math.max(e[0], c), e[1] = Math.max(e[1], l);
			});
		}
		function c() {
			var e = n.maxSize;
			i.forEach(function(t) {
				var n = t.datas, r = n.maxSize, i = n.startOffsetWidth, s = n.startOffsetHeight, c = a * (i ? r[0] / i : 0), l = o * (s ? r[1] / s : 0);
				e[0] = Math.min(e[0], c), e[1] = Math.min(e[1], l);
			});
		}
		var l = nf(e, this, "dragControlStart", t, function(t, r) {
			return rf(e, t, n, r);
		});
		s(), c();
		var u = function(t) {
			r.setFixedDirection(t), l.forEach(function(r, a) {
				r.setFixedDirection(t), rf(e, r.moveable, n, i[a]);
			});
		};
		return n.setFixedDirection = u, n.isResize = Q(e, "onResizeGroupStart", q(q({}, r), {
			targets: e.props.targets,
			events: l.map(function(e) {
				return q(q({}, e), {
					setMin: function(t) {
						e.setMin(t), s();
					},
					setMax: function(t) {
						e.setMax(t), c();
					}
				});
			}),
			setFixedDirection: u,
			setMin: function(e) {
				r.setMin(e), s();
			},
			setMax: function(e) {
				r.setMax(e), c();
			}
		})) !== !1, n.isResize ? r : !1;
	},
	dragGroupControl: function(e, t) {
		var n = t.datas;
		if (n.isResize) {
			var r = f_(e.props, "resizable");
			u1(e, "onBeforeResize", function(n) {
				Q(e, "onBeforeResizeGroup", Z(e, t, q(q({}, n), { targets: r.targets }), !0));
			});
			var i = this.dragControl(e, q(q({}, t), { isGroup: !0 }));
			if (i) {
				var a = i.boundingWidth, o = i.boundingHeight, s = i.dist, c = r.keepRatio, l = [a / (a - s[0]), o / (o - s[1])], u = n.fixedPosition, d = nf(e, this, "dragControl", t, function(t, n) {
					var r = J(oa(ma(e.rotation / 180 * Math.PI, 3), [
						n.datas.originalX * l[0],
						n.datas.originalY * l[1],
						1
					], 3), 2), i = r[0], a = r[1];
					return q(q({}, n), {
						parentDist: null,
						parentScale: l,
						dragClient: ra(u, [i, a]),
						parentKeepRatio: c
					});
				}), f = q({
					targets: r.targets,
					events: d
				}, i);
				return Q(e, "onResizeGroup", f), f;
			}
		}
	},
	dragGroupControlEnd: function(e, t) {
		var n = t.isDrag;
		if (t.datas.isResize) {
			this.dragControlEnd(e, t);
			var r = nf(e, this, "dragControlEnd", t);
			return Q(e, "onResizeGroupEnd", l1(e, t, {
				targets: e.props.targets,
				events: r
			})), n;
		}
	},
	request: function(e) {
		var t = {}, n = 0, r = 0, i = !1, a = e.getRect();
		return {
			isControl: !0,
			requestStart: function(e) {
				return i = e.useSnap, {
					datas: t,
					parentDirection: e.direction || [1, 1],
					parentIsWidth: e?.horizontal ?? !0,
					useSnap: i
				};
			},
			request: function(e) {
				return "offsetWidth" in e ? n = e.offsetWidth - a.offsetWidth : "deltaWidth" in e && (n += e.deltaWidth), "offsetHeight" in e ? r = e.offsetHeight - a.offsetHeight : "deltaHeight" in e && (r += e.deltaHeight), {
					datas: t,
					parentDist: [n, r],
					parentKeepRatio: e.keepRatio,
					useSnap: i
				};
			},
			requestEnd: function() {
				return {
					datas: t,
					isDrag: !0,
					useSnap: i
				};
			}
		};
	},
	unset: function(e) {
		e.state.gestos.resizable = null;
	}
};
function th(e, t, n, r, i) {
	var a = e.props.groupable, o = e.state, s = o.is3d ? 4 : 3, c = t.origin, l = i_(e.state.rootMatrix, K([c[0], c[1]], a ? [0, 0] : [o.left, o.top]), s), u = ra([i.left, i.top], l);
	t.startAbsoluteOrigin = u, t.prevDeg = mr(u, [n, r]) / Math.PI * 180, t.defaultDeg = t.prevDeg, t.prevSnapDeg = 0, t.loop = 0, t.startDist = gr(u, [n, r]);
}
function nh(e, t, n) {
	var r = n.defaultDeg, i = n.prevDeg, a = i % 360, o = Math.floor(i / 360);
	a < 0 && (a += 360), a > e && a > 270 && e < 90 ? ++o : a < e && a < 90 && e > 270 && --o;
	var s = t * (o * 360 + e - r);
	return n.prevDeg = r + s, s;
}
function rh(e, t, n, r) {
	return nh(mr(r.startAbsoluteOrigin, [e, t]) / Math.PI * 180, n, r);
}
function ih(e, t, n, r, i, a) {
	var o = e.props.throttleRotate, s = o === void 0 ? 0 : o, c = n.prevSnapDeg, l = 0, u = !1;
	if (a) {
		var d = function(e, t, n, r) {
			var i = e.props, a = i[sp] ?? 5, o = i[cp];
			if (ip(e, "rotatable")) {
				var s = t.pos1, c = t.pos2, l = t.pos3, u = t.pos4, d = t.origin, f = n * Math.PI / 180, p = [
					s,
					c,
					l,
					u
				].map(function(e) {
					return K(e, d);
				}), m = p.map(function(e) {
					return da(e, f);
				}), h = Y(Y([], J(function(e, t, n, r, i) {
					if (!e.props.bounds) return [];
					var a = i * Math.PI / 180, o = pf(e), s = o.left, c = o.top, l = o.right, u = o.bottom, d = s - r[0], f = l - r[0], p = c - r[1], m = u - r[1], h = {
						left: d,
						top: p,
						right: f,
						bottom: m
					};
					if (!hf(n, h, 0)) return [];
					var g = [];
					return [
						[d, 0],
						[f, 0],
						[p, 1],
						[m, 1]
					].forEach(function(e) {
						var r = J(e, 2), i = r[0], o = r[1];
						n.forEach(function(e) {
							var n = mr([0, 0], e);
							g.push.apply(g, Y([], J(function(e, t, n) {
								var r = c_(e), i = Math.sqrt(r * r - t * t) || 0;
								return [i, -i].sort(function(t, r) {
									return $(t - e[+!n]) - $(r - e[+!n]);
								}).map(function(e) {
									return mr([0, 0], n ? [e, t] : [t, e]);
								});
							}(e, i, o).map(function(e) {
								return a + e - n;
							}).filter(function(e) {
								return !hf(t, h, e);
							}).map(function(e) {
								return G(e * 180 / Math.PI, pl);
							})), !1));
						});
					}), g;
				}(e, p, m, d, n)), !1), J(function(e, t, n, r, i) {
					var a = e.props.innerBounds, o = i * Math.PI / 180;
					if (!a) return [];
					var s = a.left, c = a.top, l = a.width, u = a.height, d = s - r[0], f = s + l - r[0], p = c - r[1], m = c + u - r[1], h = [
						[d, p],
						[f, p],
						[d, m],
						[f, m]
					], g = hu(n, [0, 0]);
					if (!cm(n, h, g, 0)) return [];
					var _ = [], v = h.map(function(e) {
						return [c_(e), mr([0, 0], e)];
					});
					return [
						[n[0], n[1]],
						[n[1], n[3]],
						[n[3], n[2]],
						[n[2], n[0]]
					].forEach(function(e) {
						var n = mr([0, 0], function(e) {
							var t = J(e, 2), n = t[0], r = t[1], i = r[0] - n[0], a = r[1] - n[1];
							if (!i) return [n[0], 0];
							if (!a) return [0, n[1]];
							var o = a / i, s = -o * n[0] + n[1];
							return [-s / (o + 1 / o), s / (o * o + 1)];
						}(e)), r = function(e) {
							var t = J(e, 2), n = t[0], r = t[1], i = r[0] - n[0], a = r[1] - n[1];
							if (!i) return $(n[0]);
							if (!a) return $(n[1]);
							var o = a / i;
							return $((-o * n[0] + n[1]) / Math.sqrt(o ** 2 + 1));
						}(e);
						_.push.apply(_, Y([], J(v.filter(function(e) {
							var t = J(e, 1)[0];
							return t && r <= t;
						}).map(function(e) {
							var t = J(e, 2), i = t[0], a = t[1], s = Math.acos(i ? r / i : 0), c = a + s, l = a - s;
							return [o + c - n, o + l - n];
						}).reduce(function(e, t) {
							return e.push.apply(e, Y([], J(t), !1)), e;
						}, []).filter(function(e) {
							return !cm(t, h, g, e);
						}).map(function(e) {
							return G(e * 180 / Math.PI, pl);
						})), !1));
					}), _;
				}(e, p, m, d, n)), !1);
				h.sort(function(e, t) {
					return $(e - n) - $(t - n);
				});
				var g = h.length > 0;
				if (g) return {
					isSnap: g,
					dist: g ? h[0] : n
				};
			}
			if (o?.length && a) {
				var _ = o.slice().sort(function(e, t) {
					return ig(e, r) - ig(t, r);
				})[0];
				if (ig(_, r) <= a) return {
					isSnap: !0,
					dist: n + function(e, t) {
						t = rg(t);
						var n = Math.floor(e / 360), r = n * 360 + 360 - t, i = n * 360 + t;
						return $(e - r) < $(e - i) ? r : i;
					}(r, _) - r
				};
			}
			return {
				isSnap: !1,
				dist: n
			};
		}(e, t, r, i + r);
		u = d.isSnap, l = i + d.dist;
	}
	u || (l = G(i + r, s));
	var f = l - i;
	return n.prevSnapDeg = f, [
		f - c,
		f,
		l
	];
}
function ah(e, t, n) {
	var r = J(t, 4), i = r[0], a = r[1], o = r[2], s = r[3];
	if (e === "none") return [];
	if (ln(e)) return e.map(function(e) {
		return ah(e, [
			i,
			a,
			o,
			s
		], n)[0];
	});
	var c = J((e || "top").split("-"), 2), l = c[0], u = c[1], d = [i, a];
	l === "left" ? d = [o, i] : l === "right" ? d = [a, s] : l === "bottom" && (d = [s, o]);
	var f = [(d[0][0] + d[1][0]) / 2, (d[0][1] + d[1][1]) / 2], p = m_(d, n);
	if (u) {
		var m = u === "top" || u === "left", h = l === "bottom" || l === "left";
		f = d[m && !h || !m && h ? 0 : 1];
	}
	return [[f, p]];
}
function oh(e, t) {
	if (t.isRequest) return t.requestAble === "rotatable";
	var n = t.inputEvent.target;
	if (ei(n, X("rotation-control")) || e.props.rotateAroundControls && ei(n, X("around-control")) || ei(n, X("control")) && ei(n, X("rotatable"))) return !0;
	var r = e.props.rotationTarget;
	return r ? c0(r, !0).some(function(e) {
		return e ? n === e || n.contains(e) : !1;
	}) : !1;
}
var sh = {
	name: "rotatable",
	canPinch: !0,
	props: [
		"rotatable",
		"rotationPosition",
		"throttleRotate",
		"renderDirections",
		"rotationTarget",
		"rotateAroundControls",
		"edge",
		"resolveAblesWithRotatable",
		"displayAroundControls"
	],
	events: [
		"rotateStart",
		"beforeRotate",
		"rotate",
		"rotateEnd",
		"rotateGroupStart",
		"beforeRotateGroup",
		"rotateGroup",
		"rotateGroupEnd"
	],
	css: [".rotation {\nposition: absolute;\nheight: 40px;\nwidth: 1px;\ntransform-origin: 50% 100%;\nheight: calc(40px * var(--zoom));\ntop: auto;\nleft: 0;\nbottom: 100%;\nwill-change: transform;\n}\n.rotation .rotation-line {\ndisplay: block;\nwidth: 100%;\nheight: 100%;\ntransform-origin: 50% 50%;\n}\n.rotation .rotation-control {\nborder-color: #4af;\nborder-color: var(--moveable-color);\nbackground:#fff;\ncursor: alias;\n}\n:global .view-rotation-dragging, .rotatable.direction.control {\ncursor: alias;\n}\n.rotatable.direction.control.move {\ncursor: move;\n}\n"],
	viewClassName: function(e) {
		return e.isDragging("rotatable") ? X("view-rotation-dragging") : "";
	},
	render: function(e, t) {
		var n = f_(e.props, "rotatable"), r = n.rotatable, i = n.rotationPosition, a = n.zoom, o = n.renderDirections, s = n.rotateAroundControls, c = n.resolveAblesWithRotatable, l = e.getState(), u = l.renderPoses, d = l.direction;
		if (!r) return null;
		var f = ah(i, u, d), p = [];
		if (f.forEach(function(e, n) {
			var r = J(e, 2), i = r[0], o = r[1];
			p.push(t.createElement("div", {
				key: `rotation${n}`,
				className: X("rotation"),
				style: { transform: `translate(-50%) translate(${i[0]}px, ${i[1]}px) rotate(${o}rad)` }
			}, t.createElement("div", {
				className: X("line rotation-line"),
				style: { transform: `scaleX(${a})` }
			}), t.createElement("div", {
				className: X("control rotation-control"),
				style: { transform: `translate(0.5px) scale(${a})` }
			})));
		}), o) {
			var m = cr(c || {}), h = {};
			m.forEach(function(e) {
				c[e].forEach(function(t) {
					h[t] = e;
				});
			});
			var g = [];
			ln(o) && (g = o.map(function(e) {
				var t = h[e];
				return {
					data: t ? { resolve: t } : {},
					classNames: t ? ["move"] : [],
					dir: e
				};
			})), p.push.apply(p, Y([], J(af(e, "rotatable", g, t)), !1));
		}
		return s && p.push.apply(p, Y([], J(df(e, t)), !1)), p;
	},
	dragControlCondition: oh,
	dragControlStart: function(e, t) {
		var n, r = t.datas, i = t.clientX, a = t.clientY, o = t.parentRotate, s = t.parentFlag, c = t.isPinch, l = t.isRequest, u = e.state, d = u.target, f = u.left, p = u.top, m = u.direction, h = u.beforeDirection, g = u.targetTransform, _ = u.moveableClientRect, v = u.offsetMatrix, y = u.targetMatrix, b = u.allMatrix, x = u.width, S = u.height;
		if (!l && !d) return !1;
		var C = e.getRect();
		r.rect = C, r.transform = g, r.left = f, r.top = p;
		var w = function(t) {
			var n = gm(e.state, t);
			r.fixedDirection = n.fixedDirection, r.fixedOffset = n.fixedOffset, r.fixedPosition = n.fixedPosition, P && P.setFixedPosition(t);
		}, T = function(t) {
			var n = function(e, t) {
				var n = e.allMatrix, r = e.is3d, i = e.width, a = e.height, o = r ? 4 : 3;
				return {
					fixedPosition: i_(n, [i / 2 * (1 + t[0]), a / 2 * (1 + t[1])], o),
					fixedDirection: t,
					fixedOffset: [0, 0]
				};
			}(e.state, t);
			r.fixedDirection = n.fixedDirection, r.fixedOffset = n.fixedOffset, r.fixedPosition = n.fixedPosition, P && P.setFixedDirection(t);
		}, E = i, D = a;
		if (l || c || s) {
			var O = o || 0;
			r.beforeInfo = {
				origin: C.beforeOrigin,
				prevDeg: O,
				defaultDeg: O,
				prevSnapDeg: 0,
				startDist: 0
			}, r.afterInfo = q(q({}, r.beforeInfo), { origin: C.origin }), r.absoluteInfo = q(q({}, r.beforeInfo), {
				origin: C.origin,
				startValue: O
			});
		} else {
			var k = t.inputEvent?.target;
			if (k) {
				var A = _l[k.getAttribute("data-direction") || ""];
				if (A) {
					r.isControl = !0, r.isAroundControl = ei(k, X("around-control")), r.controlDirection = A;
					var j = k.getAttribute("data-resolve");
					j && (r.resolveAble = j), n = J(hu(function(e, t, n) {
						var r = e.length === 16 ? 4 : 3, i = t.map(function(t) {
							return i_(e, t, r);
						}), a = n.left, o = n.top;
						return i.map(function(e) {
							return [e[0] + a, e[1] + o];
						});
					}(u.rootMatrix, u.renderPoses, _), A), 2), E = n[0], D = n[1];
				}
			}
			r.beforeInfo = { origin: C.beforeOrigin }, r.afterInfo = { origin: C.origin }, r.absoluteInfo = {
				origin: C.origin,
				startValue: C.rotation
			};
			var M = w;
			w = function(t) {
				var n = u.is3d ? 4 : 3, i = J(ra(gi(y, n), t), 2), a = oa(v, _i([i[0], i[1]], n)), o = oa(b, _i([t[0], t[1]], n));
				M(t);
				var s = u.posDelta;
				r.beforeInfo.origin = K(a, s), r.afterInfo.origin = K(o, s), r.absoluteInfo.origin = K(o, s), th(e, r.beforeInfo, E, D, _), th(e, r.afterInfo, E, D, _), th(e, r.absoluteInfo, E, D, _);
			}, T = function(e) {
				var t = hu([
					[0, 0],
					[x, 0],
					[0, S],
					[x, S]
				], e);
				w(t);
			};
		}
		r.startClientX = E, r.startClientY = D, r.direction = m, r.beforeDirection = h, r.startValue = 0, r.datas = {}, ed(e, t, "rotate");
		var N = !1, P = !1;
		r.isControl && r.resolveAble && r.resolveAble === "resizable" && (P = eh.dragControlStart(e, q(q({}, new iu("resizable").dragStart([0, 0], t)), {
			parentPosition: r.controlPosition,
			parentFixedPosition: r.fixedPosition
		}))), P || (N = mm.dragStart(e, new iu().dragStart([0, 0], t))), w(function(e) {
			var t = e.props, n = t.groupable, r = t.svgOrigin, i = e.getState(), a = i.offsetWidth, o = i.offsetHeight, s = i.svg, c = i.transformOrigin;
			return !n && s && r ? p0(r, a, o) : c;
		}(e));
		var F = Z(e, t, q(q({
			set: function(e) {
				r.startValue = e * Math.PI / 180;
			},
			setFixedDirection: T,
			setFixedPosition: w
		}, _u(e, t)), {
			dragStart: N,
			resizeStart: P
		}));
		return r.isRotate = Q(e, "onRotateStart", F) !== !1, u.snapRenderInfo = { request: t.isRequest }, r.isRotate ? F : !1;
	},
	dragControl: function(e, t) {
		var n, r, i, a = t.datas, o = t.clientDistX, s = t.clientDistY, c = t.parentRotate, l = t.parentFlag, u = t.isPinch, d = t.groupDelta, f = t.resolveMatrix, p = a.beforeDirection, m = a.beforeInfo, h = a.afterInfo, g = a.absoluteInfo, _ = a.isRotate, v = a.startValue, y = a.rect, b = a.startClientX, x = a.startClientY;
		if (_) {
			cu(e, t, "rotate");
			var S = p * function(e) {
				return au(e.datas.beforeTransform, [50, 50], 100, 100).direction;
			}(t), C = e.props.parentMoveable, w = 0, T, E, D = 0, O, k, A = 0, j, M, N = 180 / Math.PI * v, P = g.startValue, F = !1, I = b + o, L = x + s;
			if (!l && "parentDist" in t ? j = O = T = t.parentDist : u || l ? (T = nh(c, p, m), O = nh(c, S, h), j = nh(c, S, g)) : (T = rh(I, L, p, m), O = rh(I, L, S, h), j = rh(I, L, S, g), F = !0), E = N + T, k = N + O, M = P + j, Q(e, "onBeforeRotate", Z(e, t, {
				beforeRotation: E,
				rotation: k,
				absoluteRotation: M,
				setRotation: function(e) {
					T = O = e - N, j = O;
				}
			}, !0)), n = J(ih(e, y, m, T, N, F), 3), w = n[0], T = n[1], E = n[2], r = J(ih(e, y, h, O, N, F), 3), D = r[0], O = r[1], k = r[2], i = J(ih(e, y, g, j, P, F), 3), A = i[0], j = i[1], M = i[2], A || D || w || C || f) {
				var R = lu(a, `rotate(${k}deg)`, `rotate(${O}deg)`);
				f && (a.fixedPosition = cd(e, a.targetAllTransform, a.fixedDirection, a.fixedOffset, a));
				var z = function(e, t, n) {
					var r = n.fixedDirection, i = n.fixedPosition, a = n.fixedOffset;
					return ld(e, `rotate(${t}deg)`, r, i, a, n);
				}(e, O, a), ee = K(ra(d || [0, 0], z), a.prevInverseDist || [0, 0]);
				a.prevInverseDist = z, a.requestValue = null;
				var te = sd(e, R, ee, u, t), B = te, ne = gr([I, L], g.startAbsoluteOrigin) - g.startDist, re = void 0;
				if (a.resolveAble === "resizable") {
					var ie = eh.dragControl(e, q(q({}, ru(t, e.state, [t.deltaX, t.deltaY], !!u, !1, "resizable")), {
						resolveMatrix: !0,
						parentDistance: ne
					}));
					ie && (re = ie, B = c1(B, ie, t));
				}
				var V = Z(e, t, q(q({
					delta: D,
					dist: O,
					rotate: k,
					rotation: k,
					beforeDist: T,
					beforeDelta: w,
					beforeRotate: E,
					beforeRotation: E,
					absoluteDist: j,
					absoluteDelta: A,
					absoluteRotate: M,
					absoluteRotation: M,
					isPinch: !!u,
					resize: re
				}, te), B));
				return Q(e, "onRotate", V), V;
			}
		}
	},
	dragControlEnd: function(e, t) {
		var n = t.datas;
		if (n.isRotate) {
			n.isRotate = !1;
			var r = l1(e, t, {});
			return Q(e, "onRotateEnd", r), r;
		}
	},
	dragGroupControlCondition: oh,
	dragGroupControlStart: function(e, t) {
		var n = t.datas, r = e.state, i = r.left, a = r.top, o = r.beforeOrigin, s = this.dragControlStart(e, t);
		if (!s) return !1;
		s.set(n.beforeDirection * e.rotation);
		var c = nf(e, this, "dragControlStart", t, function(e, t) {
			var n = e.state, r = n.left, s = n.top, c = n.beforeOrigin, l = ra(K([r, s], [i, a]), K(c, o));
			return t.datas.startGroupClient = l, t.datas.groupClient = l, q(q({}, t), { parentRotate: 0 });
		});
		return n.isRotate = Q(e, "onRotateGroupStart", q(q({}, s), {
			targets: e.props.targets,
			events: c
		})) !== !1, n.isRotate ? s : !1;
	},
	dragGroupControl: function(e, t) {
		var n = t.datas;
		if (n.isRotate) {
			u1(e, "onBeforeRotate", function(n) {
				Q(e, "onBeforeRotateGroup", Z(e, t, q(q({}, n), { targets: e.props.targets }), !0));
			});
			var r = this.dragControl(e, t);
			if (r) {
				var i = n.beforeDirection, a = r.beforeDist, o = a / 180 * Math.PI, s = nf(e, this, "dragControl", t, function(e, t) {
					var n = t.datas.startGroupClient, r = J(t.datas.groupClient, 2), s = r[0], c = r[1], l = J(da(n, o * i), 2), u = l[0], d = l[1], f = [u - s, d - c];
					return t.datas.groupClient = [u, d], q(q({}, t), {
						parentRotate: a,
						groupDelta: f
					});
				});
				e.rotation = i * r.beforeRotation;
				var c = q({
					targets: e.props.targets,
					events: s,
					set: function(t) {
						e.rotation = t;
					},
					setGroupRotation: function(t) {
						e.rotation = t;
					}
				}, r);
				return Q(e, "onRotateGroup", c), c;
			}
		}
	},
	dragGroupControlEnd: function(e, t) {
		var n = t.isDrag;
		if (t.datas.isRotate) {
			this.dragControlEnd(e, t);
			var r = nf(e, this, "dragControlEnd", t);
			return Q(e, "onRotateGroupEnd", l1(e, t, {
				targets: e.props.targets,
				events: r
			})), n;
		}
	},
	request: function(e) {
		var t = {}, n = 0, r = e.getRotation();
		return {
			isControl: !0,
			requestStart: function() {
				return { datas: t };
			},
			request: function(e) {
				return "deltaRotate" in e ? n += e.deltaRotate : "rotate" in e && (n = e.rotate - r), {
					datas: t,
					parentDist: n
				};
			},
			requestEnd: function() {
				return {
					datas: t,
					isDrag: !0
				};
			}
		};
	}
};
function ch(e, t) {
	return function(e, t) {
		var n, r = e.direction, i = e.classNames, a = e.size, o = e.pos, s = e.zoom, c = e.key, l = r === "horizontal", u = l ? "Y" : "X";
		return t.createElement("div", {
			key: c,
			className: i.join(" "),
			style: (n = {}, n[l ? "width" : "height"] = `${a}`, n.transform = `translate(${o[0]}, ${o[1]}) translate${u}(-50%) scale${u}(${s})`, n)
		});
	}(q(q({}, e), {
		classNames: Y([X("line", "guideline", e.direction)], J(e.classNames), !1).filter(function(e) {
			return e;
		}),
		size: e.size || `${e.sizeValue}px`,
		pos: e.pos || e.posValue.map(function(e) {
			return `${G(e, .1)}px`;
		})
	}), t);
}
function lh(e, t, n, r, i, a, o, s) {
	var c = e.props.zoom;
	return n.map(function(e, n) {
		var l = e.type, u = e.pos, d = [0, 0];
		return d[o] = r, d[+!o] = -i + u, ch({
			key: `${t}TargetGuideline${n}`,
			classNames: [X("target", "bold", l)],
			posValue: d,
			sizeValue: a,
			zoom: c,
			direction: t
		}, s);
	});
}
function uh(e, t, n, r, i, a) {
	var o = e.props, s = o.zoom, c = o.isDisplayInnerSnapDigit, l = t === "horizontal" ? tp : np, u = i[l.start], d = i[l.end];
	return n.filter(function(e) {
		var t = e.hide, n = e.elementRect;
		if (t) return !1;
		if (c && n) {
			var r = n.rect;
			if (r[l.start] <= u && d <= r[l.end]) return !1;
		}
		return !0;
	}).map(function(e, n) {
		var i = e.pos, o = e.size, c = e.element, l = e.className, u = [-r[0] + i[0], -r[1] + i[1]];
		return ch({
			key: `${t}-default-guideline-${n}`,
			classNames: c ? [X("bold"), l] : [X("normal"), l],
			direction: t,
			posValue: u,
			sizeValue: o,
			zoom: s
		}, a);
	});
}
function dh(e, t, n, r, i, a, o, s) {
	var c, l = e.props, u = l.snapDigit, d = u === void 0 ? 0 : u, f = l.isDisplaySnapDigit, p = f === void 0 || f, m = l.snapDistFormat, h = m === void 0 ? function(e, t) {
		return e;
	} : m, g = l.zoom, _ = t === "horizontal" ? "X" : "Y", v = t === "vertical" ? "height" : "width", y = Math.abs(i), b = p ? parseFloat(y.toFixed(d)) : 0;
	return s.createElement("div", {
		key: `${t}-${n}-guideline-${r}`,
		className: X("guideline-group", t),
		style: (c = {
			left: `${a[0]}px`,
			top: `${a[1]}px`
		}, c[v] = `${y}px`, c)
	}, ch({
		direction: t,
		classNames: [X(n), o],
		size: "100%",
		posValue: [0, 0],
		sizeValue: y,
		zoom: g
	}, s), s.createElement("div", {
		className: X("size-value", "gap"),
		style: { transform: `translate${_}(-50%) scale(${g})` }
	}, b > 0 ? h(b, t) : ""));
}
function fh(e) {
	var t = e.state, n = t.containerClientRect, r = t.hasFixed, i = n.overflow, a = n.scrollHeight, o = n.scrollWidth, s = n.clientHeight, c = n.clientWidth, l = n.clientLeft, u = n.clientTop, d = e.props, f = d.snapGap, p = f === void 0 || f, m = d.verticalGuidelines, h = d.horizontalGuidelines, g = d.snapThreshold, _ = g === void 0 ? 5 : g, v = d.maxSnapElementGuidelineDistance, y = v === void 0 ? 1e400 : v, b = d.isDisplayGridGuidelines, x = o_(i1(e.state)), S = x.top, C = x.left, w = x.bottom, T = x.right, E = {
		top: S,
		left: C,
		bottom: w,
		right: T,
		center: (C + T) / 2,
		middle: (S + w) / 2
	}, D = Y([], J(function(e) {
		var t = e.state, n = e.props.elementGuidelines, r = n === void 0 ? [] : n;
		if (!r.length) return t.elementRects = [], [];
		var i = (t.elementRects || []).filter(function(e) {
			return !e.refresh;
		}), a = r.map(function(e) {
			return cn(e) && "element" in e ? q(q({}, e), { element: s0(e.element, !0) }) : { element: s0(e, !0) };
		}).filter(function(e) {
			return e.element;
		}), o = function(e, t) {
			return uo(e, t, mo);
		}(i.map(function(e) {
			return e.element;
		}), a.map(function(e) {
			return e.element;
		})), s = o.maintained, c = o.added, l = [];
		s.forEach(function(e) {
			var t = J(e, 2), n = t[0], r = t[1];
			l[r] = i[n];
		}), function(e, t) {
			if (!t.length) return [];
			var n = e.props.groupable, r = e.state, i = r.containerClientRect, a = r.rootMatrix, o = r.is3d, s = r.offsetDelta, c = o ? 4 : 3, l = J(function(e, t, n) {
				var r = i_(e, [t.clientLeft, t.clientTop], n);
				return [t.left + r[0], t.top + r[1]];
			}(a, i, c), 2), u = l[0], d = l[1], f = n ? 0 : s[0], p = n ? 0 : s[1];
			return t.map(function(e) {
				var t = e.element.getBoundingClientRect(), n = t.left - u - f, r = t.top - d - p, i = r + t.height, o = n + t.width, s = J(e0(a, [n, r], c), 2), l = s[0], m = s[1], h = J(e0(a, [o, i], c), 2), g = h[0], _ = h[1];
				return q(q({}, e), { rect: {
					left: l,
					right: g,
					top: m,
					bottom: _,
					center: (l + g) / 2,
					middle: (m + _) / 2
				} });
			});
		}(e, c.map(function(e) {
			return a[e];
		})).map(function(e, t) {
			l[c[t]] = e;
		}), t.elementRects = l;
		var u = ap(e.props.elementSnapDirections), d = [];
		return l.forEach(function(e) {
			var t = e.element, n = e.top, r = n === void 0 ? u.top : n, i = e.left, a = i === void 0 ? u.left : i, o = e.right, s = o === void 0 ? u.right : o, c = e.bottom, l = c === void 0 ? u.bottom : c, f = e.center, p = f === void 0 ? u.center : f, m = e.middle, h = m === void 0 ? u.middle : m, g = e.className, _ = e.rect, v = op({
				top: r,
				right: s,
				left: a,
				bottom: l,
				center: p,
				middle: h
			}, _), y = v.horizontal, b = v.vertical, x = v.horizontalNames, S = v.verticalNames, C = _.top, w = _.left, T = _.right - w, E = _.bottom - C, D = [T, E];
			b.forEach(function(n, r) {
				d.push({
					type: "vertical",
					element: t,
					pos: [G(n, .1), C],
					size: E,
					sizes: D,
					className: g,
					elementRect: e,
					elementDirection: ep[S[r]] || S[r],
					direction: ""
				});
			}), y.forEach(function(n, r) {
				d.push({
					type: "horizontal",
					element: t,
					pos: [w, G(n, .1)],
					size: T,
					sizes: D,
					className: g,
					elementRect: e,
					elementDirection: ep[x[r]] || x[r],
					direction: ""
				});
			});
		}), d;
	}(e)), !1), O = (t.snapThresholdInfo?.multiples ?? [1, 1]).map(function(e) {
		return e * _;
	});
	p && D.push.apply(D, Y([], J(function(e, t, n) {
		var r = e.props, i = r.maxSnapElementGuidelineDistance, a = i === void 0 ? 1e400 : i, o = r.maxSnapElementGapDistance, s = o === void 0 ? 1e400 : o, c = e.state.elementRects, l = [];
		return [[
			"vertical",
			tp,
			np
		], [
			"horizontal",
			np,
			tp
		]].forEach(function(e) {
			var r = J(e, 3), i = r[0], o = r[1], u = r[2], d = t[o.start], f = t[o.end], p = t[o.center], m = t[u.start], h = t[u.end], g = {
				left: n[0],
				top: n[1]
			};
			function _(e) {
				var t = e.rect, n = g[o.start];
				return t[o.end] < d + n ? d - t[o.end] : f - n < t[o.start] ? t[o.start] - f : -1;
			}
			var v = c.filter(function(e) {
				var t = e.rect;
				return t[u.start] > h || t[u.end] < m ? !1 : _(e) > 0;
			}).sort(function(e, t) {
				return _(e) - _(t);
			}), y = [];
			v.forEach(function(e) {
				v.forEach(function(t) {
					if (e !== t) {
						var n = e.rect, r = t.rect, i = n[u.start], a = n[u.end], o = r[u.start];
						i > r[u.end] || o > a || y.push([e, t]);
					}
				});
			}), y.forEach(function(e) {
				var n = J(e, 2), r = n[0], c = n[1], u = r.rect, m = c.rect, h = u[o.start], _ = u[o.end], v = m[o.start], y = m[o.end], b = g[o.start], x = 0, S = 0, C = !1, w = !1, T = !1;
				if (_ <= d && f <= v) {
					if (w = !0, x = (v - _ - (f - d)) / 2, S = _ + x + (f - d) / 2, $(S - p) > b) return;
				} else if (_ < v && y < d + b) {
					if (C = !0, x = v - _, S = y + x, $(S - d) > b) return;
				} else if (_ < v && f - b < h) {
					if (T = !0, x = v - _, S = h - x, $(S - f) > b) return;
				} else return;
				x && ph(t, m, i, a) && (x > s || l.push({
					type: i,
					pos: i === "vertical" ? [S, 0] : [0, S],
					element: c.element,
					size: 0,
					className: c.className,
					isStart: C,
					isCenter: w,
					isEnd: T,
					gap: x,
					hide: !0,
					gapRects: [r, c],
					direction: "",
					elementDirection: ""
				}));
			});
		}), l;
	}(e, E, O)), !1));
	var k = q({}, t.snapOffset || {
		left: 0,
		top: 0,
		bottom: 0,
		right: 0
	});
	if (D.push.apply(D, Y([], J(function(e, t, n, r, i, a, o) {
		r === void 0 && (r = 0), i === void 0 && (i = 0);
		var s = e.props, c = e.state, l = s.snapGridWidth, u = l === void 0 ? 0 : l, d = s.snapGridHeight, f = d === void 0 ? 0 : d, p = [], m = a.left, h = a.top, g = [0, 0];
		(function(e, t, n, r) {
			var i = e.props, a = e.state, o = i.snapGridAll, s = i.snapGridWidth, c = s === void 0 ? 0 : s, l = i.snapGridHeight, u = l === void 0 ? 0 : l, d = a.snapRenderInfo, f = d && (d.direction?.[0] || d.direction?.[1]), p = e.moveables;
			if (o && p && f && (c || u)) {
				if (a.snapThresholdInfo) return;
				a.snapThresholdInfo = {
					multiples: [1, 1],
					offset: [0, 0]
				};
				var m = e.getRect(), h = m.children, g = d.direction;
				if (h) {
					var _ = g.map(function(e, i) {
						var a = i === 0 ? {
							snapSize: c,
							posName: "left",
							sizeName: "width",
							clientOffset: r.left - t
						} : {
							snapSize: u,
							posName: "top",
							sizeName: "height",
							clientOffset: r.top - n
						}, o = a.snapSize, s = a.posName, l = a.sizeName, d = a.clientOffset;
						if (!o) return {
							dir: e,
							multiple: 1,
							snapSize: o,
							snapOffset: 0
						};
						var f = m[l], p = m[s], g = h.map(function(e) {
							return [
								e[s] - p,
								e[l],
								f - e[l] - e[s] + p
							];
						}).reduce(function(e, t) {
							return e.concat(t);
						}, []).filter(function(e) {
							return e;
						}).sort(function(e, t) {
							return e - t;
						}), _ = g[0], v = g.map(function(e) {
							return G(e / _, .1) * o;
						}), y = 1, b = G(f / _, .1);
						for (y = 1; y <= 10 && !v.every(function(e) {
							return e * y % 1 == 0;
						}); ++y);
						var x = (-e + 1) / 2, S = on(p - d, p - d + f, x, 1 - x);
						return {
							multiple: b * y,
							dir: e,
							snapSize: o,
							snapOffset: Math.round(S / o)
						};
					}), v = _.map(function(e) {
						return e.multiple || 1;
					});
					a.snapThresholdInfo.multiples = v, a.snapThresholdInfo.offset = _.map(function(e) {
						return e.snapOffset;
					}), _.forEach(function(e, t) {
						e.snapSize;
					});
				}
			} else a.snapThresholdInfo = null;
		})(e, r, i, a);
		var _ = c.snapThresholdInfo, v = u, y = f;
		if (_ && (u *= _.multiples[0] || 1, f *= _.multiples[1] || 1, g = _.offset), f) {
			for (var b = function(e) {
				p.push({
					type: "horizontal",
					pos: [m, G(g[1] * y + e - i + h, .1)],
					className: X("grid-guideline"),
					size: t,
					hide: !o,
					direction: "",
					grid: !0
				});
			}, x = 0; x <= n * 2; x += f) b(x);
			for (var x = -f; x >= -n; x -= f) b(x);
		}
		if (u) {
			for (var b = function(e) {
				p.push({
					type: "vertical",
					pos: [G(g[0] * v + e - r + m, .1), h],
					className: X("grid-guideline"),
					size: n,
					hide: !o,
					direction: "",
					grid: !0
				});
			}, x = 0; x <= t * 2; x += u) b(x);
			for (var x = -u; x >= -t; x -= u) b(x);
		}
		return p;
	}(e, i ? o : c, i ? a : s, l, u, k, b)), !1)), r) {
		var A = n.left, j = n.top;
		k.left += A, k.top += j, k.right += A, k.bottom += j;
	}
	return D.push.apply(D, Y([], J(hh(h || !1, m || !1, i ? o : c, i ? a : s, l, u, k)), !1)), D = D.filter(function(e) {
		var t = e.element, n = e.elementRect, r = e.type;
		return !t || !n || ph(E, n.rect, r, y);
	});
}
function ph(e, t, n, r) {
	return n === "horizontal" ? $(e.right - t.left) <= r || $(e.left - t.right) <= r || e.left <= t.right && t.left <= e.right : n !== "vertical" || $(e.bottom - t.top) <= r || $(e.top - t.bottom) <= r || e.top <= t.bottom && t.top <= e.bottom;
}
function mh(e, t) {
	return e ? e.map(function(e) {
		var n = cn(e) ? e : { pos: e }, r = n.pos;
		return dn(r) ? n : q(q({}, n), { pos: lr(r, t) });
	}) : [];
}
function hh(e, t, n, r, i, a, o) {
	i === void 0 && (i = 0), a === void 0 && (a = 0), o === void 0 && (o = {
		left: 0,
		top: 0,
		right: 0,
		bottom: 0
	});
	var s = [], c = o.left, l = o.top, u = o.bottom, d = n + o.right - c, f = r + u - l;
	return mh(e, f).forEach(function(e) {
		s.push({
			type: "horizontal",
			pos: [c, G(e.pos - a + l, .1)],
			size: d,
			className: e.className,
			direction: ""
		});
	}), mh(t, d).forEach(function(e) {
		s.push({
			type: "vertical",
			pos: [G(e.pos - i + c, .1), l],
			size: f,
			className: e.className,
			direction: ""
		});
	}), s;
}
function gh(e) {
	var t = e.state, n = t.container, r = e.props.snapContainer || n;
	if (t.snapContainer === r && t.guidelines && t.guidelines.length) return !1;
	var i = t.containerClientRect, a = {
		left: 0,
		top: 0,
		bottom: 0,
		right: 0
	};
	if (n !== r) {
		var o = s0(r, !0);
		if (o) {
			var s = e1(o), c = l0(t, [s.left - i.left, s.top - i.top]), l = l0(t, [s.right - i.right, s.bottom - i.bottom]);
			a.left = G(c[0], 1e-5), a.top = G(c[1], 1e-5), a.right = G(l[0], 1e-5), a.bottom = G(l[1], 1e-5);
		}
	}
	return t.snapContainer = r, t.snapOffset = a, t.guidelines = fh(e), t.enableSnap = !0, !0;
}
function _h(e, t, n, r, i, a) {
	var o = a_(e, t, n, a ? 4 : 3);
	return r1(o, K(i, hu(o, r)));
}
function eg(e) {
	return e ? e / $(e) : 0;
}
function tg(e, t, n, r, i, a) {
	var o = function(e, t, n) {
		var r = [];
		if (n) $(t[0]) !== 1 || $(t[1]) !== 1 ? r.push([t, [-1, -1]], [t, [-1, 1]], [t, [1, -1]], [t, [1, 1]]) : r.push([t, [e[0], -e[1]]], [t, [-e[0], e[1]]]), r.push([t, e]);
		else if (e[0] && e[1] || !e[0] && !e[1]) {
			var i = e[0] ? e : [1, 1];
			[1, -1].forEach(function(e) {
				[1, -1].forEach(function(n) {
					var a = [e * i[0], n * i[1]];
					(t[0] !== a[0] || t[1] !== a[1]) && r.push([t, a]);
				});
			});
		} else if (e[0]) {
			var a = $(t[0]) === 1 ? [1] : [1, -1];
			a.forEach(function(n) {
				r.push([[t[0], -1], [n * e[0], -1]], [[t[0], 0], [n * e[0], 0]], [[t[0], 1], [n * e[0], 1]]);
			});
		} else if (e[1]) {
			var a = $(t[1]) === 1 ? [1] : [1, -1];
			a.forEach(function(n) {
				r.push([[-1, t[1]], [-1, n * e[1]]], [[0, t[1]], [0, n * e[1]]], [[1, t[1]], [1, n * e[1]]]);
			});
		}
		return r;
	}(n, a.fixedDirection, r), s = sm(e, t, n, r), c = Y(Y([], J(function(e, t, n, r, i, a) {
		return n.map(function(n) {
			var o = J(n, 2), s = o[0], c = o[1], l = hu(t, s), u = hu(t, c), d = r ? function(e, t, n, r) {
				var i = function(e, t, n) {
					var r = pf(e), i = r.left, a = r.top, o = r.right, s = r.bottom, c = J(n, 2), l = c[0], u = c[1], d = J(K(n, t), 2), f = d[0], p = d[1];
					$(f) < pl && (f = 0), $(p) < pl && (p = 0);
					var m = p > 0, h = f > 0, g = {
						isBound: !1,
						offset: 0,
						pos: 0
					}, _ = {
						isBound: !1,
						offset: 0,
						pos: 0
					};
					if (f === 0 && p === 0) return {
						vertical: g,
						horizontal: _
					};
					if (f === 0) m ? s < u && (_.pos = s, _.offset = u - s) : a > u && (_.pos = a, _.offset = u - a);
					else if (p === 0) h ? o < l && (g.pos = o, g.offset = l - o) : i > l && (g.pos = i, g.offset = l - i);
					else {
						var v = p / f, y = n[1] - v * l, b = 0, x = 0, S = !1;
						h && o <= l ? (b = v * o + y, x = o, S = !0) : !h && l <= i && (b = v * i + y, x = i, S = !0), S && (b < a || b > s) && (S = !1), S || (m && s <= u ? (b = s, x = (b - y) / v, S = !0) : !m && u <= a && (b = a, x = (b - y) / v, S = !0)), S && (g.isBound = !0, g.pos = x, g.offset = l - x, _.isBound = !0, _.pos = b, _.offset = u - b);
					}
					return {
						vertical: g,
						horizontal: _
					};
				}(e, t, n), a = i.horizontal, o = i.vertical, s = r ? {
					horizontal: { isSnap: !1 },
					vertical: { isSnap: !1 }
				} : function(e, t, n) {
					var r = J(n, 2), i = r[0], a = r[1], o = J(t, 2), s = o[0], c = o[1], l = J(K(n, t), 2), u = l[0], d = l[1], f = d > 0, p = u > 0;
					u = i0(u), d = i0(d);
					var m = {
						isSnap: !1,
						offset: 0,
						pos: 0
					}, h = {
						isSnap: !1,
						offset: 0,
						pos: 0
					};
					if (u === 0 && d === 0) return {
						vertical: m,
						horizontal: h
					};
					var g = dp(e, u ? [i] : [], d ? [a] : [], [], [], void 0, void 0), _ = g.vertical, v = g.horizontal;
					_.posInfos.filter(function(e) {
						var t = e.pos;
						return p ? t >= s : t <= s;
					}), v.posInfos.filter(function(e) {
						var t = e.pos;
						return f ? t >= c : t <= c;
					}), _.isSnap = _.posInfos.length > 0, v.isSnap = v.posInfos.length > 0;
					var y = hp(_), b = y.isSnap, x = y.guideline, S = hp(v), C = S.isSnap, w = S.guideline, T = C ? w.pos[1] : 0, E = b ? x.pos[0] : 0;
					if (u === 0) C && (h.isSnap = !0, h.pos = w.pos[1], h.offset = a - h.pos);
					else if (d === 0) b && (m.isSnap = !0, m.pos = E, m.offset = i - E);
					else {
						var D = d / u, O = n[1] - D * i, k = 0, A = 0, j = !1;
						b ? (A = E, k = D * A + O, j = !0) : C && (k = T, A = (k - O) / D, j = !0), j && (m.isSnap = !0, m.pos = A, m.offset = i - A, h.isSnap = !0, h.pos = k, h.offset = a - k);
					}
					return {
						vertical: m,
						horizontal: h
					};
				}(e, t, n), c = s.horizontal, l = s.vertical, u = pm(a, c), d = pm(o, l), f = $(u), p = $(d);
				return {
					horizontal: {
						isBound: a.isBound,
						isSnap: c.isSnap,
						offset: u,
						dist: f
					},
					vertical: {
						isBound: o.isBound,
						isSnap: l.isSnap,
						offset: d,
						dist: p
					}
				};
			}(e, l, u, i) : dm(e, i, {
				vertical: [u[0]],
				horizontal: [u[1]]
			}), f = d.horizontal, p = f.offset, m = f.isBound, h = f.isSnap, g = d.vertical, _ = g.offset, v = g.isBound, y = g.isSnap, b = K(c, s);
			if (!_ && !p) return {
				isBound: v || m,
				isSnap: y || h,
				sign: b,
				offset: [0, 0]
			};
			var x = function(e, t, n, r) {
				var i = mr(e, t) / Math.PI * 180, a = n.vertical, o = a.isBound, s = a.isSnap, c = a.dist, l = n.horizontal, u = l.isBound, d = l.isSnap, f = l.dist, p = i % 180, m = p < 3 || p > 177, h = p > 87 && p < 93;
				return f < c && (o || s && !h && (!r || !m)) ? "vertical" : u || d && !m && (!r || !h) ? "horizontal" : "";
			}(l, u, d, r);
			if (!x) return {
				sign: b,
				isBound: !1,
				isSnap: !1,
				offset: [0, 0]
			};
			var S = x === "vertical", C = [0, 0];
			return C = !r && $(c[0]) === 1 && $(c[1]) === 1 && s[0] !== c[0] && s[1] !== c[1] ? fu({
				datas: a,
				distX: -_,
				distY: -p
			}) : lm(l, u, -(S ? _ : p), S, a).offset, C = C.map(function(e, t) {
				return e * (b[t] ? 2 / b[t] : 0);
			}), {
				sign: b,
				isBound: S ? v : m,
				isSnap: S ? y : h,
				offset: C
			};
		});
	}(e, t, o, r, i, a)), !1), J(om(e, s, a)), !1), l = em(c, 0), u = em(c, 1);
	return {
		width: {
			isBound: l.isBound,
			offset: l.offset[0]
		},
		height: {
			isBound: u.isBound,
			offset: u.offset[1]
		}
	};
}
function ng(e, t, n, r, i, a, o, s) {
	for (var c = i1(e.state), l = e.props.keepRatio, u = 0, d = 0, f = 0; f < 2; ++f) {
		var p = tg(e, t(u, d), i, l, o, s), m = p.width, h = p.height, g = m.isBound, _ = h.isBound, v = m.offset, y = h.offset;
		if (f === 1 && (g || (v = 0), _ || (y = 0)), f === 0 && o && !g && !_) return [0, 0];
		if (l) {
			var b = $(v) * (n ? 1 / n : 1), x = $(y) * (r ? 1 / r : 1);
			(g && _ ? b < x : _ || !g && b < x) ? v = n * y / r : y = r * v / n;
		}
		u += v, d += y;
	}
	if (!l && i[0] && i[1]) {
		var S = function(e, t, n, r, i) {
			var a = [-n[0], -n[1]], o = e.state, s = o.width, c = o.height, l = e.props.bounds, u = 1e400, d = 1e400;
			if (l) {
				var f = [[n[0], -n[1]], [-n[0], n[1]]], p = l.left, m = p === void 0 ? -1e400 : p, h = l.top, g = h === void 0 ? -1e400 : h, _ = l.right, v = _ === void 0 ? 1e400 : _, y = l.bottom, b = y === void 0 ? 1e400 : y;
				f.forEach(function(e) {
					var n = e[0] !== a[0], o = e[1] !== a[1], l = hu(t, e), f = mr(r, l) * 360 / Math.PI;
					if (o) {
						var p = l.slice();
						($(f - 360) < 2 || $(f - 180) < 2) && (p[1] = r[1]);
						var h = lm(r, p, (r[1] < l[1] ? b : g) - l[1], !1, i), _ = J(h.offset, 2)[1], y = h.isOutside;
						isNaN(_) || (d = c + (y ? 1 : -1) * $(_));
					}
					if (n) {
						var p = l.slice();
						($(f - 90) < 2 || $(f - 270) < 2) && (p[0] = r[0]);
						var x = lm(r, p, (r[0] < l[0] ? v : m) - l[0], !0, i), S = J(x.offset, 1)[0], C = x.isOutside;
						isNaN(S) || (u = s + (C ? 1 : -1) * $(S));
					}
				});
			}
			return {
				maxWidth: u,
				maxHeight: d
			};
		}(e, c, i, a, s), C = S.maxWidth, w = S.maxHeight, T = J(function(e, t, n, r, i, a, o, s, c) {
			var l = hu(t, o), u = dm(e, s, {
				vertical: [l[0]],
				horizontal: [l[1]]
			}), d = u.horizontal.offset, f = u.vertical.offset;
			if (G(f, fl) || G(d, fl)) {
				var p = J(fu({
					datas: c,
					distX: -f,
					distY: -d
				}), 2), m = p[0], h = p[1], g = Math.min(i || 1e400, n + o[0] * m), _ = Math.min(a || 1e400, r + o[1] * h);
				return [g - n, _ - r];
			}
			return [0, 0];
		}(e, t(u, d).map(function(e) {
			return e.map(function(e) {
				return G(e, fl);
			});
		}), n + u, r + d, C, w, i, o, s), 2), v = T[0], y = T[1];
		u += v, d += y;
	}
	return [u, d];
}
function rg(e) {
	return e < 0 && (e = e % 360 + 360), e %= 360;
}
function ig(e, t) {
	e = rg(e), t = rg(t);
	var n = rg(e - t);
	return Math.min(n, 360 - n);
}
function ag(e) {
	var t = [];
	return e.forEach(function(e) {
		e.guidelineInfos.forEach(function(n) {
			var r = n.guideline;
			ar(t, function(e) {
				return e.guideline === r;
			}) || (r.direction = "", t.push({
				guideline: r,
				posInfo: e
			}));
		});
	}), t.map(function(e) {
		var t = e.guideline, n = e.posInfo;
		return q(q({}, t), { direction: n.direction });
	});
}
function og(e, t, n, r, i, a) {
	var o = ff(pf(e, a), t, n), s = o.vertical, c = o.horizontal, l = rp();
	s.forEach(function(e) {
		e.isBound && (e.direction === "start" && (l.left = !0), e.direction === "end" && (l.right = !0), r.push({
			type: "bounds",
			pos: e.pos
		}));
	}), c.forEach(function(e) {
		e.isBound && (e.direction === "start" && (l.top = !0), e.direction === "end" && (l.bottom = !0), i.push({
			type: "bounds",
			pos: e.pos
		}));
	});
	var u = function(e) {
		var t = e.props.innerBounds, n = rp();
		if (!t) return {
			boundMap: n,
			vertical: [],
			horizontal: []
		};
		var r = e.getRect(), i = [
			r.pos1,
			r.pos2,
			r.pos3,
			r.pos4
		], a = hu(i, [0, 0]), o = t.left, s = t.top, c = t.width, l = t.height, u = [[o, s], [o, s + l]], d = [[o, s], [o + c, s]], f = [[o + c, s], [o + c, s + l]], p = [[o, s + l], [o + c, s + l]], m = sm(e, i, [0, 0], !1), h = [], g = [];
		return m.forEach(function(e) {
			var t = e.line, r = e.lineConstants, i = tm(a, t), m = i.horizontal, _ = i.vertical, v = am(t, r, d, _, 1, !0), y = am(t, r, p, _, 1, !0), b = am(t, r, u, m, 1, !0), x = am(t, r, f, m, 1, !0);
			v.isBound && !n.top && (h.push(s), n.top = !0), y.isBound && !n.bottom && (h.push(s + l), n.bottom = !0), b.isBound && !n.left && (g.push(o), n.left = !0), x.isBound && !n.right && (g.push(o + c), n.right = !0);
		}), {
			boundMap: n,
			horizontal: h,
			vertical: g
		};
	}(e), d = u.boundMap, f = u.vertical, p = u.horizontal;
	return f.forEach(function(e) {
		ir(r, function(t) {
			var n = t.type, r = t.pos;
			return n === "bounds" && r === e;
		}) >= 0 || r.push({
			type: "bounds",
			pos: e
		});
	}), p.forEach(function(e) {
		ir(i, function(t) {
			var n = t.type, r = t.pos;
			return n === "bounds" && r === e;
		}) >= 0 || i.push({
			type: "bounds",
			pos: e
		});
	}), {
		boundMap: l,
		innerBoundMap: d
	};
}
var sg = o0("", ["resizable", "scalable"]), cg = {
	name: "snappable",
	dragRelation: "strong",
	props: [
		"snappable",
		"snapContainer",
		"snapDirections",
		"elementSnapDirections",
		"snapGap",
		"snapGridWidth",
		"snapGridHeight",
		"isDisplaySnapDigit",
		"isDisplayInnerSnapDigit",
		"isDisplayGridGuidelines",
		"snapDigit",
		"snapThreshold",
		"snapRenderThreshold",
		"snapGridAll",
		sp,
		cp,
		lp,
		up,
		"horizontalGuidelines",
		"verticalGuidelines",
		"elementGuidelines",
		"bounds",
		"innerBounds",
		"snapDistFormat",
		"maxSnapElementGuidelineDistance",
		"maxSnapElementGapDistance"
	],
	events: ["snap", "bound"],
	css: [":host {\n--bounds-color: #d66;\n}\n.guideline {\npointer-events: none;\nz-index: 2;\n}\n.guideline.bounds {\nbackground: #d66;\nbackground: var(--bounds-color);\n}\n.guideline-group {\nposition: absolute;\ntop: 0;\nleft: 0;\n}\n.guideline-group .size-value {\nposition: absolute;\ncolor: #f55;\nfont-size: 12px;\nfont-size: calc(12px * var(--zoom));\nfont-weight: bold;\n}\n.guideline-group.horizontal .size-value {\ntransform-origin: 50% 100%;\ntransform: translateX(-50%);\nleft: 50%;\nbottom: 5px;\nbottom: calc(2px + 3px * var(--zoom));\n}\n.guideline-group.vertical .size-value {\ntransform-origin: 0% 50%;\ntop: 50%;\ntransform: translateY(-50%);\nleft: 5px;\nleft: calc(2px + 3px * var(--zoom));\n}\n.guideline.gap {\nbackground: #f55;\n}\n.size-value.gap {\ncolor: #f55;\n}\n"],
	render: function(e, t) {
		var n = e.state, r = n.top, i = n.left, a = n.pos1, o = n.pos2, s = n.pos3, c = n.pos4, l = n.snapRenderInfo, u = e.props.snapRenderThreshold, d = u === void 0 ? 1 : u;
		if (!l || !l.render || !ip(e, "")) return h0(e, "boundMap", rp(), function(e) {
			return JSON.stringify(e);
		}), h0(e, "innerBoundMap", rp(), function(e) {
			return JSON.stringify(e);
		}), [];
		n.guidelines = fh(e);
		var f = Math.min(a[0], o[0], s[0], c[0]), p = Math.min(a[1], o[1], s[1], c[1]), m = l.externalPoses || [], h = i1(e.state), g = [], _ = [], v = [], y = [], b = [], x = o_(h), S = x.width, C = x.height, w = x.top, T = x.left, E = x.bottom, D = x.right, O = {
			left: T,
			right: D,
			top: w,
			bottom: E,
			center: (T + D) / 2,
			middle: (w + E) / 2
		}, k = m.length > 0, A = k ? o_(m) : {};
		if (!l.request) {
			if (l.direction && b.push(function(e, t, n, r, i) {
				var a = [];
				n[0] && n[1] ? a = [
					n,
					[-n[0], n[1]],
					[n[0], -n[1]]
				] : !n[0] && !n[1] ? [
					[-1, -1],
					[1, -1],
					[1, 1],
					[-1, 1]
				].forEach(function(e, t, n) {
					var r = n[t + 1] || n[0];
					a.push(e), a.push([(e[0] + r[0]) / 2, (e[1] + r[1]) / 2]);
				}) : e.props.keepRatio ? a.push([-1, -1], [-1, 1], [1, -1], [1, 1], n) : (a.push.apply(a, Y([], J(function(e, t) {
					return pu(t).map(function(t) {
						return e[t];
					});
				}([
					[-1, -1],
					[1, -1],
					[-1, -1],
					[1, 1]
				], n)), !1)), a.length > 1 && a.push([(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2]));
				var o = a.map(function(e) {
					return hu(t, e);
				}), s = dp(e, o.map(function(e) {
					return e[0];
				}), o.map(function(e) {
					return e[1];
				}), a.map(function(e) {
					return pp(e[0]);
				}), a.map(function(e) {
					return pp(e[1]);
				}), r, i), c = pp(a.map(function(e) {
					return e[0];
				})[s.vertical.index]), l = pp(a.map(function(e) {
					return e[1];
				})[s.horizontal.index]);
				return {
					vertical: q(q({}, s.vertical), { direction: c }),
					horizontal: q(q({}, s.horizontal), { direction: l })
				};
			}(e, h, l.direction, d, d)), l.snap) {
				var j = o_(h);
				l.center && (j.middle = (j.top + j.bottom) / 2, j.center = (j.left + j.right) / 2), b.push(mp(e, j, d, d));
			}
			k && (l.center && (A.middle = (A.top + A.bottom) / 2, A.center = (A.left + A.right) / 2), b.push(mp(e, A, d, d))), b.forEach(function(e) {
				var t = e.vertical.posInfos, n = e.horizontal.posInfos;
				g.push.apply(g, Y([], J(t.filter(function(e) {
					return e.guidelineInfos.some(function(e) {
						return !e.guideline.hide;
					});
				}).map(function(e) {
					return {
						type: "snap",
						pos: e.pos
					};
				})), !1)), _.push.apply(_, Y([], J(n.filter(function(e) {
					return e.guidelineInfos.some(function(e) {
						return !e.guideline.hide;
					});
				}).map(function(e) {
					return {
						type: "snap",
						pos: e.pos
					};
				})), !1)), v.push.apply(v, Y([], J(ag(t)), !1)), y.push.apply(y, Y([], J(ag(n)), !1));
			});
		}
		var M = og(e, [T, D], [w, E], g, _), N = M.boundMap, P = M.innerBoundMap;
		k && og(e, [A.left, A.right], [A.top, A.bottom], g, _, l.externalBounds);
		var F = Y(Y([], J(v), !1), J(y), !1), I = F.filter(function(e) {
			return e.element && !e.gapRects;
		}), L = F.filter(function(e) {
			return e.gapRects;
		}).sort(function(e, t) {
			return e.gap - t.gap;
		});
		Q(e, "onSnap", {
			guidelines: F.filter(function(e) {
				return !e.element;
			}),
			elements: I,
			gaps: L
		}, !0);
		var R = h0(e, "boundMap", N, function(e) {
			return JSON.stringify(e);
		}, rp()), z = h0(e, "innerBoundMap", P, function(e) {
			return JSON.stringify(e);
		}, rp());
		return (N === R || P === z) && Q(e, "onBound", {
			bounds: N,
			innerBounds: P
		}, !0), Y(Y(Y(Y(Y(Y([], J(function(e, t, n, r, i) {
			var a = e.props.isDisplayInnerSnapDigit, o = [];
			return ["vertical", "horizontal"].forEach(function(s) {
				var c = t.filter(function(e) {
					return e.type === s;
				}), l = +(s === "vertical"), u = +!l, d = function(e, t, n, r) {
					var i = e === "vertical" ? 0 : 1, a = +(e === "vertical"), o = i ? tp : np, s = n[o.start], c = n[o.end];
					return h1(t, function(e) {
						return e.pos[i];
					}).map(function(t) {
						var n = [], l = [];
						return t.forEach(function(t) {
							var u, d, f = t.element, p = t.elementRect.rect;
							if (p[o.end] < s) n.push(t);
							else if (c < p[o.start]) l.push(t);
							else if (p[o.start] <= s && c <= p[o.end] && r) {
								var m = t.pos, h = {
									element: f,
									rect: q(q({}, p), (u = {}, u[o.end] = p[o.start], u))
								}, g = {
									element: f,
									rect: q(q({}, p), (d = {}, d[o.start] = p[o.end], d))
								}, _ = [0, 0], v = [0, 0];
								_[i] = m[i], _[a] = m[a], v[i] = m[i], v[a] = m[a] + t.size, n.push({
									type: e,
									pos: _,
									size: 0,
									elementRect: h,
									direction: "",
									elementDirection: "end"
								}), l.push({
									type: e,
									pos: v,
									size: 0,
									elementRect: g,
									direction: "",
									elementDirection: "start"
								});
							}
						}), n.sort(function(e, t) {
							return t.pos[a] - e.pos[a];
						}), l.sort(function(e, t) {
							return e.pos[a] - t.pos[a];
						}), {
							total: t,
							start: n,
							end: l,
							inner: []
						};
					});
				}(s, c, r, a), f = l ? np : tp, p = l ? tp : np, m = r[f.start], h = r[f.end];
				d.forEach(function(t) {
					var a = t.total, c = t.start, d = t.end, g = t.inner, _ = n[u] + a[0].pos[u] - r[p.start], v = r;
					c.forEach(function(t) {
						var r = t.elementRect.rect, a = v[f.start] - r[f.end];
						if (a > 0) {
							var c = [0, 0];
							c[l] = n[l] + v[f.start] - m - a, c[u] = _, o.push(dh(e, s, "dashed", o.length, a, c, t.className, i));
						}
						v = r;
					}), v = r, d.forEach(function(t) {
						var r = t.elementRect.rect, a = r[f.start] - v[f.end];
						if (a > 0) {
							var c = [0, 0];
							c[l] = n[l] + v[f.end] - m, c[u] = _, o.push(dh(e, s, "dashed", o.length, a, c, t.className, i));
						}
						v = r;
					}), g.forEach(function(t) {
						var r = t.elementRect.rect, a = m - r[f.start], c = r[f.end] - h, d = [0, 0], p = [0, 0];
						d[l] = n[l] - a, d[u] = _, p[l] = n[l] + h - m, p[u] = _, o.push(dh(e, s, "dashed", o.length, a, d, t.className, i)), o.push(dh(e, s, "dashed", o.length, c, p, t.className, i));
					});
				});
			}), o;
		}(e, I, [f, p], O, t)), !1), J(function(e, t, n, r, i) {
			var a = [];
			return ["horizontal", "vertical"].forEach(function(o) {
				var s = t.filter(function(e) {
					return e.type === o;
				}).slice(0, 1), c = o === "vertical" ? 0 : 1, l = +!c, u = c ? np : tp, d = c ? tp : np, f = r[u.start], p = r[u.end], m = r[d.start], h = r[d.end];
				s.forEach(function(t) {
					var r = t.gap, o = t.gapRects, s = Math.max.apply(Math, Y([m], J(o.map(function(e) {
						return e.rect[d.start];
					})), !1)), g = Math.min.apply(Math, Y([h], J(o.map(function(e) {
						return e.rect[d.end];
					})), !1)), _ = (s + g) / 2;
					s !== g && _ !== (m + h) / 2 && o.forEach(function(t) {
						var o = t.rect, s = t.className, d = [n[0], n[1]];
						if (o[u.end] < f) d[c] += o[u.end] - f;
						else if (p < o[u.start]) d[c] += o[u.start] - f - r;
						else return;
						d[l] += _ - m, a.push(dh(e, c ? "vertical" : "horizontal", "gap", a.length, r, d, s, i));
					});
				});
			}), a;
		}(e, L, [f, p], O, t)), !1), J(uh(e, "horizontal", y, [i, r], O, t)), !1), J(uh(e, "vertical", v, [i, r], O, t)), !1), J(lh(e, "horizontal", _, f, r, S, 0, t)), !1), J(lh(e, "vertical", g, p, i, C, 1, t)), !1);
	},
	dragStart: function(e, t) {
		e.state.snapRenderInfo = {
			request: t.isRequest,
			snap: !0,
			center: !0
		}, gh(e);
	},
	drag: function(e) {
		var t = e.state;
		gh(e) || (t.guidelines = fh(e)), t.snapRenderInfo && (t.snapRenderInfo.render = !0);
	},
	pinchStart: function(e) {
		this.unset(e);
	},
	dragEnd: function(e) {
		this.unset(e);
	},
	dragControlCondition: function(e, t) {
		if (sg(e, t) || oh(e, t)) return !0;
		if (!t.isRequest && t.inputEvent) return ei(t.inputEvent.target, X("snap-control"));
	},
	dragControlStart: function(e) {
		e.state.snapRenderInfo = null, gh(e);
	},
	dragControl: function(e) {
		this.drag(e);
	},
	dragControlEnd: function(e) {
		this.unset(e);
	},
	dragGroupStart: function(e, t) {
		this.dragStart(e, t);
	},
	dragGroup: function(e) {
		this.drag(e);
	},
	dragGroupEnd: function(e) {
		this.unset(e);
	},
	dragGroupControlStart: function(e) {
		e.state.snapRenderInfo = null, gh(e);
	},
	dragGroupControl: function(e) {
		this.drag(e);
	},
	dragGroupControlEnd: function(e) {
		this.unset(e);
	},
	unset: function(e) {
		var t = e.state;
		t.enableSnap = !1, t.guidelines = [], t.snapRenderInfo = null, t.elementRects = [];
	}
};
function X() {
	var e = [...arguments];
	return ut.apply(void 0, Y([ll], J(e), !1));
}
function lg(e) {
	e();
}
function ug(e) {
	return !e || e === "none" ? [
		1,
		0,
		0,
		1,
		0,
		0
	] : cn(e) ? e : no(e);
}
function dg(e, t, n) {
	return ta(t, _a(n, t), e, _a(n.map(function(e) {
		return -e;
	}), t));
}
function fg(e) {
	return e ? e.split(" ") : ["0", "0"];
}
function pg(e) {
	var t = _d(e)("transform");
	if (t && t !== "none") return t;
	if ("transform" in e) {
		var n = e.transform.baseVal;
		if (!n) return "";
		var r = n.length;
		if (!r) return "";
		for (var i = [], a = function(e) {
			var t = n[e].matrix;
			i.push(`matrix(${[
				"a",
				"b",
				"c",
				"d",
				"e",
				"f"
			].map(function(e) {
				return t[e];
			}).join(", ")})`);
		}, o = 0; o < r; ++o) a(o);
		return i.join(" ");
	}
	return "";
}
function mg(e, t, n, r, i) {
	var a = oi(e) || si(e), o = !1, s, c;
	if (!e || n) s = e;
	else {
		var l = e?.assignedSlot?.parentElement, u = e.parentElement;
		l ? (o = !0, c = u, s = l) : s = u;
	}
	for (var d = !1, f = e === t || s === t, p = "relative", m = 1, h = parseFloat(i?.("zoom")) || 1, g = i?.("position"); s && s !== a;) {
		t === s && (f = !0);
		var _ = _d(s), v = s.tagName.toLowerCase(), y = pg(s), b = _("willChange"), x = parseFloat(_("zoom")) || 1;
		if (p = _("position"), r && x !== 1) {
			m = x;
			break;
		}
		if (!n && r && h !== 1 && g && g !== "absolute" || v === "svg" || v === "foreignobject" || p !== "static" || y && y !== "none" || b === "transform") break;
		var S = e?.assignedSlot?.parentNode, C = s.parentNode;
		S && (o = !0, c = C);
		var w = C;
		if (w && w.nodeType === 11) {
			s = w.host, d = !0, p = _d(s)("position");
			break;
		}
		s = w, p = "relative";
	}
	return {
		offsetZoom: m,
		hasSlot: o,
		parentSlotElement: c,
		isCustomElement: d,
		isStatic: p === "static",
		isEnd: f || !s || s === a,
		offsetParent: s || a
	};
}
function hg(e, t) {
	var n, r = e.tagName.toLowerCase(), i = e.offsetLeft, a = e.offsetTop, o = _d(e), s = sn(i), c = !s, l, u;
	return !c && (r !== "svg" || e.ownerSVGElement) ? (l = el ? function(e) {
		return function(e) {
			return fg(e.transformOrigin);
		}(d1(e, ":before")).map(function(t, n) {
			var r = nr(t);
			return r.value * function(e, t, n) {
				return t === "%" ? n_(e.ownerSVGElement)[n ? "width" : "height"] / 100 : 1;
			}(e, r.unit, n === 0);
		});
	}(e) : fg(o("transformOrigin")).map(function(e) {
		return parseFloat(e);
	}), u = l.slice(), c = !0, r === "svg" ? a = i = 0 : (n = J(function(e, t, n) {
		var r = e.tagName.toLowerCase();
		if (!e.getBBox || !n && r === "g") return [
			0,
			0,
			0,
			0
		];
		var i = _d(e)("transform-box") === "fill-box", a = e.getBBox(), o = n_(e.ownerSVGElement), s = a.x, c = a.y;
		r === "foreignobject" && !s && !c && (s = parseFloat(e.getAttribute("x")) || 0, c = parseFloat(e.getAttribute("y")) || 0);
		var l = s - o.x, u = c - o.y;
		return [
			l,
			u,
			i ? t[0] : t[0] - l,
			i ? t[1] : t[1] - u
		];
	}(e, l, e === t && t.tagName.toLowerCase() === "g"), 4), i = n[0], a = n[1], l[0] = n[2], l[1] = n[3])) : (l = fg(o("transformOrigin")).map(function(e) {
		return parseFloat(e);
	}), u = l.slice()), {
		tagName: r,
		isSVG: s,
		hasOffset: c,
		offset: [i || 0, a || 0],
		origin: l,
		targetOrigin: u
	};
}
function gg(e, t) {
	var n = _d(e), r = _d(si(e)), i = r("position");
	if (!t && (!i || i === "static")) return [0, 0];
	var a = parseInt(r("marginLeft"), 10), o = parseInt(r("marginTop"), 10);
	return n("position") === "absolute" && ((n("top") !== "auto" || n("bottom") !== "auto") && (o = 0), n("left") !== "auto" || n("right") !== "auto") && (a = 0), [a, o];
}
function _g(e) {
	e.forEach(function(e) {
		var t = e.matrix;
		t && (e.matrix = ea(t, 3, 4));
	});
}
function e_(e) {
	for (var t = e.parentElement, n = !1, r = si(e); t;) {
		var i = d1(t).transform;
		if (i && i !== "none") {
			n = !0;
			break;
		}
		if (t === r) break;
		t = t.parentElement;
	}
	return {
		fixedContainer: t || r,
		hasTransform: n
	};
}
function t_(e, t) {
	return t === void 0 && (t = e.length > 9), `${t ? "matrix3d" : "matrix"}(${aa(e, !t).join(",")})`;
}
function n_(e) {
	var t = e.clientWidth, n = e.clientHeight;
	if (!e) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0,
		clientWidth: t,
		clientHeight: n
	};
	var r = e.viewBox, i = r && r.baseVal || {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	return {
		x: i.x,
		y: i.y,
		width: i.width || t,
		height: i.height || n,
		clientWidth: t,
		clientHeight: n
	};
}
function r_(e, t) {
	var n, r = n_(e), i = r.width, a = r.height, o = r.clientWidth, s = r.clientHeight, c = o / i, l = s / a, u = e.preserveAspectRatio.baseVal, d = u.align, f = u.meetOrSlice, p = [0, 0], m = [c, l], h = [0, 0];
	if (d !== 1) {
		var g = (d - 2) % 3, _ = Math.floor((d - 2) / 3);
		p[0] = i * g / 2, p[1] = a * _ / 2;
		var v = f === 2 ? Math.max(l, c) : Math.min(c, l);
		m[0] = v, m[1] = v, h[0] = (o - i) / 2 * g, h[1] = (s - a) / 2 * _;
	}
	var y = ga(m, t);
	return n = J(h, 2), y[t * (t - 1)] = n[0], y[t * (t - 1) + 1] = n[1], dg(y, t, p);
}
function i_(e, t, n) {
	return oa(e, _i(t, n), n);
}
function a_(e, t, n, r) {
	return [
		[0, 0],
		[t, 0],
		[0, n],
		[t, n]
	].map(function(t) {
		return i_(e, t, r);
	});
}
function o_(e) {
	var t = e.map(function(e) {
		return e[0];
	}), n = e.map(function(e) {
		return e[1];
	}), r = Math.min.apply(Math, Y([], J(t), !1)), i = Math.min.apply(Math, Y([], J(n), !1)), a = Math.max.apply(Math, Y([], J(t), !1)), o = Math.max.apply(Math, Y([], J(n), !1));
	return {
		left: r,
		top: i,
		right: a,
		bottom: o,
		width: a - r,
		height: o - i
	};
}
function s_(e, t, n, r) {
	return o_(a_(e, t, n, r));
}
function c_(e) {
	return Math.sqrt(e[0] * e[0] + e[1] * e[1]);
}
function l_(e, t) {
	return c_([t[0] - e[0], t[1] - e[1]]);
}
function u_(e, t, n, r) {
	n === void 0 && (n = 1), r === void 0 && (r = mr(e, t));
	var i = l_(e, t);
	return {
		transform: `translateY(-50%) translate(${e[0]}px, ${e[1]}px) rotate(${r}rad) scaleY(${n})`,
		width: `${i}px`
	};
}
function d_(e, t) {
	var n = [...arguments].slice(2), r = n.length;
	return { transform: `translateZ(0px) translate(${n.reduce(function(e, t) {
		return e + t[0];
	}, 0) / r}px, ${n.reduce(function(e, t) {
		return e + t[1];
	}, 0) / r}px) rotate(${e}rad) scale(${t})` };
}
function f_(e, t) {
	var n = e[t];
	return cn(n) ? q(q({}, e), n) : e;
}
function p_(e) {
	var t = e && !sn(e.offsetWidth), n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 1e400, h = 1e400, g = 1e400, _ = 1e400, v = 0, y = 0, b = !1;
	if (e) {
		if (!t && e.ownerSVGElement) {
			var x = e.getBBox();
			b = !0, n = x.width, r = x.height, o = n, s = r, c = n, l = r, i = n, a = r;
		} else {
			var S = _d(e), C = e.style, w = S("boxSizing") === "border-box", T = parseFloat(S("borderLeftWidth")) || 0, E = parseFloat(S("borderRightWidth")) || 0, D = parseFloat(S("borderTopWidth")) || 0, O = parseFloat(S("borderBottomWidth")) || 0, k = parseFloat(S("paddingLeft")) || 0, A = parseFloat(S("paddingRight")) || 0, j = parseFloat(S("paddingTop")) || 0, M = parseFloat(S("paddingBottom")) || 0, N = k + A, P = j + M, F = T + E, I = D + O, L = N + F, R = P + I, z = S("position"), ee = 0, te = 0;
			if ("clientLeft" in e) {
				var B = null;
				if (B = z === "absolute" ? mg(e, si(e)).offsetParent : e.parentElement) {
					var ne = _d(B);
					ee = parseFloat(ne("width")), te = parseFloat(ne("height"));
				}
			}
			u = Math.max(N, lr(S("minWidth"), ee) || 0), d = Math.max(P, lr(S("minHeight"), te) || 0), m = lr(S("maxWidth"), ee), h = lr(S("maxHeight"), te), isNaN(m) && (m = 1e400), isNaN(h) && (h = 1e400), v = lr(C.width, 0) || 0, y = lr(C.height, 0) || 0, o = parseFloat(S("width")) || 0, s = parseFloat(S("height")) || 0, c = $(o - v) < 1 ? ur(u, v || o, m) : o, l = $(s - y) < 1 ? ur(d, y || s, h) : s, n = c, r = l, i = c, a = l, w ? (g = m, _ = h, f = u, p = d, c = n - L, l = r - R) : (g = m + L, _ = h + R, f = u + L, p = d + R, n = c + L, r = l + R), i = c + N, a = l + P;
		}
	}
	return {
		svg: b,
		offsetWidth: n,
		offsetHeight: r,
		clientWidth: i,
		clientHeight: a,
		contentWidth: c,
		contentHeight: l,
		inlineCSSWidth: v,
		inlineCSSHeight: y,
		cssWidth: o,
		cssHeight: s,
		minWidth: u,
		minHeight: d,
		maxWidth: m,
		maxHeight: h,
		minOffsetWidth: f,
		minOffsetHeight: p,
		maxOffsetWidth: g,
		maxOffsetHeight: _
	};
}
function m_(e, t) {
	return mr(t > 0 ? e[0] : e[1], t > 0 ? e[1] : e[0]);
}
function h_() {
	return {
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		right: 0,
		bottom: 0,
		clientLeft: 0,
		clientTop: 0,
		clientWidth: 0,
		clientHeight: 0,
		scrollWidth: 0,
		scrollHeight: 0
	};
}
function g_(e, t) {
	var n = e === si(e) || e === oi(e), r = {
		clientLeft: e.clientLeft,
		clientTop: e.clientTop,
		clientWidth: e.clientWidth,
		clientHeight: e.clientHeight,
		scrollWidth: e.scrollWidth,
		scrollHeight: e.scrollHeight,
		overflow: !1
	};
	return n && (r.clientHeight = Math.max(t.height, r.clientHeight), r.scrollHeight = Math.max(t.height, r.scrollHeight)), r.overflow = _d(e)("overflow") !== "visible", q(q({}, t), r);
}
function __(e, t, n, r) {
	var i = e.left, a = e.right, o = e.top, s = e.bottom, c = t.top, l = t.left, u = {
		left: l + i,
		top: c + o,
		right: l + a,
		bottom: c + s,
		width: a - i,
		height: s - o
	};
	return n && r ? g_(n, u) : u;
}
function e1(e, t) {
	var n = 0, r = 0, i = 0, a = 0;
	if (e) {
		var o = e.getBoundingClientRect();
		n = o.left, r = o.top, i = o.width, a = o.height;
	}
	var s = {
		left: n,
		top: r,
		width: i,
		height: a,
		right: n + i,
		bottom: r + a
	};
	return e && t ? g_(e, s) : s;
}
function t1(e, t, n, r) {
	return e || (t ? [0, 0] : n1(n.target, r));
}
function n1(e, t) {
	if (e) {
		var n = e.getAttribute("data-rotation") || "", r = e.getAttribute("data-direction");
		if (t.deg = n, r) {
			var i = [0, 0];
			return r.indexOf("w") > -1 && (i[0] = -1), r.indexOf("e") > -1 && (i[0] = 1), r.indexOf("n") > -1 && (i[1] = -1), r.indexOf("s") > -1 && (i[1] = 1), i;
		}
	}
}
function r1(e, t) {
	return [
		ra(t, e[0]),
		ra(t, e[1]),
		ra(t, e[2]),
		ra(t, e[3])
	];
}
function i1(e) {
	var t = e.left, n = e.top;
	return r1([
		e.pos1,
		e.pos2,
		e.pos3,
		e.pos4
	], [t, n]);
}
function a1(e, t) {
	e[t ? "controlAbles" : "targetAbles"].forEach(function(t) {
		t.unset && t.unset(e);
	});
}
function o1(e, t) {
	var n = t ? "controlGesto" : "targetGesto", r = e[n];
	r?.isIdle() === !1 && a1(e, t), r?.unset(), e[n] = null;
}
function s1(e, t) {
	if (t) {
		var n = rd(t);
		n.nextStyle = q(q({}, n.nextStyle), e);
	}
	return {
		style: e,
		cssText: cr(e).map(function(t) {
			return `${function(e, t) {
				return t === void 0 && (t = "-"), e.replace(/([a-z])([A-Z])/g, function(e, n, r) {
					return "" + n + t + r.toLowerCase();
				});
			}(t, "-")}: ${e[t]};`;
		}).join("")
	};
}
function c1(e, t, n) {
	var r = t.afterTransform || t.transform;
	return q(q({}, s1(q(q(q({}, e.style), t.style), { transform: r }), n)), {
		afterTransform: r,
		transform: e.transform
	});
}
function Z(e, t, n, r) {
	var i = t.datas;
	i.datas ||= {};
	var a = q(q({}, n), {
		target: e.state.target,
		clientX: t.clientX,
		clientY: t.clientY,
		inputEvent: t.inputEvent,
		currentTarget: e,
		moveable: e,
		datas: i.datas,
		isRequest: t.isRequest,
		isRequestChild: t.isRequestChild,
		isFirstDrag: !!t.isFirstDrag,
		isTrusted: t.isTrusted !== !1,
		stopAble: function() {
			i.isEventStart = !1;
		},
		stopDrag: function() {
			var e;
			(e = t.stop) == null || e.call(t);
		}
	});
	return i.isStartEvent ? r || (i.lastEvent = a) : i.isStartEvent = !0, a;
}
function l1(e, t, n) {
	var r = t.datas, i = "isDrag" in n ? n.isDrag : t.isDrag;
	return r.datas ||= {}, q(q({ isDrag: i }, n), {
		moveable: e,
		target: e.state.target,
		clientX: t.clientX,
		clientY: t.clientY,
		inputEvent: t.inputEvent,
		currentTarget: e,
		lastEvent: r.lastEvent,
		isDouble: t.isDouble,
		datas: r.datas,
		isFirstDrag: !!t.isFirstDrag
	});
}
function u1(e, t, n) {
	e._emitter.on(t, n);
}
function Q(e, t, n, r, i) {
	return e.triggerEvent(t, n, r, i);
}
function d1(e, t) {
	return ci(e).getComputedStyle(e, t);
}
function f1(e, t, n) {
	var r = {}, i = {};
	return e.filter(function(e) {
		var a = e.name;
		if (r[a] || !t.some(function(t) {
			return e[t];
		})) return !1;
		if (!n && e.ableGroup) {
			if (i[e.ableGroup]) return !1;
			i[e.ableGroup] = !0;
		}
		return r[a] = !0, !0;
	});
}
function p1(e, t) {
	return e === t || e == null && t == null;
}
function m1() {
	for (var e = [...arguments], t = e.length - 1, n = 0; n < t; ++n) {
		var r = e[n];
		if (!sn(r)) return r;
	}
	return e[t];
}
function h1(e, t) {
	var n = [], r = [];
	return e.forEach(function(i, a) {
		var o = t(i, a, e), s = r.indexOf(o), c = n[s] || [];
		s === -1 && (r.push(o), n.push(c)), c.push(i);
	}), n;
}
function g1(e) {
	return e.reduce(function(e, t) {
		return e.concat(t);
	}, []);
}
function _1() {
	var e = [...arguments];
	return e.sort(function(e, t) {
		return $(t) - $(e);
	}), e[0];
}
function e0(e, t, n) {
	return oa(hi(e, n), _i(t, n), n);
}
function t0(e, t) {
	var n, r = e.is3d, i = e.rootMatrix, a = r ? 4 : 3;
	return n = J(e0(i, [t.distX, t.distY], a), 2), t.distX = n[0], t.distY = n[1], t;
}
function n0(e, t, n, r) {
	if (!n[0] && !n[1]) return t;
	var i = i_(e, [eg(n[0] || 1), 0], r), a = i_(e, [0, eg(n[1] || 1)], r);
	return ra(t, i_(e, [n[0] / c_(i), n[1] / c_(a)], r));
}
function r0(e, t, n) {
	return n ? `${e / t * 100}%` : `${e}px`;
}
function i0(e) {
	return $(e) <= pl ? 0 : e;
}
function a0(e) {
	return function(t) {
		if (!t.isDragging(e)) return "";
		var n = function(e, t) {
			var n = e.targetGesto, r = e.controlGesto, i;
			return n?.isFlag() && (i = n.getEventData()[t]), !i && r?.isFlag() && (i = r.getEventData()[t]), i || {};
		}(t, e).deg;
		return n ? X(`view-control-rotation${n}`) : "";
	};
}
function o0(e, t) {
	return t === void 0 && (t = [e]), function(n, r) {
		if (r.isRequest) return t.some(function(e) {
			return r.requestAble === e;
		}) ? r.parentDirection : !1;
		var i = r.inputEvent.target;
		return ei(i, X("direction")) && (!e || ei(i, X(e)));
	};
}
function s0(e, t) {
	return e ? ui(e) ? e : un(e) ? t ? document.querySelector(e) : e : fn(e) ? e() : li(e) ? e : "current" in e ? e.current : e : null;
}
function c0(e, t) {
	return e ? (e && cn(e) && !ui(e) && (ln(e) || "length" in e) ? [].slice.call(e) : [e]).reduce(function(e, n) {
		return un(n) && t ? Y(Y([], J(e), !1), J([].slice.call(document.querySelectorAll(n))), !1) : (ln(n) ? e.push(c0(n, t)) : e.push(s0(n, t)), e);
	}, []) : [];
}
function l0(e, t) {
	var n = e.rootMatrix, r = e.is3d, i = hi(n, r ? 4 : 3);
	return r || (i = ea(i, 3, 4)), i[12] = 0, i[13] = 0, i[14] = 0, function(e, t) {
		var n = oa(e, [
			t[0],
			t[1] || 0,
			t[2] || 0,
			1
		], 4), r = n[3] || 1;
		return [
			n[0] / r,
			n[1] / r,
			n[2] / r
		];
	}(i, t);
}
function u0(e, t, n, r, i) {
	var a = J(e, 2), o = a[0], s = a[1], c = 0, l = 0;
	if (i && o && s) {
		var u = mr([0, 0], t), d = mr([0, 0], r), f = c_(t), p = Math.cos(u - d) * f;
		if (!r[0]) l = p, c = l * n;
		else if (!r[1]) c = p, l = c / n;
		else {
			var m = r[0] * o, h = r[1] * s, g = Math.atan2(m + t[0], h + t[1]), _ = Math.atan2(m, h);
			g < 0 && (g += Math.PI * 2), _ < 0 && (_ += Math.PI * 2);
			var v = 0;
			$(g - _) < Math.PI / 2 || $(g - _) > Math.PI / 2 * 3 || (_ += Math.PI), (v = g - _) > Math.PI * 2 ? v -= Math.PI * 2 : v > Math.PI ? v = 2 * Math.PI - v : v < -Math.PI && (v = -2 * Math.PI - v);
			var y = c_([m + t[0], h + t[1]]) * Math.cos(v);
			c = y * Math.sin(_) - m, l = y * Math.cos(_) - h, r[0] < 0 && (c *= -1), r[1] < 0 && (l *= -1);
		}
	} else c = r[0] * t[0], l = r[1] * t[1];
	return [c, l];
}
function d0(e, t, n, r) {
	var i, a = n.ratio, o = n.startOffsetWidth, s = n.startOffsetHeight, c = 0, l = 0, u = r.distX, d = r.distY, f = r.pinchScale, p = r.parentDistance, m = r.parentDist, h = r.parentScale, g = n.fixedDirection, _ = [0, 1].map(function(t) {
		return $(e[t] - g[t]);
	}), v = [0, 1].map(function(e) {
		var t = _[e];
		return t !== 0 && (t = 2 / t), t;
	});
	if (m) c = m[0], l = m[1], t && (c ? l ||= c / a : c = l * a);
	else if (dn(f)) c = (f - 1) * o, l = (f - 1) * s;
	else if (h) c = (h[0] - 1) * o, l = (h[1] - 1) * s;
	else if (p) {
		var y = o * _[0], b = s * _[1], x = c_([y, b]);
		c = p / x * y * v[0], l = p / x * b * v[1];
	} else {
		var S = fu({
			datas: n,
			distX: u,
			distY: d
		});
		S = v.map(function(e, t) {
			return S[t] * e;
		}), i = J(u0([o, s], S, a, e, t), 2), c = i[0], l = i[1];
	}
	return {
		distWidth: c,
		distHeight: l
	};
}
function f0(e, t) {
	if (t) {
		if (e === "left") return {
			x: "0%",
			y: "50%"
		};
		if (e === "top" || e === "center") return {
			x: "50%",
			y: "50%"
		};
		if (e === "right") return {
			x: "100%",
			y: "50%"
		};
		if (e === "bottom") return {
			x: "50%",
			y: "100%"
		};
		var n = J(e.split(" "), 2), r = n[0], i = n[1], a = f0(r || ""), o = f0(i || ""), s = q(q({}, a), o), c = {
			x: "50%",
			y: "50%"
		};
		return s.x && (c.x = s.x), s.y && (c.y = s.y), s.value && (s.x && !s.y && (c.y = s.value), !s.x && s.y && (c.x = s.value)), c;
	}
	return e === "left" ? { x: "0%" } : e === "right" ? { x: "100%" } : e === "top" ? { y: "0%" } : e === "bottom" ? { y: "100%" } : e ? e === "center" ? { value: "50%" } : { value: e } : {};
}
function p0(e, t, n) {
	var r = f0(e, !0), i = r.x, a = r.y;
	return [lr(i, t) || 0, lr(a, n) || 0];
}
function m0(e, t) {
	return e.length === t.length && e.every(function(e, n) {
		var r = t[n], i = ln(e), a = ln(r);
		return i && a ? m0(e, r) : !i && !a && e === r;
	});
}
function h0(e, t, n, r, i) {
	var a = e._store, o = a[t];
	if (!(t in a)) {
		if (i != null) a[t] = i, o = i;
		else return a[t] = n, n;
	}
	return o === n || r(o) === r(n) ? o : (a[t] = n, n);
}
function g0(e) {
	return e >= 0 ? 1 : -1;
}
function $(e) {
	return Math.abs(e);
}
function _0(e, t) {
	return function(e) {
		for (var t = [], n = 0; n < e; ++n) t.push(n);
		return t;
	}(e).map(function(e) {
		return t(e);
	});
}
function ev(e) {
	return dn(e) ? {
		top: e,
		left: e,
		right: e,
		bottom: e
	} : {
		left: e.left || 0,
		top: e.top || 0,
		right: e.right || 0,
		bottom: e.bottom || 0
	};
}
var tv = pc("pinchable", {
	props: ["pinchable"],
	events: [
		"pinchStart",
		"pinch",
		"pinchEnd",
		"pinchGroupStart",
		"pinchGroup",
		"pinchGroupEnd"
	],
	dragStart: function() {
		return !0;
	},
	pinchStart: function(e, t) {
		var n = t.datas, r = t.targets, i = t.angle, a = t.originalDatas, o = e.props, s = o.pinchable, c = o.ables;
		if (!s) return !1;
		var l = `onPinch${r ? "Group" : ""}Start`, u = `drag${r ? "Group" : ""}ControlStart`, d = (s === !0 ? e.controlAbles : c.filter(function(e) {
			return s.indexOf(e.name) > -1;
		})).filter(function(e) {
			return e.canPinch && e[u];
		}), f = Z(e, t, {});
		r && (f.targets = r), n.isPinch = Q(e, l, f) !== !1, n.ables = d;
		var p = n.isPinch;
		return p ? (d.forEach(function(n) {
			if (a[n.name] = a[n.name] || {}, n[u]) {
				var r = q(q({}, t), {
					datas: a[n.name],
					parentRotate: i,
					isPinch: !0
				});
				n[u](e, r);
			}
		}), e.state.snapRenderInfo = {
			request: t.isRequest,
			direction: [0, 0]
		}, p) : !1;
	},
	pinch: function(e, t) {
		var n = t.datas, r = t.scale, i = t.distance, a = t.originalDatas, o = t.inputEvent, s = t.targets, c = t.angle;
		if (n.isPinch) {
			var l = i * (1 - 1 / r), u = Z(e, t, {});
			s && (u.targets = s), Q(e, `onPinch${s ? "Group" : ""}`, u);
			var d = n.ables, f = `drag${s ? "Group" : ""}Control`;
			return d.forEach(function(n) {
				n[f] && n[f](e, q(q({}, t), {
					datas: a[n.name],
					inputEvent: o,
					resolveMatrix: !0,
					pinchScale: r,
					parentDistance: l,
					parentRotate: c,
					isPinch: !0
				}));
			}), u;
		}
	},
	pinchEnd: function(e, t) {
		var n = t.datas, r = t.isPinch, i = t.inputEvent, a = t.targets, o = t.originalDatas;
		if (n.isPinch) {
			var s = `onPinch${a ? "Group" : ""}End`, c = l1(e, t, { isDrag: r });
			a && (c.targets = a), Q(e, s, c);
			var l = n.ables, u = `drag${a ? "Group" : ""}ControlEnd`;
			return l.forEach(function(n) {
				n[u] && n[u](e, q(q({}, t), {
					isDrag: r,
					datas: o[n.name],
					inputEvent: i,
					isPinch: !0
				}));
			}), r;
		}
	},
	pinchGroupStart: function(e, t) {
		return this.pinchStart(e, q(q({}, t), { targets: e.props.targets }));
	},
	pinchGroup: function(e, t) {
		return this.pinch(e, q(q({}, t), { targets: e.props.targets }));
	},
	pinchGroupEnd: function(e, t) {
		return this.pinchEnd(e, q(q({}, t), { targets: e.props.targets }));
	}
}), nv = o0("scalable"), rv = {
	name: "scalable",
	ableGroup: "size",
	canPinch: !0,
	props: [
		"scalable",
		"throttleScale",
		"renderDirections",
		"keepRatio",
		"edge",
		"displayAroundControls"
	],
	events: [
		"scaleStart",
		"beforeScale",
		"scale",
		"scaleEnd",
		"scaleGroupStart",
		"beforeScaleGroup",
		"scaleGroup",
		"scaleGroupEnd"
	],
	render: lf("scalable"),
	dragControlCondition: nv,
	viewClassName: a0("scalable"),
	dragControlStart: function(e, t) {
		var n = t.datas, r = t.isPinch, i = t.inputEvent, a = t1(t.parentDirection, r, i, n), o = e.state, s = o.width, c = o.height, l = o.targetTransform, u = o.target, d = o.pos1, f = o.pos2, p = o.pos4;
		if (!a || !u) return !1;
		r || su(e, t), n.datas = {}, n.transform = l, n.prevDist = [1, 1], n.direction = a, n.startOffsetWidth = s, n.startOffsetHeight = c, n.startValue = [1, 1];
		var m = !a[0] && !a[1] || a[0] || !a[1];
		function h(e) {
			n.ratio = e && isFinite(e) ? e : 0;
		}
		function g(e) {
			var t = hm(n.startPositions, e);
			n.fixedDirection = t.fixedDirection, n.fixedPosition = t.fixedPosition, n.fixedOffset = t.fixedOffset;
		}
		ed(e, t, "scale"), n.isWidth = m, n.startPositions = i1(e.state), n.setFixedDirection = g, h(gr(d, f) / gr(f, p)), g([-a[0], -a[1]]);
		var _ = function(e) {
			n.minScaleSize = e;
		}, v = function(e) {
			n.maxScaleSize = e;
		};
		_([-1e400, -1e400]), v([1e400, 1e400]);
		var y = Z(e, t, q(q({
			direction: a,
			set: function(e) {
				n.startValue = e;
			},
			setRatio: h,
			setFixedDirection: g,
			setMinScaleSize: _,
			setMaxScaleSize: v
		}, _u(e, t)), { dragStart: mm.dragStart(e, new iu().dragStart([0, 0], t)) })), b = Q(e, "onScaleStart", y);
		return n.startFixedDirection = n.fixedDirection, b !== !1 && (n.isScale = !0, e.state.snapRenderInfo = {
			request: t.isRequest,
			direction: a
		}), n.isScale ? y : !1;
	},
	dragControl: function(e, t) {
		cu(e, t, "scale");
		var n = t.datas, r = t.parentKeepRatio, i = t.parentFlag, a = t.isPinch, o = t.dragClient, s = t.isRequest, c = t.useSnap, l = t.resolveMatrix, u = n.prevDist, d = n.direction, f = n.startOffsetWidth, p = n.startOffsetHeight, m = n.isScale, h = n.startValue, g = n.isWidth, _ = n.ratio;
		if (!m) return !1;
		var v = e.props, y = v.throttleScale, b = v.parentMoveable, x = d;
		!d[0] && !d[1] && (x = [1, 1]);
		var S = _ && (r ?? v.keepRatio) || !1, C = e.state, w = [h[0], h[1]];
		function T() {
			var e = d0(x, S, n, t), r = e.distWidth, i = e.distHeight, a = f ? (f + r) / f : 1, o = p ? (p + i) / p : 1;
			h[0] || (w[0] = r / f), h[1] || (w[1] = i / p);
			var s = (x[0] || S ? a : 1) * w[0], c = (x[1] || S ? o : 1) * w[1];
			return s === 0 && (s = g0(u[0]) * ml), c === 0 && (c = g0(u[1]) * ml), [s, c];
		}
		var E = T();
		if (!a && e.props.groupable) {
			var D = (C.snapRenderInfo || {}).direction;
			ln(D) && (D[0] || D[1]) && (C.snapRenderInfo = {
				direction: d,
				request: t.isRequest
			});
		}
		Q(e, "onBeforeScale", Z(e, t, {
			scale: E,
			setFixedDirection: function(e) {
				return n.setFixedDirection(e), E = T();
			},
			startFixedDirection: n.startFixedDirection,
			setScale: function(e) {
				E = e;
			}
		}, !0));
		var O = [E[0] / w[0], E[1] / w[1]], k = o, A = [0, 0], j = g0(O[0] * O[1]), M = !o && !i && a;
		if (M || l ? k = cd(e, n.targetAllTransform, [0, 0], [0, 0], n) : o || (k = n.fixedPosition), a || (A = function(e, t, n, r, i) {
			if (!ip(e, "scalable")) return [0, 0];
			var a = i.startOffsetWidth, o = i.startOffsetHeight, s = i.fixedPosition, c = i.fixedDirection, l = i.is3d, u = ng(e, function(e, n) {
				return _h(function(e, t) {
					var n = e.transformOrigin, r = e.offsetMatrix, i = e.is3d, a = e.targetMatrix, o = e.targetAllTransform, s = i ? 4 : 3;
					return gu(r, na(o || a, ga(t, s), s), n, s);
				}(i, ra(t, [e / a, n / o])), a, o, c, s, l);
			}, a, o, n, s, r, i);
			return [u[0] / a, u[1] / o];
		}(e, O, d, !c && s, n)), S) {
			x[0] && x[1] && A[0] && A[1] && (Math.abs(A[0] * f) > Math.abs(A[1] * p) ? A[1] = 0 : A[0] = 0);
			var N = !A[0] && !A[1];
			if (N && (g ? O[0] = G(O[0] * w[0], y) / w[0] : O[1] = G(O[1] * w[1], y) / w[1]), x[0] && !x[1] || A[0] && !A[1] || N && g) {
				O[0] += A[0];
				var P = f * O[0] * w[0] / _;
				O[1] = g0(j * O[0]) * $(P / p / w[1]);
			} else if (!x[0] && x[1] || !A[0] && A[1] || N && !g) {
				O[1] += A[1];
				var F = p * O[1] * w[1] * _;
				O[0] = g0(j * O[1]) * $(F / f / w[0]);
			}
		} else O[0] += A[0], O[1] += A[1], A[0] || (O[0] = G(O[0] * w[0], y) / w[0]), A[1] || (O[1] = G(O[1] * w[1], y) / w[1]);
		O[0] === 0 && (O[0] = g0(u[0]) * ml), O[1] === 0 && (O[1] = g0(u[1]) * ml), E = function(e, t) {
			return [e[0] * t[0], e[1] * t[1]];
		}(O, [w[0], w[1]]);
		var I = [f, p], L = [f * E[0], p * E[1]];
		L = fr(L, n.minScaleSize, n.maxScaleSize, S ? _ : !1), E = _0(2, function(e) {
			return I[e] ? L[e] / I[e] : L[e];
		}), O = _0(2, function(e) {
			return E[e] / w[e];
		});
		var R = _0(2, function(e) {
			return u[e] ? O[e] / u[e] : O[e];
		}), z = `scale(${O.join(", ")})`, ee = `scale(${E.join(", ")})`, te = lu(n, ee, z), B = !h[0] || !h[1], ne = function(e, t, n, r, i, a, o) {
			return ld(e, t, n, r, i, a, o);
		}(e, B ? ee : z, n.fixedDirection, k, n.fixedOffset, n, B), re = M ? ne : K(ne, n.prevInverseDist || [0, 0]);
		if (n.prevDist = O, n.prevInverseDist = ne, E[0] === u[0] && E[1] === u[1] && re.every(function(e) {
			return !e;
		}) && !b && !M) return !1;
		var ie = Z(e, t, q({
			offsetWidth: f,
			offsetHeight: p,
			direction: d,
			scale: E,
			dist: O,
			delta: R,
			isPinch: !!a
		}, sd(e, te, re, a, t)));
		return Q(e, "onScale", ie), ie;
	},
	dragControlEnd: function(e, t) {
		var n = t.datas;
		if (!n.isScale) return !1;
		n.isScale = !1;
		var r = l1(e, t, {});
		return Q(e, "onScaleEnd", r), r;
	},
	dragGroupControlCondition: nv,
	dragGroupControlStart: function(e, t) {
		var n = t.datas, r = this.dragControlStart(e, t);
		if (!r) return !1;
		var i = ef(e, "resizable", t);
		n.moveableScale = e.scale;
		var a = nf(e, this, "dragControlStart", t, function(t, r) {
			return rf(e, t, n, r);
		}), o = function(t) {
			r.setFixedDirection(t), a.forEach(function(r, a) {
				r.setFixedDirection(t), rf(e, r.moveable, n, i[a]);
			});
		};
		n.setFixedDirection = o;
		var s = q(q({}, r), {
			targets: e.props.targets,
			events: a,
			setFixedDirection: o
		});
		return n.isScale = Q(e, "onScaleGroupStart", s) !== !1, n.isScale ? s : !1;
	},
	dragGroupControl: function(e, t) {
		var n = t.datas;
		if (n.isScale) {
			u1(e, "onBeforeScale", function(n) {
				Q(e, "onBeforeScaleGroup", Z(e, t, q(q({}, n), { targets: e.props.targets }), !0));
			});
			var r = this.dragControl(e, t);
			if (r) {
				var i = r.dist, a = n.moveableScale;
				e.scale = [i[0] * a[0], i[1] * a[1]];
				var o = e.props.keepRatio, s = n.fixedPosition, c = nf(e, this, "dragControl", t, function(t, n) {
					var r = J(oa(ma(e.rotation / 180 * Math.PI, 3), [
						n.datas.originalX * i[0],
						n.datas.originalY * i[1],
						1
					], 3), 2), a = r[0], c = r[1];
					return q(q({}, n), {
						parentDist: null,
						parentScale: i,
						parentKeepRatio: o,
						dragClient: ra(s, [a, c])
					});
				}), l = q({
					targets: e.props.targets,
					events: c
				}, r);
				return Q(e, "onScaleGroup", l), l;
			}
		}
	},
	dragGroupControlEnd: function(e, t) {
		var n = t.isDrag;
		if (t.datas.isScale) {
			this.dragControlEnd(e, t);
			var r = nf(e, this, "dragControlEnd", t);
			return Q(e, "onScaleGroupEnd", l1(e, t, {
				targets: e.props.targets,
				events: r
			})), n;
		}
	},
	request: function() {
		var e = {}, t = 0, n = 0, r = !1;
		return {
			isControl: !0,
			requestStart: function(t) {
				return r = t.useSnap, {
					datas: e,
					parentDirection: t.direction || [1, 1],
					useSnap: r
				};
			},
			request: function(i) {
				return t += i.deltaWidth, n += i.deltaHeight, {
					datas: e,
					parentDist: [t, n],
					parentKeepRatio: i.keepRatio,
					useSnap: r
				};
			},
			requestEnd: function() {
				return {
					datas: e,
					isDrag: !0,
					useSnap: r
				};
			}
		};
	}
};
function iv(e, t) {
	return e.map(function(e, n) {
		return on(e, t[n], 1, 2);
	});
}
function av(e, t, n) {
	var r = mr(e, t), i = mr(e, n) - r;
	return i >= 0 ? i : i + 2 * Math.PI;
}
var ov = {
	name: "warpable",
	ableGroup: "size",
	props: [
		"warpable",
		"renderDirections",
		"edge",
		"displayAroundControls"
	],
	events: [
		"warpStart",
		"warp",
		"warpEnd"
	],
	viewClassName: a0("warpable"),
	render: function(e, t) {
		var n = e.props, r = n.resizable, i = n.scalable, a = n.warpable, o = n.zoom;
		if (r || i || !a) return [];
		var s = e.state, c = s.pos1, l = s.pos2, u = s.pos3, d = s.pos4, f = iv(c, l), p = iv(l, c), m = iv(c, u), h = iv(u, c), g = iv(u, d), _ = iv(d, u), v = iv(l, d), y = iv(d, l);
		return Y([
			t.createElement("div", {
				className: X("line"),
				key: "middeLine1",
				style: u_(f, g, o)
			}),
			t.createElement("div", {
				className: X("line"),
				key: "middeLine2",
				style: u_(p, _, o)
			}),
			t.createElement("div", {
				className: X("line"),
				key: "middeLine3",
				style: u_(m, v, o)
			}),
			t.createElement("div", {
				className: X("line"),
				key: "middeLine4",
				style: u_(h, y, o)
			})
		], J(uf(e, "warpable", t)), !1);
	},
	dragControlCondition: function(e, t) {
		if (t.isRequest) return !1;
		var n = t.inputEvent.target;
		return ei(n, X("direction")) && ei(n, X("warpable"));
	},
	dragControlStart: function(e, t) {
		var n = t.datas, r = t.inputEvent, i = e.props.target, a = n1(r.target, n);
		if (!a || !i) return !1;
		var o = e.state, s = o.transformOrigin, c = o.is3d, l = o.targetTransform, u = o.targetMatrix, d = o.width, f = o.height, p = o.left, m = o.top;
		return n.datas = {}, n.targetTransform = l, n.warpTargetMatrix = c ? u : ea(u, 3, 4), n.targetInverseMatrix = mi(hi(n.warpTargetMatrix, 4), 3, 4), n.direction = a, n.left = p, n.top = m, n.poses = [
			[0, 0],
			[d, 0],
			[0, f],
			[d, f]
		].map(function(e) {
			return K(e, s);
		}), n.nextPoses = n.poses.map(function(e) {
			var t = J(e, 2), r = t[0], i = t[1];
			return oa(n.warpTargetMatrix, [
				r,
				i,
				0,
				1
			], 4);
		}), n.startValue = ha(4), n.prevMatrix = ha(4), n.absolutePoses = i1(o), n.posIndexes = pu(a), su(e, t), ed(e, t, "matrix3d"), o.snapRenderInfo = {
			request: t.isRequest,
			direction: a
		}, Q(e, "onWarpStart", Z(e, t, q({ set: function(e) {
			n.startValue = e;
		} }, _u(e, t)))) !== !1 && (n.isWarp = !0), n.isWarp;
	},
	dragControl: function(e, t) {
		var n = t.datas, r = t.isRequest, i = t.distX, a = t.distY, o = n.targetInverseMatrix, s = n.prevMatrix, c = n.isWarp, l = n.startValue, u = n.poses, d = n.posIndexes, f = n.absolutePoses;
		if (!c) return !1;
		if (cu(e, t, "matrix3d"), ip(e, "warpable")) {
			var p = d.map(function(e) {
				return f[e];
			});
			p.length > 1 && p.push([(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]);
			var m = dm(e, r, {
				horizontal: p.map(function(e) {
					return e[1] + a;
				}),
				vertical: p.map(function(e) {
					return e[0] + i;
				})
			}), h = m.horizontal, g = m.vertical;
			a -= h.offset, i -= g.offset;
		}
		var _ = fu({
			datas: n,
			distX: i,
			distY: a
		}, !0), v = n.nextPoses.slice();
		if (d.forEach(function(e) {
			v[e] = ra(v[e], _);
		}), !dl.every(function(e) {
			return function(e, t) {
				var n = av(e[0], e[1], e[2]), r = av(t[0], t[1], t[2]), i = Math.PI;
				return !(n >= i && r <= i || n <= i && r >= i);
			}(e.map(function(e) {
				return u[e];
			}), e.map(function(e) {
				return v[e];
			}));
		})) return !1;
		var y = eo(u[0], u[2], u[1], u[3], v[0], v[2], v[1], v[3]);
		if (!y.length) return !1;
		var b = uu(n, na(o, y, 4), !0), x = na(hi(s, 4), b, 4);
		n.prevMatrix = b;
		var S = na(l, b, 4), C = lu(n, `matrix3d(${S.join(", ")})`, `matrix3d(${b.join(", ")})`);
		return nd(t, C), Q(e, "onWarp", Z(e, t, q({
			delta: x,
			matrix: S,
			dist: b,
			multiply: na,
			transform: C
		}, s1({ transform: C }, t)))), !0;
	},
	dragControlEnd: function(e, t) {
		var n = t.datas, r = t.isDrag;
		return n.isWarp ? (n.isWarp = !1, Q(e, "onWarpEnd", l1(e, t, {})), r) : !1;
	}
}, sv = /*#__PURE__*/ X("area-pieces"), cv = /*#__PURE__*/ X("area-piece"), lv = /*#__PURE__*/ X("avoid"), uv = X("view-dragging");
function dv(e) {
	var t = e.areaElement;
	if (t) {
		var n = e.state, r = n.width, i = n.height;
		ni(t, lv), t.style.cssText += `left: 0px; top: 0px; width: ${r}px; height: ${i}px`;
	}
}
function fv(e) {
	return e.createElement("div", {
		key: "area_pieces",
		className: sv
	}, e.createElement("div", { className: cv }), e.createElement("div", { className: cv }), e.createElement("div", { className: cv }), e.createElement("div", { className: cv }));
}
var pv = {
	name: "dragArea",
	props: ["dragArea", "passDragArea"],
	events: ["click", "clickGroup"],
	render: function(e, t) {
		var n = e.props, r = n.target, i = n.dragArea, a = n.groupable, o = n.passDragArea, s = e.getState(), c = s.width, l = s.height, u = s.renderPoses, d = o ? X("area", "pass") : X("area");
		if (a) return [t.createElement("div", {
			key: "area",
			ref: dt(e, "areaElement"),
			className: d
		}), fv(t)];
		if (!r || !i) return [];
		var f = eo([0, 0], [c, 0], [0, l], [c, l], u[0], u[1], u[2], u[3]), p = f.length ? t_(f, !0) : "none";
		return [t.createElement("div", {
			key: "area",
			ref: dt(e, "areaElement"),
			className: d,
			style: {
				top: "0px",
				left: "0px",
				width: `${c}px`,
				height: `${l}px`,
				transformOrigin: "0 0",
				transform: p
			}
		}), fv(t)];
	},
	dragStart: function(e, t) {
		var n = t.datas, r = t.clientX, i = t.clientY;
		if (!t.inputEvent) return !1;
		n.isDragArea = !1;
		var a = e.areaElement, o = e.state, s = o.moveableClientRect, c = o.renderPoses, l = o.rootMatrix, u = o.is3d, d = s.left, f = s.top, p = o_(c), m = p.left, h = p.top, g = p.width, _ = p.height, v = u ? 4 : 3, y = J(e0(l, [r - d, i - f], v), 2), b = y[0], x = y[1];
		b -= m, x -= h;
		var S = [
			{
				left: m,
				top: h,
				width: g,
				height: x - 10
			},
			{
				left: m,
				top: h,
				width: b - 10,
				height: _
			},
			{
				left: m,
				top: h + x + 10,
				width: g,
				height: _ - x - 10
			},
			{
				left: m + b + 10,
				top: h,
				width: g - b - 10,
				height: _
			}
		], C = [].slice.call(a.nextElementSibling.children);
		S.forEach(function(e, t) {
			C[t].style.cssText = `left: ${e.left}px;top: ${e.top}px; width: ${e.width}px; height: ${e.height}px;`;
		}), ti(a, lv), o.disableNativeEvent = !0;
	},
	drag: function(e, t) {
		var n = t.datas, r = t.inputEvent;
		if (this.enableNativeEvent(e), !r) return !1;
		n.isDragArea || (n.isDragArea = !0, dv(e));
	},
	dragEnd: function(e, t) {
		this.enableNativeEvent(e);
		var n = t.inputEvent, r = t.datas;
		if (!n) return !1;
		r.isDragArea || dv(e);
	},
	dragGroupStart: function(e, t) {
		return this.dragStart(e, t);
	},
	dragGroup: function(e, t) {
		return this.drag(e, t);
	},
	dragGroupEnd: function(e, t) {
		return this.dragEnd(e, t);
	},
	unset: function(e) {
		dv(e), e.state.disableNativeEvent = !1;
	},
	enableNativeEvent: function(e) {
		var t = e.state;
		t.disableNativeEvent && or(function() {
			t.disableNativeEvent = !1;
		});
	}
}, mv = pc("origin", {
	props: ["origin", "svgOrigin"],
	render: function(e, t) {
		var n = e.props, r = n.zoom, i = n.svgOrigin, a = n.groupable, o = e.getState(), s = o.beforeOrigin, c = o.rotation, l = o.svg, u = o.allMatrix, d = o.is3d, f = o.left, p = o.top, m = o.offsetWidth, h = o.offsetHeight, g;
		if (!a && l && i) {
			var _ = J(p0(i, m, h), 2);
			g = d_(c, r, K(i_(u, [_[0], _[1]], d ? 4 : 3), [f, p]));
		} else g = d_(c, r, s);
		return [t.createElement("div", {
			className: X("control", "origin"),
			style: g,
			key: "beforeOrigin"
		})];
	}
});
function hv(e) {
	var t = e.scrollContainer;
	return [t.scrollLeft, t.scrollTop];
}
var gv = {
	name: "scrollable",
	canPinch: !0,
	props: [
		"scrollable",
		"scrollContainer",
		"scrollThreshold",
		"scrollThrottleTime",
		"getScrollPosition",
		"scrollOptions"
	],
	events: ["scroll", "scrollGroup"],
	dragRelation: "strong",
	dragStart: function(e, t) {
		var n = e.props, r = n.scrollContainer, i = r === void 0 ? e.getContainer() : r, a = n.scrollOptions, o = new is(), s = s0(i, !0);
		t.datas.dragScroll = o, e.state.dragScroll = o;
		var c = t.isControl ? "controlGesto" : "targetGesto", l = t.targets;
		o.on("scroll", function(n) {
			var r = Z(e, t, {
				scrollContainer: n.container,
				direction: n.direction
			}), i = l ? "onScrollGroup" : "onScroll";
			l && (r.targets = l), Q(e, i, r);
		}).on("move", function(t) {
			var n = t.offsetX, r = t.offsetY, i = t.inputEvent;
			e[c].scrollBy(n, r, i.inputEvent, !1);
		}).on("scrollDrag", function(t) {
			(0, t.next)(e[c].getCurrentEvent());
		}), o.dragStart(t, q({ container: s }, a));
	},
	checkScroll: function(e, t) {
		var n = t.datas.dragScroll;
		if (n) {
			var r = e.props, i = r.scrollContainer, a = i === void 0 ? e.getContainer() : i, o = r.scrollThreshold, s = o === void 0 ? 0 : o, c = r.scrollThrottleTime, l = c === void 0 ? 0 : c, u = r.getScrollPosition, d = u === void 0 ? hv : u, f = r.scrollOptions;
			return n.drag(t, q({
				container: a,
				threshold: s,
				throttleTime: l,
				getScrollPosition: function(e) {
					return d({
						scrollContainer: e.container,
						direction: e.direction
					});
				}
			}, f)), !0;
		}
	},
	drag: function(e, t) {
		return this.checkScroll(e, t);
	},
	dragEnd: function(e, t) {
		t.datas.dragScroll.dragEnd(), t.datas.dragScroll = null;
	},
	dragControlStart: function(e, t) {
		return this.dragStart(e, q(q({}, t), { isControl: !0 }));
	},
	dragControl: function(e, t) {
		return this.drag(e, t);
	},
	dragControlEnd: function(e, t) {
		return this.dragEnd(e, t);
	},
	dragGroupStart: function(e, t) {
		return this.dragStart(e, q(q({}, t), { targets: e.props.targets }));
	},
	dragGroup: function(e, t) {
		return this.drag(e, q(q({}, t), { targets: e.props.targets }));
	},
	dragGroupEnd: function(e, t) {
		return this.dragEnd(e, q(q({}, t), { targets: e.props.targets }));
	},
	dragGroupControlStart: function(e, t) {
		return this.dragStart(e, q(q({}, t), {
			targets: e.props.targets,
			isControl: !0
		}));
	},
	dragGroupControl: function(e, t) {
		return this.drag(e, q(q({}, t), { targets: e.props.targets }));
	},
	dragGroupControEnd: function(e, t) {
		return this.dragEnd(e, q(q({}, t), { targets: e.props.targets }));
	},
	unset: function(e) {
		var t, n = e.state;
		(t = n.dragScroll) == null || t.dragEnd(), n.dragScroll = null;
	}
}, _v = {
	name: "",
	props: /* @__PURE__ */ "target.dragTargetSelf.dragTarget.dragContainer.container.warpSelf.rootContainer.useResizeObserver.useMutationObserver.zoom.dragFocusedInput.transformOrigin.ables.className.pinchThreshold.pinchOutside.triggerAblesSimultaneously.checkInput.cspNonce.translateZ.hideDefaultLines.props.flushSync.stopPropagation.preventClickEventOnDrag.preventClickDefault.viewContainer.persistData.useAccuratePosition.firstRenderState.linePadding.controlPadding.preventDefault.preventRightClick.preventWheelClick.requestStyles".split("."),
	events: ["changeTargets"]
}, ey = pc("padding", {
	props: ["padding"],
	render: function(e, t) {
		var n = e.props;
		if (n.dragArea) return [];
		var r = ev(n.padding || {}), i = r.left, a = r.top, o = r.right, s = r.bottom, c = e.getState(), l = c.renderPoses, u = [
			c.pos1,
			c.pos2,
			c.pos3,
			c.pos4
		], d = [];
		return i > 0 && d.push([0, 2]), a > 0 && d.push([0, 1]), o > 0 && d.push([1, 3]), s > 0 && d.push([2, 3]), d.map(function(e, n) {
			var r = J(e, 2), i = r[0], a = r[1], o = eo([0, 0], [100, 0], [0, 100], [100, 100], u[i], u[a], l[i], l[a]);
			if (o.length) return t.createElement("div", {
				key: `padding${n}`,
				className: X("padding"),
				style: { transform: t_(o, !0) }
			});
		});
	}
}), ty = [
	"nw",
	"ne",
	"se",
	"sw"
];
function ny(e, t) {
	var n = e[0] + e[1], r = n > t ? t / n : 1;
	return e[0] *= r, e[1] = t - e[1] * r, e;
}
var ry = [
	1,
	2,
	5,
	6
], iy = [
	0,
	3,
	4,
	7
], ay = [
	1,
	-1,
	-1,
	1
], oy = [
	1,
	1,
	-1,
	-1
];
function sy(e, t, n, r, i, a, o, s) {
	i === void 0 && (i = 0), a === void 0 && (a = 0), o === void 0 && (o = n), s === void 0 && (s = r);
	var c = [], l = !1, u = e.filter(function(e) {
		return !e.virtual;
	});
	return {
		radiusPoses: u,
		styles: c,
		raws: u.map(function(e) {
			var u = e.horizontal, d = e.vertical, f = e.pos;
			if (d && !l && (l = !0, c.push("/")), l) {
				var p = Math.max(0, d === 1 ? f[1] - a : s - f[1]);
				return c.push(r0(p, r, t)), p;
			}
			var p = Math.max(0, u === 1 ? f[0] - i : o - f[0]);
			return c.push(r0(p, n, t)), p;
		})
	};
}
function cy(e) {
	for (var t = [0, 0], n = [0, 0], r = e.length, i = 0; i < r; ++i) {
		var a = e[i];
		a.sub && (a.horizontal && (t[1] === 0 && (t[0] = i), t[1] = i - t[0] + 1, n[0] = i + 1), a.vertical && (n[1] === 0 && (n[0] = i), n[1] = i - n[0] + 1));
	}
	return {
		horizontalRange: t,
		verticalRange: n
	};
}
function ly(e, t, n, r, i, a, o) {
	var s, c, l, u;
	a === void 0 && (a = [0, 0]), o === void 0 && (o = !1);
	var d = e.indexOf("/"), f = (d > -1 ? e.slice(0, d) : e).length, p = e.slice(0, f), m = e.slice(f + 1), h = p.length, g = m.length, _ = g > 0, v = J(p, 4), y = v[0], b = y === void 0 ? "0px" : y, x = v[1], S = x === void 0 ? b : x, C = v[2], w = C === void 0 ? b : C, T = v[3], E = T === void 0 ? S : T, D = J(m, 4), O = D[0], k = O === void 0 ? b : O, A = D[1], j = A === void 0 ? _ ? k : S : A, M = D[2], N = M === void 0 ? _ ? k : w : M, P = D[3], F = P === void 0 ? _ ? j : E : P, I = [
		b,
		S,
		w,
		E
	].map(function(e) {
		return lr(e, t);
	}), L = [
		k,
		j,
		N,
		F
	].map(function(e) {
		return lr(e, n);
	}), R = I.slice(), z = L.slice();
	s = J(ny([R[0], R[1]], t), 2), R[0] = s[0], R[1] = s[1], c = J(ny([R[3], R[2]], t), 2), R[3] = c[0], R[2] = c[1], l = J(ny([z[0], z[3]], n), 2), z[0] = l[0], z[3] = l[1], u = J(ny([z[1], z[2]], n), 2), z[1] = u[0], z[2] = u[1];
	var ee = o ? R : R.slice(0, Math.max(a[0], h)), te = o ? z : z.slice(0, Math.max(a[1], g));
	return Y(Y([], J(ee.map(function(e, t) {
		var a = ty[t];
		return {
			virtual: t >= h,
			horizontal: ay[t],
			vertical: 0,
			pos: [r + e, i + (oy[t] === -1 ? n : 0)],
			sub: !0,
			raw: I[t],
			direction: a
		};
	})), !1), J(te.map(function(e, n) {
		var a = ty[n];
		return {
			virtual: n >= g,
			horizontal: 0,
			vertical: oy[n],
			pos: [r + (ay[n] === -1 ? t : 0), i + e],
			sub: !0,
			raw: L[n],
			direction: a
		};
	})), !1);
}
var uy = [[
	0,
	-1,
	"n"
], [
	1,
	0,
	"e"
]], dy = [
	[
		-1,
		-1,
		"nw"
	],
	[
		0,
		-1,
		"n"
	],
	[
		1,
		-1,
		"ne"
	],
	[
		1,
		0,
		"e"
	],
	[
		1,
		1,
		"se"
	],
	[
		0,
		1,
		"s"
	],
	[
		-1,
		1,
		"sw"
	],
	[
		-1,
		0,
		"w"
	]
];
function fy(e, t, n) {
	var r = e.props.clipRelative, i = e.state, a = i.width, o = i.height, s = t.type, c = t.poses, l = s === "rect", u = s === "circle";
	if (s === "polygon") return n.map(function(e) {
		return `${r0(e[0], a, r)} ${r0(e[1], o, r)}`;
	});
	if (l || s === "inset") {
		var d = n[1][1], f = n[3][0], p = n[7][0], m = n[5][1];
		if (l) return [
			d,
			f,
			m,
			p
		].map(function(e) {
			return `${e}px`;
		});
		var h = [
			d,
			a - f,
			o - m,
			p
		].map(function(e, t) {
			return r0(e, t % 2 ? a : o, r);
		});
		if (n.length > 8) {
			var g = J(K(n[4], n[0]), 2), _ = g[0], v = g[1];
			h.push.apply(h, Y(["round"], J(sy(c.slice(8).map(function(e, t) {
				return q(q({}, e), { pos: n[t] });
			}), r, _, v, p, d, f, m).styles), !1));
		}
		return h;
	}
	if (u || s === "ellipse") {
		var y = n[0], b = r0($(n[1][1] - y[1]), u ? Math.sqrt((a * a + o * o) / 2) : o, r), h = u ? [b] : [r0($(n[2][0] - y[0]), a, r), b];
		return h.push("at", r0(y[0], a, r), r0(y[1], o, r)), h;
	}
}
function py(e, t, n, r) {
	var i = [
		r,
		(r + t) / 2,
		t
	], a = [
		e,
		(e + n) / 2,
		n
	];
	return dy.map(function(e) {
		var t = J(e, 3), n = t[0], r = t[1], o = t[2], s = i[n + 1], c = a[r + 1];
		return {
			vertical: $(r),
			horizontal: $(n),
			direction: o,
			pos: [s, c]
		};
	});
}
function my(e) {
	var t = [1e400, -1e400], n = [1e400, -1e400];
	return e.forEach(function(e) {
		var r = e.pos;
		t[0] = Math.min(t[0], r[0]), t[1] = Math.max(t[1], r[0]), n[0] = Math.min(n[0], r[1]), n[1] = Math.max(n[1], r[1]);
	}), [$(t[1] - t[0]), $(n[1] - n[0])];
}
function hy(e, t, n, r, i) {
	var a, o, s, c, l, u, d, f, p;
	if (e) {
		var m = i;
		if (!m) {
			var h = _d(e), g = h("clipPath");
			m = g === "none" ? h("clip") : g;
		}
		if (m && m !== "none" && m !== "auto" || (m = r)) {
			var _ = tr(m), v = _.prefix, y = v === void 0 ? m : v, b = _.value, x = b === void 0 ? "" : b, S = y === "circle", C = " ";
			if (y === "polygon") {
				var w = er(x || "0% 0%, 100% 0%, 100% 100%, 0% 100%");
				C = ",";
				var T = w.map(function(e) {
					var r = J(e.split(" "), 2), i = r[0], a = r[1];
					return {
						vertical: 1,
						horizontal: 1,
						pos: [lr(i, t), lr(a, n)]
					};
				}), E = cs(T.map(function(e) {
					return e.pos;
				}));
				return {
					type: y,
					clipText: m,
					poses: T,
					splitter: C,
					left: E.minX,
					right: E.maxX,
					top: E.minY,
					bottom: E.maxY
				};
			}
			if (S || y === "ellipse") {
				var D = "", O = "", k = 0, A = 0, w = _n(x);
				if (S) {
					var j = "";
					a = J(w, 4), o = a[0], j = o === void 0 ? "50%" : o, s = a[2], D = s === void 0 ? "50%" : s, c = a[3], O = c === void 0 ? "50%" : c, A = k = lr(j, Math.sqrt((t * t + n * n) / 2));
				} else {
					var M = "", N = "";
					l = J(w, 5), u = l[0], M = u === void 0 ? "50%" : u, d = l[1], N = d === void 0 ? "50%" : d, f = l[3], D = f === void 0 ? "50%" : f, p = l[4], O = p === void 0 ? "50%" : p, k = lr(M, t), A = lr(N, n);
				}
				var P = [lr(D, t), lr(O, n)], T = Y([{
					vertical: 1,
					horizontal: 1,
					pos: P,
					direction: "nesw"
				}], J(uy.slice(0, S ? 1 : 2).map(function(e) {
					return {
						vertical: $(e[1]),
						horizontal: e[0],
						direction: e[2],
						sub: !0,
						pos: [P[0] + e[0] * k, P[1] + e[1] * A]
					};
				})), !1);
				return {
					type: y,
					clipText: m,
					radiusX: k,
					radiusY: A,
					left: P[0] - k,
					top: P[1] - A,
					right: P[0] + k,
					bottom: P[1] + A,
					poses: T,
					splitter: C
				};
			}
			if (y === "inset") {
				var w = _n(x || "0 0 0 0"), F = w.indexOf("round"), I = (F > -1 ? w.slice(0, F) : w).length, L = w.slice(I + 1), R = J(w.slice(0, I), 4), z = R[0], ee = R[1], te = ee === void 0 ? z : ee, B = R[2], ne = B === void 0 ? z : B, re = R[3], ie = re === void 0 ? te : re, V = J([z, ne].map(function(e) {
					return lr(e, n);
				}), 2), H = V[0], ae = V[1], U = J([ie, te].map(function(e) {
					return lr(e, t);
				}), 2), W = U[0], oe = U[1], se = t - oe, ce = n - ae, le = ly(L, se - W, ce - H, W, H), T = Y(Y([], J(py(H, se, ce, W)), !1), J(le), !1);
				return {
					type: "inset",
					clipText: m,
					poses: T,
					top: H,
					left: W,
					right: se,
					bottom: ce,
					radius: L,
					splitter: C
				};
			}
			if (y === "rect") {
				var w = er(x || `0px, ${t}px, ${n}px, 0px`);
				C = ",";
				var ue = J(w.map(function(e) {
					return nr(e).value;
				}), 4), de = ue[0], oe = ue[1], ae = ue[2], W = ue[3], T = py(de, oe, ae, W);
				return {
					type: "rect",
					clipText: m,
					poses: T,
					top: de,
					right: oe,
					bottom: ae,
					left: W,
					values: w,
					splitter: C
				};
			}
		}
	}
}
var gy = {
	name: "clippable",
	props: [
		"clippable",
		"defaultClipPath",
		"customClipPath",
		"keepRatio",
		"clipRelative",
		"clipArea",
		"dragWithClip",
		"clipTargetBounds",
		"clipVerticalGuidelines",
		"clipHorizontalGuidelines",
		"clipSnapThreshold"
	],
	events: [
		"clipStart",
		"clip",
		"clipEnd"
	],
	css: [
		".control.clip-control {\nbackground: #6d6;\ncursor: pointer;\n}\n.control.clip-control.clip-radius {\nbackground: #d66;\n}\n.line.clip-line {\nbackground: #6e6;\ncursor: move;\nz-index: 1;\n}\n.clip-area {\nposition: absolute;\ntop: 0;\nleft: 0;\n}\n.clip-ellipse {\nposition: absolute;\ncursor: move;\nborder: 1px solid #6d6;\nborder: var(--zoompx) solid #6d6;\nborder-radius: 50%;\ntransform-origin: 0px 0px;\n}",
		":host {\n--bounds-color: #d66;\n}",
		".guideline {\npointer-events: none;\nz-index: 2;\n}",
		".line.guideline.bounds {\nbackground: #d66;\nbackground: var(--bounds-color);\n}"
	],
	render: function(e, t) {
		var n = e.props, r = n.customClipPath, i = n.defaultClipPath, a = n.clipArea, o = n.zoom, s = n.groupable, c = e.getState(), l = c.target, u = c.width, d = c.height, f = c.allMatrix, p = c.is3d, m = c.left, h = c.top, g = c.pos1, _ = c.pos2, v = c.pos3, y = c.pos4, b = c.clipPathState, x = c.snapBoundInfos, S = c.rotation;
		if (!l || s) return [];
		var C = hy(l, u, d, i || "inset", b || r);
		if (!C) return [];
		var w = p ? 4 : 3, T = C.type, E = C.poses.map(function(e) {
			var t = i_(f, e.pos, w);
			return [t[0] - m, t[1] - h];
		}), D = [], O = [], k = T === "rect", A = T === "inset", j = T === "polygon";
		if (k || A || j) {
			var M = A ? E.slice(0, 8) : E;
			O = M.map(function(e, n) {
				var r = n === 0 ? M[M.length - 1] : M[n - 1], i = mr(r, e), a = l_(r, e);
				return t.createElement("div", {
					key: `clipLine${n}`,
					className: X("line", "clip-line", "snap-control"),
					"data-clip-index": n,
					style: {
						width: `${a}px`,
						transform: `translate(${r[0]}px, ${r[1]}px) rotate(${i}rad) scaleY(${o})`
					}
				});
			});
		}
		if (D = E.map(function(e, n) {
			return t.createElement("div", {
				key: `clipControl${n}`,
				className: X("control", "clip-control", "snap-control"),
				"data-clip-index": n,
				style: { transform: `translate(${e[0]}px, ${e[1]}px) rotate(${S}rad) scale(${o})` }
			});
		}), A && D.push.apply(D, Y([], J(E.slice(8).map(function(e, n) {
			return t.createElement("div", {
				key: `clipRadiusControl${n}`,
				className: X("control", "clip-control", "clip-radius", "snap-control"),
				"data-clip-index": 8 + n,
				style: { transform: `translate(${e[0]}px, ${e[1]}px) rotate(${S}rad) scale(${o})` }
			});
		})), !1)), T === "circle" || T === "ellipse") {
			var N = C.left, P = C.top, F = C.radiusX, I = C.radiusY, L = J(K(i_(f, [N, P], w), i_(f, [0, 0], w)), 2), R = L[0], z = L[1], ee = "none";
			if (!a) {
				for (var te = Math.max(10, F / 5, I / 5), B = [], ne = 0; ne <= te; ++ne) {
					var re = Math.PI * 2 / te * ne;
					B.push([F + (F - o) * Math.cos(re), I + (I - o) * Math.sin(re)]);
				}
				B.push([F, -2]), B.push([-2, -2]), B.push([-2, I * 2 + 2]), B.push([F * 2 + 2, I * 2 + 2]), B.push([F * 2 + 2, -2]), B.push([F, -2]), ee = `polygon(${B.map(function(e) {
					return `${e[0]}px ${e[1]}px`;
				}).join(", ")})`;
			}
			D.push(t.createElement("div", {
				key: "clipEllipse",
				className: X("clip-ellipse", "snap-control"),
				style: {
					width: `${F * 2}px`,
					height: `${I * 2}px`,
					clipPath: ee,
					transform: `translate(${-m + R}px, ${-h + z}px) ${t_(f)}`
				}
			}));
		}
		if (a) {
			var ie = o_(Y([
				g,
				_,
				v,
				y
			], J(E), !1)), V = ie.width, H = ie.height, ae = ie.left, U = ie.top;
			if (j || k || A) {
				var B = A ? E.slice(0, 8) : E;
				D.push(t.createElement("div", {
					key: "clipArea",
					className: X("clip-area", "snap-control"),
					style: {
						width: `${V}px`,
						height: `${H}px`,
						transform: `translate(${ae}px, ${U}px)`,
						clipPath: `polygon(${B.map(function(e) {
							return `${e[0] - ae}px ${e[1] - U}px`;
						}).join(", ")})`
					}
				}));
			}
		}
		return x && ["vertical", "horizontal"].forEach(function(e) {
			var n = x[e], r = e === "horizontal";
			n.isSnap && O.push.apply(O, Y([], J(n.snap.posInfos.map(function(n, i) {
				var a = n.pos;
				return sf(t, "", K(i_(f, r ? [0, a] : [a, 0], w), [m, h]), K(i_(f, r ? [u, a] : [a, d], w), [m, h]), o, `clip${e}snap${i}`, "guideline");
			})), !1)), n.isBound && O.push.apply(O, Y([], J(n.bounds.map(function(n, i) {
				var a = n.pos;
				return sf(t, "", K(i_(f, r ? [0, a] : [a, 0], w), [m, h]), K(i_(f, r ? [u, a] : [a, d], w), [m, h]), o, `clip${e}bounds${i}`, "guideline", "bounds", "bold");
			})), !1));
		}), Y(Y([], J(D), !1), J(O), !1);
	},
	dragControlCondition: function(e, t) {
		return t.inputEvent && (t.inputEvent.target.getAttribute("class") || "").indexOf("clip") > -1;
	},
	dragStart: function(e, t) {
		var n = e.props.dragWithClip;
		return n === void 0 || n ? !1 : this.dragControlStart(e, t);
	},
	drag: function(e, t) {
		return this.dragControl(e, q(q({}, t), { isDragTarget: !0 }));
	},
	dragEnd: function(e, t) {
		return this.dragControlEnd(e, t);
	},
	dragControlStart: function(e, t) {
		var n = e.state, r = e.props, i = r.defaultClipPath, a = r.customClipPath, o = n.target, s = n.width, c = n.height, l = t.inputEvent ? t.inputEvent.target : null, u = l && l.getAttribute("class") || "", d = t.datas, f = hy(o, s, c, i || "inset", a);
		if (!f) return !1;
		var p = f.clipText;
		return Q(e, "onClipStart", Z(e, t, {
			clipType: f.type,
			clipStyle: p,
			poses: f.poses.map(function(e) {
				return e.pos;
			})
		})) === !1 ? (d.isClipStart = !1, !1) : (d.isControl = u && u.indexOf("clip-control") > -1, d.isLine = u.indexOf("clip-line") > -1, d.isArea = u.indexOf("clip-area") > -1 || u.indexOf("clip-ellipse") > -1, d.clipIndex = l ? parseInt(l.getAttribute("data-clip-index"), 10) : -1, d.clipPath = f, d.isClipStart = !0, n.clipPathState = p, su(e, t), !0);
	},
	dragControl: function(e, t) {
		var n, r, i, a = t.datas, o = t.originalDatas, s = t.isDragTarget;
		if (!a.isClipStart) return !1;
		var c = a.isControl, l = a.isLine, u = a.isArea, d = a.clipIndex, f = a.clipPath;
		if (!f) return !1;
		var p = f_(e.props, "clippable"), m = p.keepRatio, h = 0, g = 0, _ = o.draggable, v = fu(t);
		s && _ ? (n = J(_.prevBeforeDist, 2), h = n[0], g = n[1]) : (r = J(v, 2), h = r[0], g = r[1]);
		var y = [h, g], b = e.state, x = b.width, S = b.height, C = !u && !c && !l, w = f.type, T = f.poses, E = f.splitter, D = T.map(function(e) {
			return e.pos;
		});
		C && (h = -h, g = -g);
		var O = !c || T[d].direction === "nesw", k = w === "inset" || w === "rect", A = T.map(function() {
			return [0, 0];
		});
		if (c && !O) {
			var j = T[d], M = j.horizontal, N = j.vertical;
			A = function(e, t, n, r, i) {
				var a = e[t], o = a.direction, s = a.sub, c = e.map(function() {
					return [0, 0];
				}), l = o ? o.split("") : [];
				if (r && t < 8) {
					var u = l.filter(function(e) {
						return e === "w" || e === "e";
					}), d = l.filter(function(e) {
						return e === "n" || e === "s";
					}), f = u[0], p = d[0];
					c[t] = n;
					var m = J(my(e), 2), h = m[0], g = m[1], _ = h && g ? h / g : 0;
					if (_ && i) {
						var v = e[(t + 4) % 8].pos, y = [0, 0];
						o.indexOf("w") > -1 ? y[0] = -1 : o.indexOf("e") > -1 && (y[0] = 1), o.indexOf("n") > -1 ? y[1] = -1 : o.indexOf("s") > -1 && (y[1] = 1);
						var b = u0([h, g], n, _, y, !0), x = h + b[0], S = g + b[1], C = v[1], w = v[1], T = v[0], E = v[0];
						y[0] === -1 ? T = E - x : y[0] === 1 ? E = T + x : (T -= x / 2, E += x / 2), y[1] === -1 ? C = w - S : (y[1] === 1 || (C = w - S / 2), w = C + S);
						var D = py(C, E, w, T);
						e.forEach(function(e, t) {
							c[t][0] = D[t].pos[0] - e.pos[0], c[t][1] = D[t].pos[1] - e.pos[1];
						});
					} else e.forEach(function(e, t) {
						var r = e.direction;
						r && (r.indexOf(f) > -1 && (c[t][0] = n[0]), r.indexOf(p) > -1 && (c[t][1] = n[1]));
					}), f && (c[1][0] = n[0] / 2, c[5][0] = n[0] / 2), p && (c[3][1] = n[1] / 2, c[7][1] = n[1] / 2);
				} else o && !s ? l.forEach(function(t) {
					var r = t === "n" || t === "s";
					e.forEach(function(e, i) {
						var a = e.direction, o = e.horizontal, s = e.vertical;
						a && a.indexOf(t) !== -1 && (c[i] = [r || !o ? 0 : n[0], !r || !s ? 0 : n[1]]);
					});
				}) : c[t] = n;
				return c;
			}(T, d, [h * $(M), g * $(N)], k, m);
		} else O && (A = D.map(function() {
			return [h, g];
		}));
		var P = D.map(function(e, t) {
			return ra(e, A[t]);
		}), F = Y([], J(P), !1);
		b.snapBoundInfos = null;
		var I = f.type === "circle", L = f.type === "ellipse";
		if (I || L) {
			var R = o_(P), z = $(R.bottom - R.top), ee = $(L ? R.right - R.left : z), te = P[0][1] + z, B = P[0][0] - ee, ne = P[0][0] + ee;
			I && (F.push([ne, R.bottom]), A.push([1, 0])), F.push([R.left, te]), A.push([0, 1]), F.push([B, R.bottom]), A.push([1, 0]);
		}
		var re = hh((p.clipHorizontalGuidelines || []).map(function(e) {
			return lr(`${e}`, S);
		}), (p.clipVerticalGuidelines || []).map(function(e) {
			return lr(`${e}`, x);
		}), x, S), ie = [], V = [];
		if (I || L) ie = [F[4][0], F[2][0]], V = [F[1][1], F[3][1]];
		else if (k) {
			var H = [
				F[0],
				F[2],
				F[4],
				F[6]
			], ae = [
				A[0],
				A[2],
				A[4],
				A[6]
			];
			ie = H.filter(function(e, t) {
				return ae[t][0];
			}).map(function(e) {
				return e[0];
			}), V = H.filter(function(e, t) {
				return ae[t][1];
			}).map(function(e) {
				return e[1];
			});
		} else ie = F.filter(function(e, t) {
			return A[t][0];
		}).map(function(e) {
			return e[0];
		}), V = F.filter(function(e, t) {
			return A[t][1];
		}).map(function(e) {
			return e[1];
		});
		var U = [0, 0], W = fm(re, p.clipTargetBounds && {
			left: 0,
			top: 0,
			right: x,
			bottom: S
		}, ie, V, 5, 5), oe = W.horizontal, se = W.vertical, ce = oe.offset, le = se.offset;
		if (oe.isBound && (U[1] += ce), se.isBound && (U[0] += le), (L || I) && A[0][0] === 0 && A[0][1] === 0) {
			var R = o_(P), ue = R.bottom - R.top, de = L ? R.right - R.left : ue, fe = se.isBound ? $(le) : se.snapIndex === 0 ? -le : le, pe = oe.isBound ? $(ce) : oe.snapIndex === 0 ? -ce : ce;
			de -= fe, ue -= pe, I && (de = ue = _p(se, oe) > 0 ? ue : de);
			var me = F[0];
			F[1][1] = me[1] - ue, F[2][0] = me[0] + de, F[3][1] = me[1] + ue, F[4][0] = me[0] - de;
		} else if (k && m && c) {
			var he = J(my(T), 2), ge = he[0], _e = he[1], et = ge && _e ? ge / _e : 0, tt = T[d].direction || "", nt = F[1][1], te = F[5][1], B = F[7][0], ne = F[3][0];
			$(ce) <= $(le) ? ce = g0(ce) * $(le) / et : le = g0(le) * $(ce) * et, tt.indexOf("w") > -1 ? B -= le : tt.indexOf("e") > -1 ? ne -= le : (B += le / 2, ne -= le / 2), tt.indexOf("n") > -1 ? nt -= ce : tt.indexOf("s") > -1 ? te -= ce : (nt += ce / 2, te -= ce / 2);
			var rt = py(nt, ne, te, B);
			F.forEach(function(e, t) {
				var n = J(rt[t].pos, 2);
				e[0] = n[0], e[1] = n[1];
			});
		} else F.forEach(function(e, t) {
			var n = A[t];
			n[0] && (e[0] -= le), n[1] && (e[1] -= ce);
		});
		var it = fy(e, f, P), at = `${w}(${it.join(E)})`;
		if (b.clipPathState = at, I || L) ie = [F[4][0], F[2][0]], V = [F[1][1], F[3][1]];
		else if (k) {
			var H = [
				F[0],
				F[2],
				F[4],
				F[6]
			];
			ie = H.map(function(e) {
				return e[0];
			}), V = H.map(function(e) {
				return e[1];
			});
		} else ie = F.map(function(e) {
			return e[0];
		}), V = F.map(function(e) {
			return e[1];
		});
		if (b.snapBoundInfos = fm(re, p.clipTargetBounds && {
			left: 0,
			top: 0,
			right: x,
			bottom: S
		}, ie, V, 1, 1), _) {
			var ot = b.is3d, st = b.allMatrix, ct = ot ? 4 : 3, lt = U;
			s && (lt = [y[0] + U[0] - v[0], y[1] + U[1] - v[1]]), _.deltaOffset = na(st, [
				lt[0],
				lt[1],
				0,
				0
			], ct);
		}
		return Q(e, "onClip", Z(e, t, q({
			clipEventType: "changed",
			clipType: w,
			poses: P,
			clipStyle: at,
			clipStyles: it,
			distX: h,
			distY: g
		}, s1((i = {}, i[w === "rect" ? "clip" : "clipPath"] = at, i), t)))), !0;
	},
	dragControlEnd: function(e, t) {
		this.unset(e);
		var n = t.isDrag, r = t.datas, i = t.isDouble, a = r.isLine, o = r.isClipStart, s = r.isControl;
		return o ? (Q(e, "onClipEnd", l1(e, t, {})), i && (s ? function(e, t) {
			var n = t.datas, r = n.clipPath, i = n.clipIndex, a = r.type, o = r.poses, s = r.splitter, c = o.map(function(e) {
				return e.pos;
			}), l = c.length;
			if (a === "polygon") o.splice(i, 1), c.splice(i, 1);
			else if (a === "inset") {
				if (i < 8 || (function(e, t, n, r, i) {
					i === void 0 && (i = t.length);
					var a = cy(e.slice(r)), o = a.horizontalRange, s = a.verticalRange, c = n - r, l = 0;
					if (c === 0) l = i;
					else if (c > 0 && c < o[1]) l = o[1] - c;
					else if (c >= s[0]) l = s[0] + s[1] - c;
					else return;
					e.splice(n, l), t.splice(n, l);
				}(o, c, i, 8, l), l === o.length)) return;
			} else return;
			var u = fy(e, r, c), d = `${a}(${u.join(s)})`;
			Q(e, "onClip", Z(e, t, q({
				clipEventType: "removed",
				clipType: a,
				poses: c,
				clipStyles: u,
				clipStyle: d,
				distX: 0,
				distY: 0
			}, s1({ clipPath: d }, t))));
		}(e, t) : a && function(e, t) {
			var n = J(ou(e, t), 2), r = n[0], i = n[1], a = t.datas, o = a.clipPath, s = a.clipIndex, c = o.type, l = o.poses, u = o.splitter, d = l.map(function(e) {
				return e.pos;
			});
			if (c === "polygon") d.splice(s, 0, [r, i]);
			else if (c === "inset") {
				var f = ry.indexOf(s), p = iy.indexOf(s), m = l.length;
				if (function(e, t, n, r, i, a, o, s, c, l, u) {
					l === void 0 && (l = 0), u === void 0 && (u = 0);
					var d = cy(e.slice(n)), f = d.horizontalRange, p = d.verticalRange;
					if (r > -1) for (var m = ay[r] === 1 ? a - l : s - a, h = f[1]; h <= r; ++h) {
						var g = oy[h] === 1 ? u : c, _ = 0;
						if (r === h ? _ = a : h === 0 ? _ = l + m : ay[h] === -1 && (_ = s - (t[n][0] - l)), e.splice(n + h, 0, {
							horizontal: ay[h],
							vertical: 0,
							pos: [_, g]
						}), t.splice(n + h, 0, [_, g]), h === 0) break;
					}
					else if (i > -1) {
						var v = oy[i] === 1 ? o - u : c - o;
						if (f[1] === 0 && p[1] === 0) {
							var y = [l + v, u];
							e.push({
								horizontal: ay[0],
								vertical: 0,
								pos: y
							}), t.push(y);
						}
						for (var b = p[0], h = p[1]; h <= i; ++h) {
							var _ = ay[h] === 1 ? l : s, g = 0;
							if (i === h ? g = o : h === 0 ? g = u + v : oy[h] === 1 ? g = t[n + b][1] : oy[h] === -1 && (g = c - (t[n + b][1] - u)), e.push({
								horizontal: 0,
								vertical: oy[h],
								pos: [_, g]
							}), t.push([_, g]), h === 0) break;
						}
					}
				}(l, d, 8, f, p, r, i, d[4][0], d[4][1], d[0][0], d[0][1]), m === l.length) return;
			} else return;
			var h = fy(e, o, d), g = `${c}(${h.join(u)})`;
			Q(e, "onClip", Z(e, t, q({
				clipEventType: "added",
				clipType: c,
				poses: d,
				clipStyles: h,
				clipStyle: g,
				distX: 0,
				distY: 0
			}, s1({ clipPath: g }, t))));
		}(e, t)), i || n) : !1;
	},
	unset: function(e) {
		e.state.clipPathState = "", e.state.snapBoundInfos = null;
	}
}, _y = {
	name: "originDraggable",
	props: ["originDraggable", "originRelative"],
	events: [
		"dragOriginStart",
		"dragOrigin",
		"dragOriginEnd"
	],
	css: [":host[data-able-origindraggable] .control.origin {\npointer-events: auto;\n}"],
	dragControlCondition: function(e, t) {
		return t.isRequest ? t.requestAble === "originDraggable" : ei(t.inputEvent.target, X("origin"));
	},
	dragControlStart: function(e, t) {
		var n = t.datas;
		su(e, t);
		var r = Z(e, t, { dragStart: mm.dragStart(e, new iu().dragStart([0, 0], t)) }), i = Q(e, "onDragOriginStart", r);
		return n.startOrigin = e.state.transformOrigin, n.startTargetOrigin = e.state.targetOrigin, n.prevOrigin = [0, 0], n.isDragOrigin = !0, i === !1 ? (n.isDragOrigin = !1, !1) : r;
	},
	dragControl: function(e, t) {
		var n = t.datas, r = t.isPinch, i = t.isRequest;
		if (!n.isDragOrigin) return !1;
		var a = J(fu(t), 2), o = a[0], s = a[1], c = e.state, l = c.width, u = c.height, d = c.offsetMatrix, f = c.targetMatrix, p = c.is3d, m = e.props.originRelative, h = m === void 0 || m, g = p ? 4 : 3, _ = [o, s];
		if (i) {
			var v = t.distOrigin;
			(v[0] || v[1]) && (_ = v);
		}
		var y = ra(n.startOrigin, _), b = ra(n.startTargetOrigin, _), x = K(_, n.prevOrigin), S = gu(d, f, y, g), C = e.getRect(), w = o_(a_(S, l, u, g)), T = [C.left - w.left, C.top - w.top];
		n.prevOrigin = _;
		var E = [r0(b[0], l, h), r0(b[1], u, h)].join(" "), D = mm.drag(e, ru(t, e.state, T, !!r, !1)), O = Z(e, t, q(q({
			width: l,
			height: u,
			origin: y,
			dist: _,
			delta: x,
			transformOrigin: E,
			drag: D
		}, s1({
			transformOrigin: E,
			transform: D.transform
		}, t)), { afterTransform: D.transform }));
		return Q(e, "onDragOrigin", O), O;
	},
	dragControlEnd: function(e, t) {
		return t.datas.isDragOrigin ? (Q(e, "onDragOriginEnd", l1(e, t, {})), !0) : !1;
	},
	dragGroupControlCondition: function(e, t) {
		return this.dragControlCondition(e, t);
	},
	dragGroupControlStart: function(e, t) {
		return !!this.dragControlStart(e, t);
	},
	dragGroupControl: function(e, t) {
		var n = this.dragControl(e, t);
		return n ? (e.transformOrigin = n.transformOrigin, !0) : !1;
	},
	request: function(e) {
		var t = {}, n = e.getRect(), r = 0, i = 0, a = n.transformOrigin, o = [0, 0];
		return {
			isControl: !0,
			requestStart: function() {
				return { datas: t };
			},
			request: function(e) {
				return "deltaOrigin" in e ? (o[0] += e.deltaOrigin[0], o[1] += e.deltaOrigin[1]) : "origin" in e ? (o[0] = e.origin[0] - a[0], o[1] = e.origin[1] - a[1]) : ("x" in e ? r = e.x - n.left : "deltaX" in e && (r += e.deltaX), "y" in e ? i = e.y - n.top : "deltaY" in e && (i += e.deltaY)), {
					datas: t,
					distX: r,
					distY: i,
					distOrigin: o
				};
			},
			requestEnd: function() {
				return {
					datas: t,
					isDrag: !0
				};
			}
		};
	}
};
function e2(e, t, n, r, i) {
	r === void 0 && (r = [0, 0]);
	var a = [];
	return a = !e || e === "0px" ? [] : _n(e), ly(a, t, n, 0, 0, r, i);
}
function t2(e, t, n, r, i) {
	var a = e.state, o = a.width, s = a.height, c = sy(i, e.props.roundRelative, o, s), l = c.raws, u = c.styles, d = function(e, t) {
		return t === void 0 && (t = e.map(function(e) {
			return e.raw;
		})), {
			horizontals: e.map(function(e, n) {
				return e.horizontal ? t[n] : null;
			}).filter(function(e) {
				return e != null;
			}),
			verticals: e.map(function(e, n) {
				return e.vertical ? t[n] : null;
			}).filter(function(e) {
				return e != null;
			})
		};
	}(c.radiusPoses, l), f = d.horizontals, p = d.verticals, m = u.join(" ");
	a.borderRadiusState = m;
	var h = Z(e, t, q({
		horizontals: f,
		verticals: p,
		borderRadius: m,
		width: o,
		height: s,
		delta: r,
		dist: n
	}, s1({ borderRadius: m }, t)));
	return Q(e, "onRound", h), h;
}
function n2(e) {
	var t = e.getState().style, n = t.borderRadius || "";
	if (!n && e.props.groupable) {
		var r = e.moveables[0], i = e.getTargets()[0];
		i && (n = r?.props.target === i ? e.moveables[0]?.state.style.borderRadius ?? "" : d1(i).borderRadius, t.borderRadius = n);
	}
	return n;
}
var r2 = {
	name: "roundable",
	props: [
		"roundable",
		"roundRelative",
		"minRoundControls",
		"maxRoundControls",
		"roundClickable",
		"roundPadding",
		"isDisplayShadowRoundControls"
	],
	events: [
		"roundStart",
		"round",
		"roundEnd",
		"roundGroupStart",
		"roundGroup",
		"roundGroupEnd"
	],
	css: [
		".control.border-radius {\nbackground: #d66;\ncursor: pointer;\nz-index: 3;\n}",
		".control.border-radius.vertical {\nbackground: #d6d;\nz-index: 2;\n}",
		".control.border-radius.virtual {\nopacity: 0.5;\nz-index: 1;\n}",
		":host.round-line-clickable .line.direction {\ncursor: pointer;\n}"
	],
	className: function(e) {
		var t = e.props.roundClickable;
		return t === !0 || t === "line" ? X("round-line-clickable") : "";
	},
	requestStyle: function() {
		return ["borderRadius"];
	},
	requestChildStyle: function() {
		return ["borderRadius"];
	},
	render: function(e, t) {
		var n = e.getState(), r = n.target, i = n.width, a = n.height, o = n.allMatrix, s = n.is3d, c = n.left, l = n.top, u = n.borderRadiusState, d = e.props, f = d.minRoundControls, p = f === void 0 ? [0, 0] : f, m = d.maxRoundControls, h = m === void 0 ? [4, 4] : m, g = d.zoom, _ = d.roundPadding, v = _ === void 0 ? 0 : _, y = d.isDisplayShadowRoundControls, b = d.groupable;
		if (!r) return null;
		var x = u || n2(e), S = s ? 4 : 3, C = e2(x, i, a, p, !0);
		if (!C) return null;
		var w = 0, T = 0, E = b ? [0, 0] : [c, l];
		return C.map(function(e, n) {
			var r = e.horizontal, i = e.vertical, a = e.direction || "", s = Y([], J(e.pos), !1);
			T += Math.abs(r), w += Math.abs(i), r && a.indexOf("n") > -1 && (s[1] -= v), i && a.indexOf("w") > -1 && (s[0] -= v), r && a.indexOf("s") > -1 && (s[1] += v), i && a.indexOf("e") > -1 && (s[0] += v);
			var c = K(i_(o, s, S), E), l = y && y !== "horizontal", u = e.vertical ? w <= h[1] && (l || !e.virtual) : T <= h[0] && (y || !e.virtual);
			return t.createElement("div", {
				key: `borderRadiusControl${n}`,
				className: X("control", "border-radius", e.vertical ? "vertical" : "", e.virtual ? "virtual" : ""),
				"data-radius-index": n,
				style: {
					display: u ? "block" : "none",
					transform: `translate(${c[0]}px, ${c[1]}px) scale(${g})`
				}
			});
		});
	},
	dragControlCondition: function(e, t) {
		if (!t.inputEvent || t.isRequest) return !1;
		var n = t.inputEvent.target.getAttribute("class") || "";
		return n.indexOf("border-radius") > -1 || n.indexOf("moveable-line") > -1 && n.indexOf("moveable-direction") > -1;
	},
	dragGroupControlCondition: function(e, t) {
		return this.dragControlCondition(e, t);
	},
	dragControlStart: function(e, t) {
		var n = t.inputEvent, r = t.datas, i = n.target, a = i.getAttribute("class") || "", o = a.indexOf("border-radius") > -1, s = a.indexOf("moveable-line") > -1 && a.indexOf("moveable-direction") > -1, c = o ? parseInt(i.getAttribute("data-radius-index"), 10) : -1, l = -1;
		if (s) {
			var u = i.getAttribute("data-line-key") || "";
			u && (l = parseInt(u.replace(/render-line-/g, ""), 10), isNaN(l) && (l = -1));
		}
		if (!o && !s) return !1;
		var d = Z(e, t, {});
		if (Q(e, "onRoundStart", d) === !1) return !1;
		r.lineIndex = l, r.controlIndex = c, r.isControl = o, r.isLine = s, su(e, t);
		var f = e.props, p = f.roundRelative, m = f.minRoundControls, h = m === void 0 ? [0, 0] : m, g = e.state, _ = g.width, v = g.height;
		r.isRound = !0, r.prevDist = [0, 0];
		var y = e2(n2(e) || "", _, v, h, !0) || [];
		return r.controlPoses = y, g.borderRadiusState = sy(y, p, _, v).styles.join(" "), d;
	},
	dragControl: function(e, t) {
		var n = t.datas, r = n.controlPoses;
		if (!n.isRound || !n.isControl || !r.length) return !1;
		var i = n.controlIndex, a = J(fu(t), 2), o = a[0], s = a[1], c = [o, s], l = K(c, n.prevDist), u = e.props.maxRoundControls, d = u === void 0 ? [4, 4] : u, f = e.state, p = f.width, m = f.height, h = r[i], g = h.vertical, _ = h.horizontal, v = r.map(function(e) {
			var t = e.horizontal, n = e.vertical, r = [t * _ * c[0], n * g * c[1]];
			if (t) {
				if (d[0] === 1 || d[0] < 4 && t !== _) return r;
			} else if (d[1] === 0) return r[1] = n * _ * c[0] / p * m, r;
			else if (g && (d[1] === 1 || d[1] < 4 && n !== g)) return r;
			return [0, 0];
		});
		v[i] = c;
		var y = r.map(function(e, t) {
			return q(q({}, e), { pos: ra(e.pos, v[t]) });
		});
		return i < 4 ? y.slice(0, i + 1).forEach(function(e) {
			e.virtual = !1;
		}) : y.slice(4, i + 1).forEach(function(e) {
			e.virtual = !1;
		}), n.prevDist = [o, s], t2(e, t, c, l, y);
	},
	dragControlEnd: function(e, t) {
		var n = e.state;
		n.borderRadiusState = "";
		var r = t.datas, i = t.isDouble;
		if (!r.isRound) return !1;
		var a = r.isControl, o = r.controlIndex, s = r.isLine, c = r.lineIndex, l = r.controlPoses, u = l.filter(function(e) {
			return e.virtual;
		}).length, d = e.props.roundClickable, f = d === void 0 || d;
		if (i && f) {
			if (a && (f === !0 || f === "control")) o < 4 ? l.slice(o, 4).forEach(function(e) {
				e.virtual = !0;
			}) : l.slice(o).forEach(function(e) {
				e.virtual = !0;
			});
			else if (s && (f === !0 || f === "line")) {
				var p = J(ou(e, t), 2);
				(function(e, t, n, r) {
					var i = e.filter(function(e) {
						var t = e.virtual;
						return e.horizontal && !t;
					}).length, a = e.filter(function(e) {
						var t = e.virtual;
						return e.vertical && !t;
					}).length, o = -1;
					if (t === 0 && (i === 0 ? o = 0 : i === 1 && (o = 1)), t === 2 && (i <= 2 ? o = 2 : i <= 3 && (o = 3)), t === 3 && (a === 0 ? o = 4 : a < 4 && (o = 7)), t === 1 && (a <= 1 ? o = 5 : a <= 2 && (o = 6)), o !== -1 && e[o].virtual) {
						var s = e[o];
						(function(e, t) {
							t < 4 ? e.slice(0, t + 1).forEach(function(e) {
								e.virtual = !1;
							}) : (e[0].virtual && (e[0].virtual = !1), e.slice(4, t + 1).forEach(function(e) {
								e.virtual = !1;
							}));
						})(e, o), o < 4 ? s.pos[0] = n : s.pos[1] = r;
					}
				})(l, c, p[0], p[1]);
			}
			u !== l.filter(function(e) {
				return e.virtual;
			}).length && t2(e, t, [0, 0], [0, 0], l);
		}
		var m = l1(e, t, {});
		return Q(e, "onRoundEnd", m), n.borderRadiusState = "", m;
	},
	dragGroupControlStart: function(e, t) {
		var n = this.dragControlStart(e, t);
		if (!n) return !1;
		var r = e.moveables, i = e.props.targets, a = ef(e, "roundable", t);
		return Q(e, "onRoundGroupStart", q({
			targets: e.props.targets,
			events: a.map(function(e, t) {
				return q(q({}, e), {
					target: i[t],
					moveable: r[t],
					currentTarget: r[t]
				});
			})
		}, n)), n;
	},
	dragGroupControl: function(e, t) {
		var n = this.dragControl(e, t);
		if (!n) return !1;
		var r = e.moveables, i = e.props.targets, a = ef(e, "roundable", t), o = q({
			targets: e.props.targets,
			events: a.map(function(e, t) {
				return q(q(q({}, e), {
					target: i[t],
					moveable: r[t],
					currentTarget: r[t]
				}), s1({ borderRadius: n.borderRadius }, e));
			})
		}, n);
		return Q(e, "onRoundGroup", o), o;
	},
	dragGroupControlEnd: function(e, t) {
		var n = e.moveables, r = e.props.targets, i = ef(e, "roundable", t);
		u1(e, "onRound", function(t) {
			Q(e, "onRoundGroup", q({
				targets: e.props.targets,
				events: i.map(function(e, i) {
					return q(q(q({}, e), {
						target: r[i],
						moveable: n[i],
						currentTarget: n[i]
					}), s1({ borderRadius: t.borderRadius }, e));
				})
			}, t));
		});
		var a = this.dragControlEnd(e, t);
		if (!a) return !1;
		var o = q({
			targets: e.props.targets,
			events: i.map(function(e, t) {
				return q(q({}, e), {
					target: r[t],
					moveable: n[t],
					currentTarget: n[t],
					lastEvent: e.datas?.lastEvent
				});
			})
		}, a);
		return Q(e, "onRoundGroupEnd", o), o;
	},
	unset: function(e) {
		e.state.borderRadiusState = "";
	}
}, i2 = {
	isPinch: !0,
	name: "beforeRenderable",
	props: [],
	events: [
		"beforeRenderStart",
		"beforeRender",
		"beforeRenderEnd",
		"beforeRenderGroupStart",
		"beforeRenderGroup",
		"beforeRenderGroupEnd"
	],
	dragRelation: "weak",
	setTransform: function(e, t) {
		var n = e.state, r = n.is3d, i = n.targetMatrix, a = n.inlineTransform, o = r ? `matrix3d(${i.join(",")})` : `matrix(${aa(i, !0)})`, s = !a || a === "none" ? o : a;
		t.datas.startTransforms = function(e, t) {
			var n = ha(t ? 4 : 3);
			return e === `matrix${t ? "3d" : ""}(${n.join(",")})` || e === "matrix(1,0,0,1,0,0)";
		}(s, r) ? [] : _n(s);
	},
	resetStyle: function(e) {
		var t = e.datas;
		t.nextStyle = {}, t.nextTransforms = e.datas.startTransforms, t.nextTransformAppendedIndexes = [];
	},
	fillDragStartParams: function(e, t) {
		return Z(e, t, {
			setTransform: function(e) {
				t.datas.startTransforms = ln(e) ? e : _n(e);
			},
			isPinch: !!t.isPinch
		});
	},
	fillDragParams: function(e, t) {
		return Z(e, t, { isPinch: !!t.isPinch });
	},
	dragStart: function(e, t) {
		this.setTransform(e, t), this.resetStyle(t), Q(e, "onBeforeRenderStart", this.fillDragStartParams(e, t));
	},
	drag: function(e, t) {
		t.datas.startTransforms || this.setTransform(e, t), this.resetStyle(t), Q(e, "onBeforeRender", Z(e, t, { isPinch: !!t.isPinch }));
	},
	dragEnd: function(e, t) {
		t.datas.startTransforms || (this.setTransform(e, t), this.resetStyle(t)), Q(e, "onBeforeRenderEnd", Z(e, t, {
			isPinch: !!t.isPinch,
			isDrag: t.isDrag
		}));
	},
	dragGroupStart: function(e, t) {
		var n = this;
		this.dragStart(e, t);
		var r = ef(e, "beforeRenderable", t), i = e.moveables, a = r.map(function(e, t) {
			var r = i[t];
			return n.setTransform(r, e), n.resetStyle(e), n.fillDragStartParams(r, e);
		});
		Q(e, "onBeforeRenderGroupStart", Z(e, t, {
			isPinch: !!t.isPinch,
			targets: e.props.targets,
			setTransform: function() {},
			events: a
		}));
	},
	dragGroup: function(e, t) {
		var n = this;
		this.drag(e, t);
		var r = ef(e, "beforeRenderable", t), i = e.moveables, a = r.map(function(e, t) {
			var r = i[t];
			return n.resetStyle(e), n.fillDragParams(r, e);
		});
		Q(e, "onBeforeRenderGroup", Z(e, t, {
			isPinch: !!t.isPinch,
			targets: e.props.targets,
			events: a
		}));
	},
	dragGroupEnd: function(e, t) {
		this.dragEnd(e, t), Q(e, "onBeforeRenderGroupEnd", Z(e, t, {
			isPinch: !!t.isPinch,
			isDrag: t.isDrag,
			targets: e.props.targets
		}));
	},
	dragControlStart: function(e, t) {
		return this.dragStart(e, t);
	},
	dragControl: function(e, t) {
		return this.drag(e, t);
	},
	dragControlEnd: function(e, t) {
		return this.dragEnd(e, t);
	},
	dragGroupControlStart: function(e, t) {
		return this.dragGroupStart(e, t);
	},
	dragGroupControl: function(e, t) {
		return this.dragGroup(e, t);
	},
	dragGroupControlEnd: function(e, t) {
		return this.dragGroupEnd(e, t);
	}
}, a2 = {
	name: "renderable",
	props: [],
	events: [
		"renderStart",
		"render",
		"renderEnd",
		"renderGroupStart",
		"renderGroup",
		"renderGroupEnd"
	],
	dragRelation: "weak",
	dragStart: function(e, t) {
		Q(e, "onRenderStart", Z(e, t, { isPinch: !!t.isPinch }));
	},
	drag: function(e, t) {
		Q(e, "onRender", this.fillDragParams(e, t));
	},
	dragAfter: function(e, t) {
		return this.drag(e, t);
	},
	dragEnd: function(e, t) {
		Q(e, "onRenderEnd", this.fillDragEndParams(e, t));
	},
	dragGroupStart: function(e, t) {
		Q(e, "onRenderGroupStart", Z(e, t, {
			isPinch: !!t.isPinch,
			targets: e.props.targets
		}));
	},
	dragGroup: function(e, t) {
		var n = this, r = ef(e, "beforeRenderable", t), i = e.moveables, a = r.map(function(e, t) {
			var r = i[t];
			return n.fillDragParams(r, e);
		});
		Q(e, "onRenderGroup", Z(e, t, q(q({
			isPinch: !!t.isPinch,
			targets: e.props.targets,
			transform: ad(t),
			transformObject: {}
		}, s1(od(t))), { events: a })));
	},
	dragGroupEnd: function(e, t) {
		var n = this, r = ef(e, "beforeRenderable", t), i = e.moveables, a = r.map(function(e, t) {
			var r = i[t];
			return n.fillDragEndParams(r, e);
		});
		Q(e, "onRenderGroupEnd", Z(e, t, q({
			isPinch: !!t.isPinch,
			isDrag: t.isDrag,
			targets: e.props.targets,
			events: a,
			transformObject: {},
			transform: ad(t)
		}, s1(od(t)))));
	},
	dragControlStart: function(e, t) {
		return this.dragStart(e, t);
	},
	dragControl: function(e, t) {
		return this.drag(e, t);
	},
	dragControlAfter: function(e, t) {
		return this.dragAfter(e, t);
	},
	dragControlEnd: function(e, t) {
		return this.dragEnd(e, t);
	},
	dragGroupControlStart: function(e, t) {
		return this.dragGroupStart(e, t);
	},
	dragGroupControl: function(e, t) {
		return this.dragGroup(e, t);
	},
	dragGroupControlEnd: function(e, t) {
		return this.dragGroupEnd(e, t);
	},
	fillDragParams: function(e, t) {
		var n = {};
		return io(id(t) || []).forEach(function(e) {
			n[e.name] = e.functionValue;
		}), Z(e, t, q({
			isPinch: !!t.isPinch,
			transformObject: n,
			transform: ad(t)
		}, s1(od(t))));
	},
	fillDragEndParams: function(e, t) {
		var n = {};
		return io(id(t) || []).forEach(function(e) {
			n[e.name] = e.functionValue;
		}), Z(e, t, q({
			isPinch: !!t.isPinch,
			isDrag: t.isDrag,
			transformObject: n,
			transform: ad(t)
		}, s1(od(t))));
	}
};
function o2(e, t, n, r, i, a, o) {
	a.clientDistX = a.distX, a.clientDistY = a.distY;
	var s = i === "Start", c = i === "End", l = i === "After", u = e.state.target, d = a.isRequest, f = r.indexOf("Control") > -1;
	if (!u || s && f && !d && e.areaElement === a.inputEvent.target) return !1;
	var p = Y([], J(t), !1);
	if (d) {
		var m = a.requestAble;
		p.some(function(e) {
			return e.name === m;
		}) || p.push.apply(p, Y([], J(e.props.ables.filter(function(e) {
			return e.name === m;
		})), !1));
	}
	if (!p.length || p.every(function(e) {
		return e.dragRelation;
	})) return !1;
	var h = a.inputEvent, g;
	c && h && (g = document.elementFromPoint(a.clientX, a.clientY) || h.target);
	var _ = !1, v = function() {
		var e;
		_ = !0, (e = a.stop) == null || e.call(a);
	}, y = s && (!e.targetGesto || !e.controlGesto || !e.targetGesto.isFlag() || !e.controlGesto.isFlag());
	y && e.updateRect(i, !0, !1);
	var b = a.datas, x = f ? "controlGesto" : "targetGesto", S = e[x], C = function(t, n, r) {
		if (!(n in t) || S !== e[x]) return !1;
		var i = t.name, o = b[i] || (b[i] = {});
		if (s && (o.isEventStart = !r || !t[r] || t[r](e, a)), !o.isEventStart) return !1;
		var c = t[n](e, q(q({}, a), {
			stop: v,
			datas: o,
			originalDatas: b,
			inputTarget: g
		}));
		return e._emitter.off(), s && c === !1 && (o.isEventStart = !1), c;
	};
	y && p.forEach(function(t) {
		t.unset && t.unset(e);
	}), C(i2, `drag${r}${i}`);
	var w = 0, T = 0;
	n.forEach(function(t) {
		if (_) return !1;
		var n = `${t}${r}${i}`, o = `${t}${r}Condition`;
		i === "" && !d && t0(e.state, a);
		var c = p.filter(function(e) {
			return e[n];
		});
		c = c.filter(function(e, t) {
			return e.name && c.indexOf(e) === t;
		});
		var l = c.filter(function(e) {
			return C(e, n, o);
		}).length;
		_ && ++w, l && ++T, !_ && s && c.length && !l && (w += +!!c.filter(function(e) {
			return b[e.name].isEventStart ? e.dragRelation !== "strong" : !1;
		}).length);
	}), (!l || T) && C(a2, `drag${r}${i}`);
	var E = S !== e[x] || w === n.length;
	return (c || _ || E) && (e.state.gestos = {}, e.moveables && e.moveables.forEach(function(e) {
		e.state.gestos = {};
	}), p.forEach(function(t) {
		t.unset && t.unset(e);
	})), s && !E && !d && T && e.props.preventDefault && a?.preventDefault(), e.isUnmounted || E ? !1 : ((!s && T && !o || c) && (e.props.flushSync || lg)(function() {
		e.updateRect(c ? i : "", !0, !1), e.forceUpdate();
	}), s || c || l || !T || o || o2(e, t, n, r, i + "After", a), !0);
}
function s2(e, t) {
	return function(n, r) {
		r === void 0 && (r = n.inputEvent.target);
		var i = r, a = e.areaElement, o = e._dragTarget;
		return !o || !t && e.controlGesto?.isFlag() ? !1 : i === o || o.contains(i) || i === a || !e.isMoveableElement(i) && !e.controlBox.contains(i) || ei(i, "moveable-area") || ei(i, "moveable-padding") || ei(i, "moveable-edgeDraggable");
	};
}
function c2(e, t, n) {
	var r = e.controlBox, i = [], a = e.props, o = a.dragArea, s = e.state.target, c = a.dragTarget;
	i.push(r), (!o || c) && i.push(t), !o && c && s && t !== s && a.dragTargetSelf && i.push(s);
	var l = s2(e);
	return u2(e, i, "targetAbles", n, {
		dragStart: l,
		pinchStart: l
	});
}
function l2(e, t) {
	var n = e.controlBox, r = [];
	r.push(n);
	var i = s2(e, !0), a = function(e, t) {
		return t === void 0 && (t = e.inputEvent.target), t === n || !i(e, t);
	};
	return u2(e, r, "controlAbles", t, {
		dragStart: a,
		pinchStart: a
	});
}
function u2(e, t, n, r, i) {
	i === void 0 && (i = {});
	var a = n === "targetAbles", o = e.props, s = o.pinchOutside, c = o.pinchThreshold, l = o.preventClickEventOnDrag, u = o.preventClickDefault, d = o.checkInput, f = o.dragFocusedInput, p = o.preventDefault, m = p === void 0 || p, h = o.preventRightClick, g = h === void 0 || h, _ = o.preventWheelClick, v = new oc(t, {
		preventDefault: m,
		preventRightClick: g,
		preventWheelClick: _ === void 0 || _,
		container: s0(o.dragContainer, !0) || ci(e.getControlBoxElement()),
		pinchThreshold: c,
		pinchOutside: s,
		preventClickEventOnDrag: a ? l : !1,
		preventClickEventOnDragStart: a ? u : !1,
		preventClickEventByCondition: a ? null : function(t) {
			return e.controlBox.contains(t.target);
		},
		checkInput: a ? d : !1,
		dragFocusedInput: f
	}), y = r === "Control";
	return ["drag", "pinch"].forEach(function(t) {
		[
			"Start",
			"",
			"End"
		].forEach(function(a) {
			v.on(`${t}${a}`, function(o) {
				var s, c = o.eventType, l = t === "drag" && o.isPinch;
				if (i[c] && !i[c](o)) o.stop();
				else if (!l) {
					var u = t === "drag" ? [t] : ["drag", t];
					o2(e, Y([], J(e[n]), !1), u, r, a, o) ? (e.props.stopPropagation || a === "Start" && y) && ((s = o?.inputEvent) == null || s.stopPropagation()) : o.stop();
				}
			});
		});
	}), v;
}
var d2 = /*#__PURE__*/ function() {
	function e(e, t, n) {
		var r = this;
		this.target = e, this.moveable = t, this.eventName = n, this.ables = [], this._onEvent = function(e) {
			var t = r.eventName, n = r.moveable;
			n.state.disableNativeEvent || r.ables.forEach(function(r) {
				r[t](n, { inputEvent: e });
			});
		}, e.addEventListener(n.toLowerCase(), this._onEvent);
	}
	return e.prototype.setAbles = function(e) {
		this.ables = e;
	}, e.prototype.destroy = function() {
		this.target.removeEventListener(this.eventName.toLowerCase(), this._onEvent), this.target = null, this.moveable = null;
	}, e;
}();
function f2(e, t, n, r, i, a) {
	a === void 0 && (a = []);
	var o = 1, s = [0, 0], c = h_(), l = h_(), u = h_(), d = h_(), f = [0, 0], p = {}, m = function(e, t, n, r) {
		n === void 0 && (n = t);
		var i = 0, a = 0, o = 0, s = {}, c = p_(e);
		if (e && (i = c.offsetWidth, a = c.offsetHeight), e) {
			var l = function(e, t, n, r) {
				n === void 0 && (n = t);
				var i = fd(e, t), a = i.matrixes, o = i.is3d, s = i.targetMatrix, c = i.transformOrigin, l = i.targetOrigin, u = i.offsetContainer, d = i.hasFixed, f = i.zoom, p = function(e, t) {
					if (hd) {
						var n = ar(hd, function(n) {
							return n[0][0] == e && n[0][1] == t;
						});
						if (n) return n[1];
					}
					var r = fd(e, t, !0);
					return hd && hd.push([[e, t], r]), r;
				}(u, n), m = p.matrixes, h = p.is3d, g = p.offsetContainer, _ = p.zoom, v = 4, y = e.tagName.toLowerCase() !== "svg" && "ownerSVGElement" in e, b = s, x = ha(v), S = ha(v), C = ha(v), w = ha(v), T = a.length, E = m.map(function(e) {
					return q(q({}, e), { matrix: e.matrix ? Y([], J(e.matrix), !1) : void 0 });
				}).reverse();
				a.reverse(), !o && (b = ea(b, 3, 4), _g(a)), !h && _g(E), E.forEach(function(e) {
					S = na(S, e.matrix, v);
				});
				var D = n || si(e), O = E[0]?.target || mg(D, D, !0).offsetParent, k = E.slice(1).reduce(function(e, t) {
					return na(e, t.matrix, v);
				}, ha(v));
				a.forEach(function(e, t) {
					T - 2 === t && (C = x.slice()), T - 1 === t && (w = x.slice()), e.matrix ||= _a(function(e, t, n, r, i) {
						var a, o = e.target, s = e.origin, c = t.matrix, l = p_(o), u = l.offsetWidth, d = l.offsetHeight, f = n.getBoundingClientRect(), p = [0, 0];
						n === si(n) && (p = gg(o, !0));
						for (var m = o.getBoundingClientRect(), h = m.left - f.left + n.scrollLeft - (n.clientLeft || 0) + p[0], g = m.top - f.top + n.scrollTop - (n.clientTop || 0) + p[1], _ = m.width, v = m.height, y = ta(r, i, c), b = s_(y, u, d, r), x = b.left, S = b.top, C = b.width, w = b.height, T = i_(y, s, r), E = K(T, [x, S]), D = [h + E[0] * _ / C, g + E[1] * v / w], O = [0, 0], k = 0; ++k < 10;) {
							var A = hi(i, r);
							a = J(K(i_(A, D, r), i_(A, T, r)), 2), O[0] = a[0], O[1] = a[1];
							var j = s_(ta(r, i, _a(O, r), c), u, d, r), M = j.left, N = j.top, P = M - h, F = N - g;
							if ($(P) < 2 && $(F) < 2) break;
							D[0] -= P, D[1] -= F;
						}
						return O.map(function(e) {
							return Math.round(e);
						});
					}(e, a[t + 1], O, v, na(k, x, v)), v), x = na(x, e.matrix, v);
				});
				var A = !y && o;
				b ||= ha(A ? 4 : 3);
				var j = t_(y && b.length === 16 ? ea(b, 4, 3) : b, A), M = S;
				return S = mi(S, v, v), {
					hasZoom: f !== 1 || _ !== 1,
					hasFixed: d,
					matrixes: a,
					rootMatrix: S,
					originalRootMatrix: M,
					beforeMatrix: C,
					offsetMatrix: w,
					allMatrix: x,
					targetMatrix: b,
					targetTransform: j,
					inlineTransform: e.style.transform,
					transformOrigin: c,
					targetOrigin: l,
					is3d: !0,
					offsetContainer: u,
					offsetRootContainer: g
				};
			}(e, t, n, r), u = au(l.allMatrix, l.transformOrigin, i, a);
			s = q(q({}, l), u);
			var d = au(l.allMatrix, [50, 50], 100, 100);
			o = m_([d.pos1, d.pos2], d.direction);
		}
		return q(q(q({
			hasZoom: !1,
			width: i,
			height: a,
			rotation: o
		}, c), {
			originalRootMatrix: ha(4),
			rootMatrix: ha(4),
			beforeMatrix: ha(4),
			offsetMatrix: ha(4),
			allMatrix: ha(4),
			targetMatrix: ha(4),
			targetTransform: "",
			inlineTransform: "",
			transformOrigin: [0, 0],
			targetOrigin: [0, 0],
			is3d: !0,
			left: 0,
			top: 0,
			right: 0,
			bottom: 0,
			origin: [0, 0],
			pos1: [0, 0],
			pos2: [0, 0],
			pos3: [0, 0],
			pos4: [0, 0],
			direction: 1,
			hasFixed: !1,
			offsetContainer: null,
			offsetRootContainer: null,
			matrixes: []
		}), s);
	}(t, n, i, !0);
	if (t) {
		var h = _d(t);
		a.forEach(function(e) {
			p[e] = h(e);
		});
		var g = m.is3d ? 4 : 3, _ = au(m.offsetMatrix, ra(m.transformOrigin, gi(m.targetMatrix, g)), m.width, m.height);
		o = _.direction, s = ra(_.origin, [_.left - m.left, _.top - m.top]), d = e1(m.offsetRootContainer);
		var v = mg(r, r, !0).offsetParent || m.offsetRootContainer;
		if (m.hasZoom) {
			var y = au(na(m.originalRootMatrix, m.allMatrix), m.transformOrigin, m.width, m.height), b = au(m.originalRootMatrix, fg(_d(v)("transformOrigin")).map(function(e) {
				return parseFloat(e);
			}), v.offsetWidth, v.offsetHeight);
			if (c = __(y, d), u = __(b, d, v, !0), e) {
				var x = y.left, S = y.top;
				l = __({
					left: x,
					top: S,
					bottom: S,
					right: S
				}, d);
			}
		} else {
			c = e1(t), u = function(e) {
				var t = md?.get(e);
				if (t) return t;
				var n = e1(e, !0);
				return md && md.set(e, n), n;
			}(v), e && (l = e1(e));
			var C = u.left, w = u.top, T = u.clientLeft, E = u.clientTop, D = [c.left - C, c.top - w];
			f = K(e0(m.rootMatrix, D, 4), [T + m.left, E + m.top]);
		}
	}
	return q({
		targetClientRect: c,
		containerClientRect: u,
		moveableClientRect: l,
		rootContainerClientRect: d,
		beforeDirection: o,
		beforeOrigin: s,
		originalBeforeOrigin: s,
		target: t,
		style: p,
		offsetDelta: f
	}, m);
}
function p2(e) {
	var t = e.pos1, n = e.pos2, r = e.pos3, i = e.pos4;
	if (!t || !n || !r || !i) return null;
	var a = cs([
		t,
		n,
		r,
		i
	]), o = [a.minX, a.minY], s = K(e.origin, o);
	return t = K(t, o), n = K(n, o), r = K(r, o), i = K(i, o), q(q({}, e), {
		left: e.left,
		top: e.top,
		posDelta: o,
		pos1: t,
		pos2: n,
		pos3: r,
		pos4: i,
		origin: s,
		beforeOrigin: s,
		isPersisted: !0
	});
}
var m2 = /*#__PURE__*/ function(e) {
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.state = q({
			container: null,
			gestos: {},
			renderLines: [
				[[0, 0], [0, 0]],
				[[0, 0], [0, 0]],
				[[0, 0], [0, 0]],
				[[0, 0], [0, 0]]
			],
			renderPoses: [
				[0, 0],
				[0, 0],
				[0, 0],
				[0, 0]
			],
			disableNativeEvent: !1,
			posDelta: [0, 0]
		}, f2(null)), t.renderState = {}, t.enabledAbles = [], t.targetAbles = [], t.controlAbles = [], t.rotation = 0, t.scale = [1, 1], t.isMoveableMounted = !1, t.isUnmounted = !1, t.events = {
			mouseEnter: null,
			mouseLeave: null
		}, t._emitter = new _o(), t._prevOriginalDragTarget = null, t._originalDragTarget = null, t._prevDragTarget = null, t._dragTarget = null, t._prevPropTarget = null, t._propTarget = null, t._prevDragArea = !1, t._isPropTargetChanged = !1, t._hasFirstTarget = !1, t._reiszeObserver = null, t._observerId = 0, t._mutationObserver = null, t._rootContainer = null, t._viewContainer = null, t._viewClassNames = [], t._store = {}, t.checkUpdateRect = function() {
			if (!t.isDragging()) {
				var e = t.props.parentMoveable;
				e ? e.checkUpdateRect() : (sr(t._observerId), t._observerId = or(function() {
					t.isDragging() || t.updateRect();
				}));
			}
		}, t._onPreventClick = function(e) {
			e.stopPropagation(), e.preventDefault();
		}, t;
	}
	return dc(t, e), t.prototype.render = function() {
		var e = this.props, t = this.getState(), n = e.parentPosition, r = e.className, i = e.target, a = e.zoom, o = e.cspNonce, s = e.translateZ, c = e.cssStyled, l = e.groupable, u = e.linePadding, d = e.controlPadding;
		this._checkUpdateRootContainer(), this.checkUpdate(), this.updateRenderPoses();
		var f = J(n || [0, 0], 2), p = f[0], m = f[1], h = t.left, g = t.top, _ = t.target, v = t.direction, y = t.hasFixed, b = t.offsetDelta, x = e.targets, S = this.isDragging(), C = {};
		this.getEnabledAbles().forEach(function(e) {
			C[`data-able-${e.name.toLowerCase()}`] = !0;
		});
		var w = this._getAbleClassName(), T = x && x.length && (_ || l) || i || !this._hasFirstTarget && this.state.isPersisted, E = this.controlBox || this.props.firstRenderState || this.props.persistData, D = [h - p, g - m];
		!l && e.useAccuratePosition && (D[0] += b[0], D[1] += b[1]);
		var O = {
			position: y ? "fixed" : "absolute",
			display: T ? "block" : "none",
			visibility: E ? "visible" : "hidden",
			transform: `translate3d(${D[0]}px, ${D[1]}px, ${s})`,
			"--zoom": a,
			"--zoompx": `${a}px`
		};
		return u && (O["--moveable-line-padding"] = u), d && (O["--moveable-control-padding"] = d), U.createElement(c, q({
			cspNonce: o,
			ref: dt(this, "controlBox"),
			className: `${X("control-box", v === -1 ? "reverse" : "", S ? "dragging" : "")} ${w} ${r}`
		}, C, {
			onClick: this._onPreventClick,
			style: O
		}), this.renderAbles(), this._renderLines());
	}, t.prototype.componentDidMount = function() {
		this.isMoveableMounted = !0, this.isUnmounted = !1;
		var e = this.props, t = e.parentMoveable, n = e.container;
		this._checkUpdateRootContainer(), this._checkUpdateViewContainer(), this._updateTargets(), this._updateNativeEvents(), this._updateEvents(), this.updateCheckInput(), this._updateObserver(this.props), n || t || this.state.isPersisted || (this.updateRect("", !1, !1), this.forceUpdate());
	}, t.prototype.componentDidUpdate = function(e) {
		this._checkUpdateRootContainer(), this._checkUpdateViewContainer(), this._updateNativeEvents(), this._updateTargets(), this._updateEvents(), this.updateCheckInput(), this._updateObserver(e);
	}, t.prototype.componentWillUnmount = function() {
		var e, t;
		this.isMoveableMounted = !1, this.isUnmounted = !0, this._emitter.off(), (e = this._reiszeObserver) == null || e.disconnect(), (t = this._mutationObserver) == null || t.disconnect(), this._viewContainer && this._changeAbleViewClassNames([]), o1(this, !1), o1(this, !0);
		var n = this.events;
		for (var r in n) {
			var i = n[r];
			i && i.destroy();
		}
	}, t.prototype.getTargets = function() {
		var e = this.props.target;
		return e ? [e] : [];
	}, t.prototype.getAble = function(e) {
		return ar(this.props.ables || [], function(t) {
			return t.name === e;
		});
	}, t.prototype.getContainer = function() {
		var e = this.props, t = e.parentMoveable, n = e.wrapperMoveable;
		return e.container || n && n.getContainer() || t && t.getContainer() || this.controlBox.parentElement;
	}, t.prototype.getControlBoxElement = function() {
		return this.controlBox;
	}, t.prototype.getDragElement = function() {
		return this._dragTarget;
	}, t.prototype.isMoveableElement = function(e) {
		return e && (e.getAttribute?.call(e, "class") || "").indexOf(ll) > -1;
	}, t.prototype.dragStart = function(e, t) {
		t === void 0 && (t = e.target);
		var n = this.targetGesto, r = this.controlGesto;
		return n && s2(this)({ inputEvent: e }, t) ? n.isFlag() || n.triggerDragStart(e) : r && this.isMoveableElement(t) && (r.isFlag() || r.triggerDragStart(e)), this;
	}, t.prototype.hitTest = function(e) {
		var t = this.state, n = t.target, r = t.pos1, i = t.pos2, a = t.pos3, o = t.pos4, s = t.targetClientRect;
		if (!n) return 0;
		var c;
		if (ui(e)) {
			var l = e.getBoundingClientRect();
			c = {
				left: l.left,
				top: l.top,
				width: l.width,
				height: l.height
			};
		} else c = q({
			width: 0,
			height: 0
		}, e);
		var u = c.left, d = c.top, f = c.width, p = c.height, m = ss([
			r,
			i,
			o,
			a
		], s), h = function(e, t) {
			return os(function(e, t) {
				var n = e.slice(), r = t.slice();
				hr(n) === -1 && n.reverse(), hr(r) === -1 && r.reverse();
				var i = ps(n), a = ps(r), o = i.map(function(e) {
					return us(e[0], e[1]);
				}), s = a.map(function(e) {
					return us(e[0], e[1]);
				}), c = [];
				o.forEach(function(e, t) {
					var n = i[t], o = [];
					s.forEach(function(r, i) {
						var s = fs(ds(e, r), [n, a[i]]);
						o.push.apply(o, s.map(function(e) {
							return {
								index1: t,
								index2: i,
								pos: e,
								type: "intersection"
							};
						}));
					}), o.sort(function(e, t) {
						return gr(n[0], e.pos) - gr(n[0], t.pos);
					}), c.push.apply(c, o), ls(n[1], r) && c.push({
						index1: t,
						index2: -1,
						pos: n[1],
						type: "inside"
					});
				}), a.forEach(function(e, t) {
					if (ls(e[1], n)) {
						var r = !1, i = ir(c, function(e) {
							return e.index2 === t ? (r = !0, !1) : !!r;
						});
						i === -1 && (r = !1, i = ir(c, function(e) {
							var n = e.index1, i = e.index2;
							return n === -1 && i + 1 === t ? (r = !0, !1) : !!r;
						})), i === -1 ? c.push({
							index1: -1,
							index2: t,
							pos: e[1],
							type: "inside"
						}) : c.splice(i, 0, {
							index1: -1,
							index2: t,
							pos: e[1],
							type: "inside"
						});
					}
				});
				var l = {};
				return c.filter(function(e) {
					var t = e.pos, n = t[0] + "x" + t[1];
					return !l[n] && (l[n] = !0, !0);
				});
			}(e, t).map(function(e) {
				return e.pos;
			}));
		}(m, [
			[u, d],
			[u + f, d],
			[u + f, d + p],
			[u, d + p]
		]), g = os(m);
		return !h || !g ? 0 : Math.min(100, h / g * 100);
	}, t.prototype.isInside = function(e, t) {
		var n = this.state, r = n.target, i = n.pos1, a = n.pos2, o = n.pos3, s = n.pos4, c = n.targetClientRect;
		return r ? ls([e, t], ss([
			i,
			a,
			s,
			o
		], c)) : !1;
	}, t.prototype.updateRect = function(e, t, n) {
		n === void 0 && (n = !0);
		var r = this.props, i = !r.parentPosition && !r.wrapperMoveable;
		i && gd(!0);
		var a = r.parentMoveable, o = this.state.target || r.target, s = this.getContainer(), c = a ? a._rootContainer : this._rootContainer, l = f2(this.controlBox, o, s, s, c || s, this._getRequestStyles());
		if (!o && this._hasFirstTarget && r.persistData) {
			var u = p2(r.persistData);
			for (var d in u) l[d] = u[d];
		}
		i && gd(), this.updateState(l, !a && n);
	}, t.prototype.isDragging = function(e) {
		var t = this.targetGesto, n = this.controlGesto;
		if (t?.isFlag()) {
			if (!e) return !0;
			var r = t.getEventData();
			return !!r[e]?.isEventStart;
		}
		if (n?.isFlag()) {
			if (!e) return !0;
			var r = n.getEventData();
			return !!r[e]?.isEventStart;
		}
		return !1;
	}, t.prototype.updateTarget = function(e) {
		this.updateRect(e, !0);
	}, t.prototype.getRect = function() {
		var e = this.state, t = i1(this.state), n = J(t, 4), r = n[0], i = n[1], a = n[2], o = n[3], s = o_(t), c = e.width, l = e.height, u = s.width, d = s.height, f = s.left, p = s.top, m = [e.left, e.top], h = ra(m, e.origin);
		return {
			width: u,
			height: d,
			left: f,
			top: p,
			pos1: r,
			pos2: i,
			pos3: a,
			pos4: o,
			offsetWidth: c,
			offsetHeight: l,
			beforeOrigin: ra(m, e.beforeOrigin),
			origin: h,
			transformOrigin: e.transformOrigin,
			rotation: this.getRotation()
		};
	}, t.prototype.getManager = function() {
		return this;
	}, t.prototype.stopDrag = function(e) {
		if (!e || e === "target") {
			var t = this.targetGesto;
			t?.isIdle() === !1 && a1(this, !1), t?.stop();
		}
		if (!e || e === "control") {
			var t = this.controlGesto;
			t?.isIdle() === !1 && a1(this, !0), t?.stop();
		}
	}, t.prototype.getRotation = function() {
		var e = this.state;
		return function(e, t, n) {
			var r = mr(e, t) / Math.PI * 180;
			return r = n >= 0 ? r : 180 - r, r = r >= 0 ? r : 360 + r;
		}(e.pos1, e.pos2, e.direction);
	}, t.prototype.request = function(e, t, n) {
		t === void 0 && (t = {});
		var r = this, i = r.props, a = i.parentMoveable || i.wrapperMoveable || r, o = a.props.ables, s = i.groupable, c = ar(o, function(t) {
			return t.name === e;
		});
		if (this.isDragging() || !c || !c.request) return {
			request: function() {
				return this;
			},
			requestEnd: function() {
				return this;
			}
		};
		var l = c.request(r), u = n || t.isInstant, d = l.isControl ? "controlAbles" : "targetAbles", f = `${s ? "Group" : ""}${l.isControl ? "Control" : ""}`, p = Y([], J(a[d]), !1), m = {
			request: function(t) {
				return o2(r, p, ["drag"], f, "", q(q({}, l.request(t)), {
					requestAble: e,
					isRequest: !0
				}), u), m;
			},
			requestEnd: function() {
				return o2(r, p, ["drag"], f, "End", q(q({}, l.requestEnd()), {
					requestAble: e,
					isRequest: !0
				}), u), m;
			}
		};
		return o2(r, p, ["drag"], f, "Start", q(q({}, l.requestStart(t)), {
			requestAble: e,
			isRequest: !0
		}), u), u ? m.request(t).requestEnd() : m;
	}, t.prototype.getMoveables = function() {
		return [this];
	}, t.prototype.destroy = function() {
		this.componentWillUnmount();
	}, t.prototype.updateRenderPoses = function() {
		var e = this.getState(), t = this.props, n = t.padding, r = e.originalBeforeOrigin, i = e.transformOrigin, a = e.allMatrix, o = e.is3d, s = e.pos1, c = e.pos2, l = e.pos3, u = e.pos4, d = e.left, f = e.top, p = e.isPersisted, m = t.zoom || 1;
		if (!n && m <= 1) e.renderPoses = [
			s,
			c,
			l,
			u
		], e.renderLines = [
			[s, c],
			[c, u],
			[u, l],
			[l, s]
		];
		else {
			var h = ev(n || {}), g = h.left, _ = h.top, v = h.bottom, y = h.right, b = o ? 4 : 3, x = [];
			x = p ? i : this.controlBox && t.groupable ? r : ra(r, [d, f]);
			var S = ta(b, _a(x.map(function(e) {
				return -e;
			}), b), a, _a(i, b)), C = n0(S, s, [-g, -_], b), w = n0(S, c, [y, -_], b), T = n0(S, l, [-g, v], b), E = n0(S, u, [y, v], b);
			if (e.renderPoses = [
				C,
				w,
				T,
				E
			], e.renderLines = [
				[C, w],
				[w, E],
				[E, T],
				[T, C]
			], m) {
				var D = m / 2;
				e.renderLines = [
					[n0(S, s, [-g - D, -_], b), n0(S, c, [y + D, -_], b)],
					[n0(S, c, [y, -_ - D], b), n0(S, u, [y, v + D], b)],
					[n0(S, u, [y + D, v], b), n0(S, l, [-g - D, v], b)],
					[n0(S, l, [-g, v + D], b), n0(S, s, [-g, -_ - D], b)]
				];
			}
		}
	}, t.prototype.checkUpdate = function() {
		this._isPropTargetChanged = !1;
		var e = this.props, t = e.target, n = e.container, r = e.parentMoveable, i = this.state, a = i.target, o = i.container;
		if (a || t) {
			this.updateAbles();
			var s = !p1(a, t);
			if (s || !p1(o, n)) {
				var c = n || this.controlBox;
				c && this.unsetAbles(), this.updateState({
					target: t,
					container: n
				}), !r && c && this.updateRect("End", !1, !1), this._isPropTargetChanged = s;
			}
		}
	}, t.prototype.waitToChangeTarget = function() {
		return new Promise(function() {});
	}, t.prototype.triggerEvent = function(e, t) {
		var n = this.props;
		if (this._emitter.trigger(e, t), n.parentMoveable && t.isRequest && !t.isRequestChild) return n.parentMoveable.triggerEvent(e, t, !0);
		var r = n[e];
		return r && r(t);
	}, t.prototype.useCSS = function(e, t) {
		var n = this.props.customStyledMap, r = e + t;
		return n[r] || (n[r] = lc(e, t)), n[r];
	}, t.prototype.getState = function() {
		var e = this.props;
		(e.target || e.targets?.length) && (this._hasFirstTarget = !0);
		var t = this.controlBox, n = e.persistData, r = e.firstRenderState;
		if (r && !t) return r;
		if (!this._hasFirstTarget && n) {
			var i = p2(n);
			if (i) return this.updateState(i, !1), this.state;
		}
		return this.state.isPersisted = !1, this.state;
	}, t.prototype.updateSelectors = function() {}, t.prototype.unsetAbles = function() {
		var e = this;
		this.targetAbles.forEach(function(t) {
			t.unset && t.unset(e);
		});
	}, t.prototype.updateAbles = function(e, t) {
		e === void 0 && (e = this.props.ables), t === void 0 && (t = "");
		var n = this.props.triggerAblesSimultaneously, r = this.getEnabledAbles(e), i = `drag${t}Start`, a = `pinch${t}Start`, o = `drag${t}ControlStart`, s = f1(r, [i, a], n), c = f1(r, [o], n);
		this.enabledAbles = r, this.targetAbles = s, this.controlAbles = c;
	}, t.prototype.updateState = function(e, t) {
		if (t) {
			if (this.isUnmounted) return;
			this.setState(e);
		} else {
			var n = this.state;
			for (var r in e) n[r] = e[r];
		}
	}, t.prototype.getEnabledAbles = function(e) {
		e === void 0 && (e = this.props.ables);
		var t = this.props;
		return e.filter(function(e) {
			return e && (e.always && t[e.name] !== !1 || t[e.name]);
		});
	}, t.prototype.renderAbles = function() {
		var e = this, t = this.props.triggerAblesSimultaneously, n = { createElement: U.createElement };
		return this.renderState = {}, function(e, t) {
			var n = [], r = {};
			return e.forEach(function(i, a) {
				var o = t(i, a, e), s = r[o];
				s || (s = [], r[o] = s, n.push(s)), s.push(i);
			}), n;
		}(g1(f1(this.getEnabledAbles(), ["render"], t).map(function(t) {
			return (0, t.render)(e, n) || [];
		})).filter(function(e) {
			return e;
		}), function(e) {
			return e.key;
		}).map(function(e) {
			return e[0];
		});
	}, t.prototype.updateCheckInput = function() {
		this.targetGesto && (this.targetGesto.options.checkInput = this.props.checkInput);
	}, t.prototype._getRequestStyles = function() {
		return this.getEnabledAbles().reduce(function(e, t) {
			var n = t.requestStyle?.call(t) ?? [];
			return Y(Y([], J(e), !1), J(n), !1);
		}, Y([], J(this.props.requestStyles || []), !1));
	}, t.prototype._updateObserver = function(e) {
		this._updateResizeObserver(e), this._updateMutationObserver(e);
	}, t.prototype._updateEvents = function() {
		var e = this.targetAbles.length, t = this.controlAbles.length, n = this._dragTarget;
		(!e && this.targetGesto || this._isTargetChanged(!0)) && (o1(this, !1), this.updateState({ gestos: {} })), t || o1(this, !0), n && e && !this.targetGesto && (this.targetGesto = c2(this, n, "")), !this.controlGesto && t && (this.controlGesto = l2(this, "Control"));
	}, t.prototype._updateTargets = function() {
		var e = this.props;
		this._prevPropTarget = this._propTarget, this._prevDragTarget = this._dragTarget, this._prevOriginalDragTarget = this._originalDragTarget, this._prevDragArea = e.dragArea, this._propTarget = e.target, this._originalDragTarget = e.dragTarget || e.target, this._dragTarget = s0(this._originalDragTarget, !0);
	}, t.prototype._renderLines = function() {
		var e = this.props, t = e.zoom, n = e.hideDefaultLines, r = e.hideChildMoveableDefaultLines, i = e.parentMoveable;
		if (n || i && r) return [];
		var a = this.getState(), o = { createElement: U.createElement };
		return a.renderLines.map(function(e, n) {
			return sf(o, "", e[0], e[1], t, `render-line-${n}`);
		});
	}, t.prototype._isTargetChanged = function(e) {
		var t = this.props, n = t.dragTarget || t.target, r = this._prevOriginalDragTarget, i = this._prevDragArea, a = t.dragArea;
		return !a && r !== n || (e || a) && i !== a || this._prevPropTarget != this._propTarget;
	}, t.prototype._updateNativeEvents = function() {
		var e = this, t = this.props.dragArea ? this.areaElement : this.state.target, n = this.events, r = cr(n);
		if (this._isTargetChanged()) for (var i in n) {
			var a = n[i];
			a && a.destroy(), n[i] = null;
		}
		if (t) {
			var o = this.enabledAbles;
			r.forEach(function(r) {
				var i = f1(o, [r]), a = i.length > 0, s = n[r];
				a ? (s || (s = new d2(t, e, r), n[r] = s), s.setAbles(i)) : s && (s.destroy(), n[r] = null);
			});
		}
	}, t.prototype._checkUpdateRootContainer = function() {
		var e = this.props.rootContainer;
		!this._rootContainer && e && (this._rootContainer = s0(e, !0));
	}, t.prototype._checkUpdateViewContainer = function() {
		var e = this.props.viewContainer;
		!this._viewContainer && e && (this._viewContainer = s0(e, !0)), this._viewContainer && this._changeAbleViewClassNames(Y(Y([], J(this._getAbleViewClassNames()), !1), [this.isDragging() ? uv : ""], !1));
	}, t.prototype._changeAbleViewClassNames = function(e) {
		var t = this._viewContainer, n = h1(e.filter(Boolean), function(e) {
			return e;
		}).map(function(e) {
			return J(e, 1)[0];
		}), r = this._viewClassNames, i = uo(r, n), a = i.removed, o = i.added;
		a.forEach(function(e) {
			ni(t, r[e]);
		}), o.forEach(function(e) {
			ti(t, n[e]);
		}), this._viewClassNames = n;
	}, t.prototype._getAbleViewClassNames = function() {
		var e = this;
		return (this.getEnabledAbles().map(function(t) {
			return t.viewClassName?.call(t, e) || "";
		}).join(" ") + ` ${this._getAbleClassName("-view")}`).split(/\s+/g);
	}, t.prototype._getAbleClassName = function(e) {
		var t = this;
		e === void 0 && (e = "");
		var n = this.getEnabledAbles(), r = this.targetGesto, i = this.controlGesto, a = r?.isFlag() ? r.getEventData() : {}, o = i?.isFlag() ? i.getEventData() : {};
		return n.map(function(n) {
			var r = n.name, i = n.className?.call(n, t) || "";
			return (a[r]?.isEventStart || o[r]?.isEventStart) && (i += ` ${X(`${r}${e}-dragging`)}`), i.trim();
		}).filter(Boolean).join(" ");
	}, t.prototype._updateResizeObserver = function(e) {
		var t, n = this.props, r = n.target, i = ci(this.getControlBoxElement());
		if (!i.ResizeObserver || !r || !n.useResizeObserver) (t = this._reiszeObserver) == null || t.disconnect();
		else if (!(e.target === r && this._reiszeObserver)) {
			var a = new i.ResizeObserver(this.checkUpdateRect);
			a.observe(r, { box: "border-box" }), this._reiszeObserver = a;
		}
	}, t.prototype._updateMutationObserver = function(e) {
		var t = this, n, r = this.props, i = r.target, a = ci(this.getControlBoxElement());
		if (!a.MutationObserver || !i || !r.useMutationObserver) (n = this._mutationObserver) == null || n.disconnect();
		else if (!(e.target === i && this._mutationObserver)) {
			var o = new a.MutationObserver(function(e) {
				var n, r;
				try {
					for (var i = fc(e), a = i.next(); !a.done; a = i.next()) {
						var o = a.value;
						o.type === "attributes" && o.attributeName === "style" && t.checkUpdateRect();
					}
				} catch (e) {
					n = { error: e };
				} finally {
					try {
						a && !a.done && (r = i.return) && r.call(i);
					} finally {
						if (n) throw n.error;
					}
				}
			});
			o.observe(i, { attributes: !0 }), this._mutationObserver = o;
		}
	}, t.defaultProps = {
		dragTargetSelf: !1,
		target: null,
		dragTarget: null,
		container: null,
		rootContainer: null,
		origin: !0,
		parentMoveable: null,
		wrapperMoveable: null,
		isWrapperMounted: !1,
		parentPosition: null,
		warpSelf: !1,
		svgOrigin: "",
		dragContainer: null,
		useResizeObserver: !1,
		useMutationObserver: !1,
		preventDefault: !0,
		preventRightClick: !0,
		preventWheelClick: !0,
		linePadding: 0,
		controlPadding: 0,
		ables: [],
		pinchThreshold: 20,
		dragArea: !1,
		passDragArea: !1,
		transformOrigin: "",
		className: "",
		zoom: 1,
		triggerAblesSimultaneously: !1,
		padding: {},
		pinchOutside: !0,
		checkInput: !1,
		dragFocusedInput: !1,
		groupable: !1,
		hideDefaultLines: !1,
		cspNonce: "",
		translateZ: 0,
		cssStyled: null,
		customStyledMap: {},
		props: {},
		stopPropagation: !1,
		preventClickDefault: !1,
		preventClickEventOnDrag: !0,
		flushSync: lg,
		firstRenderState: null,
		persistData: null,
		viewContainer: null,
		requestStyles: [],
		useAccuratePosition: !1
	}, t;
}(U.PureComponent), h2 = {
	name: "groupable",
	props: [
		"defaultGroupRotate",
		"useDefaultGroupRotate",
		"defaultGroupOrigin",
		"groupable",
		"groupableProps",
		"targetGroups",
		"hideChildMoveableDefaultLines"
	],
	events: [],
	render: function(e, t) {
		var n = e.props, r = n.targets || [], i = e.getState(), a = i.left, o = i.top, s = i.isPersisted, c = n.zoom || 1, l = e.renderGroupRects, u = n.persistData?.children || [];
		s ? r = u.map(function() {
			return null;
		}) : u = [];
		var d = h0(e, "parentPosition", [a, o], function(e) {
			return e.join(",");
		}), f = h0(e, "requestStyles", e.getRequestChildStyles(), function(e) {
			return e.join(",");
		});
		return e.moveables = e.moveables.slice(0, r.length), Y(Y([], J(r.map(function(r, i) {
			return t.createElement(m2, {
				key: "moveable" + i,
				ref: ft(e, "moveables", i),
				target: r,
				origin: !1,
				requestStyles: f,
				cssStyled: n.cssStyled,
				customStyledMap: n.customStyledMap,
				useResizeObserver: n.useResizeObserver,
				useMutationObserver: n.useMutationObserver,
				hideChildMoveableDefaultLines: n.hideChildMoveableDefaultLines,
				parentMoveable: e,
				parentPosition: [a, o],
				persistData: u[i],
				zoom: c
			});
		})), !1), J(g1(l.map(function(e, n) {
			var r = [
				e.pos1,
				e.pos2,
				e.pos3,
				e.pos4
			];
			return [
				[0, 1],
				[1, 3],
				[3, 2],
				[2, 0]
			].map(function(e, i) {
				var a = J(e, 2), o = a[0], s = a[1];
				return sf(t, "", K(r[o], d), K(r[s], d), c, `group-rect-${n}-${i}`);
			});
		}))), !1);
	}
}, g2 = pc("clickable", {
	props: ["clickable"],
	events: ["click", "clickGroup"],
	always: !0,
	dragRelation: "weak",
	dragStart: function() {},
	dragControlStart: function() {},
	dragGroupStart: function(e, t) {
		t.datas.inputTarget = t.inputEvent && t.inputEvent.target;
	},
	dragEnd: function(e, t) {
		var n = e.props.target, r = t.inputEvent, i = t.inputTarget, a = !e.isMoveableElement(i) && e.controlBox.contains(i);
		if (!(!r || !i || t.isDrag || e.isMoveableElement(i) || a)) {
			var o = n.contains(i);
			Q(e, "onClick", Z(e, t, {
				isDouble: t.isDouble,
				inputTarget: i,
				isTarget: n === i,
				moveableTarget: e.props.target,
				containsTarget: o
			}));
		}
	},
	dragGroupEnd: function(e, t) {
		var n = t.inputEvent, r = t.inputTarget;
		if (n && r && !t.isDrag && !e.isMoveableElement(r) && t.datas.inputTarget !== r) {
			var i = e.props.targets, a = i.indexOf(r), o = a > -1, s = !1;
			a === -1 && (a = ir(i, function(e) {
				return e.contains(r);
			}), s = a > -1), Q(e, "onClickGroup", Z(e, t, {
				isDouble: t.isDouble,
				targets: i,
				inputTarget: r,
				targetIndex: a,
				isTarget: o,
				containsTarget: s,
				moveableTarget: i[a]
			}));
		}
	},
	dragControlEnd: function(e, t) {
		this.dragEnd(e, t);
	},
	dragGroupControlEnd: function(e, t) {
		this.dragEnd(e, t);
	}
});
function _2(e) {
	var t = e.originalDatas.draggable;
	return t ||= (e.originalDatas.draggable = {}, e.originalDatas.draggable), q(q({}, e), { datas: t });
}
var e4 = pc("edgeDraggable", {
	css: [".edge.edgeDraggable.line {\ncursor: move;\n}"],
	render: function(e, t) {
		var n = e.props, r = n.edgeDraggable;
		return r ? cf(t, "edgeDraggable", r, e.getState().renderPoses, n.zoom) : [];
	},
	dragCondition: function(e, t) {
		var n = e.props, r = t.inputEvent?.target;
		return !n.edgeDraggable || !r ? !1 : !n.draggable && ei(r, X("direction")) && ei(r, X("edge")) && ei(r, X("edgeDraggable"));
	},
	dragStart: function(e, t) {
		return mm.dragStart(e, _2(t));
	},
	drag: function(e, t) {
		return mm.drag(e, _2(t));
	},
	dragEnd: function(e, t) {
		return mm.dragEnd(e, _2(t));
	},
	dragGroupCondition: function(e, t) {
		var n = e.props, r = t.inputEvent?.target;
		return !n.edgeDraggable || !r ? !1 : !n.draggable && ei(r, X("direction")) && ei(r, X("line"));
	},
	dragGroupStart: function(e, t) {
		return mm.dragGroupStart(e, _2(t));
	},
	dragGroup: function(e, t) {
		return mm.dragGroup(e, _2(t));
	},
	dragGroupEnd: function(e, t) {
		return mm.dragGroupEnd(e, _2(t));
	},
	unset: function(e) {
		return mm.unset(e);
	}
}), t4 = {
	name: "individualGroupable",
	props: ["individualGroupable", "individualGroupableProps"],
	events: []
}, n4 = [
	i2,
	_v,
	cg,
	tv,
	mm,
	e4,
	eh,
	rv,
	ov,
	sh,
	gv,
	ey,
	mv,
	_y,
	gy,
	r2,
	h2,
	t4,
	g2,
	pv,
	a2
];
function r4(e, t) {
	var n = J(e, 3), r = n[0], i = n[1], a = n[2];
	return (r * t[0] + i * t[1] + a) / Math.sqrt(r * r + i * i);
}
function i4(e, t) {
	var n = J(e, 2), r = n[0], i = n[1];
	return -r * t[0] - i * t[1];
}
function a4(e, t) {
	return Math.max.apply(Math, Y([], J(e.map(function(e) {
		var n = J(e, 4), r = n[0], i = n[1], a = n[2], o = n[3];
		return Math.max(r[t], i[t], a[t], o[t]);
	})), !1));
}
function o4(e, t) {
	return Math.min.apply(Math, Y([], J(e.map(function(e) {
		var n = J(e, 4), r = n[0], i = n[1], a = n[2], o = n[3];
		return Math.min(r[t], i[t], a[t], o[t]);
	})), !1));
}
function s4(e, t) {
	var n = t.map(function(t) {
		if (ln(t)) {
			var n = s4(e, t), r = n.length;
			return r > 1 ? n : r === 1 ? n[0] : null;
		}
		var i = ar(e, function(e) {
			return e.manager.props.target === t;
		});
		return i ? (i.finded = !0, i.manager) : null;
	}).filter(Boolean);
	return n.length === 1 && ln(n[0]) ? n[0] : n;
}
var c4 = /*#__PURE__*/ function(e) {
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.differ = new ho(), t.moveables = [], t.transformOrigin = "50% 50%", t.renderGroupRects = [], t._targetGroups = [], t._hasFirstTargets = !1, t;
	}
	return dc(t, e), t.prototype.componentDidMount = function() {
		e.prototype.componentDidMount.call(this);
	}, t.prototype.checkUpdate = function() {
		this._isPropTargetChanged = !1, this.updateAbles();
	}, t.prototype.getTargets = function() {
		return this.props.targets;
	}, t.prototype.updateRect = function(e, t, n) {
		n === void 0 && (n = !0);
		var r = this.state;
		if (!this.controlBox || r.isPersisted) return;
		gd(!0), this.moveables.forEach(function(t) {
			t.updateRect(e, !1, !1);
		});
		var i = this.props, a = this.moveables, o = r.target || i.target, s = a.map(function(e) {
			return {
				finded: !1,
				manager: e
			};
		}), c = this.props.targetGroups || [], l = s4(s, c), u = i.useDefaultGroupRotate;
		l.push.apply(l, Y([], J(s.filter(function(e) {
			return !e.finded;
		}).map(function(e) {
			return e.manager;
		})), !1));
		var d = [], f = !t || e !== "" && i.updateGroup, p = i.defaultGroupRotate || 0;
		if (!this._hasFirstTargets) {
			var m = i.persistData?.rotation;
			m != null && (p = m);
		}
		function h(e, t, n) {
			var r = e.map(function(e) {
				if (ln(e)) {
					var n = h(e, t), r = [
						n.pos1,
						n.pos2,
						n.pos3,
						n.pos4
					];
					return d.push(n), {
						poses: r,
						rotation: n.rotation
					};
				}
				return {
					poses: i1(e.state),
					rotation: e.getRotation()
				};
			}), i = r.map(function(e) {
				return e.rotation;
			}), a = 0, o = i[0], s = i.every(function(e) {
				return Math.abs(o - e) < .1;
			});
			return a = f ? !u && s ? o : p : !u && !n && s ? o : t, function(e, t) {
				var n, r, i, a = [0, 0], o = [0, 0], s = [0, 0], c = [0, 0], l = 0, u = 0;
				if (!e.length) return {
					pos1: a,
					pos2: o,
					pos3: s,
					pos4: c,
					minX: 0,
					minY: 0,
					maxX: 0,
					maxY: 0,
					width: l,
					height: u,
					rotation: t
				};
				var d = G(t, pl);
				if (d % 90) {
					var f = d / 180 * Math.PI, p = Math.tan(f), m = -1 / p, h = [hl, gl], g = [[0, 0], [0, 0]], _ = [hl, gl], v = [[0, 0], [0, 0]];
					e.forEach(function(e) {
						e.forEach(function(e) {
							var t = r4([
								-p,
								1,
								0
							], e), n = r4([
								-m,
								1,
								0
							], e);
							h[0] > t && (g[0] = e, h[0] = t), h[1] < t && (g[1] = e, h[1] = t), _[0] > n && (v[0] = e, _[0] = n), _[1] < n && (v[1] = e, _[1] = n);
						});
					});
					var y = J(g, 2), b = y[0], x = y[1], S = J(v, 2), C = S[0], w = S[1], T = [
						-p,
						1,
						i4([-p, 1], b)
					], E = [
						-p,
						1,
						i4([-p, 1], x)
					], D = [
						-m,
						1,
						i4([-m, 1], C)
					], O = [
						-m,
						1,
						i4([-m, 1], w)
					];
					n = J([
						[T, D],
						[T, O],
						[E, D],
						[E, O]
					].map(function(e) {
						var t = J(e, 2);
						return ds(t[0], t[1])[0];
					}), 4), a = n[0], o = n[1], s = n[2], c = n[3], l = _[1] - _[0], u = h[1] - h[0];
				} else {
					var k = o4(e, 0), A = o4(e, 1), j = a4(e, 0), M = a4(e, 1);
					if (a = [k, A], o = [j, A], s = [k, M], c = [j, M], l = j - k, u = M - A, d % 180) {
						var N = [
							s,
							a,
							c,
							o
						];
						r = J(N, 4), a = r[0], o = r[1], s = r[2], c = r[3], l = M - A, u = j - k;
					}
				}
				if (d % 360 > 180) {
					var N = [
						c,
						s,
						o,
						a
					];
					i = J(N, 4), a = i[0], o = i[1], s = i[2], c = i[3];
				}
				var P = cs([
					a,
					o,
					s,
					c
				]), F = P.minX, I = P.minY, L = P.maxX, R = P.maxY;
				return {
					pos1: a,
					pos2: o,
					pos3: s,
					pos4: c,
					width: l,
					height: u,
					minX: F,
					minY: I,
					maxX: L,
					maxY: R,
					rotation: t
				};
			}(r.map(function(e) {
				return e.poses;
			}), a);
		}
		var g = h(l, this.rotation, !0);
		f && (this.rotation = g.rotation, this.transformOrigin = i.defaultGroupOrigin || "50% 50%", this.scale = [1, 1]), this._targetGroups = c, this.renderGroupRects = d;
		var _ = this.transformOrigin, v = this.rotation, y = this.scale, b = g.width, x = g.height, S = g.minX, C = g.minY, w = cs(function(e, t, n) {
			var r = e.map(function(e) {
				return K(e, t);
			}), i = r.map(function(e) {
				return da(e, n);
			});
			return {
				prev: r,
				next: i,
				result: i.map(function(e) {
					return ra(e, t);
				})
			};
		}([
			[0, 0],
			[b, 0],
			[0, x],
			[b, x]
		], p0(_, b, x), this.rotation / 180 * Math.PI).result), T = w.minX, E = w.minY, D = ` rotate(${v}deg) scale(${g0(y[0])}, ${g0(y[1])})`, O = `translate(${-T}px, ${-E}px)${D}`;
		this.controlBox.style.transform = `translate3d(${S}px, ${C}px, ${this.props.translateZ || 0})`, o.style.cssText += `left:0px;top:0px;transform-origin:${_};width:${b}px;height:${x}px;transform: ${O}`, r.width = b, r.height = x;
		var k = this.getContainer(), A = f2(this.controlBox, o, this.controlBox, this.getContainer(), this._rootContainer || k, []), j = [A.left, A.top], M = J(i1(A), 4), N = M[0], P = M[1], F = M[2], I = M[3], L = cs([
			N,
			P,
			F,
			I
		]), R = [L.minX, L.minY], z = g0(y[0] * y[1]);
		A.pos1 = K(N, R), A.pos2 = K(P, R), A.pos3 = K(F, R), A.pos4 = K(I, R), A.left = S - A.left + R[0], A.top = C - A.top + R[1], A.origin = K(ra(j, A.origin), R), A.beforeOrigin = K(ra(j, A.beforeOrigin), R), A.originalBeforeOrigin = ra(j, A.originalBeforeOrigin), A.transformOrigin = K(ra(j, A.transformOrigin), R), o.style.transform = `translate(${-T - R[0]}px, ${-E - R[1]}px)` + D, gd(), this.updateState(q(q({}, A), {
			posDelta: R,
			direction: z,
			beforeDirection: z
		}), n);
	}, t.prototype.getRect = function() {
		return q(q({}, e.prototype.getRect.call(this)), { children: this.moveables.map(function(e) {
			return e.getRect();
		}) });
	}, t.prototype.triggerEvent = function(t, n, r) {
		if (r || t.indexOf("Group") > -1) return e.prototype.triggerEvent.call(this, t, n);
		this._emitter.trigger(t, n);
	}, t.prototype.getRequestChildStyles = function() {
		return this.getEnabledAbles().reduce(function(e, t) {
			var n = t.requestChildStyle?.call(t) ?? [];
			return Y(Y([], J(e), !1), J(n), !1);
		}, []);
	}, t.prototype.getMoveables = function() {
		return Y([], J(this.moveables), !1);
	}, t.prototype.updateAbles = function() {
		e.prototype.updateAbles.call(this, Y(Y([], J(this.props.ables), !1), [h2], !1), "Group");
	}, t.prototype._updateTargets = function() {
		e.prototype._updateTargets.call(this), this._originalDragTarget = this.props.dragTarget || this.areaElement, this._dragTarget = s0(this._originalDragTarget, !0);
	}, t.prototype._updateEvents = function() {
		var e = this.state, t = this.props, n = this._prevDragTarget, r = t.dragTarget || this.areaElement, i = t.targets, a = this.differ.update(i), o = a.added, s = a.changed, c = a.removed, l = o.length || c.length;
		(l || this._prevOriginalDragTarget !== this._originalDragTarget) && (o1(this, !1), o1(this, !0), this.updateState({ gestos: {} })), n !== r && (e.target = null), e.target || (e.target = this.areaElement, this.controlBox.style.display = "block"), e.target && (this.targetGesto ||= c2(this, this._dragTarget, "Group"), this.controlGesto ||= l2(this, "GroupControl"));
		var u = !p1(e.container, t.container);
		u && (e.container = t.container), (u || l || this.transformOrigin !== (t.defaultGroupOrigin || "50% 50%") || s.length || i.length && !m0(this._targetGroups, t.targetGroups || [])) && (this.updateRect(), this._hasFirstTargets = !0), this._isPropTargetChanged = !!l;
	}, t.prototype._updateObserver = function() {}, t.defaultProps = q(q({}, m2.defaultProps), {
		transformOrigin: ["50%", "50%"],
		groupable: !0,
		dragArea: !0,
		keepRatio: !0,
		targets: [],
		defaultGroupRotate: 0,
		defaultGroupOrigin: "50% 50%"
	}), t;
}(m2), l4 = /*#__PURE__*/ function(e) {
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.moveables = [], t;
	}
	return dc(t, e), t.prototype.render = function() {
		var e = this, t = this.props, n = t.cspNonce, r = t.cssStyled, i = t.persistData, a = t.targets || [], o = a.length, s = this.isUnmounted || !o, c = i?.children ?? [];
		return s && !o && c.length ? a = c.map(function() {
			return null;
		}) : s || (c = []), U.createElement(r, {
			cspNonce: n,
			ref: dt(this, "controlBox"),
			className: X("control-box")
		}, a.map(function(n, r) {
			var i = t.individualGroupableProps?.call(t, n, r) ?? {};
			return U.createElement(m2, q({
				key: "moveable" + r,
				ref: ft(e, "moveables", r)
			}, t, i, {
				target: n,
				wrapperMoveable: e,
				isWrapperMounted: e.isMoveableMounted,
				persistData: c[r]
			}));
		}));
	}, t.prototype.componentDidMount = function() {}, t.prototype.componentDidUpdate = function() {}, t.prototype.getTargets = function() {
		return this.props.targets;
	}, t.prototype.updateRect = function(e, t, n) {
		n === void 0 && (n = !0), gd(!0), this.moveables.forEach(function(r) {
			r.updateRect(e, t, n);
		}), gd();
	}, t.prototype.getRect = function() {
		return q(q({}, e.prototype.getRect.call(this)), { children: this.moveables.map(function(e) {
			return e.getRect();
		}) });
	}, t.prototype.request = function(e, t, n) {
		t === void 0 && (t = {});
		var r = this.moveables.map(function(n) {
			return n.request(e, q(q({}, t), { isInstant: !1 }), !1);
		}), i = n || t.isInstant, a = {
			request: function(e) {
				return r.forEach(function(t) {
					return t.request(e);
				}), this;
			},
			requestEnd: function() {
				return r.forEach(function(e) {
					return e.requestEnd();
				}), this;
			}
		};
		return i ? a.request(t).requestEnd() : a;
	}, t.prototype.dragStart = function(e, t) {
		t === void 0 && (t = e.target);
		var n = t, r = ar(this.moveables, function(e) {
			var t = e.getTargets()[0], r = e.getControlBoxElement(), i = e.getDragElement();
			return !t || !i ? !1 : i === n || i.contains(n) || i !== t && t === n || t.contains(n) || r === n || r.contains(n);
		});
		return r && r.dragStart(e, t), this;
	}, t.prototype.hitTest = function() {
		return 0;
	}, t.prototype.isInside = function() {
		return !1;
	}, t.prototype.isDragging = function() {
		return !1;
	}, t.prototype.getDragElement = function() {
		return null;
	}, t.prototype.getMoveables = function() {
		return Y([], J(this.moveables), !1);
	}, t.prototype.updateRenderPoses = function() {}, t.prototype.checkUpdate = function() {}, t.prototype.triggerEvent = function() {}, t.prototype.updateAbles = function() {}, t.prototype._updateEvents = function() {}, t.prototype._updateObserver = function() {}, t;
}(m2);
function u4(e, t) {
	var n = [];
	return e.forEach(function(e) {
		e && (un(e) ? t[e] && n.push.apply(n, Y([], J(t[e]), !1)) : ln(e) ? n.push.apply(n, Y([], J(u4(e, t)), !1)) : n.push(e));
	}), n;
}
function d4(e, t) {
	var n = [];
	return e.forEach(function(e) {
		e && (un(e) ? t[e] && n.push.apply(n, Y([], J(t[e]), !1)) : ln(e) ? n.push(d4(e, t)) : n.push(e));
	}), n;
}
function f4(e, t) {
	return e.length !== t.length || e.some(function(e, n) {
		var r = t[n];
		return !e && !r || e == r ? !1 : ln(e) && ln(r) ? f4(e, r) : !0;
	});
}
var p4 = /*#__PURE__*/ function(e) {
	function t() {
		return e !== null && e.apply(this, arguments) || this;
	}
	return dc(t, e), t.defaultAbles = n4, t;
}(/*#__PURE__*/ function(e) {
	function t() {
		var t = e !== null && e.apply(this, arguments) || this;
		return t.refTargets = [], t.selectorMap = {}, t._differ = new ho(), t._elementTargets = [], t._tmpRefTargets = [], t._tmpSelectorMap = {}, t._onChangeTargets = null, t;
	}
	return dc(t, e), t.makeStyled = function() {
		var e = {};
		this.getTotalAbles().forEach(function(t) {
			var n = t.css;
			n && n.forEach(function(t) {
				e[t] = !0;
			});
		});
		var t = cr(e).join("\n");
		this.defaultStyled = lc("div", function(e, t) {
			return t.replace(/([^}{]*){/gm, function(t, n) {
				return n.replace(/\.([^{,\s\d.]+)/g, "." + e + "$1") + "{";
			});
		}(ll, ul + t));
	}, t.getTotalAbles = function() {
		return Y([
			_v,
			h2,
			t4,
			pv
		], J(this.defaultAbles), !1);
	}, t.prototype.render = function() {
		var e = this.constructor;
		e.defaultStyled || e.makeStyled();
		var t = this.props, n = t.ables, r = t.props, i = function(e, t) {
			var n = {};
			for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
			if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
			return n;
		}(t, ["ables", "props"]), a = J(this._updateRefs(!0), 2), o = a[0], s = a[1], c = u4(o, s), l = c.length > 1, u = Y(Y([], J(e.getTotalAbles()), !1), J(n || []), !1), d = q(q(q({}, i), r || {}), {
			ables: u,
			cssStyled: e.defaultStyled,
			customStyledMap: e.customStyledMap
		});
		this._elementTargets = c;
		var f = null, p = this.moveable;
		if (i.persistData?.children && (l = !0), i.individualGroupable) return U.createElement(l4, q({
			key: "individual-group",
			ref: dt(this, "moveable")
		}, d, {
			target: null,
			targets: c
		}));
		if (l) {
			var m = d4(o, s);
			if (p && !p.props.groupable && !p.props.individualGroupable) {
				var h = p.props.target;
				h && c.indexOf(h) > -1 && (f = q({}, p.state));
			}
			return U.createElement(c4, q({
				key: "group",
				ref: dt(this, "moveable")
			}, d, i.groupableProps ?? {}, {
				target: null,
				targets: c,
				targetGroups: m,
				firstRenderState: f
			}));
		}
		var g = c[0];
		if (p && (p.props.groupable || p.props.individualGroupable)) {
			var _ = ar(p.moveables || [], function(e) {
				return e.props.target === g;
			});
			_ && (f = q({}, _.state));
		}
		return U.createElement(m2, q({
			key: "single",
			ref: dt(this, "moveable")
		}, d, {
			target: g,
			firstRenderState: f
		}));
	}, t.prototype.componentDidMount = function() {
		this._checkChangeTargets();
	}, t.prototype.componentDidUpdate = function() {
		this._checkChangeTargets();
	}, t.prototype.componentWillUnmount = function() {
		this.selectorMap = {}, this.refTargets = [];
	}, t.prototype.getTargets = function() {
		return this.moveable?.getTargets() ?? [];
	}, t.prototype.updateSelectors = function() {
		this.selectorMap = {}, this._updateRefs(), this.forceUpdate();
	}, t.prototype.waitToChangeTarget = function() {
		var e = this, t;
		return this._onChangeTargets = function() {
			e._onChangeTargets = null, t();
		}, new Promise(function(e) {
			t = e;
		});
	}, t.prototype.waitToChangeTargets = function() {
		return this.waitToChangeTarget();
	}, t.prototype.getManager = function() {
		return this.moveable;
	}, t.prototype.getMoveables = function() {
		return this.moveable.getMoveables();
	}, t.prototype.getDragElement = function() {
		return this.moveable.getDragElement();
	}, t.prototype._updateRefs = function(e) {
		var t = this.refTargets, n = c0(this.props.target || this.props.targets), r = typeof document < "u", i = f4(t, n), a = this.selectorMap, o = {};
		return this.refTargets.forEach(function e(t) {
			un(t) ? a[t] ? o[t] = a[t] : r && (i = !0, o[t] = [].slice.call(document.querySelectorAll(t))) : ln(t) && t.forEach(e);
		}), this._tmpRefTargets = n, this._tmpSelectorMap = o, [
			n,
			o,
			!e && i
		];
	}, t.prototype._checkChangeTargets = function() {
		var e, t, n;
		this.refTargets = this._tmpRefTargets, this.selectorMap = this._tmpSelectorMap;
		var r = this._differ.update(this._elementTargets), i = r.added, a = r.removed;
		(i.length || a.length) && ((t = (e = this.props).onChangeTargets) == null || t.call(e, {
			moveable: this.moveable,
			targets: this._elementTargets
		}), (n = this._onChangeTargets) == null || n.call(this));
		var o = J(this._updateRefs(), 3), s = o[0], c = o[1], l = o[2];
		this.refTargets = s, this.selectorMap = c, l && this.forceUpdate();
	}, t.defaultAbles = [], t.customStyledMap = {}, t.defaultStyled = null, function(e, t, n, r) {
		var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
		if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
		else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
		return i > 3 && a && Object.defineProperty(t, n, a), a;
	}([function(e, t) {
		return t === void 0 && (t = {}), function(n, r) {
			e.forEach(function(e) {
				var i = t[e] || e;
				i in n || (n[i] = function() {
					var t, n = [...arguments], i = (t = this[r])[e].apply(t, n);
					return i === this[r] ? this : i;
				});
			});
		};
	}(nu)], t.prototype, "moveable", void 0), t;
}(U.PureComponent));
// src/components/Layer.tsx
function m4({ styChild: e, isDesignMode: t, nm: n, sty: r, keepRatio: i = !1, children: a }) {
	let o = W.useRef(null), s = (e, t) => {
		h(), e.transform = t;
	};
	return /* @__PURE__ */ A(P, { children: [/* @__PURE__ */ L("div", {
		css: e,
		ref: o,
		"data-lay": n,
		style: r,
		children: a
	}), t && /* @__PURE__ */ L(p4, {
		target: o,
		draggable: !0,
		throttleDrag: 1,
		onDrag: ({ target: { style: e }, transform: t }) => s(e, t),
		resizable: !0,
		keepRatio: i,
		onResize: ({ target: { style: e }, width: t, height: n, drag: { transform: r } }) => {
			s(e, r), e.width = `${String(t)}px`, e.height = `${String(n)}px`;
		},
		rotatable: !0,
		throttleRotate: 0,
		startDragRotate: 0,
		throttleDragRotate: 0,
		rotationPosition: "top",
		onRotate: ({ target: { style: e }, drag: { transform: t } }) => s(e, t),
		originDraggable: !0,
		onDragOrigin: ({ target: { style: e }, transformOrigin: t, drag: { transform: n } }) => {
			s(e, n), e.transformOrigin = t;
		}
	})] });
}
// src/components/GrpLayer.tsx
function h4(e, t) {
	let [n, r] = W.useState(void 0);
	return W.useEffect(() => {
		if (!t || !e) {
			r(void 0);
			return;
		}
		let n = !0;
		return ne(e).then((t) => {
			n && (r(t), t && B(e, t.boxW, t.boxH));
		}), () => {
			n = !1;
		};
	}, [e, t]), n;
}
function g4(e) {
	let [t, n] = W.useState("");
	return W.useEffect(() => {
		if (!e) {
			n("");
			return;
		}
		let t = !0, r = new Image();
		return r.src = e, r.decode().then(() => {
			t && (B(e, r.naturalWidth, r.naturalHeight), n(e));
		}).catch(() => {}), () => {
			t = !1;
		};
	}, [e]), t;
}
function _4({ fn: e, src: t, isSheet: n, isMovie: r, dx: i, dy: a, blendmode: o }) {
	let s = h4(t, n), c = g4(n || r ? "" : t);
	if (!t) return null;
	let l = {
		position: "absolute",
		left: i,
		top: a,
		mixBlendMode: o
	};
	return r ? /* @__PURE__ */ L("video", {
		src: t,
		autoPlay: !0,
		loop: !0,
		muted: !0,
		playsInline: !0,
		style: l
	}) : s ? /* @__PURE__ */ L("div", {
		className: re(s),
		style: l,
		"data-fn": e
	}) : n || !c ? null : /* @__PURE__ */ L("img", {
		src: c,
		"data-fn": e,
		style: l
	});
}
function e3(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = () => n(/* @__PURE__ */ Error(`画像が読めません: ${e.slice(0, 64)}`)), r.src = e;
	});
}
var t3 = {
	"plus-lighter": "lighter",
	multiply: "multiply",
	screen: "screen"
};
function n3(e, t) {
	let n = e.sec > 0 ? Math.floor(t / 1e3 / e.sec * e.cnt) % e.cnt : 0;
	return e.frames[n] ?? e.frames[0];
}
function r3(e) {
	return e.videoWidth > 0 && e.readyState >= 2 ? Promise.resolve() : new Promise((t) => {
		let n = [
			"loadeddata",
			"canplay",
			"error"
		], r = () => {
			for (let t of n) e.removeEventListener(t, r);
			t();
		};
		for (let t of n) e.addEventListener(t, r);
	});
}
async function i3(e) {
	let t = document.createElement("video");
	t.muted = !0, t.loop = !0, t.autoplay = !0, t.playsInline = !0, t.src = e, await r3(t);
	try {
		await t.play();
	} catch {}
	return t;
}
async function a3(e, t, n = 0, r = 0) {
	let i = t.filter((e) => !e.isSheet && !e.isMovie), a = t.filter((e) => e.isSheet), o = t.filter((e) => e.isMovie), s, c, l;
	if (e.isMovie) {
		let t = e.videoEl;
		if (!t) throw Error("動画レイヤの<video>要素が取得できません");
		await r3(t), s = Math.max(1, t.videoWidth), c = Math.max(1, t.videoHeight), l = (e) => {
			try {
				e.drawImage(t, 0, 0);
			} catch {}
		};
	} else if (e.isSheet) {
		let t = await ne(e.src);
		if (!t) throw Error(`シート定義が読めません: ${e.src.slice(0, 64)}`);
		let n = await e3(t.img);
		s = t.boxW, c = t.boxH;
		let r = performance.now();
		l = (e) => {
			let i = n3(t, performance.now() - r);
			e.drawImage(n, i.x, i.y, i.w, i.h, i.ox, i.oy, i.w, i.h);
		};
	} else {
		let t = await e3(e.src);
		s = Math.max(1, t.naturalWidth), c = Math.max(1, t.naturalHeight), l = (e) => {
			e.drawImage(t, 0, 0);
		};
	}
	let u = Math.max(0, Math.round(c * n)), d = u, f = Math.max(0, Math.round(c * r)), p = document.createElement("canvas");
	p.width = s + u + u, p.height = c + d + f;
	let m = p.getContext("2d");
	if (!m) throw Error("2Dコンテキストが取得できません");
	(u || d) && m.translate(u, d);
	let h = await Promise.all(i.map((e) => e3(e.src))), g = () => i.forEach((e, t) => {
		m.globalCompositeOperation = t3[e.blendmode] ?? "source-over", m.drawImage(h[t], e.dx, e.dy);
	});
	if (!e.isSheet && !e.isMovie && a.length === 0 && o.length === 0) return m.globalCompositeOperation = "source-over", l(m), g(), {
		source: p,
		pl: u,
		pt: d,
		w: p.width,
		h: p.height
	};
	let _ = await Promise.all(a.map(async (e) => {
		let t = await ne(e.src);
		if (!t) throw Error(`シート定義が読めません: ${e.src.slice(0, 64)}`);
		return {
			f: e,
			sh: t,
			img: await e3(t.img)
		};
	})), v = await Promise.all(o.map((e) => i3(e.src))), y = performance.now(), b = (() => {
		m.clearRect(-u, -d, p.width, p.height), m.globalCompositeOperation = "source-over", l(m), g();
		let e = performance.now() - y;
		return _.forEach(({ f: t, sh: n, img: r }) => {
			let i = n3(n, e);
			m.globalCompositeOperation = t3[t.blendmode] ?? "source-over", m.drawImage(r, i.x, i.y, i.w, i.h, t.dx + i.ox, t.dy + i.oy, i.w, i.h);
		}), o.forEach((e, t) => {
			m.globalCompositeOperation = t3[e.blendmode] ?? "source-over";
			try {
				m.drawImage(v[t], e.dx, e.dy);
			} catch {}
		}), p;
	});
	return v.length > 0 && (b.dispose = () => {
		for (let e of v) e.pause(), e.removeAttribute("src"), e.load();
	}), {
		source: b,
		pl: u,
		pt: d,
		w: p.width,
		h: p.height
	};
}
function o3({ baseSrc: e, isSheet: t, isMovie: n, getVideoEl: r, aFace: i, aFx: a, active: o, onReady: s }) {
	let c = W.useRef(null), l = W.useRef(null), u = a.reduce((e, t) => Math.max(e, t.pad ?? 0), 0), d = a.reduce((e, t) => Math.max(e, t.padB ?? 0), 0), [f, p] = W.useState(null), m = i.map((e) => `${e.src}@${String(e.dx)},${String(e.dy)},${e.blendmode},${String(e.isSheet)},${String(e.isMovie)}`).join(";"), h = `${e}
${String(t)}
${String(n)}
${m}
${String(u)},${String(d)}`, g = W.useRef(o);
	g.current = o;
	let _ = W.useRef(a);
	_.current = a, W.useEffect(() => {
		let a = c.current;
		if (!a || !e) return;
		let o = !0;
		return (async () => {
			let c = t || n || i.length > 0 || u > 0 || d > 0 ? await a3({
				src: e,
				isSheet: t,
				isMovie: n,
				videoEl: r()
			}, i, u, d) : {
				source: e,
				pl: 0,
				pt: 0,
				w: 0,
				h: 0
			};
			if (!o) {
				typeof c.source == "function" && c.source.dispose?.();
				return;
			}
			let { runFx: f } = await import("./FxRunner.js"), m = await f({
				canvas: a,
				source: c.source,
				aFx: _.current,
				active: g.current
			});
			o ? (l.current = m, m.update(_.current, g.current), p(c.pl > 0 || c.pt > 0 ? {
				pl: c.pl,
				pt: c.pt,
				w: c.w,
				h: c.h
			} : null), s(!0)) : m.dispose();
		})().catch((e) => {
			console.error(`[add_fx] ${String(e)}`);
		}), () => {
			o = !1, s(!1), p(null), l.current?.dispose(), l.current = null;
		};
	}, [h]), W.useEffect(() => {
		l.current?.update(a, o);
	}, [a, o]);
	let v = f ? {
		position: "absolute",
		left: -f.pl,
		top: -f.pt,
		width: f.w,
		height: f.h,
		maxWidth: "none"
	} : {
		position: "absolute",
		inset: 0
	};
	return /* @__PURE__ */ L("canvas", {
		ref: c,
		style: v
	}, h);
}
function s3({ cmn: { styChild: e, isDesignMode: t }, sty: n, nm: r, fn: i, src: a, isSheet: o, isMovie: s, aFace: c, aFx: l, fxActive: u, getVideoVol: d, needClick2Play: f }) {
	let p = h4(a, o), m = g4(o || s ? "" : a), [h, g] = W.useState(!1);
	W.useEffect(() => {
		l.length === 0 && g(!1);
	}, [l.length]);
	let _ = W.useRef(null), v = (e) => {
		_.current = e, e && (e.volume = d(), e.muted = f());
	};
	W.useEffect(() => {
		let e = _.current;
		e && s && (u ? e.play().catch(() => {}) : e.pause());
	}, [
		u,
		s,
		a
	]);
	let y = {
		display: "block",
		..."width" in n ? { width: "100%" } : {},
		..."height" in n ? { height: "100%" } : {}
	}, b = {
		width: "max-content",
		...n
	}, x = o || s ? a : m, S = l.length > 0 && !!x, C = S && h, w = C ? { visibility: "hidden" } : {};
	return /* @__PURE__ */ A(m4, {
		styChild: e,
		isDesignMode: t,
		nm: r,
		sty: b,
		keepRatio: !0,
		children: [
			p && /* @__PURE__ */ L("div", {
				className: re(p),
				style: C ? {
					visibility: "hidden",
					animationPlayState: "paused"
				} : void 0
			}),
			a && s && /* @__PURE__ */ L("video", {
				ref: v,
				src: a,
				autoPlay: !0,
				playsInline: !0,
				"data-fn": i,
				style: {
					...y,
					...w
				},
				onLoadedMetadata: (e) => {
					B(a, e.currentTarget.videoWidth, e.currentTarget.videoHeight);
				}
			}),
			m && !o && !s && /* @__PURE__ */ L("img", {
				src: m,
				style: {
					...y,
					...w
				}
			}),
			S && /* @__PURE__ */ L(o3, {
				baseSrc: x,
				isSheet: o,
				isMovie: s,
				getVideoEl: () => _.current,
				aFace: c,
				aFx: l,
				active: u,
				onReady: g
			}),
			(C ? [] : c).map((e, t) => /* @__PURE__ */ L(_4, { ...e }, `${e.fn}_${String(t)}`))
		]
	});
}
// src/ts/Hint.ts
var c3 = [
	"top",
	"bottom",
	"left",
	"right"
];
function l3(e, t, n, r = 8) {
	switch (n) {
		case "bottom": return {
			left: e.left + (e.width - t.width) / 2,
			top: e.top + e.height + r
		};
		case "left": return {
			left: e.left - t.width - r,
			top: e.top + (e.height - t.height) / 2
		};
		case "right": return {
			left: e.left + e.width + r,
			top: e.top + (e.height - t.height) / 2
		};
		default: return {
			left: e.left + (e.width - t.width) / 2,
			top: e.top - t.height - r
		};
	}
}
var u3 = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, d3 = "position: fixed; background-color: #3c3225; color: white; padding: 4px 8px; border-radius: 4px; font-size: 1.2em; z-index: 10000; pointer-events: none; user-select: none; white-space: pre;", f3 = new class {
	#e;
	#t;
	#n() {
		if (this.#e) return this.#e;
		let e = this.#e = document.createElement("div");
		return e.className = "sn_hint", e.setAttribute("role", "tooltip"), e.hidden = !0, document.body.appendChild(e), e;
	}
	show(e, t, n = "", r) {
		if (!t) return;
		this.#t = e;
		let i = this.#n();
		i.textContent = t, i.style.cssText = d3 + n, i.hidden = !1;
		let a = e.getBoundingClientRect(), o = i.getBoundingClientRect(), s = {
			width: window.innerWidth,
			height: window.innerHeight
		}, { left: c, top: l } = function(e, t, n) {
			return {
				left: Math.min(Math.max(e.left, 0), Math.max(0, n.width - t.width)),
				top: Math.min(Math.max(e.top, 0), Math.max(0, n.height - t.height))
			};
		}(l3(a, o, function(e, t, n, r, i) {
			let a = (n) => {
				switch (n) {
					case "top": return e.top - t.height - r >= 0;
					case "bottom": return e.top + e.height + r + t.height <= i.height;
					case "left": return e.left - t.width - r >= 0;
					case "right": return e.left + e.width + r + t.width <= i.width;
				}
			};
			if (a(n)) return n;
			let o = u3[n];
			return a(o) ? o : n;
		}(a, o, function(e) {
			if (!e) return "top";
			try {
				let { placement: t } = JSON.parse(e), n = (t ?? "").split("-")[0] ?? "";
				return c3.includes(n) ? n : "top";
			} catch {
				return "top";
			}
		}(r), 8, s), 8), o, s);
		i.style.left = `${String(c)}px`, i.style.top = `${String(l)}px`;
	}
	hide() {
		this.#e && (this.#e.hidden = !0);
	}
	hideIfDetached() {
		this.#t && !this.#t.isConnected && this.hide();
	}
}();
j();
var p3 = function(e, t) {
	var n = arguments;
	if (t == null || !R.call(t, "css")) return U.createElement.apply(void 0, n);
	var r = n.length, i = Array(r);
	i[0] = T, i[1] = F(e, t);
	for (var a = 2; a < r; a++) i[a] = n[a];
	return U.createElement.apply(null, i);
};
(function(e) {
	var t;
	t ||= e.JSX ||= {};
})(p3 ||= {});
function m3() {
	return D([...arguments]);
}
// src/components/BtnLayer.tsx
function h3(e) {
	return {
		w: e?.width ?? 100,
		h: e?.height ?? 30
	};
}
function g3(e, t) {
	return e ? e.pic ? {
		w: e.width ?? t?.w ?? 0,
		h: e.height ?? t?.h ?? 0
	} : h3(e) : {
		w: 100,
		h: 30
	};
}
function _3({ text: e, label: t, call: n, fn: r, arg: a, url: o, sty: s, enabled: c, onActivate: l, onNavigate: u, onSe: d, onHoverCall: f }) {
	let m = c && s?.enabled !== !1, h = H((e) => e.btnFont), g = W.useRef(null), _ = W.useRef(!1);
	W.useEffect(() => () => {
		_.current && f3.hide();
	}, []), W.useEffect(() => {
		let e = g.current;
		if (e && m) return ae.add(e), () => ae.remove(e);
	}, [m]);
	let v = W.useRef(null), y = s?.pic ? s.src ?? "" : "", b = s?.enabled !== !1, [x, S] = W.useState(null);
	W.useEffect(() => {
		if (!y) {
			S(null);
			return;
		}
		let e = !0, t = new Image();
		return t.onload = () => {
			e && S({
				w: b ? t.naturalWidth / 3 : t.naturalWidth,
				h: t.naturalHeight
			});
		}, t.src = y, () => {
			e = !1;
		};
	}, [y, b]);
	let C = s?.b_pic ? s.b_src ?? "" : "", [w, T] = W.useState(null);
	W.useEffect(() => {
		if (!C) {
			T(null);
			return;
		}
		let e = !0, t = new Image();
		return t.onload = () => {
			e && T({
				w: t.naturalWidth,
				h: t.naturalHeight
			});
		}, t.src = C, () => {
			e = !1;
		};
	}, [C]);
	let [E, D] = W.useState({
		x: 1,
		y: 1
	});
	W.useLayoutEffect(() => {
		let e = v.current;
		if (!e || s?.pic) {
			D({
				x: 1,
				y: 1
			});
			return;
		}
		let t = () => {
			let { w: t, h: n } = h3(s), r = e.offsetWidth, i = e.offsetHeight;
			D({
				x: r > 0 ? t / r : 1,
				y: i > 0 ? n / i : 1
			});
		}, n = new ResizeObserver(t);
		return n.observe(e), t(), () => n.disconnect();
	}, [
		e,
		s?.width,
		s?.height,
		s?.pic
	]);
	let O = m3`
		position: relative;
		z-index: 2;

		/* inline-flexで文字を縦横中央に置く。b_pic指定時は箱の高さ（=枠画像の実寸）が
			文字の行の高さよりずっと大きくなるが、display:inline-blockのままだと文字は
			既定で箱の上端に流れるだけで縦方向は中央に来ない。下の疑似要素::before（背景）は
			箱の中心を基準に置いているので、文字も箱の中心に来ないと互いにズレて見える
			（sn_gallery ch_button で発覚） */
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		margin: 0.3em;
		font-family: ${h};
		font-size: x-large;
		/* 本家 Button.ts の TextStyle は fontWeight を指定しない＝normal。boldにすると線が太く重く見え、
			渡されたjpg（本家の実描画）より太く・縦長に見えていた。normalへ戻して本家に合わせる */
		font-weight: normal;
		text-align: center;
		/* pre：スペースをそのまま保持する（nowrapだと連続スペース圧縮＋端のスペース除去で、
			本家 ext_lang.sn の ' ロード ' / ' 設 定 ' のような余白入りラベルが詰められてしまう）。
			preも折り返さないのでフィット（1行維持）は変わらない */
		white-space: pre;
		color: black;
		text-shadow: 0 0 7px rgba(255, 255, 255, 0.7);
		cursor: pointer;
		user-select: none;
		transition: color 0.3s;
		/* [button style=…]。**bluesnovelはCSSで書ける**（本家はpixiのTextStyle JSON。
			波括弧で始まる値だけエンジンがCSSへ読み替える）。既定の後ろに置いて上書きさせる */
		${s?.style ?? ""}
		/* フォーカス時もホバーと同じ見た目にする（本家 EventMng.ts:384 は pointerout で
			isFocus(ctnBtn) ? hv() : nr() と、フォーカスが残っている間だけホバー色を保つ）。
			ただし本家のisFocusはキー操作（Tab/ゲームパッド）でしか立たない——マウスクリックは
			pointerdownでhv()を呼ぶだけでフォーカスの輪には乗せない。一方bluesnovelはspan自身が
			DOM上でtabIndexを持つため、クリックしただけでネイティブのfocusが乗ってしまい、
			素の:focusで判定すると「クリック後マウスを離しても色が戻らない」ことになる
			（sn_gallery ch_buttonで発覚）。キー操作由来かどうかはFocusMng.tsがmodalityを見て
			付け外しするdata-focus-ringで判別できる（TxtLayer.tsxの待ちマーカーと同じ仕組み）ので、
			ここでも:focus単体でなく[data-focus-ring]:focusに絞る。
			既定のフォーカスリングは画面に合わないので消す。
			既定のホバーは本家 style_hover の fill:'white' 相当 */
		&:hover, &[data-focus-ring]:focus {${s?.style_hover ?? "color: white;"}}
		&:focus {outline: none;}
		/* 押下中。本家の既定は style_hover ＋ dropShadow:false ＝影を消す */
		&:active {${s?.style_clicked ?? "text-shadow: none;"}}
		/* 画像ボタンのコマ送り。絵は「通常｜押下｜ホバー」を横に3コマ並べた1枚で
			（本家 Button.ts:269 が幅を3等分して張り替える）、背景を3倍幅に敷いてあるので
			background-position-x の 0%／50%／100% がちょうど各コマの左端に当たる。
			**上の状態別ルールより後ろに置く**（同じ強さなら後勝ち） */
		${s?.pic ? "\n			background-position-x: 0%;\n			&:hover, &:focus {background-position-x: 100%;}\n			&:active {background-position-x: 50%;}\n		" : ""}
		/* 背景画像（[button b_pic=…]）。本家は文字スプライトの背後へ絵を**中央合わせ**で置く
			（Button.ts:249-257：sp位置はtxtの原点基準、pivotに(sp-txt)/2を使うことでtxt中心に
			絵を揃える）。**要素本体ではなく疑似要素::beforeに置く**のがポイント：fit倍率
			（scale）は本体（箱）ではなく文字だけを包むtxtRef側に掛けているので、背景をtxtRefの
			中ではなく箱側の::beforeに置くことで、fitに引きずられず絵の実寸のまま中央に留まる
			（逆倍率で打ち消す必要は無い。以前はfitが箱側にもあったため打ち消しが要ったが、
			2026-08-24のfit二重スケール修正で箱側から抜いた）。
			ow/ohは**箱＝文字の既定サイズ**（btnBoxSizeはb_picでは広げない、上のコメント参照）。
			本家のtxt.width/heightに当たる */
		${s?.b_pic && s.b_src ? (() => {
		let e = w?.w ?? 0, t = w?.h ?? 0, { w: n, h: r } = g3(s, x), i = (n - e) / 2, a = (r - t) / 2;
		return `
				&::before {
					content: '';
					position: absolute;
					left: ${String(i)}px;
					top: ${String(a)}px;
					width: ${String(e)}px;
					height: ${String(t)}px;
					background-image: url("${s.b_src}");
					background-repeat: no-repeat;
					z-index: -1;
					pointer-events: none;
				}
			`;
	})() : ""}
	`, k = m3`
		display: inline-block;
		padding: 5px;
	`, j = (e, t) => {
		if (!m) return;
		let n = s?.[e];
		n && d(n, s?.[t] ?? "SYS");
	}, M = () => {
		o ? u(o) : l(t, n ?? !1, r, a);
	}, N = (e) => {
		e.stopPropagation(), m && (f3.hide(), _.current = !1, j("clickse", "clicksebuf"), M());
	}, P = () => {
		s?.hint && (f3.show(g.current, s.hint, s.hint_style, s.hint_opt), _.current = !0);
	};
	return /* @__PURE__ */ A("span", {
		css: O,
		style: s ? function(e, t) {
			let n = {};
			(e.left !== void 0 || e.top !== void 0 || e.s_right !== void 0 || e.s_bottom !== void 0) && (n.position = "absolute", n.margin = 0, e.s_right === void 0 ? n.left = `${String((e.left ?? 0) - (e.pivot_x ?? 0))}px` : n.right = `${String(e.s_right)}px`, e.s_bottom === void 0 ? n.top = `${String((e.top ?? 0) - (e.pivot_y ?? 0))}px` : n.bottom = `${String(e.s_bottom)}px`), (e.align_x !== void 0 || e.align_y !== void 0) && (n.translate = `${e.align_x === "center" ? "-50%" : e.align_x === "right" ? "-100%" : "0"} ${e.align_y === "middle" ? "-50%" : e.align_y === "bottom" ? "-100%" : "0"}`);
			{
				let { w: r, h: i } = g3(e, t);
				r > 0 && (n.width = `${String(r)}px`), i > 0 && (n.height = `${String(i)}px`), e.pic || (n.fontSize = `${String(h3(e).h)}px`, n.lineHeight = 1), n.boxSizing = "border-box";
			}
			return e.pic && e.src && (n.backgroundImage = `url("${e.src}")`, n.backgroundSize = e.enabled === !1 ? "100% 100%" : "300% 100%", n.backgroundRepeat = "no-repeat"), e.alpha !== void 0 && (n.opacity = e.alpha), p(e, n), e.blendmode !== void 0 && (n.mixBlendMode = e.blendmode), e.enabled === !1 && (n.color = "gray", n.pointerEvents = "none"), n;
		}(s, x) : void 0,
		ref: g,
		role: "button",
		tabIndex: m ? 0 : -1,
		onClick: N,
		onKeyDown: (e) => {
			e.key !== "Enter" && e.key !== " " || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.stopPropagation(), e.preventDefault(), !m || e.repeat && o || (f3.hide(), _.current = !1, j("clickse", "clicksebuf"), M()));
		},
		onAuxClick: (e) => e.stopPropagation(),
		onMouseEnter: () => {
			P(), j("enterse", "entersebuf"), m && s?.onenter && f(s.onenter, r);
		},
		onMouseLeave: () => {
			f3.hide(), _.current = !1, j("leavese", "leavesebuf"), m && s?.onleave && f(s.onleave, r);
		},
		onFocus: P,
		onBlur: () => {
			f3.hide(), _.current = !1;
		},
		children: [/* @__PURE__ */ L("span", {
			css: k,
			ref: v,
			style: E.x !== 1 || E.y !== 1 ? { transform: `scale(${String(E.x)}, ${String(E.y)})` } : void 0,
			children: e
		}), i.masume && /* @__PURE__ */ L("span", { style: {
			position: "absolute",
			inset: 0,
			boxSizing: "border-box",
			background: "rgba(136, 51, 136, 0.2)",
			border: "1px solid rgb(136, 51, 136)",
			pointerEvents: "none"
		} })]
	});
}
// src/components/TxtLayer.tsx
var e6 = /* @__PURE__ */ new Set();
function t6({ cmn: { styChild: e, isDesignMode: t }, sty: n, nm: r, isFore: a, str: o, aCh: s, clrGen: c, ffs: l, noffs: d, bura: p, kinsoku_sol: m, kinsoku_eol: g, kinsoku_dns: _, kinsoku_bura: y, r_align: x, break_fixed: S, break_fixed_left: C, break_fixed_top: w, b_color: T, b_alpha: E, b_alpha_isfixed: D, b_src: O, styTxt: k, pl: j, pr: M, pt: N, pb: F, enabled: I, aBtn: R, in_style: z, out_style: ee, onActivate: te, onNavigate: B, onSe: ie, onHoverCall: U }) {
	let oe = H((e) => e.isReadBack), se = H((e) => e.styPaging), ce = H((e) => e.isTyping), le = H((e) => e.setIsTyping), ue = W.useId(), de = W.useRef(a);
	de.current = a;
	let fe = W.useCallback((e) => {
		e && de.current ? e6.add(ue) : e6.delete(ue), le(e6.size > 0);
	}, [ue, le]);
	W.useEffect(() => {
		a || fe(!1);
	}, [a, fe]), W.useEffect(() => () => fe(!1), [fe]);
	let pe = H((e) => e.skipReq), me = H((e) => e.skipping), he = H((e) => e.wait), ge = H((e) => e.hChIn), _e = H((e) => e.hChOut), et = (e) => ge[e ?? z ?? "default"] ?? u, [tt, nt] = W.useState(null);
	W.useEffect(() => {
		if (!O) {
			nt(null);
			return;
		}
		let e = !0, t = new Image();
		return t.onload = () => {
			e && nt({
				w: t.naturalWidth,
				h: t.naturalHeight
			});
		}, t.src = O, () => {
			e = !1;
		};
	}, [O]);
	let rt = tt && (!("width" in n) || !("height" in n)) ? {
		...n,
		..."width" in n ? {} : { width: `${String(tt.w)}px` },
		..."height" in n ? {} : { height: `${String(tt.h)}px` }
	} : n, it = {
		...j === void 0 ? {} : { paddingLeft: `${String(j)}px` },
		...M === void 0 ? {} : { paddingRight: `${String(M)}px` },
		...N === void 0 ? {} : { paddingTop: `${String(N)}px` },
		...F === void 0 ? {} : { paddingBottom: `${String(F)}px` }
	}, at = W.useRef(null), ot = W.useRef(null), st = W.useRef(null), ct = W.useRef(null), lt = (e) => {
		e.url ? B(e.url) : te(e.label, e.call, e.fn, e.arg);
	}, ut = W.useRef([]), dt = W.useRef([]), ft = W.useRef([]), pt = W.useRef(0), mt = W.useRef(c), ht = W.useRef(oe), gt = W.useRef([]), _t = W.useRef(null), en = W.useCallback(() => {
		let e = _t.current;
		if (e) {
			_t.current = null;
			for (let t of e.anims) t.cancel();
			e.el.remove(), f3.hideIfDetached();
		}
	}, []), tn = W.useCallback((e, t, n) => {
		let r = ot.current, i = st.current;
		if (!r || !i || e.length === 0) return;
		en();
		let a = document.createElement("span");
		a.dataset.erase = "1", a.style.position = "absolute";
		let o = globalThis.getComputedStyle(r);
		for (a.style.inset = `${o.paddingTop} ${o.paddingRight} ${o.paddingBottom} ${o.paddingLeft}`, a.style.pointerEvents = "none"; i.firstChild;) a.appendChild(i.firstChild);
		r.appendChild(a);
		let s = [];
		e.forEach((e, r) => {
			let i = ((e) => _e[e ?? ee ?? "default"] ?? v)(t[r]?.cos);
			if (i.wait <= 0) {
				e.style.display = "none";
				return;
			}
			let { keyframes: a, options: o } = f(i);
			s.push(e.animate(a, {
				...o,
				delay: i.join ? n[r] ?? 0 : 0
			}));
		}), s.length === 0 ? a.remove() : (_t.current = {
			el: a,
			anims: s
		}, Promise.allSettled(s.map((e) => e.finished)).then(() => {
			_t.current?.el === a && en();
		}));
	}, [
		_e,
		ee,
		en
	]);
	W.useEffect(() => en, [en]);
	let nn = W.useMemo(() => RegExp(`[　${d ?? ""}]`), [d]), rn = W.useCallback((e) => l ? nn.test(e) ? "" : l : "", [l, nn]), an = W.useMemo(() => new V({
		sol: m,
		eol: g,
		dns: _,
		bura: y
	}), [
		m,
		g,
		_,
		y
	]), on = () => !!ot.current && globalThis.getComputedStyle(ot.current).writingMode.startsWith("vertical");
	W.useLayoutEffect(() => {
		if (!i.masume) return;
		let e = ot.current, t = ct.current;
		if (!e || !t) return;
		let n = globalThis.getComputedStyle(e);
		t.style.inset = `${n.paddingTop} ${n.paddingRight} ${n.paddingBottom} ${n.paddingLeft}`;
	}, [
		j,
		M,
		N,
		F,
		k
	]);
	let [sn, cn] = W.useState({
		l: 16,
		t: 16
	});
	W.useLayoutEffect(() => {
		if (!S) return;
		let e = ot.current;
		if (!e) return;
		let t = globalThis.getComputedStyle(e), n = parseFloat(t.paddingLeft) || 0, r = parseFloat(t.paddingTop) || 0;
		cn((e) => e.l === n && e.t === r ? e : {
			l: n,
			t: r
		});
	}, [
		S,
		j,
		N,
		k
	]), W.useLayoutEffect(() => {
		let e = st.current;
		if (!e) return;
		queueMicrotask(() => f3.hideIfDetached());
		let { chWait: t, autowc: n } = H.getState(), r = ht.current;
		ht.current = oe, ++pt.current;
		for (let e of ft.current) e.cancel();
		ft.current = [];
		let a = mt.current !== c;
		mt.current = c;
		let o = dt.current, l = Math.min(o.length, s.length), u = 0;
		if (!a) for (; u < l && o[u].c === s[u].c && o[u].r === s[u].r && o[u].s === s[u].s && o[u].rs === s[u].rs;) ++u;
		ut.current.length > 0 && u < ut.current.length && !oe && !me && (tn(ut.current, dt.current, gt.current), ut.current = [], dt.current = [], gt.current = [], e.textContent = ""), u < l && (ut.current = [], dt.current = [], gt.current = [], e.textContent = ""), e.querySelectorAll(":scope > br").forEach((e) => e.remove());
		let d = ut.current, f = Math.min(s.length, d.length);
		for (; e.childNodes.length > f;) e.removeChild(e.lastChild);
		for (; e.childNodes.length < f;) e.appendChild(d[e.childNodes.length]);
		if (s.length <= d.length) {
			n6(e, d, dt.current, an, p ?? !1, on(), H.getState().nextChHint ?? " "), fe(!1);
			return;
		}
		let m = s.slice(d.length), h = document.createDocumentFragment(), g = m.map((e) => {
			let t = document.createElement("span");
			return t.style.display = e.c === "\n" ? "inline" : "inline-block", i.masume && (t.style.outline = "1px solid rgb(255, 51, 0)", t.style.backgroundColor = "rgba(102, 204, 255, 0.5)"), t.appendChild(r6(e, x, lt, rn, ie, U)), h.appendChild(t), t;
		});
		dt.current = [...dt.current, ...m], d.push(...g), e.appendChild(h);
		{
			let e = 0;
			for (let r of m) {
				let i = et(r.cis), a = r.w ?? (n.enabled ? n.h[r.c.at(0) ?? ""] ?? 0 : t);
				i.join && (e += a), gt.current.push(i.join ? e : 0);
			}
		}
		if (n6(e, d, dt.current, an, p ?? !1, on(), H.getState().nextChHint ?? " "), oe || me || r) {
			fe(!1);
			return;
		}
		let _ = pt.current, v = 0, y = [];
		g.forEach((e, r) => {
			let i = m[r], a = et(i.cis), o = i.w ?? (n.enabled ? n.h[i.c.at(0) ?? ""] ?? 0 : t);
			if (a.join && (v += o / 1e3), a.wait <= 0) return;
			let { keyframes: s, options: c } = b(a);
			y.push(e.animate(s, {
				...c,
				delay: (a.join ? v : 0) * 1e3
			}));
		}), y.length === 0 ? fe(!1) : (ft.current = y, fe(!0), Promise.allSettled(y.map((e) => e.finished)).then(() => {
			pt.current === _ && fe(!1);
		}));
	}, [
		s,
		c,
		oe,
		rn,
		z,
		ge,
		p,
		an,
		x
	]), W.useEffect(() => {
		for (let e of ft.current) e.playState !== "finished" && e.finish();
		let e = _t.current;
		if (e) for (let t of e.anims) t.playState !== "finished" && t.finish();
	}, [pe]);
	let ln = he?.src ?? "", un = ln.endsWith(".json"), [dn, fn] = W.useState(void 0);
	W.useEffect(() => {
		if (!un) {
			fn(void 0);
			return;
		}
		let e = !0;
		return ne(ln).then((t) => {
			e && fn(t);
		}), () => {
			e = !1;
		};
	}, [ln, un]);
	let pn = a && !oe && !ce && he?.nm === r, mn = pn && he.kind !== "waitclick" && !he.noMark, hn = mn && (!!dn || !!ln && !un), gn = pn && I, [_n, er] = W.useState(!1);
	W.useLayoutEffect(() => {
		let e = ot.current;
		er(!!e && globalThis.getComputedStyle(e).writingMode.startsWith("vertical"));
	}, [k, n]);
	let tr = m3`
		display: inline-block;
		/* **論理プロパティで書く**。縦書き（writing-mode: vertical-rl）では margin-left が
			「次の行の方向」＝横へのずらしになってしまい、マークだけ本文から離れて隣の列へ寄る。
			margin-inline-start なら横書きでは左、縦書きでは上——どちらでも「直前の文字の次」になる。
			**[lay break_fixed=true]（固定位置）のときは足さない**——絶対配置で座標を直に置くので
			流れの中のアキは不要（本家も #cntBreak を position.set で置くだけ。Hyphenation.ts:223-225） */
		${S ? "" : "margin-inline-start: 0.15em;"}
		/* **縦書きでは書字方向に合わせてマークも回す**（-90°）。背景画像も<img>も
			writing-modeでは回らないので、横書き用に描かれた▼（次の行の方向を指す絵）が
			縦書きでもそのまま下を向いてしまう。本家は待ちマークを本文とは別のpixiコンテナへ
			固定位置で置くのでこの問題が出ないが、こちらは本文の流れの中（ぶら下げ位置）に
			置いているため、向きが本文と食い違うと目立つ。
			**一度「writing-modeの継承だけで自動的に回って見える」と誤認してrotateを外したことが
			あるが、実機検証で回転していないことを確認済み（inline-blockの中身は横書きのまま描画
			される。orthogonal flowが効くのは子要素自身がwriting-modeを持つ場合で、この要素は
			継承しているだけなので該当しない）。2026-08-26 復元 */
		${_n ? "rotate: -90deg;" : ""}
		/* [waitclick]用プロキシ、および[l]/[p]でbreakline/breakpage未指定のときは中身が空
			（マーカーなし、本家準拠）。中身が無いinline-blockは0x0になりFocusMng.#canFocus()の
			getClientRects()判定に落ちてフォーカスできなくなるため、widthやheightが明示されて
			いない時だけ最小の当たり判定を確保する（見た目には出さない） */
		${!hn && he?.width === void 0 && he?.height === void 0 ? "min-inline-size: 1em; min-block-size: 1em;" : ""}
		/* マウスクリックのネイティブなtabIndexフォーカスではブラウザ既定の矩形を出さない
			（todo.md「格好悪い」対応）。ゲームパッド／矢印キーでの移動は分かりやすさのため出したい
			ので、キー操作由来のときだけ立つdata-focus-ring（FocusMng.ts）がある時に限り出す */
		outline: none;
		&[data-focus-ring]:focus {
			outline: 2px solid Highlight;
			outline-offset: 2px;
		}
	`, nr = W.useRef(null), rr = W.useRef(!1);
	W.useEffect(() => {
		let e = nr.current;
		if (e && gn) return ae.add(e), rr.current && (rr.current = !1, e.focus()), () => {
			rr.current = ae.isFocus(e), ae.remove(e);
		};
	}, [gn]);
	let ir = (e) => {
		e.key !== "Enter" && e.key !== " " || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.stopPropagation(), e.preventDefault(), nr.current?.dispatchEvent(new MouseEvent("click", { bubbles: !0 })));
	}, ar = {
		...he?.width === void 0 ? {} : { width: `${String(he.width)}px` },
		...he?.height === void 0 ? {} : { height: `${String(he.height)}px` },
		...S ? {
			position: "absolute",
			left: `${String(sn.l + (C ?? 0))}px`,
			top: `${String(sn.t + (w ?? 0))}px`
		} : {},
		...he?.x !== void 0 || he?.y !== void 0 ? { translate: `${String(he?.x ?? 0)}px ${String(he?.y ?? 0)}px` } : {}
	}, or = m3`
		display: flex;
		flex-wrap: wrap;
		top: ${String(i.stageH * .7)}px;
		${I ? "pointer-events: auto;" : ""}
	`, sr = (e) => e.sty?.left !== void 0 || e.sty?.top !== void 0, cr = R.filter((e) => !sr(e)), lr = R.filter(sr), ur = m3`
		${I ? "pointer-events: auto;" : ""}
	`, { r: dr, g: fr, b: pr } = T === void 0 ? {
		r: 127,
		g: 255,
		b: 212
	} : {
		r: T >> 16 & 255,
		g: T >> 8 & 255,
		b: T & 255
	}, mr = H((e) => e.backAlpha), hr = E * (D ? 1 : mr), gr = hr === 0 || T === void 0, G = m3`
		isolation: isolate;
		pointer-events: none;
		/* 既定サイズはステージいっぱい（本家 TxtLayer.ts:272 のコンストラクタ既定）。
			**widthプロパティ自体は指定せず、right: 0（heightも同様にbottom: 0）で表す**：
			styChild（top/left:0）と合わせて要素の外形が常にcontaining block（ステージ）
			いっぱいになる。[lay width=/height=]明示時はstyLay()がstyBoxBase（inline style）で
			px指定するので、left+width+rightが揃うCSSの規則でrightは自動的に無視される
			（衝突しない）。s_right/s_bottom指定時は[lay]側でleft/topが'auto'になるため
			shrink-to-fitで0に潰れる——**文字レイヤでのs_right/s_bottomは非対応**
			//TODO: 文字レイヤでs_right/s_bottomを使うテンプレが出たら対応する
			（画像レイヤは中の<img>が幅を作るため無事） */
		right: 0;
		bottom: 0;
	`, _r = m3`
		/* レイヤベースの内寸いっぱい（本家のTextクラス相当）。ベース自身の位置・変形は
			styBase/sty（styBoxBase）が持つので、ここはベース基準の絶対配置で完結する */
		position: absolute;
		inset: 0;
		/* **本家 TxtLayer.ts:112 に合わせて border-box**（＝width/height は padding 込みの外形）。
			以前は content-box にして「[lay width=] は文字表示領域の寸法・padding は外側に足す」
			という独自解釈を採っていたが、本家サンプル由来のテンプレ（桜の樹の下には等）は
			[lay style="width: 310px; height: 768px; padding-left: 26px; …"] を **本家と同じ
			border-box 前提**で書いており、content-box だと箱が padding ぶん（この例で横 62px・
			縦 46px）膨らんでステージからはみ出していた（2026-09-07、tmp_blues 実機で発覚）。
			本家準拠へ戻す＝[lay width=N] も b_pic 自動サイズも「N＝外形」で本家 TxtStage の
			infTL.$width（setMySize / lay style 由来）と一致する。既定の全画面サイズは下の
			right: 0 / bottom: 0 が担うので border-box でも padding は内側に収まる。
			sn_gallery 等 Bootstrap 常駐ホストが全称セレクタで border-box を敷くのとも一致。 */
		box-sizing: border-box;
		/* 本家 TxtLayer.ts:271-272（const padding = 16;）に合わせ4辺均一の16px。
			以前は1em 1.5em（上下24px・左右36px、非対称）だったが、本家と数値が食い違っており、
			masumeガイド枠（CmnLib.masume）の見え方が本家（緑と青がほぼ重なり太い青一色に
			見える）とbluesnovel（緑と青の間に明確な余白がある）で違って見える一因になっていた
			（2026-08-25、実機比較で発覚） */
		padding: 16px;
		/* 背景色に[lay b_alpha=...]をアルファチャンネルで反映。
			要素全体のopacityではなく背景色のアルファのみを下げるので、子要素（文字）の透過度には影響しない
			（レイヤ全体を透かしたい場合は[lay alpha=...]） */
		/* [lay b_pic=…]があればそれを背景画像にし、**b_colorは無視する**（本家と同じ規約）。
			枠画像は左上を原点にそのままの大きさで置く（本家もレイヤ左上に等倍で置き、
			文字表示領域のサイズを画像に合わせる）。b_alphaは画像・単色どちらにも効かせたいので、
			画像のときは要素のopacityではなく擬似要素で敷いて透過させる */
		background-color: ${gr || O ? "transparent" : `rgba(${String(dr)}, ${String(fr)}, ${String(pr)}, ${String(hr)})`};
		border: none;
		${O ? `
		&::before {
			content: '';
			position: absolute;
			left: 0; top: 0; right: 0; bottom: 0;
			background-image: url(${JSON.stringify(O)});
			background-repeat: no-repeat;
			background-position: left top;
			opacity: ${String(hr)};
			pointer-events: none;
			z-index: -1;
		}` : ""}

		/* [add_lay class=txt]直後、[lay style=…]を一度も受けていない状態の既定フォントサイズ。
			本家 TxtLayer.ts:272 のコンストラクタ既定（24px）に合わせる。xxx-large（≒48px）のままだと
			下のwidthとの組み合わせで本文が箱から大きくはみ出す（sn_galleryのtopプロジェクトで発覚） */
		font-size: 24px;
		/* 既定サイズはレイヤベース（styBase）いっぱい（position:absolute; inset:0;、上記）。
			widthは以前意図的に70%へ違えていたが、ch_button/sound/importでリンクがクリック不能になる
			実害や縦書き（line_breaking_rules）で本文がステージ左寄りに見える不具合の原因だったため、
			本家 TxtLayer.ts:272 のコンストラクタ既定（ステージいっぱい）へ戻した（2026-08-25）。
			[lay width=/height=]明示時はLay.tsのstyLay()がベース側にpx指定するので、ベースの
			外形が変わり、この要素はinset:0によりベースの内寸（＝border-box込みのその外形）に
			追随する。px値はborder-boxなのでpadding込みの外形＝本家TxtStageの$widthと一致する */
		white-space: pre-wrap;
		/* 文字色の既定は白（本家 TxtLayer.ts:272 のコンストラクタ既定styleがcolor: white）。
			inheritのままだと親の色（未指定なら黒）を継承してしまい、暗い背景画像に文字が
			埋もれて読めなくなる */
		color: white;
		/* **pointer-events:noneはレイヤベース（styBase）側**が持つ（todo.md「テキストレイヤーの
			透明領域がクリックを奪い、下のレイヤーの[link]がクリック不能になる」対応）。
			実際にクリックを受けるべき本文（charsRef）・ボタン箱（styBtnBox/styBtnPosBox）側だけが
			pointer-events: autoを明示する設計（[enable_event enabled=false]の間はcharsRef側も
			noneにするので、本家同様[link]もクリックを受けなくなる。TxtLayer.ts:838） */

		/* [lay style="..."]。上の既定を後から上書きできるよう最後に置く */
		${k ?? ""}

		/* 読み戻り中の見た目（[page style=…]。既定は本家 INI_STYPAGE と同じ黄色＋黒フチ）。
			**[lay style=…]よりさらに後**に置く：本家は読み戻り中だけ全文字レイヤへこのCSSを
			当て直す（setAllStyle2TxtLay）ので、レイヤ自身が色を書いていても勝つ必要がある */
		${oe ? se : ""}
	`, ei = m3`
		position: absolute;
		z-index: 1;
		display: inline-block;
		left: 20%;
		top: 20%;

		margin-bottom: 20px;
		padding: 8px;
		border: 2px solid #000000;
		border-radius: 28px;
		background-color: #e2feff;
		text-align: left;
		font-size: 16px;
		font-weight: 400;
		line-height: 1.5;
		color: #000000;

		&:before {
			content: "";
			position: absolute;
			bottom: 0;
			left: 25%;
			border-style: solid;
			border-width: 20px 20px 0 0;
			border-color: #000000 transparent transparent;
			translate: -50% 100%;
			transform: skew(-25deg);
			transform-origin: top;
		}
		&:after {
			content: "";
			position: absolute;
			bottom: 0;
			left: 25%;
			border-style: solid;
			border-width: 15.2px 15.2px 0 0;
			border-color: #e2feff transparent transparent;
			translate: calc(-50% - 0.4px) 100%;
			transform: skew(-25deg);
			transform-origin: top;
		}

		textarea {
			display: block;
			border-radius: 20px;
			border: 2px solid gray;
			outline: none;
			padding: 0 0.3em;
			font-size: xxx-large;
			line-height: 1.2;
			&:focus {
				border-color: #ff9900;
			}
		}
	`, [ti, ni] = W.useState("");
	W.useEffect(() => ni(o), [o]);
	let ri = W.useRef(null), ii = (e, t) => {
		h(), e.transform = t;
	};
	return /* @__PURE__ */ A(P, { children: [
		/* @__PURE__ */ A("span", {
			css: [e, G],
			ref: at,
			"data-lay": r,
			style: rt,
			children: [
				/* @__PURE__ */ A("span", {
					css: _r,
					ref: ot,
					"data-lay-txt": r,
					style: it,
					children: [
						/* @__PURE__ */ L("span", {
							ref: st,
							style: { pointerEvents: I ? "auto" : "none" }
						}),
						i.masume && /* @__PURE__ */ A(P, { children: [/* @__PURE__ */ L("span", { style: {
							position: "absolute",
							inset: 0,
							boxSizing: "border-box",
							background: "rgba(51, 255, 0, 0.2)",
							border: "1px solid rgb(51, 255, 0)",
							pointerEvents: "none"
						} }), /* @__PURE__ */ L("span", {
							ref: ct,
							style: {
								position: "absolute",
								boxSizing: "border-box",
								background: "rgba(0, 51, 255, 0.2)",
								border: "2px solid rgb(0, 51, 255)",
								pointerEvents: "none"
							}
						})] }),
						pn && /* @__PURE__ */ L("span", {
							ref: nr,
							css: tr,
							style: ar,
							...gn ? {
								tabIndex: 0,
								onKeyDown: ir,
								"data-wait-focus": !0
							} : {},
							children: mn ? dn ? /* @__PURE__ */ L("span", { className: re(dn) }) : ln && !un ? /* @__PURE__ */ L("img", {
								src: ln,
								style: {
									verticalAlign: "text-bottom",
									...he.width !== void 0 || he.height !== void 0 ? {
										width: "100%",
										height: "100%"
									} : {}
								}
							}) : null : null
						})
					]
				}),
				cr.length > 0 && /* @__PURE__ */ L("span", {
					css: [e, or],
					children: cr.map((e) => /* @__PURE__ */ L(_3, {
						text: e.text,
						label: e.label,
						call: e.call ?? !1,
						fn: e.fn ?? "",
						arg: e.arg,
						url: e.url,
						sty: e.sty,
						enabled: I,
						onActivate: te,
						onNavigate: B,
						onSe: ie,
						onHoverCall: U
					}, e.nm))
				}),
				lr.length > 0 && /* @__PURE__ */ L("span", {
					css: [e, ur],
					children: lr.map((e) => /* @__PURE__ */ L(_3, {
						text: e.text,
						label: e.label,
						call: e.call ?? !1,
						fn: e.fn ?? "",
						arg: e.arg,
						url: e.url,
						sty: e.sty,
						enabled: I,
						onActivate: te,
						onNavigate: B,
						onSe: ie,
						onHoverCall: U
					}, e.nm))
				})
			]
		}),
		t && /* @__PURE__ */ L(p4, {
			target: at,
			draggable: !0,
			throttleDrag: 1,
			onDrag: ({ target: { style: e }, transform: t }) => ii(e, t),
			resizable: !0,
			keepRatio: !1,
			onResize: ({ target: { style: e }, width: t, height: n, drag: { transform: r } }) => {
				ii(e, r), e.width = `${String(t)}px`, e.height = `${String(n)}px`;
			},
			rotatable: !0,
			throttleRotate: 0,
			startDragRotate: 0,
			throttleDragRotate: 0,
			rotationPosition: "top",
			onRotate: ({ target: { style: e }, drag: { transform: t } }) => ii(e, t),
			originDraggable: !0,
			onDragOrigin: ({ target: { style: e }, transformOrigin: t, drag: { transform: n } }) => {
				ii(e, n), e.transformOrigin = t;
			}
		}),
		t && /* @__PURE__ */ A(P, { children: [/* @__PURE__ */ A("label", {
			css: ei,
			ref: ri,
			children: ["テキスト入力", /* @__PURE__ */ L("textarea", {
				rows: 3,
				value: ti,
				onChange: (e) => ni(e.target.value)
			})]
		}), /* @__PURE__ */ L(p4, {
			target: ri,
			origin: !1,
			draggable: !0,
			throttleDrag: 1,
			onDrag: ({ target: { style: e }, transform: t }) => ii(e, t),
			preventDefault: !1
		})] })
	] });
}
function n6(e, t, n, r, i, a, o) {
	let { kc: s, idx: c, sub: l } = function(e) {
		let t = [], n = [], r = [];
		return e.forEach((i, a) => {
			let o = a > 0 && e[a - 1].c === "\n", s = Array.from(i.c);
			s.forEach((e, i) => {
				t.push({
					ch: e,
					...o && i === 0 ? { afterBr: !0 } : {}
				}), n.push(a), r.push(s.length > 1 ? i : -1);
			}), i.r !== void 0 && (t.push({
				ch: i.r.at(0) ?? "",
				rt: !0
			}), n.push(a), r.push(-1));
		}), t.length > 0 && (t.push({ ch: " " }), n.push(-1), r.push(-1)), {
			kc: t,
			idx: n,
			sub: r
		};
	}(n);
	if (s.length < 2) return;
	let u = document.createElement("span");
	u.style.display = "inline-block", u.textContent = o, e.appendChild(u);
	try {
		let n = 2, o = Array(s.length).fill(0);
		for (let d = 0; d <= s.length; ++d) {
			for (let e = n; e < s.length; ++e) {
				let n = c[e], r = n < 0 ? u : t[n], i = l[e], s = (i < 0 ? r : r.firstElementChild?.children[i] ?? r).getBoundingClientRect();
				o[e] = a ? s.top : s.left;
			}
			let d = r.scan(s, o, i, n);
			if (!d) break;
			e.insertBefore(document.createElement("br"), t[c[d.ins]]), n = d.resumeAt;
		}
	} finally {
		u.remove();
	}
	t.forEach((e) => {
		e.style.marginBlockStart = "";
	}), e.querySelectorAll(":scope > br").forEach((e) => {
		let t = e.nextElementSibling, n = t?.querySelector("rt");
		n && (t.style.marginBlockStart = `${String(a ? n.offsetWidth : n.offsetHeight)}px`);
	});
}
function r6({ c: e, r: t, ra: n, s: r, rs: a, tcy: o, lnk: s, src: c, gw: l, gh: u, gx: d, gy: f }, p, m, h, g, _) {
	let v = (e) => document.createTextNode(e === " " ? "\xA0" : e), y = h(e);
	if (t === void 0 && !r && !o && !s && !y && !c) return v(e);
	let b = document.createElement(t === void 0 ? "span" : "ruby");
	r && (b.style.cssText = r), y && (b.style.fontFeatureSettings = y);
	let x = o ? document.createElement("span") : b;
	o && (x.style.textCombineUpright = "all", b.appendChild(x));
	let S = Array.from(e), C;
	if (t !== void 0 && !o && !c && S.length > 1) for (let e of S) {
		let t = document.createElement("span");
		t.appendChild(v(e)), x.appendChild(t);
	}
	else x.appendChild(v(e));
	if (c && (function(e, t, n) {
		(n.gw !== void 0 || n.gh !== void 0) && (e.style.display = "inline-block", e.style.verticalAlign = "text-bottom", n.gw !== void 0 && (e.style.width = `${String(n.gw)}px`), n.gh !== void 0 && (e.style.height = `${String(n.gh)}px`)), (n.gx !== void 0 || n.gy !== void 0) && (e.style.translate = `${String(n.gx ?? 0)}px ${String(n.gy ?? 0)}px`), t.endsWith(".json") ? ne(t).then((t) => {
			if (t) {
				if (n.gw === void 0 && n.gh === void 0) {
					let { width: n, height: r } = e.getBoundingClientRect();
					if (n > 0 && r > 0) {
						e.style.display = "inline-block", e.style.position = "relative", e.style.overflow = "hidden", e.style.width = `${String(n)}px`, e.style.height = `${String(r)}px`, e.style.verticalAlign = "text-bottom";
						let i = document.createElement("span");
						i.classList.add(re(t)), i.style.position = "absolute", i.style.left = "0", i.style.top = "0", i.style.transformOrigin = "top left", i.style.transform = `scale(${String(n / t.boxW)}, ${String(r / t.boxH)})`, e.appendChild(i);
					} else e.classList.add(re(t));
				} else e.classList.add(re(t));
			}
		}) : (e.style.backgroundRepeat = "no-repeat", e.style.backgroundSize = "contain", ie(t, (t) => {
			e.style.backgroundImage = `url(${JSON.stringify(t)})`;
		}));
	}(x, c, {
		...l === void 0 ? {} : { gw: l },
		...u === void 0 ? {} : { gh: u },
		...d === void 0 ? {} : { gx: d },
		...f === void 0 ? {} : { gy: f }
	}), x !== b && b.appendChild(x)), t !== void 0) {
		C = document.createElement("rt");
		let r = n ?? p;
		C.style.cssText = (r ? function(e, t, n) {
			let r = e.length * 2;
			if (r - t.length < 0) return `text-align: ${n};`;
			if (i.isFirefox) switch (n) {
				case "left": return "ruby-align: start;";
				case "center": return "ruby-align: center;";
				case "right": return "ruby-align: start;";
				case "justify": return "ruby-align: space-between;";
				case "121": return "ruby-align: space-around;";
				case "even": return `ruby-align: space-between; padding-inline: ${String((r - t.length) / (t.length + 1))}em;`;
				case "1ruby": return "ruby-align: space-between; padding-inline: 1em;";
				default: return `text-align: ${n};`;
			}
			let a = (e) => i.isSafari ? `text-align: start; inline-size: ${String(r)}em; padding-inline: ${e};` : `text-align: justify; text-align-last: justify; padding-inline: ${e};`;
			switch (n) {
				case "justify": return a("0");
				case "121": return a(`calc(${String((r - t.length) / (t.length * 2))}em)`);
				case "even": return a(`calc(${String((r - t.length) / (t.length + 1))}em)`);
				case "1ruby": return a("1em");
				default: return `text-align: ${n};`;
			}
		}(e, t, r) : "") + (a ?? ""), C.textContent = t, b.appendChild(C);
	}
	return s && function(e, t, n, r, i, a, o, s) {
		e.style.cursor = "pointer", e.addEventListener("auxclick", (e) => e.stopPropagation()), e.addEventListener("click", (e) => {
			e.stopPropagation(), f3.hide(), t.clickse && o(t.clickse, t.clicksebuf ?? "SYS"), a(t);
		});
		let c = i6.get(t);
		c || (c = {
			members: [],
			hoverCnt: 0
		}, i6.set(t, c));
		let l = c;
		if (l.members.push({
			el: e,
			sty: n,
			rSty: i,
			...r === void 0 ? {} : { rt: r }
		}), e.addEventListener("mouseenter", () => {
			if (l.hoverCnt++, !(l.hoverCnt > 1)) {
				for (let e of l.members) t.sh && (e.el.style.cssText = e.sty + t.sh), e.rt && t.rsh && (e.rt.style.cssText = e.rSty + t.rsh);
				t.hint && f3.show(e, t.hint, t.hs, t.ho), t.enterse && o(t.enterse, t.entersebuf ?? "SYS"), t.onenter && s(t.onenter, t.fn);
			}
		}), e.addEventListener("mouseleave", () => {
			l.hoverCnt--, queueMicrotask(() => {
				if (!(l.hoverCnt > 0)) {
					for (let e of l.members) t.sh && (e.el.style.cssText = e.sty, e.el.style.cursor = "pointer"), e.rt && t.rsh && (e.rt.style.cssText = e.rSty);
					f3.hide(), t.leavese && o(t.leavese, t.leavesebuf ?? "SYS"), t.onleave && s(t.onleave, t.fn);
				}
			});
		}), t.sc || t.rsc) {
			e.addEventListener("mousedown", () => {
				for (let e of l.members) t.sc && (e.el.style.cssText = e.sty + t.sc), e.rt && t.rsc && (e.rt.style.cssText = e.rSty + t.rsc);
			});
			let n = () => {
				for (let e of l.members) t.sc && (e.el.style.cssText = l.hoverCnt > 0 && t.sh ? e.sty + t.sh : e.sty, e.el.style.cursor = "pointer"), e.rt && t.rsc && (e.rt.style.cssText = l.hoverCnt > 0 && t.rsh ? e.rSty + t.rsh : e.rSty);
			};
			e.addEventListener("mouseup", n), e.addEventListener("mouseleave", () => queueMicrotask(n));
		}
	}(b, s, r ?? "", C, a ?? "", m, g, _), b;
}
var i6 = /* @__PURE__ */ new WeakMap();
// src/components/PlgLayer.tsx
function a6({ cmn: { styChild: e, isDesignMode: t }, sty: n, nm: r, attach: i }) {
	return /* @__PURE__ */ L(m4, {
		styChild: e,
		isDesignMode: t,
		nm: r,
		sty: n,
		keepRatio: !1,
		children: /* @__PURE__ */ L("div", {
			ref: (e) => (i(e), () => {
				i(null);
			}),
			style: {
				width: "100%",
				height: "100%"
			}
		})
	});
}
// src/ts/Trans.ts
var o6 = .04, s6 = 1e6;
function c6(e, t = o6) {
	let n = t > 0 ? Math.min(1 / (2 * t), s6) : s6;
	return {
		slope: n,
		intercept: .5 - n * e
	};
}
// src/components/Stage.tsx
var l6 = m3`position: absolute; top: 0; left: 0;`, u6 = m3`
	position: absolute; top: 0; left: 0;
	width: 100%;
	height: 100%;
	overflow: hidden;
`, d6 = W.memo(function({ idx: e, isFore: t, trans: n, masked: r, aLay: a, cmn: o, scrMng: s, pgRef: c }) {
	let u = t || !!n;
	return /* @__PURE__ */ L("div", {
		ref: c,
		"data-page": t ? "fore" : "back",
		css: u6,
		style: {
			backgroundColor: i.bgColor,
			zIndex: +!!t,
			visibility: u ? "visible" : "hidden",
			pointerEvents: t ? "auto" : "none",
			"--sn-ani-play": u ? "running" : "paused",
			...r ? { mask: "url(#sn_rule_msk)" } : {}
		},
		children: a.map((n) => {
			let r = {
				...o.sty4Moveable,
				...l(n)
			};
			return _(n) ? /* @__PURE__ */ L(s3, {
				cmn: o,
				sty: r,
				nm: n.nm,
				fn: n.fn,
				src: n.src,
				isSheet: n.isSheet,
				isMovie: n.isMovie,
				aFace: n.aFace,
				aFx: n.aFx ?? [],
				fxActive: u,
				getVideoVol: () => s.getMovieVolume(),
				needClick2Play: () => s.needClick2Play()
			}, n.nm) : g(n) ? /* @__PURE__ */ L(t6, {
				cmn: o,
				sty: r,
				nm: n.nm,
				isFore: t,
				str: n.str,
				aCh: n.aCh,
				clrGen: n.clrGen,
				ffs: n.ffs,
				noffs: n.noffs,
				bura: n.bura,
				kinsoku_sol: n.kinsoku_sol,
				kinsoku_eol: n.kinsoku_eol,
				kinsoku_dns: n.kinsoku_dns,
				kinsoku_bura: n.kinsoku_bura,
				r_align: n.r_align,
				break_fixed: n.break_fixed,
				break_fixed_left: n.break_fixed_left,
				break_fixed_top: n.break_fixed_top,
				b_color: n.b_color,
				b_alpha: n.b_alpha,
				b_alpha_isfixed: n.b_alpha_isfixed,
				b_src: n.b_src,
				styTxt: n.style,
				pl: n.pl,
				pr: n.pr,
				pt: n.pt,
				pb: n.pb,
				enabled: n.enabled,
				aBtn: n.aBtn,
				in_style: n.in_style,
				out_style: n.out_style,
				onActivate: (e, t, n, r) => {
					s.cancelAuto(), s.jumpToLabelAndGo(e, t, n, r);
				},
				onNavigate: (e) => {
					s.cancelAuto(), s.navigateTo(e);
				},
				onSe: (e, t) => s.playButtonSe(e, t),
				onHoverCall: (e, t) => s.hoverCall(e, t)
			}, n.nm) : /* @__PURE__ */ L(a6, {
				cmn: o,
				sty: r,
				nm: n.nm,
				attach: (t) => {
					s.attachPlgBox(n.nm, e, t);
				}
			}, n.nm);
		})
	});
});
function f6({ arg: { heStage: e, sys: t, scrMng: n }, onClick: r, onAuxClick: l, prev: u, next: f }) {
	let p = H((e) => e.aPage), h = H((e) => e.foreIdx), g = H((e) => e.trans), v = W.useRef(null), b = W.useRef(null), w = [v, b], T = W.useRef(null), D = W.useRef(null), O = W.useRef(null), [k, j] = W.useState(null);
	W.useEffect(() => {
		if (!g?.ruleSrc || g.glslSrc) return;
		let e = !1;
		return n.resolveRuleSrc(g.ruleSrc).then((t) => {
			e || j({
				trans: g,
				url: t
			});
		}).catch((t) => {
			e || F(g), n.myTrace(`[trans rule=] ${String(t)}`, "E");
		}), () => {
			e = !0;
		};
	}, [g]);
	let [M, F] = W.useState(null), I = W.useRef(0);
	W.useEffect(() => {
		if (!g || M !== g) return;
		let e = w[h].current?.animate([{ opacity: 1 }, { opacity: 0 }], {
			duration: g.time,
			easing: "linear",
			fill: "forwards"
		});
		e && (e.currentTime = Math.min(performance.now() - I.current, g.time));
	}, [M]);
	let [R, B] = W.useState(null);
	W.useEffect(() => {
		D.current !== null && cancelAnimationFrame(D.current), D.current = null;
		for (let e of [v.current, b.current]) e && (e.getAnimations().forEach((e) => e.cancel()), e.style.opacity = "");
		if (!g) return;
		I.current = performance.now();
		let e = w[h].current;
		if (!e) return;
		if (g.glslSrc) {
			let { glslSrc: e, time: t, vague: r, ruleSrc: i, aLayNm: a } = g, o = performance.now(), s = T.current, c = he.current, l = 1 - h, u = (a ? p[l].map((e) => a.includes(e.nm) ? e : p[h].find((t) => t.nm === e.nm) ?? e) : p[l]).filter(_).flatMap((e) => [e.src, ...e.aFace.map((e) => e.src)].filter((e) => e !== "")), d = null, f = !1;
			return s && c && import("./TransGlsl.js").then(async ({ runGlslTrans: a }) => {
				let l = i ? await n.resolveRuleSrc(i).catch((e) => (n.myTrace(`[trans glsl=] ルール画像が読めません ${String(e)}`, "E"), "")) : "";
				if (f) return;
				let p = await a({
					stageEl: c,
					holder: s,
					glslSrc: e,
					time: t,
					backSrcs: u,
					vague: r ?? .04,
					...l ? { ruleSrc: l } : {},
					t0: o,
					onWarn: (e) => n.myTrace(`[trans glsl=] ${e}`, "E")
				});
				f ? p() : d = p;
			}).catch((e) => n.myTrace(`[trans glsl=] ${e instanceof Error ? e.message : String(e)}`, "E")), () => {
				f = !0, d?.();
			};
		}
		if (!g.ruleSrc) {
			e.animate([{ opacity: 1 }, { opacity: 0 }], {
				duration: g.time,
				easing: "linear",
				fill: "forwards"
			});
			return;
		}
		let t = (e) => {
			let t = O.current;
			if (!t) return;
			let { slope: n, intercept: r } = c6(e, g.vague);
			t.setAttribute("slope", String(n)), t.setAttribute("intercept", String(r));
		};
		t(0);
		let r = performance.now(), i = (e) => {
			let n = g.time <= 0 ? 1 : Math.min((e - r) / g.time, 1);
			t(n), n < 1 && (D.current = requestAnimationFrame(i));
		};
		D.current = requestAnimationFrame(i);
	}, [g]);
	let ne = H((e) => e.quake), re = W.useRef(null);
	W.useEffect(() => {
		re.current !== null && cancelAnimationFrame(re.current), re.current = null;
		let e = [v.current, b.current].filter((e) => e !== null);
		if (!ne) {
			for (let t of e) t.style.transform = "";
			return;
		}
		let { hmax: t, vmax: n } = ne, r = () => {
			let i = t === 0 ? 0 : Math.round(Math.random() * t * 2) - t, a = n === 0 ? 0 : Math.round(Math.random() * n * 2) - n;
			for (let t of e) t.style.transform = `translate(${String(i)}px, ${String(a)}px)`;
			re.current = requestAnimationFrame(r);
		};
		re.current = requestAnimationFrame(r);
	}, [ne]);
	let ie = e.parentElement !== document.body, [V, ae] = W.useState(() => !!document.fullscreenElement);
	W.useEffect(() => {
		let e = () => ae(!!document.fullscreenElement);
		return document.addEventListener("fullscreenchange", e), () => document.removeEventListener("fullscreenchange", e);
	}, []);
	let U = ie && !V, [oe, ce] = W.useState(() => m6(e, U));
	W.useEffect(() => {
		function t() {
			ce(m6(e, U));
		}
		return t(), globalThis.addEventListener("resize", t), () => globalThis.removeEventListener("resize", t);
	}, [U]);
	let { cvsScale: le } = p6(oe, U), { stageW: de, stageH: me } = i, he = W.useRef(null), ge = H((e) => e.fullScr), _e = H((e) => e.setFullScr), et = H((e) => e.toggleFullScr);
	ue(W.useRef(e), ge, { onClose: () => _e(!1) }), W.useEffect(() => {
		n.setFullScr(V);
	}, [V]), W.useLayoutEffect(() => {
		V ? (e.style.width = "", e.style.height = "", e.style.display = "flex", e.style.alignItems = "center", e.style.justifyContent = "center", e.style.backgroundColor = "black") : (e.style.width = `${String(de * le)}px`, e.style.height = `${String(me * le)}px`, e.style.display = "", e.style.alignItems = "", e.style.justifyContent = "", e.style.backgroundColor = ""), e.style.overflow = "hidden";
	}, [
		le,
		de,
		me,
		V
	]);
	let tt = m3`
		position: relative;
		width: ${de}px;
		height: ${me}px;
		overflow: hidden;
		background-color: ${i.bgColor};
		/* 指定が無いと、タッチのスワイプはブラウザがパン操作として横取りする（pointerupが来ない）。
			本家もpixiがcanvasへ指定する。フレーム内のスクロールには効かない */
		touch-action: none;

		/* ステージ既定フォント。本家 TxtLayer.ts:272 のメッセージ層デフォルトと同じ Hiragino 系スタック。
			ここへ置けば各レイヤ（文字メッセージ等）が継承する。ボタンは本家 sn.button.fontFamily 相当を
			BtnLayer側で明示指定しているのでそちらが優先される（＝別途フォントを差し替え可能） */
		font-family: 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', '游ゴシック Medium', meiryo, sans-serif;

		/* 通常時は左上固定（親箱＝スケール後の実寸なので原点も左上で合う）。
			全画面時だけ中央寄せ：親 heStage を flex center にし、原点も center へ移す
			（上の useLayoutEffect のコメント参照） */
		transform-origin: ${V ? "center" : "left top"};
		transform: scale(${String(le)});
		/* 全画面時、親 heStage が flex center（上のuseLayoutEffect）になる副作用で、
			flexアイテムの既定 flex-shrink:1 がこの箱（stageW×stageH、scale適用前の等倍サイズ）を
			ウインドウ幅に収まるよう縮めてしまい、transform:scaleと二重に縮小されて画面より
			小さく表示される不具合になっていた（実機解像度がstageW×stageHよりウインドウが
			狭い時に発生。sn_kowloon実機で発覚、2026-09-15）。scaleだけで見た目を決めたいので
			flexのshrinkは止める */
		flex-shrink: 0;
	`, nt = m3`
		position: absolute; top: 0; left: 0;
		width: 100%; height: 100%;
		z-index: 2;
		pointer-events: none;
	`, rt = m3`
		position: absolute; top: 0; left: 0;
		width: 100%; height: 100%;
		z-index: 1;
		pointer-events: none;
	`, it = m3`
		position: relative; z-index: 1;

		display: inline-block;
		text-align: center;
		vertical-align: middle;
		text-decoration: none;
		width: 120px;
		margin: auto;
		padding: 1rem 4rem;
		font-weight: bold;
		border: 2px solid #27acd9;
		color: #27acd9;
		border-radius: 100vh;
		transition: 0.5s;
		top: 48%;
		&:hover {
			color: #fff;
			background: #27acd9;
		}
	`, at = W.useRef(null);
	pe(() => {
		n.attachFrameBox(at.current), n.attachStageBox(he.current);
	});
	let ot = W.useRef(f);
	ot.current = f;
	let st = W.useRef(u);
	st.current = u, te(() => {
		let e = he.current;
		e.addEventListener("mousedown", () => m());
		let t, r = !1, i = 0, a = (e, a = !1) => {
			let o = e.shiftKey && e.deltaY === 0 ? e.deltaX : Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0, s = t === void 0;
			if (s && o === 0 || (clearTimeout(t), t = setTimeout(() => {
				t = void 0, r = !1;
			}, 250), r || o === 0)) return;
			n.cancelAuto();
			let c = N(e) + (o > 0 ? "downwheel" : "upwheel");
			if (n.hasEvent(c)) {
				if (!s) return;
				if (n.fireEvent(c)) {
					r = !0;
					return;
				}
			}
			if (a || N(e) || n.isBusy) return;
			let l = performance.now();
			!s && l - i < 250 || (i = l, e.deltaY > 0 ? ot.current() : st.current());
		}, o = (e) => {
			e.preventDefault(), a(e);
		}, s = (e) => {
			a(e.detail, !0);
		};
		return e.addEventListener("wheel", o, { passive: !1 }), document.addEventListener("sn_frame_wheel", s), () => {
			e.removeEventListener("wheel", o), document.removeEventListener("sn_frame_wheel", s);
		};
	});
	let [ct, lt] = se(!1);
	fe((e) => {
		e.stopPropagation(), ee(), y() || (lt(), z(!ct));
	}, {
		isPreventDefault: !0,
		delay: 300
	});
	let ut = W.useRef(null);
	te(() => {
		let e = (e) => {
			e.isPrimary && (ut.current = null);
		}, t = ["pointerup", "pointercancel"];
		for (let n of t) document.addEventListener(n, e);
		return () => {
			for (let n of t) document.removeEventListener(n, e);
		};
	});
	let dt = W.useRef(!1);
	function ft(e) {
		dt.current && (dt.current = !1, E(), e.stopPropagation());
	}
	let { aMat: pt, aBlur: mt, aNoise: ht } = W.useMemo(() => {
		let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of p) for (let i of r) if (i.aFlt) {
			for (let t of x(i.aFlt)) e.set(s(t), t);
			for (let e of S(i.aFlt)) t.set(C(e), e);
			for (let e of o(i.aFlt)) n.set(c(e), e);
		}
		return {
			aMat: [...e.values()],
			aBlur: [...t.values()],
			aNoise: [...n.values()]
		};
	}, [p]), gt = W.useMemo(() => ({
		sys: t,
		styChild: l6,
		isDesignMode: ct,
		sty4Moveable: ct ? {
			maxWidth: "auto",
			maxHeight: "auto",
			minWidth: "auto",
			minHeight: "auto",
			transform: "translate(0px, 0px) rotate(0deg)"
		} : {}
	}), [t, ct]);
	return /* @__PURE__ */ A("div", {
		css: tt,
		onClick: r,
		onAuxClick: l,
		onPointerDown: function(e) {
			dt.current = !1, E(), !e.isPrimary || e.button === 2 ? ut.current = null : ut.current = {
				x: e.clientX,
				y: e.clientY
			};
		},
		onPointerUp: function(e) {
			if (!e.isPrimary) return;
			let t = ut.current;
			if (ut.current = null, !t || ct) return;
			let r = he.current.getBoundingClientRect(), i = (
			// src/ts/Swipe.ts
			function(e, t, n, r) {
				let i = Math.abs(e), a = Math.abs(t), o = Math.max(25, Math.floor(.15 * n)), s = Math.max(25, Math.floor(.15 * r));
				if (i > o && i >= a) return e < 0 ? "swipeleft" : "swiperight";
				if (a > s && a > i) return t < 0 ? "swipeup" : "swipedown";
			})(e.clientX - t.x, e.clientY - t.y, r.width, r.height);
			i && (ee(), n.cancelAuto(), dt.current = n.fireEvent((e.pointerType === "mouse" ? N(e.nativeEvent) : "") + i));
		},
		onMouseDown: (e) => {
			e.button === 1 && e.preventDefault();
		},
		onKeyDownCapture: function(e) {
			dt.current = !1, E(), e.repeat && (e.key === "Enter" || e.key === " ") && n.isUrlEvent("click") && ee();
		},
		onClickCapture: ft,
		onAuxClickCapture: ft,
		onContextMenu: () => {
			ut.current = null;
		},
		ref: he,
		children: [
			g?.ruleSrc && !g.glslSrc && /* @__PURE__ */ L("svg", {
				width: "0",
				height: "0",
				style: { position: "absolute" },
				"aria-hidden": !0,
				children: /* @__PURE__ */ A("defs", { children: [/* @__PURE__ */ A("filter", {
					id: "sn_rule_flt",
					colorInterpolationFilters: "sRGB",
					children: [/* @__PURE__ */ L("feColorMatrix", {
						type: "matrix",
						values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 0"
					}), /* @__PURE__ */ L("feComponentTransfer", { children: /* @__PURE__ */ L("feFuncA", {
						ref: O,
						type: "linear",
						slope: "1",
						intercept: "0"
					}) })]
				}), /* @__PURE__ */ L("mask", {
					id: "sn_rule_msk",
					maskUnits: "userSpaceOnUse",
					x: "0",
					y: "0",
					width: de,
					height: me,
					children: k?.trans === g && /* @__PURE__ */ L("image", {
						onLoad: () => B(g),
						onError: () => {
							F(g), n.myTrace(`[trans rule=] ルール画像が読めません ${g.ruleSrc ?? ""}`, "E");
						},
						href: k.url,
						x: "0",
						y: "0",
						width: de,
						height: me,
						preserveAspectRatio: "none",
						filter: "url(#sn_rule_flt)"
					})
				})] })
			}),
			pt.length > 0 && /* @__PURE__ */ L("svg", {
				width: "0",
				height: "0",
				style: { position: "absolute" },
				"aria-hidden": !0,
				children: /* @__PURE__ */ L("defs", { children: pt.map((e) => /* @__PURE__ */ L("filter", {
					id: s(e),
					colorInterpolationFilters: "sRGB",
					x: "0",
					y: "0",
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ L("feColorMatrix", {
						type: "matrix",
						values: a(e)
					})
				}, s(e))) })
			}),
			mt.length > 0 && /* @__PURE__ */ L("svg", {
				width: "0",
				height: "0",
				style: { position: "absolute" },
				"aria-hidden": !0,
				children: /* @__PURE__ */ L("defs", { children: mt.map((e) => /* @__PURE__ */ L("filter", {
					id: C(e),
					children: /* @__PURE__ */ L("feGaussianBlur", { stdDeviation: d(e) })
				}, C(e))) })
			}),
			ht.length > 0 && /* @__PURE__ */ L("svg", {
				width: "0",
				height: "0",
				style: { position: "absolute" },
				"aria-hidden": !0,
				children: /* @__PURE__ */ L("defs", { children: ht.map((e) => {
					let [t] = e, n = .5 - t / 2, r = `${String(t)} 0 0 0 ${String(n)}`;
					return /* @__PURE__ */ A("filter", {
						id: c(e),
						colorInterpolationFilters: "sRGB",
						x: "0",
						y: "0",
						width: "100%",
						height: "100%",
						children: [
							/* @__PURE__ */ L("feTurbulence", {
								type: "fractalNoise",
								baseFrequency: "0.9",
								numOctaves: "1",
								seed: e[1],
								stitchTiles: "noStitch",
								result: "sn_nz_t"
							}),
							/* @__PURE__ */ L("feColorMatrix", {
								in: "sn_nz_t",
								type: "matrix",
								result: "sn_nz_g",
								values: `${r}  ${r}  ${r}  0 0 0 0 1`
							}),
							/* @__PURE__ */ L("feComposite", {
								in: "SourceGraphic",
								in2: "sn_nz_g",
								operator: "arithmetic",
								k1: "0",
								k2: "1",
								k3: "1",
								k4: "-0.5",
								result: "sn_nz_n"
							}),
							/* @__PURE__ */ L("feComposite", {
								in: "sn_nz_n",
								in2: "SourceAlpha",
								operator: "in"
							})
						]
					}, c(e));
				}) })
			}),
			ct && /* @__PURE__ */ A(P, { children: [
				/* @__PURE__ */ L("button", {
					onClick: () => et(),
					css: it,
					children: "FullScr"
				}),
				/* @__PURE__ */ L("button", {
					onClick: () => {},
					css: it,
					children: "Back"
				}),
				/* @__PURE__ */ L("button", {
					onClick: () => {},
					css: it,
					children: "Prev"
				})
			] }),
			p.map((e, t) => {
				let r = g?.aLayNm && t !== h ? e.map((e) => g.aLayNm.includes(e.nm) ? e : p[h].find((t) => t.nm === e.nm) ?? e) : e;
				return /* @__PURE__ */ L(d6, {
					idx: t,
					isFore: t === h,
					trans: g,
					masked: t === h && !!g?.ruleSrc && !g.glslSrc && R === g,
					aLay: r,
					cmn: gt,
					scrMng: n,
					pgRef: w[t]
				}, t);
			}),
			/* @__PURE__ */ L("div", {
				ref: T,
				css: rt
			}),
			/* @__PURE__ */ L("div", {
				ref: at,
				css: nt
			})
		]
	});
}
function p6({ width: e, height: t }, n) {
	let r, a, o;
	return n ? (r = Math.min(e, i.stageW), a = w(i.stageH / i.stageW * r), o = r / i.stageW) : O(i.hDip, "expanding", !0) || i.stageW > e || i.stageH > t ? (i.stageW / i.stageH <= e / t ? (a = t, r = w(i.stageW / i.stageH * t)) : (r = e, a = w(i.stageH / i.stageW * e)), o = r / i.stageW) : (r = i.stageW, a = i.stageH, o = 1), {
		cvsScale: o,
		cvsWidth: r,
		cvsHeight: a
	};
}
function m6(e, t) {
	if (t && e.parentElement) return {
		width: e.parentElement.clientWidth,
		height: 0
	};
	let { innerWidth: n, innerHeight: r } = globalThis;
	return {
		width: n,
		height: r
	};
}
export { f6 as default };

//# sourceMappingURL=Stage.js.map