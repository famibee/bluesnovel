import { n } from "./rolldown-runtime.js";
import { r, t } from "./CmnLib.js";
import { n as e, t as i } from "./ConfigBase.js";
// src/sn/Config.ts
var a = /* @__PURE__ */ n({
	Config: () => c,
	PROTOCOL_DL: () => s,
	PROTOCOL_USERDATA: () => o
}), o = "userdata:/", s = "downloads:/", c = class n extends i {
	sys;
	static async generate(r) {
		let t = new n(r), e = r.arg.cur + "prj.json", i = await r.fetch(e);
		if (!i.ok) throw Error(`プロジェクトが見つかりません: ${e} (${String(i.status)} ${i.statusText})`);
		let a = await r.dec(e, await i.text()), o;
		try {
			o = JSON.parse(a);
		} catch {
			throw Error(`プロジェクトが見つかりません（JSONとして解析できませんでした）: ${e}`);
		}
		return await t.load(o), t;
	}
	constructor(n) {
		super(n), this.sys = n;
	}
	async load(n) {
		n.window ??= {
			width: 300,
			height: 300
		}, t.stageW = n.window.width, t.stageH = n.window.height, t.debugLog = n.debug.debugLog, t.masume = n.debug.masume, t.init(), await super.load(n), t.bgColor = r(this.oCfg.init.bg_color);
	}
	searchPath(n, r = e.DEFAULT) {
		return n.startsWith("downloads:/") ? this.sys.path_downloads + n.slice(11) : n.startsWith("userdata:/") ? this.sys.path_userdata + "storage/" + n.slice(10) : super.searchPath(n, r);
	}
};
export { o as n, a as t };

//# sourceMappingURL=Config.js.map