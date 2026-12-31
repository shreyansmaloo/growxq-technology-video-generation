# Pipeline, step by step

Roles map to sub-agents when you use them: scriptwriter/research, capture and assets, editor, audio, QA. Use cheap models for research, capture, QA and scene building; you write the hook and ending and review all output.

| # | Step | Output | Gate |
|---|---|---|---|
| 1 | Research | Numbered concept brief with source URLs (official docs first). Facts, limits, plan requirements. | |
| 2 | Concept + 3 hooks | Story shape and why. 3 hooks; pick one yourself and say which (no pick-one question). Use `hook-forge` / tech-explainer hook thinking. | |
| 3 | Script | Voice-ready script by scene, `humanizer` applied, one beat per sentence, pauses between sentences only. | |
| 4 | Storyboard | Table: time, visual, real or drawn, motion idea, skill that drives it. Total time = voice length. 3 improvements over the reference and the previous film. | |
| 5 | **Pre-go package, in chat** | Hooks, story shape, timed script, storyboard table, sourced facts, open needs (accounts, plan, budget), proposed theme/accent. State plainly that nothing generates until GO. | **STOP: owner GO** |
| 6 | Voice | House voice Smallest.ai `reva` unless the owner names one (do not ask). One generation, sentence by sentence. The voice is at one pace for the whole film (0.9); `scripts/qa/voice-pace.mjs` must pass. Check every boundary. Stills of every scene for approval before the full render. | owner approves stills |
| 7 | Assets and captures | Real recordings (one continuous take per screen scene), licensed assets, `LICENSES.md`. | |
| 8 | Scenes + assembly | Remotion per-scene compositions, a mix of scene changes (rules section 5), captions overlay. Parts first. | |
| 9 | Sound and mix | earshot SFX on impact frames, synthesised music, -14 LUFS voice, music about 24 dB under, peak below -1 dB. | |
| 10 | QA | Mechanical checks + own frame review + side-by-side with the reference. Findings sorted blocking / should-fix / nice-to-have. | |
| 11 | Fix | At most 3 revision loops. A rejected cut restarts at research. | |
| 12 | Packaging | `growxq-packager`: 10 titles (3 ranked, 1 picked), SEO description with chapters, tags, thumbnail; SRT. | |
| 13 | Deliver | `output/<name>/`: parts, final mp4, srt, LICENSES.md, production log with timecoded table; copied to Drive Technology/Videos/<name>/ (`sync-drive.mjs`); tracker row updated. | never publish without explicit OK |

## The pre-go package (template: `templates/pre-go.md`)
Hooks (3, with the one you picked) | story shape and why | full timed script (emotional, TTS-ready, word count and estimated length) | storyboard table (real vs drawn per shot) | facts with source URLs | open needs | theme and accent proposal | "Nothing is recorded, voiced or rendered until you say GO."

The owner revised pre-go packages several times (v4, v5, v6 on the Claude Skills film). Expect that. Each version replaces the last; keep old versions in the project docs folder.

## Free checks you can do before GO
`node "tools/growxq-remotion/scripts/lint-script.mjs" <slug>` (script rules) and `node "tools/growxq-remotion/scripts/make-vo.mjs" <slug> --dry` (silent placeholder audio with estimated timing, to verify the storyboard length and find lag gaps). Neither spends anything or contacts a service.

## Parts workflow
`node "tools/growxq-remotion/scripts/parts.mjs" <slug> render 4` renders only Part 4 into `output/<slug>/Parts/part4.mp4`. The owner reviews parts and sends comments by part and timestamp. Fix those parts only. When the owner says GO, `parts.mjs <slug> assemble` joins them (re-encoded so no timing gaps), mixes sound and writes the mp4 and SRT.

## Review comments from the owner or team
Timestamps like "1.16 to 1.19" mean minutes:seconds. Convert them to the part and the voice-relative time before touching anything (`part start + pre + voice time`), find the cause (usually a long gap, dead scroll or abrupt join), fix the cause rather than the symptom, and say what changed. Log the revision in the production log and in `references/feedback-log.md` when it implies a new standing rule.
