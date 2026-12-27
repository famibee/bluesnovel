import { n as e, r as t, t as n } from "./rolldown-runtime.js";
import { n as g, t as i } from "./keyName.js";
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
var f = class {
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
		let n = g.getFocus();
		this.#a.set(e, n), this.#c(n, "keydown", t);
	}
	#s(e, t) {
		this.#c(this.#a.get(e) ?? null, "keyup", t), this.#a.delete(e);
	}
	#c(e, t, n) {
		(e?.isConnected ? e : document.body).dispatchEvent(new KeyboardEvent(t, {
			key: n,
			code: n,
			bubbles: !0,
			cancelable: !0
		}));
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
}, 
// node_modules/react-use/esm/misc/util.js
p = function() {};
function m(e) {
	var t = [...arguments].slice(1);
	e && e.addEventListener && e.addEventListener.apply(e, t);
}
function h(e) {
	var t = [...arguments].slice(1);
	e && e.removeEventListener && e.removeEventListener.apply(e, t);
}
var r = typeof window < "u", 
// node_modules/react-use/esm/useEffectOnce.js
_ = /* @__PURE__ */ t(o()), v = /* @__PURE__ */ t(o(), 1), y = function(e) {
	_.useEffect(e, []);
}, 
// node_modules/react-use/esm/useEvent.js
b = r ? window : null, x = function(e) {
	return !!e.addEventListener;
}, S = function(e) {
	return !!e.on;
}, C = function(e, t, n, r) {
	n === void 0 && (n = b), _.useEffect(function() {
		if (t && n) return x(n) ? m(n, e, t, r) : S(n) && n.on(e, t, r), function() {
			x(n) ? h(n, e, t, r) : S(n) && n.off(e, t, r);
		};
	}, [
		e,
		t,
		n,
		JSON.stringify(r)
	]);
}, ee = function(e, t, n, r) {
	t === void 0 && (t = p), n === void 0 && (n = {}), r === void 0 && (r = [e]);
	var i = n.event, a = i === void 0 ? "keydown" : i, o = n.target, s = n.options;
	C(a, _.useMemo(function() {
		var n = function(e) {
			return typeof e == "function" ? e : typeof e == "string" ? function(t) {
				return t.key === e;
			} : e ? function() {
				return !0;
			} : function() {
				return !1;
			};
		}(e);
		return function(e) {
			if (n(e)) return t(e);
		};
	}, r), o, s);
}, 
// node_modules/react-use/esm/useTitle.js
te = { restoreOnUnmount: !1 }, ne = typeof document < "u" ? function(e, t) {
	t === void 0 && (t = te);
	var n = _.useRef(document.title);
	document.title !== e && (document.title = e), _.useEffect(function() {
		if (t && t.restoreOnUnmount) return function() {
			document.title = n.current;
		};
	}, []);
} : function(e) {}, 
// node_modules/react/cjs/react-jsx-runtime.production.js
w = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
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
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// node_modules/react/cjs/react-jsx-runtime.development.js
re = /* @__PURE__ */ n(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === ne ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case m: return "Fragment";
				case g: return "Profiler";
				case h: return "StrictMode";
				case b: return "Suspense";
				case x: return "SuspenseList";
				case ee: return "Activity";
				case te: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case p: return "Portal";
				case v: return e.displayName || "Context";
				case _: return (e._context.displayName || "Context") + ".Consumer";
				case y:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
				case S: return (n = e.displayName || null) === null ? t(e.type) || "Memo" : n;
				case C:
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
			if (e === m) return "<>";
			if (typeof e == "object" && e && e.$$typeof === C) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			return Error("react-stack-top-frame");
		}
		function s() {
			var e = t(this.type);
			return D[e] || (D[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), (e = this.props.ref) === void 0 ? null : e;
		}
		function c(e, n, i, a, o, c) {
			var u = n.children;
			if (u !== void 0) {
				if (a) {
					if (T(u)) {
						for (a = 0; a < u.length; a++) l(u[a]);
						Object.freeze && Object.freeze(u);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else l(u);
			}
			if (re.call(n, "key")) {
				u = t(e);
				var d = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				a = 0 < d.length ? "{key: someKey, " + d.join(": ..., ") + ": ...}" : "{key: someKey}", k[u + a] || (d = 0 < d.length ? "{" + d.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", a, u, d, u), k[u + a] = !0);
			}
			if (u = null, i !== void 0 && (r(i), u = "" + i), function(e) {
				if (re.call(e, "key")) {
					var t = Object.getOwnPropertyDescriptor(e, "key").get;
					if (t && t.isReactWarning) return !1;
				}
				return e.key !== void 0;
			}(n) && (r(n.key), u = "" + n.key), "key" in n) for (var p in i = {}, n) p !== "key" && (i[p] = n[p]);
			else i = n;
			return u && function(e, t) {
				function n() {
					E || (E = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
				}
				n.isReactWarning = !0, Object.defineProperty(e, "key", {
					get: n,
					configurable: !0
				});
			}(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), function(e, t, n, r, i, a) {
				var o = n.ref;
				return e = {
					$$typeof: f,
					type: e,
					key: t,
					props: n,
					_owner: r
				}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
					enumerable: !1,
					value: null
				}) : Object.defineProperty(e, "ref", {
					enumerable: !1,
					get: s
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
			}(e, u, i, function() {
				var e = w.A;
				return e === null ? null : e.getOwner();
			}(), o, c);
		}
		function l(e) {
			u(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === C && (e._payload.status === "fulfilled" ? u(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function u(e) {
			return typeof e == "object" && !!e && e.$$typeof === f;
		}
		var d = o(), f = Symbol.for("react.transitional.element"), p = Symbol.for("react.portal"), m = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), v = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), x = Symbol.for("react.suspense_list"), S = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.view_transition"), ne = Symbol.for("react.client.reference"), w = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = Object.prototype.hasOwnProperty, T = Array.isArray, ie = console.createTask ? console.createTask : function() {
			return null;
		};
		d = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var E, D = {}, O = d.react_stack_bottom_frame.bind(d, a)(), ae = ie(i(a)), k = {};
		e.Fragment = m, e.jsx = function(e, t, n) {
			var r = 1e4 > w.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = O;
			return c(e, t, n, !1, o, r ? ie(i(e)) : ae);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > w.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = O;
			return c(e, t, n, !0, o, r ? ie(i(e)) : ae);
		};
	})();
})), 
// node_modules/@emotion/sheet/dist/emotion-sheet.esm.js
T = /* @__PURE__ */ t((/* @__PURE__ */ n(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? w() : re();
})))()), ie = /*#__PURE__*/ function() {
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
		this.ctr % (this.isSpeedy ? 65e3 : 1) == 0 && this._insertTag(function(e) {
			var t = document.createElement("style");
			return t.setAttribute("data-emotion", e.key), e.nonce !== void 0 && t.setAttribute("nonce", e.nonce), t.appendChild(document.createTextNode("")), t.setAttribute("data-s", ""), t;
		}(this));
		var t = this.tags[this.tags.length - 1];
		if (this.isSpeedy) {
			var n = function(e) {
				if (e.sheet) return e.sheet;
				/* istanbul ignore next */
				for (var t = 0; t < document.styleSheets.length; t++) if (document.styleSheets[t].ownerNode === e) return document.styleSheets[t];
			}(t);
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
}(), 
// node_modules/stylis/src/Enum.js
E = "-ms-", D = "-moz-", O = "-webkit-", ae = "comm", k = "rule", oe = "decl", se = "@import", ce = "@keyframes", le = "@layer", 
// node_modules/stylis/src/Utility.js
ue = Math.abs, de = String.fromCharCode, et = Object.assign;
function tt(e) {
	return e.trim();
}
function nt(e, t) {
	return (e = t.exec(e)) ? e[0] : e;
}
function A(e, t, n) {
	return e.replace(t, n);
}
function rt(e, t) {
	return e.indexOf(t);
}
function j(e, t) {
	return e.charCodeAt(t) | 0;
}
function M(e, t, n) {
	return e.slice(t, n);
}
function N(e) {
	return e.length;
}
function it(e) {
	return e.length;
}
function P(e, t) {
	return t.push(e), e;
}
function at(e, t) {
	return e.map(t).join("");
}
// node_modules/stylis/src/Tokenizer.js
var F = 1, I = 1, ot = 0, L = 0, R = 0, z = "";
function B(e, t, n, r, i, a, o) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: F,
		column: I,
		length: o,
		return: ""
	};
}
function V(e, t) {
	return et(B("", null, null, "", null, null, 0), e, { length: -e.length }, t);
}
function st() {
	return R = L > 0 ? j(z, --L) : 0, I--, R === 10 && (I = 1, F--), R;
}
function H() {
	return R = L < ot ? j(z, L++) : 0, I++, R === 10 && (I = 1, F++), R;
}
function U() {
	return j(z, L);
}
function ct() {
	return L;
}
function W(e, t) {
	return M(z, e, t);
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
function lt(e) {
	return F = I = 1, ot = N(z = e), L = 0, [];
}
function ut(e) {
	return z = "", e;
}
function dt(e) {
	return tt(W(L - 1, nn(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function en(e) {
	for (; (R = U()) && R < 33;) H();
	return G(e) > 2 || G(R) > 3 ? "" : " ";
}
function tn(e, t) {
	for (; --t && H() && !(R < 48 || R > 102 || R > 57 && R < 65 || R > 70 && R < 97););
	return W(e, ct() + (t < 6 && U() == 32 && H() == 32));
}
function nn(e) {
	for (; H();) switch (R) {
		case e: return L;
		case 34:
		case 39:
			e !== 34 && e !== 39 && nn(R);
			break;
		case 40:
			e === 41 && nn(e);
			break;
		case 92: H();
	}
	return L;
}
function rn(e, t) {
	for (; H() && e + R !== 57 && (e + R !== 84 || U() !== 47););
	return "/*" + W(t, L - 1) + "*" + de(e === 47 ? e : H());
}
function an(e) {
	for (; !G(U());) H();
	return W(e, L);
}
function on(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = "", b = i, x = a, S = r, C = y; g;) switch (m = v, v = H()) {
		case 40: if (m != 108 && j(C, d - 1) == 58) {
			rt(C += A(dt(v), "&", "&\f"), "&\f") != -1 && (_ = -1);
			break;
		}
		case 34:
		case 39:
		case 91:
			C += dt(v);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			C += en(m);
			break;
		case 92:
			C += tn(ct() - 1, 7);
			continue;
		case 47:
			switch (U()) {
				case 42:
				case 47:
					P(cn(rn(H(), ct()), t, n), c);
					break;
				default: C += "/";
			}
			break;
		case 123 * h: s[l++] = N(C) * _;
		case 125 * h:
		case 59:
		case 0:
			switch (v) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (C = A(C, /\f/g, "")), p > 0 && N(C) - d && P(p > 32 ? ln(C + ";", r, n, d - 1) : ln(A(C, " ", "") + ";", r, n, d - 2), c);
					break;
				case 59: C += ";";
				default: if (P(S = sn(C, t, n, l, u, i, s, y, b = [], x = [], d), a), v === 123) {
					if (u === 0) on(C, t, S, S, b, a, d, s, x);
					else switch (f === 99 && j(C, 3) === 110 ? 100 : f) {
						case 100:
						case 108:
						case 109:
						case 115:
							on(e, S, S, r && P(sn(e, S, S, 0, 0, i, s, y, i, b = [], d), x), i, x, d, s, r ? b : x);
							break;
						default: on(C, S, S, S, [""], x, 0, s, x);
					}
				}
			}
			l = u = p = 0, h = _ = 1, y = C = "", d = o;
			break;
		case 58: d = 1 + N(C), p = m;
		default:
			if (h < 1) {
				if (v == 123) --h;
				else if (v == 125 && h++ == 0 && st() == 125) continue;
			}
			switch (C += de(v), v * h) {
				case 38:
					_ = u > 0 ? 1 : (C += "\f", -1);
					break;
				case 44:
					s[l++] = (N(C) - 1) * _, _ = 1;
					break;
				case 64:
					U() === 45 && (C += dt(H())), f = U(), u = d = N(y = C += an(ct())), v++;
					break;
				case 45: m === 45 && N(C) == 2 && (h = 0);
			}
	}
	return a;
}
function sn(e, t, n, r, i, a, o, s, c, l, u) {
	for (var d = i - 1, f = i === 0 ? a : [""], p = it(f), m = 0, h = 0, g = 0; m < r; ++m) for (var _ = 0, v = M(e, d + 1, d = ue(h = o[m])), y = e; _ < p; ++_) (y = tt(h > 0 ? f[_] + " " + v : A(v, /&\f/g, f[_]))) && (c[g++] = y);
	return B(e, t, n, i === 0 ? k : s, c, l, u);
}
function cn(e, t, n) {
	return B(e, t, n, ae, de(R), M(e, 2, -2), 0);
}
function ln(e, t, n, r) {
	return B(e, t, n, oe, M(e, 0, r), M(e, r + 1, -1), r);
}
// node_modules/stylis/src/Serializer.js
function K(e, t) {
	for (var n = "", r = it(e), i = 0; i < r; i++) n += t(e[i], i, e, t) || "";
	return n;
}
function un(e, t, n, r) {
	switch (e.type) {
		case le: if (e.children.length) break;
		case se:
		case oe: return e.return = e.return || e.value;
		case ae: return "";
		case ce: return e.return = e.value + "{" + K(e.children, r) + "}";
		case k: e.value = e.props.join(",");
	}
	return N(n = K(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// node_modules/@emotion/cache/dist/emotion-cache.browser.esm.js
var dn = function(e, t, n) {
	for (var r = 0, i = 0; r = i, i = U(), r === 38 && i === 12 && (t[n] = 1), !G(i);) H();
	return W(e, L);
}, er = function(e, t) {
	var n = -1, r = 44;
	do
		switch (G(r)) {
			case 0:
				r === 38 && U() === 12 && (t[n] = 1), e[n] += dn(L - 1, t, n);
				break;
			case 2:
				e[n] += dt(r);
				break;
			case 4: if (r === 44) {
				e[++n] = U() === 58 ? "&\f" : "", t[n] = e[n].length;
				break;
			}
			default: e[n] += de(r);
		}
	while (r = H());
	return e;
}, tr = function(e, t) {
	return ut(er(lt(e), t));
}, nr = /* #__PURE__ */ new WeakMap(), rr = function(e) {
	if (!(e.type !== "rule" || !e.parent || e.length < 1)) {
		for (var t = e.value, n = e.parent, r = e.column === n.column && e.line === n.line; n.type !== "rule";) if (!(n = n.parent)) return;
		if ((e.props.length !== 1 || t.charCodeAt(0) === 58 || nr.get(n)) && !r) {
			nr.set(e, !0);
			for (var i = [], a = tr(t, i), o = n.props, s = 0, c = 0; s < a.length; s++) for (var l = 0; l < o.length; l++, c++) e.props[c] = i[s] ? a[s].replace(/&\f/g, o[l]) : o[l] + " " + a[s];
		}
	}
}, ir = function(e) {
	if (e.type === "decl") {
		var t = e.value;
		t.charCodeAt(0) === 108 && t.charCodeAt(2) === 98 && (e.return = "", e.value = "");
	}
};
function ar(e, t) {
	switch (j(e, 0) ^ 45 ? (((t << 2 ^ j(e, 0)) << 2 ^ j(e, 1)) << 2 ^ j(e, 2)) << 2 ^ j(e, 3) : 0) {
		case 5103: return O + "print-" + e + e;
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
		case 3829: return O + e + e;
		case 5349:
		case 4246:
		case 4810:
		case 6968:
		case 2756: return O + e + D + e + E + e + e;
		case 6828:
		case 4268: return O + e + E + e + e;
		case 6165: return O + e + E + "flex-" + e + e;
		case 5187: return O + e + A(e, /(\w+).+(:[^]+)/, O + "box-$1$2" + E + "flex-$1$2") + e;
		case 5443: return O + e + E + "flex-item-" + A(e, /flex-|-self/, "") + e;
		case 4675: return O + e + E + "flex-line-pack" + A(e, /align-content|flex-|-self/, "") + e;
		case 5548: return O + e + E + A(e, "shrink", "negative") + e;
		case 5292: return O + e + E + A(e, "basis", "preferred-size") + e;
		case 6060: return O + "box-" + A(e, "-grow", "") + O + e + E + A(e, "grow", "positive") + e;
		case 4554: return O + A(e, /([^-])(transform)/g, "$1" + O + "$2") + e;
		case 6187: return A(A(A(e, /(zoom-|grab)/, O + "$1"), /(image-set)/, O + "$1"), e, "") + e;
		case 5495:
		case 3959: return A(e, /(image-set\([^]*)/, O + "$1$`$1");
		case 4968: return A(A(e, /(.+:)(flex-)?(.*)/, O + "box-pack:$3" + E + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + O + e + e;
		case 4095:
		case 3583:
		case 4068:
		case 2532: return A(e, /(.+)-inline(.+)/, O + "$1$2") + e;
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
			if (N(e) - 1 - t > 6) switch (j(e, t + 1)) {
				case 109: if (j(e, t + 4) !== 45) break;
				case 102: return A(e, /(.+:)(.+)-([^]+)/, "$1" + O + "$2-$3$1" + D + (j(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
				case 115: return ~rt(e, "stretch") ? ar(A(e, "stretch", "fill-available"), t) + e : e;
			}
			break;
		case 4949: if (j(e, t + 1) !== 115) break;
		case 6444:
			switch (j(e, N(e) - 3 - (~rt(e, "!important") && 10))) {
				case 107: return A(e, ":", ":" + O) + e;
				case 101: return A(e, /(.+:)([^;!]+)(;|!.+)?/, "$1" + O + (j(e, 14) === 45 ? "inline-" : "") + "box$3$1" + O + "$2$3$1" + E + "$2box$3") + e;
			}
			break;
		case 5936:
			switch (j(e, t + 11)) {
				case 114: return O + e + E + A(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
				case 108: return O + e + E + A(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
				case 45: return O + e + E + A(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
			}
			return O + e + E + e + e;
	}
	return e;
}
var or = [function(e, t, n, r) {
	if (e.length > -1 && !e.return) switch (e.type) {
		case oe:
			e.return = ar(e.value, e.length);
			break;
		case ce: return K([V(e, { value: A(e.value, "@", "@" + O) })], r);
		case k: if (e.length) return at(e.props, function(t) {
			switch (nt(t, /(::plac\w+|:read-\w+)/)) {
				case ":read-only":
				case ":read-write": return K([V(e, { props: [A(t, /:(read-\w+)/, ":" + D + "$1")] })], r);
				case "::placeholder": return K([
					V(e, { props: [A(t, /:(plac\w+)/, ":" + O + "input-$1")] }),
					V(e, { props: [A(t, /:(plac\w+)/, ":" + D + "$1")] }),
					V(e, { props: [A(t, /:(plac\w+)/, E + "input-$1")] })
				], r);
			}
			return "";
		});
	}
}], sr = function(e) {
	var t = e.key;
	if (t === "css") {
		var n = document.querySelectorAll("style[data-emotion]:not([data-s])");
		Array.prototype.forEach.call(n, function(e) {
			e.getAttribute("data-emotion").indexOf(" ") !== -1 && (document.head.appendChild(e), e.setAttribute("data-s", ""));
		});
	}
	var r = e.stylisPlugins || or, i = {}, a, o = [];
	a = e.container || document.head, Array.prototype.forEach.call(document.querySelectorAll("style[data-emotion^=\"" + t + " \"]"), function(e) {
		for (var t = e.getAttribute("data-emotion").split(" "), n = 1; n < t.length; n++) i[t[n]] = !0;
		o.push(e);
	});
	var s, c = [rr, ir], l, u = [un, function(e) {
		return function(t) {
			t.root || (t = t.return) && e(t);
		};
	}(function(e) {
		l.insert(e);
	})], d = (
	// node_modules/stylis/src/Middleware.js
	function(e) {
		var t = it(e);
		return function(n, r, i, a) {
			for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
			return o;
		};
	})(c.concat(r, u));
	s = function(e, t, n, r) {
		l = n, function(e) {
			return K((
			// node_modules/stylis/src/Parser.js
			function(e) {
				return ut(on("", null, null, null, [""], e = lt(e), 0, [0], e));
			})(e), d);
		}(e ? e + "{" + t.styles + "}" : t.styles), r && (f.inserted[t.name] = !0);
	};
	var f = {
		key: t,
		sheet: new ie({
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
	return f.sheet.hydrate(o), f;
}, 
// node_modules/react-is/cjs/react-is.production.min.js
cr = /* @__PURE__ */ n(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof) {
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
})), 
// node_modules/react-is/cjs/react-is.development.js
lr = /* @__PURE__ */ n(((e) => {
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
		var x = !1;
		function S(e) {
			return b(e) === u;
		}
		e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
			return x || (x = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), S(e) || b(e) === l;
		}, e.isConcurrentMode = S, e.isContextConsumer = function(e) {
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
})), 
// node_modules/react-is/index.js
ur = /* @__PURE__ */ n(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? cr() : lr();
})), 
// node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js
dr = /* @__PURE__ */ n(((e, t) => {
	var n = ur(), r = {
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
})), ei = function(e, t, n) {
	var r = e.key + "-" + t.name;
	n === !1 && e.registered[r] === void 0 && (e.registered[r] = t.styles);
}, ti = function(e, t, n) {
	ei(e, t, n);
	var r = e.key + "-" + t.name;
	if (e.inserted[t.name] === void 0) {
		var i = t;
		do
			e.insert(t === i ? "." + r : "", i, e.sheet, !0), i = i.next;
		while (i !== void 0);
	}
}, 
// node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
ni = {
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
}, ri = /[A-Z]|^ms/g, ii = /_EMO_([^_]+?)_([^]*?)_EMO_/g, ai = function(e) {
	return e.charCodeAt(1) === 45;
}, oi = function(e) {
	return e != null && typeof e != "boolean";
}, si = /* #__PURE__ */ (
// node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
function(e) {
	var t = Object.create(null);
	return function(n) {
		return t[n] === void 0 && (t[n] = e(n)), t[n];
	};
})(function(e) {
	return ai(e) ? e : e.replace(ri, "-$&").toLowerCase();
}), ci = function(e, t) {
	switch (e) {
		case "animation":
		case "animationName": if (typeof t == "string") return t.replace(ii, function(e, t, n) {
			return J = {
				name: t,
				styles: n,
				next: J
			}, t;
		});
	}
	return ni[e] !== 1 && !ai(e) && typeof t == "number" && t !== 0 ? t + "px" : t;
};
function q(e, t, n) {
	if (n == null) return "";
	if (n.__emotion_styles !== void 0) return n;
	switch (typeof n) {
		case "boolean": return "";
		case "object":
			var r = n;
			if (r.anim === 1) return J = {
				name: r.name,
				styles: r.styles,
				next: J
			}, r.name;
			var i = n;
			if (i.styles !== void 0) {
				var a = i.next;
				if (a !== void 0) for (; a !== void 0;) J = {
					name: a.name,
					styles: a.styles,
					next: J
				}, a = a.next;
				return i.styles + ";";
			}
			return li(e, t, n);
		case "function": if (e !== void 0) {
			var o = J, s = n(e);
			return J = o, q(e, t, s);
		}
	}
	if (t == null) return n;
	var c = t[n];
	return c === void 0 ? n : c;
}
function li(e, t, n) {
	var r = "";
	if (Array.isArray(n)) for (var i = 0; i < n.length; i++) r += q(e, t, n[i]) + ";";
	else for (var a in n) {
		var o = n[a];
		if (typeof o != "object") {
			var s = o;
			t != null && t[s] !== void 0 ? r += a + "{" + t[s] + "}" : oi(s) && (r += si(a) + ":" + ci(a, s) + ";");
		} else if (Array.isArray(o) && typeof o[0] == "string" && (t == null || t[o[0]] === void 0)) for (var c = 0; c < o.length; c++) oi(o[c]) && (r += si(a) + ":" + ci(a, o[c]) + ";");
		else {
			var l = q(e, t, o);
			switch (a) {
				case "animation":
				case "animationName":
					r += si(a) + ":" + l + ";";
					break;
				default: r += a + "{" + l + "}";
			}
		}
	}
	return r;
}
var ui = /label:\s*([^\s;{]+)\s*(;|$)/g, J;
function di(e, t, n) {
	if (e.length === 1 && typeof e[0] == "object" && e[0] !== null && e[0].styles !== void 0) return e[0];
	var r = !0, i = "";
	J = void 0;
	var a = e[0];
	a == null || a.raw === void 0 ? (r = !1, i += q(n, t, a)) : i += a[0];
	for (var o = 1; o < e.length; o++) i += q(n, t, e[o]), r && (i += a[o]);
	ui.lastIndex = 0;
	for (var s = "", c; (c = ui.exec(i)) !== null;) s += "-" + c[1];
	return {
		name: (
		// node_modules/@emotion/hash/dist/emotion-hash.esm.js
		function(e) {
			for (var t = 0, n, r = 0, i = e.length; i >= 4; ++r, i -= 4) n = e.charCodeAt(r) & 255 | (e.charCodeAt(++r) & 255) << 8 | (e.charCodeAt(++r) & 255) << 16 | (e.charCodeAt(++r) & 255) << 24, n = (n & 65535) * 0x5bd1e995 + ((n >>> 16) * 59797 << 16), n ^= n >>> 24, t = (n & 65535) * 0x5bd1e995 + ((n >>> 16) * 59797 << 16) ^ (t & 65535) * 0x5bd1e995 + ((t >>> 16) * 59797 << 16);
			switch (i) {
				case 3: t ^= (e.charCodeAt(r + 2) & 255) << 16;
				case 2: t ^= (e.charCodeAt(r + 1) & 255) << 8;
				case 1: t ^= e.charCodeAt(r) & 255, t = (t & 65535) * 0x5bd1e995 + ((t >>> 16) * 59797 << 16);
			}
			return t ^= t >>> 13, (((t = (t & 65535) * 0x5bd1e995 + ((t >>> 16) * 59797 << 16)) ^ t >>> 15) >>> 0).toString(36);
		})(i) + s,
		styles: i,
		next: J
	};
}
var ea = (_.useInsertionEffect ? _.useInsertionEffect : !1) || function(e) {
	return e();
}, ta = /* #__PURE__ */ _.createContext(typeof HTMLElement < "u" ? /* #__PURE__ */ sr({ key: "css" }) : null);
ta.Provider;
var na = function(e) {
	return /*#__PURE__*/ _.forwardRef(function(t, n) {
		return e(t, _.useContext(ta), n);
	});
}, ra = /* #__PURE__ */ _.createContext({}), Y = {}.hasOwnProperty, ia = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", aa = function(e, t) {
	var n = {};
	for (var r in t) Y.call(t, r) && (n[r] = t[r]);
	return n[ia] = e, n;
}, oa = function(e) {
	var t = e.cache, n = e.serialized, r = e.isStringTag;
	return ei(t, n, r), ea(function() {
		return ti(t, n, r);
	}), null;
}, sa = /* #__PURE__ */ na(function(e, t, n) {
	var r = e.css;
	typeof r == "string" && t.registered[r] !== void 0 && (r = t.registered[r]);
	var i = e[ia], a = [r], o = "";
	typeof e.className == "string" ? o = (
	// node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
	function(e, t, n) {
		var r = "";
		return n.split(" ").forEach(function(n) {
			e[n] === void 0 ? n && (r += n + " ") : t.push(e[n] + ";");
		}), r;
	})(t.registered, a, e.className) : e.className != null && (o = e.className + " ");
	var s = di(a, void 0, _.useContext(ra));
	o += t.key + "-" + s.name;
	var c = {};
	for (var l in e) Y.call(e, l) && l !== "css" && l !== ia && (c[l] = e[l]);
	return c.className = o, n && (c.ref = n), /*#__PURE__*/ _.createElement(_.Fragment, null, /*#__PURE__*/ _.createElement(oa, {
		cache: t,
		serialized: s,
		isStringTag: typeof i == "string"
	}), /*#__PURE__*/ _.createElement(i, c));
});
dr();
var ca = T.Fragment, X = function(e, t, n) {
	return Y.call(t, "css") ? T.jsx(sa, aa(e, t), n) : T.jsx(e, t, n);
}, la = function(e, t, n) {
	return Y.call(t, "css") ? T.jsxs(sa, aa(e, t), n) : T.jsxs(e, t, n);
}, 
// src/components/Main.tsx
ua = /* @__PURE__ */ e({
	Main: () => to,
	allowClick: () => io,
	initMain: () => eo,
	modKeyName: () => Z,
	setDesignMode: () => no,
	suppressClick: () => ro
}), da = v.lazy(() => import("./Stage.js"));
function eo(e, t, n) {
	e.render(/* @__PURE__ */ X(to, {
		arg: t,
		inited: n
	}));
}
function to({ arg: e, inited: t }) {
	let { heStage: n, sys: r, scrMng: o } = e, s = a((e) => e.title), c = a((e) => e.addTitle);
	ne(s), v.useEffect(() => {
		document.querySelectorAll("[data-title]").forEach((e) => {
			e.textContent = s;
		});
	}, [s]);
	let l = a((e) => e.isReadBack), u = a((e) => e.isTyping), d = v.useRef(u);
	function p() {
		o.go();
	}
	function m() {
		u ? a.getState().requestSkip() : l ? o.page("next") : p();
	}
	function h() {
		o.page("prev");
	}
	return d.current = u, y(() => {
		c(r.cfg.oCfg.book.title);
		let e = Object.create(null);
		return o.attachTsx(() => n.dispatchEvent(new CustomEvent("ev_next", {})), {
			...a.getState(),
			isTyping: () => d.current
		}, e), t(), n.addEventListener("ev_next", p), () => n.removeEventListener("ev_next", p);
	}), v.useEffect(() => {
		u || o.onTypingDone();
	}, [u, o]), y(() => {
		let e = (e) => o.setKeyDown(e.key, !0), t = (e) => o.setKeyDown(e.key, !1), n = () => o.clearKeyDown();
		return document.addEventListener("keydown", e), document.addEventListener("keyup", t), globalThis.addEventListener("blur", n), () => {
			document.removeEventListener("keydown", e), document.removeEventListener("keyup", t), globalThis.removeEventListener("blur", n);
		};
	}), y(() => {
		let e = new f(o);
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
	}), y(() => {
		let e = () => {
			o.isKeyRepeat = !1;
		};
		return document.addEventListener("keyup", e), globalThis.addEventListener("blur", e), () => {
			document.removeEventListener("keyup", e), globalThis.removeEventListener("blur", e);
		};
	}), ee(() => !0, (e) => {
		o.isKeyRepeat = e.repeat, o.cancelAuto(), o.unlockAudio();
		let t = i(e);
		if (e.repeat && o.isUrlEvent(t)) e.stopPropagation(), e.preventDefault();
		else if (o.fireFullScrKey(t)) e.stopPropagation(), e.preventDefault();
		else if (o.fireEvent(t)) e.stopPropagation(), e.preventDefault();
		else switch (e.code) {
			case "Enter":
			case "NumpadEnter":
			case "Space":
			case "ArrowDown":
			case "PageDown":
				if (e.stopPropagation(), e.preventDefault(), (e.key === "Enter" || e.key === " ") && (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) && e.target instanceof Element && e.target.matches(":focus")) break;
				e.repeat && o.isBusy || m();
				break;
			case "PageUp": e.stopPropagation(), e.preventDefault(), h();
		}
	}), /* @__PURE__ */ X(v.Suspense, {
		fallback: /* @__PURE__ */ X(ca, { children: "Loading" }),
		children: /* @__PURE__ */ X(da, {
			arg: e,
			next: m,
			prev: h,
			onClick: function(e) {
				if ($) {
					$ = !1;
					return;
				}
				if (Q) return;
				o.cancelAuto(), o.unlockAudio();
				let t = Z(e.nativeEvent);
				t && o.fireEvent(t + "click") || o.fireEvent("click") || m();
			},
			onAuxClick: function(e) {
				e.button === 1 && ($ ? $ = !1 : Q || (o.cancelAuto(), o.unlockAudio(), o.fireEvent(Z(e.nativeEvent) + "middleclick")));
			}
		})
	});
}
function Z(e) {
	return (e.altKey ? "alt+" : "") + (e.ctrlKey ? "ctrl+" : "") + (e.metaKey ? "meta+" : "") + (e.shiftKey ? "shift+" : "");
}
var Q = !1, no = (e) => {
	Q = e;
}, $ = !1;
function ro() {
	$ = !0;
}
function io() {
	$ = !1;
}
export { to as Main, sa as a, io as allowClick, di as c, r as d, p as f, la as i, eo as initMain, dr as l, m, Z as modKeyName, ca as n, aa as o, h as p, X as r, Y as s, no as setDesignMode, ro as suppressClick, ua as t, y as u };

//# sourceMappingURL=Main.js.map