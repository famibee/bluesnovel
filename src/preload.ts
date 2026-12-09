/* ***** BEGIN LICENSE BLOCK *****
	Copyright (c) 2021-2026 Famibee (famibee.blog38.fc2.com)

	This software is released under the MIT License.
	http://opensource.org/licenses/mit-license.php
** ***** END LICENSE BLOCK ***** */

import type {T_HINFO} from './appMain_cmn';
import type {T_CFG} from './sn/ConfigBase';
import type {T_DATA4VARI_TRANSPORT, T_PLAY_DATA} from './ts/SaveMng';

import type {MessageBoxOptions, MessageBoxReturnValue, OpenDialogOptions, OpenDialogReturnValue} from 'electron/renderer';
import type {readFile} from 'fs-extra';

export	type	TAG_WINDOW	= {
	c	: boolean;
	x	: number;
	y	: number;
	w	: number;
	h	: number;
};

export	type	SAVE_WIN_INF	= {
	x	: number;
	y	: number;
	w	: number;
	h	: number;
};

export	type	T_CAPTURE_RECT	= {
	x	: number;
	y	: number;
	width	: number;
	height	: number;
};

export	type	T_FETCH		= {
	ok	: boolean;
	txt	: string;
};
export	type	T_FETCH_AB	= {
	ok	: boolean;
	ab	: ArrayBuffer;
};


export	type	T_IpcEvents	= {
	openDevTools	: ()=> void;

	getInfo		: ()=> T_HINFO;
	inited		: (oCfg: T_CFG, tagW: TAG_WINDOW)=> void;

	// === vite-electron 用コード ===
	fetch		: (path: string)=> T_FETCH;
	fetchAb		: (path: string)=> T_FETCH_AB;

	existsSync	: (path: string)=> boolean;
	copy		: (path_from: string, path_to: string)=> void;
	remove		: (path: string)=> void;
	ensureFile	: (path: string)=> void;
	// === vite-electron 用コード ===
	readFile	: (path: string, encoding: Parameters<typeof readFile>[1])=> string;
	writeFile	: (path: string, data: string | NodeJS.ArrayBufferView, o?: object)=> void;
	appendFile	: (path: string, data: string)=> void;
	outputFile	: (path: string, data: string)=> void;

	window	: (centering: boolean, x: number, y: number, w: number, h: number)=> void;
	isSimpleFullScreen	: ()=> boolean;
	setSimpleFullScreen	: (b: boolean)=> void;
	win_close		: ()=> void;
	win_setTitle	: (title: string)=> void;

	showMessageBox	: (o: MessageBoxOptions)=> MessageBoxReturnValue;
	showOpenDialog	: (o: OpenDialogOptions)=> OpenDialogReturnValue;

	capturePage	: (rect: T_CAPTURE_RECT, outW: number, outH: number, mime: string)=> string;
	savePic		: (fn: string, dataUrl: string)=> void;
	navigate_to	: (url: string)=> void;

	Store	: (o: {cwd: string; name: string})=> string;	// 読めずに退避したらその名前
	flush	: (o: T_DATA4VARI_TRANSPORT, isNow?: boolean)=> void;
	Store_isEmpty	: ()=> boolean;
	Store_get		: ()=> T_DATA4VARI_TRANSPORT;
	Store_backup	: ()=> void;

	// userdata:/ の中身（userData/storage/ の実ファイル）。fnは`userdata:/`より後ろ、中身はdata URL
	userFiles_load		: ()=> {[fn: string]: string};
	userFile_put		: (fn: string, dataUrl: string)=> void;
	userFiles_replace	: (all: {[fn: string]: string})=> void;
	userFiles_commit	: ()=> void;
	userFiles_revert	: ()=> void;
	userFiles_copy		: (from: string, to: string)=> void;
	userFiles_remove	: (dir: string)=> void;

	// [export]/[import]（SaveZip.ts）
	playData_export	: (fn: string)=> void;
	playData_import	: ()=> T_PLAY_DATA | undefined;
};

//Renderer ipc events
export	type	T_IpcRendererEvent = {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	log: [any];

	save_win_inf: [SAVE_WIN_INF];
	shutdown	: [];
	fire		: [string];
}
