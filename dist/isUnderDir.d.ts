import { type posix, type win32 } from 'node:path';
export declare function isUnderDir(dir: string, p: string, pth?: typeof posix | typeof win32): boolean;
