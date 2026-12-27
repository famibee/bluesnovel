import { t as e } from "./CmnLib.js";
import { a as t } from "./Snapshot.js";
// src/ts/transPresets.ts
var n = "\nprecision mediump float;\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform float tick;\nuniform vec2 resolution;", r = {
	blur: `${n}
void main() {
	float r = tick * 0.04;	// ぼかし半径（画面比。最大 4%）
	vec2 uv = vTextureCoord;
	vec4 c = texture2D(uSampler, uv) * 0.25;
	c += texture2D(uSampler, uv + vec2( r, 0.0)) * 0.125;
	c += texture2D(uSampler, uv + vec2(-r, 0.0)) * 0.125;
	c += texture2D(uSampler, uv + vec2(0.0,  r)) * 0.125;
	c += texture2D(uSampler, uv + vec2(0.0, -r)) * 0.125;
	c += texture2D(uSampler, uv + vec2( r,  r)) * 0.0625;
	c += texture2D(uSampler, uv + vec2(-r,  r)) * 0.0625;
	c += texture2D(uSampler, uv + vec2( r, -r)) * 0.0625;
	c += texture2D(uSampler, uv + vec2(-r, -r)) * 0.0625;
	c.a *= 1.0 - tick;
	gl_FragColor = c;
}`,
	mosaic: `${n}
void main() {
	float blocks = mix(160.0, 8.0, tick);	// 縦方向のブロック数：細かい→粗い
	vec2 grid = vec2(blocks * resolution.x / max(resolution.y, 1.0), blocks);
	vec2 uv = (floor(vTextureCoord * grid) + 0.5) / grid;
	vec4 c = texture2D(uSampler, uv);
	c.a *= 1.0 - tick * tick;	// 消え際を少し後ろへ
	gl_FragColor = c;
}`
};
Object.keys(r);
var i = "\nattribute vec2 aPos;\nvarying vec2 vTextureCoord;\nvoid main() {\n	vTextureCoord = vec2((aPos.x + 1.0) * 0.5, 1.0 - (aPos.y + 1.0) * 0.5);\n	gl_Position = vec4(aPos, 0.0, 1.0);\n}", a = "\nprecision mediump float;\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nvoid main() { gl_FragColor = texture2D(uSampler, vTextureCoord); }";
function o(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = () => n(/* @__PURE__ */ Error(`画像が読めません: ${e.slice(0, 64)}`)), r.src = e;
	});
}
function s(e, t, n) {
	let r = e.createShader(t);
	if (e.shaderSource(r, n), e.compileShader(r), !e.getShaderParameter(r, e.COMPILE_STATUS)) {
		let t = e.getShaderInfoLog(r);
		throw e.deleteShader(r), Error(`シェーダのコンパイルに失敗: ${t ?? ""}`);
	}
	return r;
}
function c(e, t, n) {
	let r = s(e, e.FRAGMENT_SHADER, n), i = e.createProgram();
	if (e.attachShader(i, t), e.attachShader(i, r), e.bindAttribLocation(i, 0, "aPos"), e.linkProgram(i), e.detachShader(i, r), e.deleteShader(r), !e.getProgramParameter(i, e.LINK_STATUS)) {
		let t = e.getProgramInfoLog(i);
		throw e.deleteProgram(i), Error(`シェーダのリンクに失敗: ${t ?? ""}`);
	}
	return i;
}
function l(e, t) {
	let n = e.createTexture();
	return e.bindTexture(e.TEXTURE_2D, n), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), t ? e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, t) : e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, new Uint8Array([
		0,
		0,
		0,
		0
	])), n;
}
async function u(n) {
	let { stageW: r, stageH: i, bgColor: a } = e, s = (e) => t({
		el: n.stageEl,
		sw: r,
		sh: i,
		width: r,
		height: i,
		bgColor: a,
		page: e,
		aLayNm: null,
		mime: "image/png",
		smoothing: !0
	});
	await (
	// src/ts/TransGlsl.ts
	function(e, t, n) {
		if (!e || t.length === 0) return Promise.resolve();
		let r = performance.now();
		return new Promise((i) => {
			let a = () => {
				let o = new Set([...e.querySelectorAll("img")].filter((e) => e.complete && e.naturalWidth > 0).map((e) => e.getAttribute("src")));
				t.every((e) => o.has(e)) || performance.now() - r > n ? i() : requestAnimationFrame(a);
			};
			a();
		});
	})(n.stageEl.querySelector("[data-page=\"back\"]"), n.backSrcs, 800);
	let [c, l] = await Promise.all([s("fore"), s("back")]), [u, f, p] = await Promise.all([
		o(c),
		o(l),
		n.ruleSrc ? o(n.ruleSrc).catch(() => (n.onWarn("ルール画像が読めません"), null)) : Promise.resolve(null)
	]), m = document.createElement("canvas");
	m.width = r, m.height = i, m.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
	let h = m.getContext("webgl", {
		premultipliedAlpha: !1,
		preserveDrawingBuffer: !0,
		alpha: !0
	});
	if (!h) throw Error("WebGLコンテキストが取得できません");
	try {
		return d(h, m, n, {
			foreImg: u,
			backImg: f,
			ruleImg: p
		});
	} catch (e) {
		throw h.getExtension("WEBGL_lose_context")?.loseContext(), m.remove(), e;
	}
}
function d(t, n, o, u) {
	var d;
	let { stageW: f, stageH: p } = e, { foreImg: m, backImg: h, ruleImg: g } = u, _ = s(t, t.VERTEX_SHADER, i), v = c(t, _, a), y = c(t, _, (d = o.glslSrc, r[d] ?? d));
	t.deleteShader(_);
	let b = t.createBuffer();
	t.bindBuffer(t.ARRAY_BUFFER, b), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		1,
		1
	]), t.STATIC_DRAW), t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0);
	let x = l(t, m), S = l(t, h), C = l(t, g);
	t.viewport(0, 0, f, p), t.disable(t.DEPTH_TEST);
	let w = t.getUniformLocation(v, "uSampler"), T = {
		uSampler: t.getUniformLocation(y, "uSampler"),
		tick: t.getUniformLocation(y, "tick"),
		resolution: t.getUniformLocation(y, "resolution"),
		rule: t.getUniformLocation(y, "rule"),
		vague: t.getUniformLocation(y, "vague")
	}, E = (e) => {
		t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.disable(t.BLEND), t.useProgram(v), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, S), t.uniform1i(w, 0), t.drawArrays(t.TRIANGLE_STRIP, 0, 4), t.enable(t.BLEND), t.blendFunc(t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA), t.useProgram(y), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, x), T.uSampler && t.uniform1i(T.uSampler, 0), t.activeTexture(t.TEXTURE1), t.bindTexture(t.TEXTURE_2D, C), T.rule && t.uniform1i(T.rule, 1), T.tick && t.uniform1f(T.tick, e), T.resolution && t.uniform2f(T.resolution, f, p), T.vague && t.uniform1f(T.vague, o.vague), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
	}, D = 0, O = !0, k = () => {
		if (!O) return;
		let e = o.time <= 0 ? 1 : Math.min((performance.now() - o.t0) / o.time, 1);
		E(e), e < 1 && (D = requestAnimationFrame(k));
	};
	return E(0), o.holder.appendChild(n), D = requestAnimationFrame(k), () => {
		O && (O = !1, cancelAnimationFrame(D), t.deleteTexture(x), t.deleteTexture(S), t.deleteTexture(C), t.deleteBuffer(b), t.deleteProgram(v), t.deleteProgram(y), t.getExtension("WEBGL_lose_context")?.loseContext(), n.remove());
	};
}
export { u as runGlslTrans };

//# sourceMappingURL=TransGlsl.js.map