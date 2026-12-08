// 添字や直前の条件で値があると分かる所に `!` を使う（本家と同じく許す）
/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 変数ストア（本家 skynovel_esm/src/sn/Variable.ts の簡略版）
//	・tmp:  一時変数（試作割り切り：ページ・スクリプトをまたいでも消えない。本来はページ等で消える）
//	・game: セーブ・ロード対象のゲーム変数（名前空間省略時は本家に合わせ"tmp:"を既定とする）
//	・sys:  ゲームシステム設定（保存対象。ScriptMngが停止点ごとにlocalStorageへ writes → SaveMng.ts）
//	・mp:   マクロ引数（マクロ呼び出し時にsetMp()で設定し、[return]/[endmacro]でcloneMp()の値へ復元）
//	名前空間まるごとの出し入れは cloneNs()/setNs()。しおり（[save]/[load]）とsys:の永続化が使う。
//TODO: 本家のダーティフラグ管理（変わった変数だけ書き出す）はスコープ外。今は名前空間ごと毎回写している

import {int, uint} from '../sn/CmnLib';
import {creSYS_DATA} from '../sn/CmnInterface';

export type T_VAL = string | number | boolean | null;
// 「未定義」を含む値。本家Variableに合わせ、未定義変数の取得結果はundefined（nullではない）。
//	nullは「nullという値が入っている」ことを表す。この区別は本家PropParserが
//	「1 + 未定義変数 → NaN」で未定義を検出する仕組みに必要（ExprEval.ts参照）
export type T_VAL_D = T_VAL | undefined;

export const A_NS = <const>['tmp', 'game', 'sys', 'mp'];
export type T_NS = typeof A_NS[number];
// 本家の名前空間名は tmp/save/sys/mp。bluesnovelは'save'を'game'という名前にしているが、
//	**本家シナリオはどれも`save:`と書く**ので、別名として受けて'game'へ寄せる
//	（両方が同じ入れ物を指す。片方だけ書き換えると変数を見失うため）
const H_NS_ALIAS: {[ns: string]: T_NS} = {save: 'game'};

// [let]/[let_ml]/「&計算」書式のcast指定（本家 Variable.ts:317 #let()）
export const A_CAST = <const>['num', 'int', 'uint', 'bool', 'str'];
export type T_CAST = typeof A_CAST[number] | '';

export class VarStore {
	readonly #h = <{[key: string]: T_VAL_D}>Object.create(null);
	readonly #hBuiltin = <{[key: string]: ()=> T_VAL_D}>Object.create(null);
	// cast=strで代入された変数のキー。bluesnovelの自動キャストは読み出し時（get()）に
	//	効くため、「文字列のまま扱う」という書き込み側の指定はここに覚えておく
	//	（本家 setVal_Nochk(…, autocast) 相当）
	readonly #setNoCast	= new Set<string>();
	// sys:代入時に即座に効かせたい副作用（本家の「代入トリガ関数」T_fncSetVal相当。VarStore.defSetTrigger()参照）
	readonly #hSetTrigger = <{[key: string]: (v: T_VAL_D)=> void}>Object.create(null);
	// sys:const.sn.sound.<buf>.volume専用の代入トリガ（buf動的なのでdefSetTrigger()の「キー完全一致」
	//	では表せない）。今のところこの1系統しか要らないため、正規表現パターンへ汎用化はせず専用APIにしてある
	#fncTriggerSoundVol: ((buf: string, v: T_VAL_D)=> void) | undefined;

