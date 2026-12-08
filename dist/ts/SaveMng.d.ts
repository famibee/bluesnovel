import type { T_H_Areas } from '../sn/Areas';
import type { T_RecordPlayBack_plgLay } from './PlgLayMng';
import type { T_VAL_D } from './VarStore';
export type T_MARK = {
    hSave: {
        [k: string]: T_VAL_D;
    };
    sPages: string;
    aIfStk: number[];
    hTxt?: {
        [nm: string]: string;
    };
    hTxtBk?: {
        [nm: string]: string;
    };
    hPlgLay?: T_RecordPlayBack_plgLay;
    json: {
        [k: string]: string;
    };
};
export type T_DATA4VARI = {
    sys: {
        [k: string]: T_VAL_D;
    };
    mark: {
        [place: string]: T_MARK;
    };
    kidoku: {
        [fn: string]: T_H_Areas;
    };
    storage: {
        [path: string]: string;
    };
};
export type T_DATA4VARI_TRANSPORT = {
    [K in keyof T_DATA4VARI]: T_DATA4VARI[K] | string;
};
export declare function decTransportField<T>(dec: (ext: string, tx: string) => Promise<string>, v: T | string | undefined): Promise<T | undefined>;
export type T_USER_FILES = {
    load(): Promise<{
        [path: string]: string;
    }>;
    put(path: string, dataUrl: string): Promise<void>;
    replace(all: {
        [path: string]: string;
    }): Promise<void>;
    commit(): Promise<void>;
    revert(): Promise<void>;
    copy(from: string, to: string): Promise<void>;
    remove(dir: string): Promise<void>;
};
export type T_DATA4VARI_LOADED = T_DATA4VARI_TRANSPORT & {
    noSys?: boolean;
};
export type T_PLAY_DATA = {
    tx: string;
    files?: {
        [fn: string]: string;
    };
};
export type T_PLAY_DATA_IO = {
    export(fn: string): Promise<void>;
    import(): Promise<T_PLAY_DATA | undefined>;
};
export type T_SaveStore = {
    readonly crypto: boolean;
    readonly userFiles?: T_USER_FILES;
    enc(tx: string): Promise<string>;
    dec(ext: string, tx: string): Promise<string>;
    storeLoad(ns: string): Promise<T_DATA4VARI_LOADED | undefined>;
    storeFlush(ns: string, data: T_DATA4VARI_TRANSPORT, isNow?: boolean): Promise<void>;
    readonly storeThrottles?: boolean;
    storeBackup?(ns: string): Promise<void>;
    readonly playData?: T_PLAY_DATA_IO;
};
export declare const isHonkeMark: (m: T_MARK) => boolean;
export declare const MES_HONKE_MARK = "\u672C\u5BB6SKYNovel\u3067\u4FDD\u5B58\u3057\u305F\u3057\u304A\u308A\u306F\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093";
export declare class SaveMng {
    #private;
    private readonly sys;
    private readonly ns;
    get data(): T_DATA4VARI;
    constructor(sys: T_SaveStore, ns: string);
    load(): Promise<boolean>;
    notice: string;
    flush(isNow?: boolean): void;
    readonly flushRsv: () => void;
    destroy(): void;
    flushed(): Promise<void>;
    getFile(path: string): string | undefined;
    putFile(fn: string, dataUrl: string): void;
    getMark(place: number): T_MARK | undefined;
    setMark(place: number, mark: T_MARK, isNow?: boolean): void;
    eraseMark(place: number): void;
    copyMark(from: number, to: number, isNow?: boolean): void;
    bookmarkJson(): string;
    export(): Promise<void>;
    import(onWrite?: () => Promise<void>): Promise<T_DATA4VARI>;
    importData(o: T_DATA4VARI, onWrite?: () => Promise<void>): Promise<T_DATA4VARI>;
}
