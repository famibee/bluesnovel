import { type T_ARG } from './Main';
import { type MouseEvent as ReactMouseEvent } from 'react';
export default function Stage({ arg: { heStage, sys, scrMng }, onClick, onAuxClick, prev, next, }: {
    arg: T_ARG;
    onClick: (e: ReactMouseEvent) => void;
    onAuxClick: (e: ReactMouseEvent) => void;
    prev: () => void;
    next: () => void;
}): import("@emotion/react/jsx-runtime").JSX.Element;
