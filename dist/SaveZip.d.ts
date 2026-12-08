import type { T_PLAY_DATA } from './ts/SaveMng';
export declare function zipSave(dir: string, store: string, out: string): Promise<void>;
export declare function readPlayData(inp: string, store?: string): Promise<T_PLAY_DATA>;
