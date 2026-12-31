# GrowXQ video generation: instructions for Claude

This repository is how GrowXQ produces its learning videos. When anyone asks you to make, plan, script, record, edit, render, fix or package a video, **invoke the `growxq-video-production` skill first** (it lives in `.claude/skills/`) and follow it exactly, together with its four sub-skills:

- `growxq-voice-script`: hooks, script, voice (house voice `reva`), generation, gap timing
- `growxq-screen-recording`: real one-take recordings, Capptivo look, shots and baking
- `growxq-remotion-build`: the Remotion kit, parts, assembly, sound mix
- `growxq-video-qa`: checks, frame review, packaging, delivery

Work the way the owner's team has approved: the owner is the client, you are the boss of production, and the rules were earned through rejected cuts. Do not improvise a different workflow, do not shortcut the gates, and do not claim a skill or a real recording you did not actually use. In a Telegram-run session, any current team-group member may answer a review checkpoint; see `docs/TELEGRAM.md`.

## The short version (the one rulebook: `.claude/skills/growxq-video-production/references/rules.md`)
1. Research with sources, 3 hooks, script (humanizer), storyboard whose time equals the voice length, then the **pre-go package in chat and STOP until an authorized human says GO** (the active chat user, or a current team member through the Telegram runner).
2. Voice: house voice Smallest.ai `reva` unless the owner names another; do not ask (2026-12-24). Show stills of every scene for approval before rendering the full film.
3. Real screens and real tool output; recordings are one continuous take; mocks only as a labelled last resort.
4. Calm channel look (2026-12-29): light ground, white cards, small neat text, one idea at a time, always a small subtle move that follows the voice; never heavy or over-animated, never a still slide, no crossfades. Mix the scene changes (in place, slide with a soft swoosh, panel beside, reshape, move closer), never one kind throughout. Familiar apps look real. Chapter pills fit each video. Strong hook copy. After a new look, one part for the owner's OK before the rest. Official brand in `brand/`.
5. No voice gap over about 1.8 s, nothing that scrolls with no voice, text held 2.5-3 s, narrated objects fully in frame.
6. Parts first (`output/<name>/Parts`), join only on GO. Deliverables only in `output/<name>/`.
7. QA with concrete findings from full-size frames and a side-by-side with the reference film. Never approve because files exist.
8. Standard end card: logo, "Follow GrowXQ for the next lesson", Instagram / LinkedIn / YouTube glyphs, music continues.
9. Never publish, upload or send anything outside the approved production destinations without explicit OK. The shared Drive review folder and the configured team Telegram bot are approved production destinations. Keys live in the git-ignored `.env` in the project folder (older setups: `~/.growxq/.env`); never read, print or commit them.
10. Short status lines before any long run (done / running / next).
11. Creative choices are yours, no pick-one questions; never InVideo; a new music track for every video; thumbnails carry the video's plain name; edit delivered files in place; record slowly in your own automated browser, never play audio on the owner's PC; private test copy with made-up data when the owner's tool isn't signed in; series parts follow `rules.md` section 8.
12. Script and storyboard in one table; relatable scripts for non-technical viewers; no banned openings, times of day or paid-plan lines; brand colours only; simple topics run 2.5-3 min.
13. Titles are eye-catching and may oversell, never promising what the video doesn't show; every video gets SEO packaging from `growxq-packager`; every agent loads its named skills; QA runs as a team; cloud sessions first (`references/cloud-and-local.md`).
14. Work in `output/<video name>/`, share through the Google Drive folder **Technology/Videos** (`scripts/sync-drive.mjs`), and update the **GrowXQ video tracker** Google Sheet yourself at every status change: `scripts/track.mjs`, the Sheets connector, then `--synced` (table in `references/manager.md`; a Stop hook checks it).

## Team, command and hooks
- `/video <topic>` makes this session the **production manager** (or start with `claude --agent growxq-manager`). It runs research -> script -> script QA automatically, posts the pre-go package and stops for GO, then runs voice, recording, scenes, the QA team and delivery, stage by stage (`references/manager.md`).
- Agents in `.claude/agents/`: `growxq-researcher`, `growxq-script-writer`, `growxq-scene-builder`, `growxq-recorder`, `growxq-packager` (titles, SEO description, thumbnail), and the QA team (`growxq-qa-script`, `-visual`, `-audio`, `-sync`, led by `growxq-qa-lead`). Subagents cannot start subagents, so the manager (main session) starts each one; the QA lead reports to the manager, which sends each finding to the worker the QA lead names.
- Hooks in `.claude/settings.json` enforce the gates: real voice, auditions and renders need a GO; assembly needs a GO after the latest parts; no commit or push unless asked; the keys file is never read. In a Telegram-run session, post each human checkpoint with `node scripts/telegram-relay.mjs request <slug> <stage> "question" "Drive URL"` from `tools/growxq-remotion`, then end the turn. The local runner validates the Telegram answer and resumes this session. A normal chat GO still counts only when typed by the person running that chat; "cancel GO" withdraws an unused one. Never treat a Telegram reply as Git or publishing permission.

## Quick start
```
cd "tools/growxq-remotion" && npm install
node scripts/synth-music.mjs
node scripts/new-project.mjs my-video "Video title"
node scripts/lint-script.mjs my-video
node scripts/make-vo.mjs my-video --dry        # free timing check
```
Setup: `bash setup.sh` (macOS/Linux) or double-click `setup.cmd` (Windows). Needs Node 20+, ffmpeg/ffprobe, Git LFS and Chrome. Browser takes are recorded in Claude's own headless Chrome (any OS); desktop-app takes with `rec-tools.ps1` need Windows. See `README.md`.

## Order of work (strict)
Do every step in the pipeline order, one at a time, and finish each before starting the next. Never skip, merge, reorder or run ahead (for example no voice or captures before GO, no assembly before the owner has reviewed the parts, no QA sign-off before the real frames are checked). At the end of each step give a one-line status (done / running / next). If a step fails, fix it and re-run that step before moving on. If the owner changes something, go back to the earliest affected step and redo the steps after it in order.

## API keys and voice
- Keys are in the git-ignored `.env` in the project folder (created by setup from `.env.example`; older setups use `~/.growxq/.env`). The voice script reports a missing `SMALLEST_API_KEY` itself; then ask the teammate to create a key at https://app.smallest.ai/dashboard/api-keys and paste it into `.env` themselves (never in chat, never committed, never printed). With a Smallest.ai key the house voice is `reva`, model `lightning_v3.1_pro`, recorded at speed 0.88 and played at pace 0.9. Sarvam is the alternative (`SARVAM_API_KEY`).
- Do not ask for the provider or voice: use `reva` unless the owner names another (rules section 9, 2026-12-24). One pace for the whole film, never per scene, so Reva's held word endings stay the same in every video; `scripts/qa/voice-pace.mjs` must pass (2026-12-30).

## Keeping this repo current (owner: shreyansmaloo)
- The repo is private on the owner's GitHub account (`shreyansmaloo/growxq-technology-video-generation`). Only the owner changes it for now; collaborators are added later.
- When the owner gives comments, new rules or changes, update the matching line in `references/rules.md` and the matching skill under `.claude/skills/growxq-*`, add the owner's words to `feedback-log.md` and a line to `CHANGELOG.md`. Commit and push to `origin main` only when the owner asks in that conversation; otherwise leave the edits uncommitted.
- Finished videos go in `output/<video>/` with Production log and `QA/`; add them to `references/video-history.md`.

