/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2026-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

// テストが覗く・差し込むglobalThisの値の型（main.tsと各e2eが使う）

import type {T_LAY_SNAP, T_SNAP} from '../snPage';
import type {ScriptMng} from '../../../src/ts/ScriptMng';

declare global {
	// ストアの中身のうち、テストが読む形（本体の型はレイヤ種別ごとの合併で、テストには細かすぎる）
	type T_E2E_LAY = Omit<T_LAY_SNAP, 'aBtn' | 'sty' | 'aFx'> & {
		b_pic?		: string;
		b_src?		: string;
		sty?		: {[k: string]: unknown};
		aFx?		: {texSrc?: string}[];
		aBtn?		: {nm: string; sty?: {src?: string}}[];
		[k: string]	: unknown;
	};
	type T_E2E_TRANS = {aLayNm: string[] | null; time: number; ruleSrc?: string | undefined};
	type T_E2E_STATE = Pick<T_SNAP, 'foreIdx' | 'wait' | 'isReadBack' | 'title'> & {
		aPage		: [T_E2E_LAY[], T_E2E_LAY[]];
		trans		: T_E2E_TRANS | null;
		startTrans	: (o: T_E2E_TRANS)=> void;
		finishTrans	: ()=> void;
		[k: string]	: unknown;
	};
	var __sn: {
		store			: {getState: ()=> T_E2E_STATE; setState: (o: object)=> void; subscribe: (fnc: ()=> void)=> ()=> void};
		freezeRaf		: ()=> Promise<void>;
		gainNodeCount	: ()=> number;
		gainValues		: ()=> number[];
		isAutoPending	: ()=> boolean;
		getVal			: (nm: string)=> ReturnType<ScriptMng['getVal']>;
		isImportHeld	: ()=> boolean;
		releaseImport	: ()=> void;
		stop			: ()=> void | Promise<void>;
		dumpSet			: ()=> string[];
		dumpBreak		: ()=> {ln: number; col: number; goto: boolean}[];
	};
	var must			: <T>(v: T)=> NonNullable<T>;	// test/must.ts（page.evaluate内はimportできないので）
	var __holdImport	: boolean | undefined;
	var __cntWheel		: ()=> number;
	var __endAtText		: boolean | undefined;
	var set_ed			: (txt: string)=> void;
	var break_ed		: (ln: number, col: number, goto: boolean)=> void;
}
