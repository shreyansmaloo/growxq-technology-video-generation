// Voice check, every sentence and every part: is the whole film at the one house pace, and does any sentence drag?
//   node scripts/qa/voice-pace.mjs <slug> [voice folder]      exit 1 = blocking
// Average words per minute hides these faults (long words, pauses), so this counts syllables a second with the pauses taken out:
//   off pace:  a sentence is not played at the film's one "pace" (script.json; 0.9 by default) within 2%, against its recorded length ("raw" in vo-timing.json)
//   dragging:  a sentence under 2.6 syllables a second (3 or more syllables). The owner approved 2.8 and rejected 2.5 (2026-12-30)
//   uneven:    a part more than 15% slower or faster than the film's middle part
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { projectPaths } from '../env.mjs';

const dir = process.argv[3] ?? `${projectPaths(process.argv[2]).pub}/vo`;
const script = JSON.parse(fs.readFileSync(`${projectPaths(process.argv[2]).src}/script.json`, 'utf8'));
const MIN = 2.6, EVEN = 0.15, PACE = script.pace ?? 1;
const KNOWN = { lovable: 3, chatgpt: 4, growxq: 4, ai: 2, website: 2, websites: 2, enquiries: 3, someone: 2, client: 2, clients: 2, create: 2, science: 2, quiet: 2, idea: 3, area: 3, being: 2, via: 2 };
const syl = (word) => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (KNOWN[w]) return KNOWN[w];
  let n = (w.match(/[aeiouy]+/g) ?? []).length;
  if (n > 1 && w.endsWith('e') && !w.endsWith('le')) n--;
  if (n > 1 && w.endsWith('ed') && !'td'.includes(w.at(-3))) n--;
  return Math.max(1, n);
};
const vo = JSON.parse(fs.readFileSync(`${dir}/vo-timing.json`, 'utf8'));
let bad = 0, unknown = 0;
script.scenes.forEach((s, i) => { if (s.speed !== undefined || s.speeds) { bad++; console.log(`OWN SPEED s${i + 1}: remove "speed"/"speeds" from this scene in script.json`); } });
const part = {};
for (const [k, v] of Object.entries(vo)) {
  let syllables = 0, seconds = 0;
  v.text.forEach((text, i) => {
    if (!v.raw) unknown++;
    else if (Math.abs((v.lens[i] / v.raw[i]) * PACE - 1) > 0.02) { bad++; console.log(`OFF PACE  ${k} #${i + 1}  played at ${(v.raw[i] / v.lens[i]).toFixed(2)}x, the film is ${PACE}x  "${text}"`); }
    const log = spawnSync('ffmpeg', ['-hide_banner', '-ss', String(v.starts[i]), '-t', String(v.lens[i]), '-i', `${dir}/${k}.wav`, '-af', 'silencedetect=n=-38dB:d=0.09', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    const pause = [...log.matchAll(/silence_duration: ([\d.]+)/g)].reduce((a, m) => a + Number(m[1]), 0);
    const n = text.split(/\s+/).reduce((a, w) => a + syl(w), 0), talk = v.lens[i] - pause;
    syllables += n; seconds += talk;
    if (n >= 3 && n / talk < MIN) { bad++; console.log(`DRAGGING  ${k} #${i + 1}  ${(n / talk).toFixed(1)} syllables/s  "${text}"`); }
  });
  part[k] = syllables / seconds;
}
const mid = Object.values(part).sort((a, b) => a - b)[Math.floor(Object.keys(part).length / 2)];
console.log(`Pace by part (syllables/s, against the middle part at ${mid.toFixed(2)}):`);
for (const [k, r] of Object.entries(part)) {
  const off = r / mid - 1, uneven = Math.abs(off) > EVEN;
  if (uneven) bad++;
  console.log(`  ${k.padEnd(4)} ${r.toFixed(2)}  ${off >= 0 ? '+' : ''}${Math.round(off * 100)}%${uneven ? '  UNEVEN' : ''}`);
}
if (unknown) { bad++; console.log(`NOT CHECKED for pace: ${unknown} sentences have no "raw" length. Run the voice script once more (finished sentences are reused).`); }
console.log(bad ? 'FAIL: one pace for the whole film. Reword or record a dragging sentence again; never re-pace one scene or sentence.' : `PASS: every sentence at the one pace (${PACE}x), none dragging, even from part to part.`);
process.exit(bad ? 1 : 0);
