/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// 本文履歴（ログ）。純粋部分（src/ts/Log.ts）と、エンジンへの繋ぎこみの両方。
//	本家：Log.ts（履歴本体）・TxtLayer.ts:604（記録の呼び出し）・
//	LayerMng.ts:956/995/1006（改ページ地点）・Variable.ts:645（doRecLog）
//
//	**履歴に積むのは表示側のHTMLではなく、シナリオが書いた本文そのもの**なので、
//	ここは丸ごとブラウザ抜きで見られる。実際の履歴画面（フレーム）はE2E側。

import {Log, htmlOf} from '../src/ts/Log';
import {ScriptEngine} from '../src/ts/ScriptEngine';

import {expect, it} from 'bun:test';


const LAYS = '[add_lay layer=mes class=txt][add_lay layer=sub class=txt][current layer=mes]';
const REC = '[let name=save:sn.doRecLog text=true]';

// シナリオを走らせて const.sn.log.json を読む
function logOf(src: string): { [key: string]: string }[] {
	const se = new ScriptEngine('t1', `${LAYS}${REC}${src}[s]`);
	se.step();
	return <{ [key: string]: string }[]>JSON.parse(String(se.getVal('tmp:const.sn.log.json')));
}
// 書きかけの現ページを落とした、確定ページだけの本文
const fixed = (a: { [key: string]: string }[])=> a.slice(0, -1).map(v=> v.text);


// ============ htmlOf（生の本文 → 履歴用HTML）============

it('htmlOf_平文はそのまま、改行は<br/>', ()=> {
	expect(htmlOf('あい\nうえ')).toBe('あい<br/>うえ');
});

it('htmlOf_ルビ記法を<ruby>へ起こす', ()=> {
	// 本家は表示済みHTMLから削り出すが、こちらは splitCh() の結果から組み立てる
	expect(htmlOf('蜊《あさり》')).toBe('<ruby>蜊<rt>あさり</rt></ruby>');
});

it('htmlOf_ルビの位置指定は落としてルビ文字だけ残す', ()=> {
	// 位置指定（r_align）自体が未対応。Txt.ts rubyTxt() と同じ扱いに揃える
	expect(htmlOf('｜文字《center｜るび》')).toBe('<ruby>文字<rt>るび</rt></ruby>');
});

it('htmlOf_HTMLに見える文字はエスケープする', ()=> {
	// 履歴はフレーム側で innerHTML に入るので、本文の<>&がタグとして効いてはいけない
	expect(htmlOf('a<b>&c')).toBe('a&lt;b&gt;&amp;c');
});

it('htmlOf_空文字は空文字', ()=> {
	expect(htmlOf('')).toBe('');
});


// ============ Log（純粋部分）============

it('Log_改ページで確定し、書きかけは末尾に残る', ()=> {
	const lg = new Log;
	lg.add('いち');
	lg.pagebreak();
	lg.add('に');
	expect(JSON.parse(lg.json())).toEqual([{text: 'いち'}, {text: 'に'}]);
});

it('Log_空ページは積まない', ()=> {
	// 本家 Log.ts:105。[er]が続いたりUI画面を出入りしただけで履歴が増えては困る
	const lg = new Log;
	lg.pagebreak();
	lg.pagebreak();
	expect(JSON.parse(lg.json())).toEqual([{text: ''}]);
});

it('Log_max_lenを超えたら古い方から捨てる', ()=> {
	const lg = new Log(()=> 2);
	for (const c of ['あ', 'い', 'う']) {lg.add(c); lg.pagebreak()}
	expect(fixed(<{text: string}[]>JSON.parse(lg.json()))).toEqual(['い', 'う']);
});

it('Log_resetは全消去、textで置き換えられる', ()=> {
	const lg = new Log;
	lg.add('いち'); lg.pagebreak(); lg.add('に');
	lg.reset('さん');
	expect(JSON.parse(lg.json())).toEqual([{text: 'さん'}]);
});

it('Log_place_ページ内で最初のsetPlaceKeyだけを焼き込む', ()=> {
	// [page place=N]用（分家独自）。[l]で停止点が複数できてもページ頭を指すよう最初の1回が勝つ
	const lg = new Log;
	lg.setPlaceKey('0:main');
	lg.add('いち');
	lg.setPlaceKey('5:main');	// ページ途中の[l]の分。無視される
	lg.pagebreak();
	lg.setPlaceKey('9:main');	// 次ページの頭
	lg.add('に');
	expect(JSON.parse(lg.json())).toEqual([
		{text: 'いち', place: '0:main'},
		{text: 'に', place: '9:main'},
	]);
});

it('Log_place_空文字で明示クリア（[page clear=true]）', ()=> {
	const lg = new Log;
	lg.setPlaceKey('0:main');
	lg.setPlaceKey('');
	lg.add('いち');
	lg.pagebreak();
	expect(JSON.parse(lg.json())).toEqual([{text: 'いち'}, {text: ''}]);	// place無し
});

