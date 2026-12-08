import { n as e, r as t, t as n } from "./rolldown-runtime.js";
import { n as r, t as i } from "./keyName.js";
import { useStore as a } from "./store.js";
import { t as o } from "./react.js";
// src/ts/GamepadMng.ts
var s = [
	"",
	"ArrowUp",
	"",
	"ArrowLeft",
	"",
	"ArrowRight",
	"",
	"ArrowDown",
	""
], c = .3, l = .2, u = {
	12: "ArrowUp",
	13: "ArrowDown",
	14: "ArrowLeft",
	15: "ArrowRight"
};
function d(e, t, n = c) {
	let r = Math.abs(e) < n ? 0 : Math.sign(e);
	return s[((Math.abs(t) < n ? 0 : Math.sign(t)) + 1) * 3 + (r + 1)] ?? "";
}
function f(e) {
	return {
		key: e,
		code: e,
		bubbles: !0,
		cancelable: !0
	};
}
var p = class {
	#e;
	#t = -1;
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	constructor(e) {
		this.#e = e;
	}
	start() {
		this.#t >= 0 || (this.#t = requestAnimationFrame(this.#i));
	}
	stop() {
		this.#t < 0 || (cancelAnimationFrame(this.#t), this.#t = -1, this.#n.clear(), this.#r.clear(), this.#a.clear());
	}
	#i = () => {
		if (this.#t = requestAnimationFrame(this.#i), document.hasFocus()) for (let e of navigator.getGamepads()) e && (this.#l(e), this.#u(e));
	};
	#a = /* @__PURE__ */ new Map();
	#o(e, t) {
		let n = r.getFocus();
		this.#a.set(e, n), this.#c(n, "keydown", t);
	}
	#s(e, t) {
		this.#c(this.#a.get(e) ?? null, "keyup", t), this.#a.delete(e);
	}
	#c(e, t, n) {
		(e?.isConnected ? e : document.body).dispatchEvent(new KeyboardEvent(t, f(n)));
	}
	#l(e) {
		let t = this.#n.get(e.index) ?? "", n = d(e.axes[0] ?? 0, e.axes[1] ?? 0, t ? l : c);
		if (n === t) return;
		this.#n.set(e.index, n);
		let r = `${String(e.index)}:axis`;
		t && this.#s(r, t), n && (this.#e.cancelAuto(), this.#o(r, n));
	}
	#u(e) {
		let t = this.#r.get(e.index) ?? [], n = e.buttons.map((e) => e.pressed);
		this.#r.set(e.index, n);
		for (let r = 0; r < n.length; ++r) {
			if (n[r] === (t[r] ?? !1)) continue;
			let i = `${String(e.index)}:${String(r)}`, a = (e.mapping === "standard" ? u[r] : void 0) ?? (r % 2 == 0 ? "Enter" : "");
			n[r] ? (this.#e.cancelAuto(), a ? this.#o(i, a) : this.#e.fireEvent("rightclick")) : a && this.#s(i, a);
		}
	}
}, m = function() {};
function h(e) {
	var t = [...arguments].slice(1);
	e && e.addEventListener && e.addEventListener.apply(e, t);
}
function g(e) {
	var t = [...arguments].slice(1);
	e && e.removeEventListener && e.removeEventListener.apply(e, t);
}
var _ = typeof window < "u", v = /* @__PURE__ */ t(o()), y = function(e) {
	(0, v.useEffect)(e, []);
}, b = _ ? window : null, x = function(e) {
	return !!e.addEventListener;
}, S = function(e) {
	return !!e.on;
}, C = function(e, t, n, r) {
	n === void 0 && (n = b), (0, v.useEffect)(function() {
		if (t && n) return x(n) ? h(n, e, t, r) : S(n) && n.on(e, t, r), function() {
			x(n) ? g(n, e, t, r) : S(n) && n.off(e, t, r);
		};
	}, [
		e,
		t,
		n,
		JSON.stringify(r)
	]);
}, ee = function(e) {
	return typeof e == "function" ? e : typeof e == "string" ? function(t) {
		return t.key === e;
	} : e ? function() {
		return !0;
	} : function() {
		return !1;
	};
}, te = function(e, t, n, r) {
	t === void 0 && (t = m), n === void 0 && (n = {}), r === void 0 && (r = [e]);
	var i = n.event, a = i === void 0 ? "keydown" : i, o = n.target, s = n.options;
	C(a, (0, v.useMemo)(function() {
		var n = ee(e);
		return function(e) {
			if (n(e)) return t(e);
		};
	}, r), o, s);
}, ne = { restoreOnUnmount: !1 };
function w(e, t) {
	t === void 0 && (t = ne);
	var n = (0, v.useRef)(document.title);
	document.title !== e && (document.title = e), (0, v.useEffect)(function() {
		if (t && t.restoreOnUnmount) return function() {
			document.title = n.current;
		};
	}, []);
}
var re = typeof document < "u" ? w : function(e) {}, ie = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), ae = /* @__PURE__ */ n(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === ae ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case ee: return "Suspense";
				case te: return "SuspenseList";
				case re: return "Activity";
				case ie: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case S: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case C:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case ne: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case w:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === w) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = T.A;
			return e === null ? null : e.getOwner();
		}
		function s() {
			return Error("react-stack-top-frame");
		}
		function c(e) {
			if (oe.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function l(e, t) {
			function n() {
				D || (D = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function u() {
			var e = t(this.type);
			return O[e] || (O[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function d(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: u
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, s, u) {
			var f = n.children;
			if (f !== void 0) {
				if (o) {
					if (se(f)) {
						for (o = 0; o < f.length; o++) p(f[o]);
						Object.freeze && Object.freeze(f);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else p(f);
			}
			if (oe.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", A[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), A[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), c(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && l(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), d(e, f, i, a(), s, u);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === w && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = o(), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), re = Symbol.for("react.activity"), ie = Symbol.for("react.view_transition"), ae = Symbol.for("react.client.reference"), T = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = Object.prototype.hasOwnProperty, se = Array.isArray, E = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var D, O = {}, k = h.react_stack_bottom_frame.bind(h, s)(), ce = E(i(s)), A = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > T.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = k;
			return f(e, t, n, !1, o, r ? E(i(e)) : ce);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > T.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = k;
			return f(e, t, n, !0, o, r ? E(i(e)) : ce);
		};
	})();
})), T = /* @__PURE__ */ t((/* @__PURE__ */ n(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? ie() : ae();
})))());
function oe(e) {
	if (e.sheet) return e.sheet;
	/* istanbul ignore next */
	for (var t = 0; t < document.styleSheets.length; t++) if (document.styleSheets[t].ownerNode === e) return document.styleSheets[t];
}
function se(e) {
	var t = document.createElement("style");
	return t.setAttribute("data-emotion", e.key), e.nonce !== void 0 && t.setAttribute("nonce", e.nonce), t.appendChild(document.createTextNode("")), t.setAttribute("data-s", ""), t;
}
var E = /*#__PURE__*/ function() {
	function e(e) {
		var t = this;
		this._insertTag = function(e) {
			var n = t.tags.length === 0 ? t.insertionPoint ? t.insertionPoint.nextSibling : t.prepend ? t.container.firstChild : t.before : t.tags[t.tags.length - 1].nextSibling;
			t.container.insertBefore(e, n), t.tags.push(e);
		}, this.isSpeedy = e.speedy === void 0 || e.speedy, this.tags = [], this.ctr = 0, this.nonce = e.nonce, this.key = e.key, this.container = e.container, this.prepend = e.prepend, this.insertionPoint = e.insertionPoint, this.before = null;
	}
	var t = e.prototype;
	return t.hydrate = function(e) {
		e.forEach(this._insertTag);
	}, t.insert = function(e) {
		this.ctr % (this.isSpeedy ? 65e3 : 1) == 0 && this._insertTag(se(this));
		var t = this.tags[this.tags.length - 1];
		if (this.isSpeedy) {
			var n = oe(t);
			try {
				n.insertRule(e, n.cssRules.length);
			} catch {}
		} else t.appendChild(document.createTextNode(e));
		this.ctr++;
	}, t.flush = function() {
		this.tags.forEach(function(e) {
			return e.parentNode?.removeChild(e);
		}), this.tags = [], this.ctr = 0;
	}, e;
}(), D = "-ms-", O = "-moz-", k = "-webkit-", ce = "comm", A = "rule", le = "decl", ue = "@import", de = "@keyframes", fe = "@layer", pe = Math.abs, me = String.fromCharCode, he = Object.assign;
function ge(e, t) {
	return M(e, 0) ^ 45 ? (((t << 2 ^ M(e, 0)) << 2 ^ M(e, 1)) << 2 ^ M(e, 2)) << 2 ^ M(e, 3) : 0;
}
function _e(e) {
	return e.trim();
}
function ve(e, t) {
	return (e = t.exec(e)) ? e[0] : e;
}
function j(e, t, n) {
	return e.replace(t, n);
}
function ye(e, t) {
	return e.indexOf(t);
}
function M(e, t) {
	return e.charCodeAt(t) | 0;
}
function N(e, t, n) {
	return e.slice(t, n);
}
function P(e) {
	return e.length;
}
function be(e) {
	return e.length;
}
function F(e, t) {
	return t.push(e), e;
}
function xe(e, t) {
	return e.map(t).join("");
}
// node_modules/stylis/src/Tokenizer.js
var I = 1, L = 1, Se = 0, R = 0, z = 0, B = "";
function Ce(e, t, n, r, i, a, o) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: I,
		column: L,
		length: o,
		return: ""
	};
}
function V(e, t) {
	return he(Ce("", null, null, "", null, null, 0), e, { length: -e.length }, t);
}
function we() {
	return z;
}
function Te() {
	return z = R > 0 ? M(B, --R) : 0, L--, z === 10 && (L = 1, I--), z;
}
function H() {
	return z = R < Se ? M(B, R++) : 0, L++, z === 10 && (L = 1, I++), z;
}
function U() {
	return M(B, R);
}
function Ee() {
	return R;
}
function W(e, t) {
	return N(B, e, t);
}
function G(e) {
	switch (e) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32: return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125: return 4;
		case 58: return 3;
		case 34:
		case 39:
		case 40:
		case 91: return 2;
		case 41:
		case 93: return 1;
	}
	return 0;
}
function De(e) {
	return I = L = 1, Se = P(B = e), R = 0, [];
}
function Oe(e) {
	return B = "", e;
}
function ke(e) {
	return _e(W(R - 1, Me(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Ae(e) {
	for (; (z = U()) && z < 33;) H();
	return G(e) > 2 || G(z) > 3 ? "" : " ";
}
function je(e, t) {
	for (; --t && H() && !(z < 48 || z > 102 || z > 57 && z < 65 || z > 70 && z < 97););
	return W(e, Ee() + (t < 6 && U() == 32 && H() == 32));
}
function Me(e) {
	for (; H();) switch (z) {
		case e: return R;
		case 34:
		case 39:
			e !== 34 && e !== 39 && Me(z);
			break;
		case 40:
			e === 41 && Me(e);
			break;
		case 92: H();
	}
	return R;
}
function Ne(e, t) {
	for (; H() && e + z !== 57 && (e + z !== 84 || U() !== 47););
	return "/*" + W(t, R - 1) + "*" + me(e === 47 ? e : H());
}
function Pe(e) {
	for (; !G(U());) H();
	return W(e, R);
}
// node_modules/stylis/src/Parser.js
function Fe(e) {
	return Oe(Ie("", null, null, null, [""], e = De(e), 0, [0], e));
}
function Ie(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = "", b = i, x = a, S = r, C = y; g;) switch (m = v, v = H()) {
		case 40: if (m != 108 && M(C, d - 1) == 58) {
			ye(C += j(ke(v), "&", "&\f"), "&\f") != -1 && (_ = -1);
			break;
		}
		case 34:
		case 39:
		case 91:
			C += ke(v);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			C += Ae(m);
			break;
		case 92:
			C += je(Ee() - 1, 7);
			continue;
		case 47:
			switch (U()) {
				case 42:
				case 47:
					F(Re(Ne(H(), Ee()), t, n), c);
					break;
				default: C += "/";
			}
			break;
		case 123 * h: s[l++] = P(C) * _;
		case 125 * h:
		case 59:
		case 0:
			switch (v) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (C = j(C, /\f/g, "")), p > 0 && P(C) - d && F(p > 32 ? ze(C + ";", r, n, d - 1) : ze(j(C, " ", "") + ";", r, n, d - 2), c);
					break;
				case 59: C += ";";
				default: if (F(S = Le(C, t, n, l, u, i, s, y, b = [], x = [], d), a), v === 123) {
					if (u === 0) Ie(C, t, S, S, b, a, d, s, x);
					else switch (f === 99 && M(C, 3) === 110 ? 100 : f) {
						case 100:
						case 108:
						case 109:
						case 115:
							Ie(e, S, S, r && F(Le(e, S, S, 0, 0, i, s, y, i, b = [], d), x), i, x, d, s, r ? b : x);
							break;
						default: Ie(C, S, S, S, [""], x, 0, s, x);
					}
				}
			}
			l = u = p = 0, h = _ = 1, y = C = "", d = o;
			break;
		case 58: d = 1 + P(C), p = m;
		default:
			if (h < 1) {
				if (v == 123) --h;
				else if (v == 125 && h++ == 0 && Te() == 125) continue;
			}
			switch (C += me(v), v * h) {
				case 38:
					_ = u > 0 ? 1 : (C += "\f", -1);
					break;
				case 44:
					s[l++] = (P(C) - 1) * _, _ = 1;
					break;
				case 64:
					U() === 45 && (C += ke(H())), f = U(), u = d = P(y = C += Pe(Ee())), v++;
					break;
				case 45: m === 45 && P(C) == 2 && (h = 0);
			}
	}
	return a;
}
function Le(e, t, n, r, i, a, o, s, c, l, u) {
	for (var d = i - 1, f = i === 0 ? a : [""], p = be(f), m = 0, h = 0, g = 0; m < r; ++m) for (var _ = 0, v = N(e, d + 1, d = pe(h = o[m])), y = e; _ < p; ++_) (y = _e(h > 0 ? f[_] + " " + v : j(v, /&\f/g, f[_]))) && (c[g++] = y);
	return Ce(e, t, n, i === 0 ? A : s, c, l, u);
}
function Re(e, t, n) {
	return Ce(e, t, n, ce, me(we()), N(e, 2, -2), 0);
}
function ze(e, t, n, r) {
	return Ce(e, t, n, le, N(e, 0, r), N(e, r + 1, -1), r);
}
// node_modules/stylis/src/Serializer.js
function K(e, t) {
	for (var n = "", r = be(e), i = 0; i < r; i++) n += t(e[i], i, e, t) || "";
	return n;
}
function Be(e, t, n, r) {
	switch (e.type) {
		case fe: if (e.children.length) break;
		case ue:
		case le: return e.return = e.return || e.value;
		case ce: return "";
		case de: return e.return = e.value + "{" + K(e.children, r) + "}";
		case A: e.value = e.props.join(",");
	}
	return P(n = K(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// node_modules/stylis/src/Middleware.js
function Ve(e) {
	var t = be(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
}
function He(e) {
	return function(t) {
		t.root || (t = t.return) && e(t);
	};
}
// node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
function Ue(e) {
	var t = Object.create(null);
	return function(n) {
		return t[n] === void 0 && (t[n] = e(n)), t[n];
	};
}
// node_modules/@emotion/cache/dist/emotion-cache.browser.esm.js
var We = function(e, t, n) {
	for (var r = 0, i = 0; r = i, i = U(), r === 38 && i === 12 && (t[n] = 1), !G(i);) H();
	return W(e, R);
}, Ge = function(e, t) {
	var n = -1, r = 44;
	do
		switch (G(r)) {
			case 0:
				r === 38 && U() === 12 && (t[n] = 1), e[n] += We(R - 1, t, n);
				break;
			case 2:
				e[n] += ke(r);
				break;
			case 4: if (r === 44) {
				e[++n] = U() === 58 ? "&\f" : "", t[n] = e[n].length;
				break;
			}
			default: e[n] += me(r);
		}
	while (r = H());
	return e;
}, Ke = function(e, t) {
	return Oe(Ge(De(e), t));
}, qe = /* #__PURE__ */ new WeakMap(), Je = function(e) {
	if (!(e.type !== "rule" || !e.parent || e.length < 1)) {
		for (var t = e.value, n = e.parent, r = e.column === n.column && e.line === n.line; n.type !== "rule";) if (n = n.parent, !n) return;
		if ((e.props.length !== 1 || t.charCodeAt(0) === 58 || qe.get(n)) && !r) {
			qe.set(e, !0);
			for (var i = [], a = Ke(t, i), o = n.props, s = 0, c = 0; s < a.length; s++) for (var l = 0; l < o.length; l++, c++) e.props[c] = i[s] ? a[s].replace(/&\f/g, o[l]) : o[l] + " " + a[s];
		}
	}
}, Ye = function(e) {
	if (e.type === "decl") {
		var t = e.value;
		t.charCodeAt(0) === 108 && t.charCodeAt(2) === 98 && (e.return = "", e.value = "");
	}
};
function Xe(e, t) {
	switch (ge(e, t)) {
		case 5103: return k + "print-" + e + e;
		case 5737:
		case 4201:
		case 3177:
		case 3433:
		case 1641:
		case 4457:
		case 2921:
		case 5572:
		case 6356:
		case 5844:
		case 3191:
		case 6645:
		case 3005:
		case 6391:
		case 5879:
		case 5623:
		case 6135:
		case 4599:
		case 4855:
		case 4215:
		case 6389:
		case 5109:
		case 5365:
		case 5621:
		case 3829: return k + e + e;
		case 5349:
		case 4246:
		case 4810:
		case 6968:
		case 2756: return k + e + O + e + D + e + e;
		case 6828:
		case 4268: return k + e + D + e + e;
		case 6165: return k + e + D + "flex-" + e + e;
		case 5187: return k + e + j(e, /(\w+).+(:[^]+)/, k + "box-$1$2" + D + "flex-$1$2") + e;
		case 5443: return k + e + D + "flex-item-" + j(e, /flex-|-self/, "") + e;
		case 4675: return k + e + D + "flex-line-pack" + j(e, /align-content|flex-|-self/, "") + e;
		case 5548: return k + e + D + j(e, "shrink", "negative") + e;
		case 5292: return k + e + D + j(e, "basis", "preferred-size") + e;
		case 6060: return k + "box-" + j(e, "-grow", "") + k + e + D + j(e, "grow", "positive") + e;
		case 4554: return k + j(e, /([^-])(transform)/g, "$1" + k + "$2") + e;
		case 6187: return j(j(j(e, /(zoom-|grab)/, k + "$1"), /(image-set)/, k + "$1"), e, "") + e;
		case 5495:
		case 3959: return j(e, /(image-set\([^]*)/, k + "$1$`$1");
		case 4968: return j(j(e, /(.+:)(flex-)?(.*)/, k + "box-pack:$3" + D + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + k + e + e;
		case 4095:
		case 3583:
		case 4068:
		case 2532: return j(e, /(.+)-inline(.+)/, k + "$1$2") + e;
		case 8116:
		case 7059:
		case 5753:
		case 5535:
		case 5445:
		case 5701:
		case 4933:
		case 4677:
		case 5533:
		case 5789:
		case 5021:
		case 4765:
			if (P(e) - 1 - t > 6) switch (M(e, t + 1)) {
				case 109: if (M(e, t + 4) !== 45) break;
				case 102: return j(e, /(.+:)(.+)-([^]+)/, "$1" + k + "$2-$3$1" + O + (M(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
				case 115: return ~ye(e, "stretch") ? Xe(j(e, "stretch", "fill-available"), t) + e : e;
			}
			break;
		case 4949: if (M(e, t + 1) !== 115) break;
		case 6444:
			switch (M(e, P(e) - 3 - (~ye(e, "!important") && 10))) {
				case 107: return j(e, ":", ":" + k) + e;
				case 101: return j(e, /(.+:)([^;!]+)(;|!.+)?/, "$1" + k + (M(e, 14) === 45 ? "inline-" : "") + "box$3$1" + k + "$2$3$1" + D + "$2box$3") + e;
			}
			break;
		case 5936:
			switch (M(e, t + 11)) {
				case 114: return k + e + D + j(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
				case 108: return k + e + D + j(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
				case 45: return k + e + D + j(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
			}
			return k + e + D + e + e;
	}
	return e;
}
var Ze = [function(e, t, n, r) {
	if (e.length > -1 && !e.return) switch (e.type) {
		case le:
			e.return = Xe(e.value, e.length);
			break;
		case de: return K([V(e, { value: j(e.value, "@", "@" + k) })], r);
		case A: if (e.length) return xe(e.props, function(t) {
			switch (ve(t, /(::plac\w+|:read-\w+)/)) {
				case ":read-only":
				case ":read-write": return K([V(e, { props: [j(t, /:(read-\w+)/, ":" + O + "$1")] })], r);
				case "::placeholder": return K([
					V(e, { props: [j(t, /:(plac\w+)/, ":" + k + "input-$1")] }),
					V(e, { props: [j(t, /:(plac\w+)/, ":" + O + "$1")] }),
					V(e, { props: [j(t, /:(plac\w+)/, D + "input-$1")] })
				], r);
			}
			return "";
		});
	}
}], Qe = function(e) {
	var t = e.key;
	if (t === "css") {
		var n = document.querySelectorAll("style[data-emotion]:not([data-s])");
		Array.prototype.forEach.call(n, function(e) {
			e.getAttribute("data-emotion").indexOf(" ") !== -1 && (document.head.appendChild(e), e.setAttribute("data-s", ""));
		});
	}
	var r = e.stylisPlugins || Ze, i = {}, a, o = [];
	a = e.container || document.head, Array.prototype.forEach.call(document.querySelectorAll("style[data-emotion^=\"" + t + " \"]"), function(e) {
		for (var t = e.getAttribute("data-emotion").split(" "), n = 1; n < t.length; n++) i[t[n]] = !0;
		o.push(e);
	});
	var s, c = [Je, Ye], l, u = [Be, He(function(e) {
		l.insert(e);
	})], d = Ve(c.concat(r, u)), f = function(e) {
		return K(Fe(e), d);
	};
	s = function(e, t, n, r) {
		l = n, f(e ? e + "{" + t.styles + "}" : t.styles), r && (p.inserted[t.name] = !0);
	};
	var p = {
		key: t,
		sheet: new E({
			key: t,
			container: a,
			nonce: e.nonce,
			speedy: e.speedy,
			prepend: e.prepend,
			insertionPoint: e.insertionPoint
		}),
		nonce: e.nonce,
		inserted: i,
		registered: {},
		insert: s
	};
	return p.sheet.hydrate(o), p;
}, $e = /* @__PURE__ */ n(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type, e) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof, e) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function x(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return x(e) || b(e) === l;
	}, e.isConcurrentMode = x, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), et = /* @__PURE__ */ n(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
		function b(e) {
			if (typeof e == "object" && e) {
				var t = e.$$typeof;
				switch (t) {
					case n:
						var p = e.type;
						switch (p) {
							case l:
							case u:
							case i:
							case o:
							case a:
							case f: return p;
							default:
								var g = p && p.$$typeof;
								switch (g) {
									case c:
									case d:
									case h:
									case m:
									case s: return g;
									default: return t;
								}
						}
					case r: return t;
				}
			}
		}
		var x = l, S = u, C = c, ee = s, te = n, ne = d, w = i, re = h, ie = m, ae = r, T = o, oe = a, se = f, E = !1;
		function D(e) {
			return b(e) === u;
		}
		e.AsyncMode = x, e.ConcurrentMode = S, e.ContextConsumer = C, e.ContextProvider = ee, e.Element = te, e.ForwardRef = ne, e.Fragment = w, e.Lazy = re, e.Memo = ie, e.Portal = ae, e.Profiler = T, e.StrictMode = oe, e.Suspense = se, e.isAsyncMode = function(e) {
			return E || (E = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), D(e) || b(e) === l;
		}, e.isConcurrentMode = D, e.isContextConsumer = function(e) {
			return b(e) === c;
		}, e.isContextProvider = function(e) {
			return b(e) === s;
		}, e.isElement = function(e) {
			return typeof e == "object" && !!e && e.$$typeof === n;
		}, e.isForwardRef = function(e) {
			return b(e) === d;
		}, e.isFragment = function(e) {
			return b(e) === i;
		}, e.isLazy = function(e) {
			return b(e) === h;
		}, e.isMemo = function(e) {
			return b(e) === m;
		}, e.isPortal = function(e) {
			return b(e) === r;
		}, e.isProfiler = function(e) {
			return b(e) === o;
		}, e.isStrictMode = function(e) {
			return b(e) === a;
		}, e.isSuspense = function(e) {
			return b(e) === f;
		}, e.isValidElementType = function(e) {
			return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
		}, e.typeOf = b;
	})();
})), tt = /* @__PURE__ */ n(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? $e() : et();
})), nt = /* @__PURE__ */ n(((e, t) => {
	var n = tt(), r = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0
	}, i = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0
	}, a = {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	}, o = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0
	}, s = {};
	s[n.ForwardRef] = a, s[n.Memo] = o;
	function c(e) {
		return n.isMemo(e) ? o : s[e.$$typeof] || r;
	}
	var l = Object.defineProperty, u = Object.getOwnPropertyNames, d = Object.getOwnPropertySymbols, f = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, m = Object.prototype;
	function h(e, t, n) {
		if (typeof t != "string") {
			if (m) {
				var r = p(t);
				r && r !== m && h(e, r, n);
			}
			var a = u(t);
			d && (a = a.concat(d(t)));
			for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
				var _ = a[g];
				if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
					var v = f(t, _);
					try {
						l(e, _, v);
					} catch {}
				}
			}
		}
		return e;
	}
	t.exports = h;
}));
// node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
function rt(e, t, n) {
	var r = "";
	return n.split(" ").forEach(function(n) {
		e[n] === void 0 ? n && (r += n + " ") : t.push(e[n] + ";");
	}), r;
}
var it = function(e, t, n) {
	var r = e.key + "-" + t.name;
	n === !1 && e.registered[r] === void 0 && (e.registered[r] = t.styles);
}, at = function(e, t, n) {
	it(e, t, n);
	var r = e.key + "-" + t.name;
	if (e.inserted[t.name] === void 0) {
		var i = t;
		do
			e.insert(t === i ? "." + r : "", i, e.sheet, !0), i = i.next;
		while (i !== void 0);
	}
};
// node_modules/@emotion/hash/dist/emotion-hash.esm.js
function ot(e) {
	for (var t = 0, n, r = 0, i = e.length; i >= 4; ++r, i -= 4) n = e.charCodeAt(r) & 255 | (e.charCodeAt(++r) & 255) << 8 | (e.charCodeAt(++r) & 255) << 16 | (e.charCodeAt(++r) & 255) << 24, n = (n & 65535) * 0x5bd1e995 + ((n >>> 16) * 59797 << 16), n ^= n >>> 24, t = (n & 65535) * 0x5bd1e995 + ((n >>> 16) * 59797 << 16) ^ (t & 65535) * 0x5bd1e995 + ((t >>> 16) * 59797 << 16);
	switch (i) {
		case 3: t ^= (e.charCodeAt(r + 2) & 255) << 16;
		case 2: t ^= (e.charCodeAt(r + 1) & 255) << 8;
		case 1: t ^= e.charCodeAt(r) & 255, t = (t & 65535) * 0x5bd1e995 + ((t >>> 16) * 59797 << 16);
	}
	return t ^= t >>> 13, t = (t & 65535) * 0x5bd1e995 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
// node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
var st = {
	animationIterationCount: 1,
	aspectRatio: 1,
	borderImageOutset: 1,
	borderImageSlice: 1,
	borderImageWidth: 1,
	boxFlex: 1,
	boxFlexGroup: 1,
	boxOrdinalGroup: 1,
	columnCount: 1,
	columns: 1,
	flex: 1,
	flexGrow: 1,
	flexPositive: 1,
	flexShrink: 1,
	flexNegative: 1,
	flexOrder: 1,
	gridRow: 1,
	gridRowEnd: 1,
	gridRowSpan: 1,
	gridRowStart: 1,
	gridColumn: 1,
	gridColumnEnd: 1,
	gridColumnSpan: 1,
	gridColumnStart: 1,
	msGridRow: 1,
	msGridRowSpan: 1,
	msGridColumn: 1,
	msGridColumnSpan: 1,
	fontWeight: 1,
	lineHeight: 1,
	opacity: 1,
	order: 1,
	orphans: 1,
	scale: 1,
	tabSize: 1,
	widows: 1,
	zIndex: 1,
	zoom: 1,
	WebkitLineClamp: 1,
	fillOpacity: 1,
	floodOpacity: 1,
	stopOpacity: 1,
	strokeDasharray: 1,
	strokeDashoffset: 1,
	strokeMiterlimit: 1,
	strokeOpacity: 1,
	strokeWidth: 1
}, ct = /[A-Z]|^ms/g, lt = /_EMO_([^_]+?)_([^]*?)_EMO_/g, ut = function(e) {
	return e.charCodeAt(1) === 45;
}, dt = function(e) {
	return e != null && typeof e != "boolean";
}, ft = /* #__PURE__ */ Ue(function(e) {
	return ut(e) ? e : e.replace(ct, "-$&").toLowerCase();
}), pt = function(e, t) {
	switch (e) {
		case "animation":
		case "animationName": if (typeof t == "string") return t.replace(lt, function(e, t, n) {
			return J = {
				name: t,
				styles: n,
				next: J
			}, t;
		});
	}
	return st[e] !== 1 && !ut(e) && typeof t == "number" && t !== 0 ? t + "px" : t;
};
function q(e, t, n) {
	if (n == null) return "";
	var r = n;
	if (r.__emotion_styles !== void 0) return r;
	switch (typeof n) {
		case "boolean": return "";
		case "object":
			var i = n;
			if (i.anim === 1) return J = {
				name: i.name,
				styles: i.styles,
				next: J
			}, i.name;
			var a = n;
			if (a.styles !== void 0) {
				var o = a.next;
				if (o !== void 0) for (; o !== void 0;) J = {
					name: o.name,
					styles: o.styles,
					next: J
				}, o = o.next;
				return a.styles + ";";
			}
			return mt(e, t, n);
		case "function": if (e !== void 0) {
			var s = J, c = n(e);
			return J = s, q(e, t, c);
		}
	}
	var l = n;
	if (t == null) return l;
	var u = t[l];
	return u === void 0 ? l : u;
}
function mt(e, t, n) {
	var r = "";
	if (Array.isArray(n)) for (var i = 0; i < n.length; i++) r += q(e, t, n[i]) + ";";
	else for (var a in n) {
		var o = n[a];
		if (typeof o != "object") {
			var s = o;
			t != null && t[s] !== void 0 ? r += a + "{" + t[s] + "}" : dt(s) && (r += ft(a) + ":" + pt(a, s) + ";");
		} else if (Array.isArray(o) && typeof o[0] == "string" && (t == null || t[o[0]] === void 0)) for (var c = 0; c < o.length; c++) dt(o[c]) && (r += ft(a) + ":" + pt(a, o[c]) + ";");
		else {
			var l = q(e, t, o);
			switch (a) {
				case "animation":
				case "animationName":
					r += ft(a) + ":" + l + ";";
					break;
				default: r += a + "{" + l + "}";
			}
		}
	}
	return r;
}
var ht = /label:\s*([^\s;{]+)\s*(;|$)/g, J;
function gt(e, t, n) {
	if (e.length === 1 && typeof e[0] == "object" && e[0] !== null && e[0].styles !== void 0) return e[0];
	var r = !0, i = "";
	J = void 0;
	var a = e[0];
	a == null || a.raw === void 0 ? (r = !1, i += q(n, t, a)) : i += a[0];
	for (var o = 1; o < e.length; o++) i += q(n, t, e[o]), r && (i += a[o]);
	ht.lastIndex = 0;
	for (var s = "", c; (c = ht.exec(i)) !== null;) s += "-" + c[1];
	return {
		name: ot(i) + s,
		styles: i,
		next: J
	};
}
// node_modules/@emotion/use-insertion-effect-with-fallbacks/dist/emotion-use-insertion-effect-with-fallbacks.browser.esm.js
var _t = function(e) {
	return e();
}, vt = v.useInsertionEffect ? v.useInsertionEffect : !1, yt = vt || _t;
vt || v.useLayoutEffect;
var bt = /* #__PURE__ */ v.createContext(typeof HTMLElement < "u" ? /* #__PURE__ */ Qe({ key: "css" }) : null);
bt.Provider;
var xt = function(e) {
	return /*#__PURE__*/ (0, v.forwardRef)(function(t, n) {
		return e(t, (0, v.useContext)(bt), n);
	});
}, St = /* #__PURE__ */ v.createContext({}), Y = {}.hasOwnProperty, Ct = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", wt = function(e, t) {
	var n = {};
	for (var r in t) Y.call(t, r) && (n[r] = t[r]);
	return n[Ct] = e, n;
}, Tt = function(e) {
	var t = e.cache, n = e.serialized, r = e.isStringTag;
	return it(t, n, r), yt(function() {
		return at(t, n, r);
	}), null;
}, Et = /* @__PURE__ */ xt(function(e, t, n) {
	var r = e.css;
	typeof r == "string" && t.registered[r] !== void 0 && (r = t.registered[r]);
	var i = e[Ct], a = [r], o = "";
	typeof e.className == "string" ? o = rt(t.registered, a, e.className) : e.className != null && (o = e.className + " ");
	var s = gt(a, void 0, v.useContext(St));
	o += t.key + "-" + s.name;
	var c = {};
	for (var l in e) Y.call(e, l) && l !== "css" && l !== Ct && (c[l] = e[l]);
	return c.className = o, n && (c.ref = n), /*#__PURE__*/ v.createElement(v.Fragment, null, /*#__PURE__*/ v.createElement(Tt, {
		cache: t,
		serialized: s,
		isStringTag: typeof i == "string"
	}), /*#__PURE__*/ v.createElement(i, c));
});
nt();
var Dt = T.Fragment, X = function(e, t, n) {
	return Y.call(t, "css") ? T.jsx(Et, wt(e, t), n) : T.jsx(e, t, n);
}, Ot = function(e, t, n) {
	return Y.call(t, "css") ? T.jsxs(Et, wt(e, t), n) : T.jsxs(e, t, n);
}, kt = /* @__PURE__ */ e({
	Main: () => Mt,
	allowClick: () => Ft,
	initMain: () => jt,
	modKeyName: () => Z,
	setDesignMode: () => Nt,
	suppressClick: () => Pt
}), At = (0, v.lazy)(() => import("./Stage.js"));
function jt(e, t, n) {
	e.render(/* @__PURE__ */ X(Mt, {
		arg: t,
		inited: n
	}));
}
function Mt({ arg: e, inited: t }) {
	let { heStage: n, sys: r, scrMng: o } = e, s = a((e) => e.title), c = a((e) => e.addTitle);
	re(s), (0, v.useEffect)(() => {
		document.querySelectorAll("[data-title]").forEach((e) => {
			e.textContent = s;
		});
	}, [s]);
	let l = a((e) => e.isReadBack), u = a((e) => e.isTyping), d = (0, v.useRef)(u);
	d.current = u;
	function f() {
		o.go();
	}
	y(() => {
		c(r.cfg.oCfg.book.title);
		let e = Object.create(null);
		return o.attachTsx(() => n.dispatchEvent(new CustomEvent("ev_next", {})), {
			...a.getState(),
			isTyping: () => d.current
		}, e), t(), n.addEventListener("ev_next", f), () => n.removeEventListener("ev_next", f);
	}), (0, v.useEffect)(() => {
		u || o.onTypingDone();
	}, [u, o]), y(() => {
		let e = (e) => o.setKeyDown(e.key, !0), t = (e) => o.setKeyDown(e.key, !1), n = () => o.clearKeyDown();
		return document.addEventListener("keydown", e), document.addEventListener("keyup", t), globalThis.addEventListener("blur", n), () => {
			document.removeEventListener("keydown", e), document.removeEventListener("keyup", t), globalThis.removeEventListener("blur", n);
		};
	}), y(() => {
		let e = new p(o);
		return e.start(), () => {
			e.stop();
		};
	}), y(() => {
		let e = (e) => {
			let { x: t, y: n, w: r, h: i } = e.detail;
			o.setWinInf(t, n, r, i);
		};
		return document.addEventListener("sn_win_inf", e), () => {
			document.removeEventListener("sn_win_inf", e);
		};
	}), y(() => {
		let e = (e) => {
			e.preventDefault(), Q || (o.cancelAuto(), o.fireEvent(Z(e) + "rightclick"));
		};
		return document.addEventListener("contextmenu", e), () => {
			document.removeEventListener("contextmenu", e);
		};
	}), y(() => {
		let e = (e) => {
			Q || (o.cancelAuto(), o.unlockAudio(), o.fireEvent(Z(e.detail) + "middleclick"));
		};
		return document.addEventListener("sn_frame_middleclick", e), () => {
			document.removeEventListener("sn_frame_middleclick", e);
		};
	}), y(() => {
		let e = (e) => {
			if (Q) return;
			o.cancelAuto(), o.unlockAudio();
			let t = Z(e.detail);
			t && o.fireEvent(t + "click") || o.fireEvent("click");
		};
		return document.addEventListener("sn_frame_click", e), () => {
			document.removeEventListener("sn_frame_click", e);
		};
	});
	function m() {
		u ? a.getState().requestSkip() : l ? o.page("next") : f();
	}
	function h() {
		o.page("prev");
	}
	y(() => {
		let e = () => {
			o.isKeyRepeat = !1;
		};
		return document.addEventListener("keyup", e), globalThis.addEventListener("blur", e), () => {
			document.removeEventListener("keyup", e), globalThis.removeEventListener("blur", e);
		};
	}), te(() => !0, (e) => {
		o.isKeyRepeat = e.repeat, o.cancelAuto(), o.unlockAudio();
		let t = i(e);
		if (e.repeat && o.isUrlEvent(t)) e.stopPropagation(), e.preventDefault();
		else if (o.fireFullScrKey(t)) e.stopPropagation(), e.preventDefault();
		else if (o.fireEvent(t)) e.stopPropagation(), e.preventDefault();
		else switch (e.code) {
			case "Enter":
			case "Space":
			case "ArrowDown":
			case "PageDown":
				e.stopPropagation(), e.preventDefault(), e.repeat && o.isBusy || m();
				break;
			case "PageUp": e.stopPropagation(), e.preventDefault(), h();
		}
	});
	function g(e) {
		if ($) {
			$ = !1;
			return;
		}
		if (Q) return;
		o.cancelAuto(), o.unlockAudio();
		let t = Z(e.nativeEvent);
		t && o.fireEvent(t + "click") || o.fireEvent("click") || m();
	}
	function _(e) {
		e.button === 1 && ($ ? $ = !1 : Q || (o.cancelAuto(), o.unlockAudio(), o.fireEvent(Z(e.nativeEvent) + "middleclick")));
	}
	return /* @__PURE__ */ X(v.Suspense, {
		fallback: /* @__PURE__ */ X(Dt, { children: "Loading" }),
		children: /* @__PURE__ */ X(At, {
			arg: e,
			next: m,
			prev: h,
			onClick: g,
			onAuxClick: _
		})
	});
}
function Z(e) {
	return (e.altKey ? "alt+" : "") + (e.ctrlKey ? "ctrl+" : "") + (e.metaKey ? "meta+" : "") + (e.shiftKey ? "shift+" : "");
}
var Q = !1, Nt = (e) => {
	Q = e;
}, $ = !1;
function Pt() {
	$ = !0;
}
function Ft() {
	$ = !1;
}
export { Mt as Main, Et as a, Ft as allowClick, gt as c, _ as d, m as f, Ot as i, jt as initMain, nt as l, h as m, Z as modKeyName, Dt as n, wt as o, g as p, X as r, Y as s, Nt as setDesignMode, Pt as suppressClick, kt as t, y as u };

//# sourceMappingURL=Main.js.map