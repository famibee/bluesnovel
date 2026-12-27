import { n as e } from "./Config.js";
// src/ts/SaveMng.ts
function t() {
	return {
		sys: {},
		mark: {},
		kidoku: {},
		storage: {}
	};
}
var n = ".swpd";
async function r(e, t) {
	return t === void 0 ? void 0 : typeof t == "string" ? JSON.parse(await e("json", t)) : t;
}
var i = (e) => typeof e.sPages != "string", a = "本家SKYNovelで保存したしおりは読み込めません", o = (t) => e + String(t);
function s(t) {
	if (!t.startsWith("userdata:/")) return t;
	let n = [];
	for (let r of t.slice(e.length).split(/[\\/]/)) r !== "" && r !== "." && (r === ".." && n.length > 0 && n.at(-1) !== ".." ? n.pop() : n.push(r));
	return e + n.join("/");
}
var c = (e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [s(e), t])), l = class {
	sys;
	ns;
	#e = t();
	get data() {
		return this.#e;
	}
	constructor(e, t) {
		this.sys = e, this.ns = t;
	}
	async load() {
		try {
			return await this.#r();
		} finally {
			this.#t = !0;
		}
	}
	#t = !1;
	#n = !1;
	notice = "";
	async #r() {
		let e;
		try {
			e = await this.sys.storeLoad(this.ns);
		} catch (e) {
			throw this.#n = !0, this.#e = t(), e;
		}
		let n = !1;
		if (!e) this.#e = t();
		else try {
			this.#e = this.sys.crypto ? await this.#i(e) : e;
		} catch (e) {
			this.#e = t();
			try {
				if (!this.sys.storeBackup) throw e;
				await this.sys.storeBackup(this.ns);
			} catch (e) {
				throw this.#n = !0, e;
			}
			this.notice = `保存データを復号できないので控えを残し、初期状態から始めます ${String(e)}`, n = !0;
		}
		n ||= !e || !!e.noSys;
		let { userFiles: r } = this.sys;
		if (r) try {
			this.#e.storage = await r.load();
		} catch (e) {
			console.error("SaveMng userFiles load failed:", e), this.#e.storage = {};
		}
		else this.#e.storage = c(this.#e.storage ?? {});
		return n;
	}
	async #i(e) {
		let t = (e) => r(this.sys.dec, e);
		return {
			sys: await t(e.sys),
			mark: await t(e.mark),
			kidoku: await t(e.kidoku),
			storage: await t(e.storage)
		};
	}
	flush(e = !1) {
		!this.#t || this.#s || (e ? (this.#o = !1, this.#l(!0)) : this.sys.storeThrottles ? this.#o || (this.#o = !0, queueMicrotask(this.flushRsv)) : this.#a ? (this.#o = !0, globalThis.addEventListener("pagehide", this.flushRsv)) : (this.#l(), this.#a = setTimeout(() => {
			this.#a = void 0, this.#o && (this.#o = !1, this.flush());
		}, 500)));
	}
	#a;
	#o = !1;
	flushRsv = () => {
		!this.#o || this.#s || (this.#o = !1, this.#l());
	};
	destroy() {
		this.flushRsv(), globalThis.removeEventListener("pagehide", this.flushRsv);
	}
	#s = !1;
	flushed() {
		return this.#c;
	}
	#c = Promise.resolve();
	#l(e = !1) {
		this.#d(this.#u(this.#e, e));
	}
	#u(e, t) {
		let n = JSON.stringify(e.sys), r = JSON.stringify(e.mark), i = JSON.stringify(e.kidoku), { crypto: a, userFiles: o } = this.sys, s = o ? "{}" : JSON.stringify(e.storage);
		return async () => {
			let e = a ? {
				sys: await this.sys.enc(n),
				mark: await this.sys.enc(r),
				kidoku: await this.sys.enc(i),
				storage: await this.sys.enc(s)
			} : {
				sys: JSON.parse(n),
				mark: JSON.parse(r),
				kidoku: JSON.parse(i),
				storage: JSON.parse(s)
			};
			await this.sys.storeFlush(this.ns, e, t);
		};
	}
	#d(e) {
		this.#n || (this.#c = this.#c.then(e).catch((e) => console.error("SaveMng #write failed:", e)));
	}
	getFile(e) {
		return this.#e.storage[s(e)];
	}
	putFile(e, t) {
		let n = s(e);
		this.#e.storage[n] = t;
		let { userFiles: r } = this.sys;
		r ? this.#d(() => r.put(n, t)) : this.flush();
	}
	getMark(e) {
		return this.#e.mark[String(e)];
	}
	setMark(e, t, n = !0) {
		this.#e.mark[String(e)] = t, this.flush(n);
	}
	eraseMark(e) {
		delete this.#e.mark[String(e)];
		let t = o(e);
		for (let e of this.#f(t)) delete this.#e.storage[e];
		let { userFiles: n } = this.sys;
		n && this.#d(() => n.remove(t)), this.flush(!0);
	}
	copyMark(e, t, n = !0) {
		let r = this.getMark(e);
		if (!r) throw `from:${String(e)} のセーブデータは存在しません`;
		if (i(r)) throw `from:${String(e)} ${a}`;
		let s = o(e), c = o(t);
		for (let e of this.#f(s)) this.#e.storage[c + e.slice(s.length)] = this.#e.storage[e];
		let { userFiles: l } = this.sys;
		l && this.#d(() => l.copy(s, c)), this.setMark(t, { ...r }, n);
	}
	#f(e) {
		return Object.keys(this.#e.storage).filter((t) => t.startsWith(e + "/"));
	}
	bookmarkJson() {
		return JSON.stringify(Object.entries(this.#e.mark).filter(([, e]) => !i(e)).map(([e, t]) => ({
			...t.json,
			place: Number(e)
		})));
	}
	async export() {
		let { crypto: e, enc: t, playData: r } = this.sys, i = `${e ? "" : "no_crypto_"}${this.ns}${function() {
			let e = /* @__PURE__ */ new Date(), t = (e) => String(e).padStart(2, "0");
			return `${String(e.getFullYear())}-${t(e.getMonth() + 1)}-${t(e.getDate())}_${t(e.getHours())}-${t(e.getMinutes())}-${t(e.getSeconds())}`;
		}()}`;
		if (r) {
			let e;
			if (this.#t && !this.#s) {
				let t = this.#u(this.#e, !0);
				this.#d(async () => {
					try {
						await t();
					} catch (t) {
						e = { e: t };
					}
				});
			}
			if (await this.#c, e) throw `保存できないので書き出しません ${String(e.e)}`;
			await r.export(`${i}.spd`);
			return;
		}
		let a = JSON.stringify(this.#e), o = new Blob([e ? await t(a) : a], { type: "text/json" }), s = URL.createObjectURL(o), c = document.createElement("a");
		c.href = s, c.download = i + n, c.click(), URL.revokeObjectURL(s);
	}
	async import(r) {
		let { playData: i } = this.sys;
		if (i) {
			let n = await i.import();
			if (!n) return new Promise(() => {});
			if (!n.files) return this.importData(await this.#p(n.tx), r);
			let a = JSON.parse(n.tx), o = await this.#i({
				...t(),
				...a,
				storage: {}
			});
			return o.storage = Object.fromEntries(Object.entries(n.files).map(([t, n]) => [e + t, n])), o.sys["const.sn.cfg.ns"] === "" && (o.sys["const.sn.cfg.ns"] = this.ns), this.importData(o, r);
		}
		let a = await new Promise((e, t) => {
			let r = document.createElement("input");
			r.type = "file", r.accept = `${n}, text/plain`, r.onchange = () => {
				let n = r.files?.[0];
				n ? e(n) : t(/* @__PURE__ */ Error("ファイル選択に失敗しました"));
			}, r.click();
		});
		return this.importData(await this.#p(await a.text()), r);
	}
	async #p(e) {
		try {
			return JSON.parse(e);
		} catch {
			return JSON.parse(await this.sys.dec("json", e));
		}
	}
	async importData(e, n) {
		let r = e?.sys?.["const.sn.cfg.ns"];
		if (r !== this.ns) throw `別のゲーム【プロジェクト名=${String(r)}】のプレイデータです`;
		if (this.#n) throw "セーブデータを読めなかったので、読み込んでも保存できません";
		let { storage: i } = e;
		e = {
			...t(),
			...e,
			storage: i ? c(i) : this.#e.storage
		}, await n?.();
		let a = i ? this.sys.userFiles : void 0, o;
		if (this.#s = !0, this.#d(async () => {
			try {
				await a?.replace(e.storage);
				try {
					await this.#u(e, !0)(), await a?.commit();
				} catch (e) {
					let t = "";
					throw await a?.revert().catch((e) => {
						t = ` ／ ${String(e)}`;
					}), await this.#u(this.#e, !0)().catch((e) => console.error(e)), `${String(e)}${t}`;
				}
			} catch (e) {
				o = { e };
			}
		}), await this.#c, this.#s = !1, this.#o = !1, o) throw this.flush(), `プレイデータを書けないので、読み込みを中止しました ${String(o.e)}`;
		return this.#e = e, this.#l(!0), e;
	}
};
export { i, l as n, r, a as t };

//# sourceMappingURL=SaveMng.js.map