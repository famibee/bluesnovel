import type { T_HPlugin, T_Plugin, T_PluginInitArg, T_SysBaseParams, T_SysBaseLoadedParams } from './sn/CmnInterface';
export type { T_HPlugin, T_Plugin, T_PluginInitArg };
import type { TArg } from './sn/Grammar';
export type { TArg };
import { SysBase } from './sn/SysBase';
import type { T_CAPTURE_RECT } from './preload';
import { type T_DATA4VARI_TRANSPORT } from './ts/SaveMng';
export declare class SysApp extends SysBase {
    #private;
    constructor(...[hPlg, arg]: T_SysBaseParams);
    readonly isApp = true;
    readonly isDebugger = false;
    openURL(url: string): void;
    readonly userFiles: {
        load: () => Promise<{
            [k: string]: string;
        }>;
        put: (path: string, dataUrl: string) => Promise<void>;
        replace: (all: {
            [path: string]: string;
        }) => Promise<void>;
        commit: () => Promise<void>;
        revert: () => Promise<void>;
        copy: (from: string, to: string) => Promise<void>;
        remove: (dir: string) => Promise<void>;
    };
    readonly playData: {
        export: (fn: string) => Promise<void>;
        import: () => Promise<import("./ts/SaveMng").T_PLAY_DATA | undefined>;
    };
    protected loaded(...[hPlg, arg]: T_SysBaseLoadedParams): Promise<void>;
    protected titleSub(txt: string): void;
    readonly appendFile: (path: string, data: string) => Promise<void>;
    readonly outputFile: (path: string, data: string) => Promise<void>;
    close(): void;
    window(o: {
        centering: boolean;
        x: number;
        y: number;
        w: number;
        h: number;
    }): void;
    capturePage(rect: T_CAPTURE_RECT, outW: number, outH: number, mime: string): Promise<string>;
    savePic(fn: string, dataUrl: string): Promise<boolean>;
    updateCheck(url: string): void;
    storeLoad(_ns: string): Promise<T_DATA4VARI_TRANSPORT | undefined>;
    storeBackup(_ns: string): Promise<void>;
    readonly storeThrottles = true;
    storeFlush(_ns: string, data: T_DATA4VARI_TRANSPORT, isNow?: boolean): Promise<void>;
}
