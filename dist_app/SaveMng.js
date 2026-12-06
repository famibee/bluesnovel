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
	flush() {
		!this.#t || this.#s || (this.#a ? this.#o = !0 : (this.#l(), this.#a = setTimeout(() => {
			this.#a = void 0, this.#o && (this.#o = !1, this.flush());
		}, 500)));
	}
	#a;
	#o = !1;
	#s = !1;
	flushed() {
		return this.#c;
	}
	#c = Promise.resolve();
	#l() {
		this.#d(this.#u(this.#e));
	}
	#u(e) {
		let t = JSON.stringify(e.sys), n = JSON.stringify(e.mark), r = JSON.stringify(e.kidoku), { crypto: i, userFiles: a } = this.sys, o = a ? "{}" : JSON.stringify(e.storage);
		return async () => {
			let e = i ? {
				sys: await this.sys.enc(t),
				mark: await this.sys.enc(n),
				kidoku: await this.sys.enc(r),
				storage: await this.sys.enc(o)
			} : {
				sys: JSON.parse(t),
				mark: JSON.parse(n),
				kidoku: JSON.parse(r),
				storage: JSON.parse(o)
			};
			await this.sys.storeFlush(this.ns, e);
		};
	}
	#d(e) {
		this.#n || (this.#c = this.#c.then(e).catch((e) => console.error("SaveMng #write failed:", e)));
	}
	getFile(e) {
		return this.#e.storage[s(e)];
	}
	putFile(e, t) {
		e = s(e), this.#e.storage[e] = t;
		let { userFiles: n } = this.sys;
		n ? this.#d(() => n.put(e, t)) : this.flush();
	}
	getMark(e) {
		return this.#e.mark[String(e)];
	}
	setMark(e, t) {
		this.#e.mark[String(e)] = t, this.flush();
	}
	eraseMark(e) {
		delete this.#e.mark[String(e)];
		let t = o(e);
		for (let e of this.#f(t)) delete this.#e.storage[e];
		let { userFiles: n } = this.sys;
		n && this.#d(() => n.remove(t)), this.flush();
	}
	copyMark(e, t) {
		let n = this.getMark(e);
		if (!n) throw `from:${String(e)} のセーブデータは存在しません`;
		if (i(n)) throw `from:${String(e)} ${a}`;
		let r = o(e), s = o(t);
		for (let e of this.#f(r)) this.#e.storage[s + e.slice(r.length)] = this.#e.storage[e];
		let { userFiles: c } = this.sys;
		c && this.#d(() => c.copy(r, s)), this.setMark(t, { ...n });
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
		let { crypto: e, enc: t } = this.sys, r = JSON.stringify(this.#e), i = new Blob([e ? await t(r) : r], { type: "text/json" }), a = URL.createObjectURL(i), o = document.createElement("a");
		o.href = a, o.download = `${e ? "" : "no_crypto_"}${this.ns}${u()}${n}`, o.click(), URL.revokeObjectURL(a);
	}
	async import(e) {
		let t = await (await new Promise((e, t) => {
			let r = document.createElement("input");
			r.type = "file", r.accept = `${n}, text/plain`, r.onchange = () => {
				let n = r.files?.[0];
				n ? e(n) : t(/* @__PURE__ */ Error("ファイル選択に失敗しました"));
			}, r.click();
		})).text(), r = await (async () => {
			try {
				return JSON.parse(t);
			} catch {
				return JSON.parse(await this.sys.dec("json", t));
			}
		})();
		return this.importData(r, e);
	}
	async importData(e, n) {
		let r = e?.sys?.["const.sn.cfg.ns"];
		if (r !== this.ns) throw `別のゲーム【プロジェクト名=${String(r)}】のプレイデータです`;
		if (this.#n) throw "セーブデータを読めなかったので、読み込んでも保存できません";
		e = {
			...t(),
			...e
		}, e.storage = c(e.storage), await n?.();
		let { userFiles: i } = this.sys, a;
		if (this.#s = !0, this.#d(async () => {
			try {
				await i?.replace(e.storage);
				try {
					await this.#u(e)(), await i?.commit();
				} catch (e) {
					let t = "";
					throw await i?.revert().catch((e) => {
						t = ` ／ ${String(e)}`;
					}), await this.#u(this.#e)().catch((e) => console.error(e)), `${String(e)}${t}`;
				}
			} catch (e) {
				a = { e };
			}
		}), await this.#c, this.#s = !1, a) throw this.flush(), `プレイデータを書けないので、読み込みを中止しました ${String(a.e)}`;
		return this.#e = e, this.#l(), e;
	}
};
function u() {
	let e = /* @__PURE__ */ new Date(), t = (e) => String(e).padStart(2, "0");
	return `${String(e.getFullYear())}-${t(e.getMonth() + 1)}-${t(e.getDate())}_${t(e.getHours())}-${t(e.getMinutes())}-${t(e.getSeconds())}`;
}
export { i, l as n, r, a as t };

//# sourceMappingURL=SaveMng.js.map