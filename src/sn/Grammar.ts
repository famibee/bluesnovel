/* eslint-disable @typescript-eslint/no-non-null-assertion */
/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2019-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import {AnalyzeTagArg} from './AnalyzeTagArg';
import {getFn} from './CmnLib';
import {type T_Config, SEARCH_PATH_ARG_EXT} from './ConfigBase';


export type TArg = {
	':タグ名'?	: string;
	canskip?	: boolean;

	layer?	: string;	// レイヤ系
	class?	: string;
	index?	: number;
	dive?	: string;
	page?	: string;
	alpha?	: number;
	pivot_x?: number;
	pivot_y?: number;
	rotation?	: number;
	scale_x?: number;
	scale_y?: number;
	visible?: boolean;
	blendmode?	: string;

	left?	: number;
	top?	: number;
	width?	: number;
	height?	: number;
	pl?		: number;
	pr?		: number;
	pt?		: number;
	pb?		: number;

	rotate?	: number;
	in_style?	: string;
	out_style?	: string;
	ffs?	: string;
	noffs?	: string;
	kinsoku_sol?	: string;
	kinsoku_eol?	: string;
	kinsoku_dns?	: string;
	kinsoku_bura?	: string;
	bura?	: boolean;
	break_fixed?		: boolean;
	break_fixed_left?	: number;
	break_fixed_top?	: number;

	time?	: number;
	rule?	: string;
	glsl?	: string;
	render?	: boolean;

	pos?	: string;
	text?	: string;
	wait?	: number;
	record?	: boolean;
	pic?	: string;
	enabled?: boolean;
	hint?		: string;
	hint_style?	: string;
	hint_opt?	: string;
	clickse?	: string;
	enterse?	: string;
	leavese?	: string;
	clicksebuf?	: string;
	entersebuf?	: string;
	leavesebuf?	: string;
	onenter?	: string;
	onleave?	: string;

	t?	: string;
	r?	: string;
	exp?	: string;
	char?	: string;
	sesame?	: string;
	cast?	: string;
	val?	: string;
	flags?	: string;
	reg?	: string;
	len?	: string;
	url?	: string;
	format?	: string;
	chain?	: string;
	path?	: string;

	fn?		: string;
	face?	: string;
	label?	: string;
	call?	: boolean;
	global?	: boolean;
	name?	: string;
	clear_local_event?	: boolean;

	style?			: string;
	style_hover?	: string;
	style_clicked?	: string;
	r_style?		: string;
	r_style_hover?	: string;
	r_style_clicked?: string;
	r_align?	: string;

	b_width?	: string;
	b_height?	: string;
	b_color?	: string;
	b_alpha?	: number;
	b_alpha_isfixed?	: boolean;
	b_pic?		: string;
	back_clear?	: string;

	max_col?	: string;
	max_row?	: string;
	bura_col?	: string;
	chk_overrow?	: string;

	dx?	: number;
	dy?	: number;

	key?	: string;
	type?	: string;	// 3Dレイヤで使用
	camera_target?	: string;

	arg?	: TArg;
	fnc?	: ()=> void;

	filter?	: string;
	matrix?	: string;
	clear_filter?	: boolean;
	enable_filter?	: boolean;

	ease?	: string;

	centering?	:boolean;
	x?		: number | string;
	y?		: number | string;

	id?			: string;
	src?		: string;
	var_name?	: string;
	set_fnc?	: string;
	break_fnc?	: string;

	from?	: number;
	to?		: number | string;
	place?	: number;
	add?	: string;
	del?	: string;

	buf?	: string;	// 音系
	buf2?	: string;
	loop?	: boolean;
	volume?	: number;
	speed?	: number;
	start_ms?	: number;
	ret_ms?	: number;
	end_ms?	: number;
	join?	: boolean;
	do_rec?	: boolean;
	pan?	: number;
	stop?	: boolean;
	delay?	: number;

	clear?	: boolean;

	// デザインモード
	':id_dc'?	: string;
	':id_tag'?	: string;
	':path'?	: string;
	':ln'?		: number;
	':col_s'?	: number;
	':col_e'?	: number;
	':idx_tkn'?	: number;
	':token'?	: string;
	':redraw'?	: boolean;
	design_unit?: boolean;	// デザインモードでこのマクロへの引数変更とするか（内部をサーチさせない）

//	stepin?		: boolean;		// 拡張機能のみ使用：false指定でステップインしない
//	nowarn_unused?	: boolean;	// 拡張機能のみ使用：未使用警告を出さない
}
export type TTag = (hArg: TArg) => boolean;
export type T_HTag = {
// 変数操作
	clearsysvar			: TTag;	// システム変数の全消去
	clearvar			: TTag;	// ゲーム変数の全消去
	let_abs				: TTag;	// 絶対値
	let_char_at			: TTag;	// 文字列から一字取りだし
	let_index_of		: TTag;	// 文字列で検索
	let_length			: TTag;	// 文字列の長さ
	let_ml				: TTag;	// インラインテキスト代入
	let_replace			: TTag;	// 正規表現で置換
	let_round			: TTag;	// 四捨五入
	let_search			: TTag;	// 正規表現で検索
	let_substr			: TTag;	// 文字列から抜きだし
	let					: TTag;	// 変数代入・演算

// レイヤ共通
	add_lay				: TTag;	// レイヤを追加する
	clear_lay			: TTag;	// レイヤ設定の消去
	finish_trans		: TTag;	// トランス強制終了
	lay					: TTag;	// レイヤ設定
	trans				: TTag;	// ページ裏表を交換
	wt					: TTag;	// トランス終了待ち
	add_filter			: TTag;	// フィルター追加
	clear_filter		: TTag;	// フィルター全削除
	enable_filter		: TTag;	// フィルター個別切替

// トゥイーンアニメ
	pause_tsy			: TTag;	// 一時停止
	resume_tsy			: TTag;	// 一時停止再開
	stop_tsy			: TTag;	// トゥイーン中断
	tsy					: TTag;	// トゥイーン開始
	wait_tsy			: TTag;	// トゥイーン終了待ち

// 文字・文字レイヤ
	autowc				: TTag;	// 文字ごとのウェイト
	ch					: TTag;	// 文字を追加する
	ch_in_style			: TTag;	// 文字出現演出定義
	ch_out_style		: TTag;	// 文字消去演出定義
	clear_text			: TTag;	// 文字消去
	current				: TTag;	// デフォルト文字レイヤ設定
	endlet_ml			: TTag;	// インラインテキスト代入の終端
	endlink				: TTag;	// ハイパーリンクの終了
	er					: TTag;	// ページ両面の文字消去
	graph				: TTag;	// インライン画像表示
	link				: TTag;	// ハイパーリンク
	r					: TTag;	// 改行
	rec_ch				: TTag;	// 履歴書き込み
	rec_r				: TTag;	// 履歴改行
	reset_rec			: TTag;	// 履歴リセット
	ruby2				: TTag;	// 文字列と複数ルビの追加
	set_focus			: TTag;	// フォーカス移動
	span				: TTag;	// インラインスタイル設定
	tcy					: TTag;	// 縦中横を表示する

// 画像・画像レイヤ
	add_face			: TTag;	// 差分名称の定義
	wv					: TTag;	// 動画再生終了待ち

// HTMLフレーム
	add_frame			: TTag;	// フレーム追加
	frame				: TTag;	// フレームに設定
	let_frame			: TTag;	// フレーム変数を取得
	set_frame			: TTag;	// フレーム変数に設定
	tsy_frame			: TTag;	// フレームをトゥイーン開始

// イベント
	clear_event			: TTag;	// イベントを全消去
	enable_event		: TTag;	// イベント有無の切替
	event				: TTag;	// イベントを予約
	l					: TTag;	// 行末クリック待ち
	p					: TTag;	// 改ページクリック待ち
	s					: TTag;	// 停止する
	set_cancel_skip		: TTag;	// スキップ中断予約
	wait				: TTag;	// ウェイトを入れる
	waitclick			: TTag;	// クリックを待つ

// ＢＧＭ・効果音
	fadebgm				: TTag;	// BGMのフェード
	fadeoutbgm			: TTag;	// BGMのフェードアウト
	fadeoutse			: TTag;	// 効果音のフェードアウト
	fadese				: TTag;	// 効果音のフェード
	playbgm				: TTag;	// BGM の演奏
	playse				: TTag;	// 効果音の再生
	stop_allse			: TTag;	// 全効果音再生の停止
	stopbgm				: TTag;	// BGM 演奏の停止
	stopfadese			: TTag;	// 音声フェードの停止
	stopse				: TTag;	// 効果音再生の停止
	volume				: TTag;	// BGMや効果音の音量を指定
	wb					: TTag;	// BGM フェードの終了待ち
	wf					: TTag;	// 効果音フェードの終了待ち
	wl					: TTag;	// BGM 再生の終了待ち
	ws					: TTag;	// 効果音再生の終了待ち
	xchgbuf				: TTag;		// サウンドバッファの交換

// 条件分岐
	else				: TTag;	// その他ifブロック開始
	elsif				: TTag;	// 別条件のifブロック開始
	endif				: TTag;	// ifブロックの終端
	if					: TTag;	// ifブロックの開始

// ラベル・ジャンプ
	button				: TTag;	// ボタンを表示
	call				: TTag;	// サブルーチンコール
	jump				: TTag;	// シナリオジャンプ
	page				: TTag;	// ページ移動
	pop_stack			: TTag;	// コールスタック破棄
	return				: TTag;	// サブルーチンから戻る

// マクロ
	bracket2macro		: TTag;	// 括弧マクロの定義
	char2macro			: TTag;	// 一文字マクロの定義
	endmacro			: TTag;	// マクロ定義の終了
	macro				: TTag;	// マクロ定義の開始

// しおり
	copybookmark		: TTag;	// しおりの複写
	erasebookmark		: TTag;	// しおりの消去
	load				: TTag;	// しおりの読込
	record_place		: TTag;	// セーブポイント指定
	reload_script		: TTag;	// スクリプト再読込
	save				: TTag;	// しおりの保存

// 画面揺らし
	quake				: TTag;	// 画面を揺らす
	stop_quake			: TTag;	// 画面揺らし中断
	wq					: TTag;	// 画面揺らし終了待ち

// システム
	close				: TTag;	// アプリの終了
	export				: TTag;	// プレイデータをエクスポート
	import				: TTag;	// プレイデータをインポート
	loadplugin			: TTag;	// プラグインの読み込み
	navigate_to			: TTag;	// ＵＲＬを開く
	snapshot			: TTag;	// スナップショット
	title				: TTag;	// タイトル指定
	toggle_full_screen	: TTag;	// 全画面状態切替
	update_check		: TTag;	// 更新チェック機能
	window				: TTag;	// アプリウインドウ設定

// デバッグ・その他
	dump_lay			: TTag;	// レイヤのダンプ
	dump_script			: TTag;	// 外部へスクリプトを表示
	dump_stack			: TTag;	// スタックのダンプ
	dump_val			: TTag;	// 変数のダンプ
	log					: TTag;	// ログ出力
	trace				: TTag;	// デバッグ表示へ出力
}


