export declare const isStoreFile: (fn: string) => boolean;
export declare const isOsFile: (fn: string) => boolean;
export declare function mimeOf(b: Buffer, fn: string): string;
export declare class UserFiles {
    #private;
    constructor(dir: string);
    readBytes: (p: string) => Promise<NonSharedBuffer>;
    load(): Promise<{
        [fn: string]: string;
    }>;
    put(fn: string, dataUrl: string): Promise<void>;
    replace(all: {
        [fn: string]: string;
    }): Promise<void>;
    commit(): Promise<void>;
    revert(cause?: unknown): Promise<void>;
    rmAfter: (p: string) => Promise<void>;
    copy(from: string, to: string): Promise<void>;
    remove(dir: string): Promise<void>;
}
