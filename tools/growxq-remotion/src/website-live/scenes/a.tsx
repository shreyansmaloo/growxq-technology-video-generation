// Scenes 1 to 5: the hook, the name, the home, buying both, the three things to do when you register.
import React from 'react';
import { C, inOut, sans, serif, useT } from '../../lib/ui';
import { Draw, Head, Icon, Layer, Note, Rise, SOFT, Tick, Under, usePose } from '../../lib/soft';
import { NAME, ST } from '../kit';
import { Mark, Win } from '../screens';
import { Bar, Panel, Shot, title } from './shared';
import { Building, Caret, File, PAGES, Sign, big, type, useSec } from './art';

const Made = <Note>Illustration, made-up firm</Note>;

export const S1: React.FC = () => {
  const s = ST(1), t = useT(), near = s[1] - 0.2, ours = s[2] - 0.1, part = s[3] - 0.35;
  const win = usePose([[0, 340, 270, 1240, 650, 20], [part, 200, 290, 960, 590, 20, 0.8]]);
  const line = usePose([[0, 440, 278, 420, 34, 17], [near, 410, 480, 1100, 170, 24, 0.9]]);
  const dim = 1 - 0.72 * t(near, 0.7) * (1 - t(part + 0.1, 0.5)), show = t(near, 0.25) * (1 - t(part - 0.22, 0.22)), gone = t(ours, 0.4), slot = t(ours + 0.45, 0.6, inOut);
  return (
    <>
      <div style={{ ...SOFT, ...win, overflow: 'hidden', opacity: dim }}><Bar>neemstone.lovable.app</Bar><div style={{ position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * t(part + 0.5, 4.6, inOut)})`, transformOrigin: '0% 40%' }}><Shot src="site-home" from={0} /></div></div>
      {show > 0 ? (
        <div style={{ ...SOFT, ...line, opacity: show, display: 'grid', placeItems: 'center', overflow: 'hidden', borderColor: gone > 0.5 ? C.green : C.line }}>
          <div style={{ ...big, opacity: 1 - t(part - 0.4, 0.15), transform: `scale(${0.32 + 0.68 * t(near, 0.9, inOut)})`, position: 'relative' }}>
            neemstone<span style={{ position: 'relative' }}><span style={{ opacity: 1 - gone, color: C.mute }}><Under at={s[1] + 2.0}>.lovable.app</Under></span>
              {slot > 0 ? <span style={{ position: 'absolute', left: 8, bottom: -8, width: 330 * slot, height: 3, borderRadius: 2, background: C.green }}><span style={{ position: 'absolute', left: 4, bottom: 14 }}><Caret /></span></span> : null}</span>
          </div>
        </div>
      ) : null}
      <Rise at={s[1] + 2.4} until={ours - 0.1} style={{ position: 'absolute', left: 1040, width: 470, top: 680, textAlign: 'center', fontFamily: sans, fontSize: 34, fontWeight: 500, color: C.text2 }}>Another company’s name</Rise>
      <Panel at={part + 0.15} style={{ left: 1220, top: 380, width: 500, height: 400, borderColor: C.green }}>
        <div style={{ padding: '42px 44px' }}>
          <Icon name="code" size={64} draw={part + 0.45} />
          <div style={{ fontFamily: sans, fontSize: 28, fontWeight: 600, color: C.green, marginTop: 22 }}>Part one</div>
          <div style={{ ...title, marginTop: 10 }}>Build a Website with ChatGPT and Lovable</div>
          <Rise at={s[3] + 1.6} style={{ marginTop: 26, fontSize: 28, color: C.text2 }}><Under at={s[3] + 2.6}>Link in the description</Under></Rise>
        </div>
      </Panel>
      <Head at={0.2} until={near - 0.05}>We built a website</Head>
      <Head at={near + 0.4} until={ours - 0.05}>Look at the address</Head>
      <Head at={ours + 0.3} until={part - 0.05}>How do we make it ours?</Head>
      <Head at={part + 0.4}>New here? Start with part one</Head>
      {Made}
    </>
  );
};

const Computer: React.FC<{ x: number; at: number; ip: string; ipAt: number; children: string }> = ({ x, at, ip, ipAt, children }) => (
  <div style={{ position: 'absolute', left: x, top: 380, width: 360, textAlign: 'center' }}>
    <svg width="230" height="190" viewBox="0 0 120 100" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Draw d="M8 6h104v66H8z" at={at} stroke={C.ink} /><Draw d="M60 72v18M38 92h44" at={at + 0.4} stroke={C.green} /></svg>
    <Rise at={at + 0.4} style={{ fontFamily: sans, fontSize: 32, fontWeight: 500, marginTop: 14 }}>{children}</Rise>
    <Rise at={ipAt} style={{ fontFamily: sans, fontSize: 38, fontWeight: 600, marginTop: 14, color: C.green }}>{ip}</Rise>
  </div>
);
export const S2: React.FC = () => {
  const s = ST(2), t = useT(), sec = useSec(), [ip, con, end, ours] = [s[1] - 0.25, s[2] - 0.25, s[3] - 0.25, s[4] - 0.25];
  const people: [string, string][] = [['Asha, client', '000 555 0142'], ['City Bank', '000 555 0117'], [NAME, '203.0.113.25']];
  const ends = ['.com', '.in', '.org', '.site'];
  const card = usePose([[0, 510, 440, 900, 190, 24], [ours, 510, 440, 900, 190, 24]]);
  return (
    <>
      <Layer until={ip}>
        <div style={{ ...SOFT, ...card, display: 'grid', placeItems: 'center', opacity: t(0.05, 0.5) }}><span style={big}>{type(NAME, sec, 0.3, 1.7)}<Caret on={sec < 2.2} /></span></div>
        <Rise at={2.2} style={{ position: 'absolute', left: 0, width: 1920, top: 670, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 40, color: C.green }}>Domain</Rise>
      </Layer>
      <Layer from={ip + 0.2} until={con}>
        <Computer x={330} at={ip + 0.02} ip="198.51.100.7" ipAt={s[1] + 2.2}>Your visitor</Computer><Computer x={1230} at={ip + 0.2} ip="203.0.113.25" ipAt={s[1] + 2.8}>Your website</Computer>
        <div style={{ position: 'absolute', left: 710, top: 460, width: 500 * t(s[1] + 0.9, 1.1, inOut), height: 3, borderRadius: 2, background: C.green }} />
      </Layer>
      <Layer from={con + 0.2} until={end}>
        <div style={{ ...SOFT, left: 560, top: 290, width: 800, height: 610, borderRadius: 34, padding: '34px 48px', opacity: t(con + 0.2, 0.6) }}>
          <div style={{ ...title, textAlign: 'center', paddingBottom: 24, borderBottom: `1.5px solid ${C.line}` }}>Contacts</div>
          {people.map(([n, num], i) => { const at = i < 2 ? con + 0.6 + i * 0.4 : s[2] + 3.0, me = i === 2; return (
            <Rise key={n} at={at} style={{ display: 'flex', alignItems: 'center', gap: 26, height: 142, borderBottom: i < 2 ? `1.5px solid ${C.line}` : 'none', fontFamily: sans }}>
              <span style={{ width: 70, height: 70, borderRadius: 35, display: 'grid', placeItems: 'center', background: me ? C.mint : C.paper, color: me ? C.green : C.mute, fontSize: 32, fontWeight: 600 }}>{n[0].toUpperCase()}</span>
              <span><span style={{ fontSize: 36, fontWeight: 600 }}>{me ? <Under at={at + 0.6}>{n}</Under> : n}</span><br /><span style={{ display: 'inline-block', marginTop: 12, fontSize: 28, color: C.mute }}>{num}</span></span>
            </Rise>); })}
        </div>
      </Layer>
      <Layer from={end + 0.2} until={ours}>
        {ends.map((e, i) => { const p = t(end + 0.05 + (i ? 2.15 + i * 0.35 : 0), 0.6), hit = i === 0 ? t(s[3] + 0.4, 0.5) : 0; return <div key={e} style={{ ...SOFT, left: 290 + i * 345, top: 450, width: 305, height: 190, display: 'grid', placeItems: 'center', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, borderColor: hit > 0.5 ? C.green : C.line }}><span style={big}>{e}</span></div>; })}
        <Rise at={s[3] + 1.0} style={{ position: 'absolute', left: 290, width: 305, top: 668, textAlign: 'center', fontFamily: sans, fontSize: 32, fontWeight: 500, color: C.green }}>Best known</Rise>
      </Layer>
      <Layer from={ours + 0.2}>
        <div style={{ ...SOFT, ...card, display: 'grid', placeItems: 'center', borderColor: C.green }}><span style={big}>neemstone<span style={{ display: 'inline-block', color: C.green, opacity: t(s[4] + 3.55, 0.5), transform: `translateX(${60 * (1 - t(s[4] + 3.55, 0.8))}px)` }}>.site</span></span></div>
      </Layer>
      <Head at={0.2} until={ip - 0.05}>A name of its own</Head>
      <Head at={ip + 0.15} until={con - 0.05}>Computers use numbers</Head>
      <Head at={con + 0.35} until={end - 0.05}>People use names</Head>
      <Head at={end + 0.35} until={ours - 0.05}>Pick an ending</Head>
      <Head at={ours + 0.35}>Ours for this lesson</Head>
      <Note>Illustration, sample numbers</Note>
    </>
  );
};

export const S3: React.FC = () => {
  const s = ST(3), t = useT(), move = s[4] - 0.3, W = 460, x0 = 730, slide = t(move, 0.9, inOut);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-420 * slide}px)` }}>
        <Building x={x0} y={390} w={W} at={-0.35} lit={move < 0 ? 0 : s[1] + 3.2}>{slide < 0.5 ? <Sign at={s[3] + 0.9} w={W * 0.92}>{NAME}</Sign> : null}</Building>
      </div>
      {PAGES.map((p, i) => <File key={p} label={p} a={i < 2 ? [330, 470 + i * 150] : [1400, 470 + (i - 2) * 150]} b={[865, 620]} at={s[1] - 0.2 + i * 0.12} go={s[1] + 1.1 + i * 0.35} gone />)}
      <Layer from={s[1] + 3.2} until={s[3] - 0.15}>
        <div style={{ ...SOFT, left: 250, top: 540, width: 330, height: 220, overflow: 'hidden', opacity: t(s[1] + 3.3, 0.5) }}><div style={{ height: 40, background: C.warm, borderBottom: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px' }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 10, height: 10, borderRadius: 5, background: C.line2 }} />)}</div>
          <Rise at={s[1] + 5.2} style={{ textAlign: 'center', marginTop: 56, fontSize: 32, fontWeight: 600 }}><Under at={s[1] + 5.7}>Neemstone</Under></Rise></div>
        <Rise at={s[1] + 3.6} style={{ position: 'absolute', left: 250, width: 330, top: 784, textAlign: 'center', fontFamily: sans, fontSize: 30, fontWeight: 500 }}>Any browser</Rise>
        <div style={{ position: 'absolute', right: 1920 - 740, top: 650, width: 140 * t(s[1] + 4.2, 0.9, inOut), height: 3, borderRadius: 2, background: C.green }} />
      </Layer>
      <Rise at={s[2] + 1.0} until={s[3] - 0.1} style={{ position: 'absolute', left: 1240, top: 600, fontFamily: serif, fontWeight: 500, fontSize: 64, color: C.ink }}><Under at={s[2] + 1.3}>Hosting</Under></Rise>
      <Rise at={s[3] + 0.9} until={move} style={{ position: 'absolute', left: 1240, top: 600, fontFamily: sans, fontSize: 36, fontWeight: 500 }}><span style={{ color: C.green }}>Domain</span>: the address</Rise>
      <Rise at={s[3] + 2.4} until={move} style={{ position: 'absolute', left: 1240, top: 664, fontFamily: sans, fontSize: 36, fontWeight: 500 }}><span style={{ color: C.green }}>Hosting</span>: the building</Rise>
      <Rise at={move + 0.5} style={{ position: 'absolute', left: 310, width: 460, top: 336, textAlign: 'center', fontFamily: sans, fontSize: 38, fontWeight: 600 }}>Lovable</Rise>
      <Layer from={move + 0.5}><Building x={1150} y={390} w={W} at={move + 0.8} lit={s[4] + 4.25} /><Rise at={s[4] + 3.05} style={{ position: 'absolute', left: 1150, width: 460, top: 336, textAlign: 'center', fontFamily: sans, fontSize: 38, fontWeight: 600, color: C.green }}>Hostinger</Rise>
        <div style={{ position: 'absolute', left: 800, top: 640, width: 320 * t(s[4] + 3.1, 0.9, inOut), height: 3, borderRadius: 2, background: C.green }} />
        {PAGES.slice(0, 3).map((p, i) => <File key={p} label={p} a={[450, 590]} b={[1285, 590]} at={s[4] + 2.85 + i * 0.45} go={s[4] + 3.1 + i * 0.45} dur={0.85} gone />)}</Layer>
      <Head at={0.2} until={s[1] - 0.2}>It also needs a home</Head>
      <Head at={s[1]} until={s[3] - 0.2}>Always on, day and night</Head>
      <Head at={s[3]} until={move - 0.05}>The address and the building</Head>
      <Head at={move + 0.35}>Time to move</Head>
      {Made}
    </>
  );
};

