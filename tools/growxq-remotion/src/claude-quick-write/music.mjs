// Music for "Claude Quick Write", synthesised here, so no licence is needed. Run from tools/growxq-remotion:
//   node src/claude-quick-write/music.mjs <film seconds>   -> public-claude-quick-write/music/bed.wav
// Settings: seed 4127, 90 BPM, G major (Gmaj7, Em7, Cmaj7, D6), plucks 0-1-3-2-1-3-0-2. Calm: pad, plucks, soft bass, no drums.
import fs from 'node:fs';
const SR = 44100, BPM = 90, BEAT = (60 / BPM) * SR, BAR = 4 * BEAT, n = Math.ceil((Number(process.argv[2]) + 0.1) * SR);
const L = new Float32Array(n), R = new Float32Array(n), hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 4127; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const CH = [[31, 55, 59, 62, 66], [28, 55, 59, 62, 64], [36, 55, 59, 60, 64], [38, 57, 59, 62, 66]], ARP = [0, 1, 3, 2, 1, 3, 0, 2];
const add = (i, l, r) => { if (i >= 0 && i < n) { L[i] += l; R[i] += r; } };
for (let bar = 0; bar * BAR < n; bar++) {
  const [root, ...notes] = CH[bar % 4], s0 = Math.floor(bar * BAR), len = Math.floor(BAR + SR * 0.5), part = Math.floor(bar / 8) % 3;
  notes.forEach((m, k) => { for (const d of [-0.06, 0.06]) { const w = (2 * Math.PI * hz(m + d)) / SR; for (let i = 0; i < len; i++) { const e = Math.min(1, i / (SR * 0.5)) * Math.min(1, (len - i) / (SR * 0.5)), v = (Math.sin(w * i) + 0.25 * Math.sin(2 * w * i)) * e * 0.035; add(s0 + i, v * (k % 2 ? 0.7 : 1), v * (k % 2 ? 1 : 0.7)); } } });
  for (let q = 0; q < 8; q++) { // plucks: fewer in every third group of bars, so it breathes
    if (bar < 1 || (part === 2 && q % 2)) continue;
    const w = (2 * Math.PI * hz(notes[ARP[q]] + 12)) / SR, p = s0 + Math.floor(q * BEAT / 2 + rnd() * 0.012 * SR), a = 0.075 * (0.8 + 0.4 * rnd());
    for (let i = 0; i < SR * 0.9; i++) { const v = (Math.sin(w * i) + 0.3 * Math.sin(2 * w * i)) * Math.min(1, i / 180) * Math.exp((-i / SR) * 5) * a; add(p + i, v * (q % 2 ? 0.6 : 1), v * (q % 2 ? 1 : 0.6)); }
  }
  if (bar >= 2) for (const b of [0, 2]) { const w = (2 * Math.PI * hz(root + 12)) / SR, p = s0 + Math.floor(b * BEAT); for (let i = 0; i < BEAT * 1.8; i++) { const v = Math.sin(w * i) * Math.min(1, i / 700) * Math.exp((-i / SR) * 1.8) * 0.11; add(p + i, v, v); } }
}
const D = Math.floor(0.75 * BEAT); for (let i = n - 1; i >= D; i--) { L[i] += R[i - D] * 0.25; R[i] += L[i - D] * 0.25; }
let peak = 0; for (let i = 0; i < n; i++) { const g = Math.min(1, i / SR) * Math.min(1, (n - i) / (SR * 1.6)); L[i] *= g; R[i] *= g; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
const b = Buffer.alloc(44 + n * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
for (let i = 0; i < n; i++) { b.writeInt16LE(Math.round((L[i] / peak) * 29000), 44 + i * 4); b.writeInt16LE(Math.round((R[i] / peak) * 29000), 46 + i * 4); }
fs.mkdirSync('public-claude-quick-write/music', { recursive: true }); fs.writeFileSync('public-claude-quick-write/music/bed.wav', b); console.log('music', (n / SR).toFixed(1), 's');
