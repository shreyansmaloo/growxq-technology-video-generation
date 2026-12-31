// Shared by every scene of Claude Quick Write: timing, the mail window, key caps, microphone. All drawn (illustration), from Anthropic's help page.
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import vo from '../../public-claude-quick-write/vo/vo-timing.json';
import { C, clamp, inOut, sans, serif, useT } from '../lib/ui';
import { Draw, Rise, SOFT } from '../lib/soft';

export const ST = (n: number): number[] => (vo as unknown as Record<string, { starts: number[] }>)[`s${n}`].starts;
export const LEN = (n: number): number[] => (vo as unknown as Record<string, { lens: number[] }>)[`s${n}`].lens;
export const AMBER = '#E0A030';
export const useSec = () => useCurrentFrame() / 30;
export const title: React.CSSProperties = { fontFamily: serif, fontVariantNumeric: 'lining-nums', fontWeight: 500, fontSize: 40, lineHeight: 1.1, color: C.ink };

export const T = {
  said: "I’ll send you a draft in fifteen days, actually, make it ten days.",
  open: "Hello Meera, I’ve read your GST notice. It asks about ₹48,600. I’ll send you a draft in ten days.",
  first: 'Hello Meera, I’ve read your GST notice.',
  rest: 'It asks about ₹48,600. I’ll send you a draft in ten days.',
  blunt: "Send me the purchase invoices now. I can’t start without them.",
  polite: "Could you please send the invoice when you get a chance?",
  close: 'Thank you so much, and please don’t hesitate to reach out if you have any questions.',
};
/** Text that types itself between two seconds; the rest keeps its place, so lines never jump. */
export const Typed: React.FC<{ from: number; to: number; children: string; caret?: boolean }> = ({ from, to, children, caret = true }) => {
  const sec = useSec(), n = Math.round(interpolate(sec, [from, to], [0, children.length], clamp));
  return <>{children.slice(0, n)}{caret && sec < to + 0.5 ? <span style={{ borderLeft: `2.5px solid ${C.green}`, marginRight: -2.5 }} /> : null}<span style={{ opacity: 0 }}>{children.slice(n)}</span></>;
};
/** Marker behind words, over as many lines as it takes. */
export const Hi: React.FC<{ at: number; until?: number; color?: string; dur?: number; children: React.ReactNode }> = ({ at, until, color = 'rgba(0,166,130,0.20)', dur = 0.7, children }) => {
  const t = useT(), p = t(at, dur, inOut) * (until === undefined ? 1 : 1 - t(until, 0.25));
  return <span style={{ backgroundImage: `linear-gradient(${color},${color})`, backgroundRepeat: 'no-repeat', backgroundSize: `${p * 100}% 100%`, borderRadius: 5 }}>{children}</span>;
};
/** Coloured line under words, over as many lines as it takes. */
export const Line: React.FC<{ at: number; until?: number; color?: string; dur?: number; children: React.ReactNode }> = ({ at, until, color = C.green, dur = 0.7, children }) => {
  const t = useT(), p = t(at, dur, inOut) * (until === undefined ? 1 : 1 - t(until, 0.25));
  return <span style={{ backgroundImage: `linear-gradient(${color},${color})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%', backgroundSize: `${p * 100}% 3px`, paddingBottom: 3 }}>{children}</span>;
};
export const Bar: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 50, boxSizing: 'border-box', borderBottom: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', background: C.warm, whiteSpace: 'nowrap', fontFamily: sans, fontSize: 22, color: C.mute }}>
    {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: C.line2 }} />)}<span style={{ marginLeft: 14 }}>{children}</span>
  </div>
);
/** Inside of the mail window, drawn for a 1000 x 630 card: Meera's message, the reply, Send. */
export const Mail: React.FC<{ children?: React.ReactNode; notice?: number; status?: React.ReactNode; ready?: number; press?: number; focus?: number; sent?: number }> = ({ children, notice = 99, status, ready = 0, press = 0, focus = 0, sent = 0 }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 1000, height: 630, fontFamily: sans, color: C.ink }}>
    <Bar>Mail</Bar>
    <div style={{ position: 'absolute', left: 40, top: 76, right: 40 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ width: 48, height: 48, borderRadius: 24, background: C.mint, color: C.green, display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 600 }}>M</span>
        <span style={{ fontSize: 26, fontWeight: 600 }}>Meera <span style={{ fontWeight: 400, color: C.mute }}>Shah Textiles</span></span>
        <span style={{ marginLeft: 'auto', fontSize: 23, color: C.mute }}>{status}</span>
      </div>
      <div style={{ marginTop: 14, fontSize: 26, lineHeight: 1.42, color: C.text2 }}>Hello, we have received a <Line at={notice}>GST notice</Line>. It mentions a difference of ₹48,600. Is this serious? What should we do?</div>
    </div>
    <div style={{ position: 'absolute', left: 40, right: 40, top: 236, bottom: 34, border: `2px solid ${focus > 0.5 ? C.green : C.line2}`, borderRadius: 16, padding: '22px 28px', boxSizing: 'border-box', background: C.white }}>
      <div style={{ fontSize: 21, color: C.mute, marginBottom: 10 }}>Reply to Meera</div>
      <div style={{ fontSize: 28, lineHeight: 1.42 }}>{children}</div>
      <div style={{ position: 'absolute', right: 22, bottom: 20, padding: '11px 34px', borderRadius: 12, background: ready > 0.5 ? C.green : '#E4E5DD', color: ready > 0.5 ? C.white : C.mute, fontSize: 25, fontWeight: 600, opacity: 1 - sent, transform: `scale(${1 - 0.08 * press})` }}>Send</div>
    </div>
  </div>
);
/** A keyboard key. down: 0 to 1. */
export const Key: React.FC<{ children: React.ReactNode; down?: number; w?: number; h?: number; size?: number }> = ({ children, down = 0, w = 236, h = 104, size = 28 }) => (
  <div style={{ width: w, height: h, flex: 'none', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${down > 0.5 ? C.green : C.line2}`, background: down > 0.5 ? '#F0FAF7' : C.white, boxShadow: `0 ${9 - 7 * down}px 0 ${down > 0.5 ? '#9AD8C8' : C.line2}`, transform: `translateY(${7 * down}px)`, display: 'grid', placeItems: 'center', fontFamily: sans, fontWeight: 600, fontSize: size, color: C.ink, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>
);
export const Mic: React.FC<{ at?: number; size?: number; color?: string; off?: number }> = ({ at = -9, size = 64, color = C.green, off }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>
    <Draw d="M12 3.5a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3z" at={at} stroke={color} /><Draw d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21M9 21h6" at={at + 0.35} stroke={C.ink} />
    {off === undefined ? null : <Draw d="M4 4l16 16" at={off} dur={0.4} stroke={C.ink} />}
  </svg>
);
/** Sound bars that fill from left to right while someone talks. */
export const Wave: React.FC<{ from: number; to: number; n?: number; w?: number; h?: number }> = ({ from, to, n = 40, w = 700, h = 70 }) => {
  const sec = useSec(), p = interpolate(sec, [from, to], [0, n], clamp);
  return <div style={{ width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>{Array.from({ length: n }, (_, i) => <span key={i} style={{ width: 6, borderRadius: 3, height: h * (0.25 + 0.7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))) , background: i < p ? C.green : C.line }} />)}</div>;
};
export const Switch: React.FC<{ p: number }> = ({ p }) => (
  <span style={{ width: 76, height: 42, borderRadius: 21, background: p > 0.5 ? C.green : C.line2, position: 'relative', flex: 'none', display: 'inline-block' }}><span style={{ position: 'absolute', top: 4, left: 4 + 34 * p, width: 34, height: 34, borderRadius: 17, background: C.white }} /></span>
);
/** White card that slides in from the right and rests. */
export const Panel: React.FC<{ at: number; until?: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, until, style, children }) => {
  const t = useT(), p = t(at, 0.75), q = until === undefined ? 0 : t(until, 0.3);
  return p > 0 && q < 1 ? <div style={{ ...SOFT, ...style, transform: `translateX(${(1 - p) * 500}px)`, opacity: Math.min(1, p * 2) * (1 - q) }}>{children}</div> : null;
};
/** A line of text shown in grey from `at`, dark on its word. */
export const Word: React.FC<{ at: number; on: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, on, style, children }) => {
  const q = useT()(on, 0.4);
  return <Rise at={at} style={{ fontFamily: sans, fontSize: 29, fontWeight: 500, color: C.ink, whiteSpace: 'nowrap', ...style }}><div style={{ opacity: 0.38 + 0.62 * q, display: 'flex', alignItems: 'center', gap: 18 }}>{children}</div></Rise>;
};
