// Pieces shared by the drawn scenes: a light browser window, a side panel, a small list row.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, inOut, sans, serif, useT } from '../../lib/ui';
import { Icon, Layer, SOFT } from '../../lib/soft';

export const img = (n: string) => staticFile(`footage/${n}.png`);
export const Bar: React.FC<{ children?: React.ReactNode; right?: React.ReactNode }> = ({ children, right }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 50, zIndex: 2, boxSizing: 'border-box', borderBottom: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', background: C.warm, whiteSpace: 'nowrap', fontFamily: sans, fontSize: 22, color: C.mute }}>
    {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: C.line2 }} />)}
    <span style={{ marginLeft: 14, position: 'relative' }}>{children}</span><span style={{ marginLeft: 'auto' }}>{right}</span>
  </div>
);
/** A picture filling the window below its bar, with one slow push-in. */
export const Shot: React.FC<{ src: string; from: number; dy?: number; origin?: string; push?: number }> = ({ src, from, dy = 0, origin = '30% 60%', push = 0.04 }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 50, bottom: 0, overflow: 'hidden' }}><Img src={img(src)} style={{ width: '101.6%', maxWidth: 'none', display: 'block', marginTop: dy, transform: `scale(${1 + push * useT()(from, 5, inOut)})`, transformOrigin: origin }} /></div>
);
/** White card that slides in from a side (from > 0: right, < 0: left) and rests. */
export const Panel: React.FC<{ at: number; from?: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, from = 700, style, children }) => {
  const p = useT()(at, 0.75);
  return p > 0 ? <div style={{ ...SOFT, overflow: 'hidden', ...style, transform: `translateX(${(1 - p) * from}px)`, opacity: Math.min(1, p * 2) }}>{children}</div> : null;
};
/** `on`: the row is shown in grey from `at` and turns to ink on its word, so a card is never empty and nothing is ahead of the voice. */
export const Row: React.FC<{ icon: string; at: number; on?: number; children: React.ReactNode; style?: React.CSSProperties; end?: React.ReactNode }> = ({ icon, at, on = -9, children, style, end }) => {
  const p = useT()(at, 0.55), q = 0.42 + 0.58 * useT()(on, 0.4);
  return <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontFamily: sans, fontSize: 31, fontWeight: 500, color: C.ink, opacity: p * q, transform: `translateY(${(1 - p) * 14}px)`, whiteSpace: 'nowrap', ...style }}><Icon name={icon} size={42} draw={at + 0.05} />{children}<span style={{ marginLeft: 'auto', display: 'flex' }}>{end}</span></div>;
};
/** Bar text that changes in place. */
export const Swap: React.FC<{ at: number; a: React.ReactNode; b: React.ReactNode }> = ({ at, a, b }) => (
  <span style={{ position: 'relative', display: 'inline-block', width: 600, height: 30, lineHeight: '30px', verticalAlign: 'middle' }}><Layer until={at}>{a}</Layer><Layer from={at + 0.25}>{b}</Layer></span>
);
export const title: React.CSSProperties = { fontFamily: serif, fontVariantNumeric: 'lining-nums', fontWeight: 500, fontSize: 42, lineHeight: 1.1, color: C.ink };
