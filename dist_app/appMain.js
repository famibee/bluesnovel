import _, { basename as $, dirname as n, extname as r, join as i, relative as a, resolve as o, sep as s } from "node:path";
import { BrowserWindow as c, app as l, dialog as u, ipcMain as d, nativeImage as f, net as p, protocol as m, screen as h, shell as g } from "electron";
import e from "fs-extra";
import v from "electron-store";
import { copyFileSync as y, cpSync as b, renameSync as x, rmSync as S } from "node:fs";
import { createHash as C } from "node:crypto";
import { cp as w, mkdir as T, readFile as E, readdir as D, rename as O, rm as k, rmdir as A, stat as j, writeFile as M } from "node:fs/promises";
import N from "adm-zip";
import { pathToFileURL as P } from "node:url";
// src/isUnderDir.ts
function F(e, t, n = _) {
	let r = n.relative(n.resolve(e), t);
	return r !== ".." && !r.startsWith(".." + n.sep) && !n.isAbsolute(r);
}
// src/SaveThrottle.ts
var ee = class {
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
}, 
// src/UserFiles.ts
te = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp"
}, I = (e) => /^data_?\.json(\..*)?$/i.test(e.replace(/[. ]+$/, "")), L = (e) => e === ".DS_Store" || e.startsWith("._");
function R(e, t) {
	return e.subarray(0, 4).toString("hex") === "89504e47" ? "image/png" : e.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" : e.subarray(8, 12).toString("latin1") === "WEBP" ? "image/webp" : te[r(t).toLowerCase()] ?? "application/octet-stream";
}
async function z(e, t) {
	await T(n(e), { recursive: !0 }), await M(e, Buffer.from(t.slice(t.indexOf(",") + 1), "base64"));
}
async function B(e, t) {
	await T(n(t), { recursive: !0 }), await O(e, t);
}
var V = class {
	#e;
	constructor(e) {
		this.#e = o(e);
	}
	#t(e) {
		let t = o(this.#e, e);
		if (!t.startsWith(this.#e + s)) throw Error(`userdata:/ の外は指定できません fn:${e}`);
		if (I(a(this.#e, t))) throw Error(`保存データと同じ名前は指定できません fn:${e}`);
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
		return await Promise.all(e.filter((e) => e.isFile() && !L(e.name)).map(async (e) => {
			let n = o(e.parentPath, e.name), r = a(this.#e, n).split(s).join("/");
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
		if (r) throw Error(`読めなかったファイルと同じ名前があるので、入れ替えません fn:${a(this.#e, r[0])}`);
		let i = String(Date.now()), s = this.#o("import", i), c = this.#o("old", i), l = this.#a = {
			id: i,
			aOld: [],
			aNew: []
		}, u = (e, t) => o(e, a(this.#e, t));
		try {
			for (let [e, n] of t) await z(u(s, e), n);
			await M(this.#o("swap", i), JSON.stringify({
				sig: await this.#c(),
				aNew: t.map(([e]) => a(this.#e, e))
			}));
			let e = [];
			for (let t of await this.#n(!0)) {
				let n = o(t.parentPath, t.name);
				I(a(this.#e, n)) || (t.isDirectory() ? e.push(n) : this.#r.has(n) || (await B(n, u(c, n)), l.aOld.push(n)));
			}
			for (let t of e.sort((e, t) => t.length - e.length)) await A(t).catch((e) => {
				if (e.code !== "ENOTEMPTY") throw e;
			});
			for (let [e] of t) await B(u(s, e), e).then(() => {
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
		for (let e of n) await B(o(i, a(this.#e, e)), e).catch(c);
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
		let e = n(this.#e), t = $(this.#e), r = await D(e).catch(() => []);
		for (let n of r) {
			if (!n.startsWith(`${t}.swap-`)) continue;
			let r = n.slice(`${t}.swap-`.length), i = this.#o("old", r);
			try {
				let { sig: t, aNew: a } = JSON.parse(await E(o(e, n), "utf8"));
				t === await this.#c() ? await this.#u(r, a) : await this.#s(i);
			} catch (e) {
				console.error(`退けた画像を戻せません。前の中身は ${this.#o("kept", r)} にあります`, e), await O(i, this.#o("kept", r)).catch((e) => console.error(e));
			}
			await this.#s(this.#o("swap", r));
		}
		for (let n of r) (n.startsWith(`${t}.import-`) || n.startsWith(`${t}.done-`)) && await this.#s(o(e, n));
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
				await B(t, o(this.#e, a(n, t)));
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
async function H(e, t, n) {
	let r = new N();
	for (let n of await D(e, {
		recursive: !0,
		withFileTypes: !0
	})) {
		if (!n.isFile() || L(n.name)) continue;
		let i = o(n.parentPath, n.name), c = a(e, i).split(s).join("/");
		c !== t && I(c) || r.addFile(c, await E(i));
	}
	await r.writeZipPromise(n);
}
async function U(e, t = "data.json") {
	if (r(e).toLowerCase() === ".swpd") return { tx: await E(e, "utf8") };
	let n, i = {};
	for (let r of new N(e).getEntries()) {
		let e = r.entryName, a = e.slice(e.lastIndexOf("/") + 1);
		if (!(r.isDirectory || L(a) || e.startsWith("__MACOSX/"))) {
			if (e === "data.json" || e === "data_.json") (e === t || n === void 0) && (n = r.getData().toString("utf8"));
			else if (!I(e)) {
				let t = r.getData();
				i[e] = `data:${R(t, e)};base64,${t.toString("base64")}`;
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
var { appendFile: W, copy: G, ensureFile: K, existsSync: q, outputFile: J, remove: Y, writeFile: X, readFile: Z } = e, Q = class e {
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
	constructor(t, r, a = "") {
		this.bw = t, this.version = r;
		let o = e.#e;
		this.#t = process.platform === "win32", t.webContents.on("devtools-opened", () => this.#l()), o.handle("openDevTools", () => t.webContents.openDevTools()), this.#n.getVersion = r, this.#n.homepage = a, o.handle("getInfo", () => this.#n), o.handle("inited", (e, t, n) => this.#s(t, n)), o.handle("fetch", async (e, t) => {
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
		}), o.handle("existsSync", (e, t) => q(t)), o.handle("copy", (e, t, n) => G(t, n)), o.handle("remove", (e, t) => Y(t)), o.handle("ensureFile", (e, t) => K(t)), o.handle("readFile", (e, t, n) => Z(t, n)), o.handle("writeFile", (e, t, n, r) => X(t, n, r)), o.handle("appendFile", (e, t, n) => W(t, n).catch((e) => console.error(e))), o.handle("outputFile", (e, t, n) => J(t, n).catch((e) => console.error(e))), o.handle("win_close", () => t.close()), o.handle("win_setTitle", (e, n) => t.setTitle(n)), o.handle("showMessageBox", (e, n) => u.showMessageBox(t, n)), o.handle("showOpenDialog", (e, n) => u.showOpenDialog(t, n));
		let s = async (e, t) => {
			let n;
			return Promise.race([e, new Promise((e, r) => {
				n = setTimeout(() => r(/* @__PURE__ */ Error(`${t}が時間内に返りません`)), 3e3);
			})]).finally(() => clearTimeout(n));
		}, c = async (e, n) => {
			let r = n === "image/jpeg" ? {
				format: "jpeg",
				quality: 100
			} : {
				format: "png",
				optimizeForSpeed: !0
			}, i = t.webContents;
			if (i.debugger.isAttached()) return console.error("capturePage: すでにデバッガが使われているので capturePage() で撮ります"), s(i.capturePage(e), "capturePage()");
			try {
				i.debugger.attach("1.3");
			} catch (t) {
				return console.error(`capturePage: デバッガを使えないので capturePage() で撮ります ${String(t)}`), s(i.capturePage(e), "capturePage()");
			}
			try {
				let { data: t } = await s(i.debugger.sendCommand("Page.captureScreenshot", {
					...r,
					fromSurface: !0,
					clip: {
						x: e.x,
						y: e.y,
						width: e.width,
						height: e.height,
						scale: 1
					}
				}), "Page.captureScreenshot");
				return f.createFromBuffer(Buffer.from(t, "base64"));
			} catch (t) {
				return console.error(`capturePage: Page.captureScreenshot に失敗したので capturePage() で撮ります ${String(t)}`), await s(i.capturePage(e), "capturePage()");
			} finally {
				try {
					i.debugger.detach();
				} catch {}
			}
		}, d = Promise.resolve(), p = (e, t) => {
			let n = d.then(() => c(e, t), () => c(e, t));
			return d = n.catch(() => {}), n;
		};
		o.handle("capturePage", async (e, t, n, r, i) => {
			let a = await p(t, i);
			if (a.isEmpty()) throw Error("撮影した画像が空です");
			let o = a.resize({
				width: n,
				height: r,
				quality: "best"
			});
			return i === "image/jpeg" ? `data:image/jpeg;base64,${o.toJPEG(80).toString("base64")}` : o.toDataURL();
		}), o.handle("savePic", async (e, t, n) => {
			let r = l.getPath("downloads"), a = i(r, t);
			if (!F(r, a)) throw Error(`ダウンロードフォルダの外は指定できません fn:${t}`);
			await K(a), await X(a, Buffer.from(n.slice(n.indexOf(",") + 1), "base64"));
		}), o.handle("navigate_to", async (e, t) => {
			let { protocol: n, href: r } = new URL(t);
			if (![
				"http:",
				"https:",
				"mailto:"
			].includes(n)) throw Error(`開けないURLです url:${t}`);
			await g.openExternal(r);
		});
		let m, h, _ = new ee((e) => {
			m.store = e;
		});
		t.on("close", _.flush), o.handle("Store", (e, t) => {
			_.flush();
			let n = () => {
				let e = new v(t);
				return e.size > 0 && !e.has("storage") && r(), e;
			}, r = () => {
				let e = `${t.cwd}.honke-${t.name}`;
				q(e) || (S(`${e}.tmp`, {
					recursive: !0,
					force: !0
				}), b(t.cwd, `${e}.tmp`, { recursive: !0 }), x(`${e}.tmp`, e));
			}, i = (e) => {
				m = e, h = new V(t.cwd);
			};
			try {
				return i(n()), "";
			} catch (e) {
				if (!(e instanceof SyntaxError)) throw e;
				r();
				let n = `${t.name}.json.${String(Date.now())}.bak`;
				return x(`${t.cwd}/${t.name}.json`, `${t.cwd}/${n}`), console.error("Store read failed:", e), i(new v(t)), n;
			}
		}), o.handle("flush", (e, t, n) => _.put(t, n)), o.handle("Store_isEmpty", () => (_.flush(), m.size === 0)), o.handle("Store_get", () => (_.flush(), m.store)), o.handle("Store_backup", () => {
			_.flush(), y(m.path, `${m.path}.${String(Date.now())}.broken.bak`);
		}), o.handle("userFiles_load", () => h.load()), o.handle("userFile_put", (e, t, n) => h.put(t, n)), o.handle("userFiles_replace", (e, t) => h.replace(t)), o.handle("userFiles_commit", () => h.commit()), o.handle("userFiles_revert", () => h.revert()), o.handle("userFiles_copy", (e, t, n) => h.copy(t, n)), o.handle("userFiles_remove", (e, t) => h.remove(t)), o.handle("playData_export", (e, t) => (_.flush(), H(n(m.path), $(m.path), i(l.getPath("downloads"), $(t))))), o.handle("playData_import", async () => {
			let { canceled: e, filePaths: [n] } = await u.showOpenDialog(t, {
				title: "play data import",
				filters: [{
					name: "sn import",
					extensions: ["spd", "swpd"]
				}],
				properties: ["openFile"]
			});
			return e || !n ? void 0 : U(n, $(m.path));
		}), o.handle("isSimpleFullScreen", () => t.simpleFullScreen), this.#t ? (o.handle("setSimpleFullScreen", (e, n) => {
			this.#p = () => {}, t.setSimpleFullScreen(n), n || (t.setPosition(this.#r, this.#i), t.setContentSize(this.#a, this.#o)), this.#p = () => this.#m();
		}), t.on("enter-full-screen", () => {
			this.#p = () => {}, t.setContentSize(this.#d.width, this.#d.height), this.#p = () => this.#m();
		}), t.on("leave-full-screen", () => {
			this.#g(!1, this.#r, this.#i, this.#a, this.#o);
		})) : o.handle("setSimpleFullScreen", (e, n) => {
			t.setSimpleFullScreen(n), n || t.setContentSize(this.#a, this.#o);
		}), o.handle("window", (e, t, n, r, i, a) => this.#g(t, n, r, i, a)), t.on("move", () => this.#p()), t.on("resize", () => this.#p()), this.#u();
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
}, 
// src/IpcMain.ts
ne = class {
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
}, re = class {
	send(e, t, ...n) {
		e.send(t, ...n);
	}
}, 
// src/appMain.ts
t = class e extends Q {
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
			Q.init(new ne()), i = new c({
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
	#e = new re();
	sendShutdown() {
		this.#e.send(this.bw.webContents, "shutdown");
	}
	sendSaveWinInf(e) {
		this.#e.send(this.bw.webContents, "save_win_inf", e);
	}
};
export { t as appMain };

//# sourceMappingURL=appMain.js.map