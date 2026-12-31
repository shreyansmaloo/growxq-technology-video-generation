import React from 'react';
import { Img, useCurrentFrame } from 'remotion';
import { C, sans } from '../../lib/ui';
import { Head, Layer, Rise, SOFT, usePose } from '../../lib/soft';
import { ST, TOTAL } from '../kit';
import { Mark, Plate, Step, WIN, Win } from '../screens';
import { Panel, img } from './shared';

const label: React.CSSProperties = { position: 'absolute', top: 836, width: 800, textAlign: 'center', fontFamily: sans, fontWeight: 500, fontSize: 32, color: C.ink };
const fill: React.CSSProperties = { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top', display: 'block' };
/** The first version; then its window steps aside so the style it was asked for can sit next to it. */
export const S9: React.FC = () => {
  const s = ST(9), at = s[3] - 0.6, end = TOTAL(9) + 0.28, cut = useCurrentFrame() / 30 >= at; // plain cut to the full page, then it steps aside; at the end it steps back
  const built = usePose([[0, WIN.x, WIN.y, WIN.w, WIN.h, 20], [at + 0.15, 1000, 310, 800, 500, 20, 0.8], [end, WIN.x, WIN.y, WIN.w, WIN.h, 20, 0.58]]);
  return (
    <>
      {cut ? null : <Win n={9}>
        <Mark n={9} at={8.75} until={at} r={[592, 176, 1284, 536]} fill={false} />
        <Mark n={9} at={s[2] + 2.7} until={at} r={[1639, 74, 232, 66]} />
      </Win>}
      <Plate right={204} top={164} at={2.2} until={s[1] - 0.05}>Wait shortened</Plate>
      {cut ? (
        <>
          <Layer until={end}><Panel at={at + 0.4} from={-900} style={{ left: 120, top: 310, width: 800, height: 500 }}><Img src={img('reference-website')} style={fill} /></Panel></Layer>
          <div style={{ ...SOFT, ...built, overflow: 'hidden' }}><Img src={img('site-home')} style={fill} /></div>
          <Rise at={at + 0.75} until={end} style={{ ...label, left: 120 }}>The style we asked for</Rise><Rise at={at + 0.85} until={end} style={{ ...label, left: 1000 }}>What Lovable built</Rise>
          <Head at={at + 0.6} until={end}>Same style, our own words</Head>
        </>
      ) : null}
      <Step n={2} at={-2}>Give it to Lovable</Step>
    </>
  );
};
