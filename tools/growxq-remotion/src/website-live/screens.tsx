// Real recordings in one rounded window. Shots (several takes per scene) are baked to 1x by bake.py; the cursor is redrawn from the logs.
import React from 'react';
import { OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import shots from './shots.json';
import t0 from '../../public-website-live/footage/s4-plans.cursor.json';
import t1 from '../../public-website-live/footage/s4-domain.cursor.json';
import t2 from '../../public-website-live/footage/s6-lovable.cursor.json';
import t3 from '../../public-website-live/footage/s6-github.cursor.json';
import t4 from '../../public-website-live/footage/s7-upload.cursor.json';
import t5 from '../../public-website-live/footage/s8-form.cursor.json';
import t6 from '../../public-website-live/footage/s9-connect.cursor.json';
import t7 from '../../public-website-live/footage/s10-site.cursor.json';
import { C, Cursor, clamp, sans, useT } from '../lib/ui';
import { SOFT } from '../lib/soft';

type Ev = { t: number; x: number; y: number; e: string };
type Shot = { take: string; from: number; to: number; at: number; dur: number; view: number[]; cs?: number; hide?: number; lag?: number };
const TRACK: Record<string, Ev[]> = { 's4-plans': t0.events, 's4-domain': t1.events, 's6-lovable': t2.events, 's6-github': t3.events, 's7-upload': t4.events, 's8-form': t5.events, 's9-connect': t6.events, 's10-site': t7.events };
const SHOTS = shots as unknown as Record<string, Shot[]>;
export const WIN = { x: 180, y: 140, w: 1560, h: 788 };

const pos = (ev: Ev[], t: number): [number, number] => {
  let a = ev[0];
  for (const e of ev) {
    if (e.t > t) { const k = Math.max(0, (t - a.t) / Math.max(0.001, e.t - a.t)); return [a.x + (e.x - a.x) * k, a.y + (e.y - a.y) * k]; }
    a = e;
  }
  return [a.x, a.y];
};

const Pointer: React.FC<{ s: Shot; sec: number }> = ({ s, sec }) => {
  const rate = (s.to - s.from) / s.dur, t = s.from + (s.lag ?? 0) + (sec - s.at) * rate, k = WIN.w / s.view[2], cs = s.cs ?? 1, tr = TRACK[s.take];
  const px = (x: number, y: number) => [(x * cs - s.view[0]) * k, (y * cs - s.view[1]) * k];
  const down = tr.find((e) => e.e === 'down' && e.t >= s.from + (s.lag ?? 0) && t >= e.t && t - e.t < 0.45 * rate);
  const age = down ? (t - down.t) / (0.45 * rate) : 1;
  const [x, y] = px(...pos(tr, t));
  const [cx, cy] = down ? px(down.x, down.y) : [0, 0];
  return (
    <>
      {down ? <div style={{ position: 'absolute', left: cx - 55 * age, top: cy - 55 * age, width: 110 * age, height: 110 * age, borderRadius: '50%', border: `3px solid ${C.green}`, opacity: 1 - age }} /> : null}
      <Cursor x={x} y={y} size={46} press={down && age < 0.4 ? 1 : 0} />
    </>
  );
};

/** The window with a scene's recording. Off the screen before its first shot and during each `gone` [from, to] (scene seconds). Children are drawn inside, in window pixels. */
export const Win: React.FC<{ n: number; gone?: [number, number][]; children?: React.ReactNode }> = ({ n, gone = [], children }) => {
  const sec = useCurrentFrame() / 30, list = SHOTS[`scene${n}`], first = list[0].at;
  const s = [...list].reverse().find((q) => Math.floor(sec * 30 + 1e-6) >= Math.round(q.at * 30)) ?? list[0];
  const all: [number, number][] = first > 0 ? [[-9, first], ...gone] : gone;
  const o = all.reduce((v, [a, b]) => v * (sec < a + 0.3 ? 1 - interpolate(sec, [a, a + 0.3], [0, 1], clamp) : interpolate(sec, [b - 0.05, b + 0.35], [0, 1], clamp)), 1);
  if (o <= 0) return null;
  // one very slow push-in per view, so a held screen is never a still picture
  const same = (q: (typeof list)[number]) => String(q.view) === String(s.view); let i0 = list.indexOf(s), i1 = i0;
  while (i0 > 0 && same(list[i0 - 1])) i0--; while (i1 < list.length - 1 && same(list[i1 + 1])) i1++;
  const push = 1 + 0.03 * interpolate(sec, [list[i0].at, Math.max(list[i0].at + 4, list[i1].at + list[i1].dur)], [0, 1], clamp);
  return (
    <div style={{ ...SOFT, left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden', boxSizing: 'content-box', opacity: o }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${push})` }}>
      <Sequence from={Math.round(first * 30)} layout="none"><OffthreadVideo muted src={staticFile(`footage/scene${n}.mp4`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} /></Sequence>
      {children}
      {s.hide ? null : <Pointer s={s} sec={sec} />}
      </div>
    </div>
  );
};

/** Green marker in recording pixels (x, y, w, h) of the shot on screen at second `at`; wipes on, leaves at `until`. */
export const Mark: React.FC<{ n: number; at: number; until: number; r: number[]; fill?: boolean }> = ({ n, at, until, r, fill = true }) => {
  const t = useT(), sec = useCurrentFrame() / 30;
  if (sec < at || Math.floor(sec * 30 + 1e-6) >= Math.round(until * 30)) return null; // whole frames, as the video shows them
  const s = [...SHOTS[`scene${n}`]].reverse().find((q) => at >= q.at - 0.01)!;
  const k = WIN.w / s.view[2];
  return <div style={{ position: 'absolute', left: (r[0] - s.view[0]) * k, top: (r[1] - s.view[1]) * k, width: r[2] * k * t(at, 0.45), height: r[3] * k, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.green}`, background: fill ? 'rgba(0,166,130,0.08)' : 'transparent' }} />;
};

/** Step pill in the header row, so it never covers the screen. */
export const Step: React.FC<{ n: number; children: React.ReactNode; at?: number; until?: number }> = ({ n, children, until = 999, at = 0 }) => {
  const p = useT()(at, 0.5);
  return (
    <div style={{ position: 'absolute', left: 300, top: 36, height: 50, display: 'flex', alignItems: 'center', gap: 14, color: C.ink, fontFamily: sans, fontWeight: 600, fontSize: 28, opacity: p * (1 - useT()(until, 0.2)) }}>
      <span style={{ width: 38, height: 38, borderRadius: 19, fontSize: 22, background: C.green, color: C.white, display: 'grid', placeItems: 'center' }}>{n}</span>{children}
    </div>
  );
};

/** Paper label (address, note) that drops in on the window's top-right edge. */
export const Plate: React.FC<{ at: number; until?: number; children: React.ReactNode; right?: number; left?: number; top?: number; ring?: number }> = ({ at, until = 999, children, right = 220, left, top = 108, ring }) => {
  const t = useT(), p = t(at, 0.5), sec = useCurrentFrame() / 30;
  if (p <= 0 || sec >= until) return null;
  const g = ring === undefined ? 0 : t(ring, 0.4);
  return <div style={{ position: 'absolute', ...(left === undefined ? { right } : { left }), top, background: C.white, color: C.ink, borderRadius: 30, border: `1.5px solid ${g > 0.5 ? C.green : C.line}`, padding: '10px 26px', fontFamily: sans, fontWeight: 500, fontSize: 28, whiteSpace: 'nowrap', opacity: p, transform: `translateY(${(1 - p) * -16}px)`, boxShadow: `0 10px 26px rgba(11,11,12,0.10), 0 0 0 ${2 * g}px ${C.green}` }}>{children}</div>;
};

/** Click sound cues taken from the logged mouse-downs that are on screen. */
export const clickCues = (): [number, number, string, number][] => Object.entries(SHOTS).flatMap(([k, l]) => l.flatMap((s) => (s.hide ? [] : TRACK[s.take].filter((e) => e.e === 'down' && e.t >= s.from + (s.lag ?? 0) && e.t < s.to + (s.lag ?? 0)).map((e) => [Number(k.slice(5)) - 1, s.at + (e.t - s.from - (s.lag ?? 0)) * s.dur / (s.to - s.from), 'click', 0.07] as [number, number, string, number]))));
