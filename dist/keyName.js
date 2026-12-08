// src/ts/FocusMng.ts
var e = "mouse";
globalThis.addEventListener("keydown", () => {
	e = "keyboard";
}, { capture: !0 }), globalThis.addEventListener("pointerdown", () => {
	e = "mouse";
}, { capture: !0 });
var t = new class t {
	#e = [];
	#t = -1;
	static #n(e) {
		if (e.disabled || e.getClientRects().length === 0 || !e.checkVisibility({ checkVisibilityCSS: !0 })) return !1;
		try {
			for (let n = e.ownerDocument.defaultView; n && n !== n.parent;) {
				let e = n.frameElement;
				if (!e) break;
				if (e.getClientRects().length === 0 || t.#r(e)) return !1;
				n = e.ownerDocument.defaultView;
			}
		} catch {}
		return !0;
	}
	static #r(e) {
		let t = e.getBoundingClientRect();
		if (t.width === 0 || t.height === 0) return !1;
		let n = e.ownerDocument.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
		return n !== null && n !== e;
	}
	#i = /* @__PURE__ */ new Map();
	#a(e) {
		this.#i.get(e)?.(), this.#i.delete(e);
	}
	add(n) {
		if (this.#e.includes(n)) return;
		let r = () => {
			this.#t = this.#e.indexOf(n), e === "keyboard" ? n.dataset.focusRing = "true" : delete n.dataset.focusRing;
		};
		n.addEventListener("focus", r);
		let i = () => {
			n.removeEventListener("focus", r);
		}, a = t.#o(n);
		if (a) {
			let e = t.#u(n, a);
			i = () => {
				n.removeEventListener("focus", r), e();
			};
		}
		this.#i.set(n, i), this.#e.push(n);
	}
	static #o(e) {
		let n = e;
		switch (n.type ?? "") {
			case "checkbox": return () => {
				n.click();
			};
			case "button":
			case "submit":
			case "reset":
			case "image":
				if (e.localName === "input") return t.#s(e);
				break;
			case "select-one": return (n) => {
				n.isTrusted || t.#l(e, n.key);
			};
			case "":
				if (e.querySelectorAll("input[type]").length > 0) return (n) => {
					let r = n.target;
					(!n.isTrusted || r === e || r.type === "radio" && n.key === "Enter") && (n.key === "Enter" ? setTimeout(() => {
						n.defaultPrevented || t.#d(e, r, n.key);
					}, 0) : t.#d(e, r, n.key));
				};
				break;
			case "range": return (e) => {
				e.isTrusted || e.key === "Enter" || (e.key === "ArrowUp" ? n.stepUp() : n.stepDown(), n.dispatchEvent(new InputEvent("input", { bubbles: !0 })));
			};
			case "text":
			case "textarea": return (e) => {
				if (e.isTrusted || e.key === "Enter") return;
				let t = (n.selectionStart ?? 0) + (e.key === "ArrowUp" ? -1 : 1);
				t < 0 && (t = 0), n.setSelectionRange(t, t);
			};
		}
		if (e.localName === "button" || e.localName === "a") return t.#s(e);
		if (e.ownerDocument !== document) return (n) => {
			n.key === "Enter" && t.#c(e, n);
		};
	}
	static #s(e) {
		return (n) => {
			n.isTrusted || n.key !== "Enter" || t.#c(e, n);
		};
	}
	static #c(e, t) {
		setTimeout(() => {
			t.defaultPrevented || e.dispatchEvent(new MouseEvent("click", {
				bubbles: !0,
				cancelable: !0
			}));
		}, 0);
	}
	static #l(e, t) {
		if (t !== "ArrowUp" && t !== "ArrowDown") return;
		let n = t === "ArrowUp" ? -1 : 1, r = e.selectedIndex < 0 && n < 0 ? e.options.length : e.selectedIndex;
		for (let t = r + n; t >= 0 && t < e.options.length; t += n) {
			let n = e.options[t];
			if (!(n.matches(":disabled") || n.hidden)) {
				e.selectedIndex = t, e.dispatchEvent(new Event("input", { bubbles: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0 }));
				break;
			}
		}
	}
	static #u(e, t) {
		let n = (e) => {
			(e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Enter") && (e.stopPropagation(), t(e));
		};
		return e.addEventListener("keydown", n), () => {
			e.removeEventListener("keydown", n);
		};
	}
	static #d(e, t, n) {
		let r = [...e.querySelectorAll("input[type=radio]")], i = r.includes(t) ? t : r.find((e) => e.checked) ?? r[0], a = r.filter((e) => e.name === i?.name && e.form === i.form), o = a.find((e) => e.checked), s = a.length, c = n === "ArrowUp" ? -1 : 1, l = o ? a.indexOf(o) : c > 0 ? -1 : s;
		for (let e = 1; e <= (o ? s - 1 : s); ++e) {
			let t = a[((l + c * e) % s + s) % s];
			if (!t.matches(":disabled")) {
				t.click();
				break;
			}
		}
	}
	remove(e) {
		let t = this.#e.indexOf(e);
		t < 0 || (this.#a(e), this.#e.splice(t, 1), this.#e.length === 0 ? this.#t = -1 : t <= this.#t && --this.#t);
	}
	clear() {
		for (let e of this.#e) this.#a(e);
		this.#e = [], this.#t = -1;
	}
	isFocus(e) {
		return this.#t >= 0 && this.#e[this.#t] === e;
	}
	get length() {
		return this.#e.length;
	}
	get idx() {
		return this.#t;
	}
	getFocus() {
		if (this.#t < 0) return null;
		let e = this.#e[this.#t];
		return t.#n(e) ? e : null;
	}
	next() {
		this.#f(1);
	}
	prev() {
		this.#f(-1);
	}
	#f(e) {
		let n = this.#e.length;
		if (n === 0) return;
		let r = this.#t + e;
		r >= n ? r = 0 : r < 0 && (r = n - 1);
		for (let i = 0; i < n; ++i) {
			let a = ((r + e * i) % n + n) % n, o = this.#e[a];
			if (t.#n(o)) {
				this.#t = a, o.focus();
				return;
			}
		}
		this.#t = -1;
	}
	blur() {
		this.#e[this.#t]?.blur(), this.#t = -1, document.activeElement?.blur(), globalThis.focus();
	}
}();
// src/ts/keyName.ts
function n(e) {
	return (e.altKey && e.key !== "Alt" ? "alt+" : "") + (e.ctrlKey && e.key !== "Control" ? "ctrl+" : "") + (e.metaKey && e.key !== "Meta" ? "meta+" : "") + (e.shiftKey && e.key !== "Shift" ? "shift+" : "") + e.key.toLowerCase();
}
export { t as n, n as t };

//# sourceMappingURL=keyName.js.map