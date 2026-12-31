// Small line drawings of this film: the hosting building, a page file, a nameplate, a big address line.
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { C, clamp, inOut, sans, useT } from '../../lib/ui';
import { Draw, SOFT } from '../../lib/soft';

export const useSec = () => useCurrentFrame() / 30;
export const type = (s: string, sec: number, a: number, b: number) => s.slice(0, Math.round(interpolate(sec, [a, b], [0, s.length], clamp)));
export const Caret: React.FC<{ on?: boolean; h?: number }> = ({ on = true, h = 58 }) => { const f = useCurrentFrame(); return <span style={{ display: 'inline-block', width: 3, height: h, marginLeft: 5, marginRight: -8, verticalAlign: 'middle', background: C.green, opacity: on && Math.floor(f / 15) % 2 === 0 ? 1 : 0 }} />; };

/** The always-on building where the files live. `lit`: second its windows light up. `sign` is the text over the door. */
export const Building: React.FC<{ x: number; y: number; at: number; lit?: number; w?: number; owner?: string; children?: React.ReactNode }> = ({ x, y, at, lit = 999, w = 420, owner, children }) => {
  const t = useT(), l = t(lit, 0.7), h = w * 1.05;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h }}>
      <svg width={w} height={h} viewBox="0 0 200 210" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {t(at, 0.5) > 0 ? <path d="M30 206V28h140v178" fill={C.white} opacity={t(at + 0.5, 0.5)} /> : null}
        {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={48 + c * 38} y={46 + r * 30} width="26" height="17" rx="3" fill={`rgba(0,166,130,${0.55 * t(lit + (r * 3 + c) * 0.06, 0.5)})`} stroke={l > 0.4 ? C.green : C.line2} strokeWidth="1.4" opacity={t(at + 0.6 + r * 0.1, 0.4)} />))}
        <Draw d="M30 206V28h140v178" at={at} stroke={C.ink} /><Draw d="M12 206h176" at={at + 0.2} stroke={C.ink} /><Draw d="M84 206v-36h32v36" at={at + 0.6} stroke={C.green} />
      </svg>
      {owner ? <div style={{ position: 'absolute', left: -60, right: -60, top: 6, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 32, color: C.ink, opacity: t(at + 0.5, 0.5) }}>{owner}</div> : null}
      {children}
    </div>
  );
};
/** The name over the door. */
export const Sign: React.FC<{ at: number; w: number; children: React.ReactNode }> = ({ at, w, children }) => { const p = useT()(at, 0.7, inOut); return p > 0 ? <div style={{ ...SOFT, left: '50%', top: w * 0.705, marginLeft: -165, width: 330, height: 66, borderRadius: 14, borderColor: C.green, borderWidth: 2.5, display: 'grid', placeItems: 'center', fontSize: 34, fontWeight: 600, opacity: p, transform: `translateY(${(1 - p) * -70}px)` }}>{children}</div> : null; };

/** A page of the website; travels from a to b between two seconds. */
export const File: React.FC<{ label: string; a: [number, number]; b: [number, number]; at: number; go: number; dur?: number; gone?: boolean }> = ({ label, a, b, at, go, dur = 0.9, gone }) => {
  const t = useT(), p = t(go, dur, inOut), o = t(at, 0.5) * (gone ? 1 - t(go + dur - 0.25, 0.25) : 1);
  return o > 0 ? (
    <div style={{ ...SOFT, left: a[0] + (b[0] - a[0]) * p, top: a[1] + (b[1] - a[1]) * p, width: 190, height: 84, borderRadius: 14, opacity: o, transform: `scale(${1 - 0.35 * p})`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', fontSize: 27, fontWeight: 500 }}>
      <svg width="28" height="34" viewBox="0 0 22 28" fill="none" stroke={C.green} strokeWidth="1.8" strokeLinejoin="round"><path d="M2 2h11l7 7v17H2z" /><path d="M13 2v7h7" /></svg>{label}
    </div>
  ) : null;
};
export const PAGES = ['Home', 'Services', 'About', 'Contact'];
export const big: React.CSSProperties = { fontFamily: sans, fontWeight: 600, fontSize: 68, letterSpacing: -1, whiteSpace: 'nowrap', color: C.ink };
