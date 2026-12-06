export type T_MP3_GAPLESS = {
    rate: number;
    raw: number;
    delay: number;
    pad: number;
};
export declare function parseMp3Gapless(ab: ArrayBuffer): T_MP3_GAPLESS | null;
export declare function trimMp3Gapless(ctx: BaseAudioContext, ab: AudioBuffer, g: T_MP3_GAPLESS): AudioBuffer;
