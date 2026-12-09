import type { T_SEARCHPATH } from '../sn/ConfigBase';
export type T_FRM_STY = {
    visible?: boolean;
    alpha?: number;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    scale_x?: number;
    scale_y?: number;
    rotate?: number;
    b_color?: string;
};
export type T_FRM_ORDER = {
    mode: 'float' | 'index' | 'dive';
    index?: number;
};
export type T_FRM_VALS = {
    [name: string]: string | number | boolean;
};
export declare function path4Frm(v: string, dir: string): string;
export declare function nativeKeyOf(t: EventTarget | null, key: string): 'always' | 'unlessRsv' | undefined;
export type T_FRM_HOOK = {
    isRsvKey(key: string): boolean;
    onNative(): void;
};
export declare class FrameMng {
    #private;
    private readonly searchPath;
    private readonly fetch;
    private readonly dec;
    private readonly decAB;
    private readonly crypto;
    private readonly getUserData;
    private readonly hook;
    constructor(searchPath: T_SEARCHPATH, fetch: (url: string, init?: RequestInit) => Promise<Response>, dec: (ext: string, tx: string) => Promise<string>, decAB: (ab: ArrayBuffer) => Promise<ArrayBuffer>, crypto: boolean, getUserData: (path: string) => string | undefined, hook?: T_FRM_HOOK);
    attachBox(el: HTMLElement): void;
    getDisabled(id: string): boolean;
    getSty(id: string): T_FRM_STY;
    hideAll(): void;
    restoreAll(): void;
    add(id: string, src: string, sty: T_FRM_STY): Promise<T_FRM_VALS>;
    frame(id: string, sty: T_FRM_STY, order?: T_FRM_ORDER, disabled?: boolean): T_FRM_VALS;
    set(id: string, var_name: string, text: string): void;
    get(id: string, var_name: string, fnc: boolean): unknown;
    elms(rawKey: string): {
        id: string;
        sel: string;
        aEl: HTMLElement[];
    };
    clearDomLsn(): void;
    resvDom(rawKey: string, key: string, del: boolean, needErr: boolean, fire: (el: HTMLElement, target: HTMLElement, isRepeat: boolean) => void): HTMLElement[];
    resolveDom(rawKey: string, needErr: boolean): HTMLElement[];
}