	constructor() {this.#initSys()}

	// システム変数(sys:)の初期値。本家 Variable.ts#clearsysvar() が起動時と[clearsysvar]時に
	//	creSYS_DATA()で入れ物ごと作り直すのと同じ意味。**未定義のままだと落ちる**のが実害で、
	//	たとえば設定画面(frames/_config.sn)の[set_frame text=&sys:sn.tagCh.msecWait]は
	//	&式がundefinedだと属性ごと落ち「textは必須です」になる
	#initSys() {
		for (const [k, v] of Object.entries(creSYS_DATA())) {
			// sn.sound.global_volume / movie_volume は本家では「代入時に効くトリガ関数」として
			//	型が付いているが、値としては本家も起動時に1を入れ直す（SoundMng.ts:67。
			//	しおりのsys:に前回の音量が残っていても起動直後は一旦1で鳴らす仕様）。
			//	こちらも同じ挙動にするため、ここでは常に1を置く（SndMng.tsのトリガはScriptMng接続時に登録）
			this.#h[`sys.${k}`] = typeof v === 'function' ? 1 : v;
		}
		Object.assign(this.#h, this.#hSysDef);
	}
	// sys:の初期値のうちプロジェクト設定で決まるもの（prj.jsonのinit。本家 Variable.ts:445-452）。
	//	ここで入れ直し、以後の[clearsysvar]でも使う。**保存データを戻す前に呼ぶ**（保存値が勝つ）
	#hSysDef: {[key: string]: T_VAL_D} = {};
	setSysDefault(h: {[name: string]: T_VAL_D}) {
		this.#hSysDef = Object.fromEntries(Object.entries(h).map(([k, v])=> [`sys.${k}`, v]));
		Object.assign(this.#h, this.#hSysDef);
	}

	// 組み込み変数の登録（読み取り専用・遅延評価。本家 val.defTmp() 相当）
	//	name は"tmp:"を除いたキー（例：'const.sn.scriptFn'）。常にtmp:名前空間に属する
	defBuiltin(name: string, fnc: ()=> T_VAL_D) {
		this.#hBuiltin[name] = fnc;
	}

	// 代入トリガの登録（本家 sn.sound.global_volume 等、値としてはただの数値だが
	//	代入された瞬間に効かせたい副作用を持つ変数のため）。専用タグを経由しない
	//	直接代入（[let]・&=・設定画面）にも反応させたいので、defBuiltin()とは別に
	//	set()の中で引く（読み出しは普通の変数として#hへ格納されたままで良い）
	defSetTrigger(name: string, fnc: (v: T_VAL_D)=> void) {
		const {ns, key} = VarStore.parseName(name);
		this.#hSetTrigger[`${ns}.${key}`] = fnc;
	}
	// sys:const.sn.sound.<buf>.volumeの代入トリガ登録（設定画面のスライダから
	//	&sys:const.sn.sound.VOICE.volume=… のように直接代入された時にも即座に効かせるため）
	defSetTriggerSoundVol(fnc: (buf: string, v: T_VAL_D)=> void) {
		this.#fncTriggerSoundVol = fnc;
	}

	// 変数名の分解（本家 PropParser.getValName() 相当）
	//	・「名前空間:」省略時は tmp
	//	・末尾「@str」指定時は取得時の自動キャストを行わない
	//	・「["キー"]」「['キー']」記法は「.キー」へ正規化する（本家 #getValName_B2D()）
	static readonly REG_NAME = /^(?:(tmp|game|save|sys|mp):)?([^\s:@]+)(@str)?$/;
	static parseName(name: string): {ns: T_NS; key: string; atStr: boolean} {
		const m = VarStore.REG_NAME.exec(name.trim());
		if (! m) throw `変数名が不正です：${name}`;
		const ns0 = m[1] ?? 'tmp';	// 省略時の既定は本家に合わせ"tmp"
		const ns = H_NS_ALIAS[ns0] ?? <T_NS>ns0;
		return {ns, key: VarStore.#bracket2dot(m[2]!), atStr: Boolean(m[3])};
	}
	static #bracket2dot(str: string): string {
		let i: number, e: number, s = str;
		for (;;) {
			i = s.indexOf('["');
			if (i < 0) {
				i = s.indexOf(`['`);
				if (i < 0) break;
				e = s.indexOf(`']`, i +2);
			}
			else e = s.indexOf('"]', i +2);
			if (e < 0) break;

			s = s.slice(0, i) +'.'+ s.slice(i +2, e) + s.slice(e +2);
		}
		return s;
	}

	// 変数の取得（本家 Variable.getVal() 相当）
	//	def   … 未定義時に返す既定値（既定はundefined。本家準拠）
	//	touch … trueなら、未定義だった場合にdefをストアへ書き込む
	get(name: string, def?: T_VAL_D, touch = false): T_VAL_D {
		if (! name.trim()) throw '[変数参照] nameは必須です';
		const {ns, key, atStr} = VarStore.parseName(name);
		if (ns === 'tmp') {
			const fnc = this.#hBuiltin[key];
			if (fnc) return atStr ? fnc() : VarStore.castAuto(fnc());
		}

		const k = `${ns}.${key}`;
		if (k in this.#h) return atStr || this.#setNoCast.has(k)
			? this.#h[k]
			: VarStore.castAuto(this.#h[k]);

		if (touch) {
			this.#h[k] = def;
			return atStr ? def : VarStore.castAuto(def);
		}

		const val = this.#getFromJson(ns, key, def);
		return atStr ? val : VarStore.castAuto(val);
	}

	// 変数名そのものが未定義の場合、名前を「.」で刻んで前方一致で探し、
	//	見つかった値をJSONとして解釈できればその下の階層を辿る（本家 Variable.ts:557-599）。
	//	**格納変数(#h)だけでなく組み込み変数(#hBuiltin。tmp:のみ)も前方一致の起点にする**：
	//	`const.sn.lay`のように「JSONツリーを返す組み込み変数」の下位（`const.sn.lay.0`）を
	//	辿れるようにするため（本家の組み込み変数はJSON文字列で階層を持つ）。
	#getFromJson(ns: T_NS, key: string, def: T_VAL_D): T_VAL_D {
		const aNm = key.split('.');
		const len = aNm.length;
		let n = '';
		for (let i=0; i<len; ++i, n += '.') {
			n += String(aNm[i]);
			const kk = `${ns}.${n}`;
			// 前方一致でヒットした「生の値」。格納変数を優先し、無ければ組み込み変数を評価する
			let raw: T_VAL_D;
			if (kk in this.#h) raw = this.#h[kk];
			else if (ns === 'tmp' && this.#hBuiltin[n]) raw = this.#hBuiltin[n]!();
			else continue;	// 未定義なら名前を延ばして探索続行

			let v: unknown;
			try {v = JSON.parse(String(raw))}
			catch {
				// JSONとして解釈できない値。本家はここで例外になるが、
				// bluesnovelでは「JSONではない値がヒットした」だけとみなし探索を続ける
				if (i +1 === len) return raw;
				continue;
			}
			if (Object.prototype.toString.call(v) !== '[object Object]') {
				if (i +1 === len) return <T_VAL_D>v;	// 最下層ならそのまま返す
				continue;
					// 短い名前でヒットしたが、JSONでもなく
					// 変数名にはまだ続きがあるので探索続行
			}

			let val: unknown = v;
			let j = i;	// JSONオブジェクトの階層を降りつつ探索
			while (++j < len) {
				const nj = aNm[j]!;
				if (! (nj in <object>val)) return def;

				val = (<{[k: string]: unknown}>val)[nj];
				if (Object.prototype.toString.call(val) !== '[object Object]'
					|| j +1 === len) break;	// 最下層ならそのまま返す
			}

			return val instanceof Object ? JSON.stringify(val) : <T_VAL_D>val;
		}
		return def;
	}

	// 値の自動キャスト（本家 Variable.#castAuto()）。
	//	'true'/'false'/'null'、及び数値リテラル文字列を、それぞれの型へ変換して返す
	//	（'undefined'はundefinedへ。本家 #castAuto() と同じ）
	static readonly REG_NUMERICLITERAL = /^-?[\d.]+$/;
	static castAuto(val: T_VAL_D): T_VAL_D {
		if (typeof val !== 'string') return val;
		if (val === 'true') return true;
		if (val === 'false') return false;
		if (val === 'null') return null;
		if (val === 'undefined') return undefined;
		if (VarStore.REG_NUMERICLITERAL.test(val)) return parseFloat(val);

		return val;
	}
	// 変数への代入。castは[let]/[let_ml]/「&計算」書式のcast指定（省略時は変換しない）
	//	（本家 #setVal()＝チェックあり相当。ユーザースクリプトからの直接代入経路専用）
	set(name: string, val: T_VAL_D, cast: T_CAST = '') {
		this.#setImpl(name, val, cast, true);
	}
	// チェック無し版（本家 setVal_Nochk() 相当）。エンジン内部が自身の状態（save:const.sn.mesLayer等）
	//	を繰り返し書き戻す口で、const.*キーの再代入禁止ガードの対象外にする
	setNochk(name: string, val: T_VAL_D, cast: T_CAST = '') {
		this.#setImpl(name, val, cast, false);
	}
	#setImpl(name: string, val: T_VAL_D, cast: T_CAST, chkConst: boolean) {
		const {ns, key} = VarStore.parseName(name);
		// 組み込み変数はget()と同様、tmp:名前空間の場合のみガードする
		//（game:/sys:で同名のキーを使うこと自体は許容する）
		if (ns === 'tmp' && key in this.#hBuiltin) throw `組み込み変数【${name}】へは代入できません`;

		const k = `${ns}.${key}`;
		// 本家 Variable.ts:503-505：const.*キーは名前空間問わず、一度セットされたら再代入禁止
		//（初回セットは許容。エンジン内部状態（save:const.sn.mesLayer等）がユーザースクリプトの
		//	[let]で誤って上書きされて黙って壊れるのを防ぐ）
		if (chkConst && key.startsWith('const.') && k in this.#h) throw `変数【${name}】は書き換え不可です`;

		if (cast === 'str') this.#setNoCast.add(k); else this.#setNoCast.delete(k);
		const v = VarStore.castTo(val, cast);
		this.#h[k] = v;
		this.#hSetTrigger[k]?.(v);

		// sys:const.sn.sound.<buf>.volumeはbuf動的なので、#hSetTriggerの完全一致とは別に見る
		if (ns === 'sys' && this.#fncTriggerSoundVol) {
			const m = /^const\.sn\.sound\.([^.]+)\.volume$/.exec(key);
			if (m) this.#fncTriggerSoundVol(m[1]!, v);
		}
	}

	// cast指定による値の変換（本家 Variable.ts:317 #let() のswitchに対応）。
	//	str は「値は文字列化するが、自動キャストの抑止はset()側で覚える」という分担にしている
	static castTo(val: T_VAL_D, cast: T_CAST): T_VAL_D {
		switch (cast) {
		case '':	return val;
		case 'num':	return VarStore.#toNum(val);
		case 'int':	return int(VarStore.#toNum(val));
		case 'uint':return uint(VarStore.#toNum(val));
		// 本家 argChk_Boolean() 準拠：nullは偽、文字列'false'も偽、空文字も偽、'0'は真
		case 'bool':return val === null || val === undefined
			? false
			: String(val) !== 'false' && Boolean(String(val));
		case 'str':	return val === null || val === undefined ? val : String(val);
		default:	throw `cast【${String(cast)}】は未定義です`;
		}
	}
	// 本家 argChk_Num() 準拠：0x始まりは16進、それ以外は浮動小数として読む
	static #toNum(val: T_VAL_D): number {
		const s = String(val);
		const n = s.startsWith('0x') ? parseInt(s, 16) : parseFloat(s);
		if (Number.isNaN(n)) throw `値【${s}】が数値ではありません`;
		return n;
	}

	// mp:名前空間のスナップショット・復元（マクロ呼び出し時の引数受け渡し・戻り時の復元用。
	// 本家 Variable.ts の cloneMp()/setMp() 簡略版。ScriptEngine.ts の#aCallStk[].hMp から使用）
	cloneMp(): {[key: string]: T_VAL_D} {
		const h: {[key: string]: T_VAL_D} = {};
		for (const k of Object.keys(this.#h)) if (k.startsWith('mp.')) h[k.slice(3)] = this.#h[k];
		return h;
	}
	setMp(h: {[key: string]: T_VAL_D}) {
		this.#delNs('mp.');
		for (const k of Object.keys(h)) this.#h[`mp.${k}`] = h[k];
	}

	// 名前空間まるごとのスナップショット・復元（しおり＝T_MARKのhSave、およびsys:の永続化用。
	//	本家 Variable.cloneSave()/mark2save() と data.sys の出し入れに相当）。
	//	cast=strの記録（#setNoCast）も一緒に運ぶ。でないと復元後に'0123'が123へ自動キャストされてしまう
	cloneNs(ns: T_NS): {[key: string]: T_VAL_D} {
		const p = `${ns}.`;
		const h: {[key: string]: T_VAL_D} = {};
		for (const k of Object.keys(this.#h)) if (k.startsWith(p)) {
			const nm = k.slice(p.length);
			h[this.#setNoCast.has(k) ? `${nm}@str` : nm] = this.#h[k];
		}
		return h;
	}
	setNs(ns: T_NS, h: {[key: string]: T_VAL_D}) {
		const p = `${ns}.`;
		this.#delNs(p);
		// sys:は初期値の上に重ねる。保存データに無いキー（古い版・本家の書いた物）を未定義にしない
		if (ns === 'sys') this.#initSys();
		for (const [nm, v] of Object.entries(h)) {
			const atStr = nm.endsWith('@str');
			const k = p + (atStr ? nm.slice(0, -4) : nm);
			this.#h[k] = v;
			if (atStr) this.#setNoCast.add(k);
		}
	}

	// [dump_val]用：名前空間ごとに格納変数を並べる（本家 Variable.ts:623 #dump_val()）。
	//	組み込み変数（遅延評価の関数）は本家同様含めない——参照した瞬間の値でしかなく、
	//	「今どんな変数が入っているか」を見るという用途からも外れるため
	dump(): {[ns: string]: {[key: string]: T_VAL_D}} {
		const h: {[ns: string]: {[key: string]: T_VAL_D}} = {tmp: {}, game: {}, sys: {}, mp: {}};
		for (const k of Object.keys(this.#h)) {
			const i = k.indexOf('.');
			const ns = k.slice(0, i);
			(h[ns] ??= {})[k.slice(i +1)] = this.#h[k];
		}
		return h;
	}

	// [clearvar]相当：gameのみクリア（本家準拠でsys/tmpは対象外）
	clearGame() {this.#delNs('game.')}
	// [clearsysvar]相当。消したあと初期値を入れ直す（本家 #clearsysvar() も
	//	creSYS_DATA()で作り直すので、消去後も既定値は生きている）
	clearSys() {
		const aVol = Object.keys(this.#h).filter(k=> /^sys\.const\.sn\.sound\.[^.]+\.volume$/.test(k));
		this.#delNs('sys.');
		this.#initSys();
		// 入れ直しは代入トリガを通らないので呼ぶ（全体音量などが消去前のままになる）
		for (const [k, fnc] of Object.entries(this.#hSetTrigger)) if (k.startsWith('sys.')) fnc(this.#h[k]);
		for (const k of aVol) this.#fncTriggerSoundVol?.(k.split('.').at(-2)!, this.#h[k] ?? 1);
	}
	// 指定名前空間の変数を消す（cast=strの記録も一緒に消さないと、
	//	同名で入れ直したときに自動キャストが効かないままになる）
	#delNs(prefix: string) {
		for (const k of Object.keys(this.#h)) if (k.startsWith(prefix)) {
			// eslint-disable-next-line @typescript-eslint/no-dynamic-delete -- 名前を鍵にした辞書から消す
			delete this.#h[k];
			this.#setNoCast.delete(k);
		}
	}
}
