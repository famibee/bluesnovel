import { i, t } from "./CmnLib.js";
import { n, t as r } from "./ConfigBase.js";
// src/sn/Config.ts
var e = "userdata:/", a = "downloads:/", o = class e extends r {
	sys;
	static async generate(i) {
		let t = new e(i), n = i.arg.cur + "prj.json", r = await i.fetch(n);
		if (!r.ok) throw Error(`プロジェクトが見つかりません: ${n} (${String(r.status)} ${r.statusText})`);
		let a = await i.dec(n, await r.text()), o;
		try {
			o = JSON.parse(a);
		} catch {
			throw Error(`プロジェクトが見つかりません（JSONとして解析できませんでした）: ${n}`);
		}
		return await t.load(o), t;
	}
	constructor(i) {
		super(i), this.sys = i;
	}
	async load(n) {
		n.window ??= {
			width: 300,
			height: 300
		}, t.stageW = n.window.width, t.stageH = n.window.height, t.debugLog = n.debug.debugLog, t.masume = n.debug.masume, t.init(), await super.load(n), t.bgColor = i(this.oCfg.init.bg_color);
	}
	searchPath(i, t = n.DEFAULT) {
		return i.startsWith("downloads:/") ? this.sys.path_downloads + i.slice(11) : i.startsWith("userdata:/") ? this.sys.path_userdata + "storage/" + i.slice(10) : super.searchPath(i, t);
	}
};
export { o as Config, a as PROTOCOL_DL, e as PROTOCOL_USERDATA };

//# sourceMappingURL=Config.js.map