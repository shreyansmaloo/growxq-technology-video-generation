import { registerRoot } from 'remotion';
import vo from '../../public-claude-quick-write/vo/vo-timing.json';
import captions from '../../public-claude-quick-write/vo/captions.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { S1, S2, S7, S8, S9, S10 } from './scenes';
import { S3, S4, S5, S6 } from './real';

// Remotion needs registerRoot in the entry file itself.
registerRoot(buildFilm({
  // slide for a new topic, in place for the next point on the same topic
  change: ['seamless', 'push', 'seamless', 'push', 'seamless', 'seamless', 'seamless', 'push', 'seamless', 'seamless'],
  cutInto: [5], // scene 6 carries straight on from scene 5's window
  vo, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10],
  pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light', captions: captions as unknown as Record<string, [number, number, string][]>,
  sfx: [[3, 2.4, 'click', 0.07], [3, 5.25, 'click', 0.07], [3, 8.15, 'click', 0.07], [3, 10.4, 'click', 0.07], [3, 14.1, 'click', 0.07], [4, 16.55, 'click', 0.07], [5, 12.9, 'click', 0.07], [5, 16.35, 'click', 0.07], [9, 1.3, 'click', 0.07], [9, 5.3, 'success', 0.07]],
}).Root);
