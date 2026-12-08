export declare class SaveThrottle<T> {
    #private;
    private readonly write;
    private readonly msec;
    constructor(write: (v: T) => void, msec?: number);
    put(v: T, isNow?: boolean): void;
    readonly flush: () => void;
}