export const S4: React.FC = () => {
  const s = ST(4), sec = useSec(), t = useT(), c = s[3] - 0.2, claim = s[4] - 0.2, back = 24.9, k = 1.3, wash = sec >= 3.6 && sec < c + 0.3 ? t(3.7, 0.5) : 0, [l, r] = Math.floor(sec * 30 + 1e-6) < Math.round(12.11 * 30) ? [(950 - 560) * k, (1376 - 560) * k] : [(950 - 712) * 1.7333, (1376 - 712) * 1.7333];
  return (
    <>
      <Win n={4} gone={[[c, back]]}>
        {wash > 0 ? <><div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: l, background: C.warm, opacity: 0.9 * wash }} /><div style={{ position: 'absolute', left: r, right: 0, top: 0, bottom: 0, background: C.warm, opacity: 0.9 * wash }} /></> : null}
        <Mark n={4} at={s[1] + 2.6} until={s[2]} r={[966, 772, 268, 40]} />
        <Mark n={4} at={s[2] + 0.5} until={c} r={[972, 624, 370, 58]} />
        {Math.round(sec * 30) >= Math.round(27.58 * 30) ? <div style={{ position: 'absolute', left: 30, top: 500, width: 620, height: 40, background: '#F4F4F4' }} /> : null}
        {sec >= s[5] + 2.2 ? <div style={{ position: 'absolute', left: 6, right: 0, top: 596, bottom: 0, background: C.white, borderTop: `2px solid ${C.green}`, opacity: t(s[5] + 2.2, 0.35), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, fontSize: 34, fontWeight: 600 }}><span style={{ marginRight: 14 }}>Gone? Try</span>{['.com', '.in', '.org'].map((e, i) => <Rise key={e} at={s[5] + 2.6 + i * 0.3} style={{ border: `2px solid ${C.line2}`, borderRadius: 16, padding: '16px 40px', fontSize: 40 }}>{e}</Rise>)}</div> : null}
        <Mark n={4} at={s[5] + 0.4} until={99} r={[186, 612, 222, 54]} />
      </Win>
      {sec > c && sec < back + 0.3 ? (
        <Layer from={c + 0.25} until={back - 0.25}>
          <div style={{ ...SOFT, left: 560, top: 380, width: 800, height: 380, opacity: t(c + 0.25, 0.5) }}><Layer until={claim} style={{ padding: '56px 70px', boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 26, ...title, fontSize: 52 }}><svg width="74" height="74" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><Draw d="M3 7h18v3.5a1.6 1.6 0 0 0 0 3.2V17H3v-3.3a1.6 1.6 0 0 0 0-3.2z" at={c + 0.4} stroke={C.ink} /><Draw d="M14.5 9.5l-5 5M9.7 9.8v.1M14.3 14.2v.1" at={c + 0.9} stroke={C.green} /></svg>Coupon code</div>
            <Rise at={s[3] + 1.2} style={{ marginTop: 44, fontSize: 38, fontWeight: 500 }}><Under at={s[3] + 1.7}>In the description</Under></Rise>
            <Rise at={s[3] + 2.6} style={{ marginTop: 30, fontSize: 32, color: C.text2 }}>For an extra discount</Rise>
          </Layer><Layer from={claim + 0.22} style={{ padding: '56px 70px', boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 26, ...title, fontSize: 48 }}><Tick at={claim + 0.5} size={56} />Claim your free domain</div>
            <Rise at={claim + 0.5} style={{ marginTop: 44, fontSize: 36, fontWeight: 500 }}>The choice is final</Rise>
            <Rise at={claim + 0.8} style={{ marginTop: 26, fontSize: 30, color: C.text2 }}>Check your profession’s rules on names</Rise>
          </Layer></div>
        </Layer>
      ) : null}
      <Layer from={0.1}><Note>{sec < c || sec > back ? 'Prices on 30 Dec 2026, they change' : sec > claim ? 'Illustration' : ''}</Note></Layer>
    </>
  );
};

