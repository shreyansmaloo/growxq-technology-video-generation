// Scenes 6 to 11: get the files, upload them, check the site, connect the name, the live site, the close.
import React from 'react';
import { Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, inOut, sans, serif, useT } from '../../lib/ui';
import { Social } from '../../lib/blocks';
import { Draw, Head, Icon, Layer, Note, Rise, SOFT, Tick, Under, usePose } from '../../lib/soft';
import { NAME, ST } from '../kit';
import { Mark, Plate, Win } from '../screens';
import { Bar, Shot, title } from './shared';
import { Building, Caret, File, PAGES, big, type, useSec } from './art';

const Changed: React.FC<{ at?: number; until?: number }> = ({ at = 0, until = 999 }) => { const sec = useSec(); return sec >= at && sec < until ? <Note>Name changed for this video</Note> : null; };
const Zip: React.FC<{ size?: number; at: number }> = ({ size = 150, at }) => <svg width={size} height={size * 1.2} viewBox="0 0 50 60" fill="none" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><Draw d="M4 3h28l14 14v40H4z" at={at} stroke={C.ink} /><Draw d="M32 3v14h14" at={at + 0.3} stroke={C.ink} /><Draw d="M18 8v5M18 18v5M18 28v5M14 38h8v9h-8z" at={at + 0.5} stroke={C.green} /></svg>;

export const S6: React.FC = () => {
  const s = ST(6), t = useT(), sec = useSec(), z = s[5] - 0.25;
  return (
    <>
      <Layer until={s[1] - 0.35}>
        <div style={{ ...SOFT, left: 230, top: 330, width: 760, height: 530, opacity: t(0.05, 0.5) }}><div style={{ ...title, padding: '34px 48px' }}>Lovable</div></div>
        {PAGES.map((p, i) => <File key={p} label={p} a={[330 + (i % 2) * 300, 490 + Math.floor(i / 2) * 160]} b={[330 + (i % 2) * 300, 490 + Math.floor(i / 2) * 160]} at={s[0] + 2.0 + i * 0.15} go={99} />)}
        <Building x={1250} y={360} w={440} at={0.4} /><Rise at={0.8} style={{ position: 'absolute', left: 1250, width: 440, top: 310, textAlign: 'center', fontFamily: sans, fontSize: 36, fontWeight: 600 }}>Hostinger</Rise>
      </Layer>
      <Win n={6} gone={[[z, 99]]}>
        <Mark n={6} at={s[1] + 0.9} until={7.0} r={[996, 8, 46, 42]} />
        <Mark n={6} at={s[2] + 0.5} until={14.8} r={[1080, 192, 790, 108]} fill={false} />
        {sec >= 16.43 && sec < 20.7 ? <div style={{ position: 'absolute', left: 148, top: 107, width: 46, height: 46, borderRadius: 10, background: '#FFFFFF' }} /> : null}
        <Mark n={6} at={15.1} until={s[3]} r={[1690, 246, 142, 50]} />
        <Mark n={6} at={s[3] + 0.6} until={s[4]} r={[634, 160, 78, 42]} />
        <Mark n={6} at={s[4] + 3.75} until={z + 0.3} r={[822, 688, 512, 42]} />
      </Win>
      <Layer from={z + 0.25}>
        <div style={{ ...SOFT, left: 760, top: 350, width: 400, height: 470, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, borderColor: C.green }}><Zip at={z + 0.3} size={190} /><span style={{ fontSize: 36, fontWeight: 600 }}>Your website.zip</span></div>
        {PAGES.map((p, i) => <File key={p} label={p} a={i < 2 ? [330, 450 + i * 160] : [1400, 450 + (i - 2) * 160]} b={[865, 540]} at={z + 0.3} go={z + 0.9 + i * 0.18} gone />)}
      </Layer>
      <Head at={0.2} until={s[1] - 0.4}>Now, move the website</Head>
      <Head at={z + 0.3}>All your pages in one file</Head>
      {sec >= 14.8 && sec < 16.43 ? <Note>Ours is already connected</Note> : null}
    </>
  );
};

export const S7: React.FC = () => {
  const s = ST(7), sec = useSec();
  return (
    <>
      <Win n={7}>
        {sec >= 7.29 && sec < 9.9 ? <div style={{ position: 'absolute', left: 335, top: 326, width: 822, height: 68, background: '#FFFFFF' }} /> : null}
        <Mark n={7} at={s[3] + 0.6} until={16.88} r={[874, 126, 122, 38]} />
      </Win>
      <Plate at={s[4] + 3.4} until={s[5] - 0.25} right={200} top={862}>Stores information? Get help first</Plate>
      {sec >= 28.47 ? <Note>Wait shortened</Note> : null}
    </>
  );
};

