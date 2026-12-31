// Claude Quick Write: ten drawn scenes in the calm channel look. Every time below is seconds in the scene's own voice.
import React from 'react';
import { Easing, Img, interpolate, staticFile } from 'remotion';
import { C, Cursor, clamp, inOut, mix, sans, serif, useT } from '../lib/ui';
import { Social } from '../lib/blocks';
import { Head, Icon, Layer, Note, Rise, SOFT, Tick, Under, usePose } from '../lib/soft';
import { AMBER, Bar, Hi, Key, LEN, Line, Mail, Mic, Panel, ST, Switch, T, Typed, Wave, Word, title, useSec } from './kit';

const WIN = { left: 150, top: 276, width: 1000, height: 630 };
const SIDE = 1210; // left edge of the side column, 560 wide
const DRAWN = 'Illustration, made-up client';
const FromHelp = () => <Note>Illustration</Note>;

/** 1. Hook: typing crawls, talking arrives; then the client who is waiting. */
export const S1: React.FC = () => {
  const s = ST(1).filter((_, i) => i !== 1), t = useT(), mail = s[1] - 0.45;
  const card = usePose([[0, 330, 330, 1260, 440, 20], [mail, WIN.left, WIN.top, WIN.width, WIN.height, 20, 0.6]]);
  const row: React.CSSProperties = { position: 'absolute', left: 60, right: 60, height: 150, display: 'flex', alignItems: 'center', gap: 40, fontSize: 34 };
  return (
    <>
      <div style={{ ...SOFT, ...card, overflow: 'hidden' }}>
        <Layer until={mail}>
          <div style={{ ...row, top: 50 }}><span style={{ width: 170, fontWeight: 600 }}>Typing</span><span style={{ whiteSpace: 'nowrap' }}><Typed from={0.1} to={13}>I’ll send you a draft in ten days.</Typed></span></div>
          <div style={{ position: 'absolute', left: 60, right: 60, top: 219, height: 1.5, background: C.line }} />
          <div style={{ ...row, top: 240 }}><span style={{ width: 170, fontWeight: 600, color: C.green }}>Talking</span><Wave from={0.1} to={2.1} /><span style={{ marginLeft: 'auto' }}><Tick at={2.2} size={48} /></span></div>
        </Layer>
        <Layer from={mail + 0.3}><Mail focus={t(s[1] + 2.1, 0.2)} notice={s[1] + 3.3} status={<Rise at={s[1] + 1.4}>No reply yet</Rise>}><Rise at={s[3]}><Mic at={s[3] + 0.1} size={92} /></Rise></Mail></Layer>
      </div>
      <Panel at={s[2] - 0.1} style={{ left: SIDE, top: 276, width: 560, height: 330, padding: '36px 40px' }}>
        <div style={title}>What you’d tell her</div>
        {['It’s about ₹48,600', 'A draft in ten days', 'Please send the invoices'].map((x, i) => <Rise key={x} at={s[2] + 0.35 + i * 0.3} style={{ marginTop: i ? 20 : 30, fontSize: 29, fontWeight: 500 }}>{x}</Rise>)}
      </Panel>
      <div style={{ position: 'absolute', left: SIDE, top: 664, width: 560, display: 'flex', justifyContent: 'space-between' }}>
        {['Say it', 'Check it', 'Send'].map((x, i) => { const on = t(s[3] + 0.75 + i * 0.65, 0.35); return <Rise key={x} at={s[3] - 0.1}><div style={{ width: 174, height: 92, borderRadius: 16, border: `2px solid ${on > 0.5 ? C.green : C.line2}`, background: on > 0.5 ? C.white : 'transparent', display: 'grid', placeItems: 'center', fontFamily: sans, fontSize: 29, fontWeight: 600, color: on > 0.5 ? C.ink : '#9DA296' }}>{x}</div></Rise>; })}
      </div>
      <Head at={-9} until={mail - 0.05}>We talk <Under at={0.7}>faster</Under> than we type</Head>
      <Head at={mail + 0.4} until={s[2] - 0.25}>A client is waiting</Head>
      <Head at={s[2] + 0.1}>You already have the answer</Head>
      <Note>{DRAWN}</Note>
    </>
  );
};

