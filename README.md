# GrowXQ video generation

Make GrowXQ learning videos (2.5-3 minutes for a simple topic, 1920x1080, 30 fps, English) by asking Claude Code. The repo holds the rules, skills, engine, brand and past work, so every teammate's Claude follows the same process and quality bar.

## 1. Setup (once per machine)
1. Install: **Node 24** (`.nvmrc`; 20-24 work), **ffmpeg** (with ffprobe), **Git** and **Git LFS**, **Python 3** (for the sound-effect tool), **Google Chrome**, and Claude Code. Browser takes record on any OS; desktop-app takes (`rec-tools.ps1`) need Windows.
2. Clone and enter the folder:
   ```
   git clone https://github.com/shreyansmaloo/growxq-technology-video-generation.git
   cd growxq-technology-video-generation
   ```
3. Run `bash setup.sh` (macOS/Linux) or, on Windows, double-click `setup.cmd` (or run `setup.cmd` in a Command Prompt). It pulls the large files, installs the Remotion engine, the video-shotcraft template, HyperFrames and earshot, and creates your keys file.

For team review through Telegram, set up the dedicated bot and relay, then start a video through the local runner. See [docs/TELEGRAM.md](docs/TELEGRAM.md).
4. Put your keys in the `.env` file in the project folder (setup creates it from `.env.example`; it is git-ignored, so it never goes to GitHub). Never paste keys in chat:
   ```
   SMALLEST_API_KEY=...   # house voice: Smallest.ai, voice "reva"
   SARVAM_API_KEY=...     # alternative voice provider
   ```
   Ask the owner for the Smallest.ai key if you do not have one. New teammates: follow `docs/TEAM.md` (Drive shortcut, connectors, the tracker sheet).
5. Open the folder in Claude Code (or a cloud session at claude.ai/code) and type `/video <topic>`, or just say *"Make a GrowXQ video on <topic>."* Claude acts as the production manager: research, script and a script QA check run by themselves, then it stops at the pre-go package until you reply **GO**.

## 2. Folder map
```
growxq-technology-video-generation/
├── .claude/        agents, /video command, hooks (GO, git and key rules), 48 skills
├── brand/          BRAND.md and logos
├── docs/           GUIDE.md (detailed rules for users and for Claude), TEAM.md (onboarding)
├── footage/        raw screen takes            (empty in git; stays on your machine)
├── output/         one folder per video        (empty in git; copied to Google Drive Technology/Videos)
├── reference/      reference films             (empty in git; README says which film)
├── tools/
│   ├── growxq-remotion/   the Remotion engine: scripts, src/lib, templates, examples
│   ├── voice/             Smallest.ai helper used by older films
│   ├── hyperframes/       motion helper      (installed by setup)
│   └── earshot/           sound-effect maker (installed by setup)
├── .env.example    setup copies it to .env; .env holds your keys and is git-ignored
├── tests/          hook tests and engine type check (`node tests/run.mjs`)
├── setup.sh (Mac/Linux), setup.cmd (Windows: double-click)
└── README.md, CLAUDE.md, CHANGELOG.md, THIRD_PARTY_NOTICES.md
```
| Folder | Purpose |
|---|---|
| `output/<video name>/` | Research, script table, parts, finished mp4, SRT, thumbnail, Packaging.md, Production log, `LICENSES.md`, `QA/`. Never committed. Shared through Google Drive, Technology/Videos (`scripts/sync-drive.mjs`). Set `GROWXQ_FINAL` to use a shared folder instead. |
| `footage/` | Screen-recording takes (`<video>-takes/`). Raw material only, never committed. |
| `reference/` | Reference films. Quality bar: `claude-code-for-complete-beginners.mp4`. Study, never reuse. Never committed. |
| `brand/` | Green #00A682, ink #0B0B0C, paper #EFEEE7. Cormorant Garamond for headlines, Geist for text and captions. |
| `tools/growxq-remotion/examples/` | `claude-cowork` (newest worked example) and `past-films/` (source of earlier films, reference only). Earlier films' logs are archived in Google Drive, Technology/Archive. |
| `.claude/agents/` | The team: the manager (`claude --agent growxq-manager`), researcher, script writer, scene builder, recorder, packager, and the QA team (script, visual, audio, sync, led by the QA lead). |

