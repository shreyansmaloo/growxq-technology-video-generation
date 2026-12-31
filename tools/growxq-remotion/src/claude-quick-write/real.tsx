// Scenes 3 to 6: the owner's real recording (30 Dec 2026), cut by bake-real.py. Drawn parts: key caps, headings, Meera's mail at the start, the Mac permissions card.
import React from 'react';
import { OffthreadVideo, Sequence, staticFile } from 'remotion';
import { C } from '../lib/ui';
import { Head, Layer, Note, Rise, SOFT, Tick, Under, usePose } from '../lib/soft';
import { AMBER, Key, LEN, Mail, Mic, Panel, ST, Switch, Wave, title, useSec } from './kit';
import { useT } from '../lib/ui';

const f = (s: number) => Math.round(s * 30);
const REAL = 'Real recording, sped up in places';
const Clip: React.FC<{ name: string; at: number; until: number }> = ({ name, at, until }) => (
  <Sequence from={f(at)} durationInFrames={Math.max(1, f(until) - f(at))} layout="none"><OffthreadVideo muted src={staticFile(`footage/${name}.mp4`)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} /></Sequence>
);
/** Claude's own box, taken from the bottom of the real screen and shown beside the note. w and h are its size on screen. */
const Pop: React.FC<{ name: string; at: number; until: number; w: number; h: number; r?: number; y?: number }> = ({ name, at, until, w, h, r = 43, y = 540 }) => {
  const t = useT(), sec = useSec(), k = 0.82, p = t(at, 0.2), q = t(until - 0.12, 0.12);
  if (sec < at - 0.01 || sec > until) return null;
  return <div style={{ position: 'absolute', left: 1425 - (w * k) / 2, top: y, width: w * k, height: h * k, borderRadius: r * k, overflow: 'hidden', boxShadow: '0 14px 40px rgba(11,11,12,0.16)', border: `1.5px solid ${C.line2}`, boxSizing: 'border-box', opacity: p * (1 - q), transform: `scale(${0.96 + 0.04 * p})`, background: C.white }}><Clip name={name} at={at} until={until + 0.1} /></div>;
};
/** Coloured line under real words. x, y, w in clip pixels. */
const Mark: React.FC<{ at: number; x: number; y: number; w: number; k: number; color?: string; until?: number }> = ({ at, x, y, w, k, color = C.green, until }) => {
  const t = useT(), p = t(at, 0.6) * (until === undefined ? 1 : 1 - t(until, 0.2));
  return <div style={{ position: 'absolute', left: x * k, top: y * k, width: w * k * (until === undefined ? p : t(at, 0.6)), height: 5, borderRadius: 3, background: color, opacity: p > 0 ? (until === undefined ? 1 : p) : 0 }} />;
};
const small: React.CSSProperties = { fontFamily: SOFT.fontFamily, fontSize: 25, color: C.mute };

