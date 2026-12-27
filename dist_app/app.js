import { r as e } from "./rolldown-runtime.js";
import { t } from "./CmnLib.js";
import { r as n } from "./SaveMng.js";
import { n as r } from "./Config.js";
// src/sn/localStore.ts
var i = {
	get(e) {
		let t = localStorage.getItem(e);
		if (t !== null) try {
			return JSON.parse(t);
		} catch {}
	},
	set(e, t) {
		localStorage.setItem(e, JSON.stringify(t));
	},
	remove(e) {
		localStorage.removeItem(e);
	}
};
// src/sn/SysBase.ts
try {
	Object.assign(window, { __REACT_DEVTOOLS_GLOBAL_HOOK__: { isDisabled: !0 } });
} catch {}
var a = "skynovel", o = class {
	hPlg;
	arg;
	constructor(e = {}, t) {
		this.hPlg = e, this.arg = t;
	}
	openURL(e) {
		globalThis.open(e, "_blank");
	}
	async loaded(...[e]) {
		let n = e.snsys_pre;
		delete e.snsys_pre, await n?.init({
			getInfo: () => ({ window: {
				width: t.stageW,
				height: t.stageH
			} }),
			addTag: () => {},
			addLayCls: () => {},
			searchPath: () => "",
			getVal: () => void 0,
			resume: () => {},
			render: () => {},
			setDec: (e) => {
				this.dec = e;
			},
			setDecAB: (e) => {
				this.decAB = e;
			},
			setEnc: (e) => {
				this.enc = e;
			},
			getHash: (e) => {
				this.hash = e;
			}
		}), await this.run();
	}
	cfg;
	setMain(e) {
		this.cfg = e;
	}
	scrMng;
	titleSub(e) {}
	#e;
	#t;
	async run() {
		let [{ createRoot: n }, { initMain: r }, { Config: i }, { ScriptMng: o }, { setFetch: s, setDecFncs: c, setSearchPath: l }, { resetStore: u }] = await Promise.all([
			import("./client.js").then((t) => /* @__PURE__ */ e(t.default, 1)),
			import("./Main.js").then((e) => e.t),
			import("./Config.js").then((e) => e.t),
			import("./ScriptMng.js"),
			import("./Sprite.js").then((e) => e.t),
			import("./store.js").then((e) => e.t)
		]);
		s((e, t) => this.fetch(e, t)), c((e, t) => this.dec(e, t), (e) => this.decAB(e), this.arg.crypto), this.#e && (this.scrMng?.destroy(), this.#e.unmount(), u());
		let d;
		try {
			d = await i.generate(this);
		} catch (e) {
			console.error("SysBase.run err e:%o", e), this.titleSub(e instanceof Error ? e.message : String(e));
			return;
		}
		this.setMain(d), l((e, t) => d.searchPath(e, t));
		let f = document.getElementById(a), p = this.#t ??= f instanceof HTMLCanvasElement ? (() => {
			let e = document.createElement("div");
			return e.id = a, e.className = f.className, f.replaceWith(e), e;
		})() : f ?? (() => {
			let e = document.createElement("div");
			return e.id = a, document.body.appendChild(e), e;
		})();
		p.parentElement === document.body && (document.body.style.backgroundColor = t.bgColor);
		let m = new o(this);
		this.scrMng = m, await this.#r(), this.#e = n(p), r(this.#e, {
			heStage: p,
			sys: this,
			scrMng: m
		}, () => queueMicrotask(() => m.load("main")));
	}
	#n = !1;
	async #r() {
		if (this.#n) return;
		this.#n = !0;
		let e = Object.values(this.hPlg);
		if (e.length === 0) return;
		let [{ addLayCls: n }, { ScriptEngine: r }] = await Promise.all([import("./LayCls.js").then((e) => e.t), import("./ScriptEngine.js").then((e) => e.t)]);
		await Promise.all(e.map((e) => e.init({
			getInfo: () => ({ window: {
				width: t.stageW,
				height: t.stageH
			} }),
			addTag: (e, t) => r.registerPlgTag(e, t),
			addLayCls: n,
			searchPath: (e, t) => this.cfg.searchPath(e, t),
			getVal: (e, t) => this.scrMng?.getVal(e, t) ?? t,
			resume: () => {
				this.scrMng?.resumePlg();
			},
			render: () => {},
			setDec: () => {},
			setDecAB: () => {},
			setEnc: () => {},
			getHash: () => {}
		})));
	}
	async stop() {
		if (!this.#e) return;
		this.scrMng?.destroy(), this.#e.unmount(), this.#e = void 0, this.scrMng = void 0;
		let { resetStore: e } = await import("./store.js").then((e) => e.t);
		e();
	}
	$path_downloads = "";
	get path_downloads() {
		return this.$path_downloads;
	}
	$path_userdata = "";
	get path_userdata() {
		return this.$path_userdata;
	}
	dec = (e, t) => Promise.resolve(t);
	decAB = (e) => Promise.resolve(e);
	enc = (e) => Promise.resolve(e);
	fetch = (e, t) => fetch(e, t);
	hash = (e) => "";
	userFiles;
	playData;
	storeThrottles;
	async outputFile(e, t) {}
	async appendFile(e, t) {}
	get crypto() {
		return this.arg.crypto;
	}
	storeNotice = "";
	async storeLoad(e) {
		let t = (t) => `skynovel.${e} - ${t}${this.arg.crypto ? "_enc" : ""}`, n = [
			"sys",
			"mark",
			"kidoku",
			"storage"
		].filter((e) => localStorage.getItem(t(e)) !== null && i.get(t(e)) === void 0);
		n.length > 0 && (await this.storeBackup(e, n), this.storeNotice = `保存データ（${n.join("、")}）が壊れているので控えを残し、読めない分は初期状態にします`);
		let r = i.get(t("sys")) ?? (n.includes("sys") ? {} : void 0);
		if (r !== void 0) {
			if (localStorage.getItem(t("storage")) === null) for (let e of [
				"sys",
				"mark",
				"kidoku"
			]) {
				let n = i.get(t(e)), r = `${t(e)}.honke`;
				if (n === void 0 || i.get(r) !== void 0) continue;
				let a = "本家のデータの控えを作れません（localStorageの空きが足りない可能性があります）";
				try {
					i.set(r, n);
				} catch (e) {
					throw Error(`${a} ${String(e)}`, { cause: e });
				}
				if (i.get(r) === void 0) throw Error(a);
			}
			return {
				...n.includes("sys") ? { noSys: !0 } : {},
				sys: r,
				mark: i.get(t("mark")) ?? {},
				kidoku: i.get(t("kidoku")) ?? {},
				storage: i.get(t("storage")) ?? {}
			};
		}
	}
	async storeBackup(e, t = [
		"sys",
		"mark",
		"kidoku",
		"storage"
	]) {
		let n = String(Date.now()), r = [];
		try {
			for (let i of t) {
				let t = `skynovel.${e} - ${i}${this.arg.crypto ? "_enc" : ""}`, a = localStorage.getItem(t);
				a !== null && (Object.keys(localStorage).some((e) => e.startsWith(`${t}.broken.`) && localStorage.getItem(e) === a) || (localStorage.setItem(`${t}.broken.${n}`, a), r.push(`${t}.broken.${n}`)));
			}
		} catch (e) {
			for (let e of r) localStorage.removeItem(e);
			throw e;
		}
	}
	storeFlush(e, t, n) {
		let r = (t) => `skynovel.${e} - ${t}${this.arg.crypto ? "_enc" : ""}`;
		return i.set(r("sys"), t.sys), i.set(r("mark"), t.mark), i.set(r("kidoku"), t.kidoku), i.set(r("storage"), t.storage), Promise.resolve();
	}
	isApp = !1;
	isDebugger = !1;
	close() {}
	window(e) {}
	updateCheck(e) {}
	async capturePage(e, t, n, r) {
		return "";
	}
	async savePic(e, t) {
		return !1;
	}
}, 
// src/UpdateCheck.ts
s = "upd_url.json";
async function c(e, t, n) {
	let r = t.trim().replace(/^(['"])(.*)\1$/, "$2"), i = await crypto.subtle.digest("SHA-512", e), a = "";
	for (let e of new Uint8Array(i)) a += String.fromCharCode(e);
	if (btoa(a) !== r) throw `[update_check] ダウンロードしたファイルが壊れているか、配布元の指定と一致しません（sha512） file=${n}`;
}
async function l(e, t) {
	let n = await d(e, t), r = {
		title: "アプリ更新",
		icon: t.iconPath,
		buttons: ["OK", "Cancel"],
		defaultId: 0,
		cancelId: 1,
		message: `アプリ【${t.bookTitle}】に更新があります。
ダウンロードしますか？`
	}, i;
	try {
		i = await t.fetchText(n + "_index.json");
	} catch (e) {
		await u(r, t, e);
		return;
	}
	i.ok ? await f(i.txt, n, r, t) : await p(n, r, t);
}
async function u(e, t, n) {
	if (console.error(`[update_check] ${String(n)}`), await t.showMessageBox({
		...e,
		buttons: ["OK"],
		defaultId: 0,
		cancelId: 0,
		message: `アプリ【${t.bookTitle}】の更新確認に失敗しました。
更新サーバーに接続できません。`,
		detail: "配布元がアップデート機能の提供を終了している可能性があります。" + (t.homepage ? `
配布元にお問い合わせください: ${t.homepage}` : "")
	}), !t.pubUrl) return;
	let { response: r } = await t.showMessageBox({
		...e,
		buttons: ["OK", "Cancel"],
		defaultId: 0,
		cancelId: 1,
		message: "出版者サイトを開きますか？",
		detail: t.pubUrl
	});
	r > 0 || t.navigateTo(t.pubUrl);
}
async function d(e, t) {
	let n = t.userDataDir + s;
	try {
		if (!await t.existsSync(n)) return e;
		let r = await t.readFile(n), { url: i } = JSON.parse(await t.dec("json", r));
		if (!i?.endsWith("/")) throw `${s} の url が不正です（末尾/が必要）`;
		return t.debugLog && console.info(`[update_check] ${s} でURLを上書きしました url=${i}`), i;
	} catch (t) {
		return console.error(`[update_check] ${s} 読込失敗、既定URLにフォールバック ${String(t)}`), e;
	}
}
async function f(e, t, n, r) {
	let i = JSON.parse(e);
	if (!await m(i.version, n, r)) return;
	let a = r.platform + "_" + r.arch, o = i[a];
	if (o && typeof o == "object") {
		let { cn: e, path: i, sha512: s } = o;
		await h(t, a + "-" + e, i, r, s), await g(n, r);
		return;
	}
	let s = "", c = RegExp("^" + r.platform + "_"), l = Object.entries(i).flatMap(([e, t]) => typeof t != "object" || !c.test(e) ? [] : (s += "\n- " + t.path, [{
		nm: e,
		...t
	}]));
	n.message = `CPU = ${r.arch}
に対応するファイルが見つかりません。同じOSのファイルをすべてダウンロードしますか？`, n.detail = `${String(l.length)} 個ファイルがあります` + s;
	let { response: u } = await r.showMessageBox(n);
	if (u > 0) return;
	let d = (await Promise.allSettled(l.map(({ nm: e, cn: n, path: i, sha512: a }) => h(t, e + "-" + n, i, r, a)))).find((e) => e.status === "rejected");
	if (d) throw d.reason;
	await g(n, r);
}
async function p(e, t, n) {
	let r = await n.fetchText(e + `latest${n.isMac ? "-mac" : ""}.yml`);
	if (!r.ok) {
		if (n.debugLog) throw "[update_check] .ymlが見つかりません";
		return;
	}
	let i = r.txt, a = /version: (.+)/.exec(i)?.[1];
	if (!a) throw "[update_check] .yml に version が見つかりません";
	if (!await m(a, t, n)) return;
	let o = /path: (.+)/.exec(i);
	if (!o) throw "[update_check] path が見つかりません";
	let [, s] = o;
	if (!s) throw "[update_check] path が見つかりません.";
	let c = /sha512: (.+)/.exec(i)?.[1];
	if (!c) throw "[update_check] sha512 が見つかりません";
	let [, l, u] = /(.+)(\.\w+)/.exec(s) ?? [
		"",
		"",
		""
	];
	await h(e, l + "-" + n.arch + u, s, n, c), await g(t, n);
}
async function m(e, t, n) {
	if (e === n.appVersion) return !1;
	t.detail = `現在 NOW ver ${n.appVersion}
新規 NEW ver ${e}`;
	let { response: r } = await n.showMessageBox(t);
	return r === 0;
}
async function h(e, t, n, r, i) {
	let a = await r.fetchAb(e + t);
	if (!a.ok) throw `[update_check] アプリファイルが見つかりません url=${e + t}`;
	i ? await c(a.ab, i, n) : console.warn(`[update_check] 配布元にsha512の指定が無く、照合できません file=${n}`), await r.writeFile(r.downloadsDir + "/" + n, new DataView(a.ab));
}
async function g(e, t) {
	e.buttons.pop(), e.message = `アプリ【${t.bookTitle}】の更新パッケージを
ダウンロードしました`, await t.showMessageBox(e);
}
// src/IpcRenderer.ts
async function _(e = 3e3) {
	if (window.electron?.ipcRenderer) return;
	let t = performance.now();
	for (; !window.electron?.ipcRenderer;) {
		if (performance.now() - t > e) {
			console.error(`[SysApp] preload の window.electron が ${String(e)}ms 待っても現れませんでした。以降の IPC は失敗します`);
			return;
		}
		await new Promise((e) => setTimeout(e, 16));
	}
}
var v = class {
	send(e, ...t) {
		window.electron.ipcRenderer.send(e, ...t);
	}
	invoke(e, ...t) {
		return window.electron.ipcRenderer.invoke(e, ...t);
	}
}, y = class {
	on(e, t) {
		return window.electron.ipcRenderer.on(e, t);
	}
	once(e, t) {
		return window.electron.ipcRenderer.once(e, t);
	}
}, 
// src/app.ts
b = class extends o {
	constructor(...[e = {}, t = {
		cur: "prj/",
		crypto: !1,
		dip: ""
	}]) {
		super(e, t), queueMicrotask(() => void this.loaded(e, t));
	}
	isApp = !0;
	isDebugger = !1;
	openURL(e) {
		let t = (
		// src/urlKind.ts
		function(e) {
			let t = e.replaceAll(/[\t\n\r]/g, "").trim();
			if (t.startsWith("//")) return "os";
			let n = /^([a-z][\d+.a-z-]*):/i.exec(t)?.[1]?.toLowerCase();
			return n === void 0 ? "page" : [
				"http",
				"https",
				"mailto"
			].includes(n) ? "os" : "deny";
		})(e);
		if (t === "page") super.openURL(e);
		else if (t === "os") {
			let t = e.trim();
			this.#e.invoke("navigate_to", t.startsWith("//") ? "https:" + t : t).catch((e) => console.error(`[navigate_to] ${String(e)}`));
		} else throw `開けるのは http・https・mailto と相対指定だけです url:${e}`;
	}
	#e = new v();
	#t = new y();
	userFiles = {
		load: async () => {
			let e = await this.#e.invoke("userFiles_load");
			return Object.fromEntries(Object.entries(e).map(([e, t]) => [r + e, t]));
		},
		put: async (e, t) => {
			await this.#e.invoke("userFile_put", e.slice(r.length), t);
		},
		replace: async (e) => {
			await this.#e.invoke("userFiles_replace", Object.fromEntries(Object.entries(e).map(([e, t]) => [e.slice(r.length), t])));
		},
		commit: async () => {
			await this.#e.invoke("userFiles_commit");
		},
		revert: async () => {
			await this.#e.invoke("userFiles_revert");
		},
		copy: async (e, t) => {
			await this.#e.invoke("userFiles_copy", e.slice(r.length), t.slice(r.length));
		},
		remove: async (e) => {
			await this.#e.invoke("userFiles_remove", e.slice(r.length));
		}
	};
	playData = {
		export: async (e) => {
			await this.#e.invoke("playData_export", e);
		},
		import: async () => this.#e.invoke("playData_import")
	};
	#n = {
		getAppPath: "",
		isPackaged: !1,
		downloads: "",
		userData: "",
		getVersion: "",
		homepage: "",
		env: {},
		platform: "",
		arch: ""
	};
	async loaded(...[e, r]) {
		await _();
		let i = this.#n = await this.#e.invoke("getInfo");
		if (this.$path_downloads = i.downloads.replaceAll("\\", "/") + "/", t.isPackaged = i.isPackaged, t.isDbg = !!i.env.SKYNOVEL_DBG && !i.isPackaged, this.$path_userdata = t.isDbg ? i.getAppPath.replaceAll("\\", "/").replace(/\/doc\/?$/, "") + "/.vscode/" : i.userData.replaceAll("\\", "/") + "/", this.#t.on("log", (e, t) => console.info("main: %o", t)), this.#t.on("fire", (e, t) => document.dispatchEvent(new KeyboardEvent("keydown", {
			key: t,
			bubbles: !0
		}))), this.#t.on("save_win_inf", (e, t) => document.dispatchEvent(new CustomEvent("sn_win_inf", { detail: t }))), await super.loaded(e, r), !this.cfg) {
			await this.#i();
			return;
		}
		let { width: a, height: o } = this.cfg.oCfg.window, s = {
			c: !0,
			x: 0,
			y: 0,
			w: a,
			h: o
		};
		try {
			let e = await this.storeLoad(this.cfg.oCfg.save_ns), t = await n(this.dec, e?.sys), r = t?.["const.sn.nativeWindow.x"], i = t?.["const.sn.nativeWindow.y"], a = t?.["const.sn.nativeWindow.w"], o = t?.["const.sn.nativeWindow.h"];
			typeof r == "number" && typeof i == "number" && typeof a == "number" && typeof o == "number" && (s = {
				c: !1,
				x: r,
				y: i,
				w: a,
				h: o
			});
		} catch {}
		await this.#e.invoke("inited", this.cfg.oCfg, s);
	}
	#r = "";
	titleSub(e) {
		this.#r = document.title = e;
	}
	async #i() {
		let e = document.createElement("div");
		e.id = "sn_load_err", e.textContent = this.#r, e.style.cssText = "position:fixed;inset:0;z-index:2147483647;overflow:auto;padding:1em;background:#000;color:#fff;font:16px/1.6 sans-serif;white-space:pre-wrap;user-select:text", document.body.appendChild(e), await this.#e.invoke("inited", {
			window: {
				width: 640,
				height: 480
			},
			debug: { devtool: !1 }
		}, {
			c: !0,
			x: 0,
			y: 0,
			w: 640,
			h: 480
		});
	}
	appendFile = (e, t) => this.#e.invoke("appendFile", e, t);
	outputFile = (e, t) => this.#e.invoke("outputFile", e, t);
	close() {
		this.#e.invoke("win_close");
	}
	window(e) {
		this.#e.invoke("window", e.centering, e.x, e.y, e.w, e.h);
	}
	capturePage(e, t, n, r) {
		return this.#e.invoke("capturePage", e, t, n, r);
	}
	async savePic(e, t) {
		return await this.#e.invoke("savePic", e, t), !0;
	}
	updateCheck(e) {
		l(e, {
			fetchText: (e) => this.#e.invoke("fetch", e),
			fetchAb: (e) => this.#e.invoke("fetchAb", e),
			writeFile: (e, t) => this.#e.invoke("writeFile", e, t),
			showMessageBox: (e) => this.#e.invoke("showMessageBox", e),
			existsSync: (e) => this.#e.invoke("existsSync", e),
			readFile: (e) => this.#e.invoke("readFile", e, "utf8"),
			dec: this.dec,
			userDataDir: this.$path_userdata,
			downloadsDir: this.#n.downloads.replaceAll("\\", "/"),
			appVersion: this.#n.getVersion,
			platform: this.#n.platform,
			arch: this.#n.arch,
			iconPath: this.#n.getAppPath.replaceAll("\\", "/") + "/doc/icon.png",
			bookTitle: this.cfg.oCfg.book.title,
			homepage: this.#n.homepage,
			pubUrl: this.cfg.oCfg.book.pub_url,
			navigateTo: (e) => {
				this.#e.invoke("navigate_to", e).catch((e) => console.error(`[update_check] ${String(e)}`));
			},
			isMac: t.isMac,
			debugLog: t.debugLog
		}).catch((e) => console.error(`[update_check] ${String(e)}`));
	}
	async storeLoad(e) {
		let t = await this.#e.invoke("Store", {
			cwd: this.$path_userdata + "storage",
			name: this.arg.crypto ? "data_" : "data"
		});
		if (t && (this.storeNotice = `保存データを読めないため ${t} へ退避し、初期状態から始めます`, console.error(this.storeNotice)), await this.#e.invoke("Store_isEmpty")) return;
		let n = await this.#e.invoke("Store_get");
		return {
			sys: n.sys ?? {},
			mark: n.mark ?? {},
			kidoku: n.kidoku ?? {},
			storage: n.storage ?? {}
		};
	}
	async storeBackup(e) {
		await this.#e.invoke("Store_backup");
	}
	storeThrottles = !0;
	async storeFlush(e, t, n) {
		await this.#e.invoke("flush", t, n);
	}
};
export { b as SysApp };

//# sourceMappingURL=app.js.map