## 3. The process (what Claude does, in order)
1. **Research** the topic with source URLs.
2. **Concept and 3 hooks**; Claude picks one itself and says which in one line. The hook is human and belief-breaking.
3. **Script**, voice-ready: contractions, one beat per sentence, written at about 140 words per minute, run through `humanizer`. Script and storyboard are shown together in one table. `[pause X]` only between finished sentences.
4. **Storyboard**: every shot timed, total matching the voiceover. Authored motion, never a slideshow. Real screens and real tool output; mocks only as a last resort and labelled.
5. **Pre-go package in chat**: hooks, story shape and why, timed script, storyboard table, sourced facts, theme proposal, three improvements over the previous video, open needs. **Claude stops here until you say GO.** No captures, voice or renders before that.
6. **Voice**: house voice Smallest.ai `reva` (no question asked) unless you name another. One full generation, played at one fixed pace (0.9) for the whole film; a voice check looks at every sentence. Every sentence boundary is checked afterwards. Stills of every scene are shown for approval before the full render.
7. **Real captures and licensed assets**, logged in `LICENSES.md`. Screen takes are one continuous recording each: browser screens in Claude's own headless Chrome (Playwright/CDP), desktop apps with `rec-tools.ps1`. Never the Claude in Chrome extension, never audio on your PC. No stitched stills.
8. **Build in Remotion**: per-scene parts, push transitions, burned-in captions in their own band, social logos on the end card. HyperFrames only as a helper inside Remotion; its use is logged per scene.
9. **Sound and mix**: voice -14 LUFS, music about 24 dB under, effects on impact frames, music continues under the end card, true peak below -1 dB.
10. **QA**: mechanical checks (`verify.mjs`, `report.mjs`, `contact-sheet.mjs`) plus Claude's own look at full-size frames. Findings are sorted into blocking, should-fix and nice-to-have. Compared side by side with the reference film.
11. **Fix**, at most 3 revision loops. Review is by part and timestamp (for example "part 4, 1:16 to 1:19").
12. **Packaging**: title copy, thumbnail, SRT. Final film in `output/<video>/` with a timecoded plan table and Production log.
13. **Publishing**: never without your explicit OK. After GO the parts are joined into one film.

## 4. Hard rules to remember
- No voice gap longer than about 1.8 s over a moving screen. One forward scroll pass; cut dead time.
- Bake speed changes with ffmpeg; never fractional `playbackRate` in Remotion.
- Constant 30 fps. Narrated objects stay fully in frame. Push-ins capped at 1.2 to 1.5x.
- Vary the theme between videos; accent colour varies too.
- Keys stay outside the repo. Rotate any key that was pasted in chat.
- Delete only scratch files Claude made. Ask before deleting anything of yours.

## 5. Commands (inside `tools/growxq-remotion`)
```
node scripts/new-project.mjs <slug> "Title"      # start a project; deliverables go to output/<Title>/
node scripts/lint-script.mjs <slug>              # script rules (free)
node scripts/make-vo.mjs <slug> --dry            # silent placeholder voice, timing and lag check (free)
node scripts/make-vo.mjs <slug>                  # real voice, only after GO
node scripts/parts.mjs <slug> render 4           # render one part for review
node scripts/parts.mjs <slug> assemble           # after GO: join, mix, write mp4 and SRT
node scripts/qa/verify.mjs <slug> final.mp4 final.srt
node scripts/qa/report.mjs final.mp4 outDir      # contact sheet and measured report
```

## 6. Keeping it current
Send comments to the admin. Claude updates the matching skill under `.claude/skills/growxq-*`, adds the note to `references/feedback-log.md`, and leaves the change uncommitted unless the admin asks for a commit and push. Finished films are added to `references/video-history.md`.

## 7. Known gaps
Not yet tested on a fresh machine: `setup.cmd` on Windows and a full `setup.sh` run, real voice generation with keys, the screen recorder, and prep/bake on a new take. Output quality also depends on the teammate's PC, Chrome and takes. Earlier films are in `output/` as the working examples. The newest full example is `tools/growxq-remotion/examples/claude-cowork`.
