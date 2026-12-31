// Shared by every scene of this film.
import vo from './design-timing.json'; // the timing the scenes were built on; film.tsx makes them follow the final voice
/** Sentence start times (seconds) of scene n. */
export const ST = (n: number): number[] => (vo as unknown as Record<string, { starts: number[] }>)[`s${n}`].starts;
export const NAME = 'neemstone.site';
