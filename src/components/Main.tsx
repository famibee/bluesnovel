/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2024-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import type {SysBase} from '../sn/SysBase';
import type {ScriptMng} from '../ts/ScriptMng';
import type {T_HTag} from '../sn/Grammar';

import {GamepadMng} from '../ts/GamepadMng';
import {keyName} from '../ts/keyName';

import {useStore} from '../store/store';
import {lazy, type MouseEvent as ReactMouseEvent, Suspense, useEffect, useRef} from 'react';
import {useEffectOnce, useKey, useTitle} from 'react-use';
import type {Root} from 'react-dom/client';

const Stage = lazy(()=> import('./Stage'));
	// コンポーネント内で呼ぶと再レンダー毎に新しいコンポーネント型が生成され、
	// Stage以下が毎回アンマウント/再マウントされてちらつくので、必ずトップレベルで一度だけ生成する

export type T_ARG = {
	heStage	: HTMLElement;
	sys		: SysBase;
	scrMng	: ScriptMng;
};


export function initMain(root: Root, arg: T_ARG, inited: ()=> void) {
	root.render(<Main arg={arg} inited={inited} />);
}

export function Main({arg, inited}: {arg: T_ARG, inited: ()=> void}) {
	const {heStage, sys, scrMng} = arg;
	const title = useStore(s=> s.title);
	const addTitle = useStore(s=> s.addTitle);
	useTitle(title);
	// 本家 SysWeb.ts:248 titleSub()：document.titleだけでなく[data-title]要素も更新する
	//	（sn_galleryのナビゲーションバーの現在地表示等がこれを見ている）
	useEffect(()=> {
		document.querySelectorAll('[data-title]').forEach(v=> {v.textContent = title});
	}, [title]);

	// 値が変わるので購読するのはこの2つだけ（読み戻り中か／文字送り演出中か）。
	//	store アクション（addLayer/chgPic/…）は zustand の安定参照なので個別 useStore で購読
	//	せず、attachTsx へ getState() ごと渡す（T_INIT_FNCS は全部 Pick された関数）。
	//	isTyping は attachTsx 時点のスナップショットで固まらないよう ref 越しに渡す
	const isReadBack = useStore(s=> s.isReadBack);		// 読み戻り中か（PageLog.isPaging）
	const isTyping = useStore(s=> s.isTyping);
	const isTypingRef = useRef(isTyping);
	isTypingRef.current = isTyping;
	function procNext() {scrMng.go()}
	useEffectOnce(()=> {
		addTitle(sys.cfg.oCfg.book.title);
		const hTag		= Object.create(null) as T_HTag;	// タグ処理辞書
		scrMng.attachTsx(()=> heStage.dispatchEvent(new CustomEvent('ev_next', {})),
			{...useStore.getState(), isTyping: ()=> isTypingRef.current}, hTag);

		inited();

		heStage.addEventListener('ev_next', procNext);
		return ()=> heStage.removeEventListener('ev_next', procNext);
	});

	// 文字送り演出の完了（isTypingがfalseに変わった瞬間）をScriptMngへ知らせる。
	//	オート読み・既読スキップが演出中に足止めしていた場合、ここでようやく待ち時間カウントを始める
	//	（本家 Reading.ts はl()/p()の待ち時間を文字送り完了後から数える）
	useEffect(()=> {
		if (! isTyping) scrMng.onTypingDone();
	}, [isTyping, scrMng]);

	// 組み込み変数 const.sn.key.*（修飾キー等の**今の**押下状態。本家 EventMng.ts:348 の #hDownKeys）。
	//	下の useKey は読み進め・[event]発火が本業で、離した所までは見ないので別に張る。
	//	blurで全部落とすのは、押したままウインドウを離れると「押しっぱなし」で残るため
	useEffectOnce(()=> {
		const down = (e: KeyboardEvent)=> scrMng.setKeyDown(e.key, true);
		const up = (e: KeyboardEvent)=> scrMng.setKeyDown(e.key, false);
		const blur = ()=> scrMng.clearKeyDown();
		document.addEventListener('keydown', down);
		document.addEventListener('keyup', up);
		globalThis.addEventListener('blur', blur);
		return ()=> {
			document.removeEventListener('keydown', down);
			document.removeEventListener('keyup', up);
			globalThis.removeEventListener('blur', blur);
		};
	});

	// ゲームパッド（本家 EventMng.ts:255-321）。start/stopをuseEffectOnceのクリーンアップで
	//	確実に対にする（GamepadMng.tsに書いた通り、rAFの停止漏れが本家での既知の落とし穴）
	useEffectOnce(()=> {
		const gamepadMng = new GamepadMng(scrMng);
		gamepadMng.start();
		return ()=> {gamepadMng.stop()};
	});

	// ウインドウの移動・リサイズが確定した通知（アプリ版のみ。app.tsが主処理からのIPCを
	//	documentのCustomEventへdispatchし直す。'fire'キー押下と同じ中継パターン）。
	//	sys:const.sn.nativeWindow.*へ書き戻して次回起動時の位置復元に使う
	useEffectOnce(()=> {
		const onWinInf = (e: Event)=> {
			const {x, y, w, h} = (e as CustomEvent<{x: number; y: number; w: number; h: number}>).detail;
			scrMng.setWinInf(x, y, w, h);
		};
		document.addEventListener('sn_win_inf', onWinInf);
		return ()=> {document.removeEventListener('sn_win_inf', onWinInf)};
	});

	// 右クリック（本家 EventMng.ts:145）。**contextmenuイベントで拾う**のは、
	//	clickイベントでは右ボタンが来ないため。予約名は修飾キー＋'rightclick'で、
	//	テンプレはこれで枠（アルバム・設定・履歴・確認ダイアログ）を閉じる。
	//	documentに張るのは、フレーム内のcontextmenuをFrameMngがdocumentへ再dispatchするから
	//	（本家はcvsとフレームbodyの2箇所に張る。EventMng.resvFlameEvent）。
	//	予約が無くてもpreventDefault()する（本家と同じ。ブラウザのメニューが出ると
	//	ゲーム画面の上に居座って操作を邪魔する）
	useEffectOnce(()=> {
		const ctx = (e: MouseEvent)=> {
			e.preventDefault();
			if (isDesignMode) return;
			scrMng.cancelAuto();
			scrMng.fireEvent(modKeyName(e) + 'rightclick');
		};
		document.addEventListener('contextmenu', ctx);
		return ()=> {document.removeEventListener('contextmenu', ctx)};
	});

	// フレーム内の中クリック（FrameMngの中継）
	useEffectOnce(()=> {
		const fnc = (e: Event)=> {
			if (isDesignMode) return;
			scrMng.cancelAuto();
			scrMng.unlockAudio();
			scrMng.fireEvent(modKeyName((e as CustomEvent<MouseEvent>).detail) + 'middleclick');
		};
		document.addEventListener('sn_frame_middleclick', fnc);
		return ()=> {document.removeEventListener('sn_frame_middleclick', fnc)};
	});

	// フレーム内の左クリック（FrameMngの中継）。予約の実行だけで、読み進めはしない
	useEffectOnce(()=> {
		const fnc = (e: Event)=> {
			if (isDesignMode) return;
			scrMng.cancelAuto();
			scrMng.unlockAudio();
			const mod = modKeyName((e as CustomEvent<MouseEvent>).detail);
			if (mod && scrMng.fireEvent(mod + 'click')) return;
			scrMng.fireEvent('click');
		};
		document.addEventListener('sn_frame_click', fnc);
		return ()=> {document.removeEventListener('sn_frame_click', fnc)};
	});

	// イベント
	// space/クリック = 既存の読み戻り範囲内なら読み進め、最新なら未読を進める
	// PageDown = 読み進め（next()と同じ扱い）／PageUp = 読み戻り
	//	読み戻り中（PageLog.isPaging）はTxtLayerで文字を[page style=…]の見た目にする。
	//	**戻る・進むはどちらも[page to=…]と同じ経路**（ScriptMng.page）＝しおりを戻して
	//	そのページを演じ直す。テンプレが[event key=pageup label=*page]で同じことをするので、
	//	組み込みのキーとシナリオからの指定が同じ動きになる
	function next() {
		if (isTyping) {useStore.getState().requestSkip(); return}	// 文字送り演出中の1クリック目は瞬時完了のみ行い、進行はしない
		if (isReadBack) {scrMng.page('next'); return}
		procNext();
	}
	function prev() {scrMng.page('prev')}
	// [event]で予約したキー名は「KeyboardEvent.keyの小文字」、クリックは'click'という取り決め
	//	（本家 EventMng が 'enter'/'arrowdown'/'click' 等の小文字キーで引くのに合わせた）。
	//	予約があればそちらを発火し、読み進め・読み戻りは行わない
	// 押しっぱなしの早送り中は、[save]を間引く（ScriptMng #isFastReading）
	useEffectOnce(()=> {
		const off = ()=> {scrMng.isKeyRepeat = false};
		document.addEventListener('keyup', off);
		globalThis.addEventListener('blur', off);
		return ()=> {
			document.removeEventListener('keyup', off);
			globalThis.removeEventListener('blur', off);
		};
	});
	useKey(()=> true, e=> {
		scrMng.isKeyRepeat = e.repeat;
		scrMng.cancelAuto();	// 手動操作が入ったらオート読み・既読スキップは止める（本家 cancelAutoSkip）
		scrMng.unlockAudio();	// ブラウザの自動再生ポリシー対策。ユーザー操作のたびに呼んでおけば十分軽い
		const key = keyName(e);
		// urlの予約は位置を動かさないので、押しっぱなしの繰り返しで何枚も開かないようにする
		if (e.repeat && scrMng.isUrlEvent(key)) {e.stopPropagation(); e.preventDefault(); return}
		// [toggle_full_screen key=…]は[event]とは別枠（ラベルへ飛ばず全画面を切り替えるだけ）なので先に見る
		if (scrMng.fireFullScrKey(key)) {e.stopPropagation(); e.preventDefault(); return}
		if (scrMng.fireEvent(key)) {e.stopPropagation(); e.preventDefault(); return}

		switch (e.code) {
			// Enter：本家 Reading.fire() は`em instanceof Container`（＝特定のUI部品ではなく
			//	ステージ自体にフォーカスがある状態）のときEnterでクリック相当を発火する
			//	（EventMng.ts:435）。bluesnovelでは「何もフォーカスしていない」がその状態に当たる。
			//	フォーカス中の要素（[button]・フレーム内の部品）はそれぞれ自前でEnterを処理し
			//	stopPropagation()するので、ここまで来る時点で「何もフォーカスしていない」が確定する。
			//	ゲームパッドのOKボタン（GamepadMng）は合成KeyboardEvent('Enter')を投げるだけで
			//	新しい経路は持たないため、ここに拾い口が無いと「何にもフォーカスしていない間は
			//	OKボタンで読み進められない」状態になる（実機報告：クリック待ち画面から進めない）
			case 'Enter':
			case 'NumpadEnter':
			case 'Space':
			case 'ArrowDown':
			case 'PageDown':
				e.stopPropagation(); e.preventDefault();
				// フォーカス中の部品から抜けてきた修飾キー付きのEnter/Spaceは、予約が無ければ何もしない
				//	（本家はこの時、素の'enter'だけを部品へ届け、他は予約が無ければ無視する）
				if ((e.key === 'Enter' || e.key === ' ') && (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey)
				&& e.target instanceof Element && e.target.matches(':focus')) break;	// フレームからの中継は document
				// 押しっぱなしの繰り返しは、読み込み中なら捨てる。進行要求は予約に数えられるので、
				//	貯まるとキーを離した後も読み進み続ける
				if (! (e.repeat && scrMng.isBusy)) next();
				break;
			case 'PageUp':		e.stopPropagation(); e.preventDefault(); prev();	break;
		}
	});

	function onClick(e: ReactMouseEvent) {
		if (isClickSuppressed) {isClickSuppressed = false; return}
		if (isDesignMode) return;
		scrMng.cancelAuto();	// 手動クリックでオート読み・既読スキップを止める
		scrMng.unlockAudio();	// ブラウザの自動再生ポリシー対策
		// 修飾キー付きの予約（shift+click等）を先に見る。無ければ素のクリックと同じ
		const mod = modKeyName(e.nativeEvent);
		if (mod && scrMng.fireEvent(mod + 'click')) return;
		if (scrMng.fireEvent('click')) return;
		next();
	}
	// 中ボタンはclickが来ない。予約の実行だけ（本家も読み進めには使わない）
	function onAuxClick(e: ReactMouseEvent) {
		if (e.button !== 1) return;
		if (isClickSuppressed) {isClickSuppressed = false; return}	// 中ボタンのドラッグ＝スワイプ済み
		if (isDesignMode) return;
		scrMng.cancelAuto();
		scrMng.unlockAudio();
		scrMng.fireEvent(modKeyName(e.nativeEvent) + 'middleclick');
	}

	return <Suspense fallback={<>Loading</>}>
		<Stage arg={arg} next={next} prev={prev} onClick={onClick} onAuxClick={onAuxClick} />
	</Suspense>;
}

// マウスイベントの修飾キー前置（本家 EventMng.ts:355 #modKey4MouseEvent）。
//	keyName()と違い「修飾キー自身か」の判定が要らない（押されたのはマウスなので）。
//	Stage.tsxのswipe判定でも使うためexport
export function modKeyName(e: MouseEvent): string {
	return	(e.altKey	? 'alt+'	: '')
		+	(e.ctrlKey	? 'ctrl+'	: '')
		+	(e.metaKey	? 'meta+'	: '')
		+	(e.shiftKey	? 'shift+'	: '');
}

let isDesignMode = false;	// この形でないとちらつく
export const setDesignMode = (b: boolean)=> {isDesignMode = b};

// 長押し・スワイプ判定の直後に発生するクリックを打ち消す共有フラグ
//	（元は長押し専用のisLong/onLongだったが、スワイプ判定＝Stage.tsxのonPointerUpも
//	同じ目的で呼ぶため汎用名にした）
let isClickSuppressed = false;
export function suppressClick() {isClickSuppressed = true}
export function allowClick() {isClickSuppressed = false}