/** 3. The owner's example, for real: the same words by ordinary voice typing, then by quick write. */
export const S3: React.FC = () => {
  const s = ST(3), L = LEN(3), t = useT(), k = 880 / 1122, split = s[2] - 0.6, h = 791 * k;
  const win = usePose([[0, 460, 276, 1000, 630, 20], [split - 0.1, 150, 276, 880, h, 16, 0.6]]);
  const down = t(s[4] + 0.75, 0.2) * (1 - t(s[5] + 1.45, 0.2));
  return (
    <>
      <div style={{ ...SOFT, ...win, overflow: 'hidden' }}>
        <Layer until={split - 0.1}><Mail notice={1.6} focus={t(s[1] + 0.2, 0.2)}><Rise at={s[1] + 0.5}><Mic at={s[1] + 0.6} size={92} /></Rise></Mail></Layer>
        <Layer from={split}><div style={{ position: 'absolute', left: 0, top: 0, width: 880, height: h }}><Clip name="a3" at={split} until={40} />
          <Mark at={s[3] + 1.6} x={553} y={308} w={430} k={k} color={AMBER} /><Mark at={s[3] + 2.1} x={10} y={376} w={184} k={k} color={AMBER} />
          <Mark at={s[5] + 2.5} x={611} y={580} w={212} k={k} /></div></Layer>
      </div>
      <Layer from={split + 0.2} until={s[4] - 0.2}>
        <div style={{ position: 'absolute', left: 1080, top: 330, width: 690, textAlign: 'center' }}>
          <div style={{ ...title, fontSize: 44 }}>Ordinary voice typing</div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, marginTop: 50 }}><Mic at={split + 0.3} size={92} /><Wave from={s[2] + 0.1} to={s[2] + L[2]} n={26} w={330} h={80} /></div>
          <Rise at={s[3] + 1.6} style={{ marginTop: 56, fontFamily: SOFT.fontFamily, fontSize: 32, fontWeight: 500 }}>It kept every word</Rise>
        </div>
      </Layer>
      <Layer from={s[4] + 0.05}>
        <div style={{ position: 'absolute', left: 1080, top: 300, width: 690, display: 'grid', justifyItems: 'center', gap: 22 }}>
          <div style={{ ...title, fontSize: 44 }}>Quick write</div><Key down={down} w={320} h={112}>Right Command</Key><div style={small}>Hold it while you talk</div>
        </div>
      </Layer>
      <Pop name="p3mic" at={s[4] + 1.15} until={s[4] + 2.2} w={80} h={80} r={40} y={590} />
      <Pop name="p3say" at={s[4] + 2.25} until={s[5] + 1.75} w={786} h={80} r={40} y={590} />
      <Pop name="p3done" at={s[5] + 2.2} until={40} w={410} h={64} r={32} y={590} />
      <Rise at={s[5] + 3.0} style={{ position: 'absolute', left: 1080, width: 690, top: 720, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', fontFamily: SOFT.fontFamily, fontSize: 32, fontWeight: 500, color: C.green }}><Tick at={s[5] + 3.0} size={40} />Only 10 days</Rise>
      <Head at={0.2} until={s[1] - 0.3}>Our client, Meera</Head>
      <Head at={s[1] + 0.05} until={s[3] - 0.25}>Change your mind halfway</Head>
      <Head at={s[3] + 0.1} until={s[5] - 0.25}>Same words, two results</Head>
      <Head at={s[5] + 0.1}>Only <Under at={s[5] + 2.4}>ten days</Under> goes in</Head>
      <Layer until={split - 0.1}><Note>Illustration, made-up client</Note></Layer><Layer from={split + 0.1}><Note>{REAL}</Note></Layer>
    </>
  );
};

/** Made-up text over the places bake-full.py painted out. Positions are pixels in the real 2560 x 1428 window. */
const CHATS = ['GST notice reply', 'Board minutes summary', 'TDS rates checklist', 'Client onboarding email', 'Lease agreement points', 'Audit file note', 'Invoice reminder draft'];
const Fake: React.FC<{ x: number; y: number; size?: number; color?: string; children: React.ReactNode }> = ({ x, y, size = 28.5, color = '#141413', children }) => (
  <div style={{ position: 'absolute', left: x, top: y - 24, height: 48, lineHeight: '48px', fontFamily: SOFT.fontFamily, fontSize: size, color, whiteSpace: 'nowrap' }}>{children}</div>
);
const Me: React.FC<{ dim?: boolean }> = ({ dim }) => <><div style={{ position: 'absolute', left: 32, top: 1364, width: 40, height: 40, borderRadius: 20, background: dim ? '#125A42' : '#0BA272', color: dim ? '#9A9A9A' : '#FFFFFF', fontFamily: SOFT.fontFamily, fontSize: 20, display: 'grid', placeItems: 'center' }}>G</div><Fake x={88} y={1380} color={dim ? '#0C0C0B' : undefined}>GrowXQ Learner</Fake></>;
const Chats: React.FC<{ dim?: boolean }> = ({ dim }) => <div style={{ position: 'absolute', left: 0, top: 0, width: dim ? 254 : 480, height: 1330, overflow: 'hidden' }}>{CHATS.map((c, i) => <Fake key={c} x={36} y={885 + i * 68} color={dim ? '#0C0C0B' : undefined}>{c}</Fake>)}</div>;
/** One stretch of the real window. It cuts straight to the next one, as the app does. */
const Win: React.FC<{ name: string; at: number; until: number; children?: React.ReactNode }> = ({ name, at, until, children }) => {
  const sec = useSec();
  return sec >= at - 0.01 && sec < until - 0.01 ? <div style={{ position: 'absolute', inset: 0 }}><Clip name={name} at={at} until={until} />{children}</div> : null;
};

