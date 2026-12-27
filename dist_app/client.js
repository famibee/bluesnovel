import { t as e } from "./rolldown-runtime.js";
import { t } from "./react.js";
// node_modules/scheduler/cjs/scheduler.production.js
var n = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, oe());
			else {
				var t = n(l);
				t !== null && le(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, re = 5, ie = -1;
	function x() {
		return g ? !0 : !(e.unstable_now() - ie < re);
	}
	function ae() {
		if (g = !1, te) {
			var t = e.unstable_now();
			ie = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && x());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && le(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? oe() : te = !1;
			}
		}
	}
	var oe;
	if (typeof y == "function") oe = function() {
		y(ae);
	};
	else if (typeof MessageChannel < "u") {
		var se = new MessageChannel(), ce = se.port2;
		se.port1.onmessage = ae, oe = function() {
			ce.postMessage(null);
		};
	} else oe = function() {
		_(ae, 0);
	};
	function le(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, le(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, oe()))), r;
	}, e.unstable_shouldYield = x, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/cjs/scheduler.development.js
r = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {
			if (ee = !1, ie) {
				var t = e.unstable_now();
				oe = t;
				var n = !0;
				try {
					e: {
						y = !1, b && (b = !1, ne(x), x = -1), v = !0;
						var a = _;
						try {
							t: {
								for (o(t), g = r(p); g !== null && !(g.expirationTime > t && c());) {
									var u = g.callback;
									if (typeof u == "function") {
										g.callback = null, _ = g.priorityLevel;
										var d = u(g.expirationTime <= t);
										if (t = e.unstable_now(), typeof d == "function") {
											g.callback = d, o(t), n = !0;
											break t;
										}
										g === r(p) && i(p), o(t);
									} else i(p);
									g = r(p);
								}
								if (g !== null) n = !0;
								else {
									var f = r(m);
									f !== null && l(s, f.startTime - t), n = !1;
								}
							}
							break e;
						} finally {
							g = null, _ = a, v = !1;
						}
						n = void 0;
					}
				} finally {
					n ? se() : ie = !1;
				}
			}
		}
		function n(e, t) {
			var n = e.length;
			for (e.push(t); 0 < n;) {
				var r = n - 1 >>> 1, i = e[r];
				if (0 < a(i, t)) e[r] = t, e[n] = i, n = r;
				else break;
			}
		}
		function r(e) {
			return e.length === 0 ? null : e[0];
		}
		function i(e) {
			if (e.length === 0) return null;
			var t = e[0], n = e.pop();
			if (n !== t) {
				e[0] = n;
				for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
					var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
					if (0 > a(c, n)) l < i && 0 > a(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
					else if (l < i && 0 > a(u, n)) e[r] = u, e[l] = n, r = l;
					else break;
				}
			}
			return t;
		}
		function a(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		function o(e) {
			for (var t = r(m); t !== null;) {
				if (t.callback === null) i(m);
				else if (t.startTime <= e) i(m), t.sortIndex = t.expirationTime, n(p, t);
				else break;
				t = r(m);
			}
		}
		function s(e) {
			if (b = !1, o(e), !y) {
				if (r(p) !== null) y = !0, ie || (ie = !0, se());
				else {
					var t = r(m);
					t !== null && l(s, t.startTime - e);
				}
			}
		}
		function c() {
			return ee ? !0 : !(e.unstable_now() - oe < ae);
		}
		function l(t, n) {
			x = te(function() {
				t(e.unstable_now());
			}, n);
		}
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
			var u = performance;
			e.unstable_now = function() {
				return u.now();
			};
		} else {
			var d = Date, f = d.now();
			e.unstable_now = function() {
				return d.now() - f;
			};
		}
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, ee = !1, te = typeof setTimeout == "function" ? setTimeout : null, ne = typeof clearTimeout == "function" ? clearTimeout : null, re = typeof setImmediate < "u" ? setImmediate : null, ie = !1, x = -1, ae = 5, oe = -1;
		if (typeof re == "function") var se = function() {
			re(t);
		};
		else if (typeof MessageChannel < "u") {
			var ce = new MessageChannel(), le = ce.port2;
			ce.port1.onmessage = t, se = function() {
				le.postMessage(null);
			};
		} else se = function() {
			te(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ae = 0 < e ? Math.floor(1e3 / e) : 5;
		}, e.unstable_getCurrentPriorityLevel = function() {
			return _;
		}, e.unstable_next = function(e) {
			switch (_) {
				case 1:
				case 2:
				case 3:
					var t = 3;
					break;
				default: t = _;
			}
			var n = _;
			_ = t;
			try {
				return e();
			} finally {
				_ = n;
			}
		}, e.unstable_requestPaint = function() {
			ee = !0;
		}, e.unstable_runWithPriority = function(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: break;
				default: e = 3;
			}
			var n = _;
			_ = e;
			try {
				return t();
			} finally {
				_ = n;
			}
		}, e.unstable_scheduleCallback = function(t, i, a) {
			var o = e.unstable_now();
			switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, t) {
				case 1:
					var c = -1;
					break;
				case 2:
					c = 250;
					break;
				case 5:
					c = 0x3fffffff;
					break;
				case 4:
					c = 1e4;
					break;
				default: c = 5e3;
			}
			return c = a + c, t = {
				id: h++,
				callback: i,
				priorityLevel: t,
				startTime: a,
				expirationTime: c,
				sortIndex: -1
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (ne(x), x = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, ie || (ie = !0, se()))), t;
		}, e.unstable_shouldYield = c, e.unstable_wrapCallback = function(e) {
			var t = _;
			return function() {
				var n = _;
				_ = t;
				try {
					return e.apply(this, arguments);
				} finally {
					_ = n;
				}
			};
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), 
// node_modules/scheduler/index.js
i = /* @__PURE__ */ e(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? n() : r();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
a = /* @__PURE__ */ e(((e) => {
	var n = t();
	function r(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function i() {}
	var a = {
		d: {
			f: i,
			r: function() {
				throw Error(r(522));
			},
			D: i,
			C: i,
			L: i,
			m: i,
			X: i,
			S: i,
			M: i
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), c = Symbol.for("react.optimistic_key"), l = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(r(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: o,
				key: r == null ? null : r === c ? c : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, n);
	}, e.flushSync = function(e) {
		var t = l.T, n = a.p;
		try {
			if (l.T = null, a.p = 2, e) return e();
		} finally {
			l.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/cjs/react-dom.development.js
o = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function n() {}
		function r(e) {
			return "" + e;
		}
		function i(e, t) {
			if (e === "font") return "";
			if (typeof t == "string") return t === "use-credentials" ? t : "";
		}
		function a(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : "something with type \"" + typeof e + "\"";
		}
		function o(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : typeof e == "string" ? JSON.stringify(e) : typeof e == "number" ? "`" + e + "`" : "something with type \"" + typeof e + "\"";
		}
		function s() {
			var e = p.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var c = t(), l = {
			d: {
				f: n,
				r: function() {
					throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.");
				},
				D: n,
				C: n,
				L: n,
				m: n,
				X: n,
				S: n,
				M: n
			},
			p: 0,
			findDOMNode: null
		}, u = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), f = Symbol.for("react.optimistic_key"), p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, e.browser = function(e) {
			return {
				$$typeof: d,
				_reason: e
			};
		}, e.createPortal = function(e, t) {
			var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
			if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error("Target container is not a DOM element.");
			return function(e, t, n) {
				var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
				if (i == null) i = null;
				else if (i === f) i = f;
				else {
					try {
						r(i);
						var a = !1;
					} catch {
						a = !0;
					}
					a && (console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", typeof Symbol == "function" && Symbol.toStringTag && i[Symbol.toStringTag] || i.constructor.name || "Object"), r(i)), i = "" + i;
				}
				return {
					$$typeof: u,
					key: i,
					children: e,
					containerInfo: t,
					implementation: n
				};
			}(e, t, null, n);
		}, e.flushSync = function(e) {
			var t = p.T, n = l.p;
			try {
				if (p.T = null, l.p = 2, e) return e();
			} finally {
				p.T = t, l.p = n, l.d.f() && console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.");
			}
		}, e.preconnect = function(e, t) {
			typeof e == "string" && e ? t != null && typeof t != "object" ? console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", o(t)) : t != null && typeof t.crossOrigin != "string" && console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", a(t.crossOrigin)) : console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, l.d.C(e, t));
		}, e.prefetchDNS = function(e) {
			if (typeof e != "string" || !e) console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e));
			else if (1 < arguments.length) {
				var t = arguments[1];
				typeof t == "object" && t.hasOwnProperty("crossOrigin") ? console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o(t)) : console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o(t));
			}
			typeof e == "string" && l.d.D(e);
		}, e.preinit = function(e, t) {
			if (typeof e == "string" && e ? typeof t != "object" || !t ? console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", o(t)) : t.as !== "style" && t.as !== "script" && console.error("ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are \"style\" and \"script\".", o(t.as)) : console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && t && typeof t.as == "string") {
				var n = t.as, r = i(n, t.crossOrigin), s = typeof t.integrity == "string" ? t.integrity : void 0, c = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
				n === "style" ? l.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
					crossOrigin: r,
					integrity: s,
					fetchPriority: c
				}) : n === "script" && l.d.X(e, {
					crossOrigin: r,
					integrity: s,
					fetchPriority: c,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		}, e.preinitModule = function(e, t) {
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && t.as !== "script" && (n += " The `as` option encountered was " + o(t.as) + "."), n ? console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", n) : (n = t && typeof t.as == "string" ? t.as : "script") === "script" || (n = o(n), console.error("ReactDOM.preinitModule(): Currently the only supported \"as\" type for this function is \"script\" but received \"%s\" instead. This warning was generated for `href` \"%s\". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)", n, e)), typeof e == "string" && (typeof t == "object" && t ? (t.as == null || t.as === "script") && (n = i(t.as, t.crossOrigin), l.d.M(e, {
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
			})) : t ?? l.d.M(e));
		}, e.preload = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), typeof t != "object" || !t ? n += " The `options` argument encountered was " + a(t) + "." : typeof t.as == "string" && t.as || (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel=\"preload\" as=\"...\" />` tag.%s", n), typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
				n = t.as;
				var r = i(n, t.crossOrigin);
				l.d.L(e, n, {
					crossOrigin: r,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					type: typeof t.type == "string" ? t.type : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
					referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
					imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
					imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
					media: typeof t.media == "string" ? t.media : void 0
				});
			}
		}, e.preloadModule = function(e, t) {
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && typeof t.as != "string" && (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel=\"modulepreload\" as=\"...\" />` tag.%s", n), typeof e == "string" && (t ? (n = i(t.as, t.crossOrigin), l.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
			})) : l.d.m(e));
		}, e.requestFormReset = function(e) {
			l.d.r(e);
		}, e.unstable_batchedUpdates = function(e, t) {
			return e(t);
		}, e.useFormState = function(e, t, n) {
			return s().useFormState(e, t, n);
		}, e.useFormStatus = function() {
			return s().useHostTransitionStatus();
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), 
// node_modules/react-dom/index.js
s = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = a()) : t.exports = o();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
c = /* @__PURE__ */ e(((e) => {
	var it = i(), n = t(), r = s();
	function o(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function c(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function l(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(o(188));
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = p(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function m(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && m(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function _(e) {
		var t = [null, null], n = h(e);
		return n === null || v(t, e, n.child, { foundSelf: !1 }), t;
	}
	function v(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && v(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function y(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(o(559));
		}
	}
	var b = null, ee = null;
	function te(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function ne(e, t, n) {
		return e === n ? (ee = e, !1) : e === t && (ee !== null && (b = e), !0);
	}
	function re(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ie(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var x = Object.assign, ae = Symbol.for("react.element"), oe = Symbol.for("react.transitional.element"), se = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), ue = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), fe = Symbol.for("react.context"), pe = Symbol.for("react.forward_ref"), me = Symbol.for("react.suspense"), he = Symbol.for("react.suspense_list"), ge = Symbol.for("react.memo"), _e = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), ve = Symbol.for("react.legacy_hidden"), ye = Symbol.for("react.memo_cache_sentinel"), be = Symbol.for("react.view_transition"), xe = Symbol.for("react.recoverable"), Se = Symbol.iterator;
	function Ce(e) {
		return typeof e != "object" || !e ? null : typeof (e = Se && e[Se] || e["@@iterator"]) == "function" ? e : null;
	}
	var we = Symbol.for("react.client.reference");
	function Te(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === we ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ce: return "Fragment";
			case ue: return "Profiler";
			case le: return "StrictMode";
			case me: return "Suspense";
			case he: return "SuspenseList";
			case S: return "Activity";
			case be: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case se: return "Portal";
			case fe: return e.displayName || "Context";
			case de: return (e._context.displayName || "Context") + ".Consumer";
			case pe:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case ge: return (t = e.displayName || null) === null ? Te(e.type) || "Memo" : t;
			case _e:
				t = e._payload, e = e._init;
				try {
					return Te(e(t));
				} catch {}
		}
		return null;
	}
	var Ee = Array.isArray, C = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, et = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tt = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, nt = [], rt = -1;
	function a(e) {
		return { current: e };
	}
	function at(e) {
		0 > rt || (e.current = nt[rt], nt[rt] = null, rt--);
	}
	function ot(e, t) {
		rt++, nt[rt] = e.current, e.current = t;
	}
	var st = a(null), ct = a(null), w = a(null), lt = a(null);
	function ut(e, t) {
		switch (ot(w, t), ot(ct, e), ot(st, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? sb(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = sb(t), e = cb(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		at(st), ot(st, e);
	}
	function dt() {
		at(st), at(ct), at(w);
	}
	function ft(e) {
		var t = e.memoizedState;
		t !== null && (d5._currentValue = t.memoizedState, ot(lt, e)), t = st.current;
		var n = cb(t, e.type);
		t !== n && (ot(ct, e), ot(st, n));
	}
	function pt(e) {
		ct.current === e && (at(st), at(ct)), lt.current === e && (at(lt), d5._currentValue = tt);
	}
	var mt, ht;
	function gt(e) {
		if (mt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			mt = t && t[1] || "", ht = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + mt + e + ht;
	}
	var _t = !1;
	function vt(e, t) {
		if (!e || _t) return "";
		_t = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			_t = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? gt(n) : "";
	}
	function yt(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return gt(e.type);
			case 16: return gt("Lazy");
			case 13: return e.child !== t && t !== null ? gt("Suspense Fallback") : gt("Suspense");
			case 19: return gt("SuspenseList");
			case 0:
			case 15: return vt(e.type, !1);
			case 11: return vt(e.type.render, !1);
			case 1: return vt(e.type, !0);
			case 31: return gt("Activity");
			case 30: return gt("ViewTransition");
			default: return "";
		}
	}
	function bt(e) {
		try {
			var t = "", n = null;
			do
				t += yt(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var xt = Object.prototype.hasOwnProperty, St = it.unstable_scheduleCallback, Ct = it.unstable_cancelCallback, wt = it.unstable_shouldYield, Tt = it.unstable_requestPaint, Et = it.unstable_now, en = it.unstable_getCurrentPriorityLevel, tn = it.unstable_ImmediatePriority, nn = it.unstable_UserBlockingPriority, rn = it.unstable_NormalPriority, an = it.unstable_LowPriority, on = it.unstable_IdlePriority, sn = it.log, cn = it.unstable_setDisableYieldValue, ln = null, un = null;
	function dn(e) {
		if (typeof sn == "function" && cn(e), un && typeof un.setStrictMode == "function") try {
			un.setStrictMode(ln, e);
		} catch {}
	}
	var fn = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (pn(e) / mn | 0) | 0;
	}, pn = Math.log, mn = Math.LN2, hn = 256, gn = 262144, _n = 4194304;
	function vn(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function yn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = vn(n)) : i = vn(o) : i = vn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = vn(n)) : i = vn(o) : i = vn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function bn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function xn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - fn(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function Sn(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function Cn() {
		var e = _n;
		return !((_n <<= 1) & 62914560) && (_n = 4194304), e;
	}
	function wn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Tn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function En(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - fn(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function er(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - fn(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function tr(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : nr(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function nr(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function rr(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function ir() {
		var e = et.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : e7(e.type) : e;
	}
	function ar(e, t) {
		var n = et.p;
		try {
			return et.p = e, t();
		} finally {
			et.p = n;
		}
	}
	var or = Math.random().toString(36).slice(2), sr = "__reactFiber$" + or, cr = "__reactProps$" + or, lr = "__reactContainer$" + or, ur = "__reactEvents$" + or, dr = "__reactListeners$" + or, fr = "__reactHandles$" + or, pr = "__reactResources$" + or, mr = "__reactMarker$" + or, hr = "__reactLoad$" + or;
	function gr(e) {
		delete e[sr], delete e[cr], delete e[dr], delete e[fr];
	}
	function _r(e) {
		var t;
		if (t = e[sr]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[lr] || n[sr]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ix(e); e !== null;) {
					if (n = e[sr]) return n;
					e = ix(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function vr(e) {
		if (e = e[sr] || e[lr]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function yr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(o(33));
	}
	function br(e) {
		var t = e[pr];
		return t ||= e[pr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function xr(e) {
		e[mr] = !0;
	}
	function Sr(e) {
		e[hr] = void 0;
	}
	var Cr = /* @__PURE__ */ new Set(), wr = {};
	function Tr(e, t) {
		Er(e, t), Er(e + "Capture", t);
	}
	function Er(e, t) {
		for (wr[e] = t, e = 0; e < t.length; e++) Cr.add(t[e]);
	}
	var ei = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ti = {}, ni = {}, ri = !1;
	function ii() {
		var e = ri;
		return ri = !1, e;
	}
	function ai(e, t, n) {
		if (xt.call(ni, t) || !xt.call(ti, t) && (ei.test(t) ? ni[t] = !0 : (ti[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function oi(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function si(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function ci(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function li(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ui(e) {
		if (!e._valueTracker) {
			var t = li(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function di(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = li(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var fi = /[\n"\\]/g;
	function pi(e) {
		return e.replace(fi, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function mi(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ci(t)) : e.value !== "" + ci(t) && (e.value = "" + ci(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : gi(e, ci(n)) : o === "number" && e.value == t ? gi(e, ci(e.value)) : gi(e, ci(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + ci(s) : e.removeAttribute("name");
	}
	function hi(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				ui(e);
				return;
			}
			n = n == null ? "" : "" + ci(n), t = t == null ? n : "" + ci(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), ui(e);
	}
	function gi(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function _i(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ci(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function vi(e, t, n) {
		t != null && ((t = "" + ci(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + ci(n);
	}
	function yi(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(o(92));
				if (Ee(r)) {
					if (1 < r.length) throw Error(o(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = ci(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), ui(e);
	}
	function bi(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var xi = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Si(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || xi.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Ci(e, t, n) {
		if (t != null && typeof t != "object") throw Error(o(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", ri = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (Si(e, i, r), ri = !0);
		} else for (var a in t) t.hasOwnProperty(a) && Si(e, a, t[a]);
	}
	function wi(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Ti = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Ei = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ea(e) {
		return Ei.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function ta() {}
	var na = null;
	function ra(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var ia = null, aa = null;
	function oa(e) {
		var t = vr(e);
		if (t && (e = t.stateNode)) {
			var n = e[cr] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (mi(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + pi("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[cr] || null;
								if (!i) throw Error(o(90));
								mi(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && di(r);
					}
					break;
				case "textarea":
					vi(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && _i(e, !!n.multiple, t, !1);
			}
		}
	}
	var sa = !1;
	function ca(e, t, n) {
		if (sa) return e(t, n);
		sa = !0;
		try {
			return e(t);
		} finally {
			if (sa = !1, (ia !== null || aa !== null) && (m4(), ia && (t = ia, e = aa, aa = ia = null, oa(t), e))) for (t = 0; t < e.length; t++) oa(e[t]);
		}
	}
	function la(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[cr] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(o(231, t, typeof n));
		return n;
	}
	var ua = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, da = !1;
	if (ua) try {
		var fa = {};
		Object.defineProperty(fa, "passive", { get: function() {
			da = !0;
		} }), window.addEventListener("test", fa, fa), window.removeEventListener("test", fa, fa);
	} catch {
		da = !1;
	}
	var pa = null, ma = null, ha = null;
	function ga() {
		if (ha) return ha;
		var e, t = ma, n = t.length, r, i = "value" in pa ? pa.value : pa.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ha = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function _a(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function va() {
		return !0;
	}
	function ya() {
		return !1;
	}
	function ba(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? va : ya, this.isPropagationStopped = ya, this;
		}
		return x(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = va);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = va);
			},
			persist: function() {},
			isPersistent: va
		}), t;
	}
	var xa = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Sa = ba(xa), Ca = x({}, xa, {
		view: 0,
		detail: 0
	}), wa = ba(Ca), Ta, Ea, eo, to = x({}, Ca, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: po,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== eo && (eo && e.type === "mousemove" ? (Ta = e.screenX - eo.screenX, Ea = e.screenY - eo.screenY) : Ea = Ta = 0, eo = e), Ta);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Ea;
		}
	}), no = ba(to), ro = ba(x({}, to, { dataTransfer: 0 })), io = ba(x({}, Ca, { relatedTarget: 0 })), ao = ba(x({}, xa, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), oo = ba(x({}, xa, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), so = ba(x({}, xa, { data: 0 })), co = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, lo = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, uo = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function fo(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = uo[e]) ? !!t[e] : !1;
	}
	function po() {
		return fo;
	}
	var mo = ba(x({}, Ca, {
		key: function(e) {
			if (e.key) {
				var t = co[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = _a(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? lo[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: po,
		charCode: function(e) {
			return e.type === "keypress" ? _a(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? _a(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ho = ba(x({}, to, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), go = ba(x({}, xa, { submitter: 0 })), _o = ba(x({}, Ca, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: po
	})), vo = ba(x({}, xa, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), yo = ba(x({}, to, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), bo = ba(x({}, xa, {
		newState: 0,
		oldState: 0,
		source: 0
	})), xo = [
		9,
		13,
		27,
		32
	], So = ua && "CompositionEvent" in window, Co = null;
	ua && "documentMode" in document && (Co = document.documentMode);
	var wo = ua && "TextEvent" in window && !Co, To = ua && (!So || Co && 8 < Co && 11 >= Co), Eo = " ", es = !1;
	function ts(e, t) {
		switch (e) {
			case "keyup": return xo.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function ns(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var rs = !1, is = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function as(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!is[e.type] : t === "textarea";
	}
	function os(e, t, n, r) {
		ia ? aa ? aa.push(r) : aa = [r] : ia = r, t = v6(t, "onChange"), 0 < t.length && (n = new Sa("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var ss = null, cs = null;
	function ls(e) {
		d6(e, 0);
	}
	function us(e) {
		if (di(yr(e))) return e;
	}
	function ds(e, t) {
		if (e === "change") return t;
	}
	var fs = !1;
	if (ua) {
		var ps;
		if (ua) {
			var ms = "oninput" in document;
			if (!ms) {
				var hs = document.createElement("div");
				hs.setAttribute("oninput", "return;"), ms = typeof hs.oninput == "function";
			}
			ps = ms;
		} else ps = !1;
		fs = ps && (!document.documentMode || 9 < document.documentMode);
	}
	function gs() {
		ss && (ss.detachEvent("onpropertychange", _s), cs = ss = null);
	}
	function _s(e) {
		if (e.propertyName === "value" && us(cs)) {
			var t = [];
			os(t, cs, e, ra(e)), ca(ls, t);
		}
	}
	function vs(e, t, n) {
		e === "focusin" ? (gs(), ss = t, cs = n, ss.attachEvent("onpropertychange", _s)) : e === "focusout" && gs();
	}
	function ys(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return us(cs);
	}
	function bs(e, t) {
		if (e === "click") return us(t);
	}
	function xs(e, t) {
		if (e === "input" || e === "change") return us(t);
	}
	var Ss = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function Cs(e, t) {
		if (Ss(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!xt.call(t, i) || !Ss(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ws(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Ts(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Es(e, t) {
		var n = Ts(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Ts(n);
		}
	}
	function ec(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ec(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function tc(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ws(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ws(e.document);
		}
		return t;
	}
	function nc(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var rc = ua && "documentMode" in document && 11 >= document.documentMode, ic = null, ac = null, oc = null, sc = !1;
	function cc(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		sc || ic == null || ic !== ws(r) || (r = ic, "selectionStart" in r && nc(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), oc && Cs(oc, r) || (oc = r, r = v6(ac, "onSelect"), 0 < r.length && (t = new Sa("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ic)));
	}
	function lc(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var uc = {
		animationend: lc("Animation", "AnimationEnd"),
		animationiteration: lc("Animation", "AnimationIteration"),
		animationstart: lc("Animation", "AnimationStart"),
		transitionrun: lc("Transition", "TransitionRun"),
		transitionstart: lc("Transition", "TransitionStart"),
		transitioncancel: lc("Transition", "TransitionCancel"),
		transitionend: lc("Transition", "TransitionEnd")
	}, dc = {}, fc = {};
	ua && (fc = document.createElement("div").style, "AnimationEvent" in window || (delete uc.animationend.animation, delete uc.animationiteration.animation, delete uc.animationstart.animation), "TransitionEvent" in window || delete uc.transitionend.transition);
	function pc(e) {
		if (dc[e]) return dc[e];
		if (!uc[e]) return e;
		var t = uc[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in fc) return dc[e] = t[n];
		return e;
	}
	var mc = pc("animationend"), hc = pc("animationiteration"), gc = pc("animationstart"), _c = pc("transitionrun"), vc = pc("transitionstart"), yc = pc("transitioncancel"), bc = pc("transitionend"), xc = /* @__PURE__ */ new Map(), Sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Sc.push("scrollEnd");
	function Cc(e, t) {
		xc.set(e, t), Tr(t, [e]);
	}
	var wc = 0;
	function Tc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = S2.identifierPrefix;
		var n = wc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function Ec(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = r4;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function el(e, t) {
		return e = Ec(e), (t = Ec(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var tl = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, nl = [], rl = 0, il = 0;
	function al() {
		for (var e = rl, t = il = rl = 0; t < e;) {
			var n = nl[t];
			nl[t++] = null;
			var r = nl[t];
			nl[t++] = null;
			var i = nl[t];
			nl[t++] = null;
			var a = nl[t];
			if (nl[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ll(n, i, a);
		}
	}
	function ol(e, t, n, r) {
		nl[rl++] = e, nl[rl++] = t, nl[rl++] = n, nl[rl++] = r, il |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function sl(e, t, n, r) {
		return ol(e, t, n, r), ul(e);
	}
	function cl(e, t) {
		return ol(e, null, null, t), ul(e);
	}
	function ll(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - fn(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ul(e) {
		if (50 < i4) throw i4 = 0, a4 = null, Error(o(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var dl = {};
	function fl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function pl(e, t, n, r) {
		return new fl(e, t, n, r);
	}
	function ml(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function hl(e, t) {
		var n = e.alternate;
		return n === null ? (n = pl(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function gl(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function _l(e, t, n, r, i, a) {
		var s = 0;
		if (typeof (r = e) == "function") ml(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, st.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case S: return e = pl(31, n, t, i), e.elementType = S, e.lanes = a, e;
			case ce: return vl(n.children, i, a, t);
			case le:
				s = 8, i |= 24;
				break;
			case ue: return e = pl(12, n, t, i | 2), e.elementType = ue, e.lanes = a, e;
			case me: return e = pl(13, n, t, i), e.elementType = me, e.lanes = a, e;
			case he: return e = pl(19, n, t, i), e.elementType = he, e.lanes = a, e;
			case ve:
			case be: return e = i | 32, e = pl(30, n, t, e), e.elementType = be, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case fe:
						s = 10;
						break e;
					case de:
						s = 9;
						break e;
					case pe:
						s = 11;
						break e;
					case ge:
						s = 14;
						break e;
					case _e:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(o(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = pl(s, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function vl(e, t, n, r) {
		return e = pl(7, e, r, t), e.lanes = n, e;
	}
	function yl(e, t, n) {
		return e = pl(6, e, null, t), e.lanes = n, e;
	}
	function bl(e) {
		var t = pl(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function xl(e, t, n) {
		return t = pl(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Sl = /* @__PURE__ */ new WeakMap();
	function Cl(e, t) {
		if (typeof e == "object" && e) {
			var n = Sl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: bt(t)
			}, Sl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: bt(t)
		};
	}
	var wl = [], Tl = 0, El = null, eu = 0, tu = [], nu = 0, ru = null, iu = 1, au = "";
	function ou(e, t) {
		wl[Tl++] = eu, wl[Tl++] = El, El = e, eu = t;
	}
	function su(e, t, n) {
		tu[nu++] = iu, tu[nu++] = au, tu[nu++] = ru, ru = e;
		var r = iu;
		e = au;
		var i = 32 - fn(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - fn(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, iu = 1 << 32 - fn(t) + i | n << i | r, au = a + e;
		} else iu = 1 << a | n << i | r, au = e;
	}
	function cu(e) {
		e.return !== null && (ou(e, 1), su(e, 1, 0));
	}
	function lu(e) {
		for (; e === El;) El = wl[--Tl], wl[Tl] = null, eu = wl[--Tl], wl[Tl] = null;
		for (; e === ru;) ru = tu[--nu], tu[nu] = null, au = tu[--nu], tu[nu] = null, iu = tu[--nu], tu[nu] = null;
	}
	function uu(e, t) {
		tu[nu++] = iu, tu[nu++] = au, tu[nu++] = ru, iu = t.id, au = t.overflow, ru = e;
	}
	var du = null, fu = null, T = !1, pu = null, mu = !1, hu = Error(o(519));
	function gu(e) {
		throw Su(Cl(Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), hu;
	}
	function _u(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[sr] = e, t[cr] = r, n) {
			case "dialog":
				I("cancel", t), I("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				I("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < l6.length; n++) I(l6[n], t);
				break;
			case "source":
				I("error", t);
				break;
			case "img":
			case "image":
			case "link":
				I("error", t), I("load", t);
				break;
			case "details":
				I("toggle", t);
				break;
			case "input":
				I("invalid", t), hi(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				I("invalid", t);
				break;
			case "textarea": I("invalid", t), yi(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || w6(t.textContent, n) ? (r.popover != null && (I("beforetoggle", t), I("toggle", t)), r.onScroll != null && I("scroll", t), r.onScrollEnd != null && I("scrollend", t), r.onClick != null && (t.onclick = ta), t = !0) : t = !1, t || gu(e, !0);
	}
	function vu(e) {
		for (du = e.return; du;) switch (du.tag) {
			case 5:
			case 31:
			case 13:
				mu = !1;
				return;
			case 27:
			case 3:
				mu = !0;
				return;
			default: du = du.return;
		}
	}
	function yu(e) {
		if (e !== du) return !1;
		if (!T) return vu(e), T = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || ub(e.type, e.memoizedProps)), n = !n), n && fu && gu(e), vu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(o(317));
			fu = rx(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(o(317));
			fu = rx(e);
		} else t === 27 ? (t = fu, vb(e.type) ? (e = nx, nx = null, fu = e) : fu = t) : fu = du ? tx(e.stateNode.nextSibling) : null;
		return !0;
	}
	function bu() {
		fu = du = null, T = !1;
	}
	function xu() {
		var e = pu;
		return e !== null && (m2 === null ? m2 = e : m2.push.apply(m2, e), pu = null), e;
	}
	function Su(e) {
		pu === null ? pu = [e] : pu.push(e);
	}
	var Cu = a(null), wu = null, Tu = null;
	function Eu(e, t, n) {
		ot(Cu, t._currentValue), t._currentValue = n;
	}
	function ed(e) {
		e._currentValue = Cu.current, at(Cu);
	}
	function E(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function D(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var s = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, (c = a.alternate) !== null && (c.lanes |= n), E(a.return, n, e), r || (s = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if ((s = i.return) === null) throw Error(o(341));
				s.lanes |= n, (a = s.alternate) !== null && (a.lanes |= n), E(s, n, e), s = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, (s = i.alternate) !== null && (s.lanes |= n), E(i.return, n, e), s = i.child, s = s === null ? null : s.sibling) : s = i.child;
			if (s !== null) s.return = i;
			else for (s = i; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((i = s.sibling) !== null) {
					i.return = s.return, s = i;
					break;
				}
				s = s.return;
			}
			i = s;
		}
	}
	function td(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var s = i.alternate;
				if (s === null) throw Error(o(387));
				if ((s = s.memoizedProps) !== null) {
					var c = i.type;
					Ss(i.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === lt.current) {
				if ((s = i.alternate) === null) throw Error(o(387));
				s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [d5] : e.push(d5));
			}
			i = i.return;
		}
		return e !== null && D(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function nd(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Ss(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function rd(e) {
		wu = e, Tu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function id(e) {
		return od(wu, e);
	}
	function ad(e, t) {
		return wu === null && rd(e), od(e, t);
	}
	function od(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Tu === null) {
			if (e === null) throw Error(o(308));
			Tu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Tu = Tu.next = t;
		return n;
	}
	var sd = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, cd = it.unstable_scheduleCallback, ld = it.unstable_NormalPriority, ud = {
		$$typeof: fe,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function dd() {
		return {
			controller: new sd(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function fd(e) {
		e.refCount--, e.refCount === 0 && cd(ld, function() {
			e.controller.abort();
		});
	}
	function pd(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var md = null, hd = null, gd = 0, _d = 0, vd = null;
	function yd() {
		if (--gd === 0 && (md = null, hd !== null)) {
			vd !== null && (vd.status = "fulfilled");
			var e = hd;
			hd = null, _d = 0, vd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function bd(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var xd = C.S;
	C.S = function(e, t) {
		if (_2 = Et(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (hd === null) {
				var n = hd = [];
				gd = 0, _d = a6(), vd = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return gd++, t.then(yd, yd), t;
		}(e, t), md !== null) for (var n = y3; n !== null;) pd(n, md), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = y3; r !== null;) pd(r, n), r = r.next;
			if (_d !== 0) {
				(r = md) === null && (r = md = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		xd !== null && xd(e, t);
	};
	var Sd = a(null);
	function Cd() {
		var e = Sd.current;
		return e === null ? t2.pooledCache : e;
	}
	function wd(e, t) {
		t === null ? ot(Sd, Sd.current) : ot(Sd, t.pool);
	}
	function Td() {
		var e = Cd();
		return e === null ? null : {
			parent: ud._currentValue,
			pool: e
		};
	}
	var Ed = Error(o(460)), ef = Error(o(474)), tf = Error(o(542)), nf = { then: function() {} };
	function rf(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function af(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(ta, ta), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, lf(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
			default:
				if (typeof t.status == "string") t.then(ta, ta);
				else {
					if ((e = t2) !== null && 100 < e.shellSuspendCounter) throw Error(o(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, lf(e), e;
				}
				throw sf = t, Ed;
		}
	}
	function of(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (sf = e, Ed) : e;
		}
	}
	var sf = null;
	function cf() {
		if (sf === null) throw Error(o(459));
		var e = sf;
		return sf = null, e;
	}
	function lf(e) {
		if (e === Ed || e === tf) throw Error(o(483));
	}
	var uf = null, df = 0;
	function ff(e) {
		var t = df;
		return df += 1, uf === null && (uf = []), af(uf, e, t);
	}
	function pf(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function mf(e, t) {
		throw t.$$typeof === ae ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function hf(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = hl(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? yl(n, e.mode, r) : i(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === ce ? (e = d(e, t, n.props.children, r, n.key), pf(e, n), e) : (t = t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === _e && of(a) === t.type) ? i(t, n.props) : _l(n.type, n.key, n.props, null, e.mode, r), pf(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? xl(n, e.mode, r) : i(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, a) {
			return t = t === null || t.tag !== 7 ? vl(n, e.mode, r, a) : i(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = yl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case oe: return n = _l(t.type, t.key, t.props, null, e.mode, n), pf(n, t), n.return = e, n;
					case se: return t = xl(t, e.mode, n), t.return = e, t;
					case _e: return t = of(t), f(e, t, n);
				}
				if (Ee(t) || Ce(t)) return t = vl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ff(t), n);
				if (t.$$typeof === fe) return f(e, ad(e, t), n);
				mf(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case oe: return n.key === i ? l(e, t, n, r) : null;
					case se: return n.key === i ? u(e, t, n, r) : null;
					case _e: return n = of(n), p(e, t, n, r);
				}
				if (Ee(n) || Ce(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ff(n), r);
				if (n.$$typeof === fe) return p(e, t, ad(e, n), r);
				mf(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case oe: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case se: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case _e: return r = of(r), m(e, t, n, r, i);
				}
				if (Ee(r) || Ce(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ff(r), i);
				if (r.$$typeof === fe) return m(e, t, n, ad(t, r), i);
				mf(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === ce && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case oe:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === ce) {
										if (l.tag === 7) {
											n(c, l.sibling), d = i(l, u.props.children), pf(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === _e && of(g) === l.type) {
										n(c, l.sibling), d = i(l, u.props), pf(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === ce ? vl(u.props.children, c.mode, d, u.key) : _l(u.type, u.key, u.props, null, c.mode, d), pf(d, u), d.return = c, c = d;
						}
						return s(c);
					case se:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = i(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = xl(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case _e: return u = of(u), h(c, l, u, d);
				}
				if (Ee(u)) return function(i, o, s, c) {
					for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), T && ou(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
						return T && ou(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), T && ou(i, h), l;
				}(c, l, u, d);
				if (Ce(u)) {
					if (typeof (g = Ce(u)) != "function") throw Error(o(150));
					return u = g.call(u), function(i, s, c, l) {
						if (c == null) throw Error(o(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(i, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(i, h), s = a(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(i, h), T && ou(i, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(i, v.value, l)) !== null && (s = a(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return T && ou(i, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, i, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = a(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(i, e);
						}), T && ou(i, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, ff(u), d);
				if (u.$$typeof === fe) return h(c, l, ad(c, u), d);
				mf(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = i(l, u)) : (n(c, l), d = yl(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				df = 0;
				var i = h(e, t, n, r);
				return uf = null, i;
			} catch (t) {
				if (t === Ed || t === tf) throw t;
				var a = pl(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var gf = hf(!0), _f = hf(!1), vf = !1;
	function yf(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function bf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function xf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Sf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, M & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ul(e), ll(e, null, n), t;
		}
		return ol(e, r, t, n), ul(e);
	}
	function Cf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, er(e, n);
		}
	}
	function wf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Tf = !1;
	function Ef() {
		if (Tf) {
			var e = vd;
			if (e !== null) throw e;
		}
	}
	function ep(e, t, n, r) {
		Tf = !1;
		var i = e.updateQueue;
		vf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (P & f) === f : (r & f) === f) {
					f !== 0 && f === _d && (Tf = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = x({}, d, f);
								break e;
							case 2: vf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), c2 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function tp(e, t) {
		if (typeof e != "function") throw Error(o(191, e));
		e.call(t);
	}
	function np(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) tp(n[e], t);
	}
	var rp = a(null), ip = a(0);
	function ap(e, t) {
		e = o2, ot(ip, e), ot(rp, t), o2 = e | t.baseLanes;
	}
	function op() {
		ot(ip, o2), ot(rp, rp.current);
	}
	function sp() {
		o2 = ip.current, at(rp), at(ip);
	}
	var cp = a(null), lp = null;
	function up(e) {
		var t = e.alternate;
		ot(hp, hp.current & 1), ot(cp, e), lp === null && (t === null || rp.current !== null || t.memoizedState !== null) && (lp = e);
	}
	function dp(e) {
		ot(hp, hp.current), ot(cp, e), lp === null && (lp = e);
	}
	function fp(e) {
		e.tag === 22 ? (ot(hp, hp.current), ot(cp, e), lp === null && (lp = e)) : pp();
	}
	function pp() {
		ot(hp, hp.current), ot(cp, cp.current);
	}
	function mp(e) {
		at(cp), lp === e && (lp = null), at(hp);
	}
	var hp = a(0);
	function gp(e, t) {
		ot(cp, cp.current), ot(hp, t);
	}
	function _p(e) {
		at(hp), at(cp), lp === e && (lp = null);
	}
	function vp(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || T8(n) || E8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var yp = 0, O = null, bp = null, xp = null, Sp = !1, Cp = !1, wp = !1, Tp = 0, Ep = 0, em = null, tm = 0;
	function nm() {
		throw Error(o(321));
	}
	function rm(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ss(e[n], t[n])) return !1;
		return !0;
	}
	function im(e, t, n, r, i, a) {
		return yp = a, O = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? bg : xg, wp = !1, a = n(r, i), wp = !1, Cp && (a = om(t, n, r, i)), am(e), a;
	}
	function am(e) {
		C.H = yg;
		var t = bp !== null && bp.next !== null;
		if (yp = 0, xp = bp = O = null, Sp = !1, Ep = 0, em = null, t) throw Error(o(300));
		e === null || d_ || (e = e.dependencies) !== null && nd(e) && (d_ = !0);
	}
	function om(e, t, n, r) {
		O = e;
		var i = 0;
		do {
			if (Cp && (em = null), Ep = 0, Cp = !1, 25 <= i) throw Error(o(301));
			if (i += 1, xp = bp = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			C.H = Sg, a = t(n, r);
		} while (Cp);
		return a;
	}
	function sm() {
		var e = C.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? mm(t) : t, e = e.useState()[0], (bp === null ? null : bp.memoizedState) !== e && (O.flags |= 1024), t;
	}
	function cm() {
		var e = Tp !== 0;
		return Tp = 0, e;
	}
	function lm(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function um(e) {
		if (Sp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Sp = !1;
		}
		yp = 0, xp = bp = O = null, Cp = !1, Ep = Tp = 0, em = null;
	}
	function dm() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return xp === null ? O.memoizedState = xp = e : xp = xp.next = e, xp;
	}
	function fm() {
		if (bp === null) {
			var e = O.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = bp.next;
		var t = xp === null ? O.memoizedState : xp.next;
		if (t !== null) xp = t, bp = e;
		else {
			if (e === null) throw O.alternate === null ? Error(o(467)) : Error(o(310));
			bp = e, e = {
				memoizedState: bp.memoizedState,
				baseState: bp.baseState,
				baseQueue: bp.baseQueue,
				queue: bp.queue,
				next: null
			}, xp === null ? O.memoizedState = xp = e : xp = xp.next = e;
		}
		return xp;
	}
	function pm() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function mm(e) {
		var t = Ep;
		return Ep += 1, em === null && (em = []), e = af(em, e, t), t = O, (xp === null ? t.memoizedState : xp.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? bg : xg), e;
	}
	function hm(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return mm(e);
			if (e.$$typeof === xe) return;
			if (e.$$typeof === fe) return id(e);
		}
		throw Error(o(438, String(e)));
	}
	function gm(e) {
		var t = null, n = O.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = O.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = pm(), O.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ye;
		return t.index++, n;
	}
	function _m(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function vm(e) {
		return ym(fm(), bp, e);
	}
	function ym(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(o(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = a.next, a.next = s;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (yp & f) === f : (P & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === _d && (d = !0);
					else if ((yp & p) === p) {
						u = u.next, p === _d && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = a) : l = l.next = f, O.lanes |= p, c2 |= p;
					f = u.action, wp && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = a) : l = l.next = p, O.lanes |= f, c2 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = a : l.next = c, !Ss(a, e.memoizedState) && (d_ = !0, d && (n = vd) !== null)) throw n;
			e.memoizedState = a, e.baseState = s, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function bm(e) {
		var t = fm(), n = t.queue;
		if (n === null) throw Error(o(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				a = e(a, s.action), s = s.next;
			while (s !== i);
			Ss(a, t.memoizedState) || (d_ = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function xm(e, t, n) {
		var r = O, i = fm(), a = T;
		if (a) {
			if (n === void 0) throw Error(o(407));
			n = n();
		} else n = t();
		var s = !Ss((bp || i).memoizedState, n);
		if (s && (i.memoizedState = n, d_ = !0), i = i.queue, yh(wm.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || s || xp !== null && !!(xp.memoizedState.tag & 1), mh(e ? 9 : 8, { destroy: void 0 }, Cm.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, t2 === null) throw Error(o(349));
			a || yp & 127 || Sm(r, t, n);
		}
		return n;
	}
	function Sm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = O.updateQueue) === null ? (t = pm(), O.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function Cm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Tm(t) && Em(e);
	}
	function wm(e, t, n) {
		return n(function() {
			Tm(t) && Em(e);
		});
	}
	function Tm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ss(e, n);
		} catch {
			return !0;
		}
	}
	function Em(e) {
		var t = cl(e, 2);
		t !== null && l4(t, e, 2);
	}
	function eh(e) {
		var t = dm();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), wp) {
				dn(!0);
				try {
					n();
				} finally {
					dn(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: _m,
			lastRenderedState: e
		}, t;
	}
	function th(e, t, n, r) {
		return e.baseState = n, ym(e, bp, typeof r == "function" ? r : _m);
	}
	function nh(e, t, n, r, i) {
		if (gg(e)) throw Error(o(485));
		if ((e = t.action) !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			C.T === null ? a.isTransition = !1 : n(!0), r(a), (n = t.pending) === null ? (a.next = t.pending = a, rh(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function rh(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = C.T, o = {};
			o.types = a === null ? null : a.types, C.T = o;
			try {
				var s = n(i, r), c = C.S;
				c !== null && c(o, s), ih(e, t, s);
			} catch (n) {
				oh(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), C.T = a;
			}
		} else try {
			a = n(i, r), ih(e, t, a);
		} catch (n) {
			oh(e, t, n);
		}
	}
	function ih(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ah(e, t, n);
		}, function(n) {
			return oh(e, t, n);
		}) : ah(e, t, n);
	}
	function ah(e, t, n) {
		t.status = "fulfilled", t.value = n, sh(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, rh(e, n)));
	}
	function oh(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, sh(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function sh(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ch(e, t) {
		return t;
	}
	function lh(e, t) {
		if (T) {
			var n = t2.formState;
			if (n !== null) {
				e: {
					var r = O;
					if (T) {
						if (fu) {
							t: {
								for (var i = fu, a = mu; i.nodeType !== 8;) if (!a || (i = tx(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								fu = tx(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						gu(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = dm(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ch,
			lastRenderedState: t
		}, n.queue = r, n = pg.bind(null, O, r), r.dispatch = n, r = eh(!1), a = hg.bind(null, O, !1, r.queue), r = dm(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = nh.bind(null, O, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function uh(e) {
		return dh(fm(), bp, e);
	}
	function dh(e, t, n) {
		if (t = ym(e, t, ch)[0], e = vm(_m)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = mm(t);
		} catch (e) {
			throw e === Ed ? tf : e;
		}
		else r = t;
		t = fm();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (O.flags |= 2048, mh(9, { destroy: void 0 }, fh.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function fh(e, t) {
		e.action = t;
	}
	function ph(e) {
		var t = fm(), n = bp;
		if (n !== null) return dh(t, n, e);
		fm(), t = t.memoizedState, n = fm();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function mh(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = O.updateQueue) === null && (t = pm(), O.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function hh() {
		return fm().memoizedState;
	}
	function gh(e, t, n, r) {
		var i = dm();
		O.flags |= e, i.memoizedState = mh(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function _h(e, t, n, r) {
		var i = fm();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		bp !== null && r !== null && rm(r, bp.memoizedState.deps) ? i.memoizedState = mh(t, a, n, r) : (O.flags |= e, i.memoizedState = mh(1 | t, a, n, r));
	}
	function vh(e, t) {
		gh(8390656, 8, e, t);
	}
	function yh(e, t) {
		_h(2048, 8, e, t);
	}
	function bh(e) {
		var t = fm().memoizedState;
		return function(e) {
			O.flags |= 4;
			var t = O.updateQueue;
			if (t === null) t = pm(), O.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (M & 2) throw Error(o(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function xh(e, t) {
		return _h(4, 2, e, t);
	}
	function Sh(e, t) {
		return _h(4, 4, e, t);
	}
	function Ch(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function wh(e, t, n) {
		n = n == null ? null : n.concat([e]), _h(4, 4, Ch.bind(null, t, e), n);
	}
	function Th() {}
	function Eh(e, t) {
		var n = fm();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && rm(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function eg(e, t) {
		var n = fm();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && rm(t, r[1])) return r[0];
		if (r = e(), wp) {
			dn(!0);
			try {
				e();
			} finally {
				dn(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function tg(e, t, n) {
		return n === void 0 || yp & 0x40000000 && !(P & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = s4(), O.lanes |= e, c2 |= e, n);
	}
	function ng(e, t, n, r) {
		return Ss(n, t) ? n : rp.current === null ? !(yp & 106) || yp & 0x40000000 && !(P & 261930) ? (d_ = !0, e.memoizedState = n) : (e = s4(), O.lanes |= e, c2 |= e, t) : (e = tg(e, n, r), Ss(e, t) || (d_ = !0), e);
	}
	function rg(e, t, n, r, i) {
		var a = et.p;
		et.p = a !== 0 && 8 > a ? a : 8;
		var o = C.T, s = {};
		s.types = o === null ? null : o.types, C.T = s, hg(e, !1, t, n);
		try {
			var c = i(), l = C.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? mg(e, t, bd(c, r), o4(e)) : mg(e, t, r, o4(e));
		} catch (n) {
			mg(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, o4());
		} finally {
			et.p = a, o !== null && s.types !== null && (o.types = s.types), C.T = o;
		}
	}
	function ig() {}
	function ag(e, t, n, r) {
		if (e.tag !== 5) throw Error(o(476));
		rg(e, og(e).queue, t, tt, n === null ? ig : function() {
			return sg(e), n(r);
		});
	}
	function og(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: tt,
			baseState: tt,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _m,
				lastRenderedState: tt
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _m,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function sg(e) {
		var t = og(e);
		t.next === null && (t = e.alternate.memoizedState), mg(e, t.next.queue, {}, o4());
	}
	function cg() {
		return id(d5);
	}
	function lg() {
		return fm().memoizedState;
	}
	function ug() {
		return fm().memoizedState;
	}
	function dg(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = o4();
					e = xf(n);
					var r = Sf(t, e, n);
					r !== null && (l4(r, t, n), Cf(r, t, n)), t = { cache: dd() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function fg(e, t, n) {
		var r = o4();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gg(e) ? _g(t, n) : (n = sl(e, t, n, r)) !== null && (l4(n, e, r), vg(n, t, r));
	}
	function pg(e, t, n) {
		mg(e, t, n, o4());
	}
	function mg(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (gg(e)) _g(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ss(s, o)) return ol(e, t, i, 0), t2 === null && al(), !1;
			} catch {}
			if ((n = sl(e, t, i, r)) !== null) return l4(n, e, r), vg(n, t, r), !0;
		}
		return !1;
	}
	function hg(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: a6(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gg(e)) {
			if (t) throw Error(o(479));
		} else (t = sl(e, n, r, 2)) !== null && l4(t, e, 2);
	}
	function gg(e) {
		var t = e.alternate;
		return e === O || t !== null && t === O;
	}
	function _g(e, t) {
		Cp = Sp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function vg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, er(e, n);
		}
	}
	var yg = {
		readContext: id,
		use: hm,
		useCallback: nm,
		useContext: nm,
		useEffect: nm,
		useImperativeHandle: nm,
		useLayoutEffect: nm,
		useInsertionEffect: nm,
		useMemo: nm,
		useReducer: nm,
		useRef: nm,
		useState: nm,
		useDebugValue: nm,
		useDeferredValue: nm,
		useTransition: nm,
		useSyncExternalStore: nm,
		useId: nm,
		useHostTransitionStatus: nm,
		useFormState: nm,
		useActionState: nm,
		useOptimistic: nm,
		useMemoCache: nm,
		useCacheRefresh: nm,
		useEffectEvent: nm
	}, bg = {
		readContext: id,
		use: hm,
		useCallback: function(e, t) {
			return dm().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: id,
		useEffect: vh,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), gh(4194308, 4, Ch.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return gh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			gh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = dm();
			t = t === void 0 ? null : t;
			var r = e();
			if (wp) {
				dn(!0);
				try {
					e();
				} finally {
					dn(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = dm();
			if (n !== void 0) {
				var i = n(t);
				if (wp) {
					dn(!0);
					try {
						n(t);
					} finally {
						dn(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = fg.bind(null, O, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = dm();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = eh(e);
			var t = e.queue, n = pg.bind(null, O, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Th,
		useDeferredValue: function(e, t) {
			return tg(dm(), e, t);
		},
		useTransition: function() {
			var e = eh(!1);
			return e = rg.bind(null, O, e.queue, !0, !1), dm().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = O, i = dm();
			if (T) {
				if (n === void 0) throw Error(o(407));
				n = n();
			} else {
				if (n = t(), t2 === null) throw Error(o(349));
				P & 127 || Sm(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, vh(wm.bind(null, r, a, e), [e]), r.flags |= 2048, mh(9, { destroy: void 0 }, Cm.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = dm(), t = t2.identifierPrefix;
			if (T) {
				var n = au, r = iu;
				n = (r & ~(1 << 32 - fn(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Tp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = tm++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: cg,
		useFormState: lh,
		useActionState: lh,
		useOptimistic: function(e) {
			var t = dm();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = hg.bind(null, O, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: gm,
		useCacheRefresh: function() {
			return dm().memoizedState = dg.bind(null, O);
		},
		useEffectEvent: function(e) {
			var t = dm(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (M & 2) throw Error(o(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, xg = {
		readContext: id,
		use: hm,
		useCallback: Eh,
		useContext: id,
		useEffect: yh,
		useImperativeHandle: wh,
		useInsertionEffect: xh,
		useLayoutEffect: Sh,
		useMemo: eg,
		useReducer: vm,
		useRef: hh,
		useState: function() {
			return vm(_m);
		},
		useDebugValue: Th,
		useDeferredValue: function(e, t) {
			return ng(fm(), bp.memoizedState, e, t);
		},
		useTransition: function() {
			var e = vm(_m)[0], t = fm().memoizedState;
			return [typeof e == "boolean" ? e : mm(e), t];
		},
		useSyncExternalStore: xm,
		useId: lg,
		useHostTransitionStatus: cg,
		useFormState: uh,
		useActionState: uh,
		useOptimistic: function(e, t) {
			return th(fm(), bp, e, t);
		},
		useMemoCache: gm,
		useCacheRefresh: ug,
		useEffectEvent: bh
	}, Sg = {
		readContext: id,
		use: hm,
		useCallback: Eh,
		useContext: id,
		useEffect: yh,
		useImperativeHandle: wh,
		useInsertionEffect: xh,
		useLayoutEffect: Sh,
		useMemo: eg,
		useReducer: bm,
		useRef: hh,
		useState: function() {
			return bm(_m);
		},
		useDebugValue: Th,
		useDeferredValue: function(e, t) {
			var n = fm();
			return bp === null ? tg(n, e, t) : ng(n, bp.memoizedState, e, t);
		},
		useTransition: function() {
			var e = bm(_m)[0], t = fm().memoizedState;
			return [typeof e == "boolean" ? e : mm(e), t];
		},
		useSyncExternalStore: xm,
		useId: lg,
		useHostTransitionStatus: cg,
		useFormState: ph,
		useActionState: ph,
		useOptimistic: function(e, t) {
			var n = fm();
			return bp === null ? (n.baseState = e, [e, n.queue.dispatch]) : th(n, bp, e, t);
		},
		useMemoCache: gm,
		useCacheRefresh: ug,
		useEffectEvent: bh
	};
	function Cg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : x({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var wg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = o4(), i = xf(r);
			i.payload = t, n != null && (i.callback = n), (t = Sf(e, i, r)) !== null && (l4(t, e, r), Cf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = o4(), i = xf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = Sf(e, i, r)) !== null && (l4(t, e, r), Cf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = o4(), r = xf(n);
			r.tag = 2, t != null && (r.callback = t), (t = Sf(e, r, n)) !== null && (l4(t, e, n), Cf(t, e, n));
		}
	};
	function Tg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Cs(n, r) || !Cs(i, a) : !0;
	}
	function Eg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && wg.enqueueReplaceState(t, t.state, null);
	}
	function e_(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = x({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function t_(e) {
		tl(e);
	}
	function n_(e) {
		console.error(e);
	}
	function r_(e) {
		tl(e);
	}
	function i_(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function a_(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function o_(e, t, n) {
		return n = xf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			i_(e, t);
		}, n;
	}
	function s_(e) {
		return e = xf(e), e.tag = 3, e;
	}
	function c_(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				a_(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			a_(t, n, r), typeof i != "function" && (b2 === null ? b2 = /* @__PURE__ */ new Set([this]) : b2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function l_(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && td(t, n, i, !0), (n = cp.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return lp === null ? x4() : n.alternate === null && s2 === 0 && (s2 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === nf ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), m3(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === nf ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), m3(e, r, i)), !1;
				}
				throw Error(o(435, n.tag));
			}
			return m3(e, r, i), x4(), !1;
		}
		if (T) return (t = cp.current) === null ? (r !== hu && (t = Error(o(423), { cause: r }), Su(Cl(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Cl(r, n), i = o_(e.stateNode, r, i), wf(e, i), s2 !== 4 && (s2 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== hu && (e = Error(o(422), { cause: r }), Su(Cl(e, n)))), !1;
		var a = Error(o(520), { cause: r });
		if (a = Cl(a, n), p2 === null ? p2 = [a] : p2.push(a), s2 !== 4 && (s2 = 2), t === null) return !0;
		r = Cl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = o_(n.stateNode, r, e), wf(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (b2 === null || !b2.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = s_(i), c_(i, e, n, r), wf(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var u_ = Error(o(461)), d_ = !1;
	function f_(e, t, n, r) {
		t.child = e === null ? _f(t, null, n, r) : gf(t, e.child, n, r);
	}
	function p_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return rd(t), r = im(e, t, n, o, a, i), s = cm(), e !== null && !d_ ? (lm(e, t, i), p1(e, t, i)) : (T && s && cu(t), t.flags |= 1, f_(e, t, r, i), t.child);
	}
	function m_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ml(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, h_(e, t, a, r, i)) : (e = _l(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !m1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Cs : n, n(o, r) && e.ref === t.ref) return p1(e, t, i);
		}
		return t.flags |= 1, e = hl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function h_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Cs(a, r) && e.ref === t.ref) {
				if (d_ = !1, t.pendingProps = r = a, m1(e, i)) e.flags & 131072 && (d_ = !0);
				else return t.lanes = e.lanes, p1(e, t, i);
			}
		}
		return C_(e, t, n, r, i);
	}
	function g_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return v_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && wd(t, a === null ? null : a.cachePool), a === null ? op() : ap(t, a), fp(t);
			else return r = t.lanes = 536870912, v_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && wd(t, null), op(), pp()) : (wd(t, a.cachePool), ap(t, a), pp(), t.memoizedState = null);
		return f_(e, t, i, n), t.child;
	}
	function __(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function v_(e, t, n, r, i) {
		var a = Cd();
		return a = a === null ? null : {
			parent: ud._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && wd(t, null), op(), fp(t), e !== null && td(e, t, r, !0), t.childLanes = i, null;
	}
	function y_(e, t) {
		return t = a1({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function b_(e, t, n) {
		return gf(t, e.child, null, n), e = y_(t, t.pendingProps), e.flags |= 2, mp(t), t.memoizedState = null, e;
	}
	function x_(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (T) {
				if (r.mode === "hidden") return e = y_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, __(null, e);
				if (dp(t), (e = fu) ? (e = w8(e, mu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ru === null ? null : {
						id: iu,
						overflow: au
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = bl(e), n.return = t, t.child = n, du = t, fu = null)) : e = null, e === null) throw gu(t);
				return t.lanes = 536870912, null;
			}
			return y_(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var s = a.dehydrated;
			if (dp(t), i) {
				if (t.flags & 256) t.flags &= -257, t = b_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(o(558));
			} else if (d_ || td(e, t, n, !1), i = (n & e.childLanes) !== 0, d_ || i) {
				if (rp.current === null) {
					if ((r = t2) !== null && (s = tr(r, n)) !== 0 && s !== a.retryLane) throw a.retryLane = s, cl(e, s), l4(r, e, s), u_;
					x4();
				}
				t = b_(e, t, n);
			} else e = a.treeContext, fu = tx(s.nextSibling), du = t, T = !0, pu = null, mu = !1, e !== null && uu(t, e), t = y_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = hl(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function S_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(o(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function C_(e, t, n, r, i) {
		return rd(t), n = im(e, t, n, r, void 0, i), r = cm(), e !== null && !d_ ? (lm(e, t, i), p1(e, t, i)) : (T && r && cu(t), t.flags |= 1, f_(e, t, n, i), t.child);
	}
	function w_(e, t, n, r, i, a) {
		return rd(t), t.updateQueue = null, n = om(t, r, n, i), am(e), r = cm(), e !== null && !d_ ? (lm(e, t, a), p1(e, t, a)) : (T && r && cu(t), t.flags |= 1, f_(e, t, n, a), t.child);
	}
	function T_(e, t, n, r, i) {
		if (rd(t), t.stateNode === null) {
			var a = dl, o = n.contextType;
			typeof o == "object" && o && (a = id(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = wg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, yf(t), o = n.contextType, a.context = typeof o == "object" && o ? id(o) : dl, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (Cg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && wg.enqueueReplaceState(a, a.state, null), ep(t, r, a, i), Ef(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = e_(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = dl, typeof u == "object" && u && (o = id(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Eg(t, a, r, o), vf = !1;
			var f = t.memoizedState;
			a.state = f, ep(t, r, a, i), Ef(), l = t.memoizedState, s || f !== l || vf ? (typeof d == "function" && (Cg(t, n, d, r), l = t.memoizedState), (c = vf || Tg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, bf(e, t), o = t.memoizedProps, u = e_(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = dl, typeof l == "object" && l && (c = id(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Eg(t, a, r, c), vf = !1, f = t.memoizedState, a.state = f, ep(t, r, a, i), Ef();
			var p = t.memoizedState;
			o !== d || f !== p || vf || e !== null && e.dependencies !== null && nd(e.dependencies) ? (typeof s == "function" && (Cg(t, n, s, r), p = t.memoizedState), (u = vf || Tg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && nd(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, S_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = gf(t, e.child, null, i), t.child = gf(t, null, n, i)) : f_(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = p1(e, t, i), e;
	}
	function E_(e, t, n, r) {
		return bu(), t.flags |= 256, f_(e, t, n, r), t.child;
	}
	var e1 = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function t1(e) {
		return {
			baseLanes: e,
			cachePool: Td()
		};
	}
	function n1(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= d2), e;
	}
	function r1(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), s;
		if ((s = a) || (s = e !== null && e.memoizedState === null ? !1 : !!(hp.current & 2)), s && (i = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (T) {
				if (i ? up(t) : pp(), (e = fu) ? (e = w8(e, mu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ru === null ? null : {
						id: iu,
						overflow: au
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = bl(e), n.return = t, t.child = n, du = t, fu = null)) : e = null, e === null) throw gu(t);
				return t.lanes = E8(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (pp(), i = t.mode, a = a1({
				mode: "hidden",
				children: a
			}, i), r = vl(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = t1(n), r.childLanes = n1(e, s, n), t.memoizedState = e1, __(null, r)) : (up(t), i1(t, a));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, i, a, s, c) {
				if (n) return t.flags & 256 ? (up(t), t.flags &= -257, o1(e, t, c)) : t.memoizedState === null ? (pp(), a = i.fallback, s = t.mode, i = a1({
					mode: "visible",
					children: i.children
				}, s), a = vl(a, s, c, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, gf(t, e.child, null, c), i = t.child, i.memoizedState = t1(c), i.childLanes = n1(e, r, c), t.memoizedState = e1, __(null, i)) : (pp(), t.child = e.child, t.flags |= 128, null);
				if (up(t), E8(a)) {
					if (r = a.nextSibling && a.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (i = Error(o(419)), i.stack = "", i.digest = r, Su({
						value: i,
						source: null,
						stack: null
					})), o1(e, t, c);
				}
				if (d_ || td(e, t, c, !1), r = (c & e.childLanes) !== 0, d_ || r) {
					if (rp.current !== null) return o1(e, t, c);
					if ((r = t2) !== null && (i = tr(r, c)) !== 0 && i !== s.retryLane) throw s.retryLane = i, cl(e, i), l4(r, e, i), u_;
					return T8(a) || x4(), o1(e, t, c);
				}
				return T8(a) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, fu = tx(a.nextSibling), du = t, T = !0, pu = null, mu = !1, e !== null && uu(t, e), t = i1(t, i.children), t.flags |= 0x8001000, t);
			}(e, t, a, s, r, l, c, n);
		}
		return i ? (pp(), i = r.fallback, a = t.mode, c = e.child, l = c.sibling, r = hl(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (i = vl(i, a, n, null), i.flags |= 2) : i = hl(l, i), i.return = t, r.return = t, r.sibling = i, t.child = r, __(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = t1(n) : ((a = i.cachePool) === null ? a = Td() : (c = ud._currentValue, a = a.parent === c ? a : {
			parent: c,
			pool: c
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = n1(e, s, n), t.memoizedState = e1, __(e.child, r)) : (up(t), n = e.child, e = n.sibling, n = hl(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function i1(e, t) {
		return t = a1({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function a1(e, t) {
		return e = pl(22, e, null, t), e.lanes = 0, e;
	}
	function o1(e, t, n) {
		return gf(t, e.child, null, n), e = i1(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function s1(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), E(e.return, t, n);
	}
	function c1(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && vp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function l1(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function u1(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function d1(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = hp.current;
		if (t.flags & 128) return gp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, gp(t, o), i === "backwards" && e !== null ? (u1(e), f_(e, t, r, n), u1(e)) : f_(e, t, r, n), r = T ? eu : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && s1(e, n, t);
			else if (e.tag === 19) s1(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = c1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, u1(t)), l1(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && vp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				l1(t, !0, n, null, a, r);
				break;
			case "together":
				l1(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = c1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), l1(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function f1(e, t, n) {
		var r = t.pendingProps;
		return Eu(t, t.type, r.value), f_(e, t, r.children, n), t.child;
	}
	function p1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), c2 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (td(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(o(153));
		if (t.child !== null) {
			for (e = t.child, n = hl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = hl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function m1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && nd(e));
	}
	function h1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) d_ = !0;
			else {
				if (!m1(e, n) && !(t.flags & 128)) return d_ = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							ut(t, t.stateNode.containerInfo), Eu(t, ud, e.memoizedState.cache), bu();
							break;
						case 27:
						case 5:
							ft(t);
							break;
						case 4:
							ut(t, t.stateNode.containerInfo);
							break;
						case 10:
							Eu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, dp(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return up(t), t.flags |= 128, null;
								r = td(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? r1(e, t, n) : (up(t), (e = p1(e, t, n)) === null ? null : e.sibling);
							}
							up(t);
							break;
						case 19:
							if (t.flags & 128) return d1(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (td(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return d1(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), gp(t, hp.current), r) break;
							return null;
						case 22: return t.lanes = 0, g_(e, t, n, t.pendingProps);
						case 24: Eu(t, ud, e.memoizedState.cache);
					}
					return p1(e, t, n);
				}(e, t, n);
				d_ = !!(e.flags & 131072);
			}
		} else d_ = !1, T && t.flags & 1048576 && su(t, eu, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = of(t.elementType), t.type = e, typeof e == "function") ml(e) ? (r = e_(e, r), t.tag = 1, t = T_(null, t, e, r, n)) : (t.tag = 0, t = C_(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === pe) {
								t.tag = 11, t = p_(null, t, e, r, n);
								break e;
							}
							if (i === ge) {
								t.tag = 14, t = m_(null, t, e, r, n);
								break e;
							}
							if (i === fe) {
								t.tag = 10, t.type = e, t = f1(null, t, n);
								break e;
							}
						}
						throw t = Te(e) || e, Error(o(306, t, ""));
					}
				}
				return t;
			case 0: return C_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = e_(r, t.pendingProps), T_(e, t, r, i, n);
			case 3:
				e: {
					if (ut(t, t.stateNode.containerInfo), e === null) throw Error(o(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, bf(e, t), ep(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Eu(t, ud, r), r !== a.cache && D(t, [ud], n, !0), Ef(), r = s.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = E_(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = Cl(Error(o(424)), t), Su(i), t = E_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, fu = tx(e.firstChild), du = t, T = !0, pu = null, mu = !0, n = _f(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (bu(), r === i) {
							t = p1(e, t, n);
							break e;
						}
						f_(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return S_(e, t), e === null ? (n = fx(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : T || (t.stateNode = lb(t.type, t.pendingProps, w.current, t)) : t.memoizedState = fx(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ft(t), e === null && T && (r = t.stateNode = ax(t.type, t.pendingProps, w.current), du = t, mu = !0, i = fu, vb(t.type) ? (nx = i, fu = tx(r.firstChild)) : fu = i), f_(e, t, t.pendingProps.children, n), S_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && T && ((i = r = fu) && ((r = S8(r, t.type, t.pendingProps, mu)) === null ? i = !1 : (t.stateNode = r, du = t, fu = tx(r.firstChild), mu = !1, i = !0)), i || gu(t)), ft(t), i = t.type, a = t.pendingProps, s = e === null ? null : e.memoizedProps, r = a.children, ub(i, a) ? r = null : s !== null && ub(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = im(e, t, sm, null, null, n), d5._currentValue = i), S_(e, t), f_(e, t, r, n), t.child;
			case 6: return e === null && T && ((e = n = fu) && ((n = C8(n, t.pendingProps, mu)) === null ? e = !1 : (t.stateNode = n, du = t, fu = null, e = !0)), e || gu(t)), null;
			case 13: return r1(e, t, n);
			case 4: return ut(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = gf(t, null, r, n) : f_(e, t, r, n), t.child;
			case 11: return p_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, S_(e, t), f_(e, t, r, n), t.child;
			case 8:
			case 12: return f_(e, t, t.pendingProps.children, n), t.child;
			case 10: return f1(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, rd(t), i = id(i), r = r(i), t.flags |= 1, f_(e, t, r, n), t.child;
			case 14: return m_(e, t, t.type, t.pendingProps, n);
			case 15: return h_(e, t, t.type, t.pendingProps, n);
			case 19: return d1(e, t, n);
			case 31: return x_(e, t, n);
			case 22: return g_(e, t, n, t.pendingProps);
			case 24: return rd(t), r = id(ud), e === null ? ((i = Cd()) === null && (i = t2, a = dd(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, yf(t), Eu(t, ud, i)) : ((e.lanes & n) !== 0 && (bf(e, t), ep(t, null, null, n), Ef()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Eu(t, ud, r), r !== i.cache && D(t, [ud], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Eu(t, ud, r))), f_(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : T && cu(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : S_(e, t), f_(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(o(156, t.tag));
	}
	function g1(e) {
		e.flags |= 4;
	}
	function _1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Ex(t, r) : Ex(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (v4()) e.flags |= 8192;
				else throw sf = nf, ef;
			}
		} else e.flags &= -16777217;
	}
	function v1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !e5(t)) {
			if (v4()) e.flags |= 8192;
			else throw sf = nf, ef;
		}
	}
	function y1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Cn(), e.lanes |= t, f2 |= t);
	}
	function b1(e, t) {
		if (!T) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function k(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function x1(e, t, n) {
		var r = t.pendingProps;
		switch (lu(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return k(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ed(ud), dt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (yu(t) ? g1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, xu())), k(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (g1(t), a === null ? (k(t), _1(t, i, null, r, n)) : (k(t), v1(t, a))) : a ? a === e.memoizedState ? (k(t), t.flags &= -16777217) : (g1(t), k(t), v1(t, a)) : ((e = e.memoizedProps) !== r && g1(t), k(t), _1(t, i, e, r, n)), null;
			case 27:
				if (pt(t), n = w.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && g1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(o(166));
						return k(t), t.subtreeFlags &= -33554433, null;
					}
					e = st.current, yu(t) ? _u(t, e) : (e = ax(i, r, n), t.stateNode = e, g1(t));
				}
				return k(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (pt(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && g1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(o(166));
						return k(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = st.current, yu(t)) _u(t, a);
					else {
						var s = ob(w.current);
						switch (a) {
							case 1:
								a = s.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = s.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = s.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? s.createElement(i, { is: r.is }) : s.createElement(i);
							}
						}
						a[sr] = t, a[cr] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) a.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = a, eb(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && g1(t);
					}
				}
				return k(t), t.subtreeFlags &= -33554433, _1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && g1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
					if (e = w.current, yu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (i = du) !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[sr] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || w6(e.nodeValue, n))) || gu(t, !0);
					} else e = ob(e).createTextNode(r), e[sr] = t, t.stateNode = e;
				}
				return k(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = yu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(o(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(o(557));
							e[sr] = t;
						} else bu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						k(t), e = !1;
					} else n = xu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (mp(t), t) : (mp(t), null);
					if (t.flags & 128) throw Error(o(558));
				}
				return k(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = yu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(o(318));
							if (i = t.memoizedState, !(i = i === null ? null : i.dehydrated)) throw Error(o(317));
							i[sr] = t;
						} else bu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						k(t), i = !1;
					} else i = xu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (mp(t), t) : (mp(t), null);
				}
				return mp(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), y1(t, t.updateQueue), k(t), null);
			case 4: return dt(), e === null && m6(t.stateNode.containerInfo), t.flags |= 67108864, k(t), null;
			case 10: return ed(t.type), k(t), null;
			case 19:
				if (_p(t), (r = t.memoizedState) === null) return k(t), null;
				if (i = !!(t.flags & 128), (a = r.rendering) === null) {
					if (i) b1(r, !1);
					else {
						if (s2 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((a = vp(e)) !== null) {
								for (t.flags |= 128, b1(r, !1), e = a.updateQueue, t.updateQueue = e, y1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) gl(n, e), n = n.sibling;
								return gp(t, hp.current & 1 | 2), T && ou(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Et() > v2 && (t.flags |= 128, i = !0, b1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if ((e = vp(a)) !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, y1(t, e), b1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !T) return k(t), null;
						} else 2 * Et() - r.renderingStartTime > v2 && n !== 536870912 && (t.flags |= 128, i = !0, b1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : ((e = r.last) === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Et(), e.sibling = null, a = hp.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || T ? gp(t, a) : (n = a, ot(cp, t), ot(hp, n), lp === null && (lp = t)), T && ou(t, r.treeForkCount), e;
				}
				return k(t), null;
			case 22:
			case 23: return mp(t), sp(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (k(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : k(t), (n = t.updateQueue) !== null && y1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && at(Sd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ed(ud), k(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, k(t), null;
		}
		throw Error(o(156, t.tag));
	}
	function S1(e, t) {
		switch (lu(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ed(ud), dt(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return pt(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (mp(t), t.alternate === null) throw Error(o(340));
					bu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (mp(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(o(340));
					bu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return _p(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return dt(), null;
			case 10: return ed(t.type), null;
			case 22:
			case 23: return mp(t), sp(), e !== null && at(Sd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ed(ud), null;
			default: return null;
		}
	}
	function C1(e, t) {
		switch (lu(t), t.tag) {
			case 3:
				ed(ud), dt();
				break;
			case 26:
			case 27:
			case 5:
				pt(t);
				break;
			case 4:
				dt();
				break;
			case 31:
				t.memoizedState !== null && mp(t);
				break;
			case 13:
				mp(t);
				break;
			case 19:
				_p(t);
				break;
			case 10:
				ed(t.type);
				break;
			case 22:
			case 23:
				mp(t), sp(), e !== null && at(Sd);
				break;
			case 24: ed(ud);
		}
	}
	function w1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			p3(t, t.return, e);
		}
	}
	function T1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								p3(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			p3(t, t.return, e);
		}
	}
	function E1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				np(t, n);
			} catch (t) {
				p3(e, e.return, t);
			}
		}
	}
	function e0(e, t, n) {
		n.props = e_(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			p3(e, t, n);
		}
	}
	function t0(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = Tc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = n8(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new r8(e);
							m(e.child, !1, _8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			p3(e, t, n);
		}
	}
	function n0(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				p3(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				p3(e, t, n);
			}
			else n.current = null;
		}
	}
	function r0(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) y8(e.stateNode, t[n]);
	}
	function i0(e) {
		for (var t = e.return; t !== null && (s0(t) && y8(e.stateNode, t.stateNode), !o0(t));) t = t.return;
	}
	function a0(e) {
		for (var t = e.return; t !== null && (s0(t) && b8(e.stateNode, t.stateNode), !o0(t));) t = t.return;
	}
	function o0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function s0(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function c0(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			p3(e, e.return, t);
		}
	}
	function l0(e, t, n) {
		try {
			var r = e.stateNode;
			nb(r, e.type, n, t), r[cr] = t;
		} catch (t) {
			p3(e, e.return, t);
		}
	}
	function u0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && vb(e.type) || e.tag === 4;
	}
	function d0(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || u0(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && vb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function f0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = ta)), r0(e, r), ri = !0;
		else if (i !== 4 && (i === 27 && (r0(e, r), r = null, vb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (f0(e, t, n, r), e = e.sibling; e !== null;) f0(e, t, n, r), e = e.sibling;
	}
	function p0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), r0(e, r), ri = !0;
		else if (i !== 4 && (i === 27 && (r0(e, r), r = null, vb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (p0(e, t, n, r), e = e.sibling; e !== null;) p0(e, t, n, r), e = e.sibling;
	}
	function m0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			eb(t, r, n), t[sr] = e, t[cr] = n;
		} catch (t) {
			p3(e, e.return, t);
		}
	}
	var h0 = !1, g0 = null;
	function _0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (h0 = !0);
	}
	var v0 = null;
	function y0() {
		var e = v0;
		return v0 = null, e;
	}
	var b0 = 0;
	function x0(e, t, n, r, i) {
		return b0 = 0, S0(e.child, t, n, r, i);
	}
	function S0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = wb(o);
					r.push(s), s.view && (a = !0);
				} else a || wb(o).view && (a = !0);
				h0 = !0, xb(o, b0 === 0 ? t : t + "_" + b0, n), b0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || S0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function C0(e, t) {
		for (; e !== null;) e.tag === 5 ? Sb(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || C0(e.child, t), e = e.sibling;
	}
	function w0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (w0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(o(544));
				var n = t.name;
				(t = el(t.default, t.share)) !== "none" && (x0(e, n, t, null, !1) || C0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function T0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Tc(r, n), a = el(r.default, n.paired ? r.share : r.enter);
			a === "none" ? w0(e) : x0(e, i, a, null, !1) ? (w0(e), n.paired || t || c4(e, r.onEnter)) : C0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) T0(e, t), e = e.sibling;
		else w0(e);
	}
	function E0(e) {
		if (g0 !== null && g0.size !== 0) {
			var t = g0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = el(n.default, n.share);
								if (a !== "none" && (x0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, c4(e, n.onShare)) : C0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					E0(e);
				}
				e = e.sibling;
			}
		}
	}
	function ev(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Tc(t, e.stateNode), r = g0 === null ? void 0 : g0.get(n), i = el(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (x0(e, n, i, null, !1) ? r === void 0 ? c4(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, g0.delete(n), c4(e, t.onShare)) : C0(e.child, !1)), g0 !== null && E0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) ev(e), e = e.sibling;
		else g0 !== null && E0(e);
	}
	function tv(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Tc(t, e.stateNode);
				t = el(t.default, t.update), e.flags &= -5, t !== "none" && x0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && tv(e);
			e = e.sibling;
		}
	}
	function nv(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, C0(e.child, !1));
				}
				nv(e);
			}
			e = e.sibling;
		}
	}
	function rv(e) {
		if (e.tag === 30) e.stateNode.paired = null, C0(e.child, !1), nv(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) rv(e), e = e.sibling;
		else nv(e);
	}
	function iv(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? C0(e.child, !1) : e.subtreeFlags & 33554432 && iv(e), e = e.sibling;
	}
	function av(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && b0 < a.length) {
					var l = a[b0], u = wb(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && xb(c, b0 === 0 ? n : n + "_" + b0, i), s && e.flags & 4 || (v0 === null && (v0 = []), v0.push(c, b0 === 0 ? r : r + "_" + b0, t.memoizedProps)), b0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : av(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ov(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Tc(n, r), a = el(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Tb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				b0 = 0, i = av(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || c4(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ov(e, t);
			e = e.sibling;
		}
	}
	var sv = !1, A = !1, cv = !1, lv = !1, uv = typeof WeakSet == "function" ? WeakSet : Set, dv = null, fv = !1, pv = !1, mv = !1, hv = !1;
	function gv(e, t, n) {
		if (e = e.containerInfo, ib = b5, e = tc(e), nc(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (ab = {
			focusedElem: e,
			selectionRange: r
		}, b5 = !1, n = (n & 335544064) === n, dv = t, t = n ? 9270 : 1024; dv !== null;) {
			if (e = dv, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && ev(r[a]);
			if (e.alternate === null && e.flags & 2) n && _0(e), _v(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && ev(r), _v(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && _0(e), _v(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, dv = r) : (n && tv(e), _v(n));
			}
		}
		g0 = null;
	}
	function _v(e) {
		for (; dv !== null;) {
			var t = dv, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var s = e_(t.type, i);
							n = a.getSnapshotBeforeUpdate(s, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							p3(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) x8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								x8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Tc(r.memoizedProps, r.stateNode), i = t.memoizedProps, (i = el(i.default, i.update)) !== "none" && x0(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(o(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, dv = r;
				break;
			}
			dv = t.return;
		}
	}
	function vv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				uy(e, n), r & 4 && w1(5, n);
				break;
			case 1:
				if (uy(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						p3(n, n.return, e);
					}
					else {
						var i = e_(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							p3(n, n.return, e);
						}
					}
				}
				r & 64 && E1(n), r & 512 && t0(n, n.return);
				break;
			case 3:
				if (uy(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						np(e, t);
					} catch (e) {
						p3(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && m0(n);
			case 26:
			case 5:
				uy(e, n), t === null && r & 4 && c0(n), r & 512 && t0(n, n.return);
				break;
			case 12:
				uy(e, n);
				break;
			case 31:
				uy(e, n), r & 4 && ey(e, n);
				break;
			case 13:
				uy(e, n), r & 4 && ty(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = _3.bind(null, n), ex(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || sv)) {
					var a = t !== null && t.memoizedState !== null || A;
					t = sv, i = A, sv = r, (A = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), fy(e, n, r)) : uy(e, n), sv = t, A = i;
				}
				break;
			case 30:
				uy(e, n), r & 512 && t0(n, n.return);
				break;
			case 7: r & 512 && t0(n, n.return);
			default: uy(e, n);
		}
	}
	function yv(e, t) {
		for (e = e.child; e !== null;) bv(e, t), e = e.sibling;
	}
	function bv(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					p3(e, e.return, t);
				}
				xv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, ri = !0;
				} catch (t) {
					p3(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? bb(s, !0) : bb(e.stateNode, !1);
				} catch (t) {
					p3(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && yv(e, t);
				break;
			default: yv(e, t);
		}
	}
	function xv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						bv(n, r);
						break e;
					case 22:
						n.memoizedState === null && xv(n, r);
						break e;
					default: xv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function Sv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, Sv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && gr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var Cv = null, wv = !1;
	function Tv(e, t, n) {
		for (n = n.child; n !== null;) Ev(e, t, n), n = n.sibling;
	}
	function Ev(e, t, n) {
		if (un && typeof un.onCommitFiberUnmount == "function") try {
			un.onCommitFiberUnmount(ln, n);
		} catch {}
		switch (n.tag) {
			case 26:
				A || n0(n, t), Tv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !A && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				A || n0(n, t), a0(n);
				var r = Cv, i = wv;
				vb(n.type) && (Cv = n.stateNode, wv = !1), Tv(e, t, n), ox(n.stateNode, n.type, n.memoizedProps), Cv = r, wv = i;
				break;
			case 5: A || n0(n, t), a0(n);
			case 6:
				if (n.tag === 6 && a0(n), r = Cv, i = wv, Cv = null, Tv(e, t, n), Cv = r, wv = i, Cv !== null) {
					if (wv) try {
						(Cv.nodeType === 9 ? Cv.body : Cv.nodeName === "HTML" ? Cv.ownerDocument.body : Cv).removeChild(n.stateNode), ri = !0;
					} catch (e) {
						p3(n, t, e);
					}
					else try {
						Cv.removeChild(n.stateNode), ri = !0;
					} catch (e) {
						p3(n, t, e);
					}
				}
				break;
			case 18:
				Cv !== null && (wv ? (e = Cv, yb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), v7(e)) : yb(Cv, n.stateNode));
				break;
			case 4:
				r = Cv, i = wv, Cv = n.stateNode.containerInfo, wv = !0, Tv(e, t, n), Cv = r, wv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				T1(2, n, t), A || T1(4, n, t), Tv(e, t, n);
				break;
			case 1:
				A || (n0(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && e0(n, t, r)), Tv(e, t, n);
				break;
			case 21:
				Tv(e, t, n);
				break;
			case 22:
				A = (r = A) || n.memoizedState !== null, Tv(e, t, n), A = r;
				break;
			case 30:
				n0(n, t), Tv(e, t, n);
				break;
			case 7:
				A || n0(n, t), Tv(e, t, n);
				break;
			default: Tv(e, t, n);
		}
	}
	function ey(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				v7(e);
			} catch (e) {
				p3(t, t.return, e);
			}
		}
	}
	function ty(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			v7(e);
		} catch (e) {
			p3(t, t.return, e);
		}
	}
	function ny(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new uv()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new uv()), t;
				default: throw Error(o(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = v3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ry(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (vb(l.type)) {
							Cv = l.stateNode, wv = !1;
							break e;
						}
						break;
					case 5:
						Cv = l.stateNode, wv = !1;
						break e;
					case 3:
					case 4:
						Cv = l.stateNode.containerInfo, wv = !0;
						break e;
				}
				l = l.return;
			}
			if (Cv === null) throw Error(o(160));
			Ev(s, c, a), Cv = null, wv = !1, (s = a.alternate) !== null && (s.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ay(t, e, n), t = t.sibling;
	}
	var iy = null;
	function ay(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var a = 0; a < r.length; a++) {
					var s = r[a];
					s.ref.impl = s.nextImpl;
				}
				ry(t, e, n), oy(e), i & 4 && (T1(3, e, e.return), w1(3, e), T1(5, e, e.return));
				break;
			case 1:
				ry(t, e, n), oy(e), i & 512 && (A || r === null || n0(r, r.return)), i & 64 && sv && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (a = iy, ry(t, e, n), oy(e), i & 512 && (A || r === null || n0(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (sv) e.stateNode = lb(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case "title":
												(!(r = i.getElementsByTagName("title")[0]) || r[mr] || r[sr] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), eb(r, t, n), r[sr] = e, xr(r), t = r;
												break e;
											case "link":
												if (a = wx("link", "href", i).get(t + (n.href || ""))) {
													for (s = 0; s < a.length; s++) if ((r = a[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(s, 1);
														break t;
													}
												}
												r = i.createElement(t), eb(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (a = wx("meta", "content", i).get(t + (n.content || ""))) {
													for (s = 0; s < a.length; s++) if ((r = a[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														a.splice(s, 1);
														break t;
													}
												}
												r = i.createElement(t), eb(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(o(468, t));
										}
										r[sr] = e, xr(r), t = r;
									}
									e.stateNode = t;
								}
							} else sv || Tx(a, e.type, e.stateNode);
						} else e.stateNode = yx(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && l0(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode) === null || A || t.parentNode.removeChild(t) : i.count--, n === null ? sv || Tx(a, e.type, e.stateNode) : yx(a, n, e.memoizedProps));
				}
				break;
			case 27:
				ry(t, e, n), oy(e), i & 512 && (A || r === null || n0(r, r.return)), r !== null && i & 4 && l0(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = cv, cv = !1, ry(t, e, n), cv = a, oy(e), i & 512 && (A || r === null || n0(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						bi(t, ""), ri = !0;
					} catch (t) {
						p3(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, l0(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (lv = !0);
				break;
			case 6:
				if (ry(t, e, n), oy(e), i & 4) {
					if (e.stateNode === null) throw Error(o(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, ri = !0;
					} catch (t) {
						p3(e, e.return, t);
					}
				}
				break;
			case 3:
				if (ri = !1, Cx = null, a = iy, iy = cx(t.containerInfo), ry(t, e, n), iy = a, oy(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					v7(t.containerInfo);
				} catch (t) {
					p3(e, e.return, t);
				}
				lv && (lv = !1, sy(e)), ri = !1;
				break;
			case 4:
				i = cv, cv = sv, r = ii(), a = iy, iy = cx(e.stateNode.containerInfo), ry(t, e, n), oy(e), iy = a, ri && pv && (mv = !0), ri = r, cv = i;
				break;
			case 12:
				ry(t, e, n), oy(e);
				break;
			case 31:
				ry(t, e, n), oy(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, ny(e, t));
				break;
			case 13:
				ry(t, e, n), oy(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (g2 = Et()), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, ny(e, t));
				break;
			case 22:
				a = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = sv, l = A, u = cv;
				sv = c || a, cv = u || a, A = l || s, ry(t, e, n), A = l, cv = u, sv = c, oy(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || s || sv || A || (t = s || A, n = sv, r = A, sv = a || sv, A = t, dy(e, 2), sv = n, A = r), !a && cv || yv(e, a)), i & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, ny(e, n));
				break;
			case 19:
				ry(t, e, n), oy(e), i & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, ny(e, t));
				break;
			case 30:
				i & 512 && (A || r === null || n0(r, r.return)), i = ii(), a = pv, s = (n & 335544064) === n, c = e.memoizedProps, pv = s && el(c.default, c.update) !== "none", ry(t, e, n), oy(e), s && r !== null && ri && (e.flags |= 4), pv = a, ri = i;
				break;
			case 21: break;
			case 7: i & 512 && (A || r === null || n0(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: ry(t, e, n), oy(e);
		}
	}
	function oy(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (u0(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (s0(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (o0(i)) break;
					i = i.return;
				}
				var s = r;
				if (n == null) throw Error(o(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						p0(e, d0(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (bi(l, ""), n.flags &= -33), p0(e, d0(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						f0(e, d0(e), u, s);
						break;
					default: throw Error(o(161));
				}
			} catch (t) {
				p3(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function sy(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			sy(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, b5 = !0, t.reset(), b5 = !1), e = e.sibling;
		}
	}
	function cy(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) ly(t, e), t = t.sibling;
		else ov(t, !1);
	}
	function ly(e, t) {
		var n = e.alternate;
		if (n === null) T0(e, !1);
		else switch (e.tag) {
			case 3:
				if (hv = fv = !1, y0(), cy(t, e), !fv && !mv) {
					if ((e = v0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Sb(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), hv = !0;
				}
				v0 = null;
				break;
			case 5:
				cy(t, e);
				break;
			case 4:
				r = fv, fv = !1, cy(t, e), fv && (mv = !0), fv = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? cy(t, e) : T0(e, !1));
				break;
			case 30:
				r = fv, i = y0(), fv = !1, cy(t, e), fv && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Tc(a, o), o = Tc(n.memoizedProps, o);
				var s = el(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, b0 = 0, t = av(e, n, t, o, s, a, !0), b0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (c4(e, e.memoizedProps.onUpdate), v0 = i) : i !== null && (i.push.apply(i, v0), v0 = i), fv = e.flags & 32 ? !0 : r;
				break;
			default: cy(t, e);
		}
	}
	function uy(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) vv(e, t.alternate, t), t = t.sibling;
	}
	function dy(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					T1(4, n, n.return), dy(n, r);
					break;
				case 1:
					n0(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && e0(n, n.return, i), dy(n, r);
					break;
				case 27: r & 2 && ox(n.stateNode, n.type, n.memoizedProps);
				case 5:
					n0(n, n.return), n.tag !== 5 && n.tag !== 27 || a0(n), dy(n, r);
					break;
				case 6:
					a0(n);
					break;
				case 26:
					n0(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || A || i.parentNode.removeChild(i), dy(n, r);
					break;
				case 22:
					n.memoizedState === null && dy(n, r);
					break;
				case 30:
					n0(n, n.return), dy(n, r);
					break;
				case 7: n0(n, n.return);
				default: dy(n, r);
			}
			e = e.sibling;
		}
	}
	function fy(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					fy(i, a, n), w1(4, a);
					break;
				case 1:
					if (fy(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						p3(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) tp(l[i], c);
						} catch (e) {
							p3(r, r.return, e);
						}
					}
					s && o & 64 && E1(a), t0(a, a.return);
					break;
				case 27: n & 2 && m0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || i0(a), fy(i, a, n), s && r === null && o & 4 && c0(a), t0(a, a.return);
					break;
				case 6:
					i0(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || sv || Tx(cx(c.ownerDocument), a.type, c), fy(i, a, n), s && r === null && o & 4 && c0(a), t0(a, a.return);
					break;
				case 12:
					fy(i, a, n);
					break;
				case 31:
					fy(i, a, n), s && o & 4 && ey(i, a);
					break;
				case 13:
					fy(i, a, n), s && o & 4 && ty(i, a);
					break;
				case 22:
					a.memoizedState === null && fy(i, a, n), t0(a, a.return);
					break;
				case 30:
					fy(i, a, n), t0(a, a.return);
					break;
				case 7: t0(a, a.return);
				default: fy(i, a, n);
			}
			t = t.sibling;
		}
	}
	function py(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && fd(n));
	}
	function my(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && fd(e));
	}
	function hy(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) gy(e, t, n, r), t = t.sibling;
		else i && iv(t);
	}
	function gy(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && rv(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				hy(e, t, n, r), a & 2048 && w1(9, t);
				break;
			case 1:
				hy(e, t, n, r);
				break;
			case 3:
				hy(e, t, n, r), i && hv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && fd(a)));
				break;
			case 12:
				if (a & 2048) {
					hy(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						p3(t, t.return, e);
					}
				} else hy(e, t, n, r);
				break;
			case 31:
			case 13:
				hy(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && rv(t), o._visibility & 2 ? hy(e, t, n, r) : (o._visibility |= 2, _y(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && rv(s), o._visibility & 2 ? hy(e, t, n, r) : vy(e, t)), a & 2048 && py(s, t);
				break;
			case 24:
				hy(e, t, n, r), a & 2048 && my(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (C0(a.child, !0), C0(t.child, !0)), hy(e, t, n, r);
				break;
			default: hy(e, t, n, r);
		}
	}
	function _y(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					_y(a, o, s, c, i), w1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, _y(a, o, s, c, i)) : u._visibility & 2 ? _y(a, o, s, c, i) : vy(a, o), i && l & 2048 && py(o.alternate, o);
					break;
				case 24:
					_y(a, o, s, c, i), i && l & 2048 && my(o.alternate, o);
					break;
				default: _y(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function vy(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					vy(n, r), i & 2048 && py(r.alternate, r);
					break;
				case 24:
					vy(n, r), i & 2048 && my(r.alternate, r);
					break;
				default: vy(n, r);
			}
			t = t.sibling;
		}
	}
	var j = 8192;
	function yy(e, t, n) {
		if (e.subtreeFlags & j) for (e = e.child; e !== null;) by(e, t, n), e = e.sibling;
	}
	function by(e, t, n) {
		switch (e.tag) {
			case 26:
				yy(e, t, n), e.flags & j && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && n5(n, e)) : r5(n, iy, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				yy(e, t, n), e.flags & j && (e = e.stateNode, (t & 335544128) === t && n5(n, e));
				break;
			case 3:
			case 4:
				var r = iy;
				iy = cx(e.stateNode.containerInfo), yy(e, t, n), iy = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = j, j = 16777216, yy(e, t, n), j = r) : yy(e, t, n));
				break;
			case 30:
				if ((e.flags & j) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, g0 === null && (g0 = /* @__PURE__ */ new Map()), g0.set(r, i);
				}
				yy(e, t, n);
				break;
			default: yy(e, t, n);
		}
	}
	function xy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Sy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				dv = r, Ty(r, e);
			}
			xy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Cy(e), e = e.sibling;
	}
	function Cy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Sy(e), e.flags & 2048 && T1(9, e, e.return);
				break;
			case 3:
			case 12:
				Sy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, wy(e)) : Sy(e);
				break;
			default: Sy(e);
		}
	}
	function wy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				dv = r, Ty(r, e);
			}
			xy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					T1(8, t, t.return), wy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, wy(t));
					break;
				default: wy(t);
			}
			e = e.sibling;
		}
	}
	function Ty(e, t) {
		for (; dv !== null;) {
			var n = dv;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					T1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: fd(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, dv = r;
			else for (n = e; dv !== null;) {
				r = dv;
				var i = r.sibling, a = r.return;
				if (Sv(r), r === n) {
					dv = null;
					break;
				}
				if (i !== null) {
					i.return = a, dv = i;
					break;
				}
				dv = a;
			}
		}
	}
	var Ey = {
		getCacheForType: function(e) {
			var t = id(ud), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return id(ud).controller.signal;
		}
	}, e2 = typeof WeakMap == "function" ? WeakMap : Map, M = 0, t2 = null, N = null, P = 0, n2 = 0, r2 = null, i2 = !1, F = !1, a2 = !1, o2 = 0, s2 = 0, c2 = 0, l2 = 0, u2 = 0, d2 = 0, f2 = 0, p2 = null, m2 = null, h2 = !1, g2 = 0, _2 = 0, v2 = 1e400, y2 = null, b2 = null, x2 = 0, S2 = null, C2 = null, w2 = 0, T2 = 0, E2 = null, e4 = null, t4 = null, n4 = null, r4 = null, i4 = 0, a4 = null;
	function o4() {
		return M & 2 && P !== 0 ? P & -P : C.T === null ? ir() : a6();
	}
	function s4() {
		if (d2 === 0) {
			if (!(P & 536870912) || T) {
				var e = gn;
				!((gn <<= 1) & 3932160) && (gn = 262144), d2 = e;
			} else d2 = 536870912;
		}
		return (e = cp.current) !== null && (e.flags |= 32), d2;
	}
	function c4(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = n8(Tc(e.memoizedProps, n))), n4 === null && (n4 = []), n4.push(t.bind(null, r));
		}
	}
	function l4(e, t, n) {
		(e === t2 && (n2 === 2 || n2 === 9) || e.cancelPendingCommit !== null) && (g4(e, 0), p4(e, P, d2, !1)), Tn(e, n), M & 2 && e === t2 || (e === t2 && (!(M & 2) && (l2 |= n), s2 === 4 && p4(e, P, d2, !1)), T3(e));
	}
	function u4(e, t, n) {
		if (M & 6) throw Error(o(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || bn(e, t), i = r ? function(e, t) {
			var n = M;
			M |= 2;
			var r = y4(), i = b4();
			t2 !== e || P !== t ? (y2 = null, v2 = Et() + 500, g4(e, t)) : F = bn(e, t);
			e: do
				try {
					if (n2 !== 0 && N !== null) {
						t = N;
						var a = r2;
						t: switch (n2) {
							case 1:
								n2 = 0, r2 = null, e3(e, t, a, 1);
								break;
							case 2:
							case 9:
								if (rf(a)) {
									n2 = 0, r2 = null, E4(t);
									break;
								}
								t = function() {
									n2 !== 2 && n2 !== 9 || t2 !== e || (n2 = 7), T3(e);
								}, a.then(t, t);
								break e;
							case 3:
								n2 = 7;
								break e;
							case 4:
								n2 = 5;
								break e;
							case 7:
								rf(a) ? (n2 = 0, r2 = null, E4(t)) : (n2 = 0, r2 = null, e3(e, t, a, 7));
								break;
							case 5:
								var s = null;
								switch (N.tag) {
									case 26: s = N.memoizedState;
									case 5:
									case 27:
										var c = N;
										if (s ? e5(s) : c.stateNode.complete) {
											n2 = 0, r2 = null;
											var l = c.sibling;
											if (l !== null) N = l;
											else {
												var u = c.return;
												u === null ? N = null : (N = u, t3(u));
											}
											break t;
										}
								}
								n2 = 0, r2 = null, e3(e, t, a, 5);
								break;
							case 6:
								n2 = 0, r2 = null, e3(e, t, a, 6);
								break;
							case 8:
								h4(), s2 = 6;
								break e;
							default: throw Error(o(462));
						}
					}
					w4();
					break;
				} catch (t) {
					_4(e, t);
				}
			while (1);
			return Tu = wu = null, C.H = r, C.A = i, M = n, N === null ? (t2 = null, P = 0, al(), s2) : 0;
		}(e, t) : S4(e, t, !0), a = r;
		do {
			if (i === 0) {
				F && !r && p4(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !f4(n)) i = S4(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							i = p2;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (g4(c, s).flags |= 256), (s = S4(c, s, !1)) !== 2 && s !== 6) {
								if (a2 && !l) {
									c.errorRecoveryDisabledLanes |= a, l2 |= a, i = 4;
									break e;
								}
								a = m2, m2 = i, a !== null && (m2 === null ? m2 = a : m2.push.apply(m2, a));
							}
							i = s;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					g4(e, 0), p4(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i) {
						case 0:
						case 1: throw Error(o(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							p4(r, t, d2, !i2);
							break e;
						case 2:
							m2 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(o(329));
					}
					if ((t & 62914560) === t && (i = g2 + 300 - Et(), 10 < i)) {
						if (p4(r, t, d2, !i2), yn(r, 0, !0) !== 0) break e;
						w2 = t, r.timeoutHandle = fb(d4.bind(null, r, n, m2, y2, h2, t, d2, l2, f2, i2, a, "Throttled", -0, 0), i);
						break e;
					}
					d4(r, n, m2, y2, h2, t, d2, l2, f2, i2, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		T3(e);
	}
	function d4(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: ta
		}, g0 = null, by(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = o5.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? g2 - Et() : (a & 4194048) === a ? _2 - Et() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && l5(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && l5(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && i5 === 0 && (i5 = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && rb(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && rb(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && l5(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > i5 ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (w2 = a, e.cancelPendingCommit = m(r3.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), p4(e, a, o, !l)) : r3(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function f4(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Ss(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function p4(e, t, n, r) {
		t = xn(e, t), t &= ~u2, t &= ~l2, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - fn(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && En(e, n, t);
	}
	function m4() {
		return M & 6 ? !0 : (E3(0, !1), !1);
	}
	function h4() {
		if (N !== null) {
			if (n2 === 0) var e = N.return;
			else e = N, Tu = wu = null, um(e), uf = null, df = 0, e = N;
			for (; e !== null;) C1(e.alternate, e), e = e.return;
			N = null;
		}
	}
	function g4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, pb(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), w2 = 0, h4(), t2 = e, N = n = hl(e.current, null), P = t, n2 = 0, r2 = null, i2 = !1, F = bn(e, t), a2 = !1, f2 = d2 = u2 = l2 = c2 = s2 = 0, m2 = p2 = null, h2 = !1, o2 = xn(e, t), al(), n;
	}
	function _4(e, t) {
		O = null, C.H = yg, t === Ed || t === tf ? (t = cf(), n2 = 3) : t === ef ? (t = cf(), n2 = 4) : n2 = t === u_ ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, r2 = t, N === null && (s2 = 1, i_(e, Cl(t, e.current)));
	}
	function v4() {
		var e = cp.current;
		return e === null ? !0 : (P & 4194048) === P ? lp === null : (P & 62914560) === P || P & 536870912 ? e === lp : !1;
	}
	function y4() {
		var e = C.H;
		return C.H = yg, e === null ? yg : e;
	}
	function b4() {
		var e = C.A;
		return C.A = Ey, e;
	}
	function x4() {
		s2 = 4, i2 || (P & 4194048) !== P && cp.current !== null || (F = !0), !(c2 & 0x7ffffff) && !(l2 & 0x7ffffff) || t2 === null || p4(t2, P, d2, !1);
	}
	function S4(e, t, n) {
		var r = M;
		M |= 2;
		var i = y4(), a = b4();
		(t2 !== e || P !== t) && (y2 = null, g4(e, t)), t = !1;
		var o = s2;
		e: do
			try {
				if (n2 !== 0 && N !== null) {
					var s = N, c = r2;
					switch (n2) {
						case 8:
							h4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							cp.current === null && (t = !0);
							var l = n2;
							if (n2 = 0, r2 = null, e3(e, s, c, l), n && F) {
								o = 0;
								break e;
							}
							break;
						default: l = n2, n2 = 0, r2 = null, e3(e, s, c, l);
					}
				}
				C4(), o = s2;
				break;
			} catch (t) {
				_4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Tu = wu = null, M = r, C.H = i, C.A = a, N === null && (t2 = null, P = 0, al()), o;
	}
	function C4() {
		for (; N !== null;) T4(N);
	}
	function w4() {
		for (; N !== null && !wt();) T4(N);
	}
	function T4(e) {
		var t = h1(e.alternate, e, o2);
		e.memoizedProps = e.pendingProps, t === null ? t3(e) : N = t;
	}
	function E4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = w_(n, t, t.pendingProps, t.type, void 0, P);
				break;
			case 11:
				t = w_(n, t, t.pendingProps, t.type.render, t.ref, P);
				break;
			case 5:
				um(t);
				var r = t;
				r === du && (T ? (vu(r), r.tag === 5 && r.stateNode != null && (fu = r.stateNode)) : (vu(r), T = !0));
			default: C1(n, t), t = N = gl(t, o2), t = h1(n, t, o2);
		}
		e.memoizedProps = e.pendingProps, t === null ? t3(e) : N = t;
	}
	function e3(e, t, n, r) {
		Tu = wu = null, um(t), uf = null, df = 0;
		var i = t.return;
		try {
			if (l_(e, i, t, n, P)) {
				s2 = 1, i_(e, Cl(n, e.current)), N = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw N = i, t;
			s2 = 1, i_(e, Cl(n, e.current)), N = null;
			return;
		}
		t.flags & 32768 ? (T || r === 1 ? e = !0 : F || P & 536870912 ? e = !1 : (i2 = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = cp.current) !== null && r.tag === 13 && (r.flags |= 16384)), n3(t, e)) : t3(t);
	}
	function t3(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				n3(t, i2);
				return;
			}
			e = t.return;
			var n = x1(t.alternate, t, o2);
			if (n !== null) {
				N = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				N = t;
				return;
			}
			N = t = e;
		} while (t !== null);
		s2 === 0 && (s2 = 5);
	}
	function n3(e, t) {
		do {
			var n = S1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, N = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				N = e;
				return;
			}
			N = e = n;
		} while (e !== null);
		s2 = 6, N = null;
	}
	function r3(e, t, n, r, i, a, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			u3();
		while (x2 !== 0);
		if (M & 6) throw Error(o(327));
		if (t !== null) {
			if (t === e.current) throw Error(o(177));
			e === t2 && (N = t2 = null, P = 0), C2 = t, S2 = e, w2 = n, E2 = i, e4 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (T2 = s, s |= il, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - fn(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && En(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), n4 = null, (n & 335544064) === n ? (r4 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (r4 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return St(e, t);
				}(rn, function() {
					return d3(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), h0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = C.T, C.T = null, i = et.p, et.p = 2, a = M, M |= 4;
					try {
						gv(e, t, n);
					} finally {
						M = a, et.p = i, C.T = r;
					}
				}
				x2 = 1, h0 ? t4 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (Eb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += t5(f)) > i5) {
												s.length = o;
												break;
											}
											f = new Promise(e8.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, r4, o3, s3, a3, c3, d3, i3, null, null) : (o3(), s3(), c3());
			}(e, t, n, s, c, l, f);
		}
	}
	function i3(e) {
		x2 !== 0 && (0, S2.onRecoverableError)(e, { componentStack: null });
	}
	function a3() {
		x2 === 3 && (x2 = 0, ly(C2, S2), x2 = 4);
	}
	function o3() {
		if (x2 === 1) {
			x2 = 0;
			var e = S2, t = C2, n = w2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = C.T, C.T = null;
				var i = et.p;
				et.p = 2;
				var a = M;
				M |= 4;
				try {
					pv = mv = !1, ay(t, e, n), n = ab;
					var o = tc(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ec(s.ownerDocument.documentElement, s)) {
						if (c !== null && nc(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Es(s, h), v = Es(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					b5 = !!ib, ab = ib = null;
				} finally {
					M = a, et.p = i, C.T = r;
				}
			}
			e.current = t, x2 = 2;
		}
	}
	function s3() {
		if (x2 === 2) {
			x2 = 0;
			var e = S2, t = C2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = C.T, C.T = null;
				var r = et.p;
				et.p = 2;
				var i = M;
				M |= 4;
				try {
					vv(e, t.alternate, t);
				} finally {
					M = i, et.p = r, C.T = n;
				}
			}
			x2 = 3;
		}
	}
	function c3() {
		if (x2 === 4 || x2 === 3) {
			x2 = 0;
			var e = t4;
			t4 = null, Tt();
			var t = S2, n = C2, r = w2, i = e4, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? x2 = 5 : (x2 = 0, C2 = S2 = null, l3(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (b2 = null), rr(r), n = n.stateNode, un && typeof un.onCommitFiberRoot == "function") try {
				un.onCommitFiberRoot(ln, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = C.T, a = et.p, et.p = 2, C.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					C.T = n, et.p = a;
				}
			}
			if (i = n4, o = r4, r4 = null, i !== null && (n4 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			w2 & 3 && u3(), T3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === a4 ? i4++ : (i4 = 0, a4 = t) : (i4 = 0, a4 = null), E3(0, !1);
		}
	}
	function l3(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, fd(t));
	}
	function u3() {
		return t4 !== null && (t4.skipTransition(), t4 = null), o3(), s3(), c3(), d3();
	}
	function d3() {
		if (x2 !== 5) return !1;
		var e = S2, t = T2;
		T2 = 0;
		var n = rr(w2), r = C.T, i = et.p;
		try {
			et.p = 32 > n ? 32 : n, C.T = null, n = E2, E2 = null;
			var a = S2, s = w2;
			if (x2 = 0, C2 = S2 = null, w2 = 0, M & 6) throw Error(o(331));
			var c = M;
			if (M |= 4, Cy(a.current), gy(a, a.current, s, n), M = c, E3(0, !1), un && typeof un.onPostCommitFiberRoot == "function") try {
				un.onPostCommitFiberRoot(ln, a);
			} catch {}
			return !0;
		} finally {
			et.p = i, C.T = r, l3(e, t);
		}
	}
	function f3(e, t, n) {
		t = Cl(n, t), t = o_(e.stateNode, t, 2), (e = Sf(e, t, 2)) !== null && (Tn(e, 2), T3(e));
	}
	function p3(e, t, n) {
		if (e.tag === 3) f3(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				f3(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (b2 === null || !b2.has(r))) {
					e = Cl(n, e), n = s_(2), (r = Sf(t, n, 2)) !== null && (c_(n, r, t, e), Tn(r, 2), T3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function m3(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new e2();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (a2 = !0, i.add(n), e = h3.bind(null, e, t, n), t.then(e, e));
	}
	function h3(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, t2 === e && (P & n) === n && (s2 === 4 || s2 === 3 && (P & 62914560) === P && 300 > Et() - g2 ? M & 2 ? u2 |= n : g4(e, 0) : u2 |= n, f2 === P && (f2 = 0)), T3(e);
	}
	function g3(e, t) {
		t === 0 && (t = Cn()), (e = cl(e, t)) !== null && (Tn(e, t), T3(e));
	}
	function _3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), g3(e, n);
	}
	function v3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(o(314));
		}
		r !== null && r.delete(t), g3(e, n);
	}
	var y3 = null, b3 = null, x3 = !1, S3 = !1, C3 = !1, w3 = 0;
	function T3(e) {
		e !== b3 && e.next === null && (b3 === null ? y3 = b3 = e : b3 = b3.next = e), S3 = !0, x3 || (x3 = !0, gb(function() {
			M & 6 ? St(tn, e6) : t6();
		}));
	}
	function E3(e, t) {
		if (!C3 && S3) {
			C3 = !0;
			do
				for (var n = !1, r = y3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - fn(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, i6(r, a));
						} else a = P, !((a = yn(r, r === t2 ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || bn(r, a) || (n = !0, i6(r, a));
					}
					r = r.next;
				}
			while (n);
			C3 = !1;
		}
	}
	function e6() {
		t6();
	}
	function t6() {
		S3 = x3 = !1;
		var e = 0;
		w3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== db && (db = e, !0) : (db = null, !1);
		}() && (e = w3);
		for (var t = Et(), n = null, r = y3; r !== null;) {
			var i = r.next, a = n6(r, t);
			a === 0 ? (r.next = null, n === null ? y3 = i : n.next = i, i === null && (b3 = n)) : (n = r, (e !== 0 || a & 3) && (S3 = !0)), r = i;
		}
		x2 !== 0 && x2 !== 5 || E3(e, !1), w3 !== 0 && (w3 = 0);
	}
	function n6(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - fn(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Sn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = t2, n = P, n = yn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (n2 === 2 || n2 === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ct(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || bn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && Ct(r), rr(n)) {
				case 2:
				case 8:
					n = nn;
					break;
				case 32:
					n = rn;
					break;
				case 268435456:
					n = on;
					break;
				default: n = rn;
			}
			return r = r6.bind(null, e), n = St(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ct(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function r6(e, t) {
		if (x2 !== 0 && x2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (u3() && e.callbackNode !== n) return null;
		var r = P;
		return (r = yn(e, e === t2 ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (u4(e, r, t), n6(e, Et()), e.callbackNode != null && e.callbackNode === n ? r6.bind(null, e) : null);
	}
	function i6(e, t) {
		if (u3()) return null;
		u4(e, t, !0);
	}
	function a6() {
		if (w3 === 0) {
			var e = _d;
			e === 0 && (e = hn, !((hn <<= 1) & 261888) && (hn = 256)), w3 = e;
		}
		return w3;
	}
	function o6(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ea(e);
	}
	for (var s6 = 0; s6 < Sc.length; s6++) {
		var c6 = Sc[s6];
		Cc(c6.toLowerCase(), "on" + (c6[0].toUpperCase() + c6.slice(1)));
	}
	Cc(mc, "onAnimationEnd"), Cc(hc, "onAnimationIteration"), Cc(gc, "onAnimationStart"), Cc("dblclick", "onDoubleClick"), Cc("focusin", "onFocus"), Cc("focusout", "onBlur"), Cc(_c, "onTransitionRun"), Cc(vc, "onTransitionStart"), Cc(yc, "onTransitionCancel"), Cc(bc, "onTransitionEnd"), Er("onMouseEnter", ["mouseout", "mouseover"]), Er("onMouseLeave", ["mouseout", "mouseover"]), Er("onPointerEnter", ["pointerout", "pointerover"]), Er("onPointerLeave", ["pointerout", "pointerover"]), Tr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Tr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Tr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Tr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Tr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Tr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var l6 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), u6 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(l6));
	function d6(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						tl(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						tl(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function I(e, t) {
		var n = t[ur];
		n === void 0 && (n = t[ur] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (h6(t, e, 2, !1), n.add(r));
	}
	function f6(e, t, n) {
		var r = 0;
		t && (r |= 4), h6(n, e, r, t);
	}
	var p6 = "_reactListening" + Math.random().toString(36).slice(2);
	function m6(e) {
		if (!e[p6]) {
			e[p6] = !0, Cr.forEach(function(t) {
				t !== "selectionchange" && (u6.has(t) || f6(t, !1, e), f6(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[p6] || (t[p6] = !0, f6("selectionchange", !1, t));
		}
	}
	function h6(e, t, n, r) {
		switch (e7(t)) {
			case 2:
				var i = x5;
				break;
			case 8:
				i = S5;
				break;
			default: i = C5;
		}
		n = i.bind(null, t, n, e), i = void 0, !da || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function g6(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if ((o = _r(s)) === null) return;
					if ((c = o.tag) === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		ca(function() {
			var r = a, i = ra(n), o = [];
			e: {
				var s = xc.get(e);
				if (s !== void 0) {
					var c = Sa, u = e;
					switch (e) {
						case "keypress": if (_a(n) === 0) break e;
						case "keydown":
						case "keyup":
							c = mo;
							break;
						case "focusin":
							u = "focus", c = io;
							break;
						case "focusout":
							u = "blur", c = io;
							break;
						case "beforeblur":
						case "afterblur":
							c = io;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = no;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = ro;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = _o;
							break;
						case mc:
						case hc:
						case gc:
							c = ao;
							break;
						case bc:
							c = vo;
							break;
						case "scroll":
						case "scrollend":
							c = wa;
							break;
						case "wheel":
							c = yo;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = oo;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = ho;
							break;
						case "submit":
							c = go;
							break;
						case "toggle":
						case "beforetoggle": c = bo;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = la(m, p)) != null && d.push(_6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== na && (u = n.relatedTarget || n.fromElement) && (_r(u) || u[lr])) break e;
					(s || c) && (u = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, (c = c ? _r(c) : null) !== null && (f = l(c), d = c.tag, c !== f || d !== 5 && d !== 27 && d !== 6) && (c = null)) : (s = null, c = r), s !== c && (d = no, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ho, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? u : yr(s), h = c == null ? u : yr(c), u = new d(g, m + "leave", s, n, i), u.target = f, u.relatedTarget = h, g = null, _r(i) === r && (d = new d(p, m + "enter", c, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && c ? ie(s, c, y6) : null, s !== null && b6(o, u, s, d, !1), c !== null && f !== null && b6(o, f, c, d, !0)));
				}
				e: {
					if (s = r ? yr(r) : window, (c = s.nodeName && s.nodeName.toLowerCase()) === "select" || c === "input" && s.type === "file") var _ = ds;
					else if (as(s)) {
						if (fs) _ = xs;
						else {
							_ = ys;
							var v = vs;
						}
					} else !(c = s.nodeName) || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && wi(r.elementType) && (_ = ds) : _ = bs;
					if (_ &&= _(e, r)) {
						os(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? yr(r) : window, e) {
					case "focusin":
						(as(v) || v.contentEditable === "true") && (ic = v, ac = r, oc = null);
						break;
					case "focusout":
						oc = ac = ic = null;
						break;
					case "mousedown":
						sc = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						sc = !1, cc(o, n, i);
						break;
					case "selectionchange": if (rc) break;
					case "keydown":
					case "keyup": cc(o, n, i);
				}
				var y;
				if (So) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else rs ? ts(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (To && n.locale !== "ko" && (rs || b !== "onCompositionStart" ? b === "onCompositionEnd" && rs && (y = ga()) : (pa = i, ma = "value" in pa ? pa.value : pa.textContent, rs = !0)), v = v6(r, b), 0 < v.length && (b = new so(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), (y || (y = ns(n)) !== null) && (b.data = y))), (y = wo ? function(e, t) {
					switch (e) {
						case "compositionend": return ns(t);
						case "keypress": return t.which === 32 ? (es = !0, Eo) : null;
						case "textInput": return (e = t.data) === Eo && es ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (rs) return e === "compositionend" || !So && ts(e, t) ? (e = ga(), ha = ma = pa = null, rs = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return To && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = v6(r, "onBeforeInput"), 0 < b.length && (v = new so("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = o6((i[cr] || null).action), o = r.submitter;
						o && (t = (t = o[cr] || null) ? o6(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new Sa("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (w3 !== 0) {
											var e = new FormData(i, o);
											ag(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), ag(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(o, e, r, n, i);
			}
			d6(o, t);
		});
	}
	function _6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function v6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = la(e, n)) != null && r.unshift(_6(e, i, a)), (i = la(e, t)) != null && r.push(_6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function y6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function b6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = la(n, a)) != null && o.unshift(_6(n, l, c)) : i || (l = la(n, a)) != null && o.push(_6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var x6 = /\r\n?/g, S6 = /\u0000|\uFFFD/g;
	function C6(e) {
		return (typeof e == "string" ? e : "" + e).replace(x6, "\n").replace(S6, "");
	}
	function w6(e, t) {
		return t = C6(t), C6(e) === t;
	}
	function T6(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || bi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && bi(e, "" + r);
				else return;
				break;
			case "className":
				oi(e, "class", r);
				break;
			case "tabIndex":
				oi(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				oi(e, n, r);
				break;
			case "style":
				Ci(e, r, a);
				return;
			case "data": if (t !== "object") {
				oi(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ea(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && T6(e, t, "name", i.name, i, null), T6(e, t, "formEncType", i.formEncType, i, null), T6(e, t, "formMethod", i.formMethod, i, null), T6(e, t, "formTarget", i.formTarget, i, null)) : (T6(e, t, "encType", i.encType, i, null), T6(e, t, "method", i.method, i, null), T6(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ea(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = ta);
				return;
			case "onScroll":
				r != null && I("scroll", e);
				return;
			case "onScrollEnd":
				r != null && I("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(o(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(o(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = ea(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				I("beforetoggle", e), I("toggle", e), ai(e, "popover", r);
				break;
			case "xlinkActuate":
				si(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				si(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				si(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				si(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				si(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				si(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				si(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				si(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				si(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				ai(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = Ti.get(n) || n, ai(e, n, r);
			else return;
		}
		ri = !0;
	}
	function E6(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				Ci(e, r, a);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(o(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(o(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") bi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") bi(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && I("scroll", e);
				return;
			case "onScrollEnd":
				r != null && I("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = ta);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!wr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[cr] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					ri = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : ai(e, n, r);
				}
				return;
		}
		ri = !0;
	}
	function eb(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				I("error", e), I("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var s = n[a];
					if (s != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(o(137, t));
						default: T6(e, t, a, s, n, null);
					}
				}
				i && T6(e, t, "srcSet", n.srcSet, n, null), r && T6(e, t, "src", n.src, n, null);
				return;
			case "input":
				I("invalid", e);
				var c = a = s = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(o(137, t));
							break;
						default: T6(e, t, r, d, n, null);
					}
				}
				hi(e, a, c, l, u, s, i, !1);
				return;
			case "select":
				for (i in I("invalid", e), r = s = a = null, n) if (n.hasOwnProperty(i) && (c = n[i]) != null) switch (i) {
					case "value":
						a = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: T6(e, t, i, c, n, null);
				}
				t = a, n = s, e.multiple = !!r, t == null ? n != null && _i(e, !!r, n, !0) : _i(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in I("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						a = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(o(91));
						break;
					default: T6(e, t, s, c, n, null);
				}
				yi(e, r, i, a);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : T6(e, t, l, r, n, null));
				return;
			case "dialog":
				I("beforetoggle", e), I("toggle", e), I("cancel", e), I("close", e);
				break;
			case "iframe":
			case "object":
				I("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < l6.length; r++) I(l6[r], e);
				break;
			case "image":
				I("error", e), I("load", e);
				break;
			case "details":
				I("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": I("error", e), I("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(o(137, t));
					default: T6(e, t, u, r, n, null);
				}
				return;
			default: if (wi(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && E6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && T6(e, t, c, r, n, null);
	}
	var tb = {};
	function nb(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || T6(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (ri = !0), a = m;
							break;
						case "name":
							m !== f && (ri = !0), i = m;
							break;
						case "checked":
							m !== f && (ri = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (ri = !0), d = m;
							break;
						case "value":
							m !== f && (ri = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (ri = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(o(137, t));
							break;
						default: m !== f && T6(e, t, p, m, r, f);
					}
				}
				mi(e, s, c, l, u, d, a, i);
				return;
			case "select":
				for (a in m = s = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || T6(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						a !== l && (ri = !0), p = a;
						break;
					case "defaultValue":
						a !== l && (ri = !0), c = a;
						break;
					case "multiple": a !== l && (ri = !0), s = a;
					default: a !== l && T6(e, t, i, a, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? _i(e, !!n, n ? [] : "", !1) : _i(e, !!n, t, !0)) : _i(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: T6(e, t, c, null, r, i);
				}
				for (s in r) if (i = r[s], a = n[s], r.hasOwnProperty(s) && (i != null || a != null)) switch (s) {
					case "value":
						i !== a && (ri = !0), p = i;
						break;
					case "defaultValue":
						i !== a && (ri = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(o(91));
						break;
					default: i !== a && T6(e, t, s, i, r, a);
				}
				vi(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : T6(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (ri = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : T6(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && T6(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(o(137, t));
						break;
					default: T6(e, t, u, p, r, m);
				}
				return;
			default: if (wi(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && E6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || E6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && T6(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || T6(e, t, f, p, r, m);
	}
	function rb(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var ib = null, ab = null;
	function ob(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function sb(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function cb(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function lb(e, t, n, r) {
		return n = ob(n).createElement(e), n[sr] = r, n[cr] = t, eb(n, e, t), xr(n), n;
	}
	function ub(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var db = null, fb = typeof setTimeout == "function" ? setTimeout : void 0, pb = typeof clearTimeout == "function" ? clearTimeout : void 0, mb = typeof Promise == "function" ? Promise : void 0, hb = typeof requestAnimationFrame == "function" ? requestAnimationFrame : fb, gb = typeof queueMicrotask == "function" ? queueMicrotask : mb === void 0 ? fb : function(e) {
		return mb.resolve(null).then(e).catch(_b);
	};
	function _b(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function vb(e) {
		return e === "head";
	}
	function yb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), v7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") R(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, R(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[mr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && R(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		v7(t);
	}
	function bb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function xb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Sb(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Cb(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function wb(e) {
		return Cb(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Tb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Cb(t, n, e);
	}
	function Eb(e) {
		return e.documentElement.clientHeight;
	}
	function e8(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function t8(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function n8(e) {
		return {
			name: e,
			group: new t8("group", e),
			imagePair: new t8("image-pair", e),
			old: new t8("old", e),
			new: new t8("new", e)
		};
	}
	function r8(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function i8(e, t, n, r) {
		return y(e).addEventListener(t, n, r), !1;
	}
	function a8(e, t, n, r) {
		return y(e).removeEventListener(t, n, r), !1;
	}
	function o8(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function s8(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function c8(e, t, n, r) {
		if (e.length === 0) return -1;
		r = s8(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && s8(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function l8(e, t) {
		return e.tag !== 6 && (e = y(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function u8(e, t) {
		return t.push(e), !1;
	}
	function d8(e, t) {
		return e.tag === 6 ? !1 : (e = y(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function f8(e, t) {
		return e.tag === 6 || (e = y(e), t.observe(e)), !1;
	}
	t8.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : x({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, t8.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, t8.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, r8.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (c8(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = o8(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), m(this._fragmentFiber.child, !1, i8, e, s, r);
			}
			this._eventListeners = a;
		}
	}, r8.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = c8(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = o8(i.optionsOrUseCapture), m(this._fragmentFiber.child, !1, a8, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, r8.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = y(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, o8(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, o8(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, r8.prototype.focus = function(e) {
		m(this._fragmentFiber.child, !0, l8, e, void 0, void 0);
	}, r8.prototype.focusLast = function(e) {
		var t = [];
		m(this._fragmentFiber.child, !0, u8, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !l8(t[n], e); n--);
	}, r8.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = y(e), (e = ob(e).activeElement) !== null && m(this._fragmentFiber.child, !1, d8, e, void 0, void 0));
	}, r8.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), m(this._fragmentFiber.child, !1, f8, e, void 0, void 0);
	}, r8.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), m(this._fragmentFiber.child, !1, L, e, void 0, void 0);
			for (var n = t = 0; n < p8.length; n++) {
				var r = p8[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : p8[t++] = r;
			}
			p8.length = t;
		}
	};
	function L(e, t) {
		return e.tag === 6 || (e = y(e), t.unobserve(e)), !1;
	}
	var p8 = [], m8 = !1;
	function h8(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = y(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function g8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	r8.prototype.getClientRects = function() {
		var e = [];
		return m(this._fragmentFiber.child, !1, h8, e, void 0, void 0), e;
	}, r8.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : y(t).getRootNode(e);
	}, r8.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		m(this._fragmentFiber.child, !1, u8, n, void 0, void 0);
		var r = y(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = _(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = y(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = y(n[0]), i = y(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = _r(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = h(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = ie(n, a, re)) === null ? t = !1 : (m(t, !0, te, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = ie(r, a, re)) === null ? t = !1 : (m(t, !0, ne, a, r), a = b, ee = b = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, r8.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(o(566));
		var t = [];
		m(this._fragmentFiber.child, !1, u8, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = _(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = y(r), g8(e, n);
				return;
			}
			if ((r = y(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = y(i), g8(i, n)) : y(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function _8(e, t) {
		return e = y(e), v8(e, t), !1;
	}
	function v8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function y8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, o8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < p8.length; i++) {
				var a = p8[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (p8[r++] = a);
			}
			p8.length = r, n.observe(e);
		}), v8(e, t));
	}
	function b8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, o8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				p8.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), m8 || (m8 = !0, function(e) {
					hb(function() {
						hb(function(t) {
							return e(t);
						});
					});
				}(function() {
					m8 = !1;
					var e = p8;
					p8 = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function x8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					x8(n), gr(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function S8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[mr]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = tx(e.nextSibling)) === null) break;
		}
		return null;
	}
	function C8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = tx(e.nextSibling)) === null) return null;
		return e;
	}
	function w8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = tx(e.nextSibling)) === null) return null;
		return e;
	}
	function T8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function E8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function ex(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function tx(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var nx = null;
	function rx(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return tx(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function ix(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ax(e, t, n) {
		switch (t = ob(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(o(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(o(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(o(454));
				return e;
			default: throw Error(o(451));
		}
	}
	function ox(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && T6(e, t, r, null, tb, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ta && (e.onclick = null), gr(e);
	}
	function R(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		gr(e);
	}
	var z = /* @__PURE__ */ new Map(), sx = /* @__PURE__ */ new Set();
	function cx(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var lx = et.d;
	et.d = {
		f: function() {
			var e = lx.f(), t = m4();
			return e || t;
		},
		r: function(e) {
			var t = vr(e);
			t !== null && t.tag === 5 && t.type === "form" ? sg(t) : lx.r(e);
		},
		D: function(e) {
			lx.D(e), dx("dns-prefetch", e, null);
		},
		C: function(e, t) {
			lx.C(e, t), dx("preconnect", e, t);
		},
		L: function(e, t, n) {
			lx.L(e, t, n);
			var r = ux;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + pi(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + pi(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + pi(n.imageSizes) + "\"]")) : i += "[href=\"" + pi(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = px(e);
						break;
					case "script": a = _x(e);
				}
				if (!(z.has(a) || (e = x({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), z.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(mx(a)) || t === "script" && r.querySelector(vx(a))))) {
					var o = r.createElement("link");
					eb(o, "link", e), t === "style" && (o[hr] = !0, o.onload = o.onerror = function() {
						Sr(o);
					}), xr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			lx.m(e, t);
			var n = ux;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + pi(r) + "\"][href=\"" + pi(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = _x(e);
				}
				if (!z.has(a) && (e = x({
					rel: "modulepreload",
					href: e
				}, t), z.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(vx(a))) return;
					}
					r = n.createElement("link"), eb(r, "link", e), xr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			lx.X(e, t);
			var n = ux;
			if (n && e) {
				var r = br(n).hoistableScripts, i = _x(e), a = r.get(i);
				a || ((a = n.querySelector(vx(i))) || (e = x({
					src: e,
					async: !0
				}, t), (t = z.get(i)) && Sx(e, t), a = n.createElement("script"), xr(a), eb(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			lx.S(e, t, n);
			var r = ux;
			if (r && e) {
				var i = br(r).hoistableStyles, a = px(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(mx(a))) s.loading = 5;
					else {
						e = x({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = z.get(a)) && xx(e, n);
						var c = o = r.createElement("link");
						xr(c), eb(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, bx(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			lx.M(e, t);
			var n = ux;
			if (n && e) {
				var r = br(n).hoistableScripts, i = _x(e), a = r.get(i);
				a || ((a = n.querySelector(vx(i))) || (e = x({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = z.get(i)) && Sx(e, t), a = n.createElement("script"), xr(a), eb(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var ux = typeof document > "u" ? null : document;
	function dx(e, t, n) {
		var r = ux;
		if (r && typeof t == "string" && t) {
			var i = pi(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), sx.has(i) || (sx.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), eb(t, "link", e), xr(t), r.head.appendChild(t)));
		}
	}
	function fx(e, t, n, r) {
		var i = (i = w.current) ? cx(i) : null;
		if (!i) throw Error(o(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = px(n.href), t = br(i).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = px(n.href);
					var a = br(i).hoistableStyles, s = a.get(e);
					if (s || (i = i.ownerDocument || i, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, s), (a = i.querySelector(mx(e))) ? a._p || (s.instance = a, s.state.loading = 5) : ((a = z.get(e)) || (a = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, z.set(e, a)), gx(i, e, a, s.state))), t && r === null) throw Error(o(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(o(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = _x(n), t = br(i).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(o(444, e));
		}
	}
	function px(e) {
		return "href=\"" + pi(e) + "\"";
	}
	function mx(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function hx(e) {
		return x({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function gx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[hr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[hr] = !0, t.onload = t.onerror = Sr.bind(null, t), eb(t, "link", n), xr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function _x(e) {
		return "[src=\"" + pi(e) + "\"]";
	}
	function vx(e) {
		return "script[async]" + e;
	}
	function yx(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + pi(n.href) + "\"]");
				if (r) return t.instance = r, xr(r), r;
				var i = x({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), xr(r), eb(r, "style", i), bx(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = px(n.href);
				var a = e.querySelector(mx(i));
				if (a) return t.state.loading |= 4, t.instance = a, xr(a), a;
				r = hx(n), (i = z.get(i)) && xx(r, i), a = (e.ownerDocument || e).createElement("link"), xr(a);
				var s = a;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), eb(a, "link", r), t.state.loading |= 4, bx(a, n.precedence, e), t.instance = a;
			case "script": return a = _x(n.src), (i = e.querySelector(vx(a))) ? (t.instance = i, xr(i), i) : (r = n, (i = z.get(a)) && (r = x({}, n), Sx(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), xr(i), eb(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(o(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, bx(r, n.precedence, e));
		return t.instance;
	}
	function bx(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function xx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Cx = null;
	function wx(e, t, n) {
		if (Cx === null) {
			var r = /* @__PURE__ */ new Map(), i = Cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[mr] || a[sr] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Tx(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Ex(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function e5(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function t5(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function n5(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += t5(t), e.suspenseyImages.push(t)), e = s5.bind(e), t.decode().then(e, e));
	}
	function r5(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = px(r.href), a = t.querySelector(mx(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = o5.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, xr(a);
					return;
				}
				a = t.ownerDocument || t, r = hx(r), (i = z.get(i)) && xx(r, i), a = a.createElement("link"), xr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), eb(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = o5.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var i5 = 0;
	function a5(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) l5(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function o5() {
		this.count--, a5(this);
	}
	function s5() {
		this.imgCount--, a5(this);
	}
	var c5 = null;
	function l5(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, c5 = /* @__PURE__ */ new Map(), t.forEach(u5, e), c5 = null, o5.call(e));
	}
	function u5(e, t) {
		if (!(t.state.loading & 4)) {
			var n = c5.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), c5.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = o5.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var d5 = {
		$$typeof: fe,
		Provider: null,
		Consumer: null,
		_currentValue: tt,
		_currentValue2: tt,
		_threadCount: 0
	};
	function f5(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wn(0), this.hiddenUpdates = wn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function p5(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new f5(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = pl(3, null, null, t), e.current = a, a.stateNode = e, t = dd(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, yf(a), e;
	}
	function m5(e) {
		return e ? e = dl : dl;
	}
	function h5(e, t, n, r, i, a) {
		i = m5(i), r.context === null ? r.context = i : r.pendingContext = i, r = xf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = Sf(e, r, t)) !== null && (l4(n, e, t), Cf(n, e, t));
	}
	function g5(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function _5(e, t) {
		g5(e, t), (e = e.alternate) && g5(e, t);
	}
	function v5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = cl(e, 67108864);
			t !== null && l4(t, e, 67108864), _5(e, 67108864);
		}
	}
	function y5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = o4();
			t = nr(t);
			var n = cl(e, t);
			n !== null && l4(n, e, t), _5(e, t);
		}
	}
	var b5 = !0;
	function x5(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = et.p;
		try {
			et.p = 2, C5(e, t, n, r);
		} finally {
			et.p = a, C.T = i;
		}
	}
	function S5(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = et.p;
		try {
			et.p = 8, C5(e, t, n, r);
		} finally {
			et.p = a, C.T = i;
		}
	}
	function C5(e, t, n, r) {
		if (b5) {
			var i = w5(r);
			if (i === null) g6(e, t, r, T5, n), l7(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return n7 = u7(n7, e, t, n, r, i), !0;
					case "dragenter": return r7 = u7(r7, e, t, n, r, i), !0;
					case "mouseover": return i7 = u7(i7, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return a7.set(a, u7(a7.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, o7.set(a, u7(o7.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (l7(e, r), t & 4 && -1 < c7.indexOf(e)) {
				for (; i !== null;) {
					var a = vr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = vn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - fn(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									T3(a), !(M & 6) && (v2 = Et() + 500, E3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = cl(a, 2)) !== null && l4(s, a, 2), m4(), _5(a, 2);
					}
					if ((a = w5(r)) === null && g6(e, t, r, T5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else g6(e, t, r, null, n);
		}
	}
	function w5(e) {
		return e = ra(e), E5(e);
	}
	var T5 = null;
	function E5(e) {
		if (T5 = null, (e = _r(e)) !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = u(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = d(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return T5 = e, null;
	}
	function e7(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (en()) {
				case tn: return 2;
				case nn: return 8;
				case rn:
				case an: return 32;
				case on: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var t7 = !1, n7 = null, r7 = null, i7 = null, a7 = /* @__PURE__ */ new Map(), o7 = /* @__PURE__ */ new Map(), s7 = [], c7 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function l7(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				n7 = null;
				break;
			case "dragenter":
			case "dragleave":
				r7 = null;
				break;
			case "mouseover":
			case "mouseout":
				i7 = null;
				break;
			case "pointerover":
			case "pointerout":
				a7.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": o7.delete(t.pointerId);
		}
	}
	function u7(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = vr(t)) !== null && v5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function d7(e) {
		var t = _r(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = u(n)) !== null) {
						e.blockedOn = t, ar(e.priority, function() {
							y5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = d(n)) !== null) {
						e.blockedOn = t, ar(e.priority, function() {
							y5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function f7(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = w5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				na = r, n.target.dispatchEvent(r), na = null;
			} else return (t = vr(n)) !== null && v5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function p7(e, t, n) {
		f7(e) && n.delete(t);
	}
	function m7() {
		t7 = !1, n7 !== null && f7(n7) && (n7 = null), r7 !== null && f7(r7) && (r7 = null), i7 !== null && f7(i7) && (i7 = null), a7.forEach(p7), o7.forEach(p7);
	}
	function h7(e, t) {
		e.blockedOn === t && (e.blockedOn = null, t7 || (t7 = !0, it.unstable_scheduleCallback(it.unstable_NormalPriority, m7)));
	}
	var g7 = null;
	function _7(e) {
		g7 !== e && (g7 = e, it.unstable_scheduleCallback(it.unstable_NormalPriority, function() {
			g7 === e && (g7 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (E5(r || n) === null) continue;
					break;
				}
				var a = vr(n);
				a !== null && (e.splice(t, 3), t -= 3, ag(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function v7(e) {
		function t(t) {
			return h7(t, e);
		}
		n7 !== null && h7(n7, e), r7 !== null && h7(r7, e), i7 !== null && h7(i7, e), a7.forEach(t), o7.forEach(t);
		for (var n = 0; n < s7.length; n++) {
			var r = s7[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < s7.length && (n = s7[0]).blockedOn === null;) d7(n), n.blockedOn === null && s7.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[cr] || null;
			if (typeof a == "function") o || _7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[cr] || null) s = o.formAction;
					else if (E5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), _7(n);
			}
		}
	}
	function y7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function B(e) {
		this._internalRoot = e;
	}
	function b7(e) {
		this._internalRoot = e;
	}
	b7.prototype.render = B.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(o(409));
		h5(t.current, o4(), e, t, null, null);
	}, b7.prototype.unmount = B.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			h5(e.current, 2, null, e, null, null), m4(), t[lr] = null;
		}
	}, b7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ir();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < s7.length && t !== 0 && t < s7[n].priority; n++);
			s7.splice(n, 0, e), n === 0 && d7(e);
		}
	};
	var x7 = n.version;
	if (x7 !== "19.3.1") throw Error(o(527, x7, "19.3.1"));
	et.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = l(e)) === null) throw Error(o(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var a = i.alternate;
				if (a === null) {
					if ((r = i.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === a.child) {
					for (a = i.child; a;) {
						if (a === n) return f(i), e;
						if (a === r) return f(i), t;
						a = a.sibling;
					}
					throw Error(o(188));
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var s = !1, c = i.child; c;) {
						if (c === n) {
							s = !0, n = i, r = a;
							break;
						}
						if (c === r) {
							s = !0, r = i, n = a;
							break;
						}
						c = c.sibling;
					}
					if (!s) {
						for (c = a.child; c;) {
							if (c === n) {
								s = !0, n = a, r = i;
								break;
							}
							if (c === r) {
								s = !0, r = a, n = i;
								break;
							}
							c = c.sibling;
						}
						if (!s) throw Error(o(189));
					}
				}
				if (n.alternate !== r) throw Error(o(190));
			}
			if (n.tag !== 3) throw Error(o(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode;
	};
	var S7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: C,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var C7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!C7.isDisabled && C7.supportsFiber) try {
			ln = C7.inject(S7), un = C7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!c(e)) throw Error(o(299));
		var n = !1, r = "", i = t_, a = n_, s = r_;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = p5(e, 1, !1, null, null, n, r, null, i, a, s, y7), e[lr] = t.current, m6(e), new B(t);
	}, e.hydrateRoot = function(e, t, n) {
		if (!c(e)) throw Error(o(299));
		var r = !1, i = "", a = t_, s = n_, l = r_, u = null;
		return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (s = n.onCaughtError), n.onRecoverableError !== void 0 && (l = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), t = p5(e, 1, !0, t, n ?? null, r, i, u, a, s, l, y7), t.context = m5(null), n = t.current, r = o4(), r = nr(r), i = xf(r), i.callback = null, Sf(n, i, r), n = r, t.current.lanes = n, Tn(t, n), T3(t), e[lr] = t.current, m6(e), new b7(t);
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/cjs/react-dom-client.development.js
l = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function n(e, t) {
			for (e = e.memoizedState; e !== null && 0 < t;) e = e.next, t--;
			return e;
		}
		function r(e, t, n, i) {
			if (n >= t.length) return i;
			var a = t[n], o = ox(e) ? e.slice() : L({}, e);
			return o[a] = r(e[a], t, n + 1, i), o;
		}
		function a(e, t, n) {
			if (t.length !== n.length) console.warn("copyWithRename() expects paths of the same length");
			else {
				for (var r = 0; r < n.length - 1; r++) if (t[r] !== n[r]) {
					console.warn("copyWithRename() expects paths to be the same except for the deepest key");
					return;
				}
				return o(e, t, n, 0);
			}
		}
		function o(e, t, n, r) {
			var i = t[r], a = ox(e) ? e.slice() : L({}, e);
			return r + 1 === t.length ? (a[n[r]] = a[i], ox(a) ? a.splice(i, 1) : delete a[i]) : a[i] = o(e[i], t, n, r + 1), a;
		}
		function c(e, t, n) {
			var r = t[n], i = ox(e) ? e.slice() : L({}, e);
			return n + 1 === t.length ? ox(i) ? i.splice(r, 1) : delete i[r] : i[r] = c(e[r], t, n + 1), i;
		}
		function l() {
			return !1;
		}
		function u() {
			return null;
		}
		function d() {
			console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
		}
		function f() {
			console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
		}
		function p() {}
		function m() {}
		function h(e) {
			var t = [];
			return e.forEach(function(e) {
				t.push(e);
			}), t.sort().join(", ");
		}
		function g(e, t, n, r) {
			return new ts(e, t, n, r);
		}
		function _(e, t) {
			e.context === CT && (ub(e.current, 2, t, e, null, null), v0());
		}
		function v(e, t) {
			if (wT !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, yv(), es(e.current, t, n), v0();
			}
		}
		function y(e) {
			wT = e;
		}
		function b(e) {
			return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
		}
		function ee(e) {
			for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
			for (; t.return;) t = t.return;
			return t.tag === 3 ? e : null;
		}
		function te(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
			}
			return null;
		}
		function ne(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
			}
			return null;
		}
		function re(e) {
			if (ee(e) !== e) throw Error("Unable to find node on an unmounted component.");
		}
		function ie(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if ((t = ie(e)) !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function x(e, t, n, r, i) {
			ae(e.child, !1, t, n, r, i);
		}
		function ae(e, t, n, r, i, a) {
			for (; e !== null;) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && ae(e.child, t, n, r, i, a)) return !0;
				e = e.sibling;
			}
			return !1;
		}
		function oe(e) {
			for (e = e.return; e !== null;) {
				if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
				e = e.return;
			}
			return null;
		}
		function se(e) {
			var t = !1;
			for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
			return t;
		}
		function ce(e) {
			var t = [null, null], n = oe(e);
			return n === null || le(t, e, n.child, { foundSelf: !1 }), t;
		}
		function le(e, t, n, r) {
			for (; n !== null;) {
				if (n === t) r.foundSelf = !0;
				else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
					if (r.foundSelf) return e[1] = n, !0;
					e[0] = n;
				} else if ((n.tag !== 22 || n.memoizedState === null) && le(e, t, n.child, r)) return !0;
				n = n.sibling;
			}
			return !1;
		}
		function ue(e) {
			switch (e.tag) {
				case 5:
				case 27:
				case 6: return e.stateNode;
				case 3: return e.stateNode.containerInfo;
				default: throw Error("Expected to find a host node. This is a bug in React.");
			}
		}
		function de(e, t, n) {
			return e === n || e === t && (d8 = e, !0);
		}
		function fe(e, t, n) {
			return e === n ? (f8 = e, !1) : e === t && (f8 !== null && (d8 = e), !0);
		}
		function pe(e) {
			if (e === null) return null;
			do
				e = e === null ? null : e.return;
			while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
			return e || null;
		}
		function me(e, t, n) {
			for (var r = 0, i = e; i; i = n(i)) r++;
			i = 0;
			for (var a = t; a; a = n(a)) i++;
			for (; 0 < r - i;) e = n(e), r--;
			for (; 0 < i - r;) t = n(t), i--;
			for (; r--;) {
				if (e === t || t !== null && e === t.alternate) return e;
				e = n(e), t = n(t);
			}
			return null;
		}
		function he(e) {
			return typeof e != "object" || !e ? null : typeof (e = ix && e[ix] || e["@@iterator"]) == "function" ? e : null;
		}
		function ge(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === ax ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case g8: return "Fragment";
				case v8: return "Profiler";
				case _8: return "StrictMode";
				case S8: return "Suspense";
				case C8: return "SuspenseList";
				case E8: return "Activity";
				case nx: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case h8: return "Portal";
				case b8: return e.displayName || "Context";
				case y8: return (e._context.displayName || "Context") + ".Consumer";
				case x8:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
				case w8: return (t = e.displayName || null) === null ? ge(e.type) || "Memo" : t;
				case T8:
					t = e._payload, e = e._init;
					try {
						return ge(e(t));
					} catch {}
			}
			return null;
		}
		function _e(e) {
			return typeof e.tag == "number" ? S(e) : typeof e.name == "string" ? e.name : null;
		}
		function S(e) {
			var t = e.type;
			switch (e.tag) {
				case 31: return "Activity";
				case 24: return "Cache";
				case 9: return (t._context.displayName || "Context") + ".Consumer";
				case 10: return t.displayName || "Context";
				case 18: return "DehydratedFragment";
				case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case 7: return "Fragment";
				case 26:
				case 27:
				case 5: return t;
				case 4: return "Portal";
				case 3: return "Root";
				case 6: return "Text";
				case 16: return ge(t);
				case 8: return t === _8 ? "StrictMode" : "Mode";
				case 22:
					if (e.return !== null) return S(e.return);
					break;
				case 12: return "Profiler";
				case 21: return "Scope";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 25: return "TracingMarker";
				case 30: return "ViewTransition";
				case 1:
				case 0:
				case 14:
				case 15:
					if (typeof t == "function") return t.displayName || t.name || null;
					if (typeof t == "string") return t;
					break;
				case 29:
					if ((t = e._debugInfo) != null) {
						for (var n = t.length - 1; 0 <= n; n--) if (typeof t[n].name == "string") return t[n].name;
					}
					if (e.return !== null) return S(e.return);
			}
			return null;
		}
		function ve(e) {
			return { current: e };
		}
		function ye(e, t) {
			0 > ux ? console.error("Unexpected pop.") : (t !== lx[ux] && console.error("Unexpected Fiber popped."), e.current = cx[ux], cx[ux] = null, lx[ux] = null, ux--);
		}
		function be(e, t, n) {
			ux++, cx[ux] = e.current, lx[ux] = n, e.current = t;
		}
		function xe(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function Se(e, t) {
			be(px, t, e), be(fx, e, e), be(dx, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? y2(t) : nz;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = y2(t), t = b2(t, n);
				else switch (n) {
					case "svg":
						t = rz;
						break;
					case "math":
						t = iz;
						break;
					default: t = nz;
				}
			}
			n = n.toLowerCase(), n = ni(null, n), n = {
				context: t,
				ancestorInfo: n
			}, ye(dx, e), be(dx, n, e);
		}
		function Ce(e) {
			ye(dx, e), ye(fx, e), ye(px, e);
		}
		function we() {
			return xe(dx.current);
		}
		function Te(e) {
			var t = e.memoizedState;
			t !== null && (dB._currentValue = t.memoizedState, be(mx, e, e)), t = xe(dx.current);
			var n = e.type, r = b2(t.context, n);
			n = ni(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (be(fx, e, e), be(dx, r, e));
		}
		function Ee(e) {
			fx.current === e && (ye(dx, e), ye(fx, e)), mx.current === e && (ye(mx, e), dB._currentValue = uB);
		}
		function C() {}
		function et() {
			if (--hx === 0) {
				var e = {
					configurable: !0,
					enumerable: !0,
					writable: !0
				};
				Object.defineProperties(console, {
					log: L({}, e, { value: gx }),
					info: L({}, e, { value: _x }),
					warn: L({}, e, { value: vx }),
					error: L({}, e, { value: yx }),
					group: L({}, e, { value: bx }),
					groupCollapsed: L({}, e, { value: xx }),
					groupEnd: L({}, e, { value: Sx })
				});
			}
			0 > hx && console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
		}
		function tt(e) {
			var t = Error.prepareStackTrace;
			if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith("Error: react-stack-top-frame\n") && (e = e.slice(29)), (t = e.indexOf("\n")) !== -1 && (e = e.slice(t + 1)), (t = e.indexOf("react_stack_bottom_frame")) !== -1 && (t = e.lastIndexOf("\n", t)), t !== -1) e = e.slice(0, t);
			else return "";
			return e;
		}
		function nt(e) {
			if (Cx === void 0) try {
				throw Error();
			} catch (e) {
				var t = e.stack.trim().match(/\n( *(at )?)/);
				Cx = t && t[1] || "", wx = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
			}
			return "\n" + Cx + e + wx;
		}
		function rt(e, t) {
			if (!e || Tx) return "";
			var n = Ex.get(e);
			if (n !== void 0) return n;
			Tx = !0, n = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
			var r = null;
			r = R.H, R.H = null, function() {
				if (hx === 0) {
					gx = console.log, _x = console.info, vx = console.warn, yx = console.error, bx = console.group, xx = console.groupCollapsed, Sx = console.groupEnd;
					var e = {
						configurable: !0,
						enumerable: !0,
						value: C,
						writable: !0
					};
					Object.defineProperties(console, {
						info: e,
						log: e,
						warn: e,
						error: e,
						group: e,
						groupCollapsed: e,
						groupEnd: e
					});
				}
				hx++;
			}();
			try {
				var i = { DetermineComponentFrameRoot: function() {
					try {
						if (t) {
							var n = function() {
								throw Error();
							};
							if (Object.defineProperty(n.prototype, "props", { set: function() {
								throw Error();
							} }), typeof Reflect == "object" && Reflect.construct) {
								try {
									Reflect.construct(n, []);
								} catch (e) {
									var r = e;
								}
								Reflect.construct(e, [], n);
							} else {
								try {
									n.call();
								} catch (e) {
									r = e;
								}
								n = !1;
								try {
									var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
									Object.defineProperty(e.prototype, "props", {
										configurable: !0,
										set: function() {
											throw Error();
										}
									}), n = !0, new e();
								} finally {
									n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
								}
							}
						} else {
							try {
								throw Error();
							} catch (e) {
								r = e;
							}
							(n = e()) && typeof n.catch == "function" && n.catch(function() {});
						}
					} catch (e) {
						if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
					}
					return [null, null];
				} };
				i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var a = Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot, "name");
				a && a.configurable && Object.defineProperty(i.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var o = i.DetermineComponentFrameRoot(), s = o[0], c = o[1];
				if (s && c) {
					var l = s.split("\n"), u = c.split("\n");
					for (o = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
					for (; o < u.length && !u[o].includes("DetermineComponentFrameRoot");) o++;
					if (a === l.length || o === u.length) for (a = l.length - 1, o = u.length - 1; 1 <= a && 0 <= o && l[a] !== u[o];) o--;
					for (; 1 <= a && 0 <= o; a--, o--) if (l[a] !== u[o]) {
						if (a !== 1 || o !== 1) do
							if (a--, o--, 0 > o || l[a] !== u[o]) {
								var d = "\n" + l[a].replace(" at new ", " at ");
								return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), typeof e == "function" && Ex.set(e, d), d;
							}
						while (1 <= a && 0 <= o);
						break;
					}
				}
			} finally {
				Tx = !1, R.H = r, et(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? nt(l) : "", typeof e == "function" && Ex.set(e, l), l;
		}
		function it(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return nt(e.type);
				case 16: return nt("Lazy");
				case 13: return e.child !== t && t !== null ? nt("Suspense Fallback") : nt("Suspense");
				case 19: return nt("SuspenseList");
				case 0:
				case 15: return rt(e.type, !1);
				case 11: return rt(e.type.render, !1);
				case 1: return rt(e.type, !0);
				case 31: return nt("Activity");
				case 30: return nt("ViewTransition");
				default: return "";
			}
		}
		function at(e) {
			try {
				var t = "", n = null;
				do {
					t += it(e, n);
					var r = e._debugInfo;
					if (r) for (var i = r.length - 1; 0 <= i; i--) {
						var a = r[i];
						if (typeof a.name == "string") {
							var o = t;
							e: {
								var s = a.name, c = a.env, l = a.debugLocation;
								if (l != null) {
									var u = tt(l), d = u.lastIndexOf("\n"), f = d === -1 ? u : u.slice(d + 1);
									if (f.indexOf(s) !== -1) {
										var p = "\n" + f;
										break e;
									}
								}
								p = nt(s + (c ? " [" + c + "]" : ""));
							}
							t = o + p;
						}
					}
					n = e, e = e.return;
				} while (e);
				return t;
			} catch (e) {
				return "\nError generating stack: " + e.message + "\n" + e.stack;
			}
		}
		function ot(e) {
			return (e = e ? e.displayName || e.name : "") ? nt(e) : "";
		}
		function st() {
			if (e5 === null) return null;
			var e = e5._debugOwner;
			return e == null ? null : _e(e);
		}
		function ct() {
			if (e5 === null) return "";
			var e = e5;
			try {
				var t = "";
				switch (e.tag === 6 && (e = e.return), e.tag) {
					case 26:
					case 27:
					case 5:
						t += nt(e.type);
						break;
					case 13:
						t += nt("Suspense");
						break;
					case 19:
						t += nt("SuspenseList");
						break;
					case 31:
						t += nt("Activity");
						break;
					case 30:
						t += nt("ViewTransition");
						break;
					case 0:
					case 15:
					case 1:
						e._debugOwner || t !== "" || (t += ot(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += ot(e.type.render));
				}
				for (; e;) if (typeof e.tag == "number") {
					var n = e;
					e = n._debugOwner;
					var r = n._debugStack;
					if (e && r) {
						var i = tt(r);
						i !== "" && (t += "\n" + i);
					}
				} else if (e.debugStack != null) {
					var a = e.debugStack;
					(e = e.owner) && a && (t += "\n" + tt(a));
				} else break;
				var o = t;
			} catch (e) {
				o = "\nError generating stack: " + e.message + "\n" + e.stack;
			}
			return o;
		}
		function w(e, t, n, r, i, a, o) {
			var s = e5;
			lt(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				lt(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function lt(e) {
			R.getCurrentStack = e === null ? null : ct, t5 = !1, e5 = e;
		}
		function ut(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function dt(e) {
			try {
				return ft(e), !1;
			} catch {
				return !0;
			}
		}
		function ft(e) {
			return "" + e;
		}
		function pt(e, t) {
			if (dt(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, ut(e)), ft(e);
		}
		function mt(e, t) {
			if (dt(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, ut(e)), ft(e);
		}
		function ht(e) {
			if (dt(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", ut(e)), ft(e);
		}
		function gt(e) {
			if (typeof m5 == "function" && h5(e), _5 && typeof _5.setStrictMode == "function") try {
				_5.setStrictMode(g5, e);
			} catch (e) {
				v5 || (v5 = !0, console.error("React instrumentation encountered an error: %o", e));
			}
		}
		function _t(e) {
			var t = e & 42;
			if (t !== 0) return t;
			switch (e & -e) {
				case 1: return 1;
				case 2: return 2;
				case 4: return 4;
				case 8: return 8;
				case 16: return 16;
				case 32: return 32;
				case 64: return 64;
				case 128: return 128;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072: return e & -e;
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return e & 3932160;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432: return e & 62914560;
				case 67108864: return 67108864;
				case 0x8000000: return 0x8000000;
				case 268435456: return 268435456;
				case 536870912: return 536870912;
				case 0x40000000: return 0;
				default: return console.error("Should have found matching lanes. This is a bug in React."), e;
			}
		}
		function vt(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 0x7ffffff;
			return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = _t(n)) : i = _t(o) : i = _t(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = _t(n)) : i = _t(o) : i = _t(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
		}
		function yt(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function bt(e, t) {
			t & 8 && (t |= t & 32);
			var n = e.entangledLanes;
			if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
				var r = 31 - b5(n), i = 1 << r;
				t |= e[r], n &= ~i;
			}
			return t;
		}
		function xt(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 4:
				case 8:
				case 64: return t + 250;
				case 16:
				case 32:
				case 128:
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return t + 5e3;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
				case 67108864:
				case 0x8000000:
				case 268435456:
				case 536870912:
				case 0x40000000: return -1;
				default: return console.error("Should have found matching lanes. This is a bug in React."), -1;
			}
		}
		function St() {
			var e = T5;
			return !((T5 <<= 1) & 62914560) && (T5 = 4194304), e;
		}
		function Ct(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function wt(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function Tt(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - b5(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
		}
		function Et(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - b5(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function en(e, t) {
			var n = t & -t;
			return ((n = n & 42 ? 1 : tn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function tn(e) {
			switch (e) {
				case 2:
					e = 1;
					break;
				case 8:
					e = 4;
					break;
				case 32:
					e = 16;
					break;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					e = 128;
					break;
				case 268435456:
					e = 0x8000000;
					break;
				default: e = 0;
			}
			return e;
		}
		function nn(e, t, n) {
			if (y5) for (e = e.pendingUpdatersLaneMap; 0 < n;) {
				var r = 31 - b5(n), i = 1 << r;
				e[r].add(t), n &= ~i;
			}
		}
		function rn(e, t) {
			if (y5) for (var n = e.pendingUpdatersLaneMap, r = e.memoizedUpdaters; 0 < t;) {
				var i = 31 - b5(t);
				e = 1 << i, i = n[i], 0 < i.size && (i.forEach(function(e) {
					var t = e.alternate;
					t !== null && r.has(t) || r.add(e);
				}), i.clear()), t &= ~e;
			}
		}
		function an(e) {
			return e &= -e, E5 !== 0 && E5 < e ? e7 !== 0 && e7 < e ? e & 0x7ffffff ? t7 : n7 : e7 : E5;
		}
		function on() {
			var e = z.p;
			return e === 0 ? (e = window.event) === void 0 ? t7 : xb(e.type) : e;
		}
		function sn(e, t) {
			var n = z.p;
			try {
				return z.p = e, t();
			} finally {
				z.p = n;
			}
		}
		function cn(e) {
			delete e[i7], delete e[a7], delete e[c7], delete e[l7];
		}
		function ln(e) {
			var t;
			if (t = e[i7]) return t;
			for (var n = e.parentNode; n;) {
				if (t = n[o7] || n[i7]) {
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = t6(e); e !== null;) {
						if (n = e[i7]) return n;
						e = t6(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function un(e) {
			if (e = e[i7] || e[o7]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function dn(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function fn(e) {
			var t = e[u7];
			return t ||= e[u7] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			};
		}
		function pn(e) {
			e[d7] = !0;
		}
		function mn(e) {
			e[f7] = void 0;
		}
		function hn(e, t) {
			gn(e, t), gn(e + "Capture", t);
		}
		function gn(e, t) {
			m7[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), m7[e] = t;
			var n = e.toLowerCase();
			for (h7[n] = e, e === "onDoubleClick" && (h7.ondblclick = e), e = 0; e < t.length; e++) p7.add(t[e]);
		}
		function _n(e, t) {
			g7[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function vn(e) {
			return n5.call(y7, e) ? !0 : n5.call(v7, e) ? !1 : _7.test(e) ? y7[e] = !0 : (v7[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function yn() {
			var e = B;
			return B = !1, e;
		}
		function bn(e, t, n) {
			if (vn(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object":
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return (e = t.toLowerCase() === "nonce" ? e.nonce : e.getAttribute(t)) === "" && !0 === n || (pt(n, t), e === "" + n ? n : e);
			}
		}
		function xn(e, t, n) {
			if (vn(t)) {
				if (n === null) e.removeAttribute(t);
				else {
					switch (typeof n) {
						case "undefined":
						case "function":
						case "symbol":
							e.removeAttribute(t);
							return;
						case "boolean":
							var r = t.toLowerCase().slice(0, 5);
							if (r !== "data-" && r !== "aria-") {
								e.removeAttribute(t);
								return;
							}
					}
					pt(n, t), e.setAttribute(t, n);
				}
			}
		}
		function Sn(e, t, n) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(t);
						return;
				}
				pt(n, t), e.setAttribute(t, n);
			}
		}
		function Cn(e, t, n, r) {
			if (r === null) e.removeAttribute(n);
			else {
				switch (typeof r) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(n);
						return;
				}
				pt(r, n), e.setAttributeNS(t, n, r);
			}
		}
		function wn(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return ht(e), e;
				default: return "";
			}
		}
		function Tn(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function En(e) {
			if (!e._valueTracker) {
				var t = Tn(e) ? "checked" : "value";
				e._valueTracker = function(e, t, n) {
					var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
					if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
						var i = r.get, a = r.set;
						return Object.defineProperty(e, t, {
							configurable: !0,
							get: function() {
								return i.call(this);
							},
							set: function(e) {
								ht(e), n = "" + e, a.call(this, e);
							}
						}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
							getValue: function() {
								return n;
							},
							setValue: function(e) {
								ht(e), n = "" + e;
							},
							stopTracking: function() {
								e._valueTracker = null, delete e[t];
							}
						};
					}
				}(e, t, "" + e[t]);
			}
		}
		function er(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = Tn(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
		}
		function tr(e) {
			return e.replace(b7, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function nr(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || S7 || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", st() || "A component", t.type), S7 = !0), t.value === void 0 || t.defaultValue === void 0 || x7 || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", st() || "A component", t.type), x7 = !0);
		}
		function rr(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (pt(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + wn(t)) : e.value !== "" + wn(t) && (e.value = "" + wn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ar(e, wn(n)) : o === "number" && e.value == t ? ar(e, wn(e.value)) : ar(e, wn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (pt(s, "name"), e.name = "" + wn(s)) : e.removeAttribute("name");
		}
		function ir(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (pt(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					En(e);
					return;
				}
				n = n == null ? "" : "" + wn(n), t = t == null ? n : "" + wn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (pt(o, "name"), e.name = o), En(e);
		}
		function ar(e, t) {
			e.defaultValue !== "" + t && (e.defaultValue = "" + t);
		}
		function or(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? l8.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || w7 || (w7 = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || T7 || (T7 = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || C7 || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), C7 = !0);
		}
		function sr() {
			var e = st();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function cr(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + wn(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function lr(e, t) {
			for (e = 0; e < e9.length; e++) {
				var n = e9[e];
				if (t[n] != null) {
					var r = ox(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, sr()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, sr());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || E7 || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), E7 = !0);
		}
		function ur(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || t9 || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", st() || "A component"), t9 = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function dr(e, t, n) {
			t != null && ((t = "" + wn(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + wn(n);
		}
		function fr(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
					if (ox(r)) {
						if (1 < r.length) throw Error("<textarea> can only have at most one child.");
						r = r[0];
					}
					n = r;
				}
				t = n ??= "";
			}
			n = wn(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), En(e);
		}
		function pr(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? pr(e.children[0], t) : e;
		}
		function mr(e) {
			return "  " + "  ".repeat(e);
		}
		function hr(e) {
			return "+ " + "  ".repeat(e);
		}
		function gr(e) {
			return "- " + "  ".repeat(e);
		}
		function _r(e) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return e.type;
				case 16: return "Lazy";
				case 31: return "Activity";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 0:
				case 15: return (e = e.type).displayName || e.name || null;
				case 11: return (e = e.type.render).displayName || e.name || null;
				case 1: return (e = e.type).displayName || e.name || null;
				default: return null;
			}
		}
		function vr(e, t) {
			return n9.test(e) ? (e = JSON.stringify(e)).length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}" : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function yr(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return hr(n) + vr(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), hr(n) + vr(e, r) + "\n" + gr(n) + vr(t, r) + "\n";
			}
			return mr(n) + vr(e, r) + "\n";
		}
		function br(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function xr(e, t) {
			switch (typeof e) {
				case "string": return (e = JSON.stringify(e)).length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (ox(e)) return "[...]";
					if (e.$$typeof === m8) return (t = ge(e.type)) ? "<" + t + ">" : "<...>";
					var n = br(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = xr(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
								n += n === "" ? "..." : ", ...";
								break;
							}
							n += (n === "" ? "" : ",") + r + ":" + i;
						}
						return "{" + n + "}";
					}
					return n;
				case "function": return (t = e.displayName || e.name) ? "function " + t : "function";
				default: return String(e);
			}
		}
		function Sr(e, t) {
			return typeof e != "string" || n9.test(e) ? "{" + xr(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function Cr(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = Sr(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function wr(e, t, n) {
			var r = "", i = L({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = xr(e[a], o);
				t.hasOwnProperty(a) ? (o = xr(t[a], o), r += hr(n) + a + ": " + s + "\n", r += gr(n) + a + ": " + o + "\n") : r += hr(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = xr(i[c], 120 - 2 * n - c.length - 2), r += gr(n) + c + ": " + e + "\n");
			return r;
		}
		function Tr(e, t) {
			var n = _r(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += Tr(e, t), e = e.sibling;
				return n;
			}
			return mr(t) + "<" + n + ">\n";
		}
		function Er(e, t) {
			var n = pr(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return mr(t) + "...\n" + Er(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += mr(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = yr(i, e.serverProps, t), t++;
			else if ((a = _r(e.fiber)) !== null) {
				if (e.serverProps === void 0) {
					r = t;
					var o = 120 - 2 * r - a.length - 2, s = "";
					for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
						var c = Sr(i[l], 15);
						if (o -= l.length + c.length + 2, 0 > o) {
							s += " ...";
							break;
						}
						s += " " + l + "=" + c;
					}
					r = mr(r) + "<" + a + s + ">\n", t++;
				} else e.serverProps === null ? (r = Cr(a, i, hr(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = function(e, t, n, r) {
					var i = "", a = /* @__PURE__ */ new Map();
					for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
					if (a.size === 1 && a.has("children")) i += Cr(e, t, mr(r));
					else {
						for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
							var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
							if (c !== void 0) {
								a.delete(o.toLowerCase());
								var l = t[o];
								c = n[c];
								var u = Sr(l, s);
								s = Sr(c, s), typeof l == "object" && l && typeof c == "object" && c && br(l) === "Object" && br(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += mr(r + 1) + o + "={{\n" + wr(l, c, r + 2) + mr(r + 1) + "}}\n" : (i += hr(r + 1) + o + "=" + u + "\n", i += gr(r + 1) + o + "=" + s + "\n");
							} else i += mr(r + 1) + o + "=" + Sr(t[o], s) + "\n";
						}
						a.forEach(function(e) {
							if (e !== "children") {
								var t = 120 - 2 * (r + 1) - e.length - 1;
								i += gr(r + 1) + e + "=" + Sr(n[e], t) + "\n";
							}
						}), i = i === "" ? mr(r) + "<" + e + ">\n" : mr(r) + "<" + e + "\n" + i + mr(r) + ">\n";
					}
					return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += yr(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + yr("" + t, null, r + 1) : i + yr("" + t, void 0, r + 1)), i;
				}(a, i, e.serverProps, t), t++);
			}
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) (o = e.children[a]).fiber === i ? (l += Er(o, t), a++) : l += Tr(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += mr(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (gr(t) + vr(a, 120 - 2 * t) + "\n") : l + Cr(a.type, a.props, gr(t));
			return n + r + l;
		}
		function ei(e) {
			try {
				return "\n\n" + Er(e, 0);
			} catch {
				return "";
			}
		}
		function ti(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : ei(i).replaceAll(/^[+-]/gm, ">");
		}
		function ni(e, t) {
			var n = L({}, e || s9), r = { tag: t };
			return i9.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), a9.indexOf(t) !== -1 && (n.pTagInButtonScope = null), r9.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function ri(e, t, n) {
			switch (t) {
				case "tr": return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
				case "tbody":
				case "thead":
				case "tfoot": return e === "tr" || e === "style" || e === "script" || e === "template";
				case "colgroup": return e === "col" || e === "template";
				case "table": return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
				case "head": return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
				case "html":
					if (n) break;
					return e === "head" || e === "body" || e === "frameset";
				case "frameset": return e === "frame";
				case "#document": if (!n) return e === "html";
			}
			switch (e) {
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
				case "rp":
				case "rt": return o9.indexOf(t) === -1;
				case "caption":
				case "col":
				case "colgroup":
				case "input": return t !== "select";
				case "frameset":
				case "frame":
				case "tbody":
				case "td":
				case "tfoot":
				case "th":
				case "thead":
				case "tr": return t == null;
				case "head": return n || t === null;
				case "html": return n && t === "#document" || t === null;
				case "body": return n && (t === "#document" || t === "html") || t === null;
			}
			return !0;
		}
		function ii(e, t) {
			for (; e;) {
				switch (e.tag) {
					case 5:
					case 26:
					case 27: if (e.type === t) return e;
				}
				e = e.return;
			}
			return null;
		}
		function ai(e, t) {
			t ||= s9;
			var n = t.current;
			if (t = (n = ri(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : function(e, t) {
				switch (e) {
					case "address":
					case "article":
					case "aside":
					case "blockquote":
					case "center":
					case "details":
					case "dialog":
					case "dir":
					case "div":
					case "dl":
					case "fieldset":
					case "figcaption":
					case "figure":
					case "footer":
					case "header":
					case "hgroup":
					case "main":
					case "menu":
					case "nav":
					case "ol":
					case "p":
					case "section":
					case "summary":
					case "ul":
					case "pre":
					case "listing":
					case "table":
					case "hr":
					case "xmp":
					case "h1":
					case "h2":
					case "h3":
					case "h4":
					case "h5":
					case "h6": return t.pTagInButtonScope;
					case "form": return t.formTag || t.pTagInButtonScope;
					case "li": return t.listItemTagAutoclosing;
					case "dd":
					case "dt": return t.dlItemTagAutoclosing;
					case "button": return t.buttonTagInScope;
					case "a": return t.aTagInScope;
					case "nobr": return t.nobrTagInScope;
				}
				return null;
			}(e, t), !(t = n || t)) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, c9[t]) return !1;
			c9[t] = !0;
			var i = (t = e5) ? ii(t.return, r) : null, a = t !== null && i !== null ? ti(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || w(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function oi(e, t, n) {
			if (n || ri("#text", t, !1)) return !0;
			if (n = "#text|" + t, c9[n]) return !1;
			c9[n] = !0;
			var r = (n = e5) ? ii(n, t) : null;
			return n = n !== null && r !== null ? ti(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function si(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function ci(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? g9.hasOwnProperty(t) && g9[t] || (g9[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, t.replace(p9, "ms-").replace(m9, function(e, t) {
				return t.toUpperCase();
			}))) : f9.test(t) ? g9.hasOwnProperty(t) && g9[t] || (g9[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !h9.test(n) || _9.hasOwnProperty(n) && _9[n] || (_9[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(h9, ""))), typeof n == "number" && (isNaN(n) ? v9 || (v9 = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || y9 || (y9 = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || b9.has(t) ? t === "float" ? e.cssFloat = n : (mt(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function li(e, t, n) {
			if (t != null && typeof t != "object") throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			if (t && Object.freeze(t), e = e.style, n != null) {
				if (t) {
					var r = {};
					if (n) {
						for (var i in n) if (n.hasOwnProperty(i) && !t.hasOwnProperty(i)) for (var a = l9[i] || [i], o = 0; o < a.length; o++) r[a[o]] = i;
					}
					for (var s in t) if (t.hasOwnProperty(s) && (!n || n[s] !== t[s])) for (i = l9[s] || [s], a = 0; a < i.length; a++) r[i[a]] = s;
					for (var c in s = {}, t) for (i = l9[c] || [c], a = 0; a < i.length; a++) s[i[a]] = c;
					for (var l in c = {}, r) if (i = r[l], (a = s[l]) && i !== a && (o = i + "," + a, !c[o])) {
						c[o] = !0, o = console;
						var u = t[i];
						o.error.call(o, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", u == null || typeof u == "boolean" || u === "" ? "Removing" : "Updating", i, a);
					}
				}
				for (var d in n) !n.hasOwnProperty(d) || t != null && t.hasOwnProperty(d) || (d.indexOf("--") === 0 ? e.setProperty(d, "") : d === "float" ? e.cssFloat = "" : e[d] = "", B = !0);
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && (ci(e, f, l), B = !0);
			} else for (r in t) t.hasOwnProperty(r) && ci(e, r, t[r]);
		}
		function ui(e) {
			if (e.indexOf("-") === -1) return !1;
			switch (e) {
				case "annotation-xml":
				case "color-profile":
				case "font-face":
				case "font-face-src":
				case "font-face-uri":
				case "font-face-format":
				case "font-face-name":
				case "missing-glyph": return !1;
				default: return !0;
			}
		}
		function di(e) {
			return C9.get(e) || e;
		}
		function fi(e, t) {
			if (n5.call(E9, t) && E9[t]) return !0;
			if (tS.test(t)) {
				if (e = "aria-" + t.slice(4).toLowerCase(), (e = T9.hasOwnProperty(e) ? e : null) == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), E9[t] = !0;
				if (t !== e) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e), E9[t] = !0;
			}
			if (eS.test(t)) {
				if (e = t.toLowerCase(), (e = T9.hasOwnProperty(e) ? e : null) == null) return E9[t] = !0, !1;
				t !== e && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e), E9[t] = !0);
			}
			return !0;
		}
		function pi(e, t, n, r) {
			if (n5.call(rS, t) && rS[t]) return !0;
			var i = t.toLowerCase();
			if (i === "onfocusin" || i === "onfocusout") return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), rS[t] = !0;
			if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) return !0;
			if (r != null) {
				if (e = r.possibleRegistrationNames, r.registrationNameDependencies.hasOwnProperty(t)) return !0;
				if ((r = e.hasOwnProperty(i) ? e[i] : null) != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, r), rS[t] = !0;
				if (iS.test(t)) return console.error("Unknown event handler property `%s`. It will be ignored.", t), rS[t] = !0;
			} else if (iS.test(t)) return aS.test(t) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), rS[t] = !0;
			if (oS.test(t) || sS.test(t)) return !0;
			if (i === "innerhtml") return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), rS[t] = !0;
			if (i === "aria") return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), rS[t] = !0;
			if (i === "is" && n != null && typeof n != "string") return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n), rS[t] = !0;
			if (typeof n == "number" && isNaN(n)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), rS[t] = !0;
			if (w9.hasOwnProperty(i)) {
				if ((i = w9[i]) !== t) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, i), rS[t] = !0;
			} else if (t !== i) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, i), rS[t] = !0;
			switch (t) {
				case "dangerouslySetInnerHTML":
				case "children":
				case "style":
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent": return !0;
			}
			switch (typeof n) {
				case "boolean": switch (t) {
					case "autoFocus":
					case "checked":
					case "multiple":
					case "muted":
					case "selected":
					case "contentEditable":
					case "spellCheck":
					case "draggable":
					case "value":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "credentialless":
					case "default":
					case "defer":
					case "disabled":
					case "disablePictureInPicture":
					case "disableRemotePlayback":
					case "formNoValidate":
					case "hidden":
					case "loop":
					case "noModule":
					case "noValidate":
					case "open":
					case "playsInline":
					case "readOnly":
					case "required":
					case "reversed":
					case "scoped":
					case "seamless":
					case "itemScope":
					case "capture":
					case "download":
					case "inert": return !0;
					default: return (i = t.toLowerCase().slice(0, 5)) === "data-" || i === "aria-" || (n ? console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.", n, t, t, n, t) : console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", n, t, t, n, t, t, t), rS[t] = !0);
				}
				case "function":
				case "symbol": return rS[t] = !0, !1;
				case "string": if (n === "false" || n === "true") {
					switch (t) {
						case "checked":
						case "selected":
						case "multiple":
						case "muted":
						case "allowFullScreen":
						case "async":
						case "autoPlay":
						case "controls":
						case "credentialless":
						case "default":
						case "defer":
						case "disabled":
						case "disablePictureInPicture":
						case "disableRemotePlayback":
						case "formNoValidate":
						case "hidden":
						case "loop":
						case "noModule":
						case "noValidate":
						case "open":
						case "playsInline":
						case "readOnly":
						case "required":
						case "reversed":
						case "scoped":
						case "seamless":
						case "itemScope":
						case "inert": break;
						default: return !0;
					}
					console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : "Although this works, it will not work as expected if you pass the string \"false\".", t, n), rS[t] = !0;
				}
			}
			return !0;
		}
		function mi(e) {
			return cS.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function hi() {}
		function gi(e) {
			return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function _i(e) {
			var t = un(e);
			if (t && (e = t.stateNode)) {
				var n = e[a7] || null;
				switch (e = t.stateNode, t.type) {
					case "input":
						if (rr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (pt(t, "name"), n = n.querySelectorAll("input[name=\"" + tr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[a7] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									rr(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && er(r);
						}
						break;
					case "textarea":
						dr(e, n.value, n.defaultValue);
						break;
					case "select": (t = n.value) != null && cr(e, !!n.multiple, t, !1);
				}
			}
		}
		function vi(e, t, n) {
			if (fS) return e(t, n);
			fS = !0;
			try {
				return e(t);
			} finally {
				if (fS = !1, (uS !== null || dS !== null) && (v0(), uS && (t = uS, e = dS, dS = uS = null, _i(t), e))) for (t = 0; t < e.length; t++) _i(e[t]);
			}
		}
		function yi(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[a7] || null;
			if (r === null) return null;
			switch (n = r[t], t) {
				case "onClick":
				case "onClickCapture":
				case "onDoubleClick":
				case "onDoubleClickCapture":
				case "onMouseDown":
				case "onMouseDownCapture":
				case "onMouseMove":
				case "onMouseMoveCapture":
				case "onMouseUp":
				case "onMouseUpCapture":
				case "onMouseEnter":
					(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
					break;
				default: e = !1;
			}
			if (e) return null;
			if (n && typeof n != "function") throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
			return n;
		}
		function bi() {
			if (vS) return vS;
			var e, t = _S, n = t.length, r, i = "value" in gS ? gS.value : gS.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return vS = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function xi(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function Si() {
			return !0;
		}
		function Ci() {
			return !1;
		}
		function wi(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Si : Ci, this.isPropagationStopped = Ci, this;
			}
			return L(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Si);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Si);
				},
				persist: function() {},
				isPersistent: Si
			}), t;
		}
		function Ti(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = lC[e]) ? !!t[e] : !1;
		}
		function Ei() {
			return Ti;
		}
		function ea(e, t) {
			switch (e) {
				case "keyup": return _C.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== vC;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function ta(e) {
			return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
		}
		function na(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!ew[e.type] : t === "textarea";
		}
		function ra(e, t, n, r) {
			uS ? dS ? dS.push(r) : dS = [r] : uS = r, t = wy(t, "onChange"), 0 < t.length && (n = new bS("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function ia(e) {
			vy(e, 0);
		}
		function aa(e) {
			if (er(dn(e))) return e;
		}
		function oa(e, t) {
			if (e === "change") return t;
		}
		function sa() {
			tw && (tw.detachEvent("onpropertychange", ca), nw = tw = null);
		}
		function ca(e) {
			if (e.propertyName === "value" && aa(nw)) {
				var t = [];
				ra(t, nw, e, gi(e)), vi(ia, t);
			}
		}
		function la(e, t, n) {
			e === "focusin" ? (sa(), tw = t, nw = n, tw.attachEvent("onpropertychange", ca)) : e === "focusout" && sa();
		}
		function ua(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return aa(nw);
		}
		function da(e, t) {
			if (e === "click") return aa(t);
		}
		function fa(e, t) {
			if (e === "input" || e === "change") return aa(t);
		}
		function pa(e, t) {
			if (iw(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!n5.call(t, i) || !iw(e[i], t[i])) return !1;
			}
			return !0;
		}
		function ma(e) {
			if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function ha(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function ga(e, t) {
			var n = ha(e);
			e = 0;
			for (var r; n;) {
				if (n.nodeType === 3) {
					if (r = e + n.textContent.length, e <= t && r >= t) return {
						node: n,
						offset: t - e
					};
					e = r;
				}
				e: {
					for (; n;) {
						if (n.nextSibling) {
							n = n.nextSibling;
							break e;
						}
						n = n.parentNode;
					}
					n = void 0;
				}
				n = ha(n);
			}
		}
		function _a(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _a(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function va(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = ma(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = ma(e.document);
			}
			return t;
		}
		function ya(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function ba(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			lw || ow == null || ow !== ma(r) || (r = ow, "selectionStart" in r && ya(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), cw && pa(cw, r) || (cw = r, r = wy(sw, "onSelect"), 0 < r.length && (t = new bS("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = ow)));
		}
		function xa(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function Sa(e) {
			if (dw[e]) return dw[e];
			if (!uw[e]) return e;
			var t = uw[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in fw) return dw[e] = t[n];
			return e;
		}
		function Ca(e, t) {
			bw.set(e, t), hn(t, [e]);
		}
		function wa(e, t) {
			if (e.name != null && e.name !== "auto") return e.name;
			if (t.autoName !== null) return t.autoName;
			e = gI.identifierPrefix;
			var n = Sw++;
			return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
		}
		function Ta(e) {
			if (e == null || typeof e == "string") return e;
			var t = null, n = TI;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e[n[r]];
				if (i != null) {
					if (i === "none") return "none";
					t = t == null ? i : t + (" " + i);
				}
			}
			return t ?? e.default;
		}
		function Ea(e, t) {
			return e = Ta(e), (t = Ta(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
		}
		function eo(e) {
			for (var t = nT, n = 0; n < e.length && n < oT; n++) {
				var r = e[n];
				if (typeof r == "object" && r) {
					if (ox(r) && r.length === 2 && typeof r[0] == "string") {
						if (t !== nT && t !== aT) return rT;
						t = aT;
					} else return rT;
				} else {
					if (typeof r == "function" || typeof r == "string" && 50 < r.length || t !== nT && t !== iT || typeof r == "bigint") return rT;
					t = iT;
				}
			}
			return t;
		}
		function to(e, t, n, r) {
			if (!ArrayBuffer.isView(e)) {
				var i = 0, a;
				for (a in e) if (n5.call(e, a) && a[0] !== "_" && (i++, ro(a, e[a], t, n, r), i >= oT)) {
					t.push([r + "\xA0\xA0".repeat(n) + "Only " + oT + " properties are shown. React will not log more properties of this object.", ""]);
					break;
				}
			}
		}
		function no(e) {
			return "$$typeof" in e && n5.call(e, "$$typeof") ? e.$$typeof : void 0;
		}
		function ro(e, t, n, r, i) {
			switch (typeof t) {
				case "object":
					if (t === null) {
						t = "null";
						break;
					}
					if (no(t) === m8) {
						var a = ge(t.type) || "…", o = t.key;
						t = t.props;
						var s = Object.keys(t), c = s.length;
						if (o == null && c === 0) {
							t = "<" + a + " />";
							break;
						}
						if (3 > r || c === 1 && s[0] === "children" && o == null) {
							t = "<" + a + " … />";
							break;
						}
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && ro("key", o, n, r + 1, i), e = !1, o = 0, t) if (o++, l === "children" ? t.children != null && (!ox(t.children) || 0 < t.children.length) && (e = !0) : n5.call(t, l) && l[0] !== "_" && ro(l, t[l], n, r + 1, i), o >= oT) break;
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), ArrayBuffer.isView(t)) {
						t = t.length, t = typeof t == "number" ? a + "(" + t + ")" : a;
						break;
					}
					if (a === "Array") {
						if (l = t.length > oT, (o = eo(t)) === iT || o === nT) {
							t = JSON.stringify(l ? t.slice(0, oT).concat("…") : t);
							break;
						}
						if (o === aT) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length && e < oT; e++) a = t[e], ro(a[0], a[1], n, r + 1, i);
							l && ro(oT.toString(), "…", n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, ro(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, ro(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && to(t, n, r + 1, i);
					return;
				case "function":
					t = t.name, t = t === "" || typeof t != "string" ? "() => {}" : t + "() {}";
					break;
				case "string":
					t = t === tT ? "…" : JSON.stringify(1024 <= t.length ? t.slice(0, 1023) + "…" : t);
					break;
				case "undefined":
					t = "undefined";
					break;
				case "boolean":
					t = t ? "true" : "false";
					break;
				default: t = String(t);
			}
			n.push([i + "\xA0\xA0".repeat(r) + e, t]);
		}
		function io(e, t, n, r) {
			var i = !0, a = 0;
			for (s in e) {
				if (a > oT) {
					n.push(["Previous object has more than " + oT + " properties. React will not attempt to diff objects with too many properties.", ""]), i = !1;
					break;
				}
				s in t || (n.push([sT + "\xA0\xA0".repeat(r) + s, "…"]), i = !1), a++;
			}
			for (var o in a = 0, t) {
				if (a > oT) {
					n.push(["Next object has more than " + oT + " properties. React will not attempt to diff objects with too many properties.", ""]), i = !1;
					break;
				}
				if (o in e) {
					var s = e[o], c = t[o];
					if (s !== c) {
						if (r === 0 && o === "children") {
							i = "\xA0\xA0".repeat(r) + o, n.push([sT + i, "…"], [cT + i, "…"]), i = !1;
							continue;
						}
						if (!(3 <= r)) {
							if (typeof s == "object" && typeof c == "object" && s !== null && c !== null && no(s) === no(c)) {
								if (no(c) === m8) {
									if (s.type === c.type && s.key === c.key) {
										s = ge(c.type) || "…", i = "\xA0\xA0".repeat(r) + o, s = "<" + s + " … />", n.push([sT + i, s], [cT + i, s]), i = !1;
										continue;
									}
								} else {
									var l = Object.prototype.toString.call(s), u = Object.prototype.toString.call(c);
									if (l === u && (u === "[object Object]" || u === "[object Array]")) {
										l = [lT + "\xA0\xA0".repeat(r) + o, u === "[object Array]" ? "Array" : ""], n.push(l), u = n.length, io(s, c, n, r + 1) ? u === n.length && (l[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
										continue;
									}
								}
							} else if (typeof s == "function" && typeof c == "function" && s.name === c.name && s.length === c.length && (l = Function.prototype.toString.call(s), u = Function.prototype.toString.call(c), l === u)) {
								s = c.name === "" ? "() => {}" : c.name + "() {}", n.push([lT + "\xA0\xA0".repeat(r) + o, s + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						ro(o, s, n, r, sT), ro(o, c, n, r, cT), i = !1;
					}
				} else n.push([cT + "\xA0\xA0".repeat(r) + o, "…"]), i = !1;
				a++;
			}
			return i;
		}
		function ao(e) {
			H = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 0x7c000000 ? "Idle" : "Other";
		}
		function oo(e, t, n, r) {
			uT && (mT.start = t, mT.end = n, pT.color = "warning", pT.tooltipText = r, pT.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, mT)) : performance.measure(r, mT), performance.clearMeasures(r));
		}
		function so(e, t, n) {
			oo(e, t, n, "Reconnect");
		}
		function co(e, t, n, r, i) {
			var a = S(e);
			if (a !== null && uT) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				s = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				r = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [hT], l = io(o.memoizedProps, l, c, 0), 1 < c.length ? (l && !fT && (o.lanes & i) === 0 && 100 < e.actualDuration ? (fT = !0, c[0] = _T, pT.color = "warning", pT.tooltipText = gT) : (pT.color = s, pT.tooltipText = a), pT.properties = c, mT.start = t, mT.end = n, e = "​" + a, r == null ? performance.measure(e, mT) : r.run(performance.measure.bind(performance, e, mT)), performance.clearMeasures(e)) : r == null ? console.timeStamp(a, t, n, dT, void 0, s) : r.run(console.timeStamp.bind(console, a, t, n, dT, void 0, s))) : r == null ? console.timeStamp(a, t, n, dT, void 0, s) : r.run(console.timeStamp.bind(console, a, t, n, dT, void 0, s));
			}
		}
		function lo(e, t, n, r) {
			if (uT) {
				var i = S(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && ro("key", e.key, o, 0, ""), e.memoizedProps !== null && to(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
						start: t,
						end: n,
						detail: { devtools: {
							color: "error",
							track: dT,
							tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
							properties: o
						} }
					}, i = "​" + i, a ? a.run(performance.measure.bind(performance, i, e)) : performance.measure(i, e), performance.clearMeasures(i);
				}
			}
		}
		function uo(e, t, n, r, i) {
			if (i !== null) {
				if (uT) {
					var a = S(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && ro("key", e.key, r, 0, ""), e.memoizedProps !== null && to(e.memoizedProps, r, 0, ""), t = {
							start: t,
							end: n,
							detail: { devtools: {
								color: "error",
								track: dT,
								tooltipText: "A lifecycle or effect errored",
								properties: r
							} }
						}, e = e._debugTask, n = "​" + a, e ? e.run(performance.measure.bind(performance, n, t)) : performance.measure(n, t), performance.clearMeasures(n);
					}
				}
			} else (a = S(e)) !== null && uT && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, dT, void 0, i)) : console.timeStamp(a, t, n, dT, void 0, i));
		}
		function fo(e, t, n, r) {
			!uT || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, H, V, n)) : console.timeStamp("Prewarm", e, t, H, V, n));
		}
		function po(e, t, n, r) {
			!uT || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, H, V, n)) : console.timeStamp("Suspended", e, t, H, V, n));
		}
		function mo(e, t, n, r) {
			!uT || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, H, V, "error")) : console.timeStamp("Errored", e, t, H, V, "error"));
		}
		function ho(e, t, n, r, i) {
			if (uT && !(t <= e)) {
				for (var a = [], o = 0; o < n.length; o++) {
					var s = n[o].value;
					a.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "error",
						track: H,
						trackGroup: V,
						tooltipText: r ? "Remaining Effects Errored" : "Commit Errored",
						properties: a
					} }
				}, i ? i.run(performance.measure.bind(performance, "Errored", e)) : performance.measure("Errored", e), performance.clearMeasures("Errored");
			}
		}
		function go(e, t, n, r, i) {
			n === null ? !uT || t <= e || (i ? i.run(console.timeStamp.bind(console, r ? "Commit Interrupted View Transition" : "Commit", e, t, H, V, r ? "error" : "secondary-dark")) : console.timeStamp(r ? "Commit Interrupted View Transition" : "Commit", e, t, H, V, r ? "error" : "secondary-dark")) : ho(e, t, n, !1, i);
		}
		function _o(e, t, n) {
			!uT || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, H, V, "secondary-dark")) : console.timeStamp("Animating", e, t, H, V, "secondary-dark"));
		}
		function vo() {
			for (var e = xT, t = ST = xT = 0; t < e;) {
				var n = bT[t];
				bT[t++] = null;
				var r = bT[t];
				bT[t++] = null;
				var i = bT[t];
				bT[t++] = null;
				var a = bT[t];
				if (bT[t++] = null, r !== null && i !== null) {
					var o = r.pending;
					o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
				}
				a !== 0 && So(n, i, a);
			}
		}
		function yo(e, t, n, r) {
			bT[xT++] = e, bT[xT++] = t, bT[xT++] = n, bT[xT++] = r, ST |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
		}
		function bo(e, t, n, r) {
			return yo(e, t, n, r), Co(e);
		}
		function xo(e, t) {
			return yo(e, null, null, t), Co(e);
		}
		function So(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & vT || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - b5(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function Co(e) {
			if (rL > nL) throw cL = rL = 0, lL = iL = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			cL > sL && (cL = 0, lL = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && iy(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && iy(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function wo(e) {
			if (wT === null) return e;
			var t = wT(e);
			return t === void 0 ? e : t.current;
		}
		function To(e, t) {
			if (wT === null) return !1;
			var n = wT, r = e.elementType;
			t = t.type;
			var i = !1, a = typeof t == "object" && t ? t.$$typeof : null;
			switch (e.tag) {
				case 1:
					typeof t == "function" && (i = !0);
					break;
				case 0:
					(typeof t == "function" || a === T8) && (i = !0);
					break;
				case 11:
					(a === x8 || a === T8) && (i = !0);
					break;
				case 14:
				case 15:
					(a === w8 || a === T8) && (i = !0);
					break;
				default: return !1;
			}
			return !!(i && (e = n(r)) !== void 0 && e === n(t));
		}
		function Eo(e) {
			wT !== null && typeof WeakSet == "function" && (TT === null && (TT = /* @__PURE__ */ new WeakSet()), TT.add(e));
		}
		function es(e, t, n) {
			do {
				var r = e, i = r.alternate, a = r.child, o = r.sibling, s = r.tag, c = r.type, l = r.elementType, u = null;
				switch (r = null, s) {
					case 0:
					case 1:
						u = c;
						break;
					case 15:
						u = c, r = l;
						break;
					case 14:
						r = l;
						break;
					case 11: u = c.render, r = l;
				}
				if (wT === null) throw Error("Expected resolveFamily to be set during hot reload.");
				var d = wT;
				if (c = l = !1, u !== null && (u = d(u)) !== void 0 && (n.has(u) ? c = !0 : t.has(u) && (s === 1 ? c = !0 : l = !0)), c || r === null || ((s = d(r)) !== void 0 && n.has(s) || typeof r == "object" && r.$$typeof === T8 && (s = r._payload)._status === 1 && (s = d(s._result.default)) !== void 0 && n.has(s)) && (c = !0), TT !== null && (TT.has(e) || i !== null && TT.has(i)) && (c = !0), c && (e._debugNeedsRemount = !0), (c || l) && (i = xo(e, 2)) !== null && p0(i, e, 2), a === null || c || es(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function ts(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, rE || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function ns(e) {
			return !(!(e = e.prototype) || !e.isReactComponent);
		}
		function rs(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = g(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
				case 14:
				case 1:
				case 11: n.type = wo(e.type);
			}
			return n;
		}
		function is(e, t) {
			e.flags &= 0x47f00002;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function as(e, t, n, r, i, a) {
			var o = 0, s = wo(e);
			if (typeof s == "function") ns(s) && (o = 1);
			else if (typeof s == "string") o = we(), o = function(e, t, n) {
				var r = !n.ancestorInfo.containerTagInScope;
				if (n.context === rz || t.itemProp != null) return !r || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e), !1;
				switch (e) {
					case "meta":
					case "title": return !0;
					case "style":
						if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
							r && console.error("Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel=\"stylesheet\" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence=\"default\"` and `href=\"some unique resource identifier\"`.");
							break;
						}
						return !0;
					case "link":
						if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
							if (t.rel === "stylesheet" && typeof t.precedence == "string") {
								e = t.href;
								var i = t.onError, a = t.disabled;
								n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = g2(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
							}
							r && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t.onError || t.onLoad) && console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));
							break;
						}
						return t.rel !== "stylesheet" || (e = t.precedence, t = t.disabled, typeof e != "string" && r && console.error("Cannot render a <link rel=\"stylesheet\" /> outside the main document without knowing its precedence. Consider adding precedence=\"default\" or moving it into the root <head> tag."), typeof e == "string" && t == null);
					case "script":
						if (!(e = t.async && typeof t.async != "function" && typeof t.async != "symbol") || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
							r && (e ? t.onLoad || t.onError ? console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async=\"\" or moving it into the root <head> tag."));
							break;
						}
						return !0;
					case "noscript":
					case "template": r && console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
				}
				return !1;
			}(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else e: switch (s) {
				case E8: return t = g(31, n, t, i), t.elementType = E8, t.lanes = a, t;
				case g8: return ss(n.children, i, a, t);
				case _8:
					o = 8, i |= eE, i |= tE;
					break;
				case v8: return e = n, r = i, typeof e.id != "string" && console.error("Profiler must specify an \"id\" of type `string` as a prop. Received the type `%s` instead.", typeof e.id), t = g(12, e, t, r | W), t.elementType = v8, t.lanes = a, t.stateNode = {
					effectDuration: 0,
					passiveEffectDuration: 0
				}, t;
				case S8: return t = g(13, n, t, i), t.elementType = S8, t.lanes = a, t;
				case C8: return t = g(19, n, t, i), t.elementType = C8, t.lanes = a, t;
				case ex:
				case nx: return e = i | nE, t = g(30, n, t, e), t.elementType = nx, t.lanes = a, t.stateNode = {
					autoName: null,
					paired: null,
					clones: null,
					ref: null
				}, t;
				default:
					if (typeof s == "object" && s) switch (s.$$typeof) {
						case b8:
							o = 10;
							break e;
						case y8:
							o = 9;
							break e;
						case x8:
							o = 11;
							break e;
						case w8:
							o = 14;
							break e;
						case T8:
							o = 16, s = null;
							break e;
					}
					n = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (n += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? s = "null" : ox(e) ? s = "array" : e !== void 0 && e.$$typeof === m8 ? (s = "<" + (ge(e.type) || "Unknown") + " />", n = " Did you accidentally export a JSX literal instead of a component?") : s = typeof e, (o = r ? _e(r) : null) && (n += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (s + ".") + n), s = null;
			}
			return t = g(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function os(e, t, n) {
			return t = as(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function ss(e, t, n, r) {
			return e = g(7, e, r, t), e.lanes = n, e;
		}
		function cs(e, t, n) {
			return e = g(6, e, null, t), e.lanes = n, e;
		}
		function ls(e) {
			var t = g(18, null, null, U);
			return t.stateNode = e, t;
		}
		function us(e, t, n) {
			return t = g(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function ds(e, t) {
			if (typeof e == "object" && e) {
				var n = iE.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: at(t)
				}, iE.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: at(t)
			};
		}
		function fs(e, t) {
			vs(), aE[oE++] = cE, aE[oE++] = sE, sE = e, cE = t;
		}
		function ps(e, t, n) {
			vs(), lE[uE++] = fE, lE[uE++] = pE, lE[uE++] = dE, dE = e;
			var r = fE;
			e = pE;
			var i = 32 - b5(r) - 1;
			r &= ~(1 << i), n += 1;
			var a = 32 - b5(t) + i;
			if (30 < a) {
				var o = i - i % 5;
				a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, fE = 1 << 32 - b5(t) + i | n << i | r, pE = a + e;
			} else fE = 1 << a | n << i | r, pE = e;
		}
		function ms(e) {
			vs(), e.return !== null && (fs(e, 1), ps(e, 1, 0));
		}
		function hs(e) {
			for (; e === sE;) sE = aE[--oE], aE[oE] = null, cE = aE[--oE], aE[oE] = null;
			for (; e === dE;) dE = lE[--uE], lE[uE] = null, pE = lE[--uE], lE[uE] = null, fE = lE[--uE], lE[uE] = null;
		}
		function gs() {
			return vs(), dE === null ? null : {
				id: fE,
				overflow: pE
			};
		}
		function _s(e, t) {
			vs(), lE[uE++] = fE, lE[uE++] = pE, lE[uE++] = dE, fE = t.id, pE = t.overflow, dE = e;
		}
		function vs() {
			G || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function ys(e, t) {
			if (e.return === null) {
				if (_E === null) _E = {
					fiber: e,
					children: [],
					serverProps: void 0,
					serverTail: [],
					distanceFromLeaf: t
				};
				else {
					if (_E.fiber !== e) throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
					_E.distanceFromLeaf > t && (_E.distanceFromLeaf = t);
				}
				return _E;
			}
			var n = ys(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? ((n = n[n.length - 1]).distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function bs() {
			G && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function xs(e, t) {
			gE || (e = ys(e, 0), e.serverProps = null, t !== null && (t = T3(t), e.serverTail.push(t)));
		}
		function Ss(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n = "", r = _E;
			throw r !== null && (_E = null, n = ei(r)), tc(ds(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), bE;
		}
		function Cs(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[i7] = e, t[a7] = r, e2(n, r), n) {
				case "dialog":
					j("cancel", t), j("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					j("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < wL.length; n++) j(wL[n], t);
					break;
				case "source":
					j("error", t);
					break;
				case "img":
				case "image":
				case "link":
					j("error", t), j("load", t);
					break;
				case "details":
					j("toggle", t);
					break;
				case "input":
					_n("input", r), j("invalid", t), nr(t, r), ir(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					or(t, r);
					break;
				case "select":
					_n("select", r), j("invalid", t), lr(t, r);
					break;
				case "textarea": _n("textarea", r), j("invalid", t), ur(t, r), fr(t, r.value, r.defaultValue, r.children);
			}
			typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || i2(t.textContent, n) ? (r.popover != null && (j("beforetoggle", t), j("toggle", t)), r.onScroll != null && j("scroll", t), r.onScrollEnd != null && j("scrollend", t), r.onClick != null && (t.onclick = hi), t = !0) : t = !1, t || Ss(e, !0);
		}
		function ws(e) {
			for (mE = e.return; mE;) switch (mE.tag) {
				case 5:
				case 31:
				case 13:
					yE = !1;
					return;
				case 27:
				case 3:
					yE = !0;
					return;
				default: mE = mE.return;
			}
		}
		function Ts(e) {
			if (e !== mE) return !1;
			if (!G) return ws(e), G = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || C2(e.type, e.memoizedProps)), n = !n), n && hE) {
				for (n = hE; n;) {
					var r = ys(e, 0), i = T3(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? e6(n) : w3(n.nextSibling);
				}
				Ss(e);
			}
			if (ws(e), t === 13) {
				if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				hE = e6(e);
			} else if (t === 31) {
				if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				hE = e6(e);
			} else t === 27 ? (t = hE, o4(e.type) ? (e = bz, bz = null, hE = e) : hE = t) : hE = mE ? w3(e.stateNode.nextSibling) : null;
			return !0;
		}
		function Es() {
			hE = mE = null, gE = G = !1;
		}
		function ec() {
			var e = vE;
			return e !== null && (SF === null ? SF = e : SF.push.apply(SF, e), vE = null), e;
		}
		function tc(e) {
			vE === null ? vE = [e] : vE.push(e);
		}
		function nc() {
			var e = _E;
			if (e !== null) {
				_E = null;
				for (var t = ei(e); 0 < e.children.length;) e = e.children[0];
				w(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function rc() {
			TE = wE = null, EE = !1;
		}
		function ic(e, t, n) {
			be(xE, t._currentValue, e), t._currentValue = n, be(SE, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== CE && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = CE;
		}
		function ac(e, t) {
			e._currentValue = xE.current;
			var n = SE.current;
			ye(SE, t), e._currentRenderer = n, ye(xE, t);
		}
		function oc(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function sc(e, t, n, r) {
			var i = e.child;
			for (i !== null && (i.return = e); i !== null;) {
				var a = i.dependencies;
				if (a !== null) {
					var o = i.child;
					a = a.firstContext;
					e: for (; a !== null;) {
						var s = a;
						a = i;
						for (var c = 0; c < t.length; c++) if (s.context === t[c]) {
							a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), oc(a.return, n, e), r || (o = null);
							break e;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if ((o = i.return) === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, (a = o.alternate) !== null && (a.lanes |= n), oc(o, n, e), o = null;
				} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, (o = i.alternate) !== null && (o.lanes |= n), oc(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
				if (o !== null) o.return = i;
				else for (o = i; o !== null;) {
					if (o === e) {
						o = null;
						break;
					}
					if ((i = o.sibling) !== null) {
						i.return = o.return, o = i;
						break;
					}
					o = o.return;
				}
				i = o;
			}
		}
		function cc(e, t, n, r) {
			e = null;
			for (var i = t, a = !1; i !== null;) {
				if (!a) {
					if (i.flags & 524288) a = !0;
					else if (i.flags & 262144) break;
				}
				if (i.tag === 10) {
					var o = i.alternate;
					if (o === null) throw Error("Should have a current fiber. This is a bug in React.");
					if ((o = o.memoizedProps) !== null) {
						var s = i.type;
						iw(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
					}
				} else if (i === mx.current) {
					if ((o = i.alternate) === null) throw Error("Should have a current fiber. This is a bug in React.");
					o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [dB] : e.push(dB));
				}
				i = i.return;
			}
			return e !== null && sc(t, e, n, r), t.flags |= 262144, e !== null;
		}
		function lc(e) {
			for (e = e.firstContext; e !== null;) {
				if (!iw(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function uc(e) {
			wE = e, TE = null, (e = e.dependencies) !== null && (e.firstContext = null);
		}
		function dc(e) {
			return EE && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), pc(wE, e);
		}
		function fc(e, t) {
			return wE === null && uc(e), pc(e, t);
		}
		function pc(e, t) {
			var n = t._currentValue;
			if (t = {
				context: t,
				memoizedValue: n,
				next: null
			}, TE === null) {
				if (e === null) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
				TE = t, e.dependencies = {
					lanes: 0,
					firstContext: t,
					_debugThenableState: null
				}, e.flags |= 524288;
			} else TE = TE.next = t;
			return n;
		}
		function mc() {
			return {
				controller: new eD(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function hc(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function gc(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && tD(nD, function() {
				e.controller.abort();
			});
		}
		function _c(e, t) {
			if (e.pendingLanes & 4194048) {
				var n = e.transitionTypes;
				for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
					var r = t[e];
					n.indexOf(r) === -1 && n.push(r);
				}
			}
		}
		function vc(e, t, n) {
			e & 127 ? 0 > yD && (yD = aD(), bD = oD(t), SD = t, n != null && (CD = S(n)), (Z & (gP | _P)) !== hP && (_D = !0, xD = sD), e = T2(), t = w2(), e !== ED || t !== TD ? ED = -1.1 : t !== null && (xD = sD), wD = e, TD = t) : e & 4194048 && 0 > rO && (rO = aD(), aO = oD(t), oO = t, n != null && (sO = S(n)), 0 > nO) && (e = T2(), t = w2(), (e !== uO || t !== lO) && (uO = -1.1), cO = e, lO = t);
		}
		function yc() {
			var e = mD;
			return mD = 0, e;
		}
		function bc(e) {
			var t = mD;
			return mD = e, t;
		}
		function xc(e) {
			var t = mD;
			return mD += e, t;
		}
		function Sc() {
			q = K = -1.1;
		}
		function Cc() {
			var e = K;
			return K = -1.1, e;
		}
		function wc(e) {
			0 <= e && (K = e);
		}
		function Tc() {
			var e = hD;
			return hD = -0, e;
		}
		function Ec(e) {
			0 <= e && (hD = e);
		}
		function el() {
			var e = gD;
			return gD = null, e;
		}
		function tl() {
			var e = _D;
			return _D = !1, e;
		}
		function nl(e) {
			pD = aD(), 0 > e.actualStartTime && (e.actualStartTime = pD);
		}
		function rl(e) {
			if (0 <= pD) {
				var t = aD() - pD;
				e.actualDuration += t, e.selfBaseDuration = t, pD = -1;
			}
		}
		function il(e) {
			if (0 <= pD) {
				var t = aD() - pD;
				e.actualDuration += t, pD = -1;
			}
		}
		function al() {
			if (0 <= pD) {
				var e = aD(), t = e - pD;
				pD = -1, mD += t, hD += t, q = e;
			}
		}
		function ol(e) {
			gD === null && (gD = []), gD.push(e), fD === null && (fD = []), fD.push(e);
		}
		function sl() {
			pD = aD(), 0 > K && (K = pD);
		}
		function cl(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function ll() {
			if (--xO === 0 && (-1 < rO || (nO = -1.1), iD = null, bO !== null)) {
				CO !== null && (CO.status = "fulfilled");
				var e = bO;
				bO = null, SO = 0, CO = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function ul(e, t) {
			var n = [], r = {
				status: "pending",
				value: null,
				reason: null,
				then: function(e) {
					n.push(e);
				}
			};
			return e.then(function() {
				r.status = "fulfilled", r.value = t;
				for (var e = 0; e < n.length; e++) (0, n[e])(t);
			}, function(e) {
				for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
			}), r;
		}
		function dl() {
			var e = TO.current;
			return e === null ? TP.pooledCache : e;
		}
		function fl(e, t) {
			t === null ? be(TO, TO.current, e) : be(TO, t.pool, e);
		}
		function pl() {
			var e = dl();
			return e === null ? null : {
				parent: rD._currentValue,
				pool: e
			};
		}
		function ml() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function hl(e) {
			return (e = e.status) === "fulfilled" || e === "rejected";
		}
		function gl(e, t, n, r) {
			R.actQueue !== null && (R.didUsePromise = !0);
			var i = e.thenables;
			if ((n = i[n]) === void 0 ? i.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then(hi, hi), t = n), t._debugInfo === void 0) {
				e = performance.now(), i = t.displayName;
				var a = {
					name: typeof i == "string" ? i : "Promise",
					start: e,
					end: e,
					value: t
				};
				t._debugInfo = [{ awaited: a }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
					a.end = performance.now();
				}, t.then(e, e));
			}
			switch (t.status) {
				case "fulfilled": return t.value;
				case "rejected": throw r = t.reason, yl(r), r === void 0 && !("reason" in t) ? Error("A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`.") : r;
				default:
					if (typeof t.status == "string") t.then(hi, hi);
					else {
						if ((e = TP) !== null && 100 < e.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
						e = t, e.status = "pending", e.then(function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "fulfilled", n.value = e;
							}
						}, function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "rejected", n.reason = e;
							}
						});
					}
					switch (t.status) {
						case "fulfilled": return t.value;
						case "rejected": throw r = t.reason, yl(r), r;
					}
					throw cA = t, lA = !0, sA || r === null || r.alternate !== null || (aA = r, oA = Error("This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use")), tA;
			}
		}
		function _l(e) {
			try {
				return eA(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (cA = e, lA = !0, tA) : e;
			}
		}
		function vl() {
			if (cA === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = cA;
			return cA = null, lA = !1, e;
		}
		function yl(e) {
			if (e === tA || e === rA) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function bl(e, t) {
			return e === t ? !0 : e.tag !== t.tag || e.type !== t.type || e.key !== t.key || e.index !== t.index || e.tag === 3 && e.stateNode !== t.stateNode || e.return === null || t.return === null ? !1 : bl(e.return, t.return);
		}
		function xl(e) {
			var t = J;
			return e != null && (J = t === null ? e : t.concat(e)), t;
		}
		function Sl() {
			var e = J;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function Cl(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key" && a !== "ref") {
					t === null && (t = os(e, n.mode, 0), t._debugInfo = J, t.return = n), w(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key`, `ref`, and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function wl(e) {
			var t = dA;
			return dA += 1, uA === null && (uA = ml()), gl(uA, e, t, null);
		}
		function Tl(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function El(e, t) {
			throw t.$$typeof === p8 ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function eu(e, t) {
			var n = Sl();
			n === null ? El(e, t) : n.run(El.bind(null, e, t));
		}
		function tu(e, t) {
			var n = S(e) || "Component";
			hA[n] || (hA[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function nu(e, t) {
			var n = Sl();
			n === null ? tu(e, t) : n.run(tu.bind(null, e, t));
		}
		function ru(e, t) {
			var n = S(e) || "Component";
			gA[n] || (gA[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function iu(e, t) {
			var n = Sl();
			n === null ? ru(e, t) : n.run(ru.bind(null, e, t));
		}
		function au(e) {
			function t(t, n) {
				if (e) {
					var r = t.deletions;
					r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
				}
			}
			function n(n, r) {
				if (!e) return null;
				for (; r !== null;) t(n, r), r = r.sibling;
				return null;
			}
			function r(e) {
				for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
				return t;
			}
			function i(e, t) {
				return e = rs(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 0x8000002), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = cs(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask) : (t = i(t, n), t.return = e), t._debugInfo = J, t;
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === g8 ? (t = u(e, t, n.props.children, r, n.key), Tl(t, n), Cl(n, t, e)) : (t !== null && (t.elementType === a || To(t, n) || typeof a == "object" && a && a.$$typeof === T8 && _l(a) === t.type) ? (t = i(t, n.props), Tl(t, n), t.return = e, t._debugOwner = n._owner) : (t = os(n, e.mode, r), Tl(t, n), t.return = e), t._debugInfo = J), t;
			}
			function l(e, t, n, r) {
				return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? us(n, e.mode, r) : i(t, n.children || []), t.return = e, t._debugInfo = J, t;
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = ss(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask) : (t = i(t, n), t.return = e), t._debugInfo = J, t;
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = cs("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = J, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case m8: return n = os(t, e.mode, n), Tl(n, t), n.return = e, e = xl(t._debugInfo), n._debugInfo = J, J = e, n;
						case h8: return t = us(t, e.mode, n), t.return = e, t._debugInfo = J, t;
						case T8:
							var r = xl(t._debugInfo);
							return t = _l(t), e = d(e, t, n), J = r, e;
					}
					if (ox(t) || he(t)) return n = ss(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = xl(t._debugInfo), n._debugInfo = J, J = e, n;
					if (typeof t.then == "function") return r = xl(t._debugInfo), e = d(e, wl(t), n), J = r, e;
					if (t.$$typeof === b8) return d(e, fc(e, t), n);
					eu(e, t);
				}
				return typeof t == "function" && nu(e, t), typeof t == "symbol" && iu(e, t), null;
			}
			function f(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case m8: return n.key === i ? (i = xl(n._debugInfo), e = c(e, t, n, r), J = i, e) : null;
						case h8: return n.key === i ? l(e, t, n, r) : null;
						case T8: return i = xl(n._debugInfo), n = _l(n), e = f(e, t, n, r), J = i, e;
					}
					if (ox(n) || he(n)) return i === null ? (i = xl(n._debugInfo), e = u(e, t, n, r, null), J = i, e) : null;
					if (typeof n.then == "function") return i = xl(n._debugInfo), e = f(e, t, wl(n), r), J = i, e;
					if (n.$$typeof === b8) return f(e, t, fc(e, n), r);
					eu(e, n);
				}
				return typeof n == "function" && nu(e, n), typeof n == "symbol" && iu(e, n), null;
			}
			function p(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case m8: return n = e.get(r.key === null ? n : r.key) || null, e = xl(r._debugInfo), t = c(t, n, r, i), J = e, t;
						case h8: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case T8:
							var a = xl(r._debugInfo);
							return r = _l(r), t = p(e, t, n, r, i), J = a, t;
					}
					if (ox(r) || he(r)) return n = e.get(n) || null, e = xl(r._debugInfo), t = u(t, n, r, i, null), J = e, t;
					if (typeof r.then == "function") return a = xl(r._debugInfo), t = p(e, t, n, wl(r), i), J = a, t;
					if (r.$$typeof === b8) return p(e, t, n, fc(t, r), i);
					eu(t, r);
				}
				return typeof r == "function" && nu(t, r), typeof r == "symbol" && iu(t, r), null;
			}
			function h(e, t, n, r) {
				if (typeof n != "object" || !n) return r;
				switch (n.$$typeof) {
					case m8:
					case h8:
						m(e, t, n);
						var i = n.key;
						if (typeof i != "string") break;
						if (r === null) {
							(r = /* @__PURE__ */ new Set()).add(i);
							break;
						}
						if (!r.has(i)) {
							r.add(i);
							break;
						}
						w(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case T8: n = _l(n), h(e, t, n, r);
				}
				return r;
			}
			function _(s, c, l, u) {
				if (typeof l == "object" && l && l.type === g8 && l.key === null && l.props.ref === void 0 && (Cl(l, null, s), l = l.props.children), typeof l == "object" && l) {
					switch (l.$$typeof) {
						case m8:
							var m = xl(l._debugInfo);
							e: {
								for (var g = l.key; c !== null;) {
									if (c.key === g) {
										if ((g = l.type) === g8) {
											if (c.tag === 7) {
												n(s, c.sibling), u = i(c, l.props.children), Tl(u, l), u.return = s, u._debugOwner = l._owner, u._debugInfo = J, Cl(l, u, s), s = u;
												break e;
											}
										} else if (c.elementType === g || To(c, l) || typeof g == "object" && g && g.$$typeof === T8 && _l(g) === c.type) {
											n(s, c.sibling), u = i(c, l.props), Tl(u, l), u.return = s, u._debugOwner = l._owner, u._debugInfo = J, s = u;
											break e;
										}
										n(s, c);
										break;
									}
									t(s, c), c = c.sibling;
								}
								l.type === g8 ? (u = ss(l.props.children, s.mode, u, l.key), Tl(u, l), u.return = s, u._debugOwner = s, u._debugTask = s._debugTask, u._debugInfo = J, Cl(l, u, s)) : (u = os(l, s.mode, u), Tl(u, l), u.return = s, u._debugInfo = J), s = u;
							}
							return s = o(s), J = m, s;
						case h8:
							e: {
								for (m = l, l = m.key; c !== null;) {
									if (c.key === l) {
										if (c.tag === 4 && c.stateNode.containerInfo === m.containerInfo && c.stateNode.implementation === m.implementation) {
											n(s, c.sibling), u = i(c, m.children || []), u.return = s, s = u;
											break e;
										}
										n(s, c);
										break;
									}
									t(s, c), c = c.sibling;
								}
								u = us(m, s.mode, u), u.return = s, s = u;
							}
							return o(s);
						case T8: return m = xl(l._debugInfo), l = _l(l), s = _(s, c, l, u), J = m, s;
					}
					if (ox(l)) return function(i, o, s, c) {
						for (var l = null, u = null, m = null, g = o, _ = o = 0, v = null; g !== null && _ < s.length; _++) {
							g.index > _ ? (v = g, g = null) : v = g.sibling;
							var y = f(i, g, s[_], c);
							if (y === null) {
								g === null && (g = v);
								break;
							}
							l = h(i, y, s[_], l), e && g && y.alternate === null && t(i, g), o = a(y, o, _), m === null ? u = y : m.sibling = y, m = y, g = v;
						}
						if (_ === s.length) return n(i, g), G && fs(i, _), u;
						if (g === null) {
							for (; _ < s.length; _++) (g = d(i, s[_], c)) !== null && (l = h(i, g, s[_], l), o = a(g, o, _), m === null ? u = g : m.sibling = g, m = g);
							return G && fs(i, _), u;
						}
						for (g = r(g); _ < s.length; _++) (v = p(g, i, _, s[_], c)) !== null && (l = h(i, v, s[_], l), e && (y = v.alternate) !== null && g.delete(y.key === null ? _ : y.key), o = a(v, o, _), m === null ? u = v : m.sibling = v, m = v);
						return e && g.forEach(function(e) {
							return t(i, e);
						}), G && fs(i, _), u;
					}(s, c, l, u);
					if (he(l)) {
						if (m = l, typeof (l = he(m)) != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						return (g = l.call(m)) === m ? (s.tag !== 0 || Object.prototype.toString.call(s.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(g) !== "[object Generator]") && (pA || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), pA = !0) : m.entries !== l || fA || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), fA = !0), function(i, o, s, c) {
							if (s == null) throw Error("An iterable object provided no iterator.");
							for (var l = null, u = null, m = o, g = o = 0, _ = null, v = null, y = s.next(); m !== null && !y.done; g++, y = s.next()) {
								m.index > g ? (_ = m, m = null) : _ = m.sibling;
								var b = f(i, m, y.value, c);
								if (b === null) {
									m === null && (m = _);
									break;
								}
								v = h(i, b, y.value, v), e && m && b.alternate === null && t(i, m), o = a(b, o, g), u === null ? l = b : u.sibling = b, u = b, m = _;
							}
							if (y.done) return n(i, m), G && fs(i, g), l;
							if (m === null) {
								for (; !y.done; g++, y = s.next()) (m = d(i, y.value, c)) !== null && (v = h(i, m, y.value, v), o = a(m, o, g), u === null ? l = m : u.sibling = m, u = m);
								return G && fs(i, g), l;
							}
							for (m = r(m); !y.done; g++, y = s.next()) (_ = p(m, i, g, y.value, c)) !== null && (v = h(i, _, y.value, v), e && (y = _.alternate) !== null && m.delete(y.key === null ? g : y.key), o = a(_, o, g), u === null ? l = _ : u.sibling = _, u = _);
							return e && m.forEach(function(e) {
								return t(i, e);
							}), G && fs(i, g), l;
						}(s, c, g, u);
					}
					if (typeof l.then == "function") return m = xl(l._debugInfo), s = _(s, c, wl(l), u), J = m, s;
					if (l.$$typeof === b8) return _(s, c, fc(s, l), u);
					eu(s, l);
				}
				return typeof l == "string" && l !== "" || typeof l == "number" || typeof l == "bigint" ? (m = "" + l, c !== null && c.tag === 6 ? (n(s, c.sibling), u = i(c, m), u.return = s) : (n(s, c), u = cs(m, s.mode, u), u.return = s, u._debugOwner = s, u._debugTask = s._debugTask, u._debugInfo = J), s = u, o(s)) : (typeof l == "function" && nu(s, l), typeof l == "symbol" && iu(s, l), n(s, c));
			}
			return function(e, t, n, r) {
				var i = J;
				J = null;
				try {
					dA = 0;
					var a = _(e, t, n, r);
					return uA = null, a;
				} catch (t) {
					if (t === tA || t === rA) throw t;
					var o = g(29, t, null, e.mode);
					o.lanes = r, o.return = e;
					var s = o._debugInfo = J;
					if (o._debugOwner = e._debugOwner, o._debugTask = e._debugTask, s != null) {
						for (var c = s.length - 1; 0 <= c; c--) if (typeof s[c].stack == "string") {
							o._debugOwner = s[c], o._debugTask = s[c].debugTask;
							break;
						}
					}
					return o;
				} finally {
					J = i;
				}
			};
		}
		function ou(e, t) {
			var n = ox(e);
			return e = !n && typeof he(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function su(e) {
			e.updateQueue = {
				baseState: e.memoizedState,
				firstBaseUpdate: null,
				lastBaseUpdate: null,
				shared: {
					pending: null,
					lanes: 0,
					hiddenCallbacks: null
				},
				callbacks: null
			};
		}
		function cu(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function lu(e) {
			return {
				lane: e,
				tag: yA,
				payload: null,
				callback: null,
				next: null
			};
		}
		function uu(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, TA === r && !wA) {
				var i = S(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), wA = !0;
			}
			return (Z & gP) === hP ? (yo(e, r, t, n), Co(e)) : ((i = r.pending) === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Co(e), So(e, null, n), t);
		}
		function du(e, t, n) {
			if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Et(e, n);
			}
		}
		function fu(e, t) {
			var n = e.updateQueue, r = e.alternate;
			if (r !== null && (r = r.updateQueue, n === r)) {
				var i = null, a = null;
				if ((n = n.firstBaseUpdate) !== null) {
					do {
						var o = {
							lane: n.lane,
							tag: n.tag,
							payload: n.payload,
							callback: null,
							next: null
						};
						a === null ? i = a = o : a = a.next = o, n = n.next;
					} while (n !== null);
					a === null ? i = a = t : a = a.next = t;
				} else i = a = t;
				n = {
					baseState: r.baseState,
					firstBaseUpdate: i,
					lastBaseUpdate: a,
					shared: r.shared,
					callbacks: r.callbacks
				}, e.updateQueue = n;
			} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
		}
		function T() {
			if (EA) {
				var e = CO;
				if (e !== null) throw e;
			}
		}
		function pu(e, t, n, r) {
			EA = !1;
			var i = e.updateQueue;
			CA = !1, TA = i.shared;
			var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
			if (s !== null) {
				i.shared.pending = null;
				var c = s, l = c.next;
				c.next = null, o === null ? a = l : o.next = l, o = c;
				var u = e.alternate;
				u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
			}
			if (a !== null) {
				var d = i.baseState;
				o = 0, u = l = c = null, s = a;
				do {
					var f = s.lane & -536870913, p = f !== s.lane;
					if (p ? ($ & f) === f : (r & f) === f) {
						f !== 0 && f === SO && (EA = !0), u !== null && (u = u.next = {
							lane: 0,
							tag: s.tag,
							payload: s.payload,
							callback: null,
							next: null
						});
						e: {
							f = e;
							var m = s, h = t, g = n;
							switch (m.tag) {
								case bA:
									if (typeof (m = m.payload) == "function") {
										EE = !0;
										var _ = m.call(g, d, h);
										if (f.mode & eE) {
											gt(!0);
											try {
												m.call(g, d, h);
											} finally {
												gt(!1);
											}
										}
										EE = !1, d = _;
										break e;
									}
									d = m;
									break e;
								case SA: f.flags = f.flags & -65537 | 128;
								case yA:
									if (typeof (_ = m.payload) == "function") {
										if (EE = !0, m = _.call(g, d, h), f.mode & eE) {
											gt(!0);
											try {
												_.call(g, d, h);
											} finally {
												gt(!1);
											}
										}
										EE = !1;
									} else m = _;
									if (m == null) break e;
									d = L({}, d, m);
									break e;
								case xA: CA = !0;
							}
						}
						(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
					} else p = {
						lane: f,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
					if ((s = s.next) === null) {
						if ((s = i.shared.pending) === null) break;
						p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
					}
				} while (1);
				u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), gF |= o, e.lanes = o, e.memoizedState = d;
			}
			TA = null;
		}
		function mu(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function hu(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) mu(n[e], t);
		}
		function gu(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) mu(n[e], t);
		}
		function _u(e, t) {
			var n = mF;
			be(tj, n, e), be(ej, t, e), mF = n | t.baseLanes;
		}
		function vu(e) {
			be(tj, mF, e), be(ej, ej.current, e);
		}
		function yu(e) {
			mF = tj.current, ye(ej, e), ye(tj, e);
		}
		function bu(e) {
			var t = e.alternate;
			be(oj, oj.current & ij, e), be(nj, e, e), rj === null && (t === null || ej.current !== null || t.memoizedState !== null) && (rj = e);
		}
		function xu(e) {
			be(oj, oj.current, e), be(nj, e, e), rj === null && (rj = e);
		}
		function Su(e) {
			e.tag === 22 ? (be(oj, oj.current, e), be(nj, e, e), rj === null && (rj = e)) : Cu(e);
		}
		function Cu(e) {
			be(oj, oj.current, e), be(nj, nj.current, e);
		}
		function wu(e) {
			ye(nj, e), rj === e && (rj = null), ye(oj, e);
		}
		function Tu(e, t) {
			be(nj, nj.current, e), be(oj, t, e);
		}
		function Eu(e) {
			ye(oj, e), ye(nj, e), rj === e && (rj = null);
		}
		function ed(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && ((n = n.dehydrated) === null || x3(n) || S3(n))) return t;
				} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
					if (t.flags & 128) return t;
				} else if (t.child !== null) {
					t.child.return = t, t = t.child;
					continue;
				}
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return null;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
			return null;
		}
		function E() {
			var e = X;
			tM === null ? tM = [e] : tM.push(e);
		}
		function D() {
			var e = X;
			if (tM !== null && (nM++, tM[nM] !== e)) {
				var t = S(Y);
				if (!pj.has(t) && (pj.add(t), tM !== null)) {
					for (var n = "", r = 0; r <= nM; r++) {
						var i = tM[r], a = r === nM ? e : i;
						for (i = r + 1 + ". " + i; 30 > i.length;) i += " ";
						i += a + "\n", n += i;
					}
					console.error("React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks\n\n   Previous render            Next render\n   ------------------------------------------------------\n%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n", t, n);
				}
			}
		}
		function td(e) {
			e == null || ox(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", X, typeof e);
		}
		function nd() {
			var e = S(Y);
			gj.has(e) || (gj.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function rd() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function id(e, t) {
			if (rM) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", X), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", X, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!iw(e[n], t[n])) return !1;
			return !0;
		}
		function ad(e, t, n, r, i, a) {
			_j = a, Y = t, tM = e === null ? null : e._debugHookTypes, nM = -1, rM = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = S(Y), hj.has(a) || (hj.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = e !== null && e.memoizedState !== null ? sM : tM === null ? aM : oM, Sj = a = (t.mode & eE) !== U;
			var o = dk(n, r, i);
			if (Sj = !1, xj && (o = sd(t, n, r, i)), a) {
				gt(!0);
				try {
					o = sd(t, n, r, i);
				} finally {
					gt(!1);
				}
			}
			return od(e, t), o;
		}
		function od(e, t) {
			t._debugHookTypes = tM, t.dependencies === null ? Tj !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: Tj
			}) : t.dependencies._debugThenableState = Tj;
			var n = Tj;
			if (aA !== null && bl(aA, t) && (n !== null || oA === null || sA || (sA = !0, console.error(oA)), oA = aA = null), R.H = iM, n = vj !== null && vj.next !== null, _j = 0, tM = X = yj = vj = Y = null, nM = -1, e !== null && (e.flags & 0x47f00000) != (t.flags & 0x47f00000) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), bj = !1, wj = 0, Tj = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || eN || (e = e.dependencies) !== null && lc(e) && (eN = !0), lA ? (lA = !1, e = !0) : e = !1, e && (t = S(t) || "Unknown", mj.has(t) || hj.has(t) || (mj.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function sd(e, t, n, r) {
			Y = e;
			var i = 0;
			do {
				if (xj && (Tj = null), wj = 0, xj = !1, i >= eM) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
				if (i += 1, rM = !1, yj = vj = null, e.updateQueue != null) {
					var a = e.updateQueue;
					a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
				}
				nM = -1, R.H = cM, a = dk(t, n, r);
			} while (xj);
			return a;
		}
		function cd() {
			var e = R.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? hd(t) : t, e = e.useState()[0], (vj === null ? null : vj.memoizedState) !== e && (Y.flags |= 1024), t;
		}
		function ld() {
			var e = Cj !== 0;
			return Cj = 0, e;
		}
		function ud(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & tE) === U ? t.flags & -2053 : t.flags & -805308421, e.lanes &= ~n;
		}
		function dd(e) {
			if (bj) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				bj = !1;
			}
			_j = 0, tM = yj = vj = Y = null, nM = -1, X = null, xj = !1, wj = Cj = 0, Tj = null;
		}
		function fd() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return yj === null ? Y.memoizedState = yj = e : yj = yj.next = e, yj;
		}
		function pd() {
			if (vj === null) {
				var e = Y.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = vj.next;
			var t = yj === null ? Y.memoizedState : yj.next;
			if (t !== null) yj = t, vj = e;
			else {
				if (e === null) throw Y.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
				vj = e, e = {
					memoizedState: vj.memoizedState,
					baseState: vj.baseState,
					baseQueue: vj.baseQueue,
					queue: vj.queue,
					next: null
				}, yj === null ? Y.memoizedState = yj = e : yj = yj.next = e;
			}
			return yj;
		}
		function md() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function hd(e) {
			var t = wj;
			return wj += 1, Tj === null && (Tj = ml()), e = gl(Tj, e, t, Y), t = Y, (yj === null ? t.memoizedState : yj.next) === null && (t = t.alternate, R.H = t !== null && t.memoizedState !== null ? sM : aM), e;
		}
		function gd(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return hd(e);
				if (e.$$typeof === rx) return;
				if (e.$$typeof === b8) return dc(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function _d(e) {
			var t = null, n = Y.updateQueue;
			if (n !== null && (t = n.memoCache), t == null) {
				var r = Y.alternate;
				r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
					data: r.data.map(function(e) {
						return e.slice();
					}),
					index: 0
				});
			}
			if (t ??= {
				data: [],
				index: 0
			}, n === null && (n = md(), Y.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0 || rM) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = tx;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function vd(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function yd(e, t, n) {
			var r = fd();
			if (n !== void 0) {
				var i = n(t);
				if (Sj) {
					gt(!0);
					try {
						n(t);
					} finally {
						gt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ep.bind(null, Y, e), [r.memoizedState, e];
		}
		function bd(e) {
			return xd(pd(), vj, e);
		}
		function xd(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			r.lastRenderedReducer = n;
			var i = e.baseQueue, a = r.pending;
			if (a !== null) {
				if (i !== null) {
					var o = i.next;
					i.next = a.next, a.next = o;
				}
				t.baseQueue !== i && console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), t.baseQueue = i = a, r.pending = null;
			}
			if (a = e.baseState, i === null) e.memoizedState = a;
			else {
				t = i.next;
				var s = o = null, c = null, l = t, u = !1;
				do {
					var d = l.lane & -536870913;
					if (d === l.lane ? (_j & d) === d : ($ & d) === d) {
						var f = l.revertLane;
						if (f === 0) c !== null && (c = c.next = {
							lane: 0,
							revertLane: 0,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}), d === SO && (u = !0);
						else if ((_j & f) === f) {
							l = l.next, f === SO && (u = !0);
							continue;
						} else d = {
							lane: 0,
							revertLane: l.revertLane,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}, c === null ? (s = c = d, o = a) : c = c.next = d, Y.lanes |= f, gF |= f;
						d = l.action, Sj && n(a, d), a = l.hasEagerState ? l.eagerState : n(a, d);
					} else f = {
						lane: d,
						revertLane: l.revertLane,
						gesture: l.gesture,
						action: l.action,
						hasEagerState: l.hasEagerState,
						eagerState: l.eagerState,
						next: null
					}, c === null ? (s = c = f, o = a) : c = c.next = f, Y.lanes |= d, gF |= d;
					l = l.next;
				} while (l !== null && l !== t);
				if (c === null ? o = a : c.next = s, !iw(a, e.memoizedState) && (eN = !0, u && (n = CO) !== null)) throw n;
				e.memoizedState = a, e.baseState = o, e.baseQueue = c, r.lastRenderedState = a;
			}
			return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
		}
		function Sd(e) {
			var t = pd(), n = t.queue;
			if (n === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			n.lastRenderedReducer = e;
			var r = n.dispatch, i = n.pending, a = t.memoizedState;
			if (i !== null) {
				n.pending = null;
				var o = i = i.next;
				do
					a = e(a, o.action), o = o.next;
				while (o !== i);
				iw(a, t.memoizedState) || (eN = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
			}
			return [a, r];
		}
		function Cd(e, t, n) {
			var r = Y, i = fd();
			if (G) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				fj || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), fj = !0);
			} else {
				if (a = t(), fj || (n = t(), iw(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), fj = !0)), TP === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				$ & 127 || Td(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, Ef(ef.bind(null, r, n, e), [e]), r.flags |= 2048, Sf(cj | dj, { destroy: void 0 }, Ed.bind(null, r, n, a, t), null), a;
		}
		function wd(e, t, n) {
			var r = Y, i = pd(), a = G;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !fj) {
				var o = t();
				iw(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), fj = !0);
			}
			if ((o = !iw((vj || i).memoizedState, n)) && (i.memoizedState = n, eN = !0), i = i.queue, Tf(2048, dj, ef.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || yj !== null && (yj.memoizedState.tag & cj) !== sj, Sf(e ? cj | dj : dj, { destroy: void 0 }, Ed.bind(null, r, i, n, t), null), e) {
				if (r.flags |= 2048, TP === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || _j & 127 || Td(r, t, n);
			}
			return n;
		}
		function Td(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, (t = Y.updateQueue) === null ? (t = md(), Y.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
		}
		function Ed(e, t, n, r) {
			t.value = n, t.getSnapshot = r, tf(t) && nf(e);
		}
		function ef(e, t, n) {
			return n(function() {
				tf(t) && (vc(2, "updateSyncExternalStore()", e), nf(e));
			});
		}
		function tf(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !iw(e, n);
			} catch {
				return !0;
			}
		}
		function nf(e) {
			var t = xo(e, 2);
			t !== null && p0(t, e, 2);
		}
		function rf(e) {
			var t = fd();
			if (typeof e == "function") {
				var n = e;
				if (e = n(), Sj) {
					gt(!0);
					try {
						n();
					} finally {
						gt(!1);
					}
				}
			}
			return t.memoizedState = t.baseState = e, t.queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: vd,
				lastRenderedState: e
			}, t;
		}
		function af(e) {
			e = rf(e);
			var t = e.queue, n = em.bind(null, Y, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function of(e) {
			var t = fd();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = nm.bind(null, Y, !0, n), n.dispatch = t, [e, t];
		}
		function sf(e, t) {
			return cf(pd(), vj, e, t);
		}
		function cf(e, t, n, r) {
			return e.baseState = n, xd(e, vj, typeof r == "function" ? r : vd);
		}
		function lf(e, t) {
			var n = pd();
			return vj === null ? (n.baseState = e, [e, n.queue.dispatch]) : cf(n, vj, e, t);
		}
		function uf(e, t, n, r, i) {
			if (rm(e)) throw Error("Cannot update action state while rendering.");
			if ((e = t.action) !== null) {
				var a = {
					payload: i,
					action: e,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: function(e) {
						a.listeners.push(e);
					}
				};
				R.T === null ? a.isTransition = !1 : n(!0), r(a), (n = t.pending) === null ? (a.next = t.pending = a, df(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function df(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = R.T, o = {};
				o.types = a === null ? null : a.types, o._updatedFibers = /* @__PURE__ */ new Set(), R.T = o;
				try {
					var s = n(i, r), c = R.S;
					c !== null && c(o, s), ff(e, t, s);
				} catch (n) {
					mf(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), R.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), ff(e, t, o);
			} catch (n) {
				mf(e, t, n);
			}
		}
		function ff(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (R.asyncTransitions++, n.then(hp, hp), n.then(function(n) {
				pf(e, t, n);
			}, function(n) {
				return mf(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : pf(e, t, n);
		}
		function pf(e, t, n) {
			t.status = "fulfilled", t.value = n, hf(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, df(e, n)));
		}
		function mf(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, hf(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function hf(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function gf(e, t) {
			return t;
		}
		function _f(e, t) {
			if (G) {
				var n = TP.formState;
				if (n !== null) {
					e: {
						var r = Y;
						if (G) {
							if (hE) {
								t: {
									for (var i = hE, a = yE; i.nodeType !== 8;) if (!a || (i = w3(i.nextSibling)) === null) {
										i = null;
										break t;
									}
									a = i.data, i = a === TR || a === ER ? i : null;
								}
								if (i) {
									hE = w3(i.nextSibling), r = i.data === TR;
									break e;
								}
							}
							Ss(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = fd(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: gf,
				lastRenderedState: t
			}, n.queue = r, n = em.bind(null, Y, r), r.dispatch = n, r = rf(!1), a = nm.bind(null, Y, !1, r.queue), r = fd(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = uf.bind(null, Y, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function vf(e) {
			return yf(pd(), vj, e);
		}
		function yf(e, t, n) {
			if (t = xd(e, t, gf)[0], e = bd(vd)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = hd(t);
			} catch (e) {
				throw e === tA ? rA : e;
			}
			else r = t;
			t = pd();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (Y.flags |= 2048, Sf(cj | dj, { destroy: void 0 }, bf.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function bf(e, t) {
			e.action = t;
		}
		function xf(e) {
			var t = pd(), n = vj;
			if (n !== null) return yf(t, n, e);
			pd(), t = t.memoizedState, n = pd();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function Sf(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, (t = Y.updateQueue) === null && (t = md(), Y.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function Cf(e) {
			var t = fd();
			return e = { current: e }, t.memoizedState = e;
		}
		function wf(e, t, n, r) {
			var i = fd();
			Y.flags |= e, i.memoizedState = Sf(cj | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function Tf(e, t, n, r) {
			var i = pd();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			vj !== null && r !== null && id(r, vj.memoizedState.deps) ? i.memoizedState = Sf(t, a, n, r) : (Y.flags |= e, i.memoizedState = Sf(cj | t, a, n, r));
		}
		function Ef(e, t) {
			(Y.mode & tE) === U ? wf(8390656, dj, e, t) : wf(545261568, dj, e, t);
		}
		function ep(e) {
			var t = fd(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((Z & gP) !== hP) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function tp(e) {
			var t = pd().memoizedState;
			return function(e) {
				Y.flags |= 4;
				var t = Y.updateQueue;
				if (t === null) t = md(), Y.updateQueue = t, t.events = [e];
				else {
					var n = t.events;
					n === null ? t.events = [e] : n.push(e);
				}
			}({
				ref: t,
				nextImpl: e
			}), function() {
				if ((Z & gP) !== hP) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function np(e, t) {
			var n = 4194308;
			return (Y.mode & tE) !== U && (n |= 268435456), wf(n, uj, e, t);
		}
		function rp(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return function() {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null) return t.hasOwnProperty("current") || console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}"), e = e(), t.current = e, function() {
				t.current = null;
			};
		}
		function ip(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(Y.mode & tE) !== U && (r |= 268435456), wf(r, uj, rp.bind(null, t, e), n);
		}
		function ap(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), Tf(4, uj, rp.bind(null, t, e), n);
		}
		function op(e, t) {
			return fd().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function sp(e, t) {
			var n = pd();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && id(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function cp(e, t) {
			var n = fd();
			t = t === void 0 ? null : t;
			var r = e();
			if (Sj) {
				gt(!0);
				try {
					e();
				} finally {
					gt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function lp(e, t) {
			var n = pd();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && id(t, r[1])) return r[0];
			if (r = e(), Sj) {
				gt(!0);
				try {
					e();
				} finally {
					gt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function up(e, t) {
			return pp(fd(), e, t);
		}
		function dp(e, t) {
			return mp(pd(), vj.memoizedState, e, t);
		}
		function fp(e, t) {
			var n = pd();
			return vj === null ? pp(n, e, t) : mp(n, vj.memoizedState, e, t);
		}
		function pp(e, t, n) {
			return n === void 0 || _j & 0x40000000 && !($ & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = d0(), Y.lanes |= e, gF |= e, n);
		}
		function mp(e, t, n, r) {
			return iw(n, t) ? n : ej.current === null ? !(_j & 106) || _j & 0x40000000 && !($ & 261930) ? (eN = !0, e.memoizedState = n) : (e = d0(), Y.lanes |= e, gF |= e, t) : (e = pp(e, n, r), iw(e, t) || (eN = !0), e);
		}
		function hp() {
			R.asyncTransitions--;
		}
		function gp(e, t, n, r, i) {
			var a = z.p;
			z.p = a !== 0 && a < e7 ? a : e7;
			var o = R.T, s = {};
			s.types = o === null ? null : o.types, s._updatedFibers = /* @__PURE__ */ new Set(), R.T = s, nm(e, !1, t, n);
			try {
				var c = i(), l = R.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					R.asyncTransitions++, c.then(hp, hp);
					var u = ul(c, r);
					tm(e, t, u, u0(e));
				} else tm(e, t, r, u0(e));
			} catch (n) {
				tm(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, u0(e));
			} finally {
				z.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), R.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function _p(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = vp(e).queue;
			(function(e) {
				if (0 > yD) {
					yD = aD(), bD = e._debugTask == null ? null : e._debugTask, (Z & (gP | _P)) !== hP && (xD = sD);
					var t = T2(), n = w2();
					t !== ED || n !== TD ? ED = -1.1 : n !== null && (xD = sD), wD = t, TD = n;
				}
				0 > rO && (rO = aD(), aO = e._debugTask == null ? null : e._debugTask, 0 > nO) && (e = T2(), t = w2(), (e !== uO || t !== lO) && (uO = -1.1), cO = e, lO = t);
			})(e), gp(e, i, t, uB, n === null ? p : function() {
				return yp(e), n(r);
			});
		}
		function vp(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: uB,
				baseState: uB,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: vd,
					lastRenderedState: uB
				},
				next: null
			};
			var n = {};
			return t.next = {
				memoizedState: n,
				baseState: n,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: vd,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
		}
		function yp(e) {
			R.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = vp(e);
			t.next === null && (t = e.alternate.memoizedState), tm(e, t.next.queue, {}, u0(e));
		}
		function O() {
			var e = rf(!1);
			return e = gp.bind(null, Y, e.queue, !0, !1), fd().memoizedState = e, [!1, e];
		}
		function bp() {
			var e = bd(vd)[0], t = pd().memoizedState;
			return [typeof e == "boolean" ? e : hd(e), t];
		}
		function xp() {
			var e = Sd(vd)[0], t = pd().memoizedState;
			return [typeof e == "boolean" ? e : hd(e), t];
		}
		function Sp() {
			return dc(dB);
		}
		function Cp() {
			var e = fd(), t = TP.identifierPrefix;
			if (G) {
				var n = pE, r = fE;
				n = (r & ~(1 << 32 - b5(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Cj++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Ej++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function wp() {
			return fd().memoizedState = Tp.bind(null, Y);
		}
		function Tp(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = u0(n), i = lu(r), a = uu(n, i, r);
						a !== null && (vc(r, "refresh()", e), p0(a, n, r), du(a, n, r)), e = mc(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function Ep(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = u0(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			rm(e) ? im(t, i) : (i = bo(e, t, i, r)) !== null && (vc(r, "dispatch()", e), p0(i, e, r), am(i, t, r));
		}
		function em(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = u0(e), tm(e, t, n, r) && vc(r, "setState()", e);
		}
		function tm(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (rm(e)) im(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) {
					var o = R.H;
					R.H = uM;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, iw(c, s)) return yo(e, t, i, 0), TP === null && vo(), !1;
					} catch {} finally {
						R.H = o;
					}
				}
				if ((n = bo(e, t, i, r)) !== null) return p0(n, e, r), am(n, t, r), !0;
			}
			return !1;
		}
		function nm(e, t, n, r) {
			if (R.T === null && SO === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: hy(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, rm(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else (t = bo(e, n, r, 2)) !== null && (vc(2, "setOptimistic()", e), p0(t, e, 2));
		}
		function rm(e) {
			var t = e.alternate;
			return e === Y || t !== null && t === Y;
		}
		function im(e, t) {
			xj = bj = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function am(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Et(e, n);
			}
		}
		function om(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				SM.has(t) || (SM.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function sm(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & eE) {
				gt(!0);
				try {
					a = n(r, i);
				} finally {
					gt(!1);
				}
			}
			a === void 0 && (t = ge(t) || "Component", vM.has(t) || (vM.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : L({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function cm(e, t, n, r, i, a, o) {
			var s = e.stateNode;
			if (typeof s.shouldComponentUpdate == "function") {
				if (n = s.shouldComponentUpdate(r, a, o), e.mode & eE) {
					gt(!0);
					try {
						n = s.shouldComponentUpdate(r, a, o);
					} finally {
						gt(!1);
					}
				}
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", ge(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !pa(n, r) || !pa(i, a) : !0;
		}
		function lm(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = S(e) || "Component", pM.has(e) || (pM.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), CM.enqueueReplaceState(t, t.state, null));
		}
		function um(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = L({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function dm(e) {
			eT(e), console.warn("%s\n\n%s\n", wM ? "An error occurred in the <" + wM + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function fm(e) {
			var t = wM ? "The above error occurred in the <" + wM + "> component." : "The above error occurred in one of your React components.", n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((TM || "Anonymous") + ".");
			if (typeof e == "object" && e && typeof e.environmentName == "string") {
				var r = e.environmentName;
				typeof (e = [
					"%o\n\n%s\n\n%s\n",
					e,
					t,
					n
				].slice(0))[0] == "string" ? e.splice(0, 1, fB + " " + e[0], pB, hB + r + hB, mB) : e.splice(0, 0, fB, pB, hB + r + hB, mB), e.unshift(console), r = gB.apply(console.error, e), r();
			} else console.error("%o\n\n%s\n\n%s\n", e, t, n);
		}
		function pm(e) {
			eT(e);
		}
		function mm(e, t) {
			try {
				wM = t.source ? S(t.source) : null, TM = null;
				var n = t.value;
				R.actQueue === null ? (0, e.onUncaughtError)(n, { componentStack: t.stack }) : R.thrownErrors.push(n);
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function hm(e, t, n) {
			try {
				wM = n.source ? S(n.source) : null, TM = S(t), (0, e.onCaughtError)(n.value, {
					componentStack: n.stack,
					errorBoundary: t.tag === 1 ? t.stateNode : null
				});
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function gm(e, t, n) {
			return n = lu(n), n.tag = SA, n.payload = { element: null }, n.callback = function() {
				w(t.source, mm, e, t);
			}, n;
		}
		function _m(e) {
			return e = lu(e), e.tag = SA, e;
		}
		function vm(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					Eo(n), w(r.source, hm, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				Eo(n), w(r.source, hm, t, n, r), typeof i != "function" && (iI === null ? iI = /* @__PURE__ */ new Set([this]) : iI.add(this)), yk(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", S(n) || "Unknown");
			});
		}
		function ym(e, t, n, r, i) {
			if (n.flags |= 32768, y5 && ay(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if ((t = n.alternate) !== null && cc(t, n, i, !0), G && (gE = !0), (n = nj.current) !== null) {
					switch (n.tag) {
						case 31:
						case 13:
						case 19: return rj === null ? ev() : n.alternate === null && hF === vP && (hF = xP), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === iA ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Cv(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === iA ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: /* @__PURE__ */ new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), Cv(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Cv(e, r, i), ev(), !1;
			}
			if (G) return gE = !0, (t = nj.current) === null ? (r !== bE && tc(ds(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = ds(r, n), i = gm(e.stateNode, r, i), fu(e, i), hF !== SP && (hF = bP)) : (t.tag === 19 && console.error("SuspenseList should never catch while hydrating. This is a bug in React."), !(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== bE && tc(ds(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = ds(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (xF === null ? xF = [a] : xF.push(a), hF !== SP && (hF = bP), t === null) return !0;
			r = ds(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = gm(n.stateNode, r, e), fu(n, e), !1;
					case 1:
						if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (iI === null || !iI.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = _m(i), vm(i, e, n, r), fu(n, i), !1;
						break;
					case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function bm(e, t, n, r) {
			t.child = e === null ? vA(t, null, n, r) : _A(t, e.child, n, r);
		}
		function xm(e, t, n, r, i) {
			n = n.render;
			var a = wo(n);
			if (a !== n && (n = a, e !== null && (eN = !0)), a = t.ref, "ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return uc(t), r = ad(e, t, n, o, a, i), s = ld(), e !== null && !eN ? (ud(e, t, i), xh(e, t, i)) : (G && s && ms(t), t.flags |= 1, bm(e, t, r, i), t.child);
		}
		function Sm(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !ns(a) && a.defaultProps === void 0 && n.compare === null ? (n = wo(a), t.tag = 15, t.type = n, ch(t, a), Cm(e, t, n, r, i)) : (e = as(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !Sh(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? pa : n, n(o, r) && e.ref === t.ref) return xh(e, t, i);
			}
			return t.flags |= 1, e = rs(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function Cm(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (pa(a, r) && e.ref === t.ref && t.type === e.type) {
					if (eN = !1, t.pendingProps = r = a, Sh(e, i)) e.flags & 131072 && (eN = !0);
					else return t.lanes = e.lanes, xh(e, t, i);
				}
			}
			return ih(e, t, n, r, i);
		}
		function wm(e, t, n, r) {
			var i = r.children, a = e === null ? null : e.memoizedState;
			if (e === null && t.stateNode === null && (t.stateNode = {
				_visibility: vT,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), r.mode === "hidden") {
				if (t.flags & 128) {
					if (a = a === null ? n : a.baseLanes | n, e !== null) {
						for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
						r = i & ~a;
					} else r = 0, t.child = null;
					return Em(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && fl(t, a === null ? null : a.cachePool), a === null ? vu(t) : _u(t, a), Su(t);
				else return r = t.lanes = 536870912, Em(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && fl(t, null), vu(t), Cu(t)) : (fl(t, a.cachePool), _u(t, a), Cu(t), t.memoizedState = null);
			return bm(e, t, i, n), t.child;
		}
		function Tm(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: vT,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function Em(e, t, n, r, i) {
			var a = dl();
			return a = a === null ? null : {
				parent: rD._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && fl(t, null), vu(t), Su(t), e !== null && cc(e, t, r, !0), t.childLanes = i, null;
		}
		function eh(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = ph({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function th(e, t, n) {
			return _A(t, e.child, null, n), e = eh(t, t.pendingProps), e.flags |= 2, wu(t), t.memoizedState = null, e;
		}
		function nh(e, t, n) {
			var r = t.pendingProps, i = !!(t.flags & 128);
			if (t.flags &= -129, e === null) {
				if (G) {
					if (r.mode === "hidden") return e = eh(t, r), t.lanes = 536870912, e.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, Tm(null, e);
					if (xu(t), (e = hE) ? (n = b3(e, yE), (n = n !== null && n.data === hR ? n : null) !== null && (r = {
						dehydrated: n,
						treeContext: gs(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = ls(n), r.return = t, t.child = r, mE = t, hE = null)) : n = null, n === null) throw xs(t, e), Ss(t);
					return t.lanes = 536870912, null;
				}
				return eh(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (xu(t), i) {
					if (t.flags & 256) t.flags &= -257, t = th(e, t, n);
					else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
					else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				} else if (bs(), n & 536870912 && E0(t), eN || cc(e, t, n, !1), i = (n & e.childLanes) !== 0, eN || i) {
					if (ej.current === null) {
						if ((r = TP) !== null && (o = en(r, n)) !== 0 && o !== a.retryLane) throw a.retryLane = o, xo(e, o), p0(r, e, o), EM;
						ev();
					}
					t = th(e, t, n);
				} else e = a.treeContext, hE = w3(o.nextSibling), mE = t, G = !0, vE = null, gE = !1, _E = null, yE = !1, e !== null && _s(t, e), t = eh(t, r), t.flags |= 0x8001000;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && E0(t), e = rs(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function rh(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function ih(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = ge(n) || "Unknown";
				tN[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), tN[a] = !0);
			}
			return t.mode & eE && EO.recordLegacyContextWarning(t, null), e === null && (ch(t, t.type), n.contextTypes && (a = ge(n) || "Unknown", rN[a] || (rN[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), uc(t), n = ad(e, t, n, r, void 0, i), r = ld(), e !== null && !eN ? (ud(e, t, i), xh(e, t, i)) : (G && r && ms(t), t.flags |= 1, bm(e, t, n, i), t.child);
		}
		function ah(e, t, n, r, i, a) {
			return uc(t), nM = -1, rM = e !== null && e.type !== t.type, t.updateQueue = null, n = sd(t, r, n, i), od(e, t), r = ld(), e !== null && !eN ? (ud(e, t, a), xh(e, t, a)) : (G && r && ms(t), t.flags |= 1, bm(e, t, n, a), t.child);
		}
		function oh(e, t, n, r, i) {
			switch (u(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var s = i & -i;
					if (t.lanes |= s, (o = TP) === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					s = _m(s), vm(s, o, t, ds(a, t)), fu(t, s);
			}
			if (uc(t), t.stateNode === null) {
				if (o = CT, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== b8) && !xM.has(n) && (xM.add(n), s = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === y8 ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", ge(n) || "Component", s)), typeof a == "object" && a && (o = dc(a)), a = new n(r, o), t.mode & eE) {
					gt(!0);
					try {
						a = new n(r, o);
					} finally {
						gt(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = CM, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = fM, typeof n.getDerivedStateFromProps == "function" && o === null && (o = ge(n) || "Component", mM.has(o) || (mM.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var c = s = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? s = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (s = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? c = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (c = "UNSAFE_componentWillUpdate"), o !== null || s !== null || c !== null) {
						a = ge(n) || "Component";
						var l = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						gM.has(a) || (gM.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, l, o === null ? "" : "\n  " + o, s === null ? "" : "\n  " + s, c === null ? "" : "\n  " + c));
					}
				}
				a = t.stateNode, o = ge(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !bM.has(n) && (bM.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !yM.has(n) && (yM.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", ge(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), s = a.props !== r, a.props !== void 0 && s && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || hM.has(n) || (hM.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", ge(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (s = a.state) && (typeof s != "object" || ox(s)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, su(t), o = n.contextType, a.context = typeof o == "object" && o ? dc(o) : CT, a.state === r && (o = ge(n) || "Component", _M.has(o) || (_M.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & eE && EO.recordLegacyContextWarning(t, a), EO.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (sm(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", S(t) || "Component"), CM.enqueueReplaceState(a, a.state, null)), pu(t, r, a, i), T(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & tE) !== U && (t.flags |= 268435456), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				s = um(n, d), a.props = s;
				var f = a.context;
				c = n.contextType, o = CT, typeof c == "object" && c && (o = dc(c)), l = n.getDerivedStateFromProps, c = typeof l == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, c || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && lm(t, a, r, o), CA = !1;
				var p = t.memoizedState;
				a.state = p, pu(t, r, a, i), T(), f = t.memoizedState, d || p !== f || CA ? (typeof l == "function" && (sm(t, n, l, r), f = t.memoizedState), (s = CA || cm(t, n, s, r, p, f, o)) ? (c || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & tE) !== U && (t.flags |= 268435456)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & tE) !== U && (t.flags |= 268435456), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = s) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & tE) !== U && (t.flags |= 268435456), a = !1);
			} else {
				a = t.stateNode, cu(e, t), o = t.memoizedProps, c = um(n, o), a.props = c, l = t.pendingProps, p = a.context, f = n.contextType, s = CT, typeof f == "object" && f && (s = dc(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== l || p !== s) && lm(t, a, r, s), CA = !1, p = t.memoizedState, a.state = p, pu(t, r, a, i), T();
				var m = t.memoizedState;
				o !== l || p !== m || CA || e !== null && e.dependencies !== null && lc(e.dependencies) ? (typeof d == "function" && (sm(t, n, d, r), m = t.memoizedState), (c = CA || cm(t, n, c, r, p, m, s) || e !== null && e.dependencies !== null && lc(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, s), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, s)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = s, a = c) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (s = a, rh(e, t), o = !!(t.flags & 128), s || o) {
				if (s = t.stateNode, lt(t), o && typeof n.getDerivedStateFromError != "function") n = null, pD = -1;
				else if (n = pk(s), t.mode & eE) {
					gt(!0);
					try {
						pk(s);
					} finally {
						gt(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = _A(t, e.child, null, i), t.child = _A(t, null, n, i)) : bm(e, t, n, i), t.memoizedState = s.state, e = t.child;
			} else e = xh(e, t, i);
			return i = t.stateNode, a && i.props !== r && (aN || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", S(t) || "a component"), aN = !0), e;
		}
		function sh(e, t, n, r) {
			return Es(), t.flags |= 256, bm(e, t, n, r), t.child;
		}
		function ch(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = ge(t) || "Unknown", iN[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), iN[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = ge(t) || "Unknown", nN[t] || (console.error("%s: Function components do not support contextType.", t), nN[t] = !0));
		}
		function lh(e) {
			return {
				baseLanes: e,
				cachePool: pl()
			};
		}
		function uh(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= yF), e;
		}
		function dh(e, t, n) {
			var r = t.pendingProps;
			l(t) && (t.flags |= 128);
			var i = !1, a = !!(t.flags & 128), o;
			if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (oj.current & aj) !== 0), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
				if (G) {
					if (i ? bu(t) : Cu(t), (e = hE) ? (n = b3(e, yE), (n = n !== null && n.data !== hR ? n : null) !== null && (o = {
						dehydrated: n,
						treeContext: gs(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = o, o = ls(n), o.return = t, t.child = o, mE = t, hE = null)) : n = null, n === null) throw xs(t, e), Ss(t);
					return t.lanes = S3(n) ? 32 : 536870912, null;
				}
				return a = r.children, r = r.fallback, i ? (Cu(t), i = t.mode, a = ph({
					mode: "hidden",
					children: a
				}, i), r = ss(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = lh(n), r.childLanes = uh(e, o, n), t.memoizedState = lN, Tm(null, r)) : (bu(t), fh(t, a));
			}
			var s = e.memoizedState;
			if (s !== null) {
				var c = s.dehydrated;
				if (c !== null) return function(e, t, n, r, i, a, o, s) {
					if (n) {
						if (t.flags & 256) return bu(t), t.flags &= -257, mh(e, t, s);
						if (t.memoizedState !== null) return Cu(t), t.child = e.child, t.flags |= 128, null;
						Cu(t);
						var c = i.fallback, l = t.mode, u = ph({
							mode: "visible",
							children: i.children
						}, l);
						return c = ss(c, l, s, null), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, _A(t, e.child, null, s), c = t.child, c.memoizedState = lh(s), c.childLanes = uh(e, r, s), t.memoizedState = lN, Tm(null, c);
					}
					if (bu(t), bs(), s & 536870912 && E0(t), S3(a)) {
						if (r = a.nextSibling && a.nextSibling.dataset) {
							c = r.dgst;
							var d = r.msg;
							l = r.stck, u = r.cstck;
						}
						return a = d, o = c, i = l, r = u, c = o, l = a, u = i, i = r, c !== lk && (r = Error(l || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), r.stack = u || "", r.digest = c, c = i === void 0 ? null : i, l = {
							value: r,
							source: null,
							stack: c
						}, typeof c == "string" && iE.set(r, l), tc(l)), mh(e, t, s);
					}
					if (eN || cc(e, t, s, !1), r = (s & e.childLanes) !== 0, eN || r) {
						if (ej.current !== null) return mh(e, t, s);
						if ((r = TP) !== null && (c = en(r, s)) !== 0 && c !== o.retryLane) throw o.retryLane = c, xo(e, c), p0(r, e, c), EM;
						return x3(a) || ev(), mh(e, t, s);
					}
					return x3(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, hE = w3(a.nextSibling), mE = t, G = !0, vE = null, gE = !1, _E = null, yE = !1, e !== null && _s(t, e), t = fh(t, i.children), t.flags |= 0x8001000, t);
				}(e, t, a, o, r, c, s, n);
			}
			return i ? (Cu(t), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = rs(s, {
				mode: "hidden",
				children: r.children
			}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = ss(i, a, n, null), i.flags |= 2) : i = rs(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Tm(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = lh(n) : ((a = i.cachePool) === null ? a = pl() : (s = rD._currentValue, a = a.parent === s ? a : {
				parent: s,
				pool: s
			}), i = {
				baseLanes: i.baseLanes | n,
				cachePool: a
			}), r.memoizedState = i, r.childLanes = uh(e, o, n), t.memoizedState = lN, Tm(e.child, r)) : (s !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && E0(t), bu(t), n = e.child, e = n.sibling, n = rs(n, {
				mode: "visible",
				children: r.children
			}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function fh(e, t) {
			return t = ph({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function ph(e, t) {
			return e = g(22, e, null, t), e.lanes = 0, e;
		}
		function mh(e, t, n) {
			return _A(t, e.child, null, n), e = fh(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function hh(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), oc(e.return, t, n);
		}
		function gh(e) {
			for (var t = null; e !== null;) {
				var n = e.alternate;
				n !== null && ed(n) === null && (t = e), e = e.sibling;
			}
			return t;
		}
		function _h(e, t, n, r, i, a) {
			var o = e.memoizedState;
			o === null ? e.memoizedState = {
				isBackwards: t,
				rendering: null,
				renderingStartTime: 0,
				last: r,
				tail: n,
				tailMode: i,
				treeForkCount: a
			} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
		}
		function vh(e) {
			var t = e.child;
			for (e.child = null; t !== null;) {
				var n = t.sibling;
				t.sibling = e.child, e.child = t, t = n;
			}
		}
		function yh(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = oj.current;
			if (t.flags & 128) return Tu(t, s), null;
			if ((r = (s & aj) !== 0) ? (s = s & ij | aj, t.flags |= 128) : s &= ij, Tu(t, s), s = i ?? "null", i != null && i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !oN[s]) {
				if (oN[s] = !0, typeof i == "string") switch (i.toLowerCase()) {
					case "together":
					case "forwards":
					case "backwards":
					case "independent":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. Use lowercase \"%s\" instead.", i, i.toLowerCase());
						break;
					case "forward":
					case "backward":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use \"%ss\" instead.", i, i.toLowerCase());
						break;
					default: console.error("\"%s\" is not a supported revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
				}
				else console.error("%s is not a supported value for revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			}
			s = a ?? "null", sN[s] || a == null || (a !== "visible" && a !== "collapsed" && a !== "hidden" ? (sN[s] = !0, console.error("\"%s\" is not a supported value for tail on <SuspenseList />. Did you mean \"visible\", \"collapsed\" or \"hidden\"?", a)) : i != null && i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && (sN[s] = !0, console.error("<SuspenseList tail=\"%s\" /> is only valid if revealOrder is \"forwards\" (default) or \"backwards\". Did you mean to specify revealOrder=\"forwards\"?", a)));
			e: if ((i == null || i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && o != null && !1 !== o) {
				if (ox(o)) {
					for (s = 0; s < o.length; s++) if (!ou(o[s], s)) break e;
				} else if (typeof (s = he(o)) == "function") {
					if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
						if (!ou(c.value, l)) break e;
						l++;
					}
				} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			}
			if (i === "backwards" && e !== null ? (vh(e), bm(e, t, o, n), vh(e)) : bm(e, t, o, n), G ? (vs(), o = cE) : o = 0, !r && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && hh(e, n, t);
				else if (e.tag === 19) hh(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break e;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			switch (i) {
				case "backwards":
					(n = gh(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, vh(t)), _h(t, !0, i, null, a, o);
					break;
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if ((e = i.alternate) !== null && ed(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					_h(t, !0, n, null, a, o);
					break;
				case "together":
					_h(t, !1, null, null, void 0, o);
					break;
				case "independent":
					t.memoizedState = null;
					break;
				default: (n = gh(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), _h(t, !1, i, n, a, o);
			}
			return t.child;
		}
		function bh(e, t, n) {
			var r = t.type, i = t.pendingProps, a = i.value;
			return "value" in i || uN || (uN = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), ic(t, r, a), bm(e, t, i.children, n), t.child;
		}
		function xh(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), pD = -1, gF |= t.lanes, (n & t.childLanes) === 0) {
				if (e !== null) {
					if (cc(e, t, n, !1), (n & t.childLanes) === 0) return null;
				} else return null;
			}
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = rs(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = rs(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function Sh(e, t) {
			return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && lc(e));
		}
		function Ch(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = as(wo(t.elementType), t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
				var r = t.return;
				if (r === null) throw Error("Cannot swap the root fiber.");
				if (e.alternate = null, t.alternate = null, n.index = t.index, n.sibling = t.sibling, n.return = t.return, n.ref = t.ref, n._debugInfo = t._debugInfo, t === r.child) r.child = n;
				else {
					var i = r.child;
					if (i === null) throw Error("Expected parent to have a child.");
					for (; i.sibling !== t;) if ((i = i.sibling) === null) throw Error("Expected to find the previous sibling.");
					i.sibling = n;
				}
				return (t = r.deletions) === null ? (r.deletions = [e], r.flags |= 16) : t.push(e), n.flags |= 0x8000002, n;
			}
			if (e !== null) {
				if (e.memoizedProps !== t.pendingProps || t.type !== e.type) eN = !0;
				else {
					if (!Sh(e, n) && !(t.flags & 128)) return eN = !1, function(e, t, n) {
						switch (t.tag) {
							case 3:
								Se(t, t.stateNode.containerInfo), ic(t, rD, e.memoizedState.cache), Es();
								break;
							case 27:
							case 5:
								Te(t);
								break;
							case 4:
								Se(t, t.stateNode.containerInfo);
								break;
							case 10:
								ic(t, t.type, t.memoizedProps.value);
								break;
							case 12:
								(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
								var r = t.stateNode;
								r.effectDuration = -0, r.passiveEffectDuration = -0;
								break;
							case 31:
								if (t.memoizedState !== null) return t.flags |= 128, xu(t), null;
								break;
							case 13:
								if ((r = t.memoizedState) !== null) {
									if (r.dehydrated !== null) return bu(t), t.flags |= 128, null;
									r = cc(e, t, n, !1);
									var i = t.child.childLanes;
									return r || (n & i) !== 0 ? dh(e, t, n) : (bu(t), (e = xh(e, t, n)) === null ? null : e.sibling);
								}
								bu(t);
								break;
							case 19:
								if (t.flags & 128) return yh(e, t, n);
								if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (cc(e, t, n, !1), (n & t.childLanes) !== 0), i) {
									if (r) return yh(e, t, n);
									t.flags |= 128;
								}
								if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Tu(t, oj.current), r) break;
								return null;
							case 22: return t.lanes = 0, wm(e, t, n, t.pendingProps);
							case 24: ic(t, rD, e.memoizedState.cache);
						}
						return xh(e, t, n);
					}(e, t, n);
					eN = !!(e.flags & 131072);
				}
			} else eN = !1, (r = G) && (vs(), r = !!(t.flags & 1048576)), r && (r = t.index, vs(), ps(t, cE, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					e: if (r = t.pendingProps, e = _l(t.elementType), e = wo(e), t.type = e, typeof e == "function") ns(e) ? (r = um(e, r), t.tag = 1, t = oh(null, t, e, r, n)) : (t.tag = 0, ch(t, e), t = ih(null, t, e, r, n));
					else {
						if (e != null) {
							if ((i = e.$$typeof) === x8) {
								t.tag = 11, t = xm(null, t, e, r, n);
								break e;
							}
							if (i === w8) {
								t.tag = 14, t = Sm(null, t, e, r, n);
								break e;
							}
							if (i === b8) {
								t.tag = 10, t.type = e, t = bh(null, t, n);
								break e;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === T8 && (t = " Did you wrap a component in React.lazy() more than once?"), n = ge(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return ih(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = um(r, t.pendingProps), oh(e, t, r, i, n);
				case 3:
					e: {
						if (Se(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, cu(e, t), pu(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, ic(t, rD, r), r !== a.cache && sc(t, [rD], n, !0), T(), r = o.element, a.isDehydrated) {
							if (a = {
								element: r,
								isDehydrated: !1,
								cache: o.cache
							}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
								t = sh(e, t, r, n);
								break e;
							}
							if (r !== i) {
								i = ds(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), tc(i), t = sh(e, t, r, n);
								break e;
							}
							for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, hE = w3(e.firstChild), mE = t, G = !0, vE = null, gE = !1, _E = null, yE = !0, n = vA(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
						} else {
							if (Es(), r === i) {
								t = xh(e, t, n);
								break e;
							}
							bm(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return rh(e, t), e === null ? (n = d6(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : G || (t.stateNode = x2(t.type, t.pendingProps, xe(px.current), t)) : t.memoizedState = d6(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return Te(t), e === null && G && (r = xe(px.current), i = we(), r = t.stateNode = a6(t.type, t.pendingProps, r, i, !1), gE || (i = h2(r, t.type, t.pendingProps, i)) !== null && (ys(t, 0).serverProps = i), mE = t, yE = !0, i = hE, o4(t.type) ? (bz = i, hE = w3(r.firstChild)) : hE = i), bm(e, t, t.pendingProps.children, n), rh(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && G && (a = we(), r = ai(t.type, a.ancestorInfo), i = hE, (o = !i) || ((o = v3(i, t.type, t.pendingProps, yE)) === null ? a = !1 : (t.stateNode = o, gE || (a = h2(o, t.type, t.pendingProps, a)) !== null && (ys(t, 0).serverProps = a), mE = t, hE = w3(o.firstChild), yE = !1, a = !0), o = !a), o && (r && xs(t, i), Ss(t))), Te(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, C2(i, a) ? r = null : o !== null && C2(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = ad(e, t, cd, null, null, n), dB._currentValue = i), rh(e, t), bm(e, t, r, n), t.child;
				case 6: return e === null && G && (n = t.pendingProps, e = we(), r = e.ancestorInfo.current, n = r == null || oi(n, r.tag, e.ancestorInfo.implicitRootScope), e = hE, (r = !e) || ((r = y3(e, t.pendingProps, yE)) === null ? r = !1 : (t.stateNode = r, mE = t, hE = null, r = !0), r = !r), r && (n && xs(t, e), Ss(t))), null;
				case 13: return dh(e, t, n);
				case 4: return Se(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _A(t, null, r, n) : bm(e, t, r, n), t.child;
				case 11: return xm(e, t, t.type, t.pendingProps, n);
				case 7: return r = t.pendingProps, rh(e, t), bm(e, t, r, n), t.child;
				case 8: return bm(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, bm(e, t, t.pendingProps.children, n), t.child;
				case 10: return bh(e, t, n);
				case 9: return i = t.type._context, typeof (r = t.pendingProps.children) != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), uc(t), i = dc(i), r = dk(r, i, void 0), t.flags |= 1, bm(e, t, r, n), t.child;
				case 14: return Sm(e, t, t.type, t.pendingProps, n);
				case 15: return Cm(e, t, t.type, t.pendingProps, n);
				case 19: return yh(e, t, n);
				case 31: return nh(e, t, n);
				case 22: return wm(e, t, n, t.pendingProps);
				case 24: return uc(t), r = dc(rD), e === null ? ((i = dl()) === null && (i = TP, a = mc(), i.pooledCache = a, hc(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, su(t), ic(t, rD, i)) : ((e.lanes & n) !== 0 && (cu(e, t), pu(t, null, null, n), T()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, ic(t, rD, r), r !== i.cache && sc(t, [rD], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ic(t, rD, r))), bm(e, t, t.pendingProps.children, n), t.child;
				case 30: return t.stateNode === null && (t.stateNode = {
					autoName: null,
					paired: null,
					clones: null,
					ref: null
				}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : G && ms(t), r.className !== void 0 && (i = typeof r.className == "string" ? JSON.stringify(r.className) : "{...}", cN[i] || (cN[i] = !0, console.error("<ViewTransition> doesn't accept a \"className\" prop. It has been renamed to \"default\".\n-   <ViewTransition className=%s>\n+   <ViewTransition default=%s>", i, i))), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : rh(e, t), bm(e, t, r.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function wh(e) {
			e.flags |= 4;
		}
		function Th(e, t, n, r, i) {
			var a;
			if ((a = (e.mode & nE) !== U) && (a = n === null ? w6(t, r) : w6(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
				if (e.flags |= 16777216, (i & 335544128) === i) {
					if (e.stateNode.complete) e.flags |= 8192;
					else if (C0()) e.flags |= 8192;
					else throw cA = iA, nA;
				}
			} else e.flags &= -16777217;
		}
		function Eh(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & Tz) !== xz) e.flags &= -16777217;
			else if (e.flags |= 16777216, !T6(t)) {
				if (C0()) e.flags |= 8192;
				else throw cA = iA, nA;
			}
		}
		function eg(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : St(), e.lanes |= t, bF |= t);
		}
		function tg(e, t) {
			if (!G) switch (e.tailMode) {
				case "visible": break;
				case "collapsed":
					for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
					r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
					break;
				default:
					for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
					n === null ? e.tail = null : n.sibling = null;
			}
		}
		function ng(e) {
			var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
			if (t) {
				if ((e.mode & W) !== U) {
					for (var i = e.selfBaseDuration, a = e.child; a !== null;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 0x47f00000, r |= a.flags & 0x47f00000, i += a.treeBaseDuration, a = a.sibling;
					e.treeBaseDuration = i;
				} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
			} else if ((e.mode & W) !== U) {
				i = e.actualDuration, a = e.selfBaseDuration;
				for (var o = e.child; o !== null;) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, i += o.actualDuration, a += o.treeBaseDuration, o = o.sibling;
				e.actualDuration = i, e.treeBaseDuration = a;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
			return e.subtreeFlags |= r, e.childLanes = n, t;
		}
		function rg(e, t, n) {
			var r = t.pendingProps;
			switch (hs(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14:
				case 1: return ng(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ac(rD, t), Ce(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ts(t) ? (nc(), wh(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ec())), ng(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (wh(t), a === null ? (ng(t), Th(t, i, null, r, n)) : (ng(t), Eh(t, a))) : a ? a === e.memoizedState ? (ng(t), t.flags &= -16777217) : (wh(t), ng(t), Eh(t, a)) : ((e = e.memoizedProps) !== r && wh(t), ng(t), Th(t, i, e, r, n)), null;
				case 27:
					if (Ee(t), n = xe(px.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && wh(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return ng(t), t.subtreeFlags &= -33554433, null;
						}
						e = we(), Ts(t) ? Cs(t, e) : (e = a6(i, r, n, e, !0), t.stateNode = e, wh(t));
					}
					return ng(t), t.subtreeFlags &= -33554433, null;
				case 5:
					if (Ee(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && wh(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return ng(t), t.subtreeFlags &= -33554433, null;
						}
						var o = we();
						if (Ts(t)) Cs(t, o);
						else {
							switch (a = xe(px.current), ai(i, o.ancestorInfo), o = o.context, a = v2(a), o) {
								case rz:
									a = a.createElementNS(S9, i);
									break;
								case iz:
									a = a.createElementNS(x9, i);
									break;
								default: switch (i) {
									case "svg":
										a = a.createElementNS(S9, i);
										break;
									case "math":
										a = a.createElementNS(x9, i);
										break;
									case "script":
										a = a.createElement("div"), sz || S2(r) || (console.error("Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)."), sz = !0), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
										break;
									case "select":
										a = typeof r.is == "string" ? a.createElement("select", { is: r.is }) : a.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
										break;
									default: a = typeof r.is == "string" ? a.createElement(i, { is: r.is }) : a.createElement(i), i.indexOf("-") === -1 && (i !== i.toLowerCase() && console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", i), Object.prototype.toString.call(a) !== "[object HTMLUnknownElement]" || n5.call(cz, i) || (cz[i] = !0, console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", i)));
								}
							}
							a[i7] = t, a[a7] = r;
							e: for (o = t.child; o !== null;) {
								if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
								else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
									o.child.return = o, o = o.child;
									continue;
								}
								if (o === t) break;
								for (; o.sibling === null;) {
									if (o.return === null || o.return === t) break e;
									o = o.return;
								}
								o.sibling.return = o.return, o = o.sibling;
							}
							switch (t.stateNode = a, o2(a, i, r), i) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									r = !!r.autoFocus;
									break;
								case "img":
									r = !0;
									break;
								default: r = !1;
							}
							r && wh(t);
						}
					}
					return ng(t), t.subtreeFlags &= -33554433, Th(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && wh(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = xe(px.current), n = we(), Ts(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !gE, r = null, (a = mE) !== null) switch (a.tag) {
								case 3:
									i && (i = E3(e, n, r)) !== null && (ys(t, 0).serverProps = i);
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = E3(e, n, r)) !== null && (ys(t, 0).serverProps = i);
							}
							e[i7] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || i2(e.nodeValue, n))) || Ss(t, !0);
						} else (i = n.ancestorInfo.current) != null && oi(r, i.tag, n.ancestorInfo.implicitRootScope), e = v2(e).createTextNode(r), e[i7] = t, t.stateNode = e;
					}
					return ng(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = Ts(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[i7] = t, ng(t), (t.mode & W) !== U && n !== null && (e = t.child) !== null && (t.treeBaseDuration -= e.treeBaseDuration);
							} else nc(), Es(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, ng(t), (t.mode & W) !== U && n !== null && (e = t.child) !== null && (t.treeBaseDuration -= e.treeBaseDuration);
							e = !1;
						} else n = ec(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (wu(t), t) : (wu(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return ng(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = Ts(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[i7] = t, ng(t), (t.mode & W) !== U && i !== null && (i = t.child) !== null && (t.treeBaseDuration -= i.treeBaseDuration);
							} else nc(), Es(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, ng(t), (t.mode & W) !== U && i !== null && (i = t.child) !== null && (t.treeBaseDuration -= i.treeBaseDuration);
							i = !1;
						} else i = ec(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (wu(t), t) : (wu(t), null);
					}
					return wu(t), t.flags & 128 ? (t.lanes = n, (t.mode & W) !== U && cl(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), eg(t, t.updateQueue), ng(t), (t.mode & W) !== U && n && (e = t.child) !== null && (t.treeBaseDuration -= e.treeBaseDuration), null);
				case 4: return Ce(t), e === null && by(t.stateNode.containerInfo), t.flags |= 67108864, ng(t), null;
				case 10: return ac(t.type, t), ng(t), null;
				case 19:
					if (Eu(t), (r = t.memoizedState) === null) return ng(t), null;
					if (i = !!(t.flags & 128), (a = r.rendering) === null) {
						if (i) tg(r, !1);
						else {
							if (hF !== vP || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
								if ((a = ed(e)) !== null) {
									for (t.flags |= 128, tg(r, !1), e = a.updateQueue, t.updateQueue = e, eg(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) is(n, e), n = n.sibling;
									return Tu(t, oj.current & ij | aj), G && fs(t, r.treeForkCount), t.child;
								}
								e = e.sibling;
							}
							r.tail !== null && s5() > eI && (t.flags |= 128, i = !0, tg(r, !1), t.lanes = 4194304);
						}
					} else {
						if (!i) {
							if ((e = ed(a)) !== null) {
								if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, eg(t, e), tg(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !G) return ng(t), null;
							} else 2 * s5() - r.renderingStartTime > eI && n !== 536870912 && (t.flags |= 128, i = !0, tg(r, !1), t.lanes = 4194304);
						}
						r.isBackwards ? (a.sibling = t.child, t.child = a) : ((e = r.last) === null ? t.child = a : e.sibling = a, r.last = a);
					}
					if (r.tail !== null) {
						e = r.tail;
						e: {
							for (n = e; n !== null;) {
								if (n.alternate !== null) {
									n = !1;
									break e;
								}
								n = n.sibling;
							}
							n = !0;
						}
						return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = s5(), e.sibling = null, a = oj.current, a = i ? a & ij | aj : a & ij, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || G ? Tu(t, a) : (n = a, be(nj, t, t), be(oj, n, t), rj === null && (rj = t)), G && fs(t, r.treeForkCount), e;
					}
					return ng(t), null;
				case 22:
				case 23: return wu(t), yu(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (ng(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ng(t), (n = t.updateQueue) !== null && eg(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ye(TO, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ac(rD, t), ng(t), null;
				case 25: return null;
				case 30: return t.flags |= 33554432, ng(t), null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function ig(e, t) {
			switch (hs(t), t.tag) {
				case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && cl(t), t) : null;
				case 3: return ac(rD, t), Ce(t), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return Ee(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (wu(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Es();
					}
					return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && cl(t), t) : null;
				case 13:
					if (wu(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Es();
					}
					return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && cl(t), t) : null;
				case 19: return Eu(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
				case 4: return Ce(t), null;
				case 10: return ac(t.type, t), null;
				case 22:
				case 23: return wu(t), yu(t), e !== null && ye(TO, t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (t.mode & W) !== U && cl(t), t) : null;
				case 24: return ac(rD, t), null;
				default: return null;
			}
		}
		function ag(e, t) {
			switch (hs(t), t.tag) {
				case 3:
					ac(rD, t), Ce(t);
					break;
				case 26:
				case 27:
				case 5:
					Ee(t);
					break;
				case 4:
					Ce(t);
					break;
				case 31:
					t.memoizedState !== null && wu(t);
					break;
				case 13:
					wu(t);
					break;
				case 19:
					Eu(t);
					break;
				case 10:
					ac(t.type, t);
					break;
				case 22:
				case 23:
					wu(t), yu(t), e !== null && ye(TO, t);
					break;
				case 24: ac(rD, t);
			}
		}
		function og(e) {
			return (e.mode & W) !== U;
		}
		function sg(e, t) {
			og(e) ? (sl(), lg(t, e), al()) : lg(t, e);
		}
		function cg(e, t, n) {
			og(e) ? (sl(), ug(n, e, t), al()) : ug(n, e, t);
		}
		function lg(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & lj) !== sj && (uL = !0), r = w(t, Ck, n), (e & lj) !== sj && (uL = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & uj) === 0 ? (n.tag & lj) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, w(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Sv(t, t.return, e);
			}
		}
		function ug(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & lj) !== sj && (uL = !0), i = t, w(i, Tk, i, n, s), (e & lj) !== sj && (uL = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Sv(t, t.return, e);
			}
		}
		function dg(e, t) {
			og(e) ? (sl(), lg(t, e), al()) : lg(t, e);
		}
		function fg(e, t, n) {
			og(e) ? (sl(), ug(n, e, t), al()) : ug(n, e, t);
		}
		function pg(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || aN || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(e) || "instance"));
				try {
					w(e, gu, t, n);
				} catch (t) {
					Sv(e, e.return, t);
				}
			}
		}
		function mg(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function hg(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || aN || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(e) || "instance"));
			try {
				var i = um(e.type, n), a = w(e, mg, t, i, r);
				n = dN, a !== void 0 || n.has(e.type) || (n.add(e.type), w(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", S(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				Sv(e, e.return, t);
			}
		}
		function gg(e, t, n) {
			n.props = um(e.type, e.memoizedProps), n.state = e.memoizedState, og(e) ? (sl(), w(e, xk, e, t, n), al()) : w(e, xk, e, t, n);
		}
		function _g(e) {
			var t = e.ref;
			if (t !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var n = e.stateNode;
						break;
					case 30:
						n = e.stateNode;
						var r = wa(e.memoizedProps, n);
						(n.ref === null || n.ref.name !== r) && (n.ref = E4(r)), n = n.ref;
						break;
					case 7:
						e.stateNode === null && (n = new e3(e), x(e, p3, n), e.stateNode = n), n = e.stateNode;
						break;
					default: n = e.stateNode;
				}
				if (typeof t == "function") {
					if (og(e)) try {
						sl(), e.refCleanup = t(n);
					} finally {
						al();
					}
					else e.refCleanup = t(n);
				} else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", S(e)), t.current = n;
			}
		}
		function vg(e, t) {
			try {
				w(e, _g, e);
			} catch (n) {
				Sv(e, t, n);
			}
		}
		function yg(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) {
				if (typeof r == "function") try {
					if (og(e)) try {
						sl(), w(e, r);
					} finally {
						al(e);
					}
					else w(e, r);
				} catch (n) {
					Sv(e, t, n);
				} finally {
					e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
				}
				else if (typeof n == "function") try {
					if (og(e)) try {
						sl(), w(e, n, null);
					} finally {
						al(e);
					}
					else w(e, n, null);
				} catch (n) {
					Sv(e, t, n);
				}
				else n.current = null;
			}
		}
		function bg(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", vO && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function xg(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", vO && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function Sg(e, t) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) h3(e.stateNode, t[n]);
		}
		function Cg(e) {
			for (var t = e.return; t !== null && (Eg(t) && h3(e.stateNode, t.stateNode), !Tg(t));) t = t.return;
		}
		function wg(e) {
			for (var t = e.return; t !== null && (Eg(t) && g3(e.stateNode, t.stateNode), !Tg(t));) t = t.return;
		}
		function Tg(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 27;
		}
		function Eg(e) {
			return e && e.tag === 7 && e.stateNode !== null;
		}
		function e_(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				w(e, e4, r, t, n, e);
			} catch (t) {
				Sv(e, e.return, t);
			}
		}
		function t_(e, t, n) {
			try {
				w(e, n4, e.stateNode, e.type, n, t, e);
			} catch (t) {
				Sv(e, e.return, t);
			}
		}
		function n_(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && o4(e.type) || e.tag === 4;
		}
		function r_(e) {
			e: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || n_(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && o4(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function i_(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6) i = e.stateNode, t ? (a4(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t)) : (a4(n), (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (i = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = hi)), Sg(e, r), B = !0;
			else if (i !== 4 && (i === 27 && (Sg(e, r), r = null, o4(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (i_(e, t, n, r), e = e.sibling; e !== null;) i_(e, t, n, r), e = e.sibling;
		}
		function a_(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Sg(e, r), B = !0;
			else if (i !== 4 && (i === 27 && (Sg(e, r), r = null, o4(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (a_(e, t, n, r), e = e.sibling; e !== null;) a_(e, t, n, r), e = e.sibling;
		}
		function o_(e) {
			for (var t, n = e.return; n !== null;) {
				if (n_(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			n = null;
			for (var r = e.return; r !== null;) {
				if (Eg(r)) {
					var i = r.stateNode;
					n === null ? n = [i] : n.push(i);
				}
				if (Tg(r)) break;
				r = r.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, r = r_(e), a_(e, r, t, n);
					break;
				case 5:
					r = t.stateNode, t.flags & 32 && (r4(r), t.flags &= -33), t = r_(e), a_(e, t, r, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, r = r_(e), i_(e, r, t, n);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function s_(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				w(e, o6, e.type, n, t, e);
			} catch (t) {
				Sv(e, e.return, t);
			}
		}
		function c_(e) {
			(e.tag === 30 || e.subtreeFlags & 33554432) && (fN = !0);
		}
		function l_() {
			var e = mN;
			return mN = null, e;
		}
		function u_(e, t, n, r, i) {
			return hN = 0, (t = d_(e.child, t, n, r, i)) && e._debugTask != null && hO === null && (hO = e._debugTask), t;
		}
		function d_(e, t, n, r, i) {
			for (var a = !1; e !== null;) {
				if (e.tag === 5) {
					var o = e.stateNode;
					if (r !== null) {
						var s = b4(o);
						r.push(s), s.view && (a = !0);
					} else a || b4(o).view && (a = !0);
					fN = !0, _4(o, hN === 0 ? t : t + "_" + hN, n), hN++;
				} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || d_(e.child, t, n, r, i) && (a = !0);
				e = e.sibling;
			}
			return a;
		}
		function f_(e, t) {
			for (; e !== null;) e.tag === 5 ? v4(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || f_(e.child, t), e = e.sibling;
		}
		function p_(e) {
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if ((e.tag !== 22 || e.memoizedState === null) && (p_(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
					var t = e.memoizedProps;
					if (t.name == null || t.name === "auto") throw Error("Found a pair with an auto name. This is a bug in React.");
					var n = t.name;
					(t = Ea(t.default, t.share)) !== "none" && (u_(e, n, t, null, !1) || f_(e.child, !1));
				}
				e = e.sibling;
			}
		}
		function m_(e, t) {
			if (e.tag === 30) {
				var n = e.stateNode, r = e.memoizedProps, i = wa(r, n), a = Ea(r.default, n.paired ? r.share : r.enter);
				a === "none" ? p_(e) : u_(e, i, a, null, !1) ? (p_(e), n.paired || t || f0(e, r.onEnter)) : f_(e.child, !1);
			} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) m_(e, t), e = e.sibling;
			else p_(e);
		}
		function h_(e) {
			if (pN !== null && pN.size !== 0) {
				var t = pN;
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var n = e.memoizedProps, r = n.name;
							if (r != null && r !== "auto") {
								var i = t.get(r);
								if (i !== void 0) {
									var a = Ea(n.default, n.share);
									if (a !== "none" && (u_(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, f0(e, n.onShare)) : f_(e.child, !1)), t.delete(r), t.size === 0) break;
								}
							}
						}
						h_(e);
					}
					e = e.sibling;
				}
			}
		}
		function g_(e) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = wa(t, e.stateNode), r = pN === null ? void 0 : pN.get(n), i = Ea(t.default, r === void 0 ? t.exit : t.share);
				i !== "none" && (u_(e, n, i, null, !1) ? r === void 0 ? f0(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, pN.delete(n), f0(e, t.onShare)) : f_(e.child, !1)), pN !== null && h_(e);
			} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) g_(e), e = e.sibling;
			else pN !== null && h_(e);
		}
		function __(e) {
			for (e = e.child; e !== null;) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = wa(t, e.stateNode);
					t = Ea(t.default, t.update), e.flags &= -5, t !== "none" && u_(e, n, t, e.memoizedState = [], !1);
				} else e.subtreeFlags & 33554432 && __(e);
				e = e.sibling;
			}
		}
		function v_(e) {
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var t = e.stateNode;
						t.paired !== null && (t.paired = null, f_(e.child, !1));
					}
					v_(e);
				}
				e = e.sibling;
			}
		}
		function y_(e) {
			if (e.tag === 30) e.stateNode.paired = null, f_(e.child, !1), v_(e);
			else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) y_(e), e = e.sibling;
			else v_(e);
		}
		function b_(e) {
			for (e = e.child; e !== null;) e.tag === 30 ? f_(e.child, !1) : e.subtreeFlags & 33554432 && b_(e), e = e.sibling;
		}
		function x_(e, t, n, r, i, a, o) {
			for (var s = !1; t !== null;) {
				if (t.tag === 5) {
					var c = t.stateNode;
					if (a !== null && hN < a.length) {
						var l = a[hN], u = b4(c);
						(l.view || u.view) && (s = !0);
						var d;
						if (d = !(e.flags & 4)) {
							if (u.clip) d = !0;
							else {
								d = l.rect;
								var f = u.rect;
								d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
							}
						}
						d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
					} else e.flags |= 32;
					e.flags & 4 && _4(c, hN === 0 ? n : n + "_" + hN, i), s && e.flags & 4 || (mN === null && (mN = []), mN.push(c, hN === 0 ? r : r + "_" + hN, t.memoizedProps)), hN++;
				} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : x_(e, t.child, n, r, i, a, o) && (s = !0));
				t = t.sibling;
			}
			return s;
		}
		function S_(e, t) {
			for (e = e.child; e !== null;) {
				if (e.tag === 30) {
					var n = e.memoizedProps, r = e.stateNode, i = wa(n, r), a = Ea(n.default, n.update);
					if (t) {
						r = r.clones;
						var o = r === null ? null : r.map(x4);
					} else o = e.memoizedState, e.memoizedState = null;
					r = e;
					var s = e.child, c = i;
					hN = 0, a = x_(r, s, c, i, a, o, !1), e.flags & 4 && a && (t || f0(e, n.onUpdate));
				} else e.subtreeFlags & 33554432 && S_(e, t);
				e = e.sibling;
			}
		}
		function C_(e) {
			var t = e.memoizedProps.name;
			if (t != null && t !== "auto") {
				var n = gN.get(t);
				if (n !== void 0) {
					if (n !== e && n !== e.alternate && !_N[t]) {
						_N[t] = !0;
						var r = JSON.stringify(t);
						w(e, function() {
							console.error("There are two <ViewTransition name=%s> components with the same name mounted at the same time. This is not supported and will cause View Transitions to error. Try to use a more unique name e.g. by using a namespace prefix and adding the id of an item to the name.", r);
						}), w(n, function() {
							console.error("The existing <ViewTransition name=%s> duplicate has this stack trace.", r);
						});
					}
				} else gN.set(t, e);
			}
		}
		function w_(e) {
			var t = e.memoizedProps.name;
			if (t != null && t !== "auto") {
				var n = gN.get(t);
				n === void 0 || n !== e && n !== e.alternate || gN.delete(t);
			}
		}
		function T_(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 && e.memoizedState.isDehydrated && !(t.flags & 256);
		}
		function E_(e, t, n) {
			if (e = e.containerInfo, az = tV, e = va(e), ya(e)) {
				if ("selectionStart" in e) var r = {
					start: e.selectionStart,
					end: e.selectionEnd
				};
				else e: {
					r = (r = e.ownerDocument) && r.defaultView || window;
					var i = r.getSelection && r.getSelection();
					if (i && i.rangeCount !== 0) {
						r = i.anchorNode;
						var a = i.anchorOffset, o = i.focusNode;
						i = i.focusOffset;
						try {
							r.nodeType, o.nodeType;
						} catch {
							r = null;
							break e;
						}
						var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
						t: for (;;) {
							for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
							for (;;) {
								if (f === e) break t;
								if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
								f = p, p = f.parentNode;
							}
							f = m;
						}
						r = c === -1 || l === -1 ? null : {
							start: c,
							end: l
						};
					} else r = null;
				}
				r ||= {
					start: 0,
					end: 0
				};
			} else r = null;
			for (oz = {
				focusedElem: e,
				selectionRange: r
			}, tV = !1, n = (n & 335544064) === n, EN = t, t = n ? 9270 : 1024; EN !== null;) {
				if (e = EN, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && g_(r[a]);
				if (e.alternate === null && e.flags & 2) n && c_(e), e1(n);
				else {
					if (e.tag === 22) {
						if (r = e.alternate, e.memoizedState !== null) {
							r !== null && r.memoizedState === null && n && g_(r), e1(n);
							continue;
						}
						if (r !== null && r.memoizedState !== null) {
							n && c_(e), e1(n);
							continue;
						}
					}
					r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, EN = r) : (n && __(e), e1(n));
				}
			}
			pN = null;
		}
		function e1(e) {
			for (; EN !== null;) {
				var t = EN, n = t, r = e, i = n.alternate, a = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15: break;
					case 1:
						a & 1024 && i !== null && hg(n, i);
						break;
					case 3:
						if (a & 1024) {
							if (r = n.stateNode.containerInfo, (n = r.nodeType) === 9) _3(r);
							else if (n === 1) switch (r.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									_3(r);
									break;
								default: r.textContent = "";
							}
						}
						break;
					case 5:
					case 26:
					case 27:
					case 6:
					case 4:
					case 17: break;
					case 30:
						r && i !== null && (r = i, i = n, n = wa(r.memoizedProps, r.stateNode), i = i.memoizedProps, (i = Ea(i.default, i.update)) !== "none" && u_(r, n, i, r.memoizedState = [], !0));
						break;
					default: if (a & 1024) throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
				}
				if ((r = t.sibling) !== null) {
					r.return = t.return, EN = r;
					break;
				}
				EN = t.return;
			}
		}
		function t1(e, t, n) {
			var r = Cc(), i = Tc(), a = el(), o = tl(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					_1(e, n), s & 4 && sg(n, uj | cj);
					break;
				case 1:
					if (_1(e, n), s & 4) {
						if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || aN || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(n) || "instance")), og(n) ? (sl(), w(n, hk, n, e), al()) : w(n, hk, n, e);
						else {
							var c = um(n.type, t.memoizedProps);
							t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || aN || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", S(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", S(n) || "instance")), og(n) ? (sl(), w(n, _k, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), al()) : w(n, _k, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
						}
					}
					s & 64 && pg(n), s & 512 && vg(n, n.return);
					break;
				case 3:
					if (t = yc(), _1(e, n), s & 64 && (s = n.updateQueue) !== null) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
							case 1: c = n.child.stateNode;
						}
						try {
							w(n, gu, s, c);
						} catch (e) {
							Sv(n, n.return, e);
						}
					}
					e.effectDuration += bc(t);
					break;
				case 27: t === null && s & 4 && s_(n);
				case 26:
				case 5:
					if (_1(e, n), t === null) {
						if (s & 4) e_(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								w(n, t4, c, e, t, n);
							} catch (e) {
								Sv(n, n.return, e);
							}
						}
					}
					s & 512 && vg(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = yc(), _1(e, n), e = n.stateNode, e.effectDuration += xc(s);
						try {
							w(n, bg, n, t, uD, e.effectDuration);
						} catch (e) {
							Sv(n, n.return, e);
						}
					} else _1(e, n);
					break;
				case 31:
					_1(e, n), s & 4 && c1(e, n);
					break;
				case 13:
					_1(e, n), s & 4 && l1(e, n), s & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (s = Ev.bind(null, n), C3(e, s));
					break;
				case 22:
					if (!(s = n.memoizedState !== null || xN)) {
						var l = t !== null && t.memoizedState !== null || SN;
						t = xN, c = SN, xN = s, (SN = l) && !c ? (s = bN, n.subtreeFlags & 8772 && (s |= yN), k(e, n, s), (n.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && so(n, K, q)) : _1(e, n), xN = t, SN = c;
					}
					break;
				case 30:
					s & 18874368 && C_(n), _1(e, n), s & 512 && vg(n, n.return);
					break;
				case 7: s & 512 && vg(n, n.return);
				default: _1(e, n);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && ((_D || .05 < hD) && uo(n, K, q, hD, gD), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < q - K && (T_(n.return.alternate, n.return) || oo(n, K, q, "Mount"))), wc(r), Ec(i), gD = a, _D = o;
		}
		function n1(e, t) {
			for (e = e.child; e !== null;) r1(e, t), e = e.sibling;
		}
		function r1(e, t) {
			switch (e.tag) {
				case 5:
				case 26:
					try {
						var n = e.stateNode;
						t ? w(e, f4, n) : w(e, h4, e.stateNode, e.memoizedProps);
					} catch (t) {
						Sv(e, e.return, t);
					}
					i1(e, t);
					break;
				case 6:
					try {
						var r = e.stateNode;
						t ? w(e, p4, r) : w(e, g4, r, e.memoizedProps), B = !0;
					} catch (t) {
						Sv(e, e.return, t);
					}
					break;
				case 18:
					try {
						var i = e.stateNode;
						t ? w(e, d4, i) : w(e, m4, e.stateNode);
					} catch (t) {
						Sv(e, e.return, t);
					}
					break;
				case 22:
				case 23:
					e.memoizedState === null && n1(e, t);
					break;
				default: n1(e, t);
			}
		}
		function i1(e, t) {
			if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
				e: {
					var n = e, r = t;
					switch (n.tag) {
						case 4:
							r1(n, r);
							break e;
						case 22:
							n.memoizedState === null && i1(n, r);
							break e;
						default: i1(n, r);
					}
				}
				e = e.sibling;
			}
		}
		function a1(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, a1(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && cn(t), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function o1(e, t, n) {
			for (n = n.child; n !== null;) s1(e, t, n), n = n.sibling;
		}
		function s1(e, t, n) {
			if (_5 && typeof _5.onCommitFiberUnmount == "function") try {
				_5.onCommitFiberUnmount(g5, n);
			} catch (e) {
				v5 || (v5 = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = Cc(), i = Tc(), a = el(), o = tl();
			switch (n.tag) {
				case 26:
					SN || yg(n, t), o1(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !SN && (e = n.stateNode).parentNode.removeChild(e);
					break;
				case 27:
					SN || yg(n, t), wg(n);
					var s = oP, c = sP;
					o4(n.type) && (oP = n.stateNode, sP = !1), o1(e, t, n), w(n, s6, n.stateNode, n.type, n.memoizedProps), oP = s, sP = c;
					break;
				case 5: SN || yg(n, t), wg(n);
				case 6:
					if (n.tag === 6 && wg(n), s = oP, c = sP, oP = null, o1(e, t, n), oP = s, sP = c, oP !== null) {
						if (sP) try {
							w(n, c4, oP, n.stateNode), B = !0;
						} catch (e) {
							Sv(n, t, e);
						}
						else try {
							w(n, s4, oP, n.stateNode), B = !0;
						} catch (e) {
							Sv(n, t, e);
						}
					}
					break;
				case 18:
					oP !== null && (sP ? (e = oP, l4(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), r8(e)) : l4(oP, n.stateNode));
					break;
				case 4:
					s = oP, c = sP, oP = n.stateNode.containerInfo, sP = !0, o1(e, t, n), oP = s, sP = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					ug(lj, n, t), SN || cg(n, t, uj), o1(e, t, n);
					break;
				case 1:
					SN || (yg(n, t), typeof (s = n.stateNode).componentWillUnmount == "function" && gg(n, t, s)), o1(e, t, n);
					break;
				case 21:
					o1(e, t, n);
					break;
				case 22:
					SN = (s = SN) || n.memoizedState !== null, o1(e, t, n), SN = s;
					break;
				case 30:
					n.flags & 18874368 && w_(n), yg(n, t), o1(e, t, n);
					break;
				case 7:
					SN || yg(n, t), o1(e, t, n);
					break;
				default: o1(e, t, n);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(n, K, q, hD, gD), wc(r), Ec(i), gD = a, _D = o;
		}
		function c1(e, t) {
			if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
				e = e.dehydrated;
				try {
					w(t, r6, e);
				} catch (e) {
					Sv(t, t.return, e);
				}
			}
		}
		function l1(e, t) {
			if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
				w(t, i6, e);
			} catch (e) {
				Sv(t, t.return, e);
			}
		}
		function u1(e, t) {
			var n = function(e) {
				switch (e.tag) {
					case 31:
					case 13:
					case 19:
						var t = e.stateNode;
						return t === null && (t = e.stateNode = new TN()), t;
					case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new TN()), t;
					default: throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
				}
			}(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), y5) {
						if (eP !== null && tP !== null) ay(tP, eP);
						else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					}
					var r = ey.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function d1(e, t, n) {
			var r = t.deletions;
			if (r !== null) for (var i = 0; i < r.length; i++) {
				var a = e, o = t, s = r[i], c = Cc(), l = o;
				e: for (; l !== null;) {
					switch (l.tag) {
						case 27:
							if (o4(l.type)) {
								oP = l.stateNode, sP = !1;
								break e;
							}
							break;
						case 5:
							oP = l.stateNode, sP = !1;
							break e;
						case 3:
						case 4:
							oP = l.stateNode.containerInfo, sP = !0;
							break e;
					}
					l = l.return;
				}
				if (oP === null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
				s1(a, o, s), oP = null, sP = !1, (s.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && oo(s, K, q, "Unmount"), wc(c), a = s, (o = a.alternate) !== null && (o.return = null), a.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) f1(t, e, n), t = t.sibling;
		}
		function f1(e, t, n) {
			var r = Cc(), i = Tc(), a = el(), o = tl(), s = e.alternate, c = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					if (c & 4 && (s = e.updateQueue, (s = s === null ? null : s.events) !== null)) for (var l = 0; l < s.length; l++) {
						var u = s[l];
						u.ref.impl = u.nextImpl;
					}
					d1(t, e, n), p1(e), c & 4 && (ug(lj | cj, e, e.return), lg(lj | cj, e), cg(e, e.return, uj | cj));
					break;
				case 1:
					d1(t, e, n), p1(e), c & 512 && (SN || s === null || yg(s, s.return)), c & 64 && xN && (t = e.updateQueue) !== null && (n = t.callbacks) !== null && (c = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = c === null ? n : c.concat(n));
					break;
				case 26:
					if (l = cP, d1(t, e, n), p1(e), c & 512 && (SN || s === null || yg(s, s.return)), c & 4) {
						if (c = s === null ? null : s.memoizedState, n = e.memoizedState, s === null) {
							if (n === null) {
								if (e.stateNode === null) {
									if (xN) e.stateNode = x2(e.type, e.memoizedProps, t.containerInfo, e);
									else {
										e: {
											t = e.type, n = e.memoizedProps, c = l.ownerDocument || l;
											t: switch (t) {
												case "title":
													(!(s = c.getElementsByTagName("title")[0]) || s[d7] || s[i7] || s.namespaceURI === S9 || s.hasAttribute("itemprop")) && (s = c.createElement(t), c.head.insertBefore(s, c.querySelector("head > title"))), o2(s, t, n), s[i7] = e, pn(s), t = s;
													break e;
												case "link":
													if (l = S6("link", "href", c).get(t + (n.href || ""))) {
														for (u = 0; u < l.length; u++) if ((s = l[u]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && s.getAttribute("rel") === (n.rel == null ? null : n.rel) && s.getAttribute("title") === (n.title == null ? null : n.title) && s.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
															l.splice(u, 1);
															break t;
														}
													}
													s = c.createElement(t), o2(s, t, n), c.head.appendChild(s);
													break;
												case "meta":
													if (l = S6("meta", "content", c).get(t + (n.content || ""))) {
														for (u = 0; u < l.length; u++) if (s = l[u], pt(n.content, "content"), s.getAttribute("content") === (n.content == null ? null : "" + n.content) && s.getAttribute("name") === (n.name == null ? null : n.name) && s.getAttribute("property") === (n.property == null ? null : n.property) && s.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && s.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
															l.splice(u, 1);
															break t;
														}
													}
													s = c.createElement(t), o2(s, t, n), c.head.appendChild(s);
													break;
												default: throw Error("getNodesForType encountered a type it did not expect: \"" + t + "\". This is a bug in React.");
											}
											s[i7] = e, pn(s), t = s;
										}
										e.stateNode = t;
									}
								} else xN || C6(l, e.type, e.stateNode);
							} else e.stateNode = v6(l, n, e.memoizedProps);
						} else c === n ? n === null && e.stateNode !== null && t_(e, e.memoizedProps, s.memoizedProps) : (c === null ? (t = s.stateNode) === null || SN || t.parentNode.removeChild(t) : c.count--, n === null ? xN || C6(l, e.type, e.stateNode) : v6(l, n, e.memoizedProps));
					}
					break;
				case 27:
					d1(t, e, n), p1(e), c & 512 && (SN || s === null || yg(s, s.return)), s !== null && c & 4 && t_(e, e.memoizedProps, s.memoizedProps);
					break;
				case 5:
					if (l = CN, CN = !1, d1(t, e, n), CN = l, p1(e), c & 512 && (SN || s === null || yg(s, s.return)), e.flags & 32) {
						t = e.stateNode;
						try {
							w(e, r4, t), B = !0;
						} catch (t) {
							Sv(e, e.return, t);
						}
					}
					c & 4 && e.stateNode != null && (t = e.memoizedProps, t_(e, t, s === null ? t : s.memoizedProps)), c & 1024 && (wN = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (d1(t, e, n), p1(e), c & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						t = e.memoizedProps, n = s === null ? t : s.memoizedProps, c = e.stateNode;
						try {
							w(e, i4, c, n, t), B = !0;
						} catch (t) {
							Sv(e, e.return, t);
						}
					}
					break;
				case 3:
					if (l = yc(), B = !1, rB = null, u = cP, cP = l6(t.containerInfo), d1(t, e, n), cP = u, p1(e), c & 4 && s !== null && s.memoizedState.isDehydrated) try {
						w(e, n6, t.containerInfo);
					} catch (t) {
						Sv(e, e.return, t);
					}
					wN && (wN = !1, m1(e)), t.effectDuration += bc(l), B = !1;
					break;
				case 4:
					c = CN, CN = xN, s = yn(), l = cP, cP = l6(e.stateNode.containerInfo), d1(t, e, n), p1(e), cP = l, B && rP && (iP = !0), B = s, CN = c;
					break;
				case 12:
					c = yc(), d1(t, e, n), p1(e), e.stateNode.effectDuration += xc(c);
					break;
				case 31:
					d1(t, e, n), p1(e), c & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, u1(e, t));
					break;
				case 13:
					d1(t, e, n), p1(e), e.child.flags & 8192 && e.memoizedState !== null != (s !== null && s.memoizedState !== null) && (wF = s5()), c & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, u1(e, t));
					break;
				case 22:
					l = e.memoizedState !== null, u = s !== null && s.memoizedState !== null;
					var d = xN, f = SN, p = CN;
					xN = d || l, CN = p || l, SN = f || u, d1(t, e, n), SN = f, CN = p, xN = d, u && !l && !d && !f && (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && so(e, K, q), p1(e), c & 8192 && (t = e.stateNode, t._visibility = l ? t._visibility & ~vT : t._visibility | vT, !l || s === null || u || xN || SN || (t = bN, n = u || SN, s = xN, u = SN, xN = l || xN, SN = n, y1(e, t), (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && oo(e, K, q, "Disconnect"), xN = s, SN = u), !l && CN || n1(e, l)), c & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, u1(e, n));
					break;
				case 19:
					d1(t, e, n), p1(e), c & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, u1(e, t));
					break;
				case 30:
					c & 512 && (SN || s === null || yg(s, s.return)), c = yn(), l = rP, u = (n & 335544064) === n, d = e.memoizedProps, rP = u && Ea(d.default, d.update) !== "none", d1(t, e, n), p1(e), u && s !== null && B && (e.flags |= 4), rP = l, B = c;
					break;
				case 21: break;
				case 7: c & 512 && (SN || s === null || yg(s, s.return)), s && s.stateNode !== null && (s.stateNode._fragmentFiber = e);
				default: d1(t, e, n), p1(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && ((_D || .05 < hD) && uo(e, K, q, hD, gD), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < q - K && (T_(e.return.alternate, e.return) || oo(e, K, q, "Mount"))), wc(r), Ec(i), gD = a, _D = o;
		}
		function p1(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					w(e, o_, e);
				} catch (t) {
					Sv(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function m1(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				m1(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, tV = !0, t.reset(), tV = !1), e = e.sibling;
			}
		}
		function h1(e, t) {
			if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) g1(t, e), t = t.sibling;
			else S_(t, !1);
		}
		function g1(e, t) {
			var n = e.alternate;
			if (n === null) m_(e, !1);
			else switch (e.tag) {
				case 3:
					if (aP = nP = !1, l_(), h1(t, e), !nP && !iP) {
						if ((e = mN) !== null) for (var r = 0; r < e.length; r += 3) {
							n = e[r];
							var i = e[r + 1];
							v4(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
								opacity: [0, 0],
								pointerEvents: ["none", "none"]
							}, {
								duration: 0,
								fill: "forwards",
								pseudoElement: "::view-transition-group(" + i + ")"
							});
						}
						e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(root)"
						}), e.animate({
							width: [0, 0],
							height: [0, 0]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition"
						})), aP = !0;
					}
					mN = null;
					break;
				case 5:
					h1(t, e);
					break;
				case 4:
					r = nP, nP = !1, h1(t, e), nP && (iP = !0), nP = r;
					break;
				case 22:
					e.memoizedState === null && (n.memoizedState === null ? h1(t, e) : m_(e, !1));
					break;
				case 30:
					r = nP, i = l_(), nP = !1, h1(t, e), nP && (e.flags |= 4);
					var a = e.memoizedProps, o = e.stateNode;
					t = wa(a, o), o = wa(n.memoizedProps, o);
					var s = Ea(a.default, a.update);
					s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, hN = 0, t = x_(e, n, t, o, s, a, !0), hN !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (f0(e, e.memoizedProps.onUpdate), mN = i) : i !== null && (i.push.apply(i, mN), mN = i), nP = e.flags & 32 ? !0 : r;
					break;
				default: h1(t, e);
			}
		}
		function _1(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) t1(e, t.alternate, t), t = t.sibling;
		}
		function v1(e, t) {
			var n = Cc(), r = Tc(), i = el(), a = tl();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					cg(e, e.return, uj), y1(e, t);
					break;
				case 1:
					yg(e, e.return);
					var o = e.stateNode;
					typeof o.componentWillUnmount == "function" && gg(e, e.return, o), y1(e, t);
					break;
				case 27: (t & bN) !== vN && w(e, s6, e.stateNode, e.type, e.memoizedProps);
				case 5:
					yg(e, e.return), e.tag !== 5 && e.tag !== 27 || wg(e), y1(e, t);
					break;
				case 6:
					wg(e);
					break;
				case 26:
					yg(e, e.return), o = e.stateNode, e.memoizedState !== null || o === null || SN || o.parentNode.removeChild(o), y1(e, t);
					break;
				case 22:
					e.memoizedState === null && y1(e, t);
					break;
				case 30:
					e.flags & 18874368 && w_(e), yg(e, e.return), y1(e, t);
					break;
				case 7: yg(e, e.return);
				default: y1(e, t);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(e, K, q, hD, gD), wc(n), Ec(r), gD = i, _D = a;
		}
		function y1(e, t) {
			for (e = e.child; e !== null;) v1(e, t), e = e.sibling;
		}
		function b1(e, t, n, r) {
			var i = Cc(), a = Tc(), o = el(), s = tl(), c = n.flags, l = (r & yN) !== vN;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					k(e, n, r), sg(n, uj);
					break;
				case 1:
					if (k(e, n, r), typeof (t = n.stateNode).componentDidMount == "function" && w(n, hk, n, t), (t = n.updateQueue) !== null) {
						e = n.stateNode;
						try {
							w(n, hu, t, e);
						} catch (e) {
							Sv(n, n.return, e);
						}
					}
					l && c & 64 && pg(n), vg(n, n.return);
					break;
				case 27: (r & bN) !== vN && s_(n);
				case 5:
					n.tag !== 5 && n.tag !== 27 || Cg(n), k(e, n, r), l && t === null && c & 4 && e_(n), vg(n, n.return);
					break;
				case 6:
					Cg(n);
					break;
				case 26:
					var u = n.stateNode;
					n.memoizedState !== null || u === null || xN || C6(l6(u.ownerDocument), n.type, u), k(e, n, r), l && t === null && c & 4 && e_(n), vg(n, n.return);
					break;
				case 12:
					if (l && c & 4) {
						c = yc(), k(e, n, r), l = n.stateNode, l.effectDuration += xc(c);
						try {
							w(n, bg, n, t, uD, l.effectDuration);
						} catch (e) {
							Sv(n, n.return, e);
						}
					} else k(e, n, r);
					break;
				case 31:
					k(e, n, r), l && c & 4 && c1(e, n);
					break;
				case 13:
					k(e, n, r), l && c & 4 && l1(e, n);
					break;
				case 22:
					n.memoizedState === null && k(e, n, r), vg(n, n.return);
					break;
				case 30:
					k(e, n, r), c & 18874368 && C_(n), vg(n, n.return);
					break;
				case 7: vg(n, n.return);
				default: k(e, n, r);
			}
			(n.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(n, K, q, hD, gD), wc(i), Ec(a), gD = o, _D = s;
		}
		function k(e, t, n) {
			for (n = t.subtreeFlags & 8772 ? n : n & ~yN, t = t.child; t !== null;) b1(e, t.alternate, t, n), t = t.sibling;
		}
		function x1(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && hc(e), n != null && gc(n));
		}
		function S1(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (hc(t), e != null && gc(e));
		}
		function C1(e, t, n, r, i) {
			var a = (n & 335544064) === n;
			if (t.subtreeFlags & (a ? 10262 : 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) a = t.sibling, w1(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			else a && b_(t);
		}
		function w1(e, t, n, r, i) {
			var a = Cc(), o = Tc(), s = el(), c = tl(), l = fT, u = (n & 335544064) === n;
			u && t.alternate === null && t.return !== null && t.return.alternate !== null && y_(t);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & W) !== U && 0 < t.actualStartTime && t.flags & 1 && co(t, t.actualStartTime, i, lP, n), C1(e, t, n, r, i), d & 2048 && dg(t, dj | cj);
					break;
				case 1:
					(t.mode & W) !== U && 0 < t.actualStartTime && (t.flags & 128 ? lo(t, t.actualStartTime, i, []) : t.flags & 1 && co(t, t.actualStartTime, i, lP, n)), C1(e, t, n, r, i);
					break;
				case 3:
					var f = yc(), p = lP;
					lP = t.alternate !== null && t.alternate.memoizedState.isDehydrated && !(t.flags & 256), C1(e, t, n, r, i), lP = p, u && aP && (n = e.containerInfo, (n = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).style.viewTransitionName === "root" && (n.style.viewTransitionName = ""), (n = n.ownerDocument.documentElement) !== null && n.style.viewTransitionName === "none" && (n.style.viewTransitionName = "")), d & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), (r = t.memoizedState.cache) !== n && (hc(r), n != null && gc(n))), e.passiveEffectDuration += bc(f);
					break;
				case 12:
					if (d & 2048) {
						d = yc(), C1(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += xc(d);
						try {
							w(t, xg, t, t.alternate, uD, e.passiveEffectDuration);
						} catch (e) {
							Sv(t, t.return, e);
						}
					} else C1(e, t, n, r, i);
					break;
				case 31:
					d = lP, f = t.alternate === null ? null : t.alternate.memoizedState, u = t.memoizedState, f !== null && u === null ? (u = t.deletions) !== null && 0 < u.length && u[0].tag === 18 ? (lP = !1, (f = f.hydrationErrors) !== null && lo(t, t.actualStartTime, i, f)) : lP = !0 : lP = !1, C1(e, t, n, r, i), lP = d;
					break;
				case 13:
					d = lP, f = t.alternate === null ? null : t.alternate.memoizedState, u = t.memoizedState, f === null || f.dehydrated === null || u !== null && u.dehydrated !== null ? lP = !1 : (u = t.deletions) !== null && 0 < u.length && u[0].tag === 18 ? (lP = !1, (f = f.hydrationErrors) !== null && lo(t, t.actualStartTime, i, f)) : lP = !0, C1(e, t, n, r, i), lP = d;
					break;
				case 23: break;
				case 22:
					p = t.stateNode, f = t.alternate, t.memoizedState === null ? (u && f !== null && f.memoizedState !== null && y_(t), p._visibility & yT ? C1(e, t, n, r, i) : (p._visibility |= yT, T1(e, t, n, r, !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & W) === U || lP || (e = t.actualStartTime, 0 <= e && .05 < i - e && so(t, e, i), 0 <= K && 0 <= q && .05 < q - K && so(t, K, q)))) : (u && f !== null && f.memoizedState === null && y_(f), p._visibility & yT ? C1(e, t, n, r, i) : e0(e, t, n, r, i)), d & 2048 && x1(f, t);
					break;
				case 24:
					C1(e, t, n, r, i), d & 2048 && S1(t.alternate, t);
					break;
				case 30:
					u && (d = t.alternate) !== null && (f_(d.child, !0), f_(t.child, !0)), C1(e, t, n, r, i);
					break;
				default: C1(e, t, n, r, i);
			}
			(t.mode & W) !== U && ((e = !lP && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && oo(t, n, i, "Mount")), 0 <= K && 0 <= q && ((_D || .05 < hD) && uo(t, K, q, hD, gD), e && .05 < q - K && oo(t, K, q, "Mount"))), wc(a), Ec(o), gD = s, _D = c, fT = l;
		}
		function T1(e, t, n, r, i, a) {
			for (i &&= !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				E1(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function E1(e, t, n, r, i, a) {
			var o = Cc(), s = Tc(), c = el(), l = tl(), u = fT;
			i && (t.mode & W) !== U && 0 < t.actualStartTime && t.flags & 1 && co(t, t.actualStartTime, a, lP, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					T1(e, t, n, r, i, a), dg(t, dj);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= yT, T1(e, t, n, r, i, a)) : f._visibility & yT ? T1(e, t, n, r, i, a) : e0(e, t, n, r, a), i && d & 2048 && x1(t.alternate, t);
					break;
				case 24:
					T1(e, t, n, r, i, a), i && d & 2048 && S1(t.alternate, t);
					break;
				default: T1(e, t, n, r, i, a);
			}
			(t.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(t, K, q, hD, gD), wc(o), Ec(s), gD = c, _D = l, fT = u;
		}
		function e0(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = fT;
				(a.mode & W) !== U && 0 < a.actualStartTime && a.flags & 1 && co(a, a.actualStartTime, l, lP, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						e0(o, a, s, c, l), d & 2048 && x1(a.alternate, a);
						break;
					case 24:
						e0(o, a, s, c, l), d & 2048 && S1(a.alternate, a);
						break;
					default: e0(o, a, s, c, l);
				}
				fT = u, a = t;
			}
		}
		function t0(e, t, n) {
			if (e.subtreeFlags & uP) for (e = e.child; e !== null;) n0(e, t, n), e = e.sibling;
		}
		function n0(e, t, n) {
			switch (e.tag) {
				case 26:
					t0(e, t, n), e.flags & uP && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && eb(n, e)) : tb(n, cP, e.memoizedState, e.memoizedProps));
					break;
				case 5:
					t0(e, t, n), e.flags & uP && (e = e.stateNode, (t & 335544128) === t && eb(n, e));
					break;
				case 3:
				case 4:
					var r = cP;
					cP = l6(e.stateNode.containerInfo), t0(e, t, n), cP = r;
					break;
				case 22:
					e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = uP, uP = 16777216, t0(e, t, n), uP = r) : t0(e, t, n));
					break;
				case 30:
					if ((e.flags & uP) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
						var i = e.stateNode;
						i.paired = null, pN === null && (pN = /* @__PURE__ */ new Map()), pN.set(r, i);
					}
					t0(e, t, n);
					break;
				default: t0(e, t, n);
			}
		}
		function r0(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child) !== null) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function i0(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = Cc();
					EN = r, c0(r, e), (r.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && oo(r, K, q, "Unmount"), wc(i);
				}
				r0(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) a0(e), e = e.sibling;
		}
		function a0(e) {
			var t = Cc(), n = Tc(), r = el(), i = tl();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					i0(e), e.flags & 2048 && fg(e, e.return, dj | cj);
					break;
				case 3:
					var a = yc();
					i0(e), e.stateNode.passiveEffectDuration += bc(a);
					break;
				case 12:
					a = yc(), i0(e), e.stateNode.passiveEffectDuration += xc(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & yT && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~yT, o0(e), (e.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && oo(e, K, q, "Disconnect")) : i0(e);
					break;
				default: i0(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(e, K, q, hD, gD), wc(t), Ec(n), _D = i, gD = r;
		}
		function o0(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = Cc();
					EN = r, c0(r, e), (r.mode & W) !== U && 0 <= K && 0 <= q && .05 < q - K && oo(r, K, q, "Unmount"), wc(i);
				}
				r0(e);
			}
			for (e = e.child; e !== null;) s0(e), e = e.sibling;
		}
		function s0(e) {
			var t = Cc(), n = Tc(), r = el(), i = tl();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					fg(e, e.return, dj), o0(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & yT && (a._visibility &= ~yT, o0(e));
					break;
				default: o0(e);
			}
			(e.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(e, K, q, hD, gD), wc(t), Ec(n), _D = i, gD = r;
		}
		function c0(e, t) {
			for (; EN !== null;) {
				var n = EN, r = n, i = t, a = Cc(), o = Tc(), s = el(), c = tl();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						fg(r, i, dj);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool) != null && hc(i);
						break;
					case 24: gc(r.memoizedState.cache);
				}
				if ((r.mode & W) !== U && 0 <= K && 0 <= q && (_D || .05 < hD) && uo(r, K, q, hD, gD), wc(a), Ec(o), _D = c, gD = s, (r = n.child) !== null) r.return = n, EN = r;
				else for (n = e; EN !== null;) {
					if (r = EN, a = r.sibling, o = r.return, a1(r), r === n) {
						EN = null;
						break;
					}
					if (a !== null) {
						a.return = o, EN = a;
						break;
					}
					EN = o;
				}
			}
		}
		function l0() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || R.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function u0(e) {
			if ((Z & gP) !== hP && $ !== 0) return $ & -$;
			var t = R.T;
			return t === null ? ((e = on()) === E5 && (aA = null), e) : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), aA !== null && on() === E5 && (aA = null), hy());
		}
		function d0() {
			if (yF === 0) {
				if (!($ & 536870912) || G) {
					var e = w5;
					!((w5 <<= 1) & 3932160) && (w5 = 262144), yF = e;
				} else yF = 536870912;
			}
			return (e = nj.current) !== null && (e.flags |= 32), yF;
		}
		function f0(e, t) {
			if (t != null) {
				var n = e.stateNode, r = n.ref;
				r === null && (r = n.ref = E4(wa(e.memoizedProps, n))), wI === null && (wI = []), wI.push(t.bind(null, r));
			}
		}
		function p0(e, t, n) {
			if (uL && console.error("useInsertionEffect must not schedule updates."), aL && (oL = !0), (e === TP && (lF === tF || lF === cF) || e.cancelPendingCommit !== null) && (x0(e, 0), _0(e, $, yF, !1)), wt(e, n), (Z & gP) !== hP && e === TP) {
				if (t5) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Q && S(Q) || "Unknown", mL.has(e) || (mL.add(e), t = S(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: pL ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else y5 && nn(e, t, n), function(e) {
				l0() && R.actQueue === null && w(e, function() {
					console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", S(e));
				});
			}(t), e === TP && ((Z & gP) === hP && (_F |= n), hF === SP && _0(e, $, yF, !1)), oy(e);
		}
		function m0(e, t, n) {
			if ((Z & (gP | _P)) !== hP) throw Error("Should not already be working.");
			if ($ !== 0 && Q !== null) {
				var r = Q, i = s5();
				switch (gO) {
					case nF:
					case tF:
						var a = _O;
						uT && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Suspended", a, i, dT, void 0, "primary-light")) : console.timeStamp("Suspended", a, i, dT, void 0, "primary-light"));
						break;
					case cF:
						a = _O, uT && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Action", a, i, dT, void 0, "primary-light")) : console.timeStamp("Action", a, i, dT, void 0, "primary-light"));
						break;
					default: uT && (r = i - _O, 3 > r || console.timeStamp("Blocked", _O, i, dT, void 0, 5 > r ? "primary-light" : 10 > r ? "primary" : 100 > r ? "primary-dark" : "error"));
				}
			}
			a = (n = !n && !(t & 127) && (t & e.expiredLanes) === 0 || yt(e, t)) ? function(e, t) {
				var n = Z;
				Z |= gP;
				var r = w0(), i = T0();
				if (TP !== e || $ !== t) {
					if (y5) {
						var a = e.memoizedUpdaters;
						0 < a.size && (ay(e, $), a.clear()), rn(e, t);
					}
					nI = null, eI = s5() + tI, x0(e, t);
				} else fF = yt(e, t);
				e: do
					try {
						if (lF !== EP && Q !== null) t: switch (t = Q, a = uF, lF) {
							case eF:
								lF = EP, uF = null, sv(e, t, a, eF);
								break;
							case tF:
							case cF:
								if (hl(a)) {
									lF = EP, uF = null, av(t);
									break;
								}
								t = function() {
									lF !== tF && lF !== cF || TP !== e || (lF = oF), oy(e);
								}, a.then(t, t);
								break e;
							case nF:
								lF = oF;
								break e;
							case rF:
								lF = iF;
								break e;
							case oF:
								hl(a) ? (lF = EP, uF = null, av(t)) : (lF = EP, uF = null, sv(e, t, a, oF));
								break;
							case iF:
								var o = null;
								switch (Q.tag) {
									case 26: o = Q.memoizedState;
									case 5:
									case 27:
										var s = Q;
										if (o ? T6(o) : s.stateNode.complete) {
											lF = EP, uF = null;
											var c = s.sibling;
											if (c !== null) Q = c;
											else {
												var l = s.return;
												l === null ? Q = null : (Q = l, A(l));
											}
											break t;
										}
										break;
									default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
								}
								lF = EP, uF = null, sv(e, t, a, iF);
								break;
							case aF:
								lF = EP, uF = null, sv(e, t, a, aF);
								break;
							case sF:
								y0(), hF = CP;
								break e;
							default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
						}
						R.actQueue === null ? rv() : nv();
						break;
					} catch (t) {
						S0(e, t);
					}
				while (1);
				return rc(), R.H = r, R.A = i, Z = n, Q === null ? (TP = null, $ = 0, vo(), hF) : vP;
			}(e, t) : tv(e, t, !0);
			var o = n;
			do {
				if (a === vP) {
					fF && !n && _0(e, t, 0, !1), t = lF, _O = aD(), gO = t;
					break;
				}
				if (r = s5(), i = e.current.alternate, o && !g0(i)) ao(t), i = lD, a = r, !uT || a <= i || (rI ? rI.run(console.timeStamp.bind(console, "Teared Render", i, a, H, V, "error")) : console.timeStamp("Teared Render", i, a, H, V, "error")), b0(t, r), a = tv(e, t, !1), o = !1;
				else {
					if (a === bP) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							ao(t), mo(lD, r, t, rI), b0(t, r), t = s;
							e: {
								r = e, a = o, o = xF;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (x0(r, s).flags |= 256), (s = tv(r, s, !1)) !== bP && s !== CP) {
									if (pF && !c) {
										r.errorRecoveryDisabledLanes |= a, _F |= a, a = SP;
										break e;
									}
									r = SF, SF = o, r !== null && (SF === null ? SF = r : SF.push.apply(SF, r));
								}
								a = s;
							}
							if (o = !1, a !== bP) continue;
							r = s5();
						}
					}
					if (a === yP) {
						ao(t), mo(lD, r, t, rI), b0(t, r), x0(e, 0), _0(e, t, 0, !0);
						break;
					}
					e: {
						switch (n = e, a) {
							case vP:
							case yP: throw Error("Root did not complete. This is a bug in React.");
							case SP: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
							case CP:
								ao(t), fo(lD, r, t, rI), b0(t, r), (i = t) & 127 ? eO = r : i & 4194048 && (dO = r), _0(n, t, yF, !dF);
								break e;
							case bP:
								SF = null;
								break;
							case xP:
							case wP: break;
							default: throw Error("Unknown root exit status.");
						}
						if (R.actQueue !== null) lv(n, i, t, SF, nI, CF, yF, _F, bF, dF, a, null, null, lD, r);
						else {
							if ((t & 62914560) === t && (o = wF + EF - s5(), 10 < o)) {
								if (_0(n, t, yF, !dF), vt(n, 0, !0) !== 0) break e;
								vI = t, n.timeoutHandle = dz(h0.bind(null, n, i, SF, nI, CF, t, yF, _F, bF, dF, a, "Throttled", lD, r), o);
								break e;
							}
							h0(n, i, SF, nI, CF, t, yF, _F, bF, dF, a, null, lD, r);
						}
					}
					break;
				}
			} while (1);
			oy(e);
		}
		function h0(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = pz;
			var m = t.subtreeFlags, h = (a & 335544064) === a, g = null;
			(h || m & 8192 || (m & 16785408) == 16785408) && (g = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: hi
			}, pN = null, n0(t, a, g), h && (m = g, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = rb.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? wF - s5() : (a & 4194048) === a ? TF - s5() : 0, (m = function(e, t) {
				return e.stylesheets && e.count === 0 && ab(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
					var r = setTimeout(function() {
						if (e.stylesheets && ab(e, e.stylesheets), e.unsuspend) {
							var t = e.unsuspend;
							e.unsuspend = null, t();
						}
					}, iB + t);
					0 < e.imgBytes && sB === 0 && (sB = 125 * function() {
						if (typeof performance.getEntriesByType == "function") {
							for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
								var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
								if (a && s && _2(o)) {
									for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
										var c = n[r], l = c.startTime;
										if (l > s) break;
										var u = c.transferSize, d = c.initiatorType;
										u && _2(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
									}
									if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
								}
							}
							if (0 < e) return t / e / 1e6;
						}
						return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
					}() * oB);
					var i = setTimeout(function() {
						if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ab(e, e.stylesheets), e.unsuspend)) {
							var t = e.unsuspend;
							e.unsuspend = null, t();
						}
					}, (e.imgBytes > sB ? 50 : aB) + t);
					return e.unsuspend = n, function() {
						e.unsuspend = null, clearTimeout(r), clearTimeout(i);
					};
				} : null;
			}(g, m)) !== null) ? (vI = a, e.cancelPendingCommit = m(lv.bind(null, e, t, a, n, r, i, o, s, c, l, u, g, g.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < g.count ? 0 < g.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : g.imgCount === 1 ? "Suspended on an Image" : 0 < g.imgCount ? "Suspended on Images" : null, f, p)), _0(e, a, o, !l)) : lv(e, t, a, n, r, i, o, s, c, l, u, g, d, f, p);
		}
		function g0(e) {
			for (var t = e;;) {
				var n = t.tag;
				if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!iw(a(), i)) return !1;
					} catch {
						return !1;
					}
				}
				if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
				else {
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return !0;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
			}
			return !0;
		}
		function _0(e, t, n, r) {
			t = bt(e, t), t &= ~vF, t &= ~_F, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - b5(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && Tt(e, n, t);
		}
		function v0() {
			return (Z & (gP | _P)) !== hP || (sy(0, !1), !1);
		}
		function y0() {
			if (Q !== null) {
				if (lF === EP) var e = Q.return;
				else e = Q, rc(), dd(e), uA = null, dA = 0, e = Q;
				for (; e !== null;) ag(e.alternate, e), e = e.return;
				Q = null;
			}
		}
		function b0(e, t) {
			e & 127 && (vD = t), e & 4194048 && (tO = t), e & 62914560 && (fO = t), e & 0x7c000000 && (pO = t);
		}
		function x0(e, t) {
			uT && (console.timeStamp("Blocking Track", .003, .003, "Blocking", V, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", V, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", V, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", V, "primary-light"));
			var n = lD;
			if (lD = aD(), $ !== 0 && 0 < n) {
				if (ao($), hF === xP || hF === SP) fo(n, lD, t, rI);
				else {
					var r = lD, i = rI;
					if (uT && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 0xc000095) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, H, V, a)) : console.timeStamp(o, n, r, H, V, a);
					}
				}
				b0($, lD);
			}
			if (n = rI, rI = null, t & 127) {
				rI = bD, i = 0 <= yD && yD < vD ? vD : yD, r = 0 <= wD && wD < vD ? vD : wD, a = 0 <= r ? r : 0 <= i ? i : lD, 0 <= eO ? (ao(2), po(eO, a, t, n)) : mO & 127 && (ao(2), _o(vD, a, hO)), n = i;
				var s = r, c = TD, l = 0 < ED, u = xD === sD, d = xD === cD;
				if (i = lD, r = bD, a = SD, o = CD, uT) {
					if (H = "Blocking", 0 < n ? n > i && (n = i) : n = i, 0 < s ? s > n && (s = n) : s = n, c !== null && n > s) {
						var f = l ? "secondary-light" : "warning";
						r ? r.run(console.timeStamp.bind(console, l ? "Consecutive" : "Event: " + c, s, n, H, V, f)) : console.timeStamp(l ? "Consecutive" : "Event: " + c, s, n, H, V, f);
					}
					i > n && (s = u ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", u = d ? "Promise Resolved" : u ? "Cascading Update" : 5 < i - n ? "Update Blocked" : "Update", d = [], o != null && d.push(["Component name", o]), a != null && d.push(["Method name", a]), n = {
						start: n,
						end: i,
						detail: { devtools: {
							properties: d,
							track: H,
							trackGroup: V,
							color: s
						} }
					}, r ? r.run(performance.measure.bind(performance, u, n)) : performance.measure(u, n), performance.clearMeasures(u));
				}
				yD = -1.1, xD = 0, CD = SD = null, eO = -1.1, ED = wD, wD = -1.1, vD = aD();
			}
			return t & 4194048 && (rI = aO, i = 0 <= nO && nO < tO ? tO : nO, n = 0 <= rO && rO < tO ? tO : rO, r = 0 <= cO && cO < tO ? tO : cO, a = 0 <= r ? r : 0 <= n ? n : lD, 0 <= dO ? (ao(256), po(dO, a, t, rI)) : mO & 4194048 && (ao(256), _o(tO, a, hO)), d = r, s = lO, c = 0 < uO, l = iO === cD, a = lD, r = aO, o = oO, u = sO, uT && (H = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, H, V, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, H, V, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, H, V, "primary-dark")) : console.timeStamp("Action", i, n, H, V, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: H,
					trackGroup: V,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n), performance.clearMeasures(i))), rO = nO = -1.1, iO = 0, dO = -1.1, uO = cO, cO = -1.1, tO = aD()), t & 62914560 && mO & 62914560 && (ao(4194304), _o(fO, lD, hO)), t & 0x7c000000 && mO & 0x7c000000 && (ao(268435456), _o(pO, lD, hO)), (n = e.timeoutHandle) !== pz && (e.timeoutHandle = pz, fz(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), vI = 0, y0(), TP = e, Q = n = rs(e.current, null), $ = t, lF = EP, uF = null, dF = !1, fF = yt(e, t), pF = !1, hF = vP, bF = yF = vF = _F = gF = 0, SF = xF = null, CF = !1, mF = bt(e, t), vo(), e = Tw(), 1e3 < e - Cw && (R.recentlyCreatedOwnerStacks = 0, Cw = e), EO.discardPendingWarnings(), n;
		}
		function S0(e, t) {
			Y = null, R.H = iM, R.getCurrentStack = null, t5 = !1, e5 = null, t === tA || t === rA ? (t = vl(), lF = nF) : t === nA ? (t = vl(), lF = rF) : lF = t === EM ? sF : typeof t == "object" && t && typeof t.then == "function" ? aF : eF, uF = t;
			var n = Q;
			n === null ? (hF = yP, mm(e, ds(t, e.current))) : n.mode & W && rl(n);
		}
		function C0() {
			var e = nj.current;
			return e === null ? !0 : ($ & 4194048) === $ ? rj === null : ($ & 62914560) === $ || $ & 536870912 ? e === rj : !1;
		}
		function w0() {
			var e = R.H;
			return R.H = iM, e === null ? iM : e;
		}
		function T0() {
			var e = R.A;
			return R.A = dP, e;
		}
		function E0(e) {
			rI === null && (rI = e._debugTask == null ? null : e._debugTask);
		}
		function ev() {
			hF = SP, dF || ($ & 4194048) !== $ && nj.current !== null || (fF = !0), !(gF & 0x7ffffff) && !(_F & 0x7ffffff) || TP === null || _0(TP, $, yF, !1);
		}
		function tv(e, t, n) {
			var r = Z;
			Z |= gP;
			var i = w0(), a = T0();
			if (TP !== e || $ !== t) {
				if (y5) {
					var o = e.memoizedUpdaters;
					0 < o.size && (ay(e, $), o.clear()), rn(e, t);
				}
				nI = null, x0(e, t);
			}
			t = !1, o = hF;
			e: do
				try {
					if (lF !== EP && Q !== null) {
						var s = Q, c = uF;
						switch (lF) {
							case sF:
								y0(), o = CP;
								break e;
							case nF:
							case tF:
							case cF:
							case aF:
								nj.current === null && (t = !0);
								var l = lF;
								if (lF = EP, uF = null, sv(e, s, c, l), n && fF) {
									o = vP;
									break e;
								}
								break;
							default: l = lF, lF = EP, uF = null, sv(e, s, c, l);
						}
					}
					nv(), o = hF;
					break;
				} catch (t) {
					S0(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, rc(), Z = r, R.H = i, R.A = a, Q === null && (TP = null, $ = 0, vo()), o;
		}
		function nv() {
			for (; Q !== null;) iv(Q);
		}
		function rv() {
			for (; Q !== null && !a5();) iv(Q);
		}
		function iv(e) {
			var t = e.alternate;
			(e.mode & W) === U ? t = w(e, Ch, t, e, mF) : (nl(e), t = w(e, Ch, t, e, mF), rl(e)), e.memoizedProps = e.pendingProps, t === null ? A(e) : Q = t;
		}
		function av(e) {
			var t = w(e, ov, e);
			e.memoizedProps = e.pendingProps, t === null ? A(e) : Q = t;
		}
		function ov(e) {
			var t = e.alternate, n = (e.mode & W) !== U;
			switch (n && nl(e), e.tag) {
				case 15:
				case 0:
					t = ah(t, e, e.pendingProps, e.type, void 0, $);
					break;
				case 11:
					t = ah(t, e, e.pendingProps, e.type.render, e.ref, $);
					break;
				case 5:
					dd(e);
					var r = e;
					r === mE && (G ? (ws(r), r.tag === 5 && r.stateNode != null && (hE = r.stateNode)) : (ws(r), G = !0));
				default: ag(t, e), e = Q = is(e, mF), t = Ch(t, e, mF);
			}
			return n && rl(e), t;
		}
		function sv(e, t, n, r) {
			rc(), dd(t), uA = null, dA = 0;
			var i = t.return;
			try {
				if (ym(e, i, t, n, $)) {
					hF = yP, mm(e, ds(n, e.current)), Q = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Q = i, t;
				hF = yP, mm(e, ds(n, e.current)), Q = null;
				return;
			}
			t.flags & 32768 ? (G || r === eF ? e = !0 : fF || $ & 536870912 ? e = !1 : (dF = e = !0, (r === tF || r === cF || r === nF || r === aF) && (r = nj.current) !== null && r.tag === 13 && (r.flags |= 16384)), cv(t, e)) : A(t);
		}
		function A(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					cv(t, dF);
					return;
				}
				var n = t.alternate;
				if (e = t.return, nl(t), n = w(t, rg, n, t, mF), (t.mode & W) !== U && il(t), n !== null) {
					Q = n;
					return;
				}
				if ((t = t.sibling) !== null) {
					Q = t;
					return;
				}
				Q = t = e;
			} while (t !== null);
			hF === vP && (hF = wP);
		}
		function cv(e, t) {
			do {
				var n = ig(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Q = n;
					return;
				}
				if ((e.mode & W) !== U) {
					il(e), n = e.actualDuration;
					for (var r = e.child; r !== null;) n += r.actualDuration, r = r.sibling;
					e.actualDuration = n;
				}
				if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
					Q = e;
					return;
				}
				Q = e = n;
			} while (e !== null);
			hF = CP, Q = null;
		}
		function lv(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
			e.cancelPendingCommit = null;
			do
				yv();
			while (hI !== lI);
			if (EO.flushLegacyContextWarning(), EO.flushPendingUnsafeLifecycleWarnings(), (Z & (gP | _P)) !== hP) throw Error("Should not already be working.");
			if (ao(n), u === bP) mo(p, m, n, rI);
			else if (r !== null) {
				if (l = t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && !!(t.flags & 256), a = rI, uT && !(m <= p)) {
					u = [];
					for (var h = 0; h < r.length; h++) {
						var g = r[h].value;
						u.push(["Recoverable Error", typeof g == "object" && g && typeof g.message == "string" ? String(g.message) : String(g)]);
					}
					p = {
						start: p,
						end: m,
						detail: { devtools: {
							color: "primary-dark",
							track: H,
							trackGroup: V,
							tooltipText: l ? "Hydration Failed" : "Recovered after Error",
							properties: u
						} }
					}, a ? a.run(performance.measure.bind(performance, "Recovered", p)) : performance.measure("Recovered", p), performance.clearMeasures("Recovered");
				}
			} else a = rI, !uT || m <= p || (l = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", u = (n & 536870912) === n ? "Prepared" : (n & 0xc000095) === n ? "Hydrated" : "Render", a ? a.run(console.timeStamp.bind(console, u, p, m, H, V, l)) : console.timeStamp(u, p, m, H, V, l));
			if (t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				e === TP && (Q = TP = null, $ = 0), _I = t, gI = e, vI = n, xI = i, SI = r, bI = m, EI = f, eL = aI, tL = null, function(e, t, n, r, i, a, o, s, c) {
					var l = t.lanes | t.childLanes;
					if (yI = l, l |= ST, function(e, t, n, r, i, a) {
						var o = e.pendingLanes;
						e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
						var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
						for (n = o & ~n; 0 < n;) {
							var u = 31 - b5(n), d = 1 << u;
							s[u] = 0, c[u] = -1;
							var f = l[u];
							if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
								var p = f[u];
								p !== null && (p.lane &= -536870913);
							}
							n &= ~d;
						}
						r !== 0 && Tt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
					}(e, n, l, r, i, a), wI = null, (n & 335544064) === n ? (TI = function(e) {
						var t = e.transitionTypes;
						return e.transitionTypes = null, t;
					}(e), r = 10262) : (TI = null, r = 10256), t.actualDuration !== 0 || (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
						var n = R.actQueue;
						return n === null ? r5(e, t) : (n.push(t), hL);
					}(d5, function() {
						return uz = window.event, eL === aI && (eL = sI), bv(), null;
					})) : (e.callbackNode = null, e.callbackPriority = 0), fD = null, uD = aD(), s !== null && function(e, t, n, r) {
						!uT || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, H, V, "secondary-light")) : console.timeStamp(n, e, t, H, V, "secondary-light"));
					}(c, uD, s, rI), fN = !1, s = !!(t.flags & 13878), t.subtreeFlags & 13878 || s) {
						s = R.T, R.T = null, c = z.p, z.p = E5, r = Z, Z |= _P;
						try {
							E_(e, t, n);
						} finally {
							Z = r, z.p = c, R.T = s;
						}
					}
					hI = uI, fN ? (mO |= n, hO = null, CI = function(e, t, n, r, i, a, o, s, c, l, u) {
						var d = t.nodeType === 9 ? t : t.ownerDocument;
						try {
							var f = d.startViewTransition({
								update: function() {
									var t = d.defaultView, n = t.navigation && t.navigation.transition, o = d.fonts.status;
									r();
									var s = [];
									if (o === "loaded" && (C4(d), d.fonts.status === "loading" && s.push(d.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, f = 0; f < c.length; f++) {
										var p = c[f];
										if (!p.complete) {
											var m = p.getBoundingClientRect();
											if (0 < m.bottom && 0 < m.right && m.top < t.innerHeight && m.left < t.innerWidth) {
												if ((u += E6(p)) > sB) {
													s.length = o;
													break;
												}
												p = new Promise(w4.bind(p)), s.push(p);
											}
										}
									}
									if (0 < s.length) return l(0 < o ? s.length > o ? "Waiting on Fonts and Images" : "Waiting on Fonts" : "Waiting on Images"), t = Promise.race([Promise.all(s), new Promise(function(e) {
										return setTimeout(e, _z);
									})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
									if (i(), n) return n.finished.then(a, a);
									a();
								},
								types: n
							});
							d.__reactViewTransition = f;
							var p = [];
							return f.ready.then(function() {
								for (var e = d.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
									var n = e[t], r = n.effect, i = r.pseudoElement;
									if (i != null && i.startsWith("::view-transition")) {
										p.push(n), n = r.getKeyframes();
										for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
											var l = n[c], u = l.width;
											if (i === void 0) i = u;
											else if (i !== u) {
												s = !1;
												break;
											}
											if (u = l.height, a === void 0) a = u;
											else if (a !== u) {
												s = !1;
												break;
											}
											delete l.width, delete l.height, l.transform === "none" && delete l.transform;
										}
										s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
									}
								}
								o();
							}, function(e) {
								d.__reactViewTransition === f && (d.__reactViewTransition = null);
								try {
									(e = S4(e, !1)) !== null && c(e);
								} finally {
									r(), i(), o(), u();
								}
							}), f.finished.finally(function() {
								for (var e = 0; e < p.length; e++) p[e].cancel();
								d.__reactViewTransition === f && (d.__reactViewTransition = null), u(), s();
							}), f;
						} catch {
							return r(), i(), u(), o(), null;
						}
					}(o, e.containerInfo, TI, mv, hv, pv, gv, bv, uv, dv, fv.bind(null, n))) : (mv(), hv(), gv());
				}(e, t, n, o, s, c, d, f, m);
			}
		}
		function uv(e) {
			hI !== lI && (0, gI.onRecoverableError)(e, _v(null));
		}
		function dv(e) {
			dD = aD(), go(EI === null ? bI : uD, dD, fD, eL === oI, rI), EI = tL = e;
		}
		function fv(e) {
			if ((mO & e) !== 0) {
				var t = hO;
				mO &= ~e, hO = null, e & 4194048 && !($ & 4194048) && !(vI & 4194048) && (ao(256), _o(tO, s5(), t)), e & 62914560 && !($ & 62914560) && !(vI & 62914560) && (ao(4194304), _o(fO, s5(), t)), e & 0x7c000000 && !($ & 0x7c000000) && !(vI & 0x7c000000) && (ao(268435456), _o(pO, s5(), t));
			}
		}
		function pv() {
			hI === fI && (hI = lI, g1(_I, gI), hI = pI);
		}
		function mv() {
			if (hI === uI) {
				hI = lI;
				var e = gI, t = _I, n = vI, r = !!(t.flags & 13878);
				if (t.subtreeFlags & 13878 || r) {
					r = R.T, R.T = null;
					var i = z.p;
					z.p = E5;
					var a = Z;
					Z |= _P;
					try {
						eP = n, tP = e, rP = iP = !1, Sc(), f1(t, e, n), tP = eP = null, n = oz;
						var o = va(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && _a(s.ownerDocument.documentElement, s)) {
							if (c !== null && ya(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = ga(s, h), v = ga(s, g);
										if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
											var y = d.createRange();
											y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
										}
									}
								}
							}
							for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
								element: p,
								left: p.scrollLeft,
								top: p.scrollTop
							});
							for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
								var b = d[s];
								b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
							}
						}
						tV = !!az, oz = az = null;
					} finally {
						Z = a, z.p = i, R.T = r;
					}
				}
				e.current = t, hI = dI;
			}
		}
		function hv() {
			if (hI === dI) {
				hI = lI;
				var e = tL;
				if (e !== null) {
					uD = aD();
					var t = dD, n = uD;
					!uT || n <= t || (hO ? hO.run(console.timeStamp.bind(console, e, t, n, H, V, "secondary-light")) : console.timeStamp(e, t, n, H, V, "secondary-light"));
				}
				e = gI, t = _I, n = vI;
				var r = !!(t.flags & 8772);
				if (t.subtreeFlags & 8772 || r) {
					r = R.T, R.T = null;
					var i = z.p;
					z.p = E5;
					var a = Z;
					Z |= _P;
					try {
						eP = n, tP = e, Sc(), t1(e, t.alternate, t), tP = eP = null;
					} finally {
						Z = a, z.p = i, R.T = r;
					}
				}
				e = bI, t = EI, dD = aD(), go(t === null ? e : uD, dD, fD, eL === oI, rI), hI = fI;
			}
		}
		function gv() {
			if (hI === pI || hI === fI) {
				if (hI === pI) {
					var e = dD;
					dD = aD();
					var t = dD, n = eL === oI;
					!uT || t <= e || (hO ? hO.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, H, V, n ? "error" : "secondary-light")) : console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, H, V, n ? " error" : "secondary-light")), eL !== oI && (eL = cI);
				}
				hI = lI, e = CI, CI = null, o5(), t = gI;
				var r = _I;
				n = vI;
				var i = SI, a = (n & 335544064) === n ? 10262 : 10256;
				(a = r.actualDuration !== 0 || (r.subtreeFlags & a) !== 0 || (r.flags & a) !== 0) ? hI = mI : (hI = lI, _I = gI = null, vv(t, t.pendingLanes), cL = 0, lL = null);
				var o = t.pendingLanes;
				if (o === 0 && (iI = null), a || ry(t), o = an(n), r = r.stateNode, _5 && typeof _5.onCommitFiberRoot == "function") try {
					var s = (r.current.flags & 128) == 128;
					switch (o) {
						case E5:
							var c = l5;
							break;
						case e7:
							c = u5;
							break;
						case t7:
							c = d5;
							break;
						case n7:
							c = p5;
							break;
						default: c = d5;
					}
					_5.onCommitFiberRoot(g5, r, c, s);
				} catch (e) {
					v5 || (v5 = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				if (y5 && t.memoizedUpdaters.clear(), pP.forEach(function(e) {
					return e();
				}), i !== null) {
					s = R.T, c = z.p, z.p = E5, R.T = null;
					try {
						var l = t.onRecoverableError;
						for (r = 0; r < i.length; r++) {
							var u = i[r], d = _v(u.stack);
							w(u.source, l, u.value, d);
						}
					} finally {
						R.T = s, z.p = c;
					}
				}
				if (l = wI, u = TI, TI = null, l !== null && (wI = null, u === null && (u = []), e !== null)) for (d = 0; d < l.length; d++) (i = (0, l[d])(u)) !== void 0 && e.finished.finally(i);
				vI & 3 && yv(), oy(t), o = t.pendingLanes, n & 261930 && o & 42 ? (yO = !0, t === iL ? rL++ : (rL = 0, iL = t)) : (rL = 0, iL = null), a || b0(n, dD), sy(0, !1);
			}
		}
		function _v(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function vv(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, gc(t));
		}
		function yv() {
			return CI !== null && (CI.skipTransition(), dL || (dL = !0, console.warn("A flushSync update cancelled a View Transition because it was called while the View Transition was still preparing. To preserve the synchronous semantics, React had to skip the View Transition. If you can, try to avoid flushSync() in a scenario that's likely to interfere.")), CI = null, eL = oI), mv(), hv(), gv(), bv();
		}
		function bv() {
			if (hI !== mI) return !1;
			var e = gI, t = yI;
			yI = 0;
			var n = an(vI), r = t7 === 0 || t7 > n ? t7 : n;
			n = R.T;
			var i = z.p;
			try {
				z.p = r, R.T = null;
				var a = xI;
				xI = null, r = gI;
				var o = vI;
				if (hI = lI, _I = gI = null, vI = 0, (Z & (gP | _P)) !== hP) throw Error("Cannot flush passive effects while already rendering.");
				ao(o), aL = !0, oL = !1;
				var s = 0;
				if (fD = null, s = s5(), eL === cI) _o(dD, s, hO);
				else {
					var c = dD, l = s, u = eL === sI;
					!uT || l <= c || (rI ? rI.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, H, V, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, H, V, "secondary-light"));
				}
				c = Z, Z |= _P;
				var d = r.current;
				Sc(), a0(d);
				var f = r.current;
				d = bI, Sc(), w1(r, f, o, a, d), ry(r), Z = c;
				var p = s5();
				if (f = s, d = rI, fD === null ? !uT || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, H, V, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, H, V, "secondary-dark")) : ho(f, p, fD, !0, d), b0(o, p), sy(0, !1), oL ? r === lL ? cL++ : (cL = 0, lL = r) : cL = 0, oL = aL = !1, _5 && typeof _5.onPostCommitFiberRoot == "function") try {
					_5.onPostCommitFiberRoot(g5, r);
				} catch (e) {
					v5 || (v5 = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				z.p = i, R.T = n, vv(e, t);
			}
		}
		function xv(e, t, n) {
			t = ds(n, t), ol(t), t = gm(e.stateNode, t, 2), (e = uu(e, t, 2)) !== null && (wt(e, 2), oy(e));
		}
		function Sv(e, t, n) {
			if (uL = !1, e.tag === 3) xv(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						xv(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (iI === null || !iI.has(r))) {
							e = ds(n, e), ol(e), n = _m(2), (r = uu(t, n, 2)) !== null && (vm(n, r, t, e), wt(r, 2), oy(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Cv(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new mP();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (pF = !0, i.add(n), r = wv.bind(null, e, t, n), y5 && ay(e, n), t.then(r, r));
		}
		function wv(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > yD && (vD = yD = aD(), bD = oD("Promise Resolved"), xD = cD) : n & 4194048 && 0 > rO && (tO = rO = aD(), aO = oD("Promise Resolved"), iO = cD), l0() && R.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), TP === e && ($ & n) === n && ((hF === SP || hF === xP && ($ & 62914560) === $ && s5() - wF < EF) && (Z & gP) === hP ? x0(e, 0) : vF |= n, bF === $ && (bF = 0)), oy(e);
		}
		function Tv(e, t) {
			t === 0 && (t = St()), (e = xo(e, t)) !== null && (wt(e, t), oy(e));
		}
		function Ev(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), Tv(e, n);
		}
		function ey(e, t) {
			var n = 0;
			switch (e.tag) {
				case 31:
				case 13:
					var r = e.stateNode, i = e.memoizedState;
					i !== null && (n = i.retryLane);
					break;
				case 19:
					r = e.stateNode;
					break;
				case 22:
					r = e.stateNode._retryCache;
					break;
				default: throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
			}
			r !== null && r.delete(t), Tv(e, n);
		}
		function ty(e, t, n) {
			if (t.subtreeFlags & 0x8002000) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === _8;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 0x8002000 ? w(i, ny, r, i) : i.subtreeFlags & 0x8000000 && w(i, ty, r, i, a)) : i.flags & 0x8000000 ? a && w(i, ny, r, i) : ty(r, i, a), t = t.sibling;
			}
		}
		function ny(e, t) {
			gt(!0);
			try {
				v1(t, vN), s0(t), b1(e, t.alternate, t, vN), E1(e, t, 0, null, !1, 0);
			} finally {
				gt(!1);
			}
		}
		function ry(e) {
			var t = !0;
			e.current.mode & (eE | tE) || (t = !1), ty(e, e.current, t);
		}
		function iy(e) {
			if ((Z & gP) === hP) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = S(e) || "ReactComponent", fL !== null) {
						if (fL.has(t)) return;
						fL.add(t);
					} else fL = /* @__PURE__ */ new Set([t]);
					w(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function ay(e, t) {
			y5 && e.memoizedUpdaters.forEach(function(n) {
				nn(e, n, t);
			});
		}
		function oy(e) {
			e !== _L && e.next === null && (_L === null ? gL = _L = e : _L = _L.next = e), bL = !0, R.actQueue === null ? vL || (vL = !0, my()) : yL || (yL = !0, my());
		}
		function sy(e, t) {
			if (!xL && bL) {
				xL = !0;
				do
					for (var n = !1, r = gL; r !== null;) {
						if (!t) {
							if (e !== 0) {
								var i = r.pendingLanes;
								if (i === 0) var a = 0;
								else {
									var o = r.suspendedLanes, s = r.pingedLanes;
									a = (1 << 31 - b5(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
								}
								a !== 0 && (n = !0, fy(r, a));
							} else a = $, !((a = vt(r, r === TP ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== pz)) & 3) || yt(r, a) || (n = !0, fy(r, a));
						}
						r = r.next;
					}
				while (n);
				xL = !1;
			}
		}
		function cy() {
			uz = window.event, ly();
		}
		function ly() {
			bL = yL = vL = !1;
			var e = 0;
			SL !== 0 && function() {
				var e = window.event;
				return e && e.type === "popstate" ? e !== lz && (lz = e, !0) : (lz = null, !1);
			}() && (e = SL);
			for (var t = s5(), n = null, r = gL; r !== null;) {
				var i = r.next, a = uy(r, t);
				a === 0 ? (r.next = null, n === null ? gL = i : n.next = i, i === null && (_L = n)) : (n = r, (e !== 0 || a & 3) && (bL = !0)), r = i;
			}
			hI !== lI && hI !== mI || sy(e, !1), SL !== 0 && (SL = 0);
		}
		function uy(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - b5(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = xt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = TP, n = $, n = vt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== pz), r = e.callbackNode, n === 0 || e === t && (lF === tF || lF === cF) || e.cancelPendingCommit !== null) return r !== null && py(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || yt(e, n)) {
				if ((t = n & -n) !== e.callbackPriority || R.actQueue !== null && r !== CL) py(r);
				else return t;
				switch (an(n)) {
					case E5:
					case e7:
						n = u5;
						break;
					case t7:
						n = d5;
						break;
					case n7:
						n = p5;
						break;
					default: n = d5;
				}
				return r = dy.bind(null, e), R.actQueue === null ? n = r5(n, r) : (R.actQueue.push(r), n = CL), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && py(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function dy(e, t) {
			if (yO = vO = !1, uz = window.event, hI !== lI && hI !== mI) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (eL === aI && (eL = sI), yv() && e.callbackNode !== n) return null;
			var r = $;
			return (r = vt(e, e === TP ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== pz)) === 0 ? null : (m0(e, r, t), uy(e, s5()), e.callbackNode != null && e.callbackNode === n ? dy.bind(null, e) : null);
		}
		function fy(e, t) {
			if (yv()) return null;
			vO = yO, yO = !1, m0(e, t, !0);
		}
		function py(e) {
			e !== CL && e !== null && i5(e);
		}
		function my() {
			R.actQueue !== null && R.actQueue.push(function() {
				return ly(), null;
			}), gz(function() {
				(Z & (gP | _P)) === hP ? ly() : r5(l5, cy);
			});
		}
		function hy() {
			if (SL === 0) {
				var e = SO;
				e === 0 && (e = C5, !((C5 <<= 1) & 261888) && (C5 = 256)), SL = e;
			}
			return SL;
		}
		function gy(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (pt(e, "action"), mi(e));
		}
		function _y(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				eT(e);
			}
			e.currentTarget = null;
		}
		function vy(e, t) {
			t = !!(t & 4);
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				e: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break e;
						c === null ? _y(a, s, l) : w(c, _y, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break e;
						c === null ? _y(a, s, l) : w(c, _y, a, s, l), i = c;
					}
				}
			}
		}
		function j(e, t) {
			TL.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[s7];
			n === void 0 && (n = t[s7] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (xy(t, e, 2, !1), n.add(r));
		}
		function yy(e, t, n) {
			TL.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), xy(n, e, r, t);
		}
		function by(e) {
			if (!e[EL]) {
				e[EL] = !0, p7.forEach(function(t) {
					t !== "selectionchange" && (TL.has(t) || yy(t, !1, e), yy(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[EL] || (t[EL] = !0, yy("selectionchange", !1, t));
			}
		}
		function xy(e, t, n, r) {
			switch (xb(t)) {
				case E5:
					var i = gb;
					break;
				case e7:
					i = _b;
					break;
				default: i = vb;
			}
			n = i.bind(null, t, n, e), i = void 0, !mS || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
				capture: !0,
				passive: i
			}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
		}
		function Sy(e, t, n, r, i) {
			var a = r;
			if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
				if (r === null) return;
				var o = r.tag;
				if (o === 3 || o === 4) {
					var s = r.stateNode.containerInfo;
					if (s === i) break;
					if (o === 4) for (o = r.return; o !== null;) {
						var c = o.tag;
						if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
						o = o.return;
					}
					for (; s !== null;) {
						if ((o = ln(s)) === null) return;
						if ((c = o.tag) === 5 || c === 6 || c === 26 || c === 27) {
							r = a = o;
							continue e;
						}
						s = s.parentNode;
					}
				}
				r = r.return;
			}
			vi(function() {
				var r = a, i = gi(n), o = [];
				e: {
					var s = bw.get(e);
					if (s !== void 0) {
						var c = bS, l = e;
						switch (e) {
							case "keypress": if (xi(n) === 0) break e;
							case "keydown":
							case "keyup":
								c = uC;
								break;
							case "focusin":
								l = "focus", c = nC;
								break;
							case "focusout":
								l = "blur", c = nC;
								break;
							case "beforeblur":
							case "afterblur":
								c = nC;
								break;
							case "click": if (n.button === 2) break e;
							case "auxclick":
							case "dblclick":
							case "mousedown":
							case "mousemove":
							case "mouseup":
							case "mouseout":
							case "mouseover":
							case "contextmenu":
								c = eC;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								c = tC;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								c = pC;
								break;
							case pw:
							case mw:
							case hw:
								c = rC;
								break;
							case yw:
								c = mC;
								break;
							case "scroll":
							case "scrollend":
								c = SS;
								break;
							case "wheel":
								c = hC;
								break;
							case "copy":
							case "cut":
							case "paste":
								c = iC;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								c = dC;
								break;
							case "submit":
								c = fC;
								break;
							case "toggle":
							case "beforetoggle": c = gC;
						}
						var u = !!(t & 4), d = !u && (e === "scroll" || e === "scrollend"), f = u ? s === null ? null : s + "Capture" : s;
						u = [];
						for (var p = r, m; p !== null;) {
							var h = p;
							if (m = h.stateNode, (h = h.tag) !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = yi(p, f)) != null && u.push(Cy(p, h, m)), d) break;
							p = p.return;
						}
						0 < u.length && (s = new c(s, l, null, n, i), o.push({
							event: s,
							listeners: u
						}));
					}
				}
				if (!(t & 7)) {
					e: {
						if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== lS && (l = n.relatedTarget || n.fromElement) && (ln(l) || l[o7])) break e;
						(s || c) && (l = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, (c = c ? ln(c) : null) !== null && (d = ee(c), u = c.tag, c !== d || u !== 5 && u !== 27 && u !== 6) && (c = null)) : (s = null, c = r), s !== c && (u = eC, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = dC, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = s == null ? l : dn(s), m = c == null ? l : dn(c), l = new u(h, p + "leave", s, n, i), l.target = d, l.relatedTarget = m, h = null, ln(i) === r && (u = new u(f, p + "enter", c, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, u = s && c ? me(s, c, Ty) : null, s !== null && Ey(o, l, s, u, !1), c !== null && d !== null && Ey(o, d, c, u, !0)));
					}
					e: {
						if (s = r ? dn(r) : window, (c = s.nodeName && s.nodeName.toLowerCase()) === "select" || c === "input" && s.type === "file") var g = oa;
						else if (na(s)) {
							if (rw) g = fa;
							else {
								g = ua;
								var _ = la;
							}
						} else !(c = s.nodeName) || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && ui(r.elementType) && (g = oa) : g = da;
						if (g &&= g(e, r)) {
							ra(o, g, n, i);
							break e;
						}
						_ && _(e, s, r);
					}
					switch (_ = r ? dn(r) : window, e) {
						case "focusin":
							(na(_) || _.contentEditable === "true") && (ow = _, sw = r, cw = null);
							break;
						case "focusout":
							cw = sw = ow = null;
							break;
						case "mousedown":
							lw = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							lw = !1, ba(o, n, i);
							break;
						case "selectionchange": if (aw) break;
						case "keydown":
						case "keyup": ba(o, n, i);
					}
					var v;
					if (yC) e: {
						switch (e) {
							case "compositionstart":
								var y = "onCompositionStart";
								break e;
							case "compositionend":
								y = "onCompositionEnd";
								break e;
							case "compositionupdate":
								y = "onCompositionUpdate";
								break e;
						}
						y = void 0;
					}
					else EC ? ea(e, n) && (y = "onCompositionEnd") : e === "keydown" && n.keyCode === vC && (y = "onCompositionStart");
					y && (SC && n.locale !== "ko" && (EC || y !== "onCompositionStart" ? y === "onCompositionEnd" && EC && (v = bi()) : (gS = i, _S = "value" in gS ? gS.value : gS.textContent, EC = !0)), _ = wy(r, y), 0 < _.length && (y = new aC(y, e, null, n, i), o.push({
						event: y,
						listeners: _
					}), (v || (v = ta(n)) !== null) && (y.data = v))), (v = xC ? function(e, t) {
						switch (e) {
							case "compositionend": return ta(t);
							case "keypress": return t.which === CC ? (TC = !0, wC) : null;
							case "textInput": return (e = t.data) === wC && TC ? null : e;
							default: return null;
						}
					}(e, n) : function(e, t) {
						if (EC) return e === "compositionend" || !yC && ea(e, t) ? (e = bi(), vS = _S = gS = null, EC = !1, e) : null;
						switch (e) {
							case "paste": return null;
							case "keypress":
								if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
									if (t.char && 1 < t.char.length) return t.char;
									if (t.which) return String.fromCharCode(t.which);
								}
								return null;
							case "compositionend": return SC && t.locale !== "ko" ? null : t.data;
							default: return null;
						}
					}(e, n)) && (y = wy(r, "onBeforeInput"), 0 < y.length && (_ = new oC("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: _,
						listeners: y
					}), _.data = v)), function(e, t, n, r, i) {
						if (t === "submit" && n && n.stateNode === i) {
							var a = gy((i[a7] || null).action), o = r.submitter;
							o && (t = (t = o[a7] || null) ? gy(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
							var s = new bS("action", "action", null, r, i);
							e.push({
								event: s,
								listeners: [{
									instance: null,
									listener: function() {
										if (r.defaultPrevented) {
											if (SL !== 0) {
												var e = new FormData(i, o), t = {
													pending: !0,
													data: e,
													method: i.method,
													action: a
												};
												Object.freeze(t), _p(n, t, null, e);
											}
										} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), t = {
											pending: !0,
											data: e,
											method: i.method,
											action: a
										}, Object.freeze(t), _p(n, t, a, e));
									},
									currentTarget: i
								}]
							});
						}
					}(o, e, r, n, i);
				}
				vy(o, t);
			});
		}
		function Cy(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function wy(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = yi(e, n)) != null && r.unshift(Cy(e, i, a)), (i = yi(e, t)) != null && r.push(Cy(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function Ty(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function Ey(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yi(n, a)) != null && o.unshift(Cy(n, l, c)) : i || (l = yi(n, a)) != null && o.push(Cy(n, l, c))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function e2(e, t) {
			(function(e, t) {
				var n = [], r;
				for (r in t) fi(e, r) || n.push(r);
				t = n.map(function(e) {
					return "`" + e + "`";
				}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
			})(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || nS || (nS = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: m7,
				possibleRegistrationNames: h7
			};
			ui(e) || typeof t.is == "string" || function(e, t, n) {
				var r = [], i;
				for (i in t) pi(e, i, t[i], n) || r.push(i);
				t = r.map(function(e) {
					return "`" + e + "`";
				}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
			}(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function M(e, t, n, r) {
			t !== n && (n = r2(n), r2(t) !== n && (r[e] = t));
		}
		function t2(e) {
			return !!(e.getAttribute("vt-share") || e.getAttribute("vt-exit") || e.getAttribute("vt-enter") || e.getAttribute("vt-update"));
		}
		function N(e) {
			if (!t2(e)) return !1;
			var t = e.getAttribute("vt-name");
			return e = e.style["view-transition-name"], t ? t === e : e.startsWith("_T_");
		}
		function P(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function n2(e, t) {
			return e = e.namespaceURI === x9 || e.namespaceURI === S9 ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function r2(e) {
			return dt(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", ut(e)), ft(e)), (typeof e == "string" ? e : "" + e).replace(cR, "\n").replace(lR, "");
		}
		function i2(e, t) {
			return t = r2(t), r2(e) === t;
		}
		function F(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					if (typeof r == "string") oi(r, t, !1), t === "body" || t === "textarea" && r === "" || si(e, r);
					else if (typeof r == "number" || typeof r == "bigint") oi("" + r, t, !1), t !== "body" && si(e, "" + r);
					else return;
					break;
				case "className":
					Sn(e, "class", r);
					break;
				case "tabIndex":
					Sn(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					Sn(e, n, r);
					break;
				case "style":
					li(e, r, a);
					return;
				case "data": if (t !== "object") {
					Sn(e, "data", r);
					break;
				}
				case "src":
				case "href":
					if (r === "" && (t !== "a" || n !== "href")) {
						console.error(n === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", n, n), e.removeAttribute(n);
						break;
					}
					if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					pt(r, n), r = mi(r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || aR || (aR = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || iR || (iR = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || nR ? t !== "button" || i.type == null || i.type === "submit" || nR ? typeof r == "function" && (i.name == null || rR || (rR = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || aR || (aR = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || iR || (iR = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (nR = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (nR = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					}
					if (typeof a == "function" && (n === "formAction" ? (t !== "input" && F(e, t, "name", i.name, i, null), F(e, t, "formEncType", i.formEncType, i, null), F(e, t, "formMethod", i.formMethod, i, null), F(e, t, "formTarget", i.formTarget, i, null)) : (F(e, t, "encType", i.encType, i, null), F(e, t, "method", i.method, i, null), F(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					pt(r, n), r = mi(r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && P(n, r), e.onclick = hi);
					return;
				case "onScroll":
					r != null && (typeof r != "function" && P(n, r), j("scroll", e));
					return;
				case "onScrollEnd":
					r != null && (typeof r != "function" && P(n, r), j("scrollend", e));
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if ((n = r.__html) != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							a?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "multiple":
					e.multiple = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "muted":
					e.muted = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
				case "autoFocus": break;
				case "xlinkHref":
					if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
						e.removeAttribute("xlink:href");
						break;
					}
					pt(r, n), n = mi(r), e.setAttributeNS(uR, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (pt(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "inert": r !== "" || sR[n] || (sR[n] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n));
				case "allowFullScreen":
				case "async":
				case "autoPlay":
				case "controls":
				case "credentialless":
				case "default":
				case "defer":
				case "disabled":
				case "disablePictureInPicture":
				case "disableRemotePlayback":
				case "formNoValidate":
				case "hidden":
				case "loop":
				case "noModule":
				case "noValidate":
				case "open":
				case "playsInline":
				case "readOnly":
				case "required":
				case "reversed":
				case "scoped":
				case "seamless":
				case "itemScope":
					r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
					break;
				case "capture":
				case "download":
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (pt(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (pt(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (pt(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					j("beforetoggle", e), j("toggle", e), xn(e, "popover", r);
					break;
				case "xlinkActuate":
					Cn(e, uR, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					Cn(e, uR, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					Cn(e, uR, "xlink:role", r);
					break;
				case "xlinkShow":
					Cn(e, uR, "xlink:show", r);
					break;
				case "xlinkTitle":
					Cn(e, uR, "xlink:title", r);
					break;
				case "xlinkType":
					Cn(e, uR, "xlink:type", r);
					break;
				case "xmlBase":
					Cn(e, dR, "xml:base", r);
					break;
				case "xmlLang":
					Cn(e, dR, "xml:lang", r);
					break;
				case "xmlSpace":
					Cn(e, dR, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), xn(e, "is", r);
					break;
				case "innerText":
				case "textContent": return;
				case "popoverTarget": oR || typeof r != "object" || !r || (oR = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = di(n), xn(e, n, r);
				else {
					m7.hasOwnProperty(n) && r != null && typeof r != "function" && P(n, r);
					return;
				}
			}
			B = !0;
		}
		function a2(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					li(e, r, a);
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if ((n = r.__html) != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							a?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "children":
					if (typeof r == "string") si(e, r);
					else if (typeof r == "number" || typeof r == "bigint") si(e, "" + r);
					else return;
					break;
				case "onScroll":
					r != null && (typeof r != "function" && P(n, r), j("scroll", e));
					return;
				case "onScrollEnd":
					r != null && (typeof r != "function" && P(n, r), j("scrollend", e));
					return;
				case "onClick":
					r != null && (typeof r != "function" && P(n, r), e.onclick = hi);
					return;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent": return;
				default:
					if (m7.hasOwnProperty(n)) r != null && typeof r != "function" && P(n, r);
					else e: {
						if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[a7] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
							typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
							break e;
						}
						B = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : xn(e, n, r);
					}
					return;
			}
			B = !0;
		}
		function o2(e, t, n) {
			switch (e2(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					j("error", e), j("load", e);
					var r = !1, i = !1, a;
					for (a in n) if (n.hasOwnProperty(a)) {
						var o = n[a];
						if (o != null) switch (a) {
							case "src":
								r = !0;
								break;
							case "srcSet":
								i = !0;
								break;
							case "children":
							case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							default: F(e, t, a, o, n, null);
						}
					}
					i && F(e, t, "srcSet", n.srcSet, n, null), r && F(e, t, "src", n.src, n, null);
					return;
				case "input":
					_n("input", n), j("invalid", e);
					var s = a = o = i = null, c = null, l = null;
					for (r in n) if (n.hasOwnProperty(r)) {
						var u = n[r];
						if (u != null) switch (r) {
							case "name":
								i = u;
								break;
							case "type":
								o = u;
								break;
							case "checked":
								c = u;
								break;
							case "defaultChecked":
								l = u;
								break;
							case "value":
								a = u;
								break;
							case "defaultValue":
								s = u;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (u != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: F(e, t, r, u, n, null);
						}
					}
					nr(e, n), ir(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in _n("select", n), j("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i]) != null) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: F(e, t, i, s, n, null);
					}
					lr(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && cr(e, !!r, n, !0) : cr(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in _n("textarea", n), j("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o]) != null) switch (o) {
						case "value":
							r = s;
							break;
						case "defaultValue":
							i = s;
							break;
						case "children":
							a = s;
							break;
						case "dangerouslySetInnerHTML":
							if (s != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: F(e, t, o, s, n, null);
					}
					ur(e, n), fr(e, r, i, a);
					return;
				case "option":
					for (c in or(e, n), n) n.hasOwnProperty(c) && (r = n[c]) != null && (c === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : F(e, t, c, r, n, null));
					return;
				case "dialog":
					j("beforetoggle", e), j("toggle", e), j("cancel", e), j("close", e);
					break;
				case "iframe":
				case "object":
					j("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < wL.length; r++) j(wL[r], e);
					break;
				case "image":
					j("error", e), j("load", e);
					break;
				case "details":
					j("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": j("error", e), j("load", e);
				case "area":
				case "base":
				case "br":
				case "col":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "track":
				case "wbr":
				case "menuitem":
					for (l in n) if (n.hasOwnProperty(l) && (r = n[l]) != null) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
						default: F(e, t, l, r, n, null);
					}
					return;
				default: if (ui(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u]) !== void 0 && a2(e, t, u, r, n, void 0);
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s]) != null && F(e, t, s, r, n, null);
		}
		function s2(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function c2(e) {
			for (var t = {}, n = e.style, r = 0; r < n.length; r++) {
				var i = n[r];
				i === "view-transition-name" && N(e) || (t[i] = n.getPropertyValue(i));
			}
			return t;
		}
		function l2(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (mt(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || b9.has(a) ? (mt(o, a), r += i + a.replace(u9, "-$1").toLowerCase().replace(d9, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(u9, "-$1").toLowerCase().replace(d9, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, (t = e.getAttribute("style")) !== r && (r = r2(r), (t = r2(t)) === r || t[t.length - 1] === ";" && t2(e) || (n.style = c2(e)));
			}
		}
		function u2(e, t, n, r, i, a) {
			if (i.delete(n), (e = e.getAttribute(n)) === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (pt(r, t), e === "" + r) return;
			}
			M(t, e, r, a);
		}
		function d2(e, t, n, r, i, a) {
			if (i.delete(n), (e = e.getAttribute(n)) === null) {
				switch (typeof r) {
					case "function":
					case "symbol": return;
				}
				if (!r) return;
			} else switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (r) return;
			}
			M(t, e, r, a);
		}
		function f2(e, t, n, r, i, a) {
			if (i.delete(n), (e = e.getAttribute(n)) === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (pt(r, n), e === "" + r) return;
			}
			M(t, e, r, a);
		}
		function p2(e, t, n, r, i, a) {
			if (i.delete(n), (e = e.getAttribute(n)) === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
				default: if (isNaN(r)) return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (!isNaN(r) && (pt(r, t), e === "" + r)) return;
			}
			M(t, e, r, a);
		}
		function m2(e, t, n, r, i, a) {
			if (i.delete(n), (e = e.getAttribute(n)) === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (pt(r, t), n = mi("" + r), e === n) return;
			}
			M(t, e, r, a);
		}
		function h2(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value":
				case "checked":
				case "selected":
				case "vt-name":
				case "vt-update":
				case "vt-enter":
				case "vt-exit":
				case "vt-share":
				case "vt-parent-enter":
				case "vt-parent-exit": break;
				default: a.add(o[s].name);
			}
			if (ui(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (m7.hasOwnProperty(c)) typeof l != "function" && P(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || M("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, (l = l ? l.__html : void 0) != null && (l = n2(e, l), M(c, o, l, i));
								continue;
							case "style":
								a.delete(c), l2(e, l, i);
								continue;
							case "offsetParent":
							case "offsetTop":
							case "offsetLeft":
							case "offsetWidth":
							case "offsetHeight":
							case "isContentEditable":
							case "outerText":
							case "outerHTML":
								a.delete(c.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c);
								continue;
							case "className":
								a.delete("class"), o = bn(e, "class", l), M("className", o, l, i);
								continue;
							default: r.context === nz && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = bn(e, c, l), M(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l]) != null) {
				if (m7.hasOwnProperty(l)) typeof c != "function" && P(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || M("children", e.textContent, c, i);
						continue;
					case "suppressContentEditableWarning":
					case "suppressHydrationWarning":
					case "value":
					case "checked":
					case "selected":
					case "defaultValue":
					case "defaultChecked":
					case "innerHTML":
					case "ref": continue;
					case "dangerouslySetInnerHTML":
						o = e.innerHTML, (c = c ? c.__html : void 0) != null && (c = n2(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						u2(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						u2(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), l2(e, c, i);
						continue;
					case "multiple":
						a.delete(l), M(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), M(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), M(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), M(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						m2(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						}
						if (o === pR) {
							a.delete(l.toLowerCase()), M(l, "function", c, i);
							continue;
						}
						m2(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						m2(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						f2(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						f2(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						f2(e, l, l, c, a, i);
						continue;
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "credentialless":
					case "default":
					case "defer":
					case "disabled":
					case "disablePictureInPicture":
					case "disableRemotePlayback":
					case "formNoValidate":
					case "hidden":
					case "loop":
					case "noModule":
					case "noValidate":
					case "open":
					case "playsInline":
					case "readOnly":
					case "required":
					case "reversed":
					case "scoped":
					case "seamless":
					case "itemScope":
						d2(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "capture":
					case "download":
						e: {
							s = e;
							var u = o = l, d = i;
							if (a.delete(u), (s = s.getAttribute(u)) === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol": break e;
								default: if (!1 === c) break e;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol": break;
								case "boolean":
									if (!0 === c && s === "") break e;
									break;
								default: if (pt(c, o), s === "" + c) break e;
							}
							M(o, s, c, d);
						}
						continue;
					case "cols":
					case "rows":
					case "size":
					case "span":
						e: {
							if (s = e, u = o = l, d = i, a.delete(u), (s = s.getAttribute(u)) === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol":
								case "boolean": break e;
								default: if (isNaN(c) || 1 > c) break e;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol":
								case "boolean": break;
								default: if (!(isNaN(c) || 1 > c) && (pt(c, o), s === "" + c)) break e;
							}
							M(o, s, c, d);
						}
						continue;
					case "rowSpan":
						p2(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						p2(e, l, l, c, a, i);
						continue;
					case "xHeight":
						u2(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						u2(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						u2(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						u2(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						u2(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						u2(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						u2(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						u2(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						u2(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						u2(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || sR[l] || (sR[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), d2(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = di(l), o = !1, r.context === nz && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), (u = w9.hasOwnProperty(u) && w9[u] || null) !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						e: if (u = e, d = s, s = c, vn(d)) {
							if (u.hasAttribute(d)) u = d.toLowerCase() === "nonce" ? u.nonce : u.getAttribute(d), pt(s, d), s = u === "" + s ? s : u;
							else {
								switch (typeof s) {
									case "function":
									case "symbol": break e;
									case "boolean": if ((u = d.toLowerCase().slice(0, 5)) !== "data-" && u !== "aria-") break e;
								}
								s = s === void 0 ? void 0 : null;
							}
						} else s = void 0;
						o || M(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && function(e, t, n) {
				t.forEach(function(t) {
					t === "style" ? e.getAttribute(t) !== "" && (((t = e.style).length === 1 && t[0] === "view-transition-name" || t.length === 2 && t[0] === "view-transition-class" && t[1] === "view-transition-name") && N(e) || (n.style = c2(e))) : n[s2(t)] = e.getAttribute(t);
				});
			}(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function g2(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function _2(e) {
			switch (e) {
				case "css":
				case "script":
				case "font":
				case "img":
				case "image":
				case "input":
				case "link": return !0;
				default: return !1;
			}
		}
		function v2(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function y2(e) {
			switch (e) {
				case S9: return rz;
				case x9: return iz;
				default: return nz;
			}
		}
		function b2(e, t) {
			if (e === nz) switch (t) {
				case "svg": return rz;
				case "math": return iz;
				default: return nz;
			}
			return e === rz && t === "foreignObject" ? nz : e;
		}
		function x2(e, t, n, r) {
			return n = v2(n).createElement(e), n[i7] = r, n[a7] = t, o2(n, e, t), pn(n), n;
		}
		function S2(e) {
			if (typeof (e = e.type) != "string" || e === "" || (e = e.toLowerCase()) === "module" || e === "importmap" || e === "speculationrules") return !1;
			switch (e) {
				case "application/ecmascript":
				case "application/javascript":
				case "application/x-ecmascript":
				case "application/x-javascript":
				case "text/ecmascript":
				case "text/javascript":
				case "text/javascript1.0":
				case "text/javascript1.1":
				case "text/javascript1.2":
				case "text/javascript1.3":
				case "text/javascript1.4":
				case "text/javascript1.5":
				case "text/jscript":
				case "text/livescript":
				case "text/x-ecmascript":
				case "text/x-javascript": return !1;
			}
			return !0;
		}
		function C2(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function w2() {
			var e = window.event;
			return e && e !== uz ? e.type : null;
		}
		function T2() {
			var e = window.event;
			return e && e !== uz ? e.timeStamp : -1.1;
		}
		function E2(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function e4(e, t, n) {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && e.focus();
					break;
				case "img": n.src ? e.src = n.src : n.srcSet && (e.srcset = n.srcSet);
			}
		}
		function t4() {}
		function n4(e, t, n, r) {
			(function(e, t, n, r) {
				switch (e2(t, r), t) {
					case "div":
					case "span":
					case "svg":
					case "path":
					case "a":
					case "g":
					case "p":
					case "li": break;
					case "input":
						var i = null, a = null, o = null, s = null, c = null, l = null, u = null;
						for (p in n) {
							var d = n[p];
							if (n.hasOwnProperty(p) && d != null) switch (p) {
								case "checked":
								case "value": break;
								case "defaultValue": c = d;
								default: r.hasOwnProperty(p) || F(e, t, p, null, r, d);
							}
						}
						for (var f in r) {
							var p = r[f];
							if (d = n[f], r.hasOwnProperty(f) && (p != null || d != null)) switch (f) {
								case "type":
									p !== d && (B = !0), a = p;
									break;
								case "name":
									p !== d && (B = !0), i = p;
									break;
								case "checked":
									p !== d && (B = !0), l = p;
									break;
								case "defaultChecked":
									p !== d && (B = !0), u = p;
									break;
								case "value":
									p !== d && (B = !0), o = p;
									break;
								case "defaultValue":
									p !== d && (B = !0), s = p;
									break;
								case "children":
								case "dangerouslySetInnerHTML":
									if (p != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
									break;
								default: p !== d && F(e, t, f, p, r, d);
							}
						}
						t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || tR || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), tR = !0), !t || r || eR || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), eR = !0), rr(e, o, s, c, l, u, a, i);
						return;
					case "select":
						for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
							case "value": break;
							case "multiple": p = c;
							default: r.hasOwnProperty(a) || F(e, t, a, null, r, c);
						}
						for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
							case "value":
								a !== c && (B = !0), f = a;
								break;
							case "defaultValue":
								a !== c && (B = !0), s = a;
								break;
							case "multiple": a !== c && (B = !0), o = a;
							default: a !== c && F(e, t, i, a, r, c);
						}
						r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? cr(e, !!t, t ? [] : "", !1) : cr(e, !!t, r, !0)) : cr(e, !!t, f, !1);
						return;
					case "textarea":
						for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
							case "value":
							case "children": break;
							default: F(e, t, s, null, r, i);
						}
						for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
							case "value":
								i !== a && (B = !0), f = i;
								break;
							case "defaultValue":
								i !== a && (B = !0), p = i;
								break;
							case "children": break;
							case "dangerouslySetInnerHTML":
								if (i != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
								break;
							default: i !== a && F(e, t, o, i, r, a);
						}
						dr(e, f, p);
						return;
					case "option":
						for (var m in n) f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m) && (m === "selected" ? e.selected = !1 : F(e, t, m, null, r, f));
						for (c in r) f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null) && (c === "selected" ? (f !== p && (B = !0), e.selected = f && typeof f != "function" && typeof f != "symbol") : F(e, t, c, f, r, p));
						return;
					case "img":
					case "link":
					case "area":
					case "base":
					case "br":
					case "col":
					case "embed":
					case "hr":
					case "keygen":
					case "meta":
					case "param":
					case "source":
					case "track":
					case "wbr":
					case "menuitem":
						for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && F(e, t, h, null, r, f);
						for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
							case "children":
							case "dangerouslySetInnerHTML":
								if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: F(e, t, l, f, r, p);
						}
						return;
					default: if (ui(t)) {
						for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && a2(e, t, g, void 0, r, f);
						for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || a2(e, t, u, f, r, p);
						return;
					}
				}
				for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && F(e, t, _, null, r, f);
				for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || F(e, t, d, f, r, p);
			})(e, t, n, r), e[a7] = r;
		}
		function r4(e) {
			si(e, "");
		}
		function i4(e, t, n) {
			e.nodeValue = n;
		}
		function a4(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[a7] || null;
				if (t !== null) {
					var n = un(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, w(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, w(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function o4(e) {
			return e === "head";
		}
		function s4(e, t) {
			e.removeChild(t);
		}
		function c4(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function l4(e, t) {
			var n = t, r = 0;
			do {
				var i = n.nextSibling;
				if (e.removeChild(n), i && i.nodeType === 8) {
					if ((n = i.data) === vR || n === gR) {
						if (r === 0) {
							e.removeChild(i), r8(t);
							return;
						}
						r--;
					} else if (n === _R || n === yR || n === bR || n === xR || n === hR) r++;
					else if (n === SR) c6(e.ownerDocument.documentElement);
					else if (n === wR) {
						n = e.ownerDocument.head, c6(n);
						for (var a = n.firstChild; a;) {
							var o = a.nextSibling, s = a.nodeName;
							a[d7] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
						}
					} else n === CR && c6(e.ownerDocument.body);
				}
				n = i;
			} while (n);
			r8(t);
		}
		function u4(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
					if ((n = r.data) === vR) {
						if (e === 0) break;
						e--;
					} else n !== _R && n !== yR && n !== bR && n !== xR || e++;
				}
				n = r;
			} while (n);
		}
		function d4(e) {
			u4(e, !0);
		}
		function f4(e) {
			typeof (e = e.style).setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function p4(e) {
			e.nodeValue = "";
		}
		function m4(e) {
			u4(e, !1);
		}
		function h4(e, t) {
			t = t[tz], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function g4(e, t) {
			e.nodeValue = t;
		}
		function _4(e, t, n) {
			if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
				if ((t = e.getClientRects()).length === 1) var r = 1;
				else for (var i = r = 0; i < t.length; i++) {
					var a = t[i];
					0 < a.width && 0 < a.height && r++;
				}
				r === 1 ? (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom) : function(e) {
					for (var t = e.firstChild; t != null;) {
						if (t.nodeType === 1 && getComputedStyle(t).display === "block") {
							w(un(t) || un(e), function(e, t) {
								console.error("You're about to start a <ViewTransition> around a display: inline element <%s>, which itself has a display: block element <%s> inside it. This might trigger a bug in Safari which causes the View Transition to be skipped with a duplicate name error.\nhttps://bugs.webkit.org/show_bug.cgi?id=290923", e.toLocaleLowerCase(), t.toLocaleLowerCase());
							}, e.tagName, t.tagName);
							break;
						}
						if (t.firstChild != null) t = t.firstChild;
						else {
							if (t === e) break;
							for (; t.nextSibling == null && t.parentNode != null && t.parentNode !== e;) t = t.parentNode;
							t = t.nextSibling;
						}
					}
				}(e);
			}
		}
		function v4(e, t) {
			e = e.style, t = t[tz];
			var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
			e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
		}
		function y4(e, t, n) {
			return n = n.ownerDocument.defaultView, {
				rect: e,
				abs: t.position === "absolute" || t.position === "fixed",
				clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
				view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
			};
		}
		function b4(e) {
			return y4(e.getBoundingClientRect(), getComputedStyle(e), e);
		}
		function x4(e) {
			var t = e.getBoundingClientRect();
			t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
			var n = getComputedStyle(e);
			return y4(t, n, e);
		}
		function S4(e, t) {
			if (typeof e == "object" && e) switch (e.name) {
				case "TimeoutError": return Error("A ViewTransition timed out because a Navigation stalled. This can happen if a Navigation is blocked on React itself. Such as if it's resolved inside useEffect. This can be solved by moving the resolution to useLayoutEffect.", { cause: e });
				case "AbortError": return t ? null : Error("A ViewTransition was aborted early. This might be because you have other View Transition libraries on the page and only one can run at a time. To avoid this, use only React's built-in <ViewTransition> to coordinate.", { cause: e });
				case "InvalidStateError": if (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") return null;
			}
			return e;
		}
		function C4(e) {
			return e.documentElement.clientHeight;
		}
		function w4(e) {
			this.addEventListener("load", e), this.addEventListener("error", e);
		}
		function T4(e, t) {
			this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
		}
		function E4(e) {
			return {
				name: e,
				group: new T4("group", e),
				imagePair: new T4("image-pair", e),
				old: new T4("old", e),
				new: new T4("new", e)
			};
		}
		function e3(e) {
			this._fragmentFiber = e, this._observers = this._eventListeners = null;
		}
		function t3(e, t, n, r) {
			return ue(e).addEventListener(t, n, r), !1;
		}
		function n3(e, t, n, r) {
			return ue(e).removeEventListener(t, n, r), !1;
		}
		function r3(e) {
			return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
				capture: e.capture,
				passive: e.passive
			} : e;
		}
		function i3(e) {
			return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
		}
		function a3(e, t, n, r) {
			if (e.length === 0) return -1;
			r = i3(r);
			for (var i = 0; i < e.length; i++) {
				var a = e[i];
				if (a.type === t && a.listener === n && i3(a.optionsOrUseCapture) === r) return i;
			}
			return -1;
		}
		function o3(e, t) {
			return e.tag !== 6 && (e = ue(e), function(e, t) {
				function n() {
					r = !0;
				}
				if (e.ownerDocument.activeElement === e) return !0;
				var r = !1;
				try {
					e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
				} finally {
					e.ownerDocument.removeEventListener("focus", n, !0);
				}
				return r;
			}(e, t));
		}
		function s3(e, t) {
			return t.push(e), !1;
		}
		function c3(e, t) {
			return e.tag === 6 ? !1 : (e = ue(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
		}
		function l3(e, t) {
			return e.tag === 6 || (e = ue(e), t.observe(e)), !1;
		}
		function u3(e, t) {
			return e.tag === 6 || (e = ue(e), t.unobserve(e)), !1;
		}
		function d3(e, t) {
			if (e.tag === 6) {
				e = e.stateNode;
				var n = e.ownerDocument.createRange();
				n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
			} else e = ue(e), t.push.apply(t, e.getClientRects());
			return !1;
		}
		function f3(e, t) {
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
		}
		function p3(e, t) {
			return e = ue(e), m3(e, t), !1;
		}
		function m3(e, t) {
			e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
		}
		function h3(e, t) {
			var n = t._eventListeners;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r];
				e.addEventListener(i.type, i.attachedListener, r3(i.optionsOrUseCapture));
			}
			e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
				for (var r = 0, i = 0; i < vz.length; i++) {
					var a = vz[i];
					(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (vz[r++] = a);
				}
				vz.length = r, n.observe(e);
			}), m3(e, t));
		}
		function g3(e, t) {
			var n = t._eventListeners;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r];
				e.removeEventListener(i.type, i.attachedListener, r3(i.optionsOrUseCapture));
			}
			e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
				typeof n.rootMargin == "string" ? function(e, t, n) {
					vz.push({
						fragmentInstance: e,
						observer: t,
						instance: n
					}), yz || (yz = !0, function(e) {
						hz(function() {
							hz(function(t) {
								return e(t);
							});
						});
					}(function() {
						yz = !1;
						var e = vz;
						vz = [];
						for (var t = 0; t < e.length; t++) {
							var n = e[t];
							n.observer.unobserve(n.instance);
						}
					}));
				}(t, n, e) : n.unobserve(e);
			}), e.reactFragments != null && e.reactFragments.delete(t));
		}
		function _3(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						_3(n), cn(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function v3(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) {
					if (t === "input" && e.type === "hidden") {
						pt(i.name, "name");
						var a = i.name == null ? null : "" + i.name;
						if (i.type === "hidden" && e.getAttribute("name") === a) return e;
					} else return e;
				} else if (!e[d7]) switch (t) {
					case "meta":
						if (!e.hasAttribute("itemprop")) break;
						return e;
					case "link":
						if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
						return e;
					case "style":
						if (e.hasAttribute("data-precedence")) break;
						return e;
					case "script":
						if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
						return e;
					default: return e;
				}
				if ((e = w3(e.nextSibling)) === null) break;
			}
			return null;
		}
		function y3(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = w3(e.nextSibling)) === null) return null;
			return e;
		}
		function b3(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = w3(e.nextSibling)) === null) return null;
			return e;
		}
		function x3(e) {
			return e.data === yR || e.data === bR;
		}
		function S3(e) {
			return e.data === xR || e.data === yR && e.ownerDocument.readyState !== ez;
		}
		function C3(e, t) {
			var n = e.ownerDocument;
			if (e.data === bR) e._reactRetry = t;
			else if (e.data !== yR || n.readyState !== ez) t();
			else {
				var r = function() {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
			}
		}
		function w3(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if ((t = e.data) === _R || t === xR || t === yR || t === bR || t === hR || t === TR || t === ER) break;
					if (t === vR || t === gR) return null;
				}
			}
			return e;
		}
		function T3(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[s2(a.name)] = a.name.toLowerCase() === "style" ? c2(e) : a.value;
				}
				return {
					type: t,
					props: n
				};
			}
			return e.nodeType === 8 ? e.data === hR ? {
				type: "Activity",
				props: {}
			} : {
				type: "Suspense",
				props: {}
			} : e.nodeValue;
		}
		function E3(e, t, n) {
			return n === null || !0 !== n[mR] ? (e.nodeValue === t ? e = null : (t = r2(t), e = r2(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function e6(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === vR || n === gR) {
						if (t === 0) return w3(e.nextSibling);
						t--;
					} else n !== _R && n !== xR && n !== yR && n !== bR && n !== hR || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function t6(e) {
			e = e.previousSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === _R || n === xR || n === yR || n === bR || n === hR) {
						if (t === 0) return e;
						t--;
					} else n !== vR && n !== gR || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function n6(e) {
			r8(e);
		}
		function r6(e) {
			r8(e);
		}
		function i6(e) {
			r8(e);
		}
		function a6(e, t, n, r, i) {
			switch (i && ai(e, r.ancestorInfo), t = v2(n), e) {
				case "html":
					if (!(e = t.documentElement)) throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "head":
					if (!(e = t.head)) throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "body":
					if (!(e = t.body)) throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				default: throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
		}
		function o6(e, t, n, r) {
			if (!n[o7] && un(n)) {
				var i = n.tagName.toLowerCase();
				console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", i, i, i);
			}
			switch (e) {
				case "html":
				case "head":
				case "body": break;
				default: console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
			for (i = n.attributes; i.length;) n.removeAttributeNode(i[0]);
			o2(n, e, t), n[i7] = r, n[a7] = t;
		}
		function s6(e, t, n) {
			for (var r in n) {
				var i = n[r];
				n.hasOwnProperty(r) && i != null && F(e, t, r, null, fR, i);
			}
			n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === hi && (e.onclick = null), cn(e);
		}
		function c6(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			cn(e);
		}
		function l6(e) {
			if (typeof e.getRootNode == "function") {
				var t = e.getRootNode();
				if (t.nodeType === 9 || t.nodeType === 11) return t;
			}
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function u6(e, t, n) {
			var r = nB;
			if (r && typeof t == "string" && t) {
				var i = tr(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), eB.has(i) || (eB.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), o2(t, "link", e), pn(t), r.head.appendChild(t)));
			}
		}
		function d6(e, t, n, r) {
			var i = (i = px.current) ? l6(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = f6(n.href), t = fn(i).hoistableStyles, (r = t.get(n)) || (r = {
					type: "style",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				case "link":
					if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
						e = f6(n.href);
						var a = fn(i).hoistableStyles, o = a.get(e);
						if (o || (i = i.ownerDocument || i, o = {
							type: "stylesheet",
							instance: null,
							count: 0,
							state: {
								loading: xz,
								preload: null
							}
						}, a.set(e, o), (a = i.querySelector(p6(e))) ? a._p || (o.instance = a, o.state.loading = Sz | Tz) : ((a = Ez.get(e)) || (a = {
							rel: "preload",
							as: "style",
							href: n.href,
							crossOrigin: n.crossOrigin,
							integrity: n.integrity,
							media: n.media,
							hrefLang: n.hrefLang,
							referrerPolicy: n.referrerPolicy
						}, Ez.set(e, a)), h6(i, e, a, o.state))), t && r === null) throw n = "\n\n  - " + I(t) + "\n  + " + I(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + I(t) + "\n  + " + I(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = g6(n), t = fn(i).hoistableScripts, (r = t.get(n)) || (r = {
					type: "script",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				default: throw Error("getResource encountered a type it did not expect: \"" + e + "\". this is a bug in React.");
			}
		}
		function I(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : n5.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : n5.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : n5.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function f6(e) {
			return "href=\"" + tr(e) + "\"";
		}
		function p6(e) {
			return "link[rel=\"stylesheet\"][" + e + "]";
		}
		function m6(e) {
			return L({}, e, {
				"data-precedence": e.precedence,
				precedence: null
			});
		}
		function h6(e, t, n, r) {
			if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
				if (!0 !== t[f7]) {
					r.loading = Sz;
					return;
				}
			} else t = e.createElement("link"), t[f7] = !0, t.onload = t.onerror = mn.bind(null, t), o2(t, "link", n), pn(t), e.head.appendChild(t);
			r.preload = t, t.addEventListener("load", function() {
				return r.loading |= Sz;
			}), t.addEventListener("error", function() {
				return r.loading |= Cz;
			});
		}
		function g6(e) {
			return "[src=\"" + tr(e) + "\"]";
		}
		function _6(e) {
			return "script[async]" + e;
		}
		function v6(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + tr(n.href) + "\"]");
					if (r) return t.instance = r, pn(r), r;
					var i = L({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), pn(r), o2(r, "style", i), y6(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = f6(n.href);
					var a = e.querySelector(p6(i));
					if (a) return t.state.loading |= Tz, t.instance = a, pn(a), a;
					r = m6(n), (i = Ez.get(i)) && b6(r, i), a = (e.ownerDocument || e).createElement("link"), pn(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), o2(a, "link", r), t.state.loading |= Tz, y6(a, n.precedence, e), t.instance = a;
				case "script": return a = g6(n.src), (i = e.querySelector(_6(a))) ? (t.instance = i, pn(i), i) : (r = n, (i = Ez.get(a)) && (r = L({}, n), x6(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), pn(i), o2(i, "link", r), e.head.appendChild(i), t.instance = i);
				case "void": return null;
				default: throw Error("acquireResource encountered a resource type it did not expect: \"" + t.type + "\". this is a bug in React.");
			}
			else t.type === "stylesheet" && (t.state.loading & Tz) === xz && (r = t.instance, t.state.loading |= Tz, y6(r, n.precedence, e));
			return t.instance;
		}
		function y6(e, t, n) {
			for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
		}
		function b6(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
		}
		function x6(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
		}
		function S6(e, t, n) {
			if (rB === null) {
				var r = /* @__PURE__ */ new Map(), i = rB = /* @__PURE__ */ new Map();
				i.set(n, r);
			} else i = rB, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
			if (r.has(e)) return r;
			for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
				var a = n[i];
				if (!(a[d7] || a[i7] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== S9) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function C6(e, t, n) {
			(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
		}
		function w6(e, t) {
			return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
		}
		function T6(e) {
			return e.type !== "stylesheet" || (e.state.loading & wz) !== xz;
		}
		function E6(e) {
			return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
		}
		function eb(e, t) {
			typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += E6(t), e.suspenseyImages.push(t)), e = ib.bind(e), t.decode().then(e, e));
		}
		function tb(e, t, n, r) {
			if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && (n.state.loading & Tz) === xz) {
				if (n.instance === null) {
					var i = f6(r.href), a = t.querySelector(p6(i));
					if (a) {
						typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = rb.bind(e), t.then(e, e)), n.state.loading |= Tz, n.instance = a, pn(a);
						return;
					}
					a = t.ownerDocument || t, r = m6(r), (i = Ez.get(i)) && b6(r, i), a = a.createElement("link"), pn(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), o2(a, "link", r), n.instance = a;
				}
				e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & wz) === xz && (e.count++, n = rb.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
			}
		}
		function nb(e) {
			if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
				if (e.stylesheets) ab(e, e.stylesheets);
				else if (e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}
		}
		function rb() {
			this.count--, nb(this);
		}
		function ib() {
			this.imgCount--, nb(this);
		}
		function ab(e, t) {
			e.stylesheets = null, e.unsuspend !== null && (e.count++, lB = /* @__PURE__ */ new Map(), t.forEach(ob, e), lB = null, rb.call(e));
		}
		function ob(e, t) {
			if (!(t.state.loading & Tz)) {
				var n = lB.get(e);
				if (n) var r = n.get(cB);
				else {
					n = /* @__PURE__ */ new Map(), lB.set(e, n);
					for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
					}
					r && n.set(cB, r);
				}
				i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(cB, i), n.set(o, i), this.count++, r = rb.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= Tz;
			}
		}
		function sb(e, t, n, r, i, a, o, s, c) {
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = pz, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ct(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ct(0), this.hiddenUpdates = Ct(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function cb(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new sb(e, t, n, o, c, l, u, d, s), t = ET, !0 === a && (t |= eE | tE), t |= W, a = g(3, null, null, t), e.current = a, a.stateNode = e, t = mc(), hc(t), e.pooledCache = t, hc(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, su(a), e;
		}
		function lb(e) {
			return e ? e = CT : CT;
		}
		function ub(e, t, n, r, i, a) {
			if (_5 && typeof _5.onScheduleFiberRoot == "function") try {
				_5.onScheduleFiberRoot(g5, r, n);
			} catch (e) {
				v5 || (v5 = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			i = lb(i), r.context === null ? r.context = i : r.pendingContext = i, t5 && e5 !== null && !_B && (_B = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", S(e5) || "Unknown")), r = lu(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), (n = uu(e, r, t)) !== null && (vc(t, "root.render()", null), p0(n, e, t), du(n, e, t));
		}
		function db(e, t) {
			if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function fb(e, t) {
			db(e, t), (e = e.alternate) && db(e, t);
		}
		function pb(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = xo(e, 67108864);
				t !== null && p0(t, e, 67108864), fb(e, 67108864);
			}
		}
		function mb(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = u0(e);
				t = tn(t);
				var n = xo(e, t);
				n !== null && p0(n, e, t), fb(e, t);
			}
		}
		function hb() {
			return e5;
		}
		function gb(e, t, n, r) {
			var i = R.T;
			R.T = null;
			var a = z.p;
			try {
				z.p = E5, vb(e, t, n, r);
			} finally {
				z.p = a, R.T = i;
			}
		}
		function _b(e, t, n, r) {
			var i = R.T;
			R.T = null;
			var a = z.p;
			try {
				z.p = e7, vb(e, t, n, r);
			} finally {
				z.p = a, R.T = i;
			}
		}
		function vb(e, t, n, r) {
			if (tV) {
				var i = yb(r);
				if (i === null) Sy(e, t, r, nV, n), Sb(e, r);
				else if (function(e, t, n, r, i) {
					switch (t) {
						case "focusin": return iV = Cb(iV, e, t, n, r, i), !0;
						case "dragenter": return aV = Cb(aV, e, t, n, r, i), !0;
						case "mouseover": return oV = Cb(oV, e, t, n, r, i), !0;
						case "pointerover":
							var a = i.pointerId;
							return sV.set(a, Cb(sV.get(a) || null, e, t, n, r, i)), !0;
						case "gotpointercapture": return a = i.pointerId, cV.set(a, Cb(cV.get(a) || null, e, t, n, r, i)), !0;
					}
					return !1;
				}(i, e, t, n, r)) r.stopPropagation();
				else if (Sb(e, r), t & 4 && -1 < uV.indexOf(e)) {
					for (; i !== null;) {
						var a = un(i);
						if (a !== null) switch (a.tag) {
							case 3:
								if ((a = a.stateNode).current.memoizedState.isDehydrated) {
									var o = _t(a.pendingLanes);
									if (o !== 0) {
										var s = a;
										for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
											var c = 1 << 31 - b5(o);
											s.entanglements[1] |= c, o &= ~c;
										}
										oy(a), (Z & (gP | _P)) === hP && (eI = s5() + tI, sy(0, !1));
									}
								}
								break;
							case 31:
							case 13: (s = xo(a, 2)) !== null && p0(s, a, 2), v0(), fb(a, 2);
						}
						if ((a = yb(r)) === null && Sy(e, t, r, nV, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else Sy(e, t, r, null, n);
			}
		}
		function yb(e) {
			return e = gi(e), bb(e);
		}
		function bb(e) {
			if (nV = null, (e = ln(e)) !== null) {
				var t = ee(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if ((e = te(t)) !== null) return e;
						e = null;
					} else if (n === 31) {
						if ((e = ne(t)) !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return nV = e, null;
		}
		function xb(e) {
			switch (e) {
				case "beforetoggle":
				case "cancel":
				case "click":
				case "close":
				case "contextmenu":
				case "copy":
				case "cut":
				case "auxclick":
				case "dblclick":
				case "dragend":
				case "dragstart":
				case "drop":
				case "focusin":
				case "focusout":
				case "input":
				case "invalid":
				case "keydown":
				case "keypress":
				case "keyup":
				case "mousedown":
				case "mouseup":
				case "paste":
				case "pause":
				case "play":
				case "pointercancel":
				case "pointerdown":
				case "pointerup":
				case "ratechange":
				case "reset":
				case "seeked":
				case "submit":
				case "toggle":
				case "touchcancel":
				case "touchend":
				case "touchstart":
				case "volumechange":
				case "change":
				case "selectionchange":
				case "textInput":
				case "compositionstart":
				case "compositionend":
				case "compositionupdate":
				case "beforeblur":
				case "afterblur":
				case "beforeinput":
				case "blur":
				case "fullscreenchange":
				case "fullscreenerror":
				case "focus":
				case "hashchange":
				case "popstate":
				case "select":
				case "selectstart": return E5;
				case "drag":
				case "dragenter":
				case "dragexit":
				case "dragleave":
				case "dragover":
				case "mousemove":
				case "mouseout":
				case "mouseover":
				case "pointermove":
				case "pointerout":
				case "pointerover":
				case "resize":
				case "scroll":
				case "touchmove":
				case "wheel":
				case "mouseenter":
				case "mouseleave":
				case "pointerenter":
				case "pointerleave": return e7;
				case "message": switch (c5()) {
					case l5: return E5;
					case u5: return e7;
					case d5:
					case f5: return t7;
					case p5: return n7;
					default: return t7;
				}
				default: return t7;
			}
		}
		function Sb(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					iV = null;
					break;
				case "dragenter":
				case "dragleave":
					aV = null;
					break;
				case "mouseover":
				case "mouseout":
					oV = null;
					break;
				case "pointerover":
				case "pointerout":
					sV.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture": cV.delete(t.pointerId);
			}
		}
		function Cb(e, t, n, r, i, a) {
			return e === null || e.nativeEvent !== a ? (e = {
				blockedOn: t,
				domEventName: n,
				eventSystemFlags: r,
				nativeEvent: a,
				targetContainers: [i]
			}, t !== null && (t = un(t)) !== null && pb(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
		}
		function wb(e) {
			var t = ln(e.target);
			if (t !== null) {
				var n = ee(t);
				if (n !== null) {
					if ((t = n.tag) === 13) {
						if ((t = te(n)) !== null) {
							e.blockedOn = t, sn(e.priority, function() {
								mb(n);
							});
							return;
						}
					} else if (t === 31) {
						if ((t = ne(n)) !== null) {
							e.blockedOn = t, sn(e.priority, function() {
								mb(n);
							});
							return;
						}
					} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
						e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
						return;
					}
				}
			}
			e.blockedOn = null;
		}
		function Tb(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length;) {
				var n = yb(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n), i = r;
					lS !== null && console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), lS = i, n.target.dispatchEvent(r), lS === null && console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), lS = null;
				} else return (t = un(n)) !== null && pb(t), e.blockedOn = n, !1;
				t.shift();
			}
			return !0;
		}
		function Eb(e, t, n) {
			Tb(e) && n.delete(t);
		}
		function e8() {
			rV = !1, iV !== null && Tb(iV) && (iV = null), aV !== null && Tb(aV) && (aV = null), oV !== null && Tb(oV) && (oV = null), sV.forEach(Eb), cV.forEach(Eb);
		}
		function t8(e, t) {
			e.blockedOn === t && (e.blockedOn = null, rV || (rV = !0, c8.unstable_scheduleCallback(c8.unstable_NormalPriority, e8)));
		}
		function n8(e) {
			dV !== e && (dV = e, c8.unstable_scheduleCallback(c8.unstable_NormalPriority, function() {
				dV === e && (dV = null);
				for (var t = 0; t < e.length; t += 3) {
					var n = e[t], r = e[t + 1], i = e[t + 2];
					if (typeof r != "function") {
						if (bb(r || n) === null) continue;
						break;
					}
					var a = un(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), _p(a, n, r, i));
				}
			}));
		}
		function r8(e) {
			function t(t) {
				return t8(t, e);
			}
			iV !== null && t8(iV, e), aV !== null && t8(aV, e), oV !== null && t8(oV, e), sV.forEach(t), cV.forEach(t);
			for (var n = 0; n < lV.length; n++) {
				var r = lV[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < lV.length && (n = lV[0]).blockedOn === null;) wb(n), n.blockedOn === null && lV.shift();
			if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
				var i = n[r], a = n[r + 1], o = i[a7] || null;
				if (typeof a == "function") o || n8(n);
				else if (o) {
					var s = null;
					if (a && a.hasAttribute("formAction")) {
						if (i = a, o = a[a7] || null) s = o.formAction;
						else if (bb(i) !== null) continue;
					} else s = o.action;
					typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), n8(n);
				}
			}
		}
		function i8() {
			function e(e) {
				e.canIntercept && e.info === "react-transition" && e.intercept({
					handler: function() {
						return new Promise(function(e) {
							return i = e;
						});
					},
					focusReset: "manual",
					scroll: "manual"
				});
			}
			function t() {
				i !== null && (i(), i = null), r || setTimeout(n, 20);
			}
			function n() {
				if (!r && !navigation.transition) {
					var e = navigation.currentEntry;
					e && e.url != null && navigation.navigate(e.url, {
						state: e.getState(),
						info: "react-transition",
						history: "replace"
					});
				}
			}
			if (typeof navigation == "object") {
				var r = !1, i = null;
				return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
					r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
				};
			}
		}
		function a8(e) {
			this._internalRoot = e;
		}
		function o8(e) {
			this._internalRoot = e;
		}
		function s8(e) {
			e[o7] && (e._reactRootContainer ? console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var c8 = i(), l8 = t(), u8 = s(), d8 = null, f8 = null, L = Object.assign, p8 = Symbol.for("react.element"), m8 = Symbol.for("react.transitional.element"), h8 = Symbol.for("react.portal"), g8 = Symbol.for("react.fragment"), _8 = Symbol.for("react.strict_mode"), v8 = Symbol.for("react.profiler"), y8 = Symbol.for("react.consumer"), b8 = Symbol.for("react.context"), x8 = Symbol.for("react.forward_ref"), S8 = Symbol.for("react.suspense"), C8 = Symbol.for("react.suspense_list"), w8 = Symbol.for("react.memo"), T8 = Symbol.for("react.lazy"), E8 = Symbol.for("react.activity"), ex = Symbol.for("react.legacy_hidden"), tx = Symbol.for("react.memo_cache_sentinel"), nx = Symbol.for("react.view_transition"), rx = Symbol.for("react.recoverable"), ix = Symbol.iterator, ax = Symbol.for("react.client.reference"), ox = Array.isArray, R = l8.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, z = u8.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sx = Object.freeze({
			pending: !1,
			data: null,
			method: null,
			action: null
		}), cx = [], lx = [], ux = -1, dx = ve(null), fx = ve(null), px = ve(null), mx = ve(null), hx = 0, gx, _x, vx, yx, bx, xx, Sx;
		C.__reactDisabledLog = !0;
		var Cx, wx, Tx = !1, Ex = new (typeof WeakMap == "function" ? WeakMap : Map)(), e5 = null, t5 = !1, n5 = Object.prototype.hasOwnProperty, r5 = c8.unstable_scheduleCallback, i5 = c8.unstable_cancelCallback, a5 = c8.unstable_shouldYield, o5 = c8.unstable_requestPaint, s5 = c8.unstable_now, c5 = c8.unstable_getCurrentPriorityLevel, l5 = c8.unstable_ImmediatePriority, u5 = c8.unstable_UserBlockingPriority, d5 = c8.unstable_NormalPriority, f5 = c8.unstable_LowPriority, p5 = c8.unstable_IdlePriority, m5 = c8.log, h5 = c8.unstable_setDisableYieldValue, g5 = null, _5 = null, v5 = !1, y5 = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", b5 = Math.clz32 ? Math.clz32 : function(e) {
			return (e >>>= 0) == 0 ? 32 : 31 - (x5(e) / S5 | 0) | 0;
		}, x5 = Math.log, S5 = Math.LN2, C5 = 256, w5 = 262144, T5 = 4194304, E5 = 2, e7 = 8, t7 = 32, n7 = 268435456, r7 = Math.random().toString(36).slice(2), i7 = "__reactFiber$" + r7, a7 = "__reactProps$" + r7, o7 = "__reactContainer$" + r7, s7 = "__reactEvents$" + r7, c7 = "__reactListeners$" + r7, l7 = "__reactHandles$" + r7, u7 = "__reactResources$" + r7, d7 = "__reactMarker$" + r7, f7 = "__reactLoad$" + r7, p7 = /* @__PURE__ */ new Set(), m7 = {}, h7 = {}, g7 = {
			button: !0,
			checkbox: !0,
			image: !0,
			hidden: !0,
			radio: !0,
			reset: !0,
			submit: !0
		}, _7 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), v7 = {}, y7 = {}, B = !1, b7 = /[\n"\\]/g, x7 = !1, S7 = !1, C7 = !1, w7 = !1, T7 = !1, E7 = !1, e9 = ["value", "defaultValue"], t9 = !1, n9 = /["'&<>\n\t]|^\s|\s$/, r9 = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "), i9 = "applet caption html table td th marquee object select template foreignObject desc title".split(" "), a9 = i9.concat(["button"]), o9 = "dd dt li option optgroup p rp rt".split(" "), s9 = {
			current: null,
			formTag: null,
			aTagInScope: null,
			buttonTagInScope: null,
			nobrTagInScope: null,
			pTagInButtonScope: null,
			listItemTagAutoclosing: null,
			dlItemTagAutoclosing: null,
			containerTagInScope: null,
			implicitRootScope: !1
		}, c9 = {}, l9 = {
			animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
			background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
			backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
			border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
			borderBlock: "borderBlockEndColor borderBlockEndStyle borderBlockEndWidth borderBlockStartColor borderBlockStartStyle borderBlockStartWidth".split(" "),
			borderBlockColor: ["borderBlockEndColor", "borderBlockStartColor"],
			borderBlockEnd: [
				"borderBlockEndColor",
				"borderBlockEndStyle",
				"borderBlockEndWidth"
			],
			borderBlockStart: [
				"borderBlockStartColor",
				"borderBlockStartStyle",
				"borderBlockStartWidth"
			],
			borderBlockStyle: ["borderBlockEndStyle", "borderBlockStartStyle"],
			borderBlockWidth: ["borderBlockEndWidth", "borderBlockStartWidth"],
			borderBottom: [
				"borderBottomColor",
				"borderBottomStyle",
				"borderBottomWidth"
			],
			borderColor: [
				"borderBottomColor",
				"borderLeftColor",
				"borderRightColor",
				"borderTopColor"
			],
			borderImage: [
				"borderImageOutset",
				"borderImageRepeat",
				"borderImageSlice",
				"borderImageSource",
				"borderImageWidth"
			],
			borderInline: "borderInlineEndColor borderInlineEndStyle borderInlineEndWidth borderInlineStartColor borderInlineStartStyle borderInlineStartWidth".split(" "),
			borderInlineColor: ["borderInlineEndColor", "borderInlineStartColor"],
			borderInlineEnd: [
				"borderInlineEndColor",
				"borderInlineEndStyle",
				"borderInlineEndWidth"
			],
			borderInlineStart: [
				"borderInlineStartColor",
				"borderInlineStartStyle",
				"borderInlineStartWidth"
			],
			borderInlineStyle: ["borderInlineEndStyle", "borderInlineStartStyle"],
			borderInlineWidth: ["borderInlineEndWidth", "borderInlineStartWidth"],
			borderLeft: [
				"borderLeftColor",
				"borderLeftStyle",
				"borderLeftWidth"
			],
			borderRadius: [
				"borderBottomLeftRadius",
				"borderBottomRightRadius",
				"borderTopLeftRadius",
				"borderTopRightRadius"
			],
			borderRight: [
				"borderRightColor",
				"borderRightStyle",
				"borderRightWidth"
			],
			borderStyle: [
				"borderBottomStyle",
				"borderLeftStyle",
				"borderRightStyle",
				"borderTopStyle"
			],
			borderTop: [
				"borderTopColor",
				"borderTopStyle",
				"borderTopWidth"
			],
			borderWidth: [
				"borderBottomWidth",
				"borderLeftWidth",
				"borderRightWidth",
				"borderTopWidth"
			],
			colorAdjust: ["printColorAdjust"],
			columnRule: [
				"columnRuleColor",
				"columnRuleStyle",
				"columnRuleWidth"
			],
			columns: ["columnCount", "columnWidth"],
			containIntrinsicSize: ["containIntrinsicHeight", "containIntrinsicWidth"],
			container: ["containerName", "containerType"],
			flex: [
				"flexBasis",
				"flexGrow",
				"flexShrink"
			],
			flexFlow: ["flexDirection", "flexWrap"],
			font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
			fontSynthesis: [
				"fontSynthesisPosition",
				"fontSynthesisSmallCaps",
				"fontSynthesisStyle",
				"fontSynthesisWeight"
			],
			fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
			gap: ["columnGap", "rowGap"],
			grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
			gridArea: [
				"gridColumnEnd",
				"gridColumnStart",
				"gridRowEnd",
				"gridRowStart"
			],
			gridColumn: ["gridColumnEnd", "gridColumnStart"],
			gridColumnGap: ["columnGap"],
			gridGap: ["columnGap", "rowGap"],
			gridRow: ["gridRowEnd", "gridRowStart"],
			gridRowGap: ["rowGap"],
			gridTemplate: [
				"gridTemplateAreas",
				"gridTemplateColumns",
				"gridTemplateRows"
			],
			inset: [
				"bottom",
				"left",
				"right",
				"top"
			],
			insetBlock: ["insetBlockEnd", "insetBlockStart"],
			insetInline: ["insetInlineEnd", "insetInlineStart"],
			listStyle: [
				"listStyleImage",
				"listStylePosition",
				"listStyleType"
			],
			margin: [
				"marginBottom",
				"marginLeft",
				"marginRight",
				"marginTop"
			],
			marginBlock: ["marginBlockEnd", "marginBlockStart"],
			marginInline: ["marginInlineEnd", "marginInlineStart"],
			marker: [
				"markerEnd",
				"markerMid",
				"markerStart"
			],
			mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
			maskPosition: ["maskPositionX", "maskPositionY"],
			offset: [
				"offsetAnchor",
				"offsetDistance",
				"offsetPath",
				"offsetPosition",
				"offsetRotate"
			],
			outline: [
				"outlineColor",
				"outlineStyle",
				"outlineWidth"
			],
			overflow: ["overflowX", "overflowY"],
			overscrollBehavior: ["overscrollBehaviorX", "overscrollBehaviorY"],
			padding: [
				"paddingBottom",
				"paddingLeft",
				"paddingRight",
				"paddingTop"
			],
			paddingBlock: ["paddingBlockEnd", "paddingBlockStart"],
			paddingInline: ["paddingInlineEnd", "paddingInlineStart"],
			pageBreakAfter: ["breakAfter"],
			pageBreakBefore: ["breakBefore"],
			pageBreakInside: ["breakInside"],
			placeContent: ["alignContent", "justifyContent"],
			placeItems: ["alignItems", "justifyItems"],
			placeSelf: ["alignSelf", "justifySelf"],
			scrollMargin: [
				"scrollMarginBottom",
				"scrollMarginLeft",
				"scrollMarginRight",
				"scrollMarginTop"
			],
			scrollMarginBlock: ["scrollMarginBlockEnd", "scrollMarginBlockStart"],
			scrollMarginInline: ["scrollMarginInlineEnd", "scrollMarginInlineStart"],
			scrollPadding: [
				"scrollPaddingBottom",
				"scrollPaddingLeft",
				"scrollPaddingRight",
				"scrollPaddingTop"
			],
			scrollPaddingBlock: ["scrollPaddingBlockEnd", "scrollPaddingBlockStart"],
			scrollPaddingInline: ["scrollPaddingInlineEnd", "scrollPaddingInlineStart"],
			textDecoration: [
				"textDecorationColor",
				"textDecorationLine",
				"textDecorationStyle",
				"textDecorationThickness"
			],
			textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
			textWrap: ["textWrapMode", "textWrapStyle"],
			transition: [
				"transitionBehavior",
				"transitionDelay",
				"transitionDuration",
				"transitionProperty",
				"transitionTimingFunction"
			],
			verticalAlign: [
				"alignmentBaseline",
				"baselineShift",
				"baselineSource"
			],
			whiteSpace: ["textWrapMode", "whiteSpaceCollapse"],
			wordWrap: ["overflowWrap"]
		}, u9 = /([A-Z])/g, d9 = /^ms-/, f9 = /^(?:webkit|moz|o)[A-Z]/, p9 = /^-ms-/, m9 = /-(.)/g, h9 = /;\s*$/, g9 = {}, _9 = {}, v9 = !1, y9 = !1, b9 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), x9 = "http://www.w3.org/1998/Math/MathML", S9 = "http://www.w3.org/2000/svg", C9 = /* @__PURE__ */ new Map([
			["acceptCharset", "accept-charset"],
			["htmlFor", "for"],
			["httpEquiv", "http-equiv"],
			["crossOrigin", "crossorigin"],
			["accentHeight", "accent-height"],
			["alignmentBaseline", "alignment-baseline"],
			["arabicForm", "arabic-form"],
			["baselineShift", "baseline-shift"],
			["capHeight", "cap-height"],
			["clipPath", "clip-path"],
			["clipRule", "clip-rule"],
			["colorInterpolation", "color-interpolation"],
			["colorInterpolationFilters", "color-interpolation-filters"],
			["colorProfile", "color-profile"],
			["colorRendering", "color-rendering"],
			["dominantBaseline", "dominant-baseline"],
			["enableBackground", "enable-background"],
			["fillOpacity", "fill-opacity"],
			["fillRule", "fill-rule"],
			["floodColor", "flood-color"],
			["floodOpacity", "flood-opacity"],
			["fontFamily", "font-family"],
			["fontSize", "font-size"],
			["fontSizeAdjust", "font-size-adjust"],
			["fontStretch", "font-stretch"],
			["fontStyle", "font-style"],
			["fontVariant", "font-variant"],
			["fontWeight", "font-weight"],
			["glyphName", "glyph-name"],
			["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
			["glyphOrientationVertical", "glyph-orientation-vertical"],
			["horizAdvX", "horiz-adv-x"],
			["horizOriginX", "horiz-origin-x"],
			["imageRendering", "image-rendering"],
			["letterSpacing", "letter-spacing"],
			["lightingColor", "lighting-color"],
			["markerEnd", "marker-end"],
			["markerMid", "marker-mid"],
			["markerStart", "marker-start"],
			["maskType", "mask-type"],
			["overlinePosition", "overline-position"],
			["overlineThickness", "overline-thickness"],
			["paintOrder", "paint-order"],
			["panose-1", "panose-1"],
			["pointerEvents", "pointer-events"],
			["renderingIntent", "rendering-intent"],
			["shapeRendering", "shape-rendering"],
			["stopColor", "stop-color"],
			["stopOpacity", "stop-opacity"],
			["strikethroughPosition", "strikethrough-position"],
			["strikethroughThickness", "strikethrough-thickness"],
			["strokeDasharray", "stroke-dasharray"],
			["strokeDashoffset", "stroke-dashoffset"],
			["strokeLinecap", "stroke-linecap"],
			["strokeLinejoin", "stroke-linejoin"],
			["strokeMiterlimit", "stroke-miterlimit"],
			["strokeOpacity", "stroke-opacity"],
			["strokeWidth", "stroke-width"],
			["textAnchor", "text-anchor"],
			["textDecoration", "text-decoration"],
			["textRendering", "text-rendering"],
			["transformOrigin", "transform-origin"],
			["underlinePosition", "underline-position"],
			["underlineThickness", "underline-thickness"],
			["unicodeBidi", "unicode-bidi"],
			["unicodeRange", "unicode-range"],
			["unitsPerEm", "units-per-em"],
			["vAlphabetic", "v-alphabetic"],
			["vHanging", "v-hanging"],
			["vIdeographic", "v-ideographic"],
			["vMathematical", "v-mathematical"],
			["vectorEffect", "vector-effect"],
			["vertAdvY", "vert-adv-y"],
			["vertOriginX", "vert-origin-x"],
			["vertOriginY", "vert-origin-y"],
			["wordSpacing", "word-spacing"],
			["writingMode", "writing-mode"],
			["xmlnsXlink", "xmlns:xlink"],
			["xHeight", "x-height"]
		]), w9 = {
			accept: "accept",
			acceptcharset: "acceptCharset",
			"accept-charset": "acceptCharset",
			accesskey: "accessKey",
			action: "action",
			allowfullscreen: "allowFullScreen",
			alt: "alt",
			as: "as",
			async: "async",
			autocapitalize: "autoCapitalize",
			autocomplete: "autoComplete",
			autocorrect: "autoCorrect",
			autofocus: "autoFocus",
			autoplay: "autoPlay",
			autosave: "autoSave",
			capture: "capture",
			cellpadding: "cellPadding",
			cellspacing: "cellSpacing",
			challenge: "challenge",
			charset: "charSet",
			checked: "checked",
			children: "children",
			cite: "cite",
			class: "className",
			classid: "classID",
			classname: "className",
			cols: "cols",
			colspan: "colSpan",
			content: "content",
			contenteditable: "contentEditable",
			contextmenu: "contextMenu",
			controls: "controls",
			controlslist: "controlsList",
			coords: "coords",
			credentialless: "credentialless",
			crossorigin: "crossOrigin",
			dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
			data: "data",
			datetime: "dateTime",
			default: "default",
			defaultchecked: "defaultChecked",
			defaultvalue: "defaultValue",
			defer: "defer",
			dir: "dir",
			disabled: "disabled",
			disablepictureinpicture: "disablePictureInPicture",
			disableremoteplayback: "disableRemotePlayback",
			download: "download",
			draggable: "draggable",
			enctype: "encType",
			enterkeyhint: "enterKeyHint",
			fetchpriority: "fetchPriority",
			for: "htmlFor",
			form: "form",
			formmethod: "formMethod",
			formaction: "formAction",
			formenctype: "formEncType",
			formnovalidate: "formNoValidate",
			formtarget: "formTarget",
			frameborder: "frameBorder",
			headers: "headers",
			height: "height",
			hidden: "hidden",
			high: "high",
			href: "href",
			hreflang: "hrefLang",
			htmlfor: "htmlFor",
			httpequiv: "httpEquiv",
			"http-equiv": "httpEquiv",
			icon: "icon",
			id: "id",
			imagesizes: "imageSizes",
			imagesrcset: "imageSrcSet",
			inert: "inert",
			innerhtml: "innerHTML",
			inputmode: "inputMode",
			integrity: "integrity",
			is: "is",
			itemid: "itemID",
			itemprop: "itemProp",
			itemref: "itemRef",
			itemscope: "itemScope",
			itemtype: "itemType",
			keyparams: "keyParams",
			keytype: "keyType",
			kind: "kind",
			label: "label",
			lang: "lang",
			list: "list",
			loop: "loop",
			low: "low",
			manifest: "manifest",
			marginwidth: "marginWidth",
			marginheight: "marginHeight",
			max: "max",
			maxlength: "maxLength",
			media: "media",
			mediagroup: "mediaGroup",
			method: "method",
			min: "min",
			minlength: "minLength",
			multiple: "multiple",
			muted: "muted",
			name: "name",
			nomodule: "noModule",
			nonce: "nonce",
			novalidate: "noValidate",
			open: "open",
			optimum: "optimum",
			pattern: "pattern",
			placeholder: "placeholder",
			playsinline: "playsInline",
			poster: "poster",
			preload: "preload",
			profile: "profile",
			radiogroup: "radioGroup",
			readonly: "readOnly",
			referrerpolicy: "referrerPolicy",
			rel: "rel",
			required: "required",
			reversed: "reversed",
			role: "role",
			rows: "rows",
			rowspan: "rowSpan",
			sandbox: "sandbox",
			scope: "scope",
			scoped: "scoped",
			scrolling: "scrolling",
			seamless: "seamless",
			selected: "selected",
			shape: "shape",
			size: "size",
			sizes: "sizes",
			span: "span",
			spellcheck: "spellCheck",
			src: "src",
			srcdoc: "srcDoc",
			srclang: "srcLang",
			srcset: "srcSet",
			start: "start",
			step: "step",
			style: "style",
			summary: "summary",
			tabindex: "tabIndex",
			target: "target",
			title: "title",
			type: "type",
			usemap: "useMap",
			value: "value",
			width: "width",
			wmode: "wmode",
			wrap: "wrap",
			about: "about",
			accentheight: "accentHeight",
			"accent-height": "accentHeight",
			accumulate: "accumulate",
			additive: "additive",
			alignmentbaseline: "alignmentBaseline",
			"alignment-baseline": "alignmentBaseline",
			allowreorder: "allowReorder",
			alphabetic: "alphabetic",
			amplitude: "amplitude",
			arabicform: "arabicForm",
			"arabic-form": "arabicForm",
			ascent: "ascent",
			attributename: "attributeName",
			attributetype: "attributeType",
			autoreverse: "autoReverse",
			azimuth: "azimuth",
			basefrequency: "baseFrequency",
			baselineshift: "baselineShift",
			"baseline-shift": "baselineShift",
			baseprofile: "baseProfile",
			bbox: "bbox",
			begin: "begin",
			bias: "bias",
			by: "by",
			calcmode: "calcMode",
			capheight: "capHeight",
			"cap-height": "capHeight",
			clip: "clip",
			clippath: "clipPath",
			"clip-path": "clipPath",
			clippathunits: "clipPathUnits",
			cliprule: "clipRule",
			"clip-rule": "clipRule",
			color: "color",
			colorinterpolation: "colorInterpolation",
			"color-interpolation": "colorInterpolation",
			colorinterpolationfilters: "colorInterpolationFilters",
			"color-interpolation-filters": "colorInterpolationFilters",
			colorprofile: "colorProfile",
			"color-profile": "colorProfile",
			colorrendering: "colorRendering",
			"color-rendering": "colorRendering",
			contentscripttype: "contentScriptType",
			contentstyletype: "contentStyleType",
			cursor: "cursor",
			cx: "cx",
			cy: "cy",
			d: "d",
			datatype: "datatype",
			decelerate: "decelerate",
			descent: "descent",
			diffuseconstant: "diffuseConstant",
			direction: "direction",
			display: "display",
			divisor: "divisor",
			dominantbaseline: "dominantBaseline",
			"dominant-baseline": "dominantBaseline",
			dur: "dur",
			dx: "dx",
			dy: "dy",
			edgemode: "edgeMode",
			elevation: "elevation",
			enablebackground: "enableBackground",
			"enable-background": "enableBackground",
			end: "end",
			exponent: "exponent",
			externalresourcesrequired: "externalResourcesRequired",
			fill: "fill",
			fillopacity: "fillOpacity",
			"fill-opacity": "fillOpacity",
			fillrule: "fillRule",
			"fill-rule": "fillRule",
			filter: "filter",
			filterres: "filterRes",
			filterunits: "filterUnits",
			floodopacity: "floodOpacity",
			"flood-opacity": "floodOpacity",
			floodcolor: "floodColor",
			"flood-color": "floodColor",
			focusable: "focusable",
			fontfamily: "fontFamily",
			"font-family": "fontFamily",
			fontsize: "fontSize",
			"font-size": "fontSize",
			fontsizeadjust: "fontSizeAdjust",
			"font-size-adjust": "fontSizeAdjust",
			fontstretch: "fontStretch",
			"font-stretch": "fontStretch",
			fontstyle: "fontStyle",
			"font-style": "fontStyle",
			fontvariant: "fontVariant",
			"font-variant": "fontVariant",
			fontweight: "fontWeight",
			"font-weight": "fontWeight",
			format: "format",
			from: "from",
			fx: "fx",
			fy: "fy",
			g1: "g1",
			g2: "g2",
			glyphname: "glyphName",
			"glyph-name": "glyphName",
			glyphorientationhorizontal: "glyphOrientationHorizontal",
			"glyph-orientation-horizontal": "glyphOrientationHorizontal",
			glyphorientationvertical: "glyphOrientationVertical",
			"glyph-orientation-vertical": "glyphOrientationVertical",
			glyphref: "glyphRef",
			gradienttransform: "gradientTransform",
			gradientunits: "gradientUnits",
			hanging: "hanging",
			horizadvx: "horizAdvX",
			"horiz-adv-x": "horizAdvX",
			horizoriginx: "horizOriginX",
			"horiz-origin-x": "horizOriginX",
			ideographic: "ideographic",
			imagerendering: "imageRendering",
			"image-rendering": "imageRendering",
			in2: "in2",
			in: "in",
			inlist: "inlist",
			intercept: "intercept",
			k1: "k1",
			k2: "k2",
			k3: "k3",
			k4: "k4",
			k: "k",
			kernelmatrix: "kernelMatrix",
			kernelunitlength: "kernelUnitLength",
			kerning: "kerning",
			keypoints: "keyPoints",
			keysplines: "keySplines",
			keytimes: "keyTimes",
			lengthadjust: "lengthAdjust",
			letterspacing: "letterSpacing",
			"letter-spacing": "letterSpacing",
			lightingcolor: "lightingColor",
			"lighting-color": "lightingColor",
			limitingconeangle: "limitingConeAngle",
			local: "local",
			markerend: "markerEnd",
			"marker-end": "markerEnd",
			markerheight: "markerHeight",
			markermid: "markerMid",
			"marker-mid": "markerMid",
			markerstart: "markerStart",
			"marker-start": "markerStart",
			markerunits: "markerUnits",
			markerwidth: "markerWidth",
			mask: "mask",
			maskcontentunits: "maskContentUnits",
			masktype: "maskType",
			maskunits: "maskUnits",
			mathematical: "mathematical",
			mode: "mode",
			numoctaves: "numOctaves",
			offset: "offset",
			opacity: "opacity",
			operator: "operator",
			order: "order",
			orient: "orient",
			orientation: "orientation",
			origin: "origin",
			overflow: "overflow",
			overlineposition: "overlinePosition",
			"overline-position": "overlinePosition",
			overlinethickness: "overlineThickness",
			"overline-thickness": "overlineThickness",
			paintorder: "paintOrder",
			"paint-order": "paintOrder",
			panose1: "panose1",
			"panose-1": "panose1",
			pathlength: "pathLength",
			patterncontentunits: "patternContentUnits",
			patterntransform: "patternTransform",
			patternunits: "patternUnits",
			pointerevents: "pointerEvents",
			"pointer-events": "pointerEvents",
			points: "points",
			pointsatx: "pointsAtX",
			pointsaty: "pointsAtY",
			pointsatz: "pointsAtZ",
			popover: "popover",
			popovertarget: "popoverTarget",
			popovertargetaction: "popoverTargetAction",
			prefix: "prefix",
			preservealpha: "preserveAlpha",
			preserveaspectratio: "preserveAspectRatio",
			primitiveunits: "primitiveUnits",
			property: "property",
			r: "r",
			radius: "radius",
			refx: "refX",
			refy: "refY",
			renderingintent: "renderingIntent",
			"rendering-intent": "renderingIntent",
			repeatcount: "repeatCount",
			repeatdur: "repeatDur",
			requiredextensions: "requiredExtensions",
			requiredfeatures: "requiredFeatures",
			resource: "resource",
			restart: "restart",
			result: "result",
			results: "results",
			rotate: "rotate",
			rx: "rx",
			ry: "ry",
			scale: "scale",
			security: "security",
			seed: "seed",
			shaperendering: "shapeRendering",
			"shape-rendering": "shapeRendering",
			slope: "slope",
			spacing: "spacing",
			specularconstant: "specularConstant",
			specularexponent: "specularExponent",
			speed: "speed",
			spreadmethod: "spreadMethod",
			startoffset: "startOffset",
			stddeviation: "stdDeviation",
			stemh: "stemh",
			stemv: "stemv",
			stitchtiles: "stitchTiles",
			stopcolor: "stopColor",
			"stop-color": "stopColor",
			stopopacity: "stopOpacity",
			"stop-opacity": "stopOpacity",
			strikethroughposition: "strikethroughPosition",
			"strikethrough-position": "strikethroughPosition",
			strikethroughthickness: "strikethroughThickness",
			"strikethrough-thickness": "strikethroughThickness",
			string: "string",
			stroke: "stroke",
			strokedasharray: "strokeDasharray",
			"stroke-dasharray": "strokeDasharray",
			strokedashoffset: "strokeDashoffset",
			"stroke-dashoffset": "strokeDashoffset",
			strokelinecap: "strokeLinecap",
			"stroke-linecap": "strokeLinecap",
			strokelinejoin: "strokeLinejoin",
			"stroke-linejoin": "strokeLinejoin",
			strokemiterlimit: "strokeMiterlimit",
			"stroke-miterlimit": "strokeMiterlimit",
			strokewidth: "strokeWidth",
			"stroke-width": "strokeWidth",
			strokeopacity: "strokeOpacity",
			"stroke-opacity": "strokeOpacity",
			suppresscontenteditablewarning: "suppressContentEditableWarning",
			suppresshydrationwarning: "suppressHydrationWarning",
			surfacescale: "surfaceScale",
			systemlanguage: "systemLanguage",
			tablevalues: "tableValues",
			targetx: "targetX",
			targety: "targetY",
			textanchor: "textAnchor",
			"text-anchor": "textAnchor",
			textdecoration: "textDecoration",
			"text-decoration": "textDecoration",
			textlength: "textLength",
			textrendering: "textRendering",
			"text-rendering": "textRendering",
			to: "to",
			transform: "transform",
			transformorigin: "transformOrigin",
			"transform-origin": "transformOrigin",
			typeof: "typeof",
			u1: "u1",
			u2: "u2",
			underlineposition: "underlinePosition",
			"underline-position": "underlinePosition",
			underlinethickness: "underlineThickness",
			"underline-thickness": "underlineThickness",
			unicode: "unicode",
			unicodebidi: "unicodeBidi",
			"unicode-bidi": "unicodeBidi",
			unicoderange: "unicodeRange",
			"unicode-range": "unicodeRange",
			unitsperem: "unitsPerEm",
			"units-per-em": "unitsPerEm",
			unselectable: "unselectable",
			valphabetic: "vAlphabetic",
			"v-alphabetic": "vAlphabetic",
			values: "values",
			vectoreffect: "vectorEffect",
			"vector-effect": "vectorEffect",
			version: "version",
			vertadvy: "vertAdvY",
			"vert-adv-y": "vertAdvY",
			vertoriginx: "vertOriginX",
			"vert-origin-x": "vertOriginX",
			vertoriginy: "vertOriginY",
			"vert-origin-y": "vertOriginY",
			vhanging: "vHanging",
			"v-hanging": "vHanging",
			videographic: "vIdeographic",
			"v-ideographic": "vIdeographic",
			viewbox: "viewBox",
			viewtarget: "viewTarget",
			visibility: "visibility",
			vmathematical: "vMathematical",
			"v-mathematical": "vMathematical",
			vocab: "vocab",
			widths: "widths",
			wordspacing: "wordSpacing",
			"word-spacing": "wordSpacing",
			writingmode: "writingMode",
			"writing-mode": "writingMode",
			x1: "x1",
			x2: "x2",
			x: "x",
			xchannelselector: "xChannelSelector",
			xheight: "xHeight",
			"x-height": "xHeight",
			xlinkactuate: "xlinkActuate",
			"xlink:actuate": "xlinkActuate",
			xlinkarcrole: "xlinkArcrole",
			"xlink:arcrole": "xlinkArcrole",
			xlinkhref: "xlinkHref",
			"xlink:href": "xlinkHref",
			xlinkrole: "xlinkRole",
			"xlink:role": "xlinkRole",
			xlinkshow: "xlinkShow",
			"xlink:show": "xlinkShow",
			xlinktitle: "xlinkTitle",
			"xlink:title": "xlinkTitle",
			xlinktype: "xlinkType",
			"xlink:type": "xlinkType",
			xmlbase: "xmlBase",
			"xml:base": "xmlBase",
			xmllang: "xmlLang",
			"xml:lang": "xmlLang",
			xmlns: "xmlns",
			"xml:space": "xmlSpace",
			xmlnsxlink: "xmlnsXlink",
			"xmlns:xlink": "xmlnsXlink",
			xmlspace: "xmlSpace",
			y1: "y1",
			y2: "y2",
			y: "y",
			ychannelselector: "yChannelSelector",
			z: "z",
			zoomandpan: "zoomAndPan"
		}, T9 = {
			"aria-current": 0,
			"aria-description": 0,
			"aria-details": 0,
			"aria-disabled": 0,
			"aria-hidden": 0,
			"aria-invalid": 0,
			"aria-keyshortcuts": 0,
			"aria-label": 0,
			"aria-roledescription": 0,
			"aria-autocomplete": 0,
			"aria-checked": 0,
			"aria-expanded": 0,
			"aria-haspopup": 0,
			"aria-level": 0,
			"aria-modal": 0,
			"aria-multiline": 0,
			"aria-multiselectable": 0,
			"aria-orientation": 0,
			"aria-placeholder": 0,
			"aria-pressed": 0,
			"aria-readonly": 0,
			"aria-required": 0,
			"aria-selected": 0,
			"aria-sort": 0,
			"aria-valuemax": 0,
			"aria-valuemin": 0,
			"aria-valuenow": 0,
			"aria-valuetext": 0,
			"aria-atomic": 0,
			"aria-busy": 0,
			"aria-live": 0,
			"aria-relevant": 0,
			"aria-dropeffect": 0,
			"aria-grabbed": 0,
			"aria-activedescendant": 0,
			"aria-colcount": 0,
			"aria-colindex": 0,
			"aria-colspan": 0,
			"aria-controls": 0,
			"aria-describedby": 0,
			"aria-errormessage": 0,
			"aria-flowto": 0,
			"aria-labelledby": 0,
			"aria-owns": 0,
			"aria-posinset": 0,
			"aria-rowcount": 0,
			"aria-rowindex": 0,
			"aria-rowspan": 0,
			"aria-setsize": 0,
			"aria-braillelabel": 0,
			"aria-brailleroledescription": 0,
			"aria-colindextext": 0,
			"aria-rowindextext": 0
		}, E9 = {}, eS = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), tS = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), nS = !1, rS = {}, iS = /^on./, aS = /^on[^A-Z]/, oS = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), sS = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), cS = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, lS = null, uS = null, dS = null, fS = !1, pS = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, mS = !1;
		if (pS) try {
			var hS = {};
			Object.defineProperty(hS, "passive", { get: function() {
				mS = !0;
			} }), window.addEventListener("test", hS, hS), window.removeEventListener("test", hS, hS);
		} catch {
			mS = !1;
		}
		var gS = null, _S = null, vS = null, yS = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function(e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0
		}, bS = wi(yS), xS = L({}, yS, {
			view: 0,
			detail: 0
		}), SS = wi(xS), CS, wS, TS, ES = L({}, xS, {
			screenX: 0,
			screenY: 0,
			clientX: 0,
			clientY: 0,
			pageX: 0,
			pageY: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			getModifierState: Ei,
			button: 0,
			buttons: 0,
			relatedTarget: function(e) {
				return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
			},
			movementX: function(e) {
				return "movementX" in e ? e.movementX : (e !== TS && (TS && e.type === "mousemove" ? (CS = e.screenX - TS.screenX, wS = e.screenY - TS.screenY) : wS = CS = 0, TS = e), CS);
			},
			movementY: function(e) {
				return "movementY" in e ? e.movementY : wS;
			}
		}), eC = wi(ES), tC = wi(L({}, ES, { dataTransfer: 0 })), nC = wi(L({}, xS, { relatedTarget: 0 })), rC = wi(L({}, yS, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), iC = wi(L({}, yS, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), aC = wi(L({}, yS, { data: 0 })), oC = aC, sC = {
			Esc: "Escape",
			Spacebar: " ",
			Left: "ArrowLeft",
			Up: "ArrowUp",
			Right: "ArrowRight",
			Down: "ArrowDown",
			Del: "Delete",
			Win: "OS",
			Menu: "ContextMenu",
			Apps: "ContextMenu",
			Scroll: "ScrollLock",
			MozPrintableKey: "Unidentified"
		}, cC = {
			8: "Backspace",
			9: "Tab",
			12: "Clear",
			13: "Enter",
			16: "Shift",
			17: "Control",
			18: "Alt",
			19: "Pause",
			20: "CapsLock",
			27: "Escape",
			32: " ",
			33: "PageUp",
			34: "PageDown",
			35: "End",
			36: "Home",
			37: "ArrowLeft",
			38: "ArrowUp",
			39: "ArrowRight",
			40: "ArrowDown",
			45: "Insert",
			46: "Delete",
			112: "F1",
			113: "F2",
			114: "F3",
			115: "F4",
			116: "F5",
			117: "F6",
			118: "F7",
			119: "F8",
			120: "F9",
			121: "F10",
			122: "F11",
			123: "F12",
			144: "NumLock",
			145: "ScrollLock",
			224: "Meta"
		}, lC = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey"
		}, uC = wi(L({}, xS, {
			key: function(e) {
				if (e.key) {
					var t = sC[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = xi(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? cC[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: Ei,
			charCode: function(e) {
				return e.type === "keypress" ? xi(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? xi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), dC = wi(L({}, ES, {
			pointerId: 0,
			width: 0,
			height: 0,
			pressure: 0,
			tangentialPressure: 0,
			tiltX: 0,
			tiltY: 0,
			twist: 0,
			pointerType: 0,
			isPrimary: 0
		})), fC = wi(L({}, yS, { submitter: 0 })), pC = wi(L({}, xS, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: Ei
		})), mC = wi(L({}, yS, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), hC = wi(L({}, ES, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), gC = wi(L({}, yS, {
			newState: 0,
			oldState: 0,
			source: 0
		})), _C = [
			9,
			13,
			27,
			32
		], vC = 229, yC = pS && "CompositionEvent" in window, bC = null;
		pS && "documentMode" in document && (bC = document.documentMode);
		var xC = pS && "TextEvent" in window && !bC, SC = pS && (!yC || bC && 8 < bC && 11 >= bC), CC = 32, wC = String.fromCharCode(CC), TC = !1, EC = !1, ew = {
			color: !0,
			date: !0,
			datetime: !0,
			"datetime-local": !0,
			email: !0,
			month: !0,
			number: !0,
			password: !0,
			range: !0,
			search: !0,
			tel: !0,
			text: !0,
			time: !0,
			url: !0,
			week: !0
		}, tw = null, nw = null, rw = !1;
		pS && (rw = function(e) {
			if (!pS) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= ((t = document.createElement("div")).setAttribute(e, "return;"), typeof t[e] == "function");
		}("input") && (!document.documentMode || 9 < document.documentMode));
		var iw = typeof Object.is == "function" ? Object.is : function(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}, aw = pS && "documentMode" in document && 11 >= document.documentMode, ow = null, sw = null, cw = null, lw = !1, uw = {
			animationend: xa("Animation", "AnimationEnd"),
			animationiteration: xa("Animation", "AnimationIteration"),
			animationstart: xa("Animation", "AnimationStart"),
			transitionrun: xa("Transition", "TransitionRun"),
			transitionstart: xa("Transition", "TransitionStart"),
			transitioncancel: xa("Transition", "TransitionCancel"),
			transitionend: xa("Transition", "TransitionEnd")
		}, dw = {}, fw = {};
		pS && (fw = document.createElement("div").style, "AnimationEvent" in window || (delete uw.animationend.animation, delete uw.animationiteration.animation, delete uw.animationstart.animation), "TransitionEvent" in window || delete uw.transitionend.transition);
		var pw = Sa("animationend"), mw = Sa("animationiteration"), hw = Sa("animationstart"), gw = Sa("transitionrun"), _w = Sa("transitionstart"), vw = Sa("transitioncancel"), yw = Sa("transitionend"), bw = /* @__PURE__ */ new Map(), xw = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
		xw.push("scrollEnd");
		var Sw = 0, Cw = 0;
		if (typeof performance == "object" && typeof performance.now == "function") var ww = performance, Tw = function() {
			return ww.now();
		};
		else {
			var Ew = Date;
			Tw = function() {
				return Ew.now();
			};
		}
		var eT = typeof reportError == "function" ? reportError : function(e) {
			if (typeof window == "object" && typeof window.ErrorEvent == "function") {
				var t = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
					error: e
				});
				if (!window.dispatchEvent(t)) return;
			} else if (typeof process == "object" && typeof process.emit == "function") {
				process.emit("uncaughtException", e);
				return;
			}
			console.error(e);
		}, tT = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", nT = 0, rT = 1, iT = 2, aT = 3, oT = 100, sT = "-\xA0", cT = "+\xA0", lT = " \xA0", uT = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", dT = "Components ⚛", V = "Scheduler ⚛", H = "Blocking", fT = !1, pT = {
			color: "primary",
			properties: null,
			tooltipText: "",
			track: dT
		}, mT = {
			start: -0,
			end: -0,
			detail: { devtools: pT }
		}, hT = ["Changed Props", ""], gT = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", _T = ["Changed Props", gT], vT = 1, yT = 2, bT = [], xT = 0, ST = 0, CT = {};
		Object.freeze(CT);
		var wT = null, TT = null, U = 0, ET = 1, W = 2, eE = 8, tE = 16, nE = 32, rE = !1;
		try {
			Object.preventExtensions({});
		} catch {
			rE = !0;
		}
		var iE = /* @__PURE__ */ new WeakMap(), aE = [], oE = 0, sE = null, cE = 0, lE = [], uE = 0, dE = null, fE = 1, pE = "", mE = null, hE = null, G = !1, gE = !1, _E = null, vE = null, yE = !1, bE = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), xE = ve(null), SE = ve(null), CE = {}, wE = null, TE = null, EE = !1, eD = typeof AbortController < "u" ? AbortController : function() {
			var e = [], t = this.signal = {
				aborted: !1,
				addEventListener: function(t, n) {
					e.push(n);
				}
			};
			this.abort = function() {
				t.aborted = !0, e.forEach(function(e) {
					return e();
				});
			};
		}, tD = c8.unstable_scheduleCallback, nD = c8.unstable_NormalPriority, rD = {
			$$typeof: b8,
			Consumer: null,
			Provider: null,
			_currentValue: null,
			_currentValue2: null,
			_threadCount: 0,
			_currentRenderer: null,
			_currentRenderer2: null
		}, iD = null, aD = c8.unstable_now, oD = console.createTask ? console.createTask : function() {
			return null;
		}, sD = 1, cD = 2, lD = -0, uD = -0, dD = -0, fD = null, pD = -1.1, mD = -0, hD = -0, K = -1.1, q = -1.1, gD = null, _D = !1, vD = -0, yD = -1.1, bD = null, xD = 0, SD = null, CD = null, wD = -1.1, TD = null, ED = -1.1, eO = -1.1, tO = -0, nO = -1.1, rO = -1.1, iO = 0, aO = null, oO = null, sO = null, cO = -1.1, lO = null, uO = -1.1, dO = -1.1, fO = -0, pO = -0, mO = 0, hO = null, gO = 0, _O = -1.1, vO = !1, yO = !1, bO = null, xO = 0, SO = 0, CO = null, wO = R.S;
		R.S = function(e, t) {
			if (TF = s5(), typeof t == "object" && t && typeof t.then == "function") {
				if (0 > nO && 0 > rO) {
					nO = aD();
					var n = T2(), r = w2();
					(n !== uO || r !== lO) && (uO = -1.1), cO = n, lO = r;
				}
				(function(e, t) {
					if (bO === null) {
						var n = bO = [];
						xO = 0, SO = hy(), CO = {
							status: "pending",
							value: void 0,
							then: function(e) {
								n.push(e);
							}
						};
					}
					return xO++, t.then(ll, ll), t;
				})(e, t);
			}
			if (iD !== null) for (n = gL; n !== null;) _c(n, iD), n = n.next;
			if ((n = e.types) !== null) {
				for (r = gL; r !== null;) _c(r, n), r = r.next;
				if (SO !== 0) {
					(r = iD) === null && (r = iD = []);
					for (var i = 0; i < n.length; i++) {
						var a = n[i];
						r.indexOf(a) === -1 && r.push(a);
					}
				}
			}
			wO !== null && wO(e, t);
		};
		var TO = ve(null), EO = {
			recordUnsafeLifecycleWarnings: function() {},
			flushPendingUnsafeLifecycleWarnings: function() {},
			recordLegacyContextWarning: function() {},
			flushLegacyContextWarning: function() {},
			discardPendingWarnings: function() {}
		}, ek = [], tk = [], nk = [], rk = [], ik = [], ak = [], ok = /* @__PURE__ */ new Set();
		EO.recordUnsafeLifecycleWarnings = function(e, t) {
			ok.has(e.type) || (typeof t.componentWillMount == "function" && !0 !== t.componentWillMount.__suppressDeprecationWarning && ek.push(e), e.mode & eE && typeof t.UNSAFE_componentWillMount == "function" && tk.push(e), typeof t.componentWillReceiveProps == "function" && !0 !== t.componentWillReceiveProps.__suppressDeprecationWarning && nk.push(e), e.mode & eE && typeof t.UNSAFE_componentWillReceiveProps == "function" && rk.push(e), typeof t.componentWillUpdate == "function" && !0 !== t.componentWillUpdate.__suppressDeprecationWarning && ik.push(e), e.mode & eE && typeof t.UNSAFE_componentWillUpdate == "function" && ak.push(e));
		}, EO.flushPendingUnsafeLifecycleWarnings = function() {
			var e = /* @__PURE__ */ new Set();
			0 < ek.length && (ek.forEach(function(t) {
				e.add(S(t) || "Component"), ok.add(t.type);
			}), ek = []);
			var t = /* @__PURE__ */ new Set();
			0 < tk.length && (tk.forEach(function(e) {
				t.add(S(e) || "Component"), ok.add(e.type);
			}), tk = []);
			var n = /* @__PURE__ */ new Set();
			0 < nk.length && (nk.forEach(function(e) {
				n.add(S(e) || "Component"), ok.add(e.type);
			}), nk = []);
			var r = /* @__PURE__ */ new Set();
			0 < rk.length && (rk.forEach(function(e) {
				r.add(S(e) || "Component"), ok.add(e.type);
			}), rk = []);
			var i = /* @__PURE__ */ new Set();
			0 < ik.length && (ik.forEach(function(e) {
				i.add(S(e) || "Component"), ok.add(e.type);
			}), ik = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < ak.length && (ak.forEach(function(e) {
				a.add(S(e) || "Component"), ok.add(e.type);
			}), ak = []), 0 < t.size) {
				var o = h(t);
				console.error("Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n\nPlease update the following components: %s", o);
			}
			0 < r.size && (o = h(r), console.error("Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n\nPlease update the following components: %s", o)), 0 < a.size && (o = h(a), console.error("Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n\nPlease update the following components: %s", o)), 0 < e.size && (o = h(e), console.warn("componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < n.size && (o = h(n), console.warn("componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < i.size && (o = h(i), console.warn("componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o));
		};
		var sk = /* @__PURE__ */ new Map(), ck = /* @__PURE__ */ new Set();
		EO.recordLegacyContextWarning = function(e, t) {
			for (var n = null, r = e; r !== null;) r.mode & eE && (n = r), r = r.return;
			n === null ? console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.") : !ck.has(e.type) && (r = sk.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (r === void 0 && (r = [], sk.set(n, r)), r.push(e));
		}, EO.flushLegacyContextWarning = function() {
			sk.forEach(function(e) {
				if (e.length !== 0) {
					var t = e[0], n = /* @__PURE__ */ new Set();
					e.forEach(function(e) {
						n.add(S(e) || "Component"), ck.add(e.type);
					});
					var r = h(n);
					w(t, function() {
						console.error("Legacy context API has been detected within a strict-mode tree.\n\nThe old API will be supported in all 16.x releases, but applications using it should migrate to the new version.\n\nPlease update the following components: %s\n\nLearn more about this warning here: https://react.dev/link/legacy-context", r);
					});
				}
			});
		}, EO.discardPendingWarnings = function() {
			ek = [], tk = [], nk = [], rk = [], ik = [], ak = [], sk = /* @__PURE__ */ new Map();
		};
		var lk = "", uk = { react_stack_bottom_frame: function(e, t, n) {
			var r = t5;
			t5 = !0;
			try {
				return e(t, n);
			} finally {
				t5 = r;
			}
		} }, dk = uk.react_stack_bottom_frame.bind(uk), fk = { react_stack_bottom_frame: function(e) {
			var t = t5;
			t5 = !0;
			try {
				return e.render();
			} finally {
				t5 = t;
			}
		} }, pk = fk.react_stack_bottom_frame.bind(fk), mk = { react_stack_bottom_frame: function(e, t) {
			try {
				t.componentDidMount();
			} catch (t) {
				Sv(e, e.return, t);
			}
		} }, hk = mk.react_stack_bottom_frame.bind(mk), gk = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				Sv(e, e.return, t);
			}
		} }, _k = gk.react_stack_bottom_frame.bind(gk), vk = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, yk = vk.react_stack_bottom_frame.bind(vk), bk = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				Sv(e, t, n);
			}
		} }, xk = bk.react_stack_bottom_frame.bind(bk), Sk = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, Ck = Sk.react_stack_bottom_frame.bind(Sk), wk = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				Sv(e, t, n);
			}
		} }, Tk = wk.react_stack_bottom_frame.bind(wk), Ek = { react_stack_bottom_frame: function(e) {
			return (0, e._init)(e._payload);
		} }, eA = Ek.react_stack_bottom_frame.bind(Ek), tA = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), nA = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), rA = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), iA = { then: function() {
			console.error("Internal React error: A listener was unexpectedly attached to a \"noop\" thenable. This is a bug in React. Please file an issue.");
		} }, aA = null, oA = null, sA = !1, cA = null, lA = !1, uA = null, dA = 0, J = null, fA, pA = fA = !1, mA = {}, hA = {}, gA = {};
		m = function(e, t, n) {
			if (typeof n == "object" && n && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
				if (typeof n._store != "object") throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
				n._store.validated = 1;
				var r = S(e), i = r || "null";
				if (!mA[i]) {
					mA[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = S(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = S(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), w(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var _A = au(!0), vA = au(!1), yA = 0, bA = 1, xA = 2, SA = 3, CA = !1, wA = !1, TA = null, EA = !1, ej = ve(null), tj = ve(0), nj = ve(null), rj = null, ij = 1, aj = 2, oj = ve(0), sj = 0, cj = 1, lj = 2, uj = 4, dj = 8, fj, pj = /* @__PURE__ */ new Set(), mj = /* @__PURE__ */ new Set(), hj = /* @__PURE__ */ new Set(), gj = /* @__PURE__ */ new Set(), _j = 0, Y = null, vj = null, yj = null, bj = !1, xj = !1, Sj = !1, Cj = 0, wj = 0, Tj = null, Ej = 0, eM = 25, X = null, tM = null, nM = -1, rM = !1, iM = {
			readContext: dc,
			use: gd,
			useCallback: rd,
			useContext: rd,
			useEffect: rd,
			useImperativeHandle: rd,
			useLayoutEffect: rd,
			useInsertionEffect: rd,
			useMemo: rd,
			useReducer: rd,
			useRef: rd,
			useState: rd,
			useDebugValue: rd,
			useDeferredValue: rd,
			useTransition: rd,
			useSyncExternalStore: rd,
			useId: rd,
			useHostTransitionStatus: rd,
			useFormState: rd,
			useActionState: rd,
			useOptimistic: rd,
			useMemoCache: rd,
			useCacheRefresh: rd,
			useEffectEvent: rd
		}, aM = null, oM = null, sM = null, cM = null, lM = null, uM = null, dM = null;
		aM = {
			readContext: function(e) {
				return dc(e);
			},
			use: gd,
			useCallback: function(e, t) {
				return X = "useCallback", E(), td(t), op(e, t);
			},
			useContext: function(e) {
				return X = "useContext", E(), dc(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", E(), td(t), Ef(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", E(), td(n), ip(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", E(), td(t), wf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", E(), td(t), np(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", E(), td(t);
				var n = R.H;
				R.H = lM;
				try {
					return cp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", E();
				var r = R.H;
				R.H = lM;
				try {
					return yd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", E(), Cf(e);
			},
			useState: function(e) {
				X = "useState", E();
				var t = R.H;
				R.H = lM;
				try {
					return af(e);
				} finally {
					R.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", E();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", E(), up(e, t);
			},
			useTransition: function() {
				return X = "useTransition", E(), O();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", E(), Cd(e, t, n);
			},
			useId: function() {
				return X = "useId", E(), Cp();
			},
			useFormState: function(e, t) {
				return X = "useFormState", E(), nd(), _f(e, t);
			},
			useActionState: function(e, t) {
				return X = "useActionState", E(), _f(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", E(), of(e);
			},
			useHostTransitionStatus: Sp,
			useMemoCache: _d,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", E(), wp();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", E(), ep(e);
			}
		}, oM = {
			readContext: function(e) {
				return dc(e);
			},
			use: gd,
			useCallback: function(e, t) {
				return X = "useCallback", D(), op(e, t);
			},
			useContext: function(e) {
				return X = "useContext", D(), dc(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", D(), Ef(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", D(), ip(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", D(), wf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", D(), np(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", D();
				var n = R.H;
				R.H = lM;
				try {
					return cp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", D();
				var r = R.H;
				R.H = lM;
				try {
					return yd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", D(), Cf(e);
			},
			useState: function(e) {
				X = "useState", D();
				var t = R.H;
				R.H = lM;
				try {
					return af(e);
				} finally {
					R.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", D();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", D(), up(e, t);
			},
			useTransition: function() {
				return X = "useTransition", D(), O();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", D(), Cd(e, t, n);
			},
			useId: function() {
				return X = "useId", D(), Cp();
			},
			useActionState: function(e, t) {
				return X = "useActionState", D(), _f(e, t);
			},
			useFormState: function(e, t) {
				return X = "useFormState", D(), nd(), _f(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", D(), of(e);
			},
			useHostTransitionStatus: Sp,
			useMemoCache: _d,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", D(), wp();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", D(), ep(e);
			}
		}, sM = {
			readContext: function(e) {
				return dc(e);
			},
			use: gd,
			useCallback: function(e, t) {
				return X = "useCallback", D(), sp(e, t);
			},
			useContext: function(e) {
				return X = "useContext", D(), dc(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", D(), Tf(2048, dj, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", D(), ap(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", D(), Tf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", D(), Tf(4, uj, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", D();
				var n = R.H;
				R.H = uM;
				try {
					return lp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", D();
				var r = R.H;
				R.H = uM;
				try {
					return bd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", D(), pd().memoizedState;
			},
			useState: function() {
				X = "useState", D();
				var e = R.H;
				R.H = uM;
				try {
					return bd(vd);
				} finally {
					R.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", D();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", D(), dp(e, t);
			},
			useTransition: function() {
				return X = "useTransition", D(), bp();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", D(), wd(e, t, n);
			},
			useId: function() {
				return X = "useId", D(), pd().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", D(), nd(), vf(e);
			},
			useActionState: function(e) {
				return X = "useActionState", D(), vf(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", D(), sf(e, t);
			},
			useHostTransitionStatus: Sp,
			useMemoCache: _d,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", D(), pd().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", D(), tp(e);
			}
		}, cM = {
			readContext: function(e) {
				return dc(e);
			},
			use: gd,
			useCallback: function(e, t) {
				return X = "useCallback", D(), sp(e, t);
			},
			useContext: function(e) {
				return X = "useContext", D(), dc(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", D(), Tf(2048, dj, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", D(), ap(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", D(), Tf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", D(), Tf(4, uj, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", D();
				var n = R.H;
				R.H = dM;
				try {
					return lp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", D();
				var r = R.H;
				R.H = dM;
				try {
					return Sd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", D(), pd().memoizedState;
			},
			useState: function() {
				X = "useState", D();
				var e = R.H;
				R.H = dM;
				try {
					return Sd(vd);
				} finally {
					R.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", D();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", D(), fp(e, t);
			},
			useTransition: function() {
				return X = "useTransition", D(), xp();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", D(), wd(e, t, n);
			},
			useId: function() {
				return X = "useId", D(), pd().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", D(), nd(), xf(e);
			},
			useActionState: function(e) {
				return X = "useActionState", D(), xf(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", D(), lf(e, t);
			},
			useHostTransitionStatus: Sp,
			useMemoCache: _d,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", D(), pd().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", D(), tp(e);
			}
		}, lM = {
			readContext: function(e) {
				return f(), dc(e);
			},
			use: function(e) {
				return d(), gd(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", d(), E(), op(e, t);
			},
			useContext: function(e) {
				return X = "useContext", d(), E(), dc(e);
			},
			useEffect: function(e, t) {
				return X = "useEffect", d(), E(), Ef(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", d(), E(), ip(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				X = "useInsertionEffect", d(), E(), wf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", d(), E(), np(e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", d(), E();
				var n = R.H;
				R.H = lM;
				try {
					return cp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", d(), E();
				var r = R.H;
				R.H = lM;
				try {
					return yd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function(e) {
				return X = "useRef", d(), E(), Cf(e);
			},
			useState: function(e) {
				X = "useState", d(), E();
				var t = R.H;
				R.H = lM;
				try {
					return af(e);
				} finally {
					R.H = t;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", d(), E();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", d(), E(), up(e, t);
			},
			useTransition: function() {
				return X = "useTransition", d(), E(), O();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", d(), E(), Cd(e, t, n);
			},
			useId: function() {
				return X = "useId", d(), E(), Cp();
			},
			useFormState: function(e, t) {
				return X = "useFormState", d(), E(), _f(e, t);
			},
			useActionState: function(e, t) {
				return X = "useActionState", d(), E(), _f(e, t);
			},
			useOptimistic: function(e) {
				return X = "useOptimistic", d(), E(), of(e);
			},
			useMemoCache: function(e) {
				return d(), _d(e);
			},
			useHostTransitionStatus: Sp,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", E(), wp();
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", d(), E(), ep(e);
			}
		}, uM = {
			readContext: function(e) {
				return f(), dc(e);
			},
			use: function(e) {
				return d(), gd(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", d(), D(), sp(e, t);
			},
			useContext: function(e) {
				return X = "useContext", d(), D(), dc(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", d(), D(), Tf(2048, dj, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", d(), D(), ap(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", d(), D(), Tf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", d(), D(), Tf(4, uj, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", d(), D();
				var n = R.H;
				R.H = uM;
				try {
					return lp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", d(), D();
				var r = R.H;
				R.H = uM;
				try {
					return bd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", d(), D(), pd().memoizedState;
			},
			useState: function() {
				X = "useState", d(), D();
				var e = R.H;
				R.H = uM;
				try {
					return bd(vd);
				} finally {
					R.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", d(), D();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", d(), D(), dp(e, t);
			},
			useTransition: function() {
				return X = "useTransition", d(), D(), bp();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", d(), D(), wd(e, t, n);
			},
			useId: function() {
				return X = "useId", d(), D(), pd().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", d(), D(), vf(e);
			},
			useActionState: function(e) {
				return X = "useActionState", d(), D(), vf(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", d(), D(), sf(e, t);
			},
			useMemoCache: function(e) {
				return d(), _d(e);
			},
			useHostTransitionStatus: Sp,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", D(), pd().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", d(), D(), tp(e);
			}
		}, dM = {
			readContext: function(e) {
				return f(), dc(e);
			},
			use: function(e) {
				return d(), gd(e);
			},
			useCallback: function(e, t) {
				return X = "useCallback", d(), D(), sp(e, t);
			},
			useContext: function(e) {
				return X = "useContext", d(), D(), dc(e);
			},
			useEffect: function(e, t) {
				X = "useEffect", d(), D(), Tf(2048, dj, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return X = "useImperativeHandle", d(), D(), ap(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return X = "useInsertionEffect", d(), D(), Tf(4, lj, e, t);
			},
			useLayoutEffect: function(e, t) {
				return X = "useLayoutEffect", d(), D(), Tf(4, uj, e, t);
			},
			useMemo: function(e, t) {
				X = "useMemo", d(), D();
				var n = R.H;
				R.H = uM;
				try {
					return lp(e, t);
				} finally {
					R.H = n;
				}
			},
			useReducer: function(e, t, n) {
				X = "useReducer", d(), D();
				var r = R.H;
				R.H = uM;
				try {
					return Sd(e, t, n);
				} finally {
					R.H = r;
				}
			},
			useRef: function() {
				return X = "useRef", d(), D(), pd().memoizedState;
			},
			useState: function() {
				X = "useState", d(), D();
				var e = R.H;
				R.H = uM;
				try {
					return Sd(vd);
				} finally {
					R.H = e;
				}
			},
			useDebugValue: function() {
				X = "useDebugValue", d(), D();
			},
			useDeferredValue: function(e, t) {
				return X = "useDeferredValue", d(), D(), fp(e, t);
			},
			useTransition: function() {
				return X = "useTransition", d(), D(), xp();
			},
			useSyncExternalStore: function(e, t, n) {
				return X = "useSyncExternalStore", d(), D(), wd(e, t, n);
			},
			useId: function() {
				return X = "useId", d(), D(), pd().memoizedState;
			},
			useFormState: function(e) {
				return X = "useFormState", d(), D(), xf(e);
			},
			useActionState: function(e) {
				return X = "useActionState", d(), D(), xf(e);
			},
			useOptimistic: function(e, t) {
				return X = "useOptimistic", d(), D(), lf(e, t);
			},
			useMemoCache: function(e) {
				return d(), _d(e);
			},
			useHostTransitionStatus: Sp,
			useCacheRefresh: function() {
				return X = "useCacheRefresh", D(), pd().memoizedState;
			},
			useEffectEvent: function(e) {
				return X = "useEffectEvent", d(), D(), tp(e);
			}
		};
		var fM = {}, pM = /* @__PURE__ */ new Set(), mM = /* @__PURE__ */ new Set(), hM = /* @__PURE__ */ new Set(), gM = /* @__PURE__ */ new Set(), _M = /* @__PURE__ */ new Set(), vM = /* @__PURE__ */ new Set(), yM = /* @__PURE__ */ new Set(), bM = /* @__PURE__ */ new Set(), xM = /* @__PURE__ */ new Set(), SM = /* @__PURE__ */ new Set();
		Object.freeze(fM);
		var CM = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = u0(e), i = lu(r);
				i.payload = t, n != null && (om(n), i.callback = n), (t = uu(e, i, r)) !== null && (vc(r, "this.setState()", e), p0(t, e, r), du(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = u0(e), i = lu(r);
				i.tag = bA, i.payload = t, n != null && (om(n), i.callback = n), (t = uu(e, i, r)) !== null && (vc(r, "this.replaceState()", e), p0(t, e, r), du(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = u0(e), r = lu(n);
				r.tag = xA, t != null && (om(t), r.callback = t), (t = uu(e, r, n)) !== null && (vc(n, "this.forceUpdate()", e), p0(t, e, n), du(t, e, n));
			}
		}, wM = null, TM = null, EM = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."), eN = !1, tN = {}, nN = {}, rN = {}, iN = {}, aN = !1, oN = {}, sN = {}, cN = {}, lN = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null
		}, uN = !1, dN = null;
		dN = /* @__PURE__ */ new Set();
		var fN = !1, pN = null, mN = null, hN = 0, gN = /* @__PURE__ */ new Map(), _N = {}, vN = 0, yN = 1, bN = 2, xN = !1, SN = !1, CN = !1, wN = !1, TN = typeof WeakSet == "function" ? WeakSet : Set, EN = null, eP = null, tP = null, nP = !1, rP = !1, iP = !1, aP = !1, oP = null, sP = !1, cP = null, lP = !1, uP = 8192, dP = {
			getCacheForType: function(e) {
				var t = dc(rD), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return dc(rD).controller.signal;
			},
			getOwner: function() {
				return e5;
			}
		};
		if (typeof Symbol == "function" && Symbol.for) {
			var fP = Symbol.for;
			fP("selector.component"), fP("selector.has_pseudo_class"), fP("selector.role"), fP("selector.test_id"), fP("selector.text");
		}
		var pP = [], mP = typeof WeakMap == "function" ? WeakMap : Map, hP = 0, gP = 2, _P = 4, vP = 0, yP = 1, bP = 2, xP = 3, SP = 4, CP = 6, wP = 5, Z = hP, TP = null, Q = null, $ = 0, EP = 0, eF = 1, tF = 2, nF = 3, rF = 4, iF = 5, aF = 6, oF = 7, sF = 8, cF = 9, lF = EP, uF = null, dF = !1, fF = !1, pF = !1, mF = 0, hF = vP, gF = 0, _F = 0, vF = 0, yF = 0, bF = 0, xF = null, SF = null, CF = !1, wF = 0, TF = 0, EF = 300, eI = 1e400, tI = 500, nI = null, rI = null, iI = null, aI = 0, oI = 1, sI = 2, cI = 3, lI = 0, uI = 1, dI = 2, fI = 3, pI = 4, mI = 5, hI = 0, gI = null, _I = null, vI = 0, yI = 0, bI = -0, xI = null, SI = null, CI = null, wI = null, TI = null, EI = null, eL = aI, tL = null, nL = 50, rL = 0, iL = null, aL = !1, oL = !1, sL = 50, cL = 0, lL = null, uL = !1, dL = !1, fL = null, pL = !1, mL = /* @__PURE__ */ new Set(), hL = {}, gL = null, _L = null, vL = !1, yL = !1, bL = !1, xL = !1, SL = 0, CL = {};
		(function() {
			for (var e = 0; e < xw.length; e++) {
				var t = xw[e], n = t.toLowerCase();
				t = t[0].toUpperCase() + t.slice(1), Ca(n, "on" + t);
			}
			Ca(pw, "onAnimationEnd"), Ca(mw, "onAnimationIteration"), Ca(hw, "onAnimationStart"), Ca("dblclick", "onDoubleClick"), Ca("focusin", "onFocus"), Ca("focusout", "onBlur"), Ca(gw, "onTransitionRun"), Ca(_w, "onTransitionStart"), Ca(vw, "onTransitionCancel"), Ca(yw, "onTransitionEnd");
		})(), gn("onMouseEnter", ["mouseout", "mouseover"]), gn("onMouseLeave", ["mouseout", "mouseover"]), gn("onPointerEnter", ["pointerout", "pointerover"]), gn("onPointerLeave", ["pointerout", "pointerover"]), hn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), hn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), hn("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), hn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), hn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), hn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var wL = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), TL = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wL)), EL = "_reactListening" + Math.random().toString(36).slice(2), eR = !1, tR = !1, nR = !1, rR = !1, iR = !1, aR = !1, oR = !1, sR = {}, cR = /\r\n?/g, lR = /\u0000|\uFFFD/g, uR = "http://www.w3.org/1999/xlink", dR = "http://www.w3.org/XML/1998/namespace", fR = {}, pR = "javascript:throw new Error('React form unexpectedly submitted.')", mR = "suppressHydrationWarning", hR = "&", gR = "/&", _R = "$", vR = "/$", yR = "$?", bR = "$~", xR = "$!", SR = "html", CR = "body", wR = "head", TR = "F!", ER = "F", ez = "loading", tz = "style", nz = 0, rz = 1, iz = 2, az = null, oz = null, sz = !1, cz = {
			dialog: !0,
			webview: !0
		}, lz = null, uz = void 0, dz = typeof setTimeout == "function" ? setTimeout : void 0, fz = typeof clearTimeout == "function" ? clearTimeout : void 0, pz = -1, mz = typeof Promise == "function" ? Promise : void 0, hz = typeof requestAnimationFrame == "function" ? requestAnimationFrame : dz, gz = typeof queueMicrotask == "function" ? queueMicrotask : mz === void 0 ? dz : function(e) {
			return mz.resolve(null).then(e).catch(E2);
		}, _z = 500;
		T4.prototype.animate = function(e, t) {
			return t = typeof t == "number" ? { duration: t } : L({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
		}, T4.prototype.getAnimations = function() {
			for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
				var a = n[i].effect;
				a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
			}
			return r;
		}, T4.prototype.getComputedStyle = function() {
			return getComputedStyle(this._scope, this._selector);
		}, e3.prototype.addEventListener = function(e, t, n) {
			var r = null, i = null;
			if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
				this._eventListeners === null && (this._eventListeners = []);
				var a = this._eventListeners;
				if (a3(a, e, t, n) === -1) {
					var o = this, s = t;
					n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
						o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
					}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = r3(n), a.push({
						type: e,
						listener: t,
						optionsOrUseCapture: n,
						attachedListener: s,
						cleanup: i
					}), x(this._fragmentFiber, t3, e, s, r);
				}
				this._eventListeners = a;
			}
		}, e3.prototype.removeEventListener = function(e, t, n) {
			var r = this._eventListeners;
			if (r !== null && (t = a3(r, e, t, n)) !== -1) {
				var i = r[t];
				n = i.attachedListener;
				var a = i.cleanup;
				i = r3(i.optionsOrUseCapture), x(this._fragmentFiber, n3, e, n, i), r.splice(t, 1), a !== null && a();
			}
		}, e3.prototype.dispatchEvent = function(e) {
			var t = oe(this._fragmentFiber);
			if (t === null) return !0;
			t = ue(t);
			var n = this._eventListeners;
			if (n !== null && 0 < n.length || !e.bubbles) {
				var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
				if (n) for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.addEventListener(a.type, a.attachedListener, r3(a.optionsOrUseCapture));
				}
				if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, r3(a.optionsOrUseCapture));
				return t.removeChild(r), e;
			}
			return t.dispatchEvent(e);
		}, e3.prototype.focus = function(e) {
			ae(this._fragmentFiber.child, !0, o3, e, void 0, void 0);
		}, e3.prototype.focusLast = function(e) {
			var t = [];
			ae(this._fragmentFiber.child, !0, s3, t, void 0, void 0);
			for (var n = t.length - 1; 0 <= n && !o3(t[n], e); n--);
		}, e3.prototype.blur = function() {
			var e = oe(this._fragmentFiber);
			e !== null && (e = ue(e), (e = v2(e).activeElement) !== null && x(this._fragmentFiber, c3, e));
		}, e3.prototype.observeUsing = function(e) {
			var t = !1, n = !1;
			x(this._fragmentFiber, function(e) {
				if (e.tag === 6) t = !0;
				else return n = !0;
				return !1;
			}), t && !n && console.error("observeUsing() was called on a FragmentInstance with only text children. Observers do not work on text nodes."), this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), x(this._fragmentFiber, l3, e);
		}, e3.prototype.unobserveUsing = function(e) {
			var t = this._observers;
			if (t !== null && t.has(e)) {
				t.delete(e), x(this._fragmentFiber, u3, e);
				for (var n = t = 0; n < vz.length; n++) {
					var r = vz[n];
					r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : vz[t++] = r;
				}
				vz.length = t;
			} else console.error("You are calling unobserveUsing() with an observer that is not being observed with this fragment instance. First attach the observer with observeUsing()");
		};
		var vz = [], yz = !1;
		e3.prototype.getClientRects = function() {
			var e = [];
			return x(this._fragmentFiber, d3, e), e;
		}, e3.prototype.getRootNode = function(e) {
			var t = oe(this._fragmentFiber);
			return t === null ? this : ue(t).getRootNode(e);
		}, e3.prototype.compareDocumentPosition = function(e) {
			var t = oe(this._fragmentFiber);
			if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
			var n = [];
			x(this._fragmentFiber, s3, n);
			var r = ue(t);
			if (n.length === 0) {
				if (t = r, se(this._fragmentFiber)) {
					e: {
						for (n = this._fragmentFiber.return; n !== null;) {
							if (n.tag === 4) {
								n = n.stateNode.containerInfo;
								break e;
							}
							if (n.tag === 3 || n.tag === 5 || n.tag === 27) break;
							n = n.return;
						}
						n = null;
					}
					n != null && (t = n);
				}
				n = this._fragmentFiber;
				var i = r = t.compareDocumentPosition(e);
				return t === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = ce(n)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = ue(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
			}
			t = ue(n[0]), i = ue(n[n.length - 1]);
			var a = se(this._fragmentFiber) ? t.parentElement : r;
			if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
			r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
			var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
			return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
				var a = ln(i);
				if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
					if (n = !!a) e: {
						for (; a !== null;) {
							if (a.tag === 7 && (a === t || a.alternate === t)) {
								n = !0;
								break e;
							}
							a = a.return;
						}
						n = !1;
					}
					return n;
				}
				if (e & Node.DOCUMENT_POSITION_CONTAINS) {
					if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
					e: {
						for (a = t, t = oe(t); a !== null;) {
							if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
								a = !0;
								break e;
							}
							a = a.return;
						}
						a = !1;
					}
					return a;
				}
				return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = me(n, a, pe)) === null ? t = !1 : (ae(t, !0, de, a, n), a = d8, d8 = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = me(r, a, pe)) === null ? t = !1 : (ae(t, !0, fe, a, r), a = d8, f8 = d8 = null, t = a !== null)), t) : !1;
			}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}, e3.prototype.scrollIntoView = function(e) {
			if (typeof e == "object") throw Error("FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.");
			var t = [];
			x(this._fragmentFiber, s3, t);
			var n = !1 !== e;
			if (t.length === 0) {
				var r = ce(this._fragmentFiber);
				if ((r = n ? r[1] || r[0] || oe(this._fragmentFiber) : r[0] || r[1]) === null) return;
				if (r.tag === 6) {
					e = ue(r), f3(e, n);
					return;
				}
				if ((r = ue(r)).nodeType !== 9) {
					if (r.nodeType === 11) {
						(n = "host" in r ? r.host : null) === null ? console.warn("You are attempting to scroll a FragmentInstance that is only mounted inside a detached DocumentFragment. No scroll was performed.") : n.scrollIntoView(e);
						return;
					}
					r.scrollIntoView(e);
				}
			}
			for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
				var i = t[r];
				i.tag === 6 ? (i = ue(i), f3(i, n)) : ue(i).scrollIntoView(e), r += n ? -1 : 1;
			}
		};
		var bz = null, xz = 0, Sz = 1, Cz = 2, wz = 3, Tz = 4, Ez = /* @__PURE__ */ new Map(), eB = /* @__PURE__ */ new Set(), tB = z.d;
		z.d = {
			f: function() {
				var e = tB.f(), t = v0();
				return e || t;
			},
			r: function(e) {
				var t = un(e);
				t !== null && t.tag === 5 && t.type === "form" ? yp(t) : tB.r(e);
			},
			D: function(e) {
				tB.D(e), u6("dns-prefetch", e, null);
			},
			C: function(e, t) {
				tB.C(e, t), u6("preconnect", e, t);
			},
			L: function(e, t, n) {
				tB.L(e, t, n);
				var r = nB;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + tr(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + tr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + tr(n.imageSizes) + "\"]")) : i += "[href=\"" + tr(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = f6(e);
							break;
						case "script": a = g6(e);
					}
					if (!(Ez.has(a) || (e = L({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), Ez.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(p6(a)) || t === "script" && r.querySelector(_6(a))))) {
						var o = r.createElement("link");
						o2(o, "link", e), t === "style" && (o[f7] = !0, o.onload = o.onerror = function() {
							mn(o);
						}), pn(o), r.head.appendChild(o);
					}
				}
			},
			m: function(e, t) {
				tB.m(e, t);
				var n = nB;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + tr(r) + "\"][href=\"" + tr(e) + "\"]", a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": a = g6(e);
					}
					if (!Ez.has(a) && (e = L({
						rel: "modulepreload",
						href: e
					}, t), Ez.set(a, e), n.querySelector(i) === null)) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script": if (n.querySelector(_6(a))) return;
						}
						r = n.createElement("link"), o2(r, "link", e), pn(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				tB.X(e, t);
				var n = nB;
				if (n && e) {
					var r = fn(n).hoistableScripts, i = g6(e), a = r.get(i);
					a || ((a = n.querySelector(_6(i))) || (e = L({
						src: e,
						async: !0
					}, t), (t = Ez.get(i)) && x6(e, t), a = n.createElement("script"), pn(a), o2(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			},
			S: function(e, t, n) {
				tB.S(e, t, n);
				var r = nB;
				if (r && e) {
					var i = fn(r).hoistableStyles, a = f6(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = {
							loading: xz,
							preload: null
						};
						if (o = r.querySelector(p6(a))) s.loading = Sz | Tz;
						else {
							e = L({
								rel: "stylesheet",
								href: e,
								"data-precedence": t
							}, n), (n = Ez.get(a)) && b6(e, n);
							var c = o = r.createElement("link");
							pn(c), o2(c, "link", e), c._p = new Promise(function(e, t) {
								c.onload = e, c.onerror = t;
							}), c.addEventListener("load", function() {
								s.loading |= Sz;
							}), c.addEventListener("error", function() {
								s.loading |= Cz;
							}), s.loading |= Tz, y6(o, t, r);
						}
						o = {
							type: "stylesheet",
							instance: o,
							count: 1,
							state: s
						}, i.set(a, o);
					}
				}
			},
			M: function(e, t) {
				tB.M(e, t);
				var n = nB;
				if (n && e) {
					var r = fn(n).hoistableScripts, i = g6(e), a = r.get(i);
					a || ((a = n.querySelector(_6(i))) || (e = L({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = Ez.get(i)) && x6(e, t), a = n.createElement("script"), pn(a), o2(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			}
		};
		var nB = typeof document > "u" ? null : document, rB = null, iB = 6e4, aB = 800, oB = 500, sB = 0, cB = null, lB = null, uB = sx, dB = {
			$$typeof: b8,
			Provider: null,
			Consumer: null,
			_currentValue: uB,
			_currentValue2: uB,
			_threadCount: 0
		}, fB = "%c%s%c", pB = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", mB = "", hB = " ", gB = Function.prototype.bind, _B = !1, vB = null, yB = null, bB = null, xB = null, SB = null, CB = null, wB = null, TB = null, EB = null, eV = null;
		vB = function(e, t, i, a) {
			(t = n(e, t)) !== null && (i = r(t.memoizedState, i, 0, a), t.memoizedState = i, t.baseState = i, e.memoizedProps = L({}, e.memoizedProps), (i = xo(e, 2)) !== null && p0(i, e, 2));
		}, yB = function(e, t, r) {
			(t = n(e, t)) !== null && (r = c(t.memoizedState, r, 0), t.memoizedState = r, t.baseState = r, e.memoizedProps = L({}, e.memoizedProps), (r = xo(e, 2)) !== null && p0(r, e, 2));
		}, bB = function(e, t, r, i) {
			(t = n(e, t)) !== null && (r = a(t.memoizedState, r, i), t.memoizedState = r, t.baseState = r, e.memoizedProps = L({}, e.memoizedProps), (r = xo(e, 2)) !== null && p0(r, e, 2));
		}, xB = function(e, t, n) {
			e.pendingProps = r(e.memoizedProps, t, 0, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), (t = xo(e, 2)) !== null && p0(t, e, 2);
		}, SB = function(e, t) {
			e.pendingProps = c(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), (t = xo(e, 2)) !== null && p0(t, e, 2);
		}, CB = function(e, t, n) {
			e.pendingProps = a(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), (t = xo(e, 2)) !== null && p0(t, e, 2);
		}, wB = function(e) {
			var t = xo(e, 2);
			t !== null && p0(t, e, 2);
		}, TB = function(e) {
			var t = St(), n = xo(e, t);
			n !== null && p0(n, e, t);
		}, EB = function(e) {
			u = e;
		}, eV = function(e) {
			l = e;
		};
		var tV = !0, nV = null, rV = !1, iV = null, aV = null, oV = null, sV = /* @__PURE__ */ new Map(), cV = /* @__PURE__ */ new Map(), lV = [], uV = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "), dV = null;
		if (o8.prototype.render = a8.prototype.render = function(e) {
			var t = this._internalRoot;
			if (t === null) throw Error("Cannot update an unmounted root.");
			var n = arguments;
			typeof n[1] == "function" ? console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : b(n[1]) ? console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : n[1] !== void 0 && console.error("You passed a second argument to root.render(...) but it only accepts one argument."), n = e;
			var r = t.current;
			ub(r, u0(r), n, t, null, null);
		}, o8.prototype.unmount = a8.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), (e = this._internalRoot) !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(Z & (gP | _P)) !== hP && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), ub(e.current, 2, null, e, null, null), v0(), t[o7] = null;
			}
		}, o8.prototype.unstable_scheduleHydration = function(e) {
			if (e) {
				var t = on();
				e = {
					blockedOn: null,
					target: e,
					priority: t
				};
				for (var n = 0; n < lV.length && t !== 0 && t < lV[n].priority; n++);
				lV.splice(n, 0, e), n === 0 && wb(e);
			}
		}, (function() {
			var e = l8.version;
			if (e !== "19.3.1") throw Error("Incompatible React versions: The \"react\" and \"react-dom\" packages must have the exact same version. Instead got:\n  - react:      " + (e + "\n  - react-dom:  19.3.1\nLearn more: https://react.dev/warnings/version-mismatch"));
		})(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"), z.findDOMNode = function(e) {
			var t = e._reactInternals;
			if (t === void 0) throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
			return e = function(e) {
				var t = e.alternate;
				if (!t) {
					if ((t = ee(e)) === null) throw Error("Unable to find node on an unmounted component.");
					return t === e ? e : null;
				}
				for (var n = e, r = t;;) {
					var i = n.return;
					if (i === null) break;
					var a = i.alternate;
					if (a === null) {
						if ((r = i.return) !== null) {
							n = r;
							continue;
						}
						break;
					}
					if (i.child === a.child) {
						for (a = i.child; a;) {
							if (a === n) return re(i), e;
							if (a === r) return re(i), t;
							a = a.sibling;
						}
						throw Error("Unable to find node on an unmounted component.");
					}
					if (n.return !== r.return) n = i, r = a;
					else {
						for (var o = !1, s = i.child; s;) {
							if (s === n) {
								o = !0, n = i, r = a;
								break;
							}
							if (s === r) {
								o = !0, r = i, n = a;
								break;
							}
							s = s.sibling;
						}
						if (!o) {
							for (s = a.child; s;) {
								if (s === n) {
									o = !0, n = a, r = i;
									break;
								}
								if (s === r) {
									o = !0, r = a, n = i;
									break;
								}
								s = s.sibling;
							}
							if (!o) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
						}
					}
					if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
				}
				if (n.tag !== 3) throw Error("Unable to find node on an unmounted component.");
				return n.stateNode.current === n ? e : t;
			}(t), e = e === null ? null : ie(e), e = e === null ? null : e.stateNode;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.3.1",
				rendererPackageName: "react-dom",
				currentDispatcherRef: R,
				reconcilerVersion: "19.3.1"
			};
			return e.overrideHookState = vB, e.overrideHookStateDeletePath = yB, e.overrideHookStateRenamePath = bB, e.overrideProps = xB, e.overridePropsDeletePath = SB, e.overridePropsRenamePath = CB, e.scheduleUpdate = wB, e.scheduleRetry = TB, e.setErrorHandler = EB, e.setSuspenseHandler = eV, e.scheduleRefresh = v, e.scheduleRoot = _, e.setRefreshHandler = y, e.getCurrentFiber = hb, function(e) {
				if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
				var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
				if (t.isDisabled) return !0;
				if (!t.supportsFiber) return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"), !0;
				try {
					g5 = t.inject(e), _5 = t;
				} catch (e) {
					console.error("React instrumentation encountered an error: %o.", e);
				}
				return !!t.checkDCE;
			}(e);
		})() && pS && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var fV = window.location.protocol;
			/^(https?|file):$/.test(fV) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (fV === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			s8(e);
			var n = !1, r = "", i = dm, a = fm, o = pm;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === m8 && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = cb(e, 1, !1, null, null, n, r, null, i, a, o, i8), e[o7] = t.current, by(e), new a8(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			s8(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = dm, o = fm, s = pm, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = cb(e, 1, !0, t, n ?? null, r, i, c, a, o, s, i8), t.context = lb(null), n = t.current, r = u0(n), r = tn(r), i = lu(r), i.callback = null, uu(n, i, r), vc(r, "hydrateRoot()", null), n = r, t.current.lanes = n, wt(t, n), oy(t), e[o7] = t.current, by(e), new o8(t);
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), 
// node_modules/react-dom/client.js
u = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = c()) : t.exports = l();
}));
export default u();

//# sourceMappingURL=client.js.map