it('Log_placeKeyOf_行番号→演じ直しkey（書きかけ現ページも引ける）', ()=> {
	const lg = new Log;
	lg.setPlaceKey('0:main'); lg.add('いち'); lg.pagebreak();
	lg.setPlaceKey('9:main'); lg.add('に');
	expect(lg.placeKeyOf(0)).toBe('0:main');
	expect(lg.placeKeyOf(1)).toBe('9:main');	// 書きかけの現ページ
	expect(lg.placeKeyOf(2)).toBe('');			// 範囲外
	expect(lg.placeKeyOf(-1)).toBe('');
});

it('Log_playbackは確定ページを読み直し、書きかけは捨てる', ()=> {
	// 本家 Log.ts:113 と同じ。ロード直後は「まだ何も読んでいない」状態から始まる
	const lg = new Log;
	lg.add('捨てられる');
	lg.playback(`[{"text":"いち"},{"text":"に"}]`);
	expect(JSON.parse(lg.json())).toEqual([{text: 'いち'}, {text: 'に'}, {text: ''}]);
});

it('Log_playbackは壊れたJSONでも例外にしない', ()=> {
	const lg = new Log;
	lg.playback('{壊れている');
	expect(JSON.parse(lg.json())).toEqual([{text: ''}]);
});


// ============ エンジンへの繋ぎこみ ============

it('log_本文が履歴に積まれる', ()=> {
	expect(logOf('あいう')).toEqual([{text: 'あいう'}]);
});

it('log_doRecLogがfalseの間は積まない', ()=> {
	// テンプレは設定・履歴などのUI画面へ出入りする間だけfalseへ倒す。
	//	**本家は記録を止めるのでなく`<span class="offrec">`で包んで履歴側で隠す**が、
	//	こちらは履歴の蓄積が表示と別物なので単に積まない
	const se = new ScriptEngine('t1', `${LAYS}見える${REC}[p]`);
	se.step();
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json')))).toEqual([{text: ''}]);
});

it('log_既定はfalse（何も書かなければ記録しない）', ()=> {
	// 本家 CmnInterface.ts:149 の 'sn.doRecLog': false と同じ
	const se = new ScriptEngine('t1', `${LAYS}あいう[s]`);
	se.step();
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json')))).toEqual([{text: ''}]);
});

it('log_[p]がページ区切りになる', ()=> {
	// [p]は「次に進んだとき」に本文を消す作りなので、履歴もそこで確定する
	const se = new ScriptEngine('t1', `${LAYS}${REC}いち[p]に[s]`);
	se.step();	// [p]まで
	se.step();	// 再開＝ここで改ページ
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json'))))
		.toEqual([{text: 'いち'}, {text: 'に'}]);
});

it('log_[er]は履歴を消さずに1ページとして確定させる', ()=> {
	expect(fixed(logOf('いち[er]に'))).toEqual(['いち']);
});

it('log_[clear_text]も表ページなら区切りになる', ()=> {
	expect(fixed(logOf('いち[clear_text]に'))).toEqual(['いち']);
});

it('log_[clear_text page=back]は履歴に触らない', ()=> {
	// 履歴は既定文字レイヤの表ページだけが対象（本家 LayerMng.ts:995 も同じ条件）
	expect(logOf('いち[clear_text page=back]に')).toEqual([{text: 'いちに'}]);
});

it('log_layer指定で別レイヤへ書いた本文は履歴に積まない', ()=> {
	// 履歴に残るのは現在レイヤの表ページだけ（本家 TxtLayer.ts:604 isCur。本家はisCurが
	//	同名レイヤの表裏どちらにも立つが、こちらは表だけに絞る。[trans]の項参照）
	expect(logOf('いち[ch layer=sub text=別レイヤ]')).toEqual([{text: 'いち'}]);
});

it('log_page=backへ書いた本文は履歴に積まない', ()=> {
	expect(logOf('いち[ch page=back text=裏]')).toEqual([{text: 'いち'}]);
});

it('log_[current]の切替前に確定させる', ()=> {
	// 本家 LayerMng.ts:956「カレント変更前に現在の履歴を保存」。
	//	でないと前のレイヤの書きかけが次のレイヤの本文と地続きになる
	expect(fixed(logOf('いち[current layer=sub]に'))).toEqual(['いち']);
});

it('log_[current]が同じレイヤなら区切らない', ()=> {
	expect(logOf('いち[current layer=mes]に')).toEqual([{text: 'いちに'}]);
});

it('log_[clear_lay]は既定文字レイヤの表を消すときだけ確定させる', ()=> {
	expect(fixed(logOf('いち[clear_lay layer=mes page=fore]に'))).toEqual(['いち']);
	expect(logOf('いち[clear_lay layer=sub page=fore]に')).toEqual([{text: 'いちに'}]);
	// [clear_lay]のpage既定は'fore'（本家 Pages.argChk_page(hArg, 'fore')と同じ。
	//	2026-08-24、todo.mdの指摘どおり'back'既定は誤りと判明し修正）なので、素で書くと表を消す＝確定する
	expect(fixed(logOf('いち[clear_lay layer=mes]に'))).toEqual(['いち']);
});

it('log_[ch record=false]は履歴に残さない', ()=> {
	// 本家 LayerMng.ts:920。表示はされるが履歴には出ない
	expect(logOf('[ch text=みえる record=false]')).toEqual([{text: ''}]);
});

