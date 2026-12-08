import { BrowserWindow as e, app as t, dialog as n, ipcMain as r, net as i, protocol as a, screen as o, shell as s } from "electron";
import c from "fs-extra";
import l from "electron-store";
import { copyFileSync as u, cpSync as d, renameSync as f, rmSync as p } from "node:fs";
import m, { basename as h, dirname as g, extname as _, join as v, relative as y, resolve as b, sep as x } from "node:path";
import { createHash as S } from "node:crypto";
import { cp as C, mkdir as w, readFile as T, readdir as E, rename as D, rm as O, rmdir as k, stat as A, writeFile as j } from "node:fs/promises";
import M from "adm-zip";
import { pathToFileURL as N } from "node:url";
// src/SaveThrottle.ts
var P = class {
	write;
	msec;
	#e;
	#t;
	constructor(e, t = 500) {
		this.write = e, this.msec = t;
	}
	put(e, t = !1) {
		t ? (this.#e = void 0, this.write(e)) : (this.#e = { v: e }, this.#t || (this.flush(), this.#n()));
	}
	flush = () => {
		let e = this.#e;
		if (e) {
			this.#e = void 0;
			try {
				this.write(e.v);
			} catch (e) {
				console.error(`セーブデータの書き込みに失敗しました ${String(e)}`);
			}
		}
	};
	#n() {
		this.#t = setTimeout(() => {
			this.#t = void 0, this.#e && (this.flush(), this.#n());
		}, this.msec);
	}
}, F = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp"
}, I = (e) => /^data_?\.json(\..*)?$/i.test(e.replace(/[. ]+$/, "")), L = (e) => e === ".DS_Store" || e.startsWith("._");
function R(e, t) {
	return e.subarray(0, 4).toString("hex") === "89504e47" ? "image/png" : e.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" : e.subarray(8, 12).toString("latin1") === "WEBP" ? "image/webp" : F[_(t).toLowerCase()] ?? "application/octet-stream";
}
async function z(e, t) {
	await w(g(e), { recursive: !0 }), await j(e, Buffer.from(t.slice(t.indexOf(",") + 1), "base64"));
}
async function B(e, t) {
	await w(g(t), { recursive: !0 }), await D(e, t);
}
var V = class {
	#e;
	constructor(e) {
		this.#e = b(e);
	}
	#t(e) {
		let t = b(this.#e, e);
		if (!t.startsWith(this.#e + x)) throw Error(`userdata:/ の外は指定できません fn:${e}`);
		if (I(y(this.#e, t))) throw Error(`保存データと同じ名前は指定できません fn:${e}`);
		return t;
	}
	#n(e) {
		return E(this.#e, {
			recursive: e,
			withFileTypes: !0
		}).catch((e) => {
			if (e.code === "ENOENT") return [];
			throw e;
		});
	}
	#r = /* @__PURE__ */ new Set();
	#i = !1;
	readBytes = (e) => T(e);
	async load() {
		await this.#l().catch((e) => console.error("userdata:/ の入れ替えの後始末に失敗しました", e)), this.#r.clear(), this.#i = !0;
		let e = await this.#n(!0);
		this.#i = !1;
		let t = {};
		return await Promise.all(e.filter((e) => e.isFile() && !L(e.name)).map(async (e) => {
			let n = b(e.parentPath, e.name), r = y(this.#e, n).split(x).join("/");
			if (!I(r)) try {
				let e = await this.readBytes(n);
				t[r] = `data:${R(e, r)};base64,${e.toString("base64")}`;
			} catch (e) {
				this.#r.add(n), console.error(`userdata:/ を読めません fn:${r}`, e);
			}
		})), t;
	}
	async put(e, t) {
		await z(this.#t(e), t);
	}
	#a;
	#o(e, t) {
		return `${this.#e}.${e}-${t}`;
	}
	async replace(e) {
		let t = Object.entries(e).map(([e, t]) => [this.#t(e), t]);
		if (this.#i) throw Error("userdata:/ の一覧を読めなかったので、入れ替えません");
		let n = new Set([...this.#r].map((e) => e.toLowerCase())), r = t.find(([e]) => n.has(e.toLowerCase()));
		if (r) throw Error(`読めなかったファイルと同じ名前があるので、入れ替えません fn:${y(this.#e, r[0])}`);
		let i = String(Date.now()), a = this.#o("import", i), o = this.#o("old", i), s = this.#a = {
			id: i,
			aOld: [],
			aNew: []
		}, c = (e, t) => b(e, y(this.#e, t));
		try {
			for (let [e, n] of t) await z(c(a, e), n);
			await j(this.#o("swap", i), JSON.stringify({
				sig: await this.#c(),
				aNew: t.map(([e]) => y(this.#e, e))
			}));
			let e = [];
			for (let t of await this.#n(!0)) {
				let n = b(t.parentPath, t.name);
				I(y(this.#e, n)) || (t.isDirectory() ? e.push(n) : this.#r.has(n) || (await B(n, c(o, n)), s.aOld.push(n)));
			}
			for (let t of e.sort((e, t) => t.length - e.length)) await k(t).catch((e) => {
				if (e.code !== "ENOTEMPTY") throw e;
			});
			for (let [e] of t) await B(c(a, e), e).then(() => {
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
		await O(this.#o("swap", e), { force: !0 }), this.#a = void 0;
		let t = this.#o("done", e);
		await D(this.#o("old", e), t).then(() => this.#s(t), (e) => {
			e.code !== "ENOENT" && console.error("退けた画像を片付けられません", e);
		});
	}
	async revert(e) {
		if (!this.#a) return;
		let { id: t, aOld: n, aNew: r } = this.#a;
		this.#a = void 0;
		let i = this.#o("old", t), a = 0, o = () => {
			++a;
		};
		for (let e of r) await O(e, { force: !0 }).catch(o);
		for (let e of n) await B(b(i, y(this.#e, e)), e).catch(o);
		if (a === 0) {
			await this.#s(i), await this.#s(this.#o("swap", t));
			return;
		}
		let s = this.#o("kept", t);
		throw await D(i, s), await this.#s(this.#o("swap", t)), Error(`${String(a)}件を元へ戻せませんでした。前の中身は ${s} にあります ${String(e ?? "")}`);
	}
	rmAfter = (e) => O(e, {
		recursive: !0,
		force: !0
	});
	#s(e) {
		return this.rmAfter(e).catch((t) => console.error(`作業用の物を消せません ${e}`, t));
	}
	async #c() {
		return (await Promise.all(["data.json", "data_.json"].map((e) => T(b(this.#e, e)).then((e) => S("sha1").update(e).digest("hex"), () => "-")))).join(" ");
	}
	async #l() {
		let e = g(this.#e), t = h(this.#e), n = await E(e).catch(() => []);
		for (let r of n) {
			if (!r.startsWith(`${t}.swap-`)) continue;
			let n = r.slice(`${t}.swap-`.length), i = this.#o("old", n);
			try {
				let { sig: t, aNew: a } = JSON.parse(await T(b(e, r), "utf8"));
				t === await this.#c() ? await this.#u(n, a) : await this.#s(i);
			} catch (e) {
				console.error(`退けた画像を戻せません。前の中身は ${this.#o("kept", n)} にあります`, e), await D(i, this.#o("kept", n)).catch((e) => console.error(e));
			}
			await this.#s(this.#o("swap", n));
		}
		for (let r of n) (r.startsWith(`${t}.import-`) || r.startsWith(`${t}.done-`)) && await this.#s(b(e, r));
	}
	async #u(e, t) {
		let n = this.#o("old", e), r = this.#o("import", e), i = (e) => A(e).then(() => !0, (e) => {
			if (e.code === "ENOENT") return !1;
			throw e;
		});
		for (let e of t) await i(b(r, e)) || await O(this.#t(e), { force: !0 });
		if (await i(n)) {
			for (let e of await E(n, {
				recursive: !0,
				withFileTypes: !0
			})) {
				if (e.isDirectory()) continue;
				let t = b(e.parentPath, e.name);
				await B(t, b(this.#e, y(n, t)));
			}
			await this.#s(n);
		}
	}
	async copy(e, t) {
		let n = this.#t(e), r = this.#t(t);
		await C(n, r, { recursive: !0 }).catch((e) => {
			if (e.code !== "ENOENT") throw e;
		});
	}
	async remove(e) {
		await O(this.#t(e), {
			recursive: !0,
			force: !0
		});
	}
};
// src/SaveZip.ts
async function H(e, t, n) {
	let r = new M();
	for (let n of await E(e, {
		recursive: !0,
		withFileTypes: !0
	})) {
		if (!n.isFile() || L(n.name)) continue;
		let i = b(n.parentPath, n.name), a = y(e, i).split(x).join("/");
		a !== t && I(a) || r.addFile(a, await T(i));
	}
	await r.writeZipPromise(n);
}
async function U(e, t = "data.json") {
	if (_(e).toLowerCase() === ".swpd") return { tx: await T(e, "utf8") };
	let n, r = {};
	for (let i of new M(e).getEntries()) {
		let e = i.entryName, a = e.slice(e.lastIndexOf("/") + 1);
		if (!(i.isDirectory || L(a) || e.startsWith("__MACOSX/"))) {
			if (e === "data.json" || e === "data_.json") (e === t || n === void 0) && (n = i.getData().toString("utf8"));
			else if (!I(e)) {
				let t = i.getData();
				r[e] = `data:${R(t, e)};base64,${t.toString("base64")}`;
			}
		}
	}
	if (n === void 0) throw Error("プレイデータのファイルではありません");
	return {
		tx: n,
		files: r
	};
}
// src/appMain_cmn.ts
var { appendFile: W, copy: G, ensureFile: K, existsSync: q, outputFile: J, remove: Y, writeFile: X, readFile: Z } = c, Q = class e {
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
	constructor(r, i, a = "") {
		this.bw = r, this.version = i;
		let o = e.#e;
		this.#t = process.platform === "win32", r.webContents.on("devtools-opened", () => this.#l()), o.handle("openDevTools", () => r.webContents.openDevTools()), this.#n.getVersion = i, this.#n.homepage = a, o.handle("getInfo", () => this.#n), o.handle("inited", (e, t, n) => this.#s(t, n)), o.handle("fetch", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				txt: await n.text()
			};
		}), o.handle("fetchAb", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				ab: await n.arrayBuffer()
			};
		}), o.handle("existsSync", (e, t) => q(t)), o.handle("copy", (e, t, n) => G(t, n)), o.handle("remove", (e, t) => Y(t)), o.handle("ensureFile", (e, t) => K(t)), o.handle("readFile", (e, t, n) => Z(t, n)), o.handle("writeFile", (e, t, n, r) => X(t, n, r)), o.handle("appendFile", (e, t, n) => W(t, n).catch((e) => console.error(e))), o.handle("outputFile", (e, t, n) => J(t, n).catch((e) => console.error(e))), o.handle("win_close", () => r.close()), o.handle("win_setTitle", (e, t) => r.setTitle(t)), o.handle("showMessageBox", (e, t) => n.showMessageBox(r, t)), o.handle("showOpenDialog", (e, t) => n.showOpenDialog(r, t)), o.handle("capturePage", async (e, t, n, i, a) => {
			let o = (await r.webContents.capturePage(t)).resize({
				width: n,
				height: i,
				quality: "best"
			});
			return a === "image/jpeg" ? `data:image/jpeg;base64,${o.toJPEG(80).toString("base64")}` : o.toDataURL();
		}), o.handle("navigate_to", async (e, t) => {
			let { protocol: n, href: r } = new URL(t);
			if (![
				"http:",
				"https:",
				"mailto:"
			].includes(n)) throw Error(`開けないURLです url:${t}`);
			await s.openExternal(r);
		});
		let c, m, _ = new P((e) => {
			c.store = e;
		});
		r.on("close", _.flush), o.handle("Store", (e, t) => {
			_.flush();
			let n = () => {
				let e = new l(t);
				return e.size > 0 && !e.has("storage") && r(), e;
			}, r = () => {
				let e = `${t.cwd}.honke-${t.name}`;
				q(e) || (p(`${e}.tmp`, {
					recursive: !0,
					force: !0
				}), d(t.cwd, `${e}.tmp`, { recursive: !0 }), f(`${e}.tmp`, e));
			}, i = (e) => {
				c = e, m = new V(t.cwd);
			};
			try {
				return i(n()), "";
			} catch (e) {
				if (!(e instanceof SyntaxError)) throw e;
				r();
				let n = `${t.name}.json.${String(Date.now())}.bak`;
				return f(`${t.cwd}/${t.name}.json`, `${t.cwd}/${n}`), console.error("Store read failed:", e), i(new l(t)), n;
			}
		}), o.handle("flush", (e, t, n) => _.put(t, n)), o.handle("Store_isEmpty", () => (_.flush(), c.size === 0)), o.handle("Store_get", () => (_.flush(), c.store)), o.handle("Store_backup", () => {
			_.flush(), u(c.path, `${c.path}.${String(Date.now())}.broken.bak`);
		}), o.handle("userFiles_load", () => m.load()), o.handle("userFile_put", (e, t, n) => m.put(t, n)), o.handle("userFiles_replace", (e, t) => m.replace(t)), o.handle("userFiles_commit", () => m.commit()), o.handle("userFiles_revert", () => m.revert()), o.handle("userFiles_copy", (e, t, n) => m.copy(t, n)), o.handle("userFiles_remove", (e, t) => m.remove(t)), o.handle("playData_export", (e, n) => (_.flush(), H(g(c.path), h(c.path), v(t.getPath("downloads"), h(n))))), o.handle("playData_import", async () => {
			let { canceled: e, filePaths: [t] } = await n.showOpenDialog(r, {
				title: "play data import",
				filters: [{
					name: "sn import",
					extensions: ["spd", "swpd"]
				}],
				properties: ["openFile"]
			});
			return e || !t ? void 0 : U(t, h(c.path));
		}), o.handle("isSimpleFullScreen", () => r.simpleFullScreen), this.#t ? (o.handle("setSimpleFullScreen", (e, t) => {
			this.#p = () => {}, r.setSimpleFullScreen(t), t || (r.setPosition(this.#r, this.#i), r.setContentSize(this.#a, this.#o)), this.#p = () => this.#m();
		}), r.on("enter-full-screen", () => {
			this.#p = () => {}, r.setContentSize(this.#d.width, this.#d.height), this.#p = () => this.#m();
		}), r.on("leave-full-screen", () => {
			this.#g(!1, this.#r, this.#i, this.#a, this.#o);
		})) : o.handle("setSimpleFullScreen", (e, t) => {
			r.setSimpleFullScreen(t), t || r.setContentSize(this.#a, this.#o);
		}), o.handle("window", (e, t, n, r, i, a) => this.#g(t, n, r, i, a)), r.on("move", () => this.#p()), r.on("resize", () => this.#p()), this.#u();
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
		console.log(`fn:appMain.ts window c:${String(e)} (${String(t)},${String(n)},${String(r)},${String(i)}) scr(${String(this.#d.width)},${String(this.#d.height)})`);
		let a = e || !this.#f(t, n, r, i);
		this.#p = () => {};
		let o = this.#r = Math.round(a ? (this.#d.width - r) * .5 : t), s = this.#i = Math.round(a ? (this.#d.height - i) * .5 : n);
		this.bw.setPosition(o, s);
		let c = this.#a = Math.round(r), l = this.#o = Math.round(i);
		this.bw.setContentSize(c, l), a || this.#u(), this.sendSaveWinInf({
			x: o,
			y: s,
			w: c,
			h: l
		}), this.#p = () => this.#m();
	}
	sendShutdown() {}
	sendSaveWinInf(e) {}
	openDevTools = () => {};
};
// src/isUnderDir.ts
function $(e, t, n = m) {
	let r = n.relative(n.resolve(e), t);
	return r !== ".." && !r.startsWith(".." + n.sep) && !n.isAbsolute(r);
}
// src/IpcMain.ts
var ee = class {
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
}, te = class {
	send(e, t, ...n) {
		e.send(t, ...n);
	}
}, ne = class t extends Q {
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
			let { pathname: n } = new URL(t.url), r = b(e, decodeURIComponent(n).replace(/^\/+/, ""));
			return $(e, r) ? i.fetch(N(r).toString()).catch(() => new Response("Not Found", {
				status: 404,
				statusText: "Not Found"
			})) : new Response("Forbidden", { status: 403 });
		});
	}
	static initRenderer(n, r, i = "") {
		let a, o = () => {};
		try {
			Q.init(new ee()), a = new e({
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
	#e = new te();
	sendShutdown() {
		this.#e.send(this.bw.webContents, "shutdown");
	}
	sendSaveWinInf(e) {
		this.#e.send(this.bw.webContents, "save_win_inf", e);
	}
};
export { ne as appMain };

//# sourceMappingURL=appMain.js.map