export const S5: React.FC = () => {
  const s = ST(5), t = useT();
  const rows: [string, string, string, number][] = [['work', 'Your firm’s details', 'And an email the firm controls', 2.8], ['mail', 'Verify the email', 'Within 15 days', 0.9], ['calendar', 'Automatic renewal on', 'The name stays yours while you renew', 0.7]];
  return (
    <>
      <div style={{ ...SOFT, left: 460, top: 300, width: 1000, height: 600, overflow: 'hidden', opacity: t(0.05, 0.5) }}>
        {rows.map(([icon, a, b, d], i) => { const at = s[i], q = 0.35 + 0.65 * t(at - 0.1, 0.5); return (
          <div key={a} style={{ position: 'absolute', left: 0, right: 0, top: i * 200, height: 200, borderTop: i ? `1.5px solid ${C.line}` : 'none', display: 'flex', alignItems: 'center', gap: 40, padding: '0 60px', boxSizing: 'border-box', background: `rgba(217,240,233,${0.32 * t(at - 0.1, 0.5) * (i < 2 ? 1 - t(s[i + 1] - 0.2, 0.5) : 1)})` }}>
            <span style={{ opacity: q, display: 'flex' }}><Icon name={icon} size={76} draw={at - 0.05} /></span>
            <span style={{ opacity: q }}><span style={{ fontSize: 42, fontWeight: 600 }}>{a}</span><Rise at={at + d + 1.2} style={{ fontSize: 31, color: C.text2, marginTop: 10 }}>{b}</Rise></span>
            <span style={{ marginLeft: 'auto' }}><Tick at={at + d + 2.2} size={52} /></span>
          </div>); })}
      </div>
      <Head at={0.2}>Three things to do right away</Head>
      <Note>Illustration</Note>
    </>
  );
};