it('log_[rec_ch]は表示せず履歴にだけ積む', ()=> {
	const se = new ScriptEngine('t1', `${LAYS}${REC}[rec_ch text=ひみつ][s]`);
	const aAct = se.step();
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json')))).toEqual([{text: 'ひみつ'}]);
	expect(aAct.find(v=> v.t === 'chgStr')).toBeUndefined();	// 画面には出ない
});

it('log_[rec_ch]はdoRecLogがfalseでも積む（明示的な書き込みなので）', ()=> {
	const se = new ScriptEngine('t1', `${LAYS}[rec_ch text=ひみつ][s]`);
	se.step();
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json')))).toEqual([{text: 'ひみつ'}]);
});

it('log_[rec_r]は履歴改行', ()=> {
	expect(logOf('[rec_ch text=あ][rec_r][rec_ch text=い]'))
		.toEqual([{text: 'あ<br/>い'}]);
});

it(`log_[rec_ch]のstyleは[ch]と同じくtextへ<span>で乗る`, ()=> {
	// [ch]と同じ「本文ストリームへの埋め込み命令」経由なので、htmlOf()のsplitCh解釈がそのまま効く。
	//	styleそのものも、本家同様ページのメタデータとしてJSONに残る（下のテスト参照）
	expect(logOf(`[rec_ch text=あ style='color:red;']`))
		.toEqual([{text: `<span style='color:red;'>あ</span>`, style: 'color:red;'}]);
});

it(`log_[rec_ch]のr_styleはルビ側の<rt>へ乗る`, ()=> {
	expect(logOf(`[rec_ch text=蜊《あさり》 r_style='color:blue;']`))
		.toEqual([{text: `<ruby>蜊<rt style='color:blue;'>あさり</rt></ruby>`, r_style: 'color:blue;'}]);
});

it('log_[rec_ch]の任意属性はページのメタデータとしてJSONへそのまま乗る', ()=> {
	// 本家 Log.ts:67 #LastLog = {...hArg, text}。フレーム側JSが読む想定
	expect(logOf('[rec_ch text=あ speaker=太郎]'))
		.toEqual([{text: 'あ', speaker: '太郎'}]);
});

it('log_[rec_ch]の任意属性は同一ページ内の直近の指定が丸ごと勝つ', ()=> {
	expect(logOf('[rec_ch text=あ speaker=太郎 mood=笑][rec_ch text=い speaker=花子]'))
		.toEqual([{text: 'あい', speaker: '花子'}]);
});

it('log_[rec_ch]はtextが無くても任意属性だけは反映する（名前表示専用の呼び出し）', ()=> {
	// 本家 Log.ts:66-67 は`text`の有無に関わらず`#LastLog = {...hArg, ...}`を先に行い、
	//	69行目のreturnはその後（sn_galleryのlog_and_playが`[rec_ch name=… col=… v=…]`と
	//	textを持たない呼び出しで名前だけ差し込む形を使っており、この属性が丸ごと
	//	無視されて履歴の「人」列がundefinedになる不具合があった）
	expect(logOf('[rec_ch speaker=太郎][rec_ch text=あ]'))
		.toEqual([{text: 'あ', speaker: '太郎'}]);
});

it('log_[rec_ch]の任意属性は改ページを跨いで持ち越さない', ()=> {
	const se = new ScriptEngine('t1', `${LAYS}${REC}[rec_ch text=あ speaker=太郎][p][rec_ch text=い][s]`);
	se.step();	// [p]まで
	se.step();	// 再開＝ここで改ページ
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json'))))
		.toEqual([{text: 'あ', speaker: '太郎'}, {text: 'い'}]);
});

it('log_[reset_rec]は全消去、textで置き換えられる', ()=> {
	expect(logOf('いち[er]に[reset_rec text=さん]')).toEqual([{text: 'さん'}]);
});

it('log_しおりの保存でsave:const.sn.sLogへ焼き付き、復元で戻る', ()=> {
	// **本家は本文を1トークン追記するたびにsLogを書き直す**が、この値を読むのは
	//	しおりの保存と復元だけなので、こちらはスナップショットの直前に1回だけ書く
	const se = new ScriptEngine('t1', `${LAYS}${REC}いち[er]に[s]`);
	se.step();
	const mark = se.nowMarkPart();
	expect(String(se.getVal('save:const.sn.sLog')))
		.toBe(`[{"text":"いち"},{"text":"に"}]`);

	se.restoreMarkPart(mark);
	// 書きかけページは捨てられ、保存時点の全ページが確定ページになる（本家 playback()）
	expect(JSON.parse(String(se.getVal('tmp:const.sn.log.json'))))
		.toEqual([{text: 'いち'}, {text: 'に'}, {text: ''}]);
});

it('log_[er rec_page_break=false]は履歴を確定させない', ()=> {
	// 本家 LayerMng.ts:1006。既定はtrueで、falseにすると前後の文が1ページに繋がる
	expect(logOf('いち[er rec_page_break=false]に')).toEqual([{text: 'いちに'}]);
});
