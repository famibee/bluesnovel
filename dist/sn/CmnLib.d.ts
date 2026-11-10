export declare function int(o: unknown): number;
export declare function uint(o: unknown): number;
export declare function getDateStr(spl_dd?: string, spl_dt?: string, spl_tt?: string, spl_ms?: string): string;
export declare function initStyle(): void;
export declare function addStyle(style: string): void;
type T_HASH_Arg = {
    ':タグ名'?: string;
    [name: string]: any;
};
export declare function argChk_Num(hash: T_HASH_Arg, name: string, def: number): number;
export declare function parseArgNum(v: string, errHead: string): number;
export declare function parseArgColor(v: string, errHead: string): number;
export declare function parseArgColorSnapshot(v: string, errHead: string): number;
export declare function argChk_Boolean(hash: T_HASH_Arg, name: string, def: boolean): boolean;
export declare function cssColorOf(v: string | number): string;
export declare function getFn(p: string): string;
export declare function getExt(p: string): string | undefined;
export type T_DIP = {
    [name: string]: string;
};
export declare class CmnLib {
    static init(): void;
    static stageW: number;
    static stageH: number;
    static bgColor: string;
    static debugLog: boolean;
    static masume: boolean;
    static platform: string;
    static plat_desc: string;
    static isSafari: boolean;
    static isFirefox: boolean;
    static isMac: boolean;
    static isMobile: boolean;
    static hDip: T_DIP;
    static isDbg: boolean;
    static isPackaged: boolean;
    static isDarkMode: boolean;
    static cc4ColorName: CanvasRenderingContext2D;
}
export {};