/** 4. Turn it on: the whole Claude window, large, with a slow move closer where the text is small (owner, 2026-12-30). */
export const S4: React.FC = () => {
  const s = ST(4), t = useT(), W = 1500, H = 836, menu = 2.4, find = 5.4, page = 8.35, notice = 10.75, perm = s[4] - 0.15;
  const look = (at: number, cx: number, cy: number, z: number, d = 0.9): [number, number, number, number, number, number, number] => {
    const w = W * z, h = H * z; return [at, Math.min(0, Math.max(W - w, W / 2 - (cx / 2560) * w)), Math.min(0, Math.max(H - h, H / 2 - (cy / 1428) * h)), w, h, 0, d];
  };
  const cam = usePose([look(0, 1280, 714, 1), look(1.7, 0, 1428, 1.2), look(find - 0.4, 1280, 714, 1, 0.8), look(find + 0.4, 1280, 714, 1.14, 1.1)]);
  const k = (cam.width as number) / 2560, key = s[5] + 1.5;
  return (
    <>
      <div style={{ ...SOFT, left: (1920 - W) / 2, top: 104, width: W, height: H, borderRadius: 18, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: cam.left, top: cam.top, width: 2560, height: 1428, transform: `scale(${k})`, transformOrigin: '0 0' }}>
          <Win name="h4" at={0} until={menu}><Chats /><Me /></Win>
          <Win name="m4" at={menu} until={find}><Fake x={48} y={821} color="#5F5E5B">learner@example.com</Fake><Me /></Win>
          <Win name="s4" at={find} until={page}><Chats dim /><Me dim />
            <div style={{ position: 'absolute', left: 2170, top: 284, width: 80, height: 80, borderRadius: 40, background: '#0BA272', color: '#FFFFFF', fontFamily: SOFT.fontFamily, fontSize: 30, display: 'grid', placeItems: 'center' }}>G</div>
            <Fake x={1826} y={443}>GrowXQ Learner</Fake><Fake x={1826} y={549}>GrowXQ Learner</Fake><Fake x={1990} y={847} color="#5F5E5B">example-only</Fake></Win>
          <Win name="t4" at={page} until={notice}><Chats dim /><Me dim /><Fake x={1352} y={300} color="#1F4E9E">/Users/learner/Claude</Fake></Win>
          <Win name="n4" at={notice} until={perm}><Chats dim /><Me dim /></Win>
          <Win name="u4" at={perm} until={60}><Chats dim /><Me dim /><Fake x={1352} y={300} color="#1F4E9E">/Users/learner/Claude</Fake>
            <Mark at={s[4] + 1.5} x={728} y={942} w={258} k={1} /><Mark at={s[4] + 2.3} x={1890} y={902} w={166} k={1} />
            <div style={{ position: 'absolute', left: 1700, top: 1108, width: 556, height: 66, borderRadius: 14, border: `5px solid ${C.green}`, boxSizing: 'border-box', opacity: t(key, 0.3) }} /></Win>
        </div>
        <Panel at={s[5] + 0.9} style={{ left: 66, top: H - 330, width: 300, height: 260, display: 'grid', placeItems: 'center' }}>
          <div style={{ display: 'grid', justifyItems: 'center', gap: 20 }}><Key down={t(s[5] + 1.9, 0.25)} w={250} h={100} size={27}>Right Command</Key><div style={small}>On Windows: Right Ctrl</div><Wave from={s[5] + 3.9} to={s[5] + 5.2} n={20} w={240} h={36} /></div>
        </Panel>
      </div>
      <Note>Real recording, names changed</Note>
    </>
  );
};

const KB = 900 / 1232;
const Note2: React.FC<{ clip: string; children?: React.ReactNode }> = ({ clip, children }) => <div style={{ ...SOFT, left: 150, top: 276, width: 900, height: 835 * KB, borderRadius: 16, overflow: 'hidden' }}><Clip name={clip} at={0} until={60} />{children}</div>;

const BoldCard: React.FC<{ arrow: number; plain: number }> = ({ arrow, plain }) => (
  <div style={{ position: 'absolute', left: 1145, top: 326, width: 560, height: 400, padding: '38px 40px', ...SOFT }}>
    <div style={title}>Bold and links drop out</div>
    <div style={{ marginTop: 44, fontSize: 34 }}>Send <b style={{ fontWeight: 600 }}>all invoices</b> <span style={{ color: C.green, textDecoration: 'underline' }}>here</span></div>
    <svg width="40" height="58" viewBox="0 0 24 34" fill="none" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 16, opacity: arrow }}><path d="M12 3v26M5 22l7 7 7-7" /></svg>
    <Rise at={plain} style={{ marginTop: 14, fontSize: 34 }}>Send all invoices here</Rise>
  </div>
);

