import { n as e } from "./rolldown-runtime.js";
import { r as t, t as n } from "./CmnLib.js";
import { n as r, t as i } from "./ConfigBase.js";
// src/sn/Config.ts
var a = /* @__PURE__ */ e({
	Config: () => c,
	PROTOCOL_DL: () => s,
	PROTOCOL_USERDATA: () => o
}), o = "userdata:/", s = "downloads:/", c = class e extends i {
	sys;
	static async generate(t) {
		let n = new e(t), r = t.arg.cur + "prj.json", i = await t.fetch(r);
		if (!i.ok) throw Error(`プロジェクトが見つかりません: ${r} (${String(i.status)} ${i.statusText})`);
		let a = await t.dec(r, await i.text()), o;
		try {
			o = JSON.parse(a);
		} catch {
			throw Error(`プロジェクトが見つかりません（JSONとして解析できませんでした）: ${r}`);
		}
		return await n.load(o), n;
	}
	constructor(e) {
		super(e), this.sys = e;
	}
	async load(e) {
		e.window ??= {
			width: 300,
			height: 300
		}, n.stageW = e.window.width, n.stageH = e.window.height, n.debugLog = e.debug.debugLog, n.masume = e.debug.masume, n.init(), await super.load(e), n.bgColor = t(this.oCfg.init.bg_color);
	}
	searchPath(e, t = r.DEFAULT) {
		return e.startsWith("downloads:/") ? this.sys.path_downloads + e.slice(11) : e.startsWith("userdata:/") ? this.sys.path_userdata + "storage/" + e.slice(10) : super.searchPath(e, t);
	}
};
export { o as n, a as t };

//# sourceMappingURL=Config.js.map