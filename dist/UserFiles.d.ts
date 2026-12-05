export declare class UserFiles {
    #private;
    constructor(dir: string);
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