// ここから下は本家 skynovel_esm/src/sn/Grammar.ts:333- の字句解析部をそのまま移植したもの。
//	試作版のScriptEngine.tokenize()（単純な正規表現3種）では、
//	・複数行に渡るタグ	・文字列リテラル中の「[」「]」「;」	・コメント
//	・[let_ml]〜[endlet_ml]	・エスケープ文字	・一文字／括弧マクロ
//	といった本家の仕様を再現できないため、解析部だけ先に本家同等へ引き上げる。
//	テストも本家 test/Grammar.test.ts を丸ごと移植している（test/Grammar.test.ts）

export type Script = {
	aToken	: string[];		// トークン群
	len		: number;		// トークン数
	aLNum	: number[];		// トークンの行番号
};


export const	REG_TAG	= /(?<name>[^\s;\]]+)/;	// test用にexport

// resolveScript / testTagLetml で毎回リテラル生成しないようくくり出し（本家 Grammar.ts 同）
const REG_CRLF			= /\r\n?/g;
const REG_LETML_SPLIT	= /^([^\]]+?])(.*)$/s;
const REG_IS_LETML		= /^\[let_ml\s/;
const REG_IS_ENDLETML	= /^\[endlet_ml\s*]/;

// トークン内の改行数（行番号加算用）。本家は ScriptIterator 側で遅延計算だが試作版は
//	resolveScript でトークン化時に一括計算する（下）。その走査ループで何度も呼ぶので集約
const REG_LF			= /\n/g;
export function	numLF(s: string): number {return (s.match(REG_LF) ?? []).length}
export function	tagToken2Name_Args(token: string): [name: string, args: string] {
	const e = REG_TAG.exec(token.slice(1, -1));
	const g = e?.groups;
	if (! g) throw `タグ記述【${token}】異常です(タグ解析)`;

	const nm = g.name!;
	return [nm, token.slice(1 +nm.length, -1)];
}
export function	tagToken2Name(token: string): string {
	const e = REG_TAG.exec(token.slice(1));
	const g = e?.groups;
	if (! g) throw `タグ記述【${token}】異常です(タグ解析)`;

	return g.name!;
}

// 「&名前 = 式 = キャスト」書式を分解する（本家 Grammar.ts:357）
export function	splitAmpersand(token: string): {
		name: string;
		text: string;
		cast?: string;
} {	// テスト用にpublic
	const equa = token.replaceAll('===', '≡').replaceAll('==', '＝').replaceAll('!=', '≠').split('=');
		// 長い演算子から退避：'===' を先に潰さないと "===" の3連続が「==」+ 食い残し「=」に分かれ、
		// 食い残しが代入区切りと誤認されて3分割に化ける。'!==' は「!」+「==」なので'==' 側の退避で
		// 巻き込まれ、なお != を弾けないので中途半端ではある
	const cnt_equa = equa.length;
	if (cnt_equa < 2 || cnt_equa > 3) throw '「&計算」書式では「=」指定が一つか二つ必要です';

	const [e0, e1, e2] = equa;
	if (e1!.startsWith('&')) throw '「&計算」書式では「&」指定が不要です';
	return {
		name: e0!.replaceAll('≡', '===').replaceAll('＝', '==').replaceAll('≠', '!='),
		text: e1!.replaceAll('≡', '===').replaceAll('＝', '==').replaceAll('≠', '!='),
		...cnt_equa === 3 ?{cast: e2!.replaceAll('≡', '===').replaceAll('＝', '==').replaceAll('≠', '!=').trim()} :{},
	};
}


export class Grammar {
	// cfgは`fn=…*`のワイルドカード展開（#replaceScript_Wildcard）にしか使わないため、
	//	bluesnovelでは省略可とした（本家は必須）。省略時はワイルドカード展開を行わない。
	//	試作は同一ファイル内のみ対応なので、ScriptEngineはcfg無しで生成している
	constructor(private readonly cfg?: T_Config) {this.setEscape('')}

	#REG_TOKEN	: RegExp;
	#ce			= '';
	// 設定中のエスケープ文字（未設定なら空文字）。
	//	本家は表示側（RubySpliter.putTxt()）でエスケープの1文字目を落とすが、
	//	bluesnovelにRubySpliterはまだ無いので、ScriptEngineが同じことをするために公開する
	get ce() {return this.#ce}
	// エスケープ文字の設定（本家 Grammar.ts:381）。トークン化用の正規表現を組み立て直す
	setEscape(ce: string) {
		if (this.#hC2M && ce in this.#hC2M) throw '[エスケープ文字] char【'+ ce +'】が登録済みの括弧マクロまたは一文字マクロです';

		// 1083 matches (14577 step, 9.9ms) https://regex101.com/r/dP0tAY/1
		/*
\\\S |
 \n+
| \t+
|	\[let_ml \s+ [^\]]+ ]
	.+? (?=\[endlet_ml [\]\s])
| \[ BODY* ]
| \[ BODY* ;[^\n]* ]	（同じ行のコメント内の ] で閉じる場合）
| \[ [^\]\n]* ]		（引用符の対応が取れない、一行のタグ）
| \[ [^[\]]* ]		（同じく、中に [ の無い複数行のタグ）
| \[					（閉じていないタグ。'[' だけのトークンになり、呼び出し側でエラーにする）
| ;[^\n]*
| &[^&\n]+&
| &&?(?: [^"'#;\n&]+ | (["'#]).*?\2 )+
| ^\*[^\s\[&;\\]+
| [^\n\t\[;\\]+

BODY = (?: [^"'#;\]]+ (?![^"'#;\]]) | (["'#])(?:(?!\1).)*\1 | ;[^\n]*\n )
	（エスケープ指定時は、引用符内の「\ + 一文字」を読み飛ばす形を先に試す。この形は「\ + 改行」以外で改行をまたがない）
		*/
		// BODY はどの文字列も一通りにしか区切れないようにする。区切り方が複数あると、
		// 閉じていないタグで指数関数的にバックトラックし、固まる
		const body = (no: number, esc = '')=>
			'(?:'+
				'[^"\'#;\\]]+(?![^"\'#;\\]])|'+		// タグ
				`(["'#])(?:${esc ?`\\${esc}.|(?!\\${String(no)})[^\\${esc}\\n]` :`(?!\\${String(no)}).`})*\\${String(no)}`+	// 引用符内
				// エスケープを読む形は、閉じ引用符が区切りの前の時だけ。値が \ で終わるタグを、後ろの引用符まで伸ばさない
				(esc ?`(?=[\\s\\];\\${esc}]|$)` :'')+'|'+
				';[^\\n]*\\n'+						// コメント
			')*';
		// エスケープ指定時は、引用符内の \" などを読み飛ばす区切り方を先に試す。改行をまたがせないので、
		//	値が \ で終わるタグは素の形になる。素の形の複数行は、テンプレートが頼っているので許す
		const tags = [...ce ?[ce] :[], ''];
		const reTag = [
			...tags.map((esc, i)=> '\\['+ body(i +1, esc) +']'),
			...tags.map((esc, i)=> '\\['+ body(tags.length +i +1, esc) +';[^\\n]*]'),
		].join('|');
		// 引用符の対応が取れなくても、行内で ] まで書いてあるか、次の [ より前に ] があればタグ
		//	（値の it's や、引用符なしの # が奇数個など）。上のどれでも読めない時だけ使う。
		//	区切り方は一通りなので固まらない
		//	限界：後ろの行にも引用符があると、上の形が行をまたいで先に一致し、間の行もタグになる
		//	（複数行の値を許しているため）
		//	まず、組になる引用符は中の ] ごと読み飛ばし、相手の無い引用符はただの文字とする（一行と、[ の無い複数行）
		const reTagLoose = [
			...['\\]\\n', '\\[\\]'].map(x=> `\\[(?:'[^'\\n]*'|"[^"\\n]*"|[^${x}"'])*(?:'(?![^'\\n]*')[^${x}]*|"(?![^"\\n]*")[^${x}]*)?]`),
			'\\[(?:[^\\]\\n]*|[^\\[\\]]*)]',	// 上で読めない形（相手の無い引用符が、後ろの本文の引用符と組になる等）
		].join('|');
		// (new RegExp("~")) の場合は、バックスラッシュは２つ必要
			// https://qiita.com/ue5963/items/bd8e32ac9e6b12aa7fab
		this.#REG_TOKEN = new RegExp(
		(ce	?`\\${ce}\\S|` :'')+	// エスケープシーケンス
		'\\n+'+				// 改行
		'|\\t+'+			// タブ文字
		'|\\[let_ml\\s+[^\\]]+\\]'+
			'.+?'+			// [let_ml]〜[endlet_ml]間のテキスト
		'(?=\\[endlet_ml[\\]\\s])'+
		'|'+ reTag +		// タグ
		'|'+ reTagLoose +	// 引用符の対応が取れないタグ
		'|\\['+			// 閉じていないタグ
		'|;[^\\n]*'+		// コメント
		'|&[^&\\n]+&'+		// ＆表示＆
		'|&&?(?:[^"\'#;\\n&]+|(["\'#]).*?\\'+ String(tags.length *2 +1) +')+'+	// ＆代入
		'|^\\*[^\\s\\[&;\\\\]+'+	// ラベル
		`|[^\\n\\t\\[;${ce ?`\\${ce}` :''}]+`,		// 本文
		'gs');
		this.#REG_CANTC2M = new RegExp(`[\\w\\s;[\\]*=&｜《》${ce ?`\\${ce}` :''}]`);
		this.#REG_TOKEN_NOTXT = new RegExp(`[\\n\\t;\\[*&${ce ?`\\${ce}` :''}]`);
		this.#ce = ce;
	}


	// 括弧マクロの定義（本家 Grammar.ts:431）
	bracket2macro(hArg: TArg, hTag: T_HTag, scr: Script, start_idx: number) {
		const {name, text} = hArg;
		if (! name) throw '[bracket2macro] nameは必須です';
		if (! text) throw '[bracket2macro] textは必須です';
		const op = text.at(0);
		if (! op) throw '[bracket2macro] textは必須です';
		if (text.length !== 2) throw '[bracket2macro] textは括弧の前後を示す二文字を指定してください';
		if (! (name in hTag)) throw `[bracket2macro] 未定義のタグ又はマクロ[${name}]です`;

		this.#hC2M ??= {};
		const cl = text.charAt(1);
		if (op in this.#hC2M) throw '[bracket2macro] text【'+ op +'】が登録済みの括弧マクロまたは一文字マクロです';
		if (cl in this.#hC2M) throw '[bracket2macro] text【'+ cl +'】が登録済みの括弧マクロまたは一文字マクロです';
		if (this.#REG_CANTC2M.test(op)) throw '[bracket2macro] text【'+ op +'】は括弧マクロに使用できない文字です';
		if (this.#REG_CANTC2M.test(cl)) throw '[bracket2macro] text【'+ cl +'】は括弧マクロに使用できない文字です';

		this.#hC2M[cl] = '0';	// チェック用ダミー
		this.#hC2M[op] = `[${name} text=`;

		this.addC2M(`\\${op}[^\\${cl}]*\\${cl}`, `\\${op}\\${cl}`);

		this.#replaceScr_C2M(scr, start_idx);
	}
	// 一文字マクロの定義（本家 Grammar.ts:455）
	char2macro(hArg: TArg, hTag: T_HTag, scr: Script, start_idx: number) {
		const {char, name} = hArg;
		if (! char) throw '[char2macro] charは必須です';
		this.#hC2M ??= {};
		if (char in this.#hC2M) throw '[char2macro] char【'+ char +'】が登録済みの括弧マクロまたは一文字マクロです';
		if (this.#REG_CANTC2M.test(char)) throw '[char2macro] char【'+ char +'】は一文字マクロに使用できない文字です';

		if (! name) throw '[char2macro] nameは必須です';
		if (! (name in hTag)) throw `[char2macro] 未定義のタグ又はマクロ[${name}]です`;

		this.#hC2M[char] = `[${name}]`;

		this.addC2M(`\\${char}`, `\\${char}`);

		this.#replaceScr_C2M(scr, start_idx);
	}
	#REG_CANTC2M	: RegExp;
	#REGC2M			= new RegExp('');
	#regStrC2M		= '';
	#regStrC2M4not	= '';
	addC2M(a: string, b: string) {
		this.#regStrC2M += `${a}|`;
		this.#regStrC2M4not += b;
		this.#REGC2M = new RegExp(
			`(${this.#regStrC2M}[^${this.#regStrC2M4not}]+)`, 'g');
	}


	// スクリプト（.sn一ファイル分の文字列）をトークン列へ分解する（本家 Grammar.ts:483）
	resolveScript(txt: string): Script {
		const a: string[] = txt
		.replaceAll(REG_CRLF, '\n')
		.match(this.#REG_TOKEN)
		?.flatMap((tkn, i, aTkn)=> {
			if (tkn === '[') {
				const ln = 1 +numLF(aTkn.slice(0, i).join(''));
				const [line] = aTkn.slice(i, i +20).join('').split('\n');
				throw `タグが閉じていません（${String(ln)}行目）【${line!.slice(0, 80)}】引用符の対応も確認してください`;
			}
			if (! this.testTagLetml(tkn)) return tkn;

			// [let_ml ...]とその後続テキストは一つにマッチするので、ここで二つに割る
			const r = REG_LETML_SPLIT.exec(tkn);
			if (! r) return tkn;
			const [, a, b] = r;
			return [a!, b!];
		}) ?? [];

		const scr: Script = {aToken: a, len: a.length, aLNum: []};
		// 本家はScriptIterator側で実行時に遅延計算・キャッシュする（ScriptIterator.ts:769〜、
		//	IF分岐やコールスタックの戻り先まで絡む作り）が、試作版は[log]の表示用途だけなので、
		//	トークン化の時点で全トークン分を一括計算する（各トークン内の改行数を積み上げるだけ）
		let ln = 1;
		for (let i = 0; i < a.length; ++i) {
			scr.aLNum[i] = ln;
			ln += numLF(a[i]!);
		}

		this.#replaceScr_C2M(scr);

		this.#replaceScript_Wildcard(scr);

		return scr;
	}


	// [call fn=ab*]等、fn属性のワイルドカード指定をサーチパス上の実ファイル群へ展開する
	//	（本家 Grammar.ts:507）
	readonly #REG_WILDCARD	= /^\[(call|loadplugin)\s/;
	readonly #REG_WILDCARD2	= /\bfn\s*=\s*[^\s\]]+/;
	#replaceScript_Wildcard(scr: Script) {
		if (! this.cfg) return;	// サーチパスが無ければ展開しようがない（bluesnovelでの追加）

		for (let i=scr.len -1; i>=0; --i) {
			const token = scr.aToken[i]!;
			if (! this.#REG_WILDCARD.test(token)) continue;

			const [tag_name, args] = tagToken2Name_Args(token);
			this.#alzTagArg.parse(args);

			const p_fn = this.#alzTagArg.hPrm.fn;
			if (! p_fn) continue;
			const {val: fn} = p_fn;
			if (! fn.endsWith('*')) continue;

			scr.aToken.splice(i, 1, '\t', '; '+ token);
			scr.aLNum.splice(i, 1, NaN, NaN);

			const ext = tag_name === 'loadplugin'
				? SEARCH_PATH_ARG_EXT.CSS
				: SEARCH_PATH_ARG_EXT.SN;
			const a = this.cfg.matchPath('^'+ fn.slice(0, -1) +'.*', ext);
			for (const v of a) {
				const nt = token.replace(
					this.#REG_WILDCARD2,
					'fn='+ decodeURIComponent(getFn(v[ext]!))
				);
				scr.aToken.splice(i, 0, nt);
				scr.aLNum.splice(i, 0, NaN);
			}
		}
		scr.len = scr.aToken.length;
	}
		readonly	#alzTagArg	= new AnalyzeTagArg;


	testTagLetml(tkn: string): boolean {return REG_IS_LETML.test(tkn)}
	testTagEndLetml(tkn: string): boolean {return REG_IS_ENDLETML.test(tkn)}


	// 定義済みの一文字／括弧マクロを、対応するタグトークンへ置き換える（本家 Grammar.ts:548）
	#hC2M	: {[char: string]: string} | undefined = undefined;
	#REG_TOKEN_NOTXT	: RegExp;
	#replaceScr_C2M(scr: Script, start_idx = 0): void {
		if (! this.#hC2M) return;

		for (let i=scr.len- 1; i >= start_idx; --i) {
			const token = scr.aToken[i]!;
			if (this.testNoTxt(token.at(0) ?? '\n')) continue;
				// 省略時は #REG_TOKEN_NOTXT に引っかかる \n に

			const lnum = scr.aLNum[i]!;
			const a = token.match(this.#REGC2M);
			if (! a) continue;
			let del = 1;
			for (let j=a.length -1; j>=0; --j) {
				let ch = a[j]!;
				const macro = this.#hC2M[ch.at(0) ?? ' '];
					// 省略時は #REG_CANTC2M に引っかかる ' ' に
				if (macro) {
					ch = macro +(macro.endsWith(']')
						? ''
						: `'${ch.slice(1, -1)}']`);
					// 文字列は半角空白を意識して''で囲むが、いずれ変えたい場合がある？
				}
				scr.aToken.splice(i, del, ch);

				scr.aLNum.splice(i, del, lnum);
				del = 0;
			}
		}
		scr.len = scr.aToken.length;
	}
	// そのトークンが「地の文ではない」＝タグ・コメント・改行等かを先頭一文字で判定する
	testNoTxt(ch: string): boolean {return this.#REG_TOKEN_NOTXT.test(ch)}	//4tst

}
