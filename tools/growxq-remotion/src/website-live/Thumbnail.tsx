// YouTube thumbnail, 1280x720. Own entry file, so the film's index.tsx stays untouched.
import React from 'react';
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from 'remotion';
import { C, Cursor, sans, serif } from '../lib/ui';

const Lock: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="10.5" width="16" height="11" rx="2.5" /><path d="M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5" />
  </svg>
);
const name = (size: number, color: string): React.CSSProperties => ({
  position: 'absolute', left: 54, fontFamily: serif, fontWeight: 500, fontSize: size, lineHeight: 0.98, letterSpacing: '-0.025em', color, WebkitTextStroke: `2px ${color}`, whiteSpace: 'pre',
});

/** Picked: ink ground (part one is paper), the plain name, and the address bar as the hero. */
const A: React.FC = () => (
  <AbsoluteFill style={{ background: C.ink }}>
    <Img src={staticFile('growxq-logo-on-dark.svg')} style={{ position: 'absolute', left: 56, top: 40, width: 170 }} />
    <div style={{ ...name(127, C.paper), top: 108 }}>{'Make Your Website Live\nwith Your Own Domain'}</div>
    <div style={{ position: 'absolute', left: 56, top: 408, width: 1168, height: 400, borderRadius: 24, overflow: 'hidden', background: C.paper }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 30 + i * 26, top: 21, width: 15, height: 15, borderRadius: 8, background: C.line2 }} />)}
      <div style={{ position: 'absolute', left: 24, top: 56, width: 1120, height: 166, borderRadius: 83, background: C.white, border: `5px solid ${C.green}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28, paddingLeft: 46, fontFamily: sans, fontWeight: 600, fontSize: 114, letterSpacing: '-0.03em', color: C.ink }}>
        <Lock size={88} /><span style={{ marginTop: -10 }}>neemstone.site</span>
      </div>
      <div style={{ position: 'absolute', top: 244, left: 0, right: 0, bottom: 0, overflow: 'hidden', background: '#0B0E0C' }}>
        <Img src={staticFile('footage/site-home.png')} style={{ position: 'absolute', width: 1190, left: 0, top: 0 }} />
      </div>
    </div>
    <Cursor x={1070} y={556} size={84} />
  </AbsoluteFill>
);

/** Not picked: the film's building with the name over the door. */
const B: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Img src={staticFile('growxq-logo-on-light.svg')} style={{ position: 'absolute', left: 56, top: 44, width: 170 }} />
    <div style={{ ...name(124, C.ink), top: 164 }}>{'Make Your\nWebsite Live\nwith Your\nOwn Domain'}</div>
    <div style={{ position: 'absolute', left: 790, top: 90, width: 390, height: 540, background: C.white, border: `6px solid ${C.ink}`, borderRadius: '10px 10px 0 0', boxSizing: 'border-box' }}>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: 'absolute', left: 40 + (i % 3) * 106, top: 40 + Math.floor(i / 3) * 104, width: 84, height: 74, borderRadius: 10, background: C.green }} />)}
      <div style={{ position: 'absolute', left: 134, bottom: 0, width: 110, height: 140, border: `6px solid ${C.green}`, borderBottom: 0, boxSizing: 'border-box' }} />
    </div>
    <div style={{ position: 'absolute', left: 742, top: 626, width: 486, height: 6, background: C.ink }} />
    <div style={{ position: 'absolute', left: 742, top: 356, width: 486, height: 108, borderRadius: 16, background: C.ink, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 62, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>neemstone.site</div>
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="Thumbnail" component={A} width={1280} height={720} fps={30} durationInFrames={1} />
    <Composition id="ThumbnailB" component={B} width={1280} height={720} fps={30} durationInFrames={1} />
  </>
));
