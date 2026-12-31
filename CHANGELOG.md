# Changelog

One line per change to how videos are made. Owner's words and reasons: `.claude/skills/growxq-video-production/references/feedback-log.md`.

## Unreleased
- Added a team Telegram relay and local Claude Code runner for shared video checkpoint answers. Setup: `docs/TELEGRAM.md`.
- Tracker sheet updates directly through an Apps Script web app (`tools/tracker/tracker.gs`, `track.mjs`); the Sheets connector is the fallback.

## 2026-12-30: captions never over 44 characters
- `src/lib/captions.js` now splits the last piece of a long sentence too, on screen and in the SRT.

## 2026-12-30: opening voice and real demos
- New check `scripts/qa/opening-voice.mjs`: the first 6 seconds of voice are measured on their own; runs inside `verify.mjs` and blocks a film (rules.md section 9, audio QA agent).
- How-to videos show the real app, set-up and a live demo; never all illustration (rules.md section 5).
- Screen scenes show the full app window, large; private details covered and replaced with made-up data (rules.md section 5).

## 2026-12-29: calm channel look
- Scenes match the published GrowXQ YouTube videos: light, small neat text, subtle motion (rules.md section 5, scene builder and visual QA agents).
- One part is approved by the owner before the rest are built.
- Calm but never still: small moves that follow the voice; familiar apps look real; comparisons stated plainly (rules.md section 5).
- Chapter pills are named to fit each video; stronger hook copywriting pattern (rules.md section 3).
- Mix the scene changes: in place, slide with a soft swoosh, panel beside, reshape, move closer, each for its job (rules.md section 5; `change` list in `film.tsx`). Older films keep `change: 'push'`.
- QA cannot pass a film without the voice check: it now runs inside `verify.mjs`, and the QA lead reports its result.
- The GrowXQ voice: recorded at 0.88 and played at one pace, 0.9, for the whole film, never per scene. It keeps Reva's held word endings; `voice-pace.mjs` checks every sentence (rules.md section 9).
- Pictures follow a voice that is recorded again later (`design` in `film.tsx`, `lib/retime.ts`).
- Git ignores videos, images and stills; they go to Google Drive.
- Kit: `src/lib/soft.tsx` and the new-project template now starts in this look.

## 2026-12-28: catchy hooks, every video
- Hooks must land a cost, surprise or bold claim in the first 10 words and run about 15 s; a weak hook is a blocking script QA finding (rules.md section 3, voice-script skill, production skill, script writer and script QA agents).
- Don't explain tools everyone knows, such as ChatGPT; cover one path well.

## 2026-12-28: production-ready repository
- Moved to the owner's private repo `shreyansmaloo/growxq-technology-video-generation` ("GrowXQ Technology Video Generation").
- Standard folders: `tools/`, `brand/`, `docs/`; `output/`, `footage/`, `reference/` are git-ignored working folders. Keys in the git-ignored `.env` in the project folder.
- `rules.md` rewritten as one current rulebook (no "newer section wins").
- Google Drive folder Technology is the shared output: `scripts/sync-drive.mjs`, `references/drive-and-tracker.md`. GrowXQ video tracker Google Sheet with every video and its stage; `/video next` takes the top "To do" topic.
- Earlier films: source in `tools/growxq-remotion/examples/past-films/` (reference only); logs, SRTs, QA and the old owner rule files archived to Drive Technology/Archive.
- Exact tool versions pinned (Remotion 4.0.549, React 19.3.1, TypeScript 5.9.3, HyperFrames 0.10.23); `.nvmrc` (Node 24).
- New agent `growxq-packager` (titles that sell, SEO description, tags, thumbnail); every agent loads its named skills.
- GO check fixed: only the owner's own message that is or starts with "GO" counts; "cancel GO" withdraws one.
- Windows setup is a single `setup.cmd`.
- The manager updates the tracker sheet by itself at every status change (`scripts/track.mjs`); a Stop hook will not let a session end with a row behind.
- Project permission allowlist in `.claude/settings.json`; `docs/TEAM.md` onboarding page.
