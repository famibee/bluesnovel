import { BrowserWindow as e, app as t, dialog as n, ipcMain as r, nativeImage as i, net as a, protocol as o, screen as s, shell as c } from "electron";
import l from "fs-extra";
import u from "electron-store";
import { copyFileSync as d, cpSync as f, renameSync as p, rmSync as m } from "node:fs";
import h, { basename as g, dirname as _, extname as v, join as y, relative as b, resolve as x, sep as S } from "node:path";
import { createHash as C } from "node:crypto";
import { cp as w, mkdir as T, readFile as E, readdir as D, rename as O, rm as k, rmdir as A, stat as j, writeFile as M } from "node:fs/promises";
import N from "adm-zip";
import { pathToFileURL as P } from "node:url";
// src/SaveThrottle.ts
var F = class {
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
}, I = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp"
}, L = (e) => /^data_?\.json(\..*)?$/i.test(e.replace(/[. ]+$/, "")), R = (e) => e === ".DS_Store" || e.startsWith("._");
function z(e, t) {
	return e.subarray(0, 4).toString("hex") === "89504e47" ? "image/png" : e.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" : e.subarray(8, 12).toString("latin1") === "WEBP" ? "image/webp" : I[v(t).toLowerCase()] ?? "application/octet-stream";
}
async function B(e, t) {
	await T(_(e), { recursive: !0 }), await M(e, Buffer.from(t.slice(t.indexOf(",") + 1), "base64"));
}
async function V(e, t) {
	await T(_(t), { recursive: !0 }), await O(e, t);
}
var H = class {
	#e;
	constructor(e) {
		this.#e = x(e);
	}
	#t(e) {
		let t = x(this.#e, e);
		if (!t.startsWith(this.#e + S)) throw Error(`userdata:/ の外は指定できません fn:${e}`);
		if (L(b(this.#e, t))) throw Error(`保存データと同じ名前は指定できません fn:${e}`);
		return t;
	}
	#n(e) {
		return D(this.#e, {
			recursive: e,
			withFileTypes: !0
		}).catch((e) => {
			if (e.code === "ENOENT") return [];
			throw e;
		});
	}
	#r = /* @__PURE__ */ new Set();
	#i = !1;
	readBytes = (e) => E(e);
	async load() {
		await this.#l().catch((e) => console.error("userdata:/ の入れ替えの後始末に失敗しました", e)), this.#r.clear(), this.#i = !0;
		let e = await this.#n(!0);
		this.#i = !1;
		let t = {};
		return await Promise.all(e.filter((e) => e.isFile() && !R(e.name)).map(async (e) => {
			let n = x(e.parentPath, e.name), r = b(this.#e, n).split(S).join("/");
			if (!L(r)) try {
				let e = await this.readBytes(n);
				t[r] = `data:${z(e, r)};base64,${e.toString("base64")}`;
			} catch (e) {
				this.#r.add(n), console.error(`userdata:/ を読めません fn:${r}`, e);
			}
		})), t;
	}
	async put(e, t) {
		await B(this.#t(e), t);
	}
	#a;
	#o(e, t) {
		return `${this.#e}.${e}-${t}`;
	}
	async replace(e) {
		let t = Object.entries(e).map(([e, t]) => [this.#t(e), t]);
		if (this.#i) throw Error("userdata:/ の一覧を読めなかったので、入れ替えません");
		let n = new Set([...this.#r].map((e) => e.toLowerCase())), r = t.find(([e]) => n.has(e.toLowerCase()));
		if (r) throw Error(`読めなかったファイルと同じ名前があるので、入れ替えません fn:${b(this.#e, r[0])}`);
		let i = String(Date.now()), a = this.#o("import", i), o = this.#o("old", i), s = this.#a = {
			id: i,
			aOld: [],
			aNew: []
		}, c = (e, t) => x(e, b(this.#e, t));
		try {
			for (let [e, n] of t) await B(c(a, e), n);
			await M(this.#o("swap", i), JSON.stringify({
				sig: await this.#c(),
				aNew: t.map(([e]) => b(this.#e, e))
			}));
			let e = [];
			for (let t of await this.#n(!0)) {
				let n = x(t.parentPath, t.name);
				L(b(this.#e, n)) || (t.isDirectory() ? e.push(n) : this.#r.has(n) || (await V(n, c(o, n)), s.aOld.push(n)));
			}
			for (let t of e.sort((e, t) => t.length - e.length)) await A(t).catch((e) => {
				if (e.code !== "ENOTEMPTY") throw e;
			});
			for (let [e] of t) await V(c(a, e), e).then(() => {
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
		await k(this.#o("swap", e), { force: !0 }), this.#a = void 0;
		let t = this.#o("done", e);
		await O(this.#o("old", e), t).then(() => this.#s(t), (e) => {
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
		for (let e of r) await k(e, { force: !0 }).catch(o);
		for (let e of n) await V(x(i, b(this.#e, e)), e).catch(o);
		if (a === 0) {
			await this.#s(i), await this.#s(this.#o("swap", t));
			return;
		}
		let s = this.#o("kept", t);
		throw await O(i, s), await this.#s(this.#o("swap", t)), Error(`${String(a)}件を元へ戻せませんでした。前の中身は ${s} にあります ${String(e ?? "")}`);
	}
	rmAfter = (e) => k(e, {
		recursive: !0,
		force: !0
	});
	#s(e) {
		return this.rmAfter(e).catch((t) => console.error(`作業用の物を消せません ${e}`, t));
	}
	async #c() {
		return (await Promise.all(["data.json", "data_.json"].map((e) => E(x(this.#e, e)).then((e) => C("sha1").update(e).digest("hex"), () => "-")))).join(" ");
	}
	async #l() {
		let e = _(this.#e), t = g(this.#e), n = await D(e).catch(() => []);
		for (let r of n) {
			if (!r.startsWith(`${t}.swap-`)) continue;
			let n = r.slice(`${t}.swap-`.length), i = this.#o("old", n);
			try {
				let { sig: t, aNew: a } = JSON.parse(await E(x(e, r), "utf8"));
				t === await this.#c() ? await this.#u(n, a) : await this.#s(i);
			} catch (e) {
				console.error(`退けた画像を戻せません。前の中身は ${this.#o("kept", n)} にあります`, e), await O(i, this.#o("kept", n)).catch((e) => console.error(e));
			}
			await this.#s(this.#o("swap", n));
		}
		for (let r of n) (r.startsWith(`${t}.import-`) || r.startsWith(`${t}.done-`)) && await this.#s(x(e, r));
	}
	async #u(e, t) {
		let n = this.#o("old", e), r = this.#o("import", e), i = (e) => j(e).then(() => !0, (e) => {
			if (e.code === "ENOENT") return !1;
			throw e;
		});
		for (let e of t) await i(x(r, e)) || await k(this.#t(e), { force: !0 });
		if (await i(n)) {
			for (let e of await D(n, {
				recursive: !0,
				withFileTypes: !0
			})) {
				if (e.isDirectory()) continue;
				let t = x(e.parentPath, e.name);
				await V(t, x(this.#e, b(n, t)));
			}
			await this.#s(n);
		}
	}
	async copy(e, t) {
		let n = this.#t(e), r = this.#t(t);
		await w(n, r, { recursive: !0 }).catch((e) => {
			if (e.code !== "ENOENT") throw e;
		});
	}
	async remove(e) {
		await k(this.#t(e), {
			recursive: !0,
			force: !0
		});
	}
};
// src/SaveZip.ts
async function U(e, t, n) {
	let r = new N();
	for (let n of await D(e, {
		recursive: !0,
		withFileTypes: !0
	})) {
		if (!n.isFile() || R(n.name)) continue;
		let i = x(n.parentPath, n.name), a = b(e, i).split(S).join("/");
		a !== t && L(a) || r.addFile(a, await E(i));
	}
	await r.writeZipPromise(n);
}
async function W(e, t = "data.json") {
	if (v(e).toLowerCase() === ".swpd") return { tx: await E(e, "utf8") };
	let n, r = {};
	for (let i of new N(e).getEntries()) {
		let e = i.entryName, a = e.slice(e.lastIndexOf("/") + 1);
		if (!(i.isDirectory || R(a) || e.startsWith("__MACOSX/"))) {
			if (e === "data.json" || e === "data_.json") (e === t || n === void 0) && (n = i.getData().toString("utf8"));
			else if (!L(e)) {
				let t = i.getData();
				r[e] = `data:${z(t, e)};base64,${t.toString("base64")}`;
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
var { appendFile: G, copy: K, ensureFile: q, existsSync: J, outputFile: Y, remove: X, writeFile: Z, readFile: Q } = l, $ = class e {
	bw;
	version;
	static init(t) {
		e.#e = t, u.initRenderer();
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
	constructor(r, a, o = "") {
		this.bw = r, this.version = a;
		let s = e.#e;
		this.#t = process.platform === "win32", r.webContents.on("devtools-opened", () => this.#l()), s.handle("openDevTools", () => r.webContents.openDevTools()), this.#n.getVersion = a, this.#n.homepage = o, s.handle("getInfo", () => this.#n), s.handle("inited", (e, t, n) => this.#s(t, n)), s.handle("fetch", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				txt: await n.text()
			};
		}), s.handle("fetchAb", async (e, t) => {
			let n = await fetch(t, { cache: "no-store" });
			return {
				ok: n.ok,
				ab: await n.arrayBuffer()
			};
		}), s.handle("existsSync", (e, t) => J(t)), s.handle("copy", (e, t, n) => K(t, n)), s.handle("remove", (e, t) => X(t)), s.handle("ensureFile", (e, t) => q(t)), s.handle("readFile", (e, t, n) => Q(t, n)), s.handle("writeFile", (e, t, n, r) => Z(t, n, r)), s.handle("appendFile", (e, t, n) => G(t, n).catch((e) => console.error(e))), s.handle("outputFile", (e, t, n) => Y(t, n).catch((e) => console.error(e))), s.handle("win_close", () => r.close()), s.handle("win_setTitle", (e, t) => r.setTitle(t)), s.handle("showMessageBox", (e, t) => n.showMessageBox(r, t)), s.handle("showOpenDialog", (e, t) => n.showOpenDialog(r, t));
		let l = async (e, t) => {
			let n;
			return Promise.race([e, new Promise((e, r) => {
				n = setTimeout(() => r(/* @__PURE__ */ Error(`${t}が時間内に返りません`)), 3e3);
			})]).finally(() => clearTimeout(n));
		}, h = async (e) => {
			let t = r.webContents;
			if (t.debugger.isAttached()) return console.error("capturePage: すでにデバッガが使われているので capturePage() で撮ります"), l(t.capturePage(e), "capturePage()");
			try {
				t.debugger.attach("1.3");
			} catch (n) {
				return console.error(`capturePage: デバッガを使えないので capturePage() で撮ります ${String(n)}`), l(t.capturePage(e), "capturePage()");
			}
			try {
				let { data: n } = await l(t.debugger.sendCommand("Page.captureScreenshot", {
					format: "png",
					fromSurface: !0,
					clip: {
						x: e.x,
						y: e.y,
						width: e.width,
						height: e.height,
						scale: 1
					}
				}), "Page.captureScreenshot");
				return i.createFromBuffer(Buffer.from(n, "base64"));
			} catch (n) {
				return console.error(`capturePage: Page.captureScreenshot に失敗したので capturePage() で撮ります ${String(n)}`), await l(t.capturePage(e), "capturePage()");
			} finally {
				try {
					t.debugger.detach();
				} catch {}
			}
		}, v = Promise.resolve(), b = (e) => {
			let t = v.then(() => h(e), () => h(e));
			return v = t.catch(() => {}), t;
		};
		s.handle("capturePage", async (e, t, n, r, i) => {
			let a = await b(t);
			if (a.isEmpty()) throw Error("撮影した画像が空です");
			let o = a.resize({
				width: n,
				height: r,
				quality: "best"
			});
			return i === "image/jpeg" ? `data:image/jpeg;base64,${o.toJPEG(80).toString("base64")}` : o.toDataURL();
		}), s.handle("navigate_to", async (e, t) => {
			let { protocol: n, href: r } = new URL(t);
			if (![
				"http:",
				"https:",
				"mailto:"
			].includes(n)) throw Error(`開けないURLです url:${t}`);
			await c.openExternal(r);
		});
		let x, S, C = new F((e) => {
			x.store = e;
		});
		r.on("close", C.flush), s.handle("Store", (e, t) => {
			C.flush();
			let n = () => {
				let e = new u(t);
				return e.size > 0 && !e.has("storage") && r(), e;
			}, r = () => {
				let e = `${t.cwd}.honke-${t.name}`;
				J(e) || (m(`${e}.tmp`, {
					recursive: !0,
					force: !0
				}), f(t.cwd, `${e}.tmp`, { recursive: !0 }), p(`${e}.tmp`, e));
			}, i = (e) => {
				x = e, S = new H(t.cwd);
			};
			try {
				return i(n()), "";
			} catch (e) {
				if (!(e instanceof SyntaxError)) throw e;
				r();
				let n = `${t.name}.json.${String(Date.now())}.bak`;
				return p(`${t.cwd}/${t.name}.json`, `${t.cwd}/${n}`), console.error("Store read failed:", e), i(new u(t)), n;
			}
		}), s.handle("flush", (e, t, n) => C.put(t, n)), s.handle("Store_isEmpty", () => (C.flush(), x.size === 0)), s.handle("Store_get", () => (C.flush(), x.store)), s.handle("Store_backup", () => {
			C.flush(), d(x.path, `${x.path}.${String(Date.now())}.broken.bak`);
		}), s.handle("userFiles_load", () => S.load()), s.handle("userFile_put", (e, t, n) => S.put(t, n)), s.handle("userFiles_replace", (e, t) => S.replace(t)), s.handle("userFiles_commit", () => S.commit()), s.handle("userFiles_revert", () => S.revert()), s.handle("userFiles_copy", (e, t, n) => S.copy(t, n)), s.handle("userFiles_remove", (e, t) => S.remove(t)), s.handle("playData_export", (e, n) => (C.flush(), U(_(x.path), g(x.path), y(t.getPath("downloads"), g(n))))), s.handle("playData_import", async () => {
			let { canceled: e, filePaths: [t] } = await n.showOpenDialog(r, {
				title: "play data import",
				filters: [{
					name: "sn import",
					extensions: ["spd", "swpd"]
				}],
				properties: ["openFile"]
			});
			return e || !t ? void 0 : W(t, g(x.path));
		}), s.handle("isSimpleFullScreen", () => r.simpleFullScreen), this.#t ? (s.handle("setSimpleFullScreen", (e, t) => {
			this.#p = () => {}, r.setSimpleFullScreen(t), t || (r.setPosition(this.#r, this.#i), r.setContentSize(this.#a, this.#o)), this.#p = () => this.#m();
		}), r.on("enter-full-screen", () => {
			this.#p = () => {}, r.setContentSize(this.#d.width, this.#d.height), this.#p = () => this.#m();
		}), r.on("leave-full-screen", () => {
			this.#g(!1, this.#r, this.#i, this.#a, this.#o);
		})) : s.handle("setSimpleFullScreen", (e, t) => {
			r.setSimpleFullScreen(t), t || r.setContentSize(this.#a, this.#o);
		}), s.handle("window", (e, t, n, r, i, a) => this.#g(t, n, r, i, a)), r.on("move", () => this.#p()), r.on("resize", () => this.#p()), this.#u();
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
		let e = s.getCursorScreenPoint(), t = s.getDisplayNearestPoint(e);
		this.#d = t.workAreaSize;
	}
	#d;
	#f(e, t, n, r) {
		return s.getAllDisplays().some(({ bounds: i }) => e >= i.x && t >= i.y && e + n <= i.x + i.width && t + r <= i.y + i.height);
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
function ee(e, t, n = h) {
	let r = n.relative(n.resolve(e), t);
	return r !== ".." && !r.startsWith(".." + n.sep) && !n.isAbsolute(r);
}
// src/IpcMain.ts
var te = class {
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
}, ne = class {
	send(e, t, ...n) {
		e.send(t, ...n);
	}
}, re = class t extends $ {
	static registerScheme(e = "app") {
		o.registerSchemesAsPrivileged([{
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
		o.handle(t, (t) => {
			let { pathname: n } = new URL(t.url), r = x(e, decodeURIComponent(n).replace(/^\/+/, ""));
			return ee(e, r) ? a.fetch(P(r).toString()).catch(() => new Response("Not Found", {
				status: 404,
				statusText: "Not Found"
			})) : new Response("Forbidden", { status: 403 });
		});
	}
	static initRenderer(n, r, i = "") {
		let a, o = () => {};
		try {
			$.init(new te()), a = new e({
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
	#e = new ne();
	sendShutdown() {
		this.#e.send(this.bw.webContents, "shutdown");
	}
	sendSaveWinInf(e) {
		this.#e.send(this.bw.webContents, "save_win_inf", e);
	}
};
export { re as appMain };

//# sourceMappingURL=appMain.js.map