/** 2. What it is: a feature of the Claude app; a key, your voice, words at the cursor; and it can rewrite. */
export const S2: React.FC = () => {
  const s = ST(2), t = useT(), sec = useSec(), go = s[1] - 0.35, down = t(s[1] + 0.25, 0.25) * (1 - t(s[1] + 2.5, 0.25)) + t(s[2] + 0.1, 0.2) * (1 - t(s[2] + 0.9, 0.2)), wire = t(s[1] + 1.9, 0.8, inOut);
  const box = usePose([[0, 510, 276, 900, 330, 20], [go, 860, 330, 880, 400, 20, 0.85]]);
  const first = 'Send the papers. I need them.', second = 'Could you please send the papers?';
  return (
    <>
      <div style={{ ...SOFT, ...box, overflow: 'hidden' }}>
        <Layer until={go}>
          <Bar>Claude</Bar>
          <div style={{ position: 'absolute', left: 70, right: 70, top: 104 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}><div style={{ background: C.warm, border: `1.5px solid ${C.line}`, borderRadius: 18, padding: '18px 26px', fontSize: 30, whiteSpace: 'nowrap' }}><Typed from={-0.3} to={1.3}>What does this notice mean?</Typed></div></div>
            <div style={{ marginTop: 34, fontSize: 32, lineHeight: 1.45 }}><Typed from={1.5} to={3.3} caret={false}>It asks you to explain a difference of ₹48,600.</Typed></div>
          </div>
        </Layer>
        <Layer from={go + 0.3}>
          <Bar>Any app</Bar>
          <div style={{ position: 'absolute', left: 56, right: 56, top: 130, fontSize: 40, lineHeight: 1.5 }}>
            {sec < s[2] + 1.0 ? <Hi at={s[2] + 0.1} dur={0.5}>{sec < s[1] + 2.7 ? <span style={{ borderLeft: `3px solid ${C.green}` }}>&nbsp;</span> : <Typed from={s[1] + 2.7} to={s[1] + 4.6}>{first}</Typed>}</Hi> : <Line at={s[2] + 1.4}><Typed from={s[2] + 1.0} to={s[2] + 1.4} caret={false}>{second}</Typed></Line>}
          </div>
        </Layer>
      </div>
      <Layer until={go}><Rise at={3.5} style={{ ...SOFT, left: 510, top: 660, width: 900, height: 170, borderColor: C.green, display: 'flex', alignItems: 'center', gap: 30, padding: '0 44px' }}>
        <Mic at={3.9} size={84} /><div><div style={{ fontSize: 40, fontWeight: 600 }}><Under at={5.0}>Quick write</Under></div><Rise at={4.4} style={{ marginTop: 14, fontSize: 27, color: C.mute }}>A feature you turn on in Settings</Rise></div>
      </Rise></Layer>
      <Layer from={go + 0.35}>
        <div style={{ position: 'absolute', left: 230, top: 430 }}><Key down={down} w={300} h={150} size={34}>{sec < s[2] ? 'Hold a key' : 'Hold two keys'}</Key></div>
        <div style={{ position: 'absolute', left: 262, top: 640 }}><Layer until={s[2] - 0.1}><Wave from={s[1] + 0.9} to={s[1] + 2.4} n={18} w={236} h={54} /></Layer></div>
        <Rise at={s[2] + 0.15} style={{ position: 'absolute', left: 230, top: 630, width: 300, textAlign: 'center', fontFamily: sans, fontSize: 29, fontWeight: 500, color: C.ink }}>“Make it polite”</Rise>
        <div style={{ position: 'absolute', left: 560, top: 507, width: 270 * wire, height: 3, borderRadius: 2, background: C.green }} />
      </Layer>
      <div style={{ position: 'absolute', left: 860, top: 774, width: 880, display: 'flex', gap: 20 }}>{['Email', 'Document', 'Notes'].map((x, i) => <Rise key={x} at={s[1] + 5.7 + i * 0.3}><div style={{ padding: '15px 32px', borderRadius: 40, border: `1.5px solid ${C.line2}`, background: C.white, fontFamily: sans, fontSize: 27, fontWeight: 500, color: C.ink }}>{x}</div></Rise>)}</div>
      <Head at={0.2} until={go - 0.05}>Quick write, inside the Claude app</Head>
      <Head at={go + 0.4} until={s[2] - 0.2}>Hold a key, and talk</Head>
      <Head at={s[2] + 0.1}>Or ask it to rewrite</Head>
      <FromHelp />
    </>
  );
};

const Body: React.FC<{ children: React.ReactNode }> = ({ children }) => <>{T.open} {children}</>;

/** 7. The card to keep. */
export const S7: React.FC = () => {
  const s = ST(7), t = useT(), all = t(s[1] + 0.15, 0.25) * (1 - t(s[2], 0.25)), cols = [80, 600, 1050];
  const rows: [string, string, string][] = [['Type what I say', 'Right Command', 'Right Ctrl'], ['Do what I ask', 'Right Command + Right Option', 'Right Ctrl + Right Shift'], ['Do what I type', 'Right Option', 'Right Alt']];
  return (
    <>
      <div style={{ ...SOFT, left: 160, top: 276, width: 1600, height: 600 }}>
        {['', 'Mac', 'Windows'].map((x, i) => <div key={i} style={{ position: 'absolute', left: cols[i] + (i === 2 ? 40 : 0), top: 40, fontSize: 28, fontWeight: 600, color: C.mute }}>{x}</div>)}
        {rows.map((r, i) => (
          <Rise key={r[0]} at={-9} style={{ position: 'absolute', left: 0, right: 0, top: 100 + i * 160, height: 160 }}>
            <div style={{ position: 'absolute', left: 60, right: 60, top: 0, height: 1.5, background: C.line }} />
            <div style={{ position: 'absolute', left: cols[0], top: 54, fontSize: 36, fontWeight: 600 }}>{r[0]}</div>
            {[r[1], r[2]].map((k, j) => { const ks = k.split(' + '); return <div key={k} style={{ position: 'absolute', left: cols[j + 1] + (j ? 40 : 0), top: 40, display: 'flex', alignItems: 'center', gap: 10, fontSize: 28, color: C.mute }}>{ks.map((x, m) => <React.Fragment key={x}>{m ? '+' : null}<Key down={Math.min(1, all + t(1.1 + i * 0.75, 0.2) * (1 - t(1.65 + i * 0.75, 0.2)))} w={ks.length > 1 ? (j ? 190 : 206) : 230} h={76} size={22}>{x}</Key></React.Fragment>)}</div>; })}
          </Rise>
        ))}
      </div>
      <Head at={0.05} until={s[1] - 0.15}>Three jobs, three shortcuts</Head>
      <Head at={s[1] + 0.05} until={s[2] - 0.2}><Under at={s[1] + 0.15}>Hold</Under> the keys down</Head>
      <Head at={s[2] + 0.12}>Change them in <Under at={s[2] + 0.7}>Settings</Under></Head>
      <FromHelp />
    </>
  );
};

/** 8. The final read. */
export const S8: React.FC = () => {
  const s = ST(8), t = useT(), hit = [s[1] + 1.85, s[1] + 2.95, s[1] + 6.1], read = [1.7, 2.8, 3.9].reduce((n, a) => n + t(a, 0.4, inOut), 0);
  const list: [string, string, number][] = [['Name', 'Meera', 2.7], ['Amount', '₹48,600', 3.35], ['Date', 'Ten days', 4.1]];
  return (
    <>
      <div style={{ ...SOFT, left: 150, top: 276, width: 1000, height: 630, padding: '44px 56px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 46, right: 40, top: 92 + 52.5 * read, height: 52, borderRadius: 10, background: C.warm, border: `1.5px solid ${C.line}`, boxSizing: 'border-box', opacity: t(0.6, 0.3) * (1 - t(5.2, 0.4)) }} />
        <div style={{ position: 'relative', fontSize: 25, color: C.mute }}>Your reply</div>
        <div style={{ position: 'relative', marginTop: 18, fontSize: 35, lineHeight: 1.5 }}>Hello <Hi at={hit[0]}>Meera</Hi>, I’ve read your GST notice. It asks about <Hi at={hit[1]} dur={1.8}>₹48,600</Hi>. I’ll send you a draft in <Hi at={hit[2]}>ten days</Hi>. {T.polite} {T.close}</div>
        <div style={{ position: 'absolute', right: 44, bottom: 36, padding: '14px 42px', borderRadius: 12, background: '#E4E5DD', color: C.mute, fontSize: 27, fontWeight: 600 }}>Send</div>
      </div>
      <Panel at={0.5} style={{ left: SIDE, top: 326, width: 560, height: 440, padding: '40px 44px' }}>
        <div style={title}>Read these first</div>
        {list.map(([k, v, a], i) => <Word key={k} at={0.7} on={a} style={{ marginTop: i ? 30 : 40, fontSize: 32 }}><span style={{ width: 150 }}>{k}</span><Rise at={hit[i]} style={{ fontWeight: 600 }}>{v}</Rise><Tick at={hit[i] + 0.2} size={40} style={{ position: 'absolute', right: 0 }} /></Word>)}
      </Panel>
      <Head at={0.2} until={4.5}>Before you send</Head>
      <Head at={4.85}>Claude can get things <Under at={5.9}>wrong</Under></Head>
      <Note>{DRAWN}</Note>
    </>
  );
};

/** 9. What it hears and keeps. */
export const S9: React.FC = () => {
  const s = ST(9), t = useT(), near = s[0] + 3.6, soft = t(near, 0.6);
  const rows: [string, number, boolean?][] = [['Listens only while the key is down', 0.6], ['Can pick up people nearby', near], ['Your words and selected text go to Claude', s[1] + 0.4], ['The sound isn’t stored', s[1] + 4.9], ['Requests and tidied text are saved in a list', s[2] + 0.9], ['Delete it in Settings, under Privacy', s[3] + 0.4], ['A record stays for a while', s[3] + 2.0]];
  return (
    <>
      <div style={{ ...SOFT, left: 150, top: 276, width: 640, height: 630, overflow: 'hidden' }}>
        <Layer until={s[1] - 0.15}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 64, display: 'grid', placeItems: 'center' }}><Mic at={0.3} size={190} /></div>
        <div style={{ position: 'absolute', left: 170, top: 300 }}><Key down={t(0.5, 0.25) * (1 - t(s[1] - 0.2, 0.25))} w={300} h={110}>Right Command</Key></div>
        <div style={{ position: 'absolute', left: 60, top: 480, width: 230 }}><Wave from={0.8} to={3.4} n={14} w={220} h={56} /><div style={{ marginTop: 10, fontSize: 26, fontWeight: 500 }}>You</div></div>
        <div style={{ position: 'absolute', right: 60, top: 480, width: 230, opacity: 0.55 * soft }}><Wave from={near} to={near + 1.6} n={14} w={220} h={36} /><div style={{ marginTop: 30, fontSize: 26, fontWeight: 500 }}>Someone nearby</div></div>
        </Layer>
        <Layer from={s[1] + 0.05} until={s[2] + 0.75}>
          {([['Your words', 60, 0.1], ['Selected text', 340, 1.6]] as const).map(([x, l, a]) => <React.Fragment key={x}>
            <Rise at={s[1] + a} style={{ position: 'absolute', left: l, top: 70, width: 240, height: 100, borderRadius: 16, border: `1.5px solid ${C.line2}`, display: 'grid', placeItems: 'center', fontSize: 28, fontWeight: 600 }}>{x}</Rise>
            <div style={{ position: 'absolute', left: l + 118, top: 186, width: 3, height: 108 * t(s[1] + a + 0.9, 0.9, inOut), borderRadius: 2, background: C.green }} />
          </React.Fragment>)}
          <Rise at={s[1] + 0.3} style={{ position: 'absolute', left: 60, top: 306, width: 520, height: 110, borderRadius: 16, border: `2px solid ${C.green}`, background: '#F3FBF8', display: 'grid', placeItems: 'center', fontSize: 34, fontWeight: 600 }}>Claude</Rise>
          <Rise at={s[1] + 4.6} style={{ position: 'absolute', left: 60, top: 474, width: 520, height: 96, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: C.mute, fontSize: 28 }}><span style={{ position: 'relative' }}>The sound<span style={{ position: 'absolute', left: -4, top: '52%', height: 3, width: `${106 * t(s[1] + 5.2, 0.5, inOut)}%`, background: C.ink }} /></span><Wave from={-2} to={-1} n={18} w={300} h={50} /></Rise>
        </Layer>
        <Layer from={s[2] + 1.05}>
          <Rise at={-9} until={s[3] + 0.75} style={{ position: 'absolute', left: 60, top: 58, ...title }}>Saved list</Rise>
          <Rise at={s[3] + 1.1} style={{ position: 'absolute', left: 60, top: 58, ...title }}>Kept by Claude</Rise>
          {['Request', 'Tidied text', 'Request'].map((x, i) => { const up = s[2] + [1.25, 2.55, 3.1][i], gone = t(s[3] + 0.4 + i * 0.2, 0.4, inOut); return <Rise key={i} at={up} style={{ position: 'absolute', left: 60, top: 136 + i * 104, width: 520, height: 86 }}><div style={{ height: 86, boxSizing: 'border-box', borderRadius: 14, border: `1.5px solid ${C.line2}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', fontSize: 28, fontWeight: 500, opacity: 1 - gone, transform: `translateX(${-60 * gone}px)` }}><span style={{ width: 160 }}>{x}</span><span style={{ height: 12, borderRadius: 6, background: C.line, width: (i === 1 ? 260 : 200) * t(up + 0.3, 0.7, inOut) }} /></div></Rise>; })}
          <Rise at={s[3] + 1.2} style={{ position: 'absolute', left: 60, top: 136, width: 520, height: 86, boxSizing: 'border-box', borderRadius: 14, background: C.warm, border: `1.5px solid ${C.line2}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', fontSize: 28, fontWeight: 600 }}><span style={{ width: 160 }}>Record</span><span style={{ height: 12, borderRadius: 6, background: C.line2, width: 260 * t(s[3] + 1.6, 0.9, inOut) }} /></Rise>
        </Layer>
      </div>
      <Panel at={0.15} style={{ left: 840, top: 276, width: 930, height: 630, padding: '34px 48px' }}>
        {rows.map(([x, a], i) => <Word key={x} at={0.4} on={a} style={{ marginTop: i ? 21 : 0, fontSize: 30 }}><span style={{ width: 12, height: 12, borderRadius: 6, background: C.green }} />{x}</Word>)}
        <div style={{ position: 'absolute', left: 34, right: 34, bottom: 30, height: 96, borderRadius: 16, border: `2px solid ${AMBER}`, background: '#FDF8EC', opacity: t(s[4] - 0.1, 0.5), display: 'flex', alignItems: 'center', padding: '0 28px', fontSize: 30, fontWeight: 600, justifyContent: 'space-between' }}>Client information: your firm’s rules<span style={{ fontSize: 22, background: AMBER, color: C.ink, borderRadius: 20, padding: '6px 16px' }}>Check this</span></div>
      </Panel>
      <Head at={0.2} until={s[1] - 0.2}>What it hears</Head>
      <Head at={s[1] + 0.1} until={s[2] - 0.2}>What goes to Claude</Head>
      <Head at={s[2] + 0.1} until={s[4] - 0.2}>What it keeps</Head>
      <Head at={s[4] + 0.1}>Follow your firm’s rules</Head>
      <FromHelp />
    </>
  );
};

/** 10. Sent, what to try next, end card. */
export const S10: React.FC = () => {
  const s = ST(10), t = useT(), sec = useSec(), sent = 1.35, next = s[2] - 0.3, end = s[3] - 0.45;
  const out = interpolate(sec, [end, end + 0.35], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }), card = t(end + 0.35, 0.8);
  return (
    <>
      {out < 1 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 + 0.3 * out})` }}>
          <Layer until={next}>
            <div style={{ ...SOFT, ...WIN, overflow: 'hidden' }}><Mail sent={t(sent + 0.25, 0.25)} ready={t(0.1, 0.2)} press={t(sent - 0.1, 0.1) - t(sent + 0.05, 0.15)} status={sec < sent + 0.3 ? 'No reply yet' : <Rise at={sent + 0.3} style={{ color: C.green, fontWeight: 600, display: 'flex', gap: 10, alignItems: 'center' }}><Tick at={sent + 0.3} size={28} />Reply sent</Rise>}><Body>{T.polite} {T.close}</Body></Mail></div>
            <Panel at={s[1] - 0.05} style={{ left: SIDE, top: 326, width: 560, height: 340, padding: '38px 40px' }}>
              <div style={title}>What you’d tell her</div>
              {['It’s about ₹48,600', 'A draft in ten days', 'Please send the invoices'].map((x, i) => <div key={x} style={{ marginTop: i ? 20 : 30, fontSize: 29, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>{x}<Tick at={s[1] + 3.3 + i * 0.35} size={34} /></div>)}
            </Panel>
            <Cursor x={mix(760, 1030, t(0.1, 0.9, inOut))} y={mix(780, 836, t(0.1, 0.9, inOut))} press={t(sent - 0.1, 0.1) - t(sent + 0.05, 0.15)} size={50} />
          </Layer>
          {([['File note', 'pen', 420, 1.6], ['Payment reminder', 'mail', 1000, 2.4]] as const).map(([x, icon, l, a], i) => { const p = t(next + 0.35 + i * 0.15, 0.6); return (
            <div key={x} style={{ ...SOFT, left: l, top: 310 + (1 - p) * 30, width: 500, height: 520, opacity: p, padding: '48px 50px' }}>
              <Icon name={icon} size={76} draw={next + 0.5 + i * 0.2} /><div style={{ ...title, marginTop: 28 }}><Under at={s[2] + a}>{x}</Under></div>
              {[1, 0.86, 0.6].map((w, k) => <div key={k} style={{ marginTop: k ? 24 : 44, height: 14, borderRadius: 7, background: '#E9E9E2', width: `${100 * w * t(s[2] + a + k * 0.25, 0.7, inOut)}%` }} />)}
            </div>
          ); })}
          <Head at={0.05} until={s[1] - 0.2}>Now send it</Head>
          <Head at={s[1] + 0.1} until={next - 0.05}>Meera has <Under at={s[1] + 3.4}>her answer</Under></Head>
          <Head at={next + 0.35}>Try it on these next</Head>
          <Note>{DRAWN}</Note>
        </div>
      ) : null}
      {card > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: card, transform: `scale(${0.86 + 0.14 * card})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, paddingBottom: 60, boxSizing: 'border-box' }}>
          <Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 460 }} />
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 56, color: C.ink }}>Follow GrowXQ for the next lesson</div>
          <Rise at={end + 0.8} style={{ fontFamily: sans, fontSize: 30, color: C.mute }}>Try it on a file note or a payment reminder</Rise>
          <div style={{ display: 'flex', gap: 52 }}>{(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => <Rise key={n} at={end + 1.0 + i * 0.25}><Social name={n} color={C.ink} size={62} /></Rise>)}</div>
        </div>
      ) : null}
    </>
  );
};
