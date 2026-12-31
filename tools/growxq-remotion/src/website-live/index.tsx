import { registerRoot } from 'remotion';
import vo from '../../public-website-live/vo/vo-timing.json';
import design from './design-timing.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11 } from './scenes';

// Remotion needs registerRoot in the entry file itself.
registerRoot(buildFilm({
  // new chapter = slide with a swoosh; same topic = in place; the live site is the reveal
  change: ['seamless', 'push', 'seamless', 'push', 'seamless', 'push', 'seamless', 'seamless', 'push', 'closer', 'seamless'],
  vo, design, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11],
  pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light',
  sfx: [...clickCues(), [0, 9.0, 'tick', 0.05], [4, 5.0, 'tick', 0.05], [4, 9.82, 'tick', 0.05], [4, 16.31, 'tick', 0.05], [9, 2.9, 'success', 0.05]],
}).Root);