/** 5. Highlight the blunt line, hold both keys, ask, check, Replace. */
export const S5: React.FC = () => {
  const s = ST(5), t = useT(), last = s[4] - 0.1, down = t(s[1] + 1.7, 0.25) * (1 - t(s[2] + 2.5, 0.2));
  return (
    <>
      <Note2 clip="b5"><Mark at={2.9} until={5.5} x={11} y={708} w={1165} k={KB} color={AMBER} /></Note2>
      <Layer from={s[1] + 0.3} until={last}>
        <div style={{ position: 'absolute', left: 1080, top: 326, width: 690, display: 'grid', justifyItems: 'center', gap: 22 }}>
          <div style={{ display: 'flex', gap: 24 }}><Key down={down} w={270} h={112} size={29}>Right Command</Key><Key down={down} w={270} h={112} size={29}>Right Option</Key></div><div style={small}>Windows: Right Ctrl + Right Shift</div>
        </div>
      </Layer>
      <Pop name="p5ask" at={8.2} until={12.45} w={786} h={80} r={40} />
      <Pop name="p5new" at={12.6} until={16.55} w={826} h={140} r={38} />
      <Pop name="p5done" at={16.7} until={last} w={446} h={74} r={37} />
      <Layer from={last + 0.25}><BoldCard arrow={t(s[4] + 1.6, 0.4)} plain={s[4] + 1.9} /></Layer>
      <Head at={0.2} until={s[1] - 0.2}>This line sounds blunt</Head>
      <Head at={s[1] + 0.1} until={s[3] - 0.25}>Highlight it, and ask</Head>
      <Head at={s[3] + 0.1} until={last - 0.05}>Check it, then Replace</Head>
      <Head at={last + 0.3}>Add bold and links again</Head>
      <Layer until={last}><Note>{REAL}</Note></Layer><Layer from={last + 0.25}><Note>Left: real recording. Right: illustration</Note></Layer>
    </>
  );
};

/** 6. The same thing without a voice. */
export const S6: React.FC = () => {
  const s = ST(6), t = useT(), down = t(s[1] + 0.8, 0.25) * (1 - t(s[1] + 2.6, 0.25));
  return (
    <>
      <Note2 clip="b6" />
      <Layer until={0.02}><BoldCard arrow={1} plain={-9} /></Layer>
      <Layer from={0.2} until={s[1] - 0.1}><div style={{ position: 'absolute', left: 1340, top: 400 }}><Mic size={170} color={C.mute} off={0.6} /></div></Layer>
      <Layer from={s[1] + 0.1} until={s[3] - 0.25}>
        <div style={{ position: 'absolute', left: 1080, top: 326, width: 690, display: 'grid', justifyItems: 'center', gap: 22 }}><Key down={down} w={300} h={112}>Right Option</Key><div style={small}>Windows: Right Alt</div></div>
      </Layer>
      <Pop name="p6empty" at={2.95} until={5.65} w={786} h={80} r={40} />
      <Pop name="p6type" at={5.7} until={s[3] - 0.1} w={786} h={80} r={40} />
      <Pop name="p6ask" at={s[3] + 0.05} until={s[4] - 1.1} w={824} h={358} r={42} y={420} />
      <Pop name="p6work" at={s[4] - 1.05} until={s[4] + 0.05} w={786} h={80} r={40} y={600} />
      <Pop name="p6new" at={s[4] + 0.1} until={16.38} w={826} h={220} r={38} y={484} />
      <Pop name="p6done" at={16.5} until={60} w={376} h={64} r={32} y={600} />
      <Head at={-9} until={0.02}>Add bold and links again</Head>
      <Head at={0.35} until={s[1] - 0.1}>Can’t talk out loud?</Head>
      <Head at={s[1] + 0.2} until={s[3] - 0.2}>Type your request</Head>
      <Head at={s[3] + 0.1} until={s[4] - 0.25}>It asks before it reads</Head>
      <Head at={s[4] + 0.1}>Not a word spoken</Head>
      <Layer until={0.02}><Note>Left: real recording. Right: illustration</Note></Layer><Layer from={0.2}><Note>{REAL}</Note></Layer>
    </>
  );
};
