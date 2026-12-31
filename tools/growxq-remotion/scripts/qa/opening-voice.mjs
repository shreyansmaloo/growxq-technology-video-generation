// The first thing the viewer hears, checked on its own (owner, 2026-12-30: a fault in the first words was hidden by sentence averages).
//   node scripts/qa/opening-voice.mjs <slug> [audio or video file]      exit 1 = blocking
//   loud start:  the loudest 0.1 s in the first 0.5 s of speech is more than MAX_JUMP dB over the middle level of the opening
//   no pause:    the first comma has no dip of at least 0.12 s near it
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { projectPaths } from '../env.mjs';

const MAX_JUMP = 7, R = 16000;
const { pub } = projectPaths(process.argv[2]);
const file = process.argv[3] ?? `${pub}/vo/s1.wav`;
const pcm = spawnSync('ffmpeg', ['-v', 'error', '-t', '8', '-i', file, '-ac', '1', '-ar', String(R), '-f', 's16le', '-'], { maxBuffer: 1e8 }).stdout;
if (!pcm?.length) { console.error('No sound found in', file); process.exit(1); }
const a = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
const level = (from, len) => { let s = 0, n = 0; for (let i = Math.round(from * R); i < Math.min(a.length, Math.round((from + len) * R)); i++) { s += a[i] ** 2; n++; } return 10 * Math.log10(Math.max(1, s / Math.max(1, n)) / 32768 ** 2); };
let start = 0; while (start < 5 && level(start, 0.02) < -35) start += 0.01;
const blocks = Array.from({ length: 60 }, (_, i) => level(start + i * 0.1, 0.1)), speech = blocks.filter((x) => x > -35).sort((x, y) => x - y);
const mid = speech[speech.length >> 1], first = Math.max(...blocks.slice(0, 5)), jump = first - mid;
let bad = 0;
const say = (ok, t) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'}  ${t}`); };
say(jump <= MAX_JUMP, `first words ${jump.toFixed(1)} dB over the middle level of the opening (limit ${MAX_JUMP})`);
const vo = JSON.parse(fs.readFileSync(`${pub}/vo/vo-timing.json`, 'utf8')).s1, text = vo.text[0], comma = text.search(/[,;:]/);
const at = comma > 0 && comma < text.length - 2 ? (comma / text.length) * vo.lens[0] : vo.lens[0];
let run = 0, best = 0;
for (let x = at - 0.7; x < at + 0.7; x += 0.01) { run = level(start + x, 0.02) < mid - 18 ? run + 0.01 : 0; best = Math.max(best, run); }
say(best >= 0.12, `pause near the first ${comma > 0 && comma < text.length - 2 ? 'comma' : 'full stop'}: ${best.toFixed(2)} s (at least 0.12)`);
console.log(bad ? 'FAIL: fix the opening before delivery.' : 'PASS: opening voice. Still ask the owner to play the first 10 seconds.');
process.exit(bad ? 1 : 0);
