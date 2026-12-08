/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// アプリ版の保存の間引き（本家 appMain_cmn.ts の 'flush'）。**main側で持つ**：renderer側で後回しに
//	すると、ウインドウを閉じた時に失われる（テンプレのcloseはapp.exit()するので間に合わない）。
//	electronに依存しないので単体テストできる
export class SaveThrottle<T> {
	#pend	: {v: T} | undefined;
	#tid	: ReturnType<typeof setTimeout> | undefined;

	constructor(private readonly write: (v: T)=> void, private readonly msec = 500) {}

	// isNow＝間隔を開けずに書く（しおりの操作・[export]/[import]）。**失敗は呼び出し元へ投げる**
	//	（[import]は書けなければ元へ戻す）。それ以外は立て続けの分の最後の値だけを書く
	put(v: T, isNow = false) {
		if (isNow) {this.#pend = undefined; this.write(v); return}

		this.#pend = {v};
		if (this.#tid) return;

		this.flush();
		this.#start();
	}
	// 後回しの分を書く（ウインドウを閉じる時や、保存先を読み書きする前）。
	//	タイマーから投げるとmainのエラーダイアログになるので、記録だけする
	readonly flush = ()=> {
		const p = this.#pend;
		if (! p) return;

		this.#pend = undefined;
		try {this.write(p.v)}
		catch (e) {console.error(`セーブデータの書き込みに失敗しました ${String(e)}`)}
	};
	#start() {
		this.#tid = setTimeout(()=> {
			this.#tid = undefined;
			if (! this.#pend) return;

			this.flush();
			this.#start();
		}, this.msec);
	}
}