export const S8: React.FC = () => {
  const s = ST(8), t = useT(), later = s[2] - 0.2, steps = s[3] - 0.25;
  const row: [string, React.ReactNode, number][] = [['Change it in Lovable', <Icon key="a" name="pen" size={110} draw={steps + 0.4} />, steps + 0.3], ['Download the ZIP', <Zip key="b" size={92} at={s[3] + 4.0} />, s[3] + 3.8], ['Redeploy', <Icon key="c" name="publish" size={110} draw={s[3] + 5.5} />, s[3] + 5.3]];
  return (
    <>
      <Win n={8} gone={[[later, 99]]}><Mark n={8} at={s[1] + 3.3} until={later} r={[966, 836, 684, 112]} fill={false} /></Win>
      <Layer from={later + 0.25} until={steps}>
        <div style={{ ...SOFT, left: 500, top: 350, width: 920, height: 460, padding: '60px 74px', opacity: t(later + 0.25, 0.5) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}><Icon name="mail" size={96} draw={later + 0.4} /><span style={{ ...title, fontSize: 54 }}>Rely on your contact form?</span></div>
          <Rise at={s[2] + 1.5} style={{ marginTop: 50, fontSize: 38, fontWeight: 600 }}><Under at={s[2] + 1.9}>Don’t switch over yet</Under></Rise>
          <Rise at={s[2] + 3.4} style={{ marginTop: 36, fontSize: 34, color: C.text2 }}>We’ll cover forms in a separate video</Rise>
        </div>
      </Layer>
      <Layer from={steps + 0.2}>
        {row.map(([l, icon, at], i) => { const p = t(at, 0.6); return (
          <React.Fragment key={l}>
            {i ? <div style={{ position: 'absolute', left: 285 + i * 480 - 62, top: 558, width: 44 * t(at - 0.3, 0.5, inOut), height: 3, background: C.green }} /> : null}
            <div style={{ ...SOFT, left: 285 + i * 480, top: 390, width: 400, height: 340, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, fontSize: 34, fontWeight: 600 }}>{icon}{l}</div>
          </React.Fragment>); })}
      </Layer>
      <Head at={steps + 0.35}>To update your site later</Head>
    </>
  );
};

export const S9: React.FC = () => {
  const s = ST(9), t = useT(), sec = useSec(), last = s[4] - 0.2, W = 440;
  return (
    <>
      <Layer until={s[1] - 0.3}>
        <Building x={740} y={380} w={W} at={-2} lit={-2}><div style={{ ...SOFT, left: 55, top: W * 0.65, width: 330, height: 66, borderRadius: 14, border: `2.5px dashed ${C.green}`, boxShadow: 'none', opacity: t(0.4, 0.5) }} /></Building>
      </Layer>
      <Win n={9} gone={[[last, 99]]}>
        <Mark n={9} at={s[1] + 2.4} until={7.53} r={[1510, 356, 316, 72]} fill={false} />
        <Mark n={9} at={s[3] + 0.5} until={s[3] + 2.3} r={[340, 417, 1238, 72]} fill={false} />
        <Mark n={9} at={s[3] + 2.4} until={16.36} r={[334, 508, 1234, 132]} fill={false} />
        {/* the ownership code is private, and the pointer label left over from the name change is covered */}
        {sec >= 11.03 && sec < 16.36 ? <div style={{ position: 'absolute', ...(sec < 11.96 ? { left: 45, top: 302 } : { left: 50, top: 358 }), width: 395, height: 52, borderRadius: 12, background: '#F4F4F4' }} /> : null}
        {sec >= 16.36 ? <div style={{ position: 'absolute', left: 30, top: 0, width: 212, height: 70, background: '#FFFFFF' }} /> : null}
      </Win>
      <Layer from={last + 0.25}>
        <div style={{ ...SOFT, left: 360, top: 400, width: 1200, height: 340, opacity: t(last + 0.25, 0.5) }}>
          <div style={{ position: 'absolute', left: 130, top: 150, width: 880, height: 4, borderRadius: 2, background: C.line }} /><div style={{ position: 'absolute', left: 130, top: 150, width: 235 * t(s[4] + 0.2, 1.0, inOut) + 645 * t(s[4] + 2.7, 1.3, inOut), height: 4, borderRadius: 2, background: C.green }} />
          {([['Connected', 130, 0.1], ['Ours: minutes', 365, 1.0], ['Up to a day or two', 1010, 3.8]] as [string, number, number][]).map(([l, x, d]) => <React.Fragment key={l}><div style={{ position: 'absolute', left: x - 23, top: 129 }}><Tick at={s[4] + d} size={46} /></div><Rise at={s[4] + d} style={{ position: 'absolute', left: x - 160, width: 320, top: 204, textAlign: 'center', fontSize: 32, fontWeight: 500 }}>{l}</Rise></React.Fragment>)}
        </div>
      </Layer>
      <Plate at={s[3] + 2.6} until={16.3} left={560} top={800}>A code to paste into your domain’s settings</Plate>
      <Plate at={16.4} until={last} left={704} top={866}>After adding the code and waiting</Plate>
      <Head at={0.2} until={s[1] - 0.35}>Put your name on the door</Head>
      <Head at={last + 0.35}>Give it a little time</Head>
      <Changed at={s[2]} until={last} />
    </>
  );
};

export const S10: React.FC = () => {
  const s = ST(10), t = useT(), sec = useSec(), open = s[1] - 0.25, ph = s[2] - 0.2;
  const win = usePose([[0, 410, 470, 1100, 150, 24], [open, 300, 275, 1320, 640, 20, 0.9], [ph, 150, 275, 1200, 640, 20, 0.8]]), p = t(ph + 0.1, 0.8);
  return (
    <>
      <div style={{ ...SOFT, ...win, overflow: 'hidden' }}>
        <Layer until={open + 0.05} style={{ display: 'grid', placeItems: 'center' }}><span style={big}>{type(NAME, sec, 0.35, 1.9)}<Caret /></span></Layer>
        <Layer from={open + 0.35}><Bar><span style={{ color: C.ink, fontWeight: 600, fontSize: 25 }}><Under at={s[1] + 1.2}>{NAME}</Under></span></Bar><Shot src="site-home" from={open} /></Layer>
      </div>
      {p > 0 ? (
        <div style={{ position: 'absolute', left: 1440 + (1 - p) * 500, top: 275, width: 296, height: 640, borderRadius: 44, background: C.ink, padding: 10, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(11,11,12,0.18)' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 35, overflow: 'hidden' }}><Sequence from={Math.round(ph * 30)} layout="none"><OffthreadVideo muted src={staticFile('footage/s10-phone.mp4')} startFrom={20} style={{ position: 'absolute', left: 0, top: 0, width: '100%' }} /></Sequence></div>
        </div>
      ) : null}
      <Head at={0.2} until={open - 0.05}>Type the new address</Head>
      <Head at={open + 0.4}>On its own name</Head>
      <Changed />
    </>
  );
};

const ASK = 'Your firm’s name';
export const S11: React.FC = () => {
  const s = ST(11), t = useT(), sec = useCurrentFrame() / 30, c = s[1] - 0.25, q = s[2] - 0.25, end = s[3] - 0.45;
  const box = usePose([[0, 340, 270, 1240, 640, 20], [c, 560, 340, 800, 470, 20, 0.9], [q, 460, 460, 1000, 150, 75, 0.9]]);
  const out = interpolate(sec, [end, end + 0.35], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }), card = t(end + 0.35, 0.8);
  return (
    <>
      {out < 1 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 + 0.3 * out})` }}>
          <div style={{ ...SOFT, ...box, overflow: 'hidden' }}>
            <Layer until={c + 0.1}><Bar><span style={{ color: C.ink, fontWeight: 600 }}>{NAME}</span></Bar><Shot src="site-home" from={0} /></Layer>
            <Layer from={c + 0.2} until={q} style={{ padding: '58px 64px', boxSizing: 'border-box' }}>
              <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 68 }}>Neemstone</div><div style={{ fontSize: 30, color: C.text2, marginTop: 6 }}>Tax and accounting, Riverton</div>
              <div style={{ position: 'absolute', left: 64, bottom: 112, fontSize: 32 }}>000 555 0100</div><div style={{ position: 'absolute', left: 64, bottom: 54, fontSize: 38, fontWeight: 600 }}><Under at={s[1] + 1.3}>{NAME}</Under></div>
            </Layer>
            <Layer from={q + 0.2} style={{ display: 'flex', alignItems: 'center', gap: 34, padding: '0 54px' }}><Icon name="search" size={64} draw={q + 0.4} /><span style={{ fontSize: 48, fontWeight: 500 }}>{type(ASK, sec, s[2] + 0.5, s[2] + 1.9)}<Caret h={48} /></span></Layer>
          </div>
          <Rise at={s[2] + 2.7} style={{ position: 'absolute', left: 0, width: 1920, top: 660, textAlign: 'center', fontFamily: sans, fontSize: 40, fontWeight: 600, color: C.green }}>Still available?</Rise>
          <Head at={0.2} until={c - 0.05}>A name won’t bring clients by itself</Head><Head at={c + 0.4} until={q - 0.05}>But it looks right on your card</Head><Head at={q + 0.4}>Search for yours</Head>
          <Note>Illustration, made-up firm</Note>
        </div>
      ) : null}
      {card > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: card, transform: `scale(${0.86 + 0.14 * card})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44, paddingBottom: 60, boxSizing: 'border-box' }}>
          <Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 460 }} />
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 56, color: C.ink }}>Follow GrowXQ for the next lesson</div>
          <div style={{ display: 'flex', gap: 52 }}>{(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => <Rise key={n} at={end + 0.9 + i * 0.25}><Social name={n} color={C.ink} size={62} /></Rise>)}</div>
        </div>
      ) : null}
    </>
  );
};
