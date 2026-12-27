import { n } from "./rolldown-runtime.js";
// src/sn/LayCls.ts
var t = /* @__PURE__ */ n({
	A_BUILTIN_LAY_CLS: () => e,
	addLayCls: () => i,
	clearPlgLayCls: () => s,
	getLayCls: () => a,
	hasLayCls: () => o
}), e = ["grp", "txt"], r = new Map(e.map((n) => [n, null]));
function i(n, t) {
	if (r.has(n)) throw `すでに定義済みのレイヤcls【${n}】です`;
	r.set(n, t);
}
function a(n) {
	return r.get(n) ?? void 0;
}
function o(n) {
	return r.has(n);
}
function s() {
	r.clear();
	for (let n of e) r.set(n, null);
}
export { a as n, o as r, t };

//# sourceMappingURL=LayCls.js.map