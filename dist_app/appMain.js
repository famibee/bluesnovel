import e, { basename as t, dirname as n, extname as r, join as i, relative as a, resolve as o, sep as s } from "node:path";
import { BrowserWindow as c, app as l, dialog as u, ipcMain as d, nativeImage as f, net as p, protocol as m, screen as h, shell as g } from "electron";
import _ from "fs-extra";
import v from "electron-store";
import { copyFileSync as y, cpSync as b, renameSync as x, rmSync as S } from "node:fs";
import { createHash as C } from "node:crypto";
import { cp as w, mkdir as T, readFile as E, readdir as D, rename as O, rm as k, rmdir as A, stat as j, writeFile as M } from "node:fs/promises";
import N from "adm-zip";
import { pathToFileURL as P } from "node:url";
// src/isUnderDir.ts
function F(t, n, r = e) {
	let i = r.relative(r.resolve(t), n);
	return i !== ".." && !i.startsWith(".." + r.sep) && !r.isAbsolute(i);
}
// src/SaveThrottle.ts
var I = class {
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
}, ee = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp"
}, L = (e) => /^data_?\.json(\..*)?$/i.test(e.replace(/[. ]+$/, "")), R = (e) => e === ".DS_Store" || e.startsWith("._");
function z(e, t) {
	return e.subarray(0, 4).toString("hex") === "89504e47" ? "image/png" : e.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" : e.subarray(8, 12).toString("latin1") === "WEBP" ? "image/webp" : ee[r(t).toLowerCase()] ?? "application/octet-stream";
}
async function B(e, t) {
	await T(n(e), { recursive: !0 }), await M(e, Buffer.from(t.slice(t.indexOf(",") + 1), "base64"));
}
async function V(e, t) {
	await T(n(t), { recursive: !0 }), await O(e, t);
}
var H = class {
	#e;
	constructor(e) {
		this.#e = o(e);
	}
	#t(e) {
		let t = o(this.#e, e);
		if (!t.startsWith(this.#e + s)) throw Error(`userdata:/ の外は指定できません fn:${e}`);
		if (L(a(this.#e, t))) throw Error(`保存データと同じ名前は指定できません fn:${e}`);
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
			let n = o(e.parentPath, e.name), r = a(this.#e, n).split(s).join("/");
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
		if (r) throw Error(`読めなかったファイルと同じ名前があるので、入れ替えません fn:${a(this.#e, r[0])}`);
		let i = String(Date.now()), s = this.#o("import", i), c = this.#o("old", i), l = this.#a = {
			id: i,
			aOld: [],
			aNew: []
		}, u = (e, t) => o(e, a(this.#e, t));
		try {
			for (let [e, n] of t) await B(u(s, e), n);
			await M(this.#o("swap", i), JSON.stringify({
				sig: await this.#c(),
				aNew: t.map(([e]) => a(this.#e, e))
			}));
			let e = [];
			for (let t of await this.#n(!0)) {
				let n = o(t.parentPath, t.name);
				L(a(this.#e, n)) || (t.isDirectory() ? e.push(n) : this.#r.has(n) || (await V(n, u(c, n)), l.aOld.push(n)));
			}
			for (let t of e.sort((e, t) => t.length - e.length)) await A(t).catch((e) => {
				if (e.code !== "ENOTEMPTY") throw e;
			});
			for (let [e] of t) await V(u(s, e), e).then(() => {
				l.aNew.push(e);
			}, (e) => {
				if (e.code !== "ENOENT") throw e;
			});
		} catch (e) {
			throw await this.revert(e), e;
		} finally {
			await this.#s(s);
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
		let i = this.#o("old", t), s = 0, c = () => {
			++s;
		};
		for (let e of r) await k(e, { force: !0 }).catch(c);
		for (let e of n) await V(o(i, a(this.#e, e)), e).catch(c);
		if (s === 0) {
			await this.#s(i), await this.#s(this.#o("swap", t));
			return;
		}
		let l = this.#o("kept", t);
		throw await O(i, l), await this.#s(this.#o("swap", t)), Error(`${String(s)}件を元へ戻せませんでした。前の中身は ${l} にあります ${String(e ?? "")}`);
	}
	rmAfter = (e) => k(e, {
		recursive: !0,
		force: !0
	});
	#s(e) {
		return this.rmAfter(e).catch((t) => console.error(`作業用の物を消せません ${e}`, t));
	}
	async #c() {
		return (await Promise.all(["data.json", "data_.json"].map((e) => E(o(this.#e, e)).then((e) => C("sha1").update(e).digest("hex"), () => "-")))).join(" ");
	}
	async #l() {
		let e = n(this.#e), r = t(this.#e), i = await D(e).catch(() => []);
		for (let t of i) {
			if (!t.startsWith(`${r}.swap-`)) continue;
			let n = t.slice(`${r}.swap-`.length), i = this.#o("old", n);
			try {
				let { sig: r, aNew: a } = JSON.parse(await E(o(e, t), "utf8"));
				r === await this.#c() ? await this.#u(n, a) : await this.#s(i);
			} catch (e) {
				console.error(`退けた画像を戻せません。前の中身は ${this.#o("kept", n)} にあります`, e), await O(i, this.#o("kept", n)).catch((e) => console.error(e));
			}
			await this.#s(this.#o("swap", n));
		}
		for (let t of i) (t.startsWith(`${r}.import-`) || t.startsWith(`${r}.done-`)) && await this.#s(o(e, t));
	}
	async #u(e, t) {
		let n = this.#o("old", e), r = this.#o("import", e), i = (e) => j(e).then(() => !0, (e) => {
			if (e.code === "ENOENT") return !1;
			throw e;
		});
		for (let e of t) await i(o(r, e)) || await k(this.#t(e), { force: !0 });
		if (await i(n)) {
			for (let e of await D(n, {
				recursive: !0,
				withFileTypes: !0
			})) {
				if (e.isDirectory()) continue;
				let t = o(e.parentPath, e.name);
				await V(t, o(this.#e, a(n, t)));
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
		let i = o(n.parentPath, n.name), c = a(e, i).split(s).join("/");
		c !== t && L(c) || r.addFile(c, await E(i));
	}
	await r.writeZipPromise(n);
}
async function W(e, t = "data.json") {
	if (r(e).toLowerCase() === ".swpd") return { tx: await E(e, "utf8") };
	let n, i = {};
	for (let r of new N(e).getEntries()) {
		let e = r.entryName, a = e.slice(e.lastIndexOf("/") + 1);
		if (!(r.isDirectory || R(a) || e.startsWith("__MACOSX/"))) {
			if (e === "data.json" || e === "data_.json") (e === t || n === void 0) && (n = r.getData().toString("utf8"));
			else if (!L(e)) {
				let t = r.getData();
				i[e] = `data:${z(t, e)};base64,${t.toString("base64")}`;
			}
		}
	}
	if (n === void 0) throw Error("プレイデータのファイルではありません");
	return {
		tx: n,
		files: i
	};
}
// src/appMain_cmn.ts
var { appendFile: G, copy: K, ensureFile: q, existsSync: J, outputFile: Y, remove: X, writeFile: Z, readFile: Q } = _, $ = class e {
	bw;
	version;
	static init(t) {
		e.#e = t, v.initRenderer();
	}
	static #e;
	#t;
	#n = {
		getAppPath: l.getAppPath(),
		isPackaged: l.isPackaged,
		downloads: l.getPath("downloads"),
		userData: l.getPath("userData"),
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
		}), s.handle("existsSync", (e, t) => J(t)), s.handle("copy", (e, t, n) => K(t, n)), s.handle("remove", (e, t) => X(t)), s.handle("ensureFile", (e, t) => q(t)), s.handle("readFile", (e, t, n) => Q(t, n)), s.handle("writeFile", (e, t, n, r) => Z(t, n, r)), s.handle("appendFile", (e, t, n) => G(t, n).catch((e) => console.error(e))), s.handle("outputFile", (e, t, n) => Y(t, n).catch((e) => console.error(e))), s.handle("win_close", () => r.close()), s.handle("win_setTitle", (e, t) => r.setTitle(t)), s.handle("showMessageBox", (e, t) => u.showMessageBox(r, t)), s.handle("showOpenDialog", (e, t) => u.showOpenDialog(r, t));
		let c = async (e, t) => {
			let n;
			return Promise.race([e, new Promise((e, r) => {
				n = setTimeout(() => r(/* @__PURE__ */ Error(`${t}が時間内に返りません`)), 3e3);
			})]).finally(() => clearTimeout(n));
		}, d = async (e) => {
			let t = r.webContents;
			if (t.debugger.isAttached()) return console.error("capturePage: すでにデバッガが使われているので capturePage() で撮ります"), c(t.capturePage(e), "capturePage()");
			try {
				t.debugger.attach("1.3");
			} catch (n) {
				return console.error(`capturePage: デバッガを使えないので capturePage() で撮ります ${String(n)}`), c(t.capturePage(e), "capturePage()");
			}
			try {
				let { data: n } = await c(t.debugger.sendCommand("Page.captureScreenshot", {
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
				return f.createFromBuffer(Buffer.from(n, "base64"));
			} catch (n) {
				return console.error(`capturePage: Page.captureScreenshot に失敗したので capturePage() で撮ります ${String(n)}`), await c(t.capturePage(e), "capturePage()");
			} finally {
				try {
					t.debugger.detach();
				} catch {}
			}
		}, p = Promise.resolve(), m = (e) => {
			let t = p.then(() => d(e), () => d(e));
			return p = t.catch(() => {}), t;
		};
		s.handle("capturePage", async (e, t, n, r, i) => {
			let a = await m(t);
			if (a.isEmpty()) throw Error("撮影した画像が空です");
			let o = a.resize({
				width: n,
				height: r,
				quality: "best"
			});
			return i === "image/jpeg" ? `data:image/jpeg;base64,${o.toJPEG(80).toString("base64")}` : o.toDataURL();
		}), s.handle("savePic", async (e, t, n) => {
			let r = l.getPath("downloads"), a = i(r, t);
			if (!F(r, a)) throw Error(`ダウンロードフォルダの外は指定できません fn:${t}`);
			await q(a), await Z(a, Buffer.from(n.slice(n.indexOf(",") + 1), "base64"));
		}), s.handle("navigate_to", async (e, t) => {
			let { protocol: n, href: r } = new URL(t);
			if (![
				"http:",
				"https:",
				"mailto:"
			].includes(n)) throw Error(`開けないURLです url:${t}`);
			await g.openExternal(r);
		});
		let h, _, C = new I((e) => {
			h.store = e;
		});
		r.on("close", C.flush), s.handle("Store", (e, t) => {
			C.flush();
			let n = () => {
				let e = new v(t);
				return e.size > 0 && !e.has("storage") && r(), e;
			}, r = () => {
				let e = `${t.cwd}.honke-${t.name}`;
				J(e) || (S(`${e}.tmp`, {
					recursive: !0,
					force: !0
				}), b(t.cwd, `${e}.tmp`, { recursive: !0 }), x(`${e}.tmp`, e));
			}, i = (e) => {
				h = e, _ = new H(t.cwd);
			};
			try {
				return i(n()), "";
			} catch (e) {
				if (!(e instanceof SyntaxError)) throw e;
				r();
				let n = `${t.name}.json.${String(Date.now())}.bak`;
				return x(`${t.cwd}/${t.name}.json`, `${t.cwd}/${n}`), console.error("Store read failed:", e), i(new v(t)), n;
			}
		}), s.handle("flush", (e, t, n) => C.put(t, n)), s.handle("Store_isEmpty", () => (C.flush(), h.size === 0)), s.handle("Store_get", () => (C.flush(), h.store)), s.handle("Store_backup", () => {
			C.flush(), y(h.path, `${h.path}.${String(Date.now())}.broken.bak`);
		}), s.handle("userFiles_load", () => _.load()), s.handle("userFile_put", (e, t, n) => _.put(t, n)), s.handle("userFiles_replace", (e, t) => _.replace(t)), s.handle("userFiles_commit", () => _.commit()), s.handle("userFiles_revert", () => _.revert()), s.handle("userFiles_copy", (e, t, n) => _.copy(t, n)), s.handle("userFiles_remove", (e, t) => _.remove(t)), s.handle("playData_export", (e, r) => (C.flush(), U(n(h.path), t(h.path), i(l.getPath("downloads"), t(r))))), s.handle("playData_import", async () => {
			let { canceled: e, filePaths: [n] } = await u.showOpenDialog(r, {
				title: "play data import",
				filters: [{
					name: "sn import",
					extensions: ["spd", "swpd"]
				}],
				properties: ["openFile"]
			});
			return e || !n ? void 0 : W(n, t(h.path));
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
		let e = h.getCursorScreenPoint(), t = h.getDisplayNearestPoint(e);
		this.#d = t.workAreaSize;
	}
	#d;
	#f(e, t, n, r) {
		return h.getAllDisplays().some(({ bounds: i }) => e >= i.x && t >= i.y && e + n <= i.x + i.width && t + r <= i.y + i.height);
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
}, te = class {
	#e = [];
	#t = [];
	on(e, t) {
		this.#e.push(e), d.on(e, t);
	}
	handle(e, t) {
		this.#t.push(e), d.handle(e, t);
	}
	dispose() {
		this.#e.forEach((e) => d.removeAllListeners(e)), this.#e = [], this.#t.forEach((e) => d.removeHandler(e)), this.#t = [];
	}
}, ne = class {
	send(e, t, ...n) {
		e.send(t, ...n);
	}
}, re = class e extends $ {
	static registerScheme(e = "app") {
		m.registerSchemesAsPrivileged([{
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
		m.handle(t, (t) => {
			let { pathname: n } = new URL(t.url), r = o(e, decodeURIComponent(n).replace(/^\/+/, ""));
			return F(e, r) ? p.fetch(P(r).toString()).catch(() => new Response("Not Found", {
				status: 404,
				statusText: "Not Found"
			})) : new Response("Forbidden", { status: 403 });
		});
	}
	static initRenderer(t, n, r = "") {
		let i, a = () => {};
		try {
			$.init(new te()), i = new c({
				show: !1,
				minWidth: 300,
				minHeight: 300,
				acceptFirstMouse: !0,
				maximizable: !1,
				webPreferences: {
					preload: t,
					sandbox: !1
				}
			});
			let o = new e(i, n, r);
			a = () => o.openDevTools();
		} catch (e) {
			throw console.error(`early err:${String(e)}`), a(), "initRenderer error";
		}
		return i;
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