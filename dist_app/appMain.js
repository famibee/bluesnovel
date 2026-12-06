import { BrowserWindow as e, app as t, dialog as n, ipcMain as r, net as i, protocol as a, screen as o, shell as s } from "electron";
import c from "fs-extra";
import l from "electron-store";
import { copyFileSync as u, cpSync as d, renameSync as f, rmSync as p } from "node:fs";
import m from "adm-zip";
import { createHash as h } from "node:crypto";
import { cp as g, mkdir as _, readFile as v, readdir as y, rename as b, rm as x, rmdir as S, stat as C, writeFile as w } from "node:fs/promises";
import T, { basename as E, dirname as D, extname as O, relative as k, resolve as A, sep as j } from "node:path";
import { pathToFileURL as M } from "node:url";
// src/UserFiles.ts
var N = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp"
}, P = (e) => /^data_?\.json(\..*)?$/i.test(e.replace(/[. ]+$/, "")), F = (e) => e === ".DS_Store" || e.startsWith("._");
function I(e, t) {
	return e.subarray(0, 4).toString("hex") === "89504e47" ? "image/png" : e.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" : e.subarray(8, 12).toString("latin1") === "WEBP" ? "image/webp" : N[O(t).toLowerCase()] ?? "application/octet-stream";
}
async function L(e, t) {
	await _(D(e), { recursive: !0 }), await w(e, Buffer.from(t.slice(t.indexOf(",") + 1), "base64"));
}
async function R(e, t) {
	await _(D(t), { recursive: !0 }), await b(e, t);
}
var z = class {
	#e;
	constructor(e) {
		this.#e = A(e);
	}
	#t(e) {
		let t = A(this.#e, e);
		if (!t.startsWith(this.#e + j)) throw Error(`userdata:/ の外は指定できません fn:${e}`);
		if (P(k(this.#e, t))) throw Error(`保存データと同じ名前は指定できません fn:${e}`);
		return t;
	}
	#n(e) {
		return y(this.#e, {
			recursive: e,
			withFileTypes: !0
		}).catch((e) => {
			if (e.code === "ENOENT") return [];
			throw e;
		});
	}
	#r = /* @__PURE__ */ new Set();
	#i = !1;
	async load() {
		await this.#l().catch((e) => console.error("userdata:/ の入れ替えの後始末に失敗しました", e)), this.#r.clear(), this.#i = !0;
		let e = await this.#n(!0);
		this.#i = !1;
		let t = {};
		return await Promise.all(e.filter((e) => e.isFile() && !F(e.name)).map(async (e) => {
			let n = A(e.parentPath, e.name), r = k(this.#e, n).split(j).join("/");
			if (!P(r)) try {
				let e = await v(n);
				t[r] = `data:${I(e, r)};base64,${e.toString("base64")}`;
			} catch (e) {
				this.#r.add(n), console.error(`userdata:/ を読めません fn:${r}`, e);
			}
		})), t;
	}
	async put(e, t) {
		await L(this.#t(e), t);
	}
	#a;
	#o(e, t) {
		return `${this.#e}.${e}-${t}`;
	}
	async replace(e) {
		let t = Object.entries(e).map(([e, t]) => [this.#t(e), t]);
		if (this.#i) throw Error("userdata:/ の一覧を読めなかったので、入れ替えません");
		let n = new Set([...this.#r].map((e) => e.toLowerCase())), r = t.find(([e]) => n.has(e.toLowerCase()));
		if (r) throw Error(`読めなかったファイルと同じ名前があるので、入れ替えません fn:${k(this.#e, r[0])}`);
		let i = String(Date.now()), a = this.#o("import", i), o = this.#o("old", i), s = this.#a = {
			id: i,
			aOld: [],
			aNew: []
		}, c = (e, t) => A(e, k(this.#e, t));
		try {
			for (let [e, n] of t) await L(c(a, e), n);
			await w(this.#o("swap", i), JSON.stringify({
				sig: await this.#c(),
				aNew: t.map(([e]) => k(this.#e, e))
			}));
			let e = [];
			for (let t of await this.#n(!0)) {
				let n = A(t.parentPath, t.name);
				P(k(this.#e, n)) || (t.isDirectory() ? e.push(n) : this.#r.has(n) || (await R(n, c(o, n)), s.aOld.push(n)));
			}
			for (let t of e.sort((e, t) => t.length - e.length)) await S(t).catch((e) => {
				if (e.code !== "ENOTEMPTY") throw e;
			});
			for (let [e] of t) await R(c(a, e), e).then(() => {
				s.aNew.push(e);
			}, (e) => {
				if (e.code !== "ENOENT") throw e;
			});
		} catch (e) {
			throw await this.revert(e), e;
		} finally {
			await this.#s(a);
		}
	}
	async commit() {
		if (!this.#a) return;
		let { id: e } = this.#a;
		await x(this.#o("swap", e), { force: !0 }), this.#a = void 0;
		let t = this.#o("done", e);
		await b(this.#o("old", e), t).then(() => this.#s(t), (e) => {
			e.code !== "ENOENT" && console.error("退けた画像を片付けられません", e);
		});
	}
	async revert(e) {
		if (!this.#a) return;
		let { id: t, aOld: n, aNew: r } = this.#a;
		this.#a = void 0;
		let i = this.#o("old", t), a = 0;
		for (let e of r) await x(e, { force: !0 }).catch(() => {
			++a;
		});
		for (let e of n) await R(A(i, k(this.#e, e)), e).catch(() => {
			++a;
		});
		if (a === 0) {
			await this.#s(i), await this.#s(this.#o("swap", t));
			return;
		}
		let o = this.#o("kept", t);
		throw await b(i, o), await this.#s(this.#o("swap", t)), Error(`${String(a)}件を元へ戻せませんでした。前の中身は ${o} にあります ${String(e ?? "")}`);
	}
	rmAfter = (e) => x(e, {
		recursive: !0,
		force: !0
	});
	#s(e) {
		return this.rmAfter(e).catch((t) => console.error(`作業用の物を消せません ${e}`, t));
	}
	async #c() {
		return (await Promise.all(["data.json", "data_.json"].map((e) => v(A(this.#e, e)).then((e) => h("sha1").update(e).digest("hex"), () => "-")))).join(" ");
	}
	async #l() {
		let e = D(this.#e), t = E(this.#e), n = await y(e).catch(() => []);
		for (let r of n) {
			if (!r.startsWith(`${t}.swap-`)) continue;
			let n = r.slice(`${t}.swap-`.length), i = this.#o("old", n);
			try {
				let { sig: t, aNew: a } = JSON.parse(await v(A(e, r), "utf8"));
				t === await this.#c() ? await this.#u(n, a) : await this.#s(i);
			} catch (e) {
				console.error(`退けた画像を戻せません。前の中身は ${this.#o("kept", n)} にあります`, e), await b(i, this.#o("kept", n)).catch((e) => console.error(e));
			}
			await this.#s(this.#o("swap", n));
		}
		for (let r of n) (r.startsWith(`${t}.import-`) || r.startsWith(`${t}.done-`)) && await this.#s(A(e, r));
	}
	async #u(e, t) {
		let n = this.#o("old", e), r = this.#o("import", e), i = (e) => C(e).then(() => !0, (e) => {
			if (e.code === "ENOENT") return !1;
			throw e;
		});
		for (let e of t) await i(A(r, e)) || await x(this.#t(e), { force: !0 });
		if (await i(n)) {
			for (let e of await y(n, {
				recursive: !0,
				withFileTypes: !0
			})) {
				if (e.isDirectory()) continue;
				let t = A(e.parentPath, e.name);
				await R(t, A(this.#e, k(n, t)));
			}
			await this.#s(n);
		}
	}
	async copy(e, t) {
		let n = this.#t(e), r = this.#t(t);
		await g(n, r, { recursive: !0 }).catch((e) => {
			if (e.code !== "ENOENT") throw e;
		});
	}
	async remove(e) {
		await x(this.#t(e), {
			recursive: !0,
			force: !0
		});
	}
}, { appendFile: B, copy: V, ensureFile: H, existsSync: U, outputFile: W, remove: G, writeFile: K, readFile: q, ensureDir: J } = c, Y = class e {
	bw;
	version;
	static init(t) {
		e.#e = t, l.initRenderer();
	}
	static #e;
	#t;
	#n = {
		getAppPath: t.getAppPath(),
		isPackaged: t.isPackaged,
		downloads: t.getPath("downloads"),
		userData: t.getPath("userData"),
		getVersion: "",
		homepage: "",
		env: { ...process.env },
		platform: process.platform,
		arch: process.arch
	};
	#r = 0;
	#i = 0;
	#a = 0;
	#o = 0;
	constructor(t, r, i = "") {
		this.bw = t, this.version = r;
		let a = e.#e;
		this.#t = process.platform === "win32", t.webContents.on("devtools-opened", () => this.#l()), a.handle("openDevTools", () => t.webContents.openDevTools()), this.#n.getVersion = r, this.#n.homepage = i, a.handle("getInfo", () => this.#n), a.handle("inited", (e, t, n) => this.#s(t, n)), a.handle("fetch", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				txt: await n.text()
			};
		}), a.handle("fetchAb", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				ab: await n.arrayBuffer()
			};
		}), a.handle("existsSync", (e, t) => U(t)), a.handle("copy", (e, t, n) => V(t, n)), a.handle("remove", (e, t) => G(t)), a.handle("ensureFile", (e, t) => H(t)), a.handle("readFile", (e, t, n) => q(t, n)), a.handle("writeFile", (e, t, n, r) => K(t, n, r)), a.handle("appendFile", (e, t, n) => B(t, n).catch((e) => console.error(e))), a.handle("outputFile", (e, t, n) => W(t, n).catch((e) => console.error(e))), a.handle("win_close", () => t.close()), a.handle("win_setTitle", (e, n) => t.setTitle(n)), a.handle("showMessageBox", (e, r) => n.showMessageBox(t, r)), a.handle("showOpenDialog", (e, r) => n.showOpenDialog(t, r)), a.handle("capturePage", async (e, n, r, i, a) => {
			let o = (await t.webContents.capturePage(n)).resize({
				width: r,
				height: i,
				quality: "best"
			});
			return a === "image/jpeg" ? `data:image/jpeg;base64,${o.toJPEG(80).toString("base64")}` : o.toDataURL();
		}), a.handle("navigate_to", (e, t) => s.openExternal(t));
		let o, c;
		a.handle("Store", (e, t) => {
			let n = () => {
				let e = new l(t);
				return e.size > 0 && !e.has("storage") && r(), e;
			}, r = () => {
				let e = `${t.cwd}.honke-${t.name}`;
				U(e) || (p(`${e}.tmp`, {
					recursive: !0,
					force: !0
				}), d(t.cwd, `${e}.tmp`, { recursive: !0 }), f(`${e}.tmp`, e));
			}, i = (e) => {
				o = e, c = new z(t.cwd);
			};
			try {
				return i(n()), "";
			} catch (e) {
				if (!(e instanceof SyntaxError)) throw e;
				r();
				let n = `${t.name}.json.${String(Date.now())}.bak`;
				return f(`${t.cwd}/${t.name}.json`, `${t.cwd}/${n}`), console.error("Store read failed:", e), i(new l(t)), n;
			}
		}), a.handle("flush", (e, t) => {
			o.store = t;
		}), a.handle("Store_isEmpty", () => o.size === 0), a.handle("Store_get", () => o.store), a.handle("Store_backup", () => {
			u(o.path, `${o.path}.${String(Date.now())}.broken.bak`);
		}), a.handle("userFiles_load", () => c.load()), a.handle("userFile_put", (e, t, n) => c.put(t, n)), a.handle("userFiles_replace", (e, t) => c.replace(t)), a.handle("userFiles_commit", () => c.commit()), a.handle("userFiles_revert", () => c.revert()), a.handle("userFiles_copy", (e, t, n) => c.copy(t, n)), a.handle("userFiles_remove", (e, t) => c.remove(t)), a.handle("zip", async (e, t, n) => {
			let r = new m();
			r.addLocalFolder(t), await r.writeZipPromise(n);
		}), a.handle("unzip", async (e, t, n) => {
			let r = new m(t);
			await G(n), await J(n), r.extractAllTo(n, !0);
		}), a.handle("isSimpleFullScreen", () => t.simpleFullScreen), this.#t ? (a.handle("setSimpleFullScreen", (e, n) => {
			this.#p = () => {}, t.setSimpleFullScreen(n), n || (t.setPosition(this.#r, this.#i), t.setContentSize(this.#a, this.#o)), this.#p = () => this.#m();
		}), t.on("enter-full-screen", () => {
			this.#p = () => {}, t.setContentSize(this.#d.width, this.#d.height), this.#p = () => this.#m();
		}), t.on("leave-full-screen", () => {
			this.#g(!1, this.#r, this.#i, this.#a, this.#o);
		})) : a.handle("setSimpleFullScreen", (e, n) => {
			t.setSimpleFullScreen(n), n || t.setContentSize(this.#a, this.#o);
		}), a.handle("window", (e, t, n, r, i, a) => this.#g(t, n, r, i, a)), t.on("move", () => this.#p()), t.on("resize", () => this.#p()), this.#u();
	}
	#s(e, t) {
		let { width: n, height: r } = e.window, { c: i, x: a, y: o, w: s } = t;
		this.#c = n / r;
		let c = s === n ? r : s / this.#c;
		this.#t || this.bw.setAspectRatio(this.#c), this.#g(i, a, o, s, c), this.bw.show(), this.#p = () => this.#m(), e.debug.devtool ? (this.#l = () => {}, this.openDevTools = () => this.bw.webContents.openDevTools({ mode: "detach" }), this.openDevTools()) : this.#l = () => {
			this.bw.webContents.closeDevTools(), this.bw.setTitle("DevToolは禁止されています。許可する場合は【プロジェクト設定】の【devtool】をONに。"), this.sendShutdown();
		};
	}
	#c = 0;
	#l = () => this.bw.webContents.closeDevTools();
	#u() {
		let e = o.getCursorScreenPoint(), t = o.getDisplayNearestPoint(e);
		this.#d = t.workAreaSize;
	}
	#d;
	#f(e, t, n, r) {
		return o.getAllDisplays().some(({ bounds: i }) => e >= i.x && t >= i.y && e + n <= i.x + i.width && t + r <= i.y + i.height);
	}
	#p = () => {};
	#m() {
		if (this.#h) return;
		this.#p = () => {};
		let [e, t] = this.bw.getPosition(), [n, r] = this.bw.getContentSize();
		this.#h = setTimeout(() => {
			this.#h = void 0;
			let [i = 0, a = 0] = this.bw.getPosition(), [o = 0, s = 0] = this.bw.getContentSize();
			if (e !== i || t !== a || n !== o || r !== s) {
				this.#m();
				return;
			}
			this.#p = () => this.#m();
			let c = o, l = s;
			this.#t && (n === o ? l = o / this.#c : c = s * this.#c), this.#g(!1, i, a, c, l);
		}, 1e3 / 60 * 10);
	}
	#h = void 0;
	#g(e, t, n, r, i) {
		if (this.bw.simpleFullScreen) return;
		console.log(`fn:appMain.ts window c:${String(e)} (${String(t)},${String(n)},${String(r)},${String(i)}) scr(${String(this.#d.width)},${String(this.#d.height)})`), !e && !this.#f(t, n, r, i) && (e = !0), this.#p = () => {};
		let a = this.#r = Math.round(e ? (this.#d.width - r) * .5 : t), o = this.#i = Math.round(e ? (this.#d.height - i) * .5 : n);
		this.bw.setPosition(a, o);
		let s = this.#a = Math.round(r), c = this.#o = Math.round(i);
		this.bw.setContentSize(s, c), e || this.#u(), this.sendSaveWinInf({
			x: a,
			y: o,
			w: s,
			h: c
		}), this.#p = () => this.#m();
	}
	sendShutdown() {}
	sendSaveWinInf(e) {}
	openDevTools = () => {};
};
// src/isUnderDir.ts
function X(e, t, n = T) {
	let r = n.relative(n.resolve(e), t);
	return r !== ".." && !r.startsWith(".." + n.sep) && !n.isAbsolute(r);
}
// src/IpcMain.ts
var Z = class {
	#e = [];
	#t = [];
	on(e, t) {
		this.#e.push(e), r.on(e, t);
	}
	handle(e, t) {
		this.#t.push(e), r.handle(e, t);
	}
	dispose() {
		this.#e.forEach((e) => r.removeAllListeners(e)), this.#e = [], this.#t.forEach((e) => r.removeHandler(e)), this.#t = [];
	}
}, Q = class {
	send(e, t, ...n) {
		e.send(t, ...n);
	}
}, $ = class t extends Y {
	static registerScheme(e = "app") {
		a.registerSchemesAsPrivileged([{
			scheme: e,
			privileges: {
				standard: !0,
				secure: !0,
				supportFetchAPI: !0,
				stream: !0
			}
		}]);
	}
	static handleScheme(e, t = "app") {
		a.handle(t, (t) => {
			let { pathname: n } = new URL(t.url), r = A(e, decodeURIComponent(n).replace(/^\/+/, ""));
			return X(e, r) ? i.fetch(M(r).toString()) : new Response("Forbidden", { status: 403 });
		});
	}
	static initRenderer(n, r, i = "") {
		let a, o = () => {};
		try {
			Y.init(new Z()), a = new e({
				show: !1,
				minWidth: 300,
				minHeight: 300,
				acceptFirstMouse: !0,
				maximizable: !1,
				webPreferences: {
					preload: n,
					sandbox: !1
				}
			});
			let s = new t(a, r, i);
			o = () => s.openDevTools();
		} catch (e) {
			throw console.error(`early err:${String(e)}`), o(), "initRenderer error";
		}
		return a;
	}
	#e = new Q();
	sendShutdown() {
		this.#e.send(this.bw.webContents, "shutdown");
	}
	sendSaveWinInf(e) {
		this.#e.send(this.bw.webContents, "save_win_inf", e);
	}
};
export { $ as appMain };

//# sourceMappingURL=appMain.js.map