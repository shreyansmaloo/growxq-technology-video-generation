// YouTube thumbnail, 1280x720. Own entry file, so the film's index.tsx stays untouched. Drawn artwork, like the film.
import React from 'react';
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from 'remotion';
import { C, sans, serif } from '../lib/ui';

const DEEP = '#007A60'; // darker shade of the brand green
const Logo: React.FC<{ x: number; y: number }> = ({ x, y }) => <Img src={staticFile('growxq-logo-on-light.svg')} style={{ position: 'absolute', left: x, top: y, width: 170 }} />;
const Name: React.FC<{ x: number; y: number; size: number; children: string }> = ({ x, y, size, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, fontFamily: serif, fontWeight: 500, fontSize: size, lineHeight: 0.9, letterSpacing: '-0.03em', color: C.ink, WebkitTextStroke: `3px ${C.ink}`, whiteSpace: 'pre' }}>{children}</div>
);
const Kicker: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => (
  <div style={{ position: 'absolute', left: x, top: y, fontFamily: sans, fontWeight: 600, fontSize: size, letterSpacing: '-0.02em', color: DEEP, whiteSpace: 'nowrap' }}>Talk. It types.</div>
);
/** A big keyboard key, held down, with a microphone on it. */
const MicKey: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s * 0.2, background: C.green, boxShadow: `0 ${s * 0.07}px 0 ${DEEP}, 0 ${s * 0.16}px ${s * 0.2}px rgba(11,11,12,0.22)`, display: 'grid', placeItems: 'center' }}>
    <svg width={s * 0.72} height={s * 0.72} viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="8.6" y="2" width="6.8" height="12.4" rx="3.4" fill={C.white} stroke="none" />
      <path d="M5 11.2a7 7 0 0 0 14 0M12 18.2V22M8.4 22h7.2" />
    </svg>
  </div>
);
/** The voice: bars that settle into typed lines on a reply, with the typing cursor at the end. */
const Bars: React.FC<{ x: number; y: number; h: number; heights: number[]; w?: number; gap?: number }> = ({ x, y, h, heights, w = 16, gap = 14 }) => (
  <div style={{ position: 'absolute', left: x, top: y, height: h, display: 'flex', alignItems: 'center', gap }}>
    {heights.map((v, i) => <div key={i} style={{ width: w, height: h * v, borderRadius: w, background: C.green }} />)}
  </div>
);
const Reply: React.FC<{ x: number; y: number; w: number; lines: number[]; t?: number; gap?: number }> = ({ x, y, w, lines, t = 24, gap = 30 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '44px 44px', borderRadius: 26, background: C.white, border: `2px solid ${C.line2}`, boxShadow: '0 24px 54px rgba(11,11,12,0.16)', display: 'flex', flexDirection: 'column', gap }}>
    {lines.map((l, i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, height: t }}>
        <div style={{ width: `${l * 100}%`, height: t, borderRadius: t, background: C.ink }} />
        {i === lines.length - 1 ? <div style={{ width: 9, height: t * 2.5, flex: 'none', borderRadius: 4, background: C.green }} /> : null}
      </div>
    ))}
  </div>
);

const A: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Logo x={60} y={44} />
    <Name x={52} y={108} size={188}>{'Claude\nQuick\nWrite'}</Name>
    <Kicker x={62} y={622} size={60} />
    <Reply x={700} y={366} w={520} lines={[1, 0.86, 0.5]} />
    <MicKey x={650} y={120} s={256} />
    <Bars x={938} y={140} h={190} heights={[0.4, 0.85, 0.55, 1, 0.7, 0.9, 0.45, 0.65, 0.3]} />
  </AbsoluteFill>
);
const B: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Logo x={60} y={40} />
    <Name x={48} y={84} size={228}>{'Claude\nQuick Write'}</Name>
    <MicKey x={62} y={526} s={136} />
    <Bars x={232} y={532} h={130} heights={[0.5, 0.9, 0.6, 1, 0.75, 0.5, 0.35]} />
    <Kicker x={480} y={546} size={80} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="Thumbnail" component={A} width={1280} height={720} fps={30} durationInFrames={1} />
    <Composition id="ThumbnailB" component={B} width={1280} height={720} fps={30} durationInFrames={1} />
  </>
));
