---
name: growxq-voice-script
description: Write the hook and script for a GrowXQ video and generate its voiceover (Smallest.ai or Sarvam) the way the owner requires. Use when planning hooks, writing or revising narration, choosing or auditioning a voice, generating voice files, re-timing voice gaps, or repairing a sentence boundary. Part of the GrowXQ video pipeline; load growxq-video-production first.
---

# Script and voice

## Writing the script
- Viewer: a finance, tax or legal professional who is an expert in their own field and new to tech and AI. Plain words before technical names; one running example; a familiar repeated problem first. Never open with programmers, models, terminals or agent jargon.
- **Hook copywriting (owner, 2026-12-29):** scene the viewer recognises, what it costs them, why it matters today, the way out; see "Strong copywriting in the hook" in rules.md section 3.
- **Hook** (you write it, and the ending): human and belief-breaking. Pattern the owner approved: "a normal chatbot can't do X, this tool can", shown with the best real use case. Another that landed: the same request on Monday and on Thursday gives different-looking decks. **It must be catchy every time (2026-12-28):** first sentence at most about 10 words, landing a cost, a surprise or a bold claim by itself; whole hook about 15 s; no slow set-up, no tool explanation; end on what the viewer will get. Example: "A client searched for your firm, and found someone else." Write 10 with `hook-forge`, cut every spare word from the best, then show 3 hooks, pick one yourself and say which in one line; no pick-one question to the owner (2026-12-24). Use the `hook-forge` skill for range. No irrelevant copy-paste examples.
- **Order of answers**: what it is, what is different, how to start, what for, one worked example, limits ("the honest part"), who it is for. Lead with the explanation, not a demo.
- **Spoken style**: contractions, varied sentence length, one beat per sentence, short paragraphs per beat. Emotion comes from the writing; a neutral script sounds flat, so rewrite rather than tweak settings.
- Say things the way they are said: "skill dot M D" for `SKILL.md`; write GrowXQ as one word.
- Write at about 140 wpm; one pace for the whole film (rules section 9, 2026-12-30): never re-pace a scene or sentence; a dragging sentence is reworded or recorded again, and `scripts/qa/voice-pace.mjs` must pass. Simple topic 2.5-3 minutes (about 360-450 spoken words); longer only case by case, with the reason stated (2026-12-28).
- Run the **`humanizer`** skill on every script. Typical tells it found here: three-item lists and a repeated line used as a refrain; keep a deliberate refrain only as spoken emphasis and say so in the log.
- Claims: every fact traces to a source URL in the pre-go package. Do not state that a tool "did" something you did not actually run; use conditional wording for illustrations.
- End with a take-away line, then "Follow GrowXQ for the next lesson." The end card (logo, follow line, Instagram/LinkedIn/YouTube glyphs) is built in the film, not spoken.

## Pauses and continuity (owner rule, applies to every provider)
The owner rejected a voice that "stops abruptly and continues without a full stop, not like a human". Cause: a cut in the middle of a sentence.
- Generate **one file per sentence** and own the pauses yourself (the `gap` array in `script.json`).
- Pauses only between finished sentences (. ? !). Never `[pause]` or `...` mid-sentence; use a comma or a dash.
- After generation, check every sentence boundary and report the finding. To repair, regenerate only the affected sentence and re-time only the affected scene.
- **Lag rule**: keep gaps under about 1.8 s. A long gap is allowed only when the screen clearly moves in a way that explains the wait, and even then prefer 1.5 s or less. The lint and make-vo warn about this.

## Voice choice (house voice, do not ask; 2026-12-24)
Use the house voice **Smallest.ai `reva`** (`lightning_v3.1_pro`, recorded at speed 0.88, played at pace 0.9, the same for the whole film) unless the owner names another. Do not ask for the provider or voice, and do not make audition files unless the owner asks for a different voice. Other picks used before, for when the owner names one: Sarvam `bulbul:v4-flash` speaker `aparna_en_edtech` ("What is a skill?"); Sarvam Bulbul V3 `shubh`, pace about 0.95, temperature about 0.8, en-IN (PowerPoint project).
1. Record provider, model, voice and speed in `script.json` and the production log.
2. One full generation after GO (it is spend: say what you are about to generate first).
3. If the owner asks to try other voices: numbered audition files of the same sentence, `node "tools/growxq-remotion/scripts/voice/tts.mjs" say <provider> <voice> auditions/01-<voice>.wav "<sentence>" <speed>` (`voices smallest [filter]` lists voices); the owner picks.

## Files and commands (kit)
`tools/growxq-remotion/src/<slug>/script.json`: `{ provider, voice, speed, scenes: [{ gap: [..], sentences: [..] }] }`. `gap[k]` is the silence after sentence k.
```
node "tools/growxq-remotion/scripts/lint-script.mjs" <slug>          # free: errors and warnings, estimated length
node "tools/growxq-remotion/scripts/make-vo.mjs" <slug> --dry        # free: silent placeholders, real timing maths, lag warnings
node "tools/growxq-remotion/scripts/make-vo.mjs" <slug>              # real generation (only after GO)
node "tools/growxq-remotion/scripts/make-vo.mjs" <slug> 4            # regenerate/re-time only scene 4 (cached sentence files are reused)
```
Writes `tools/growxq-remotion/public-<slug>/vo/s<N>.wav` and `vo-timing.json` (per scene: total, starts, lens, text). Everything downstream (storyboard timing, captions, SRT, screen shots) is driven from that JSON. The sentence cache means changing only a gap costs nothing.
Keys: `SMALLEST_API_KEY` and `SARVAM_API_KEY` in the git-ignored `.env` in the project folder (older setups: `~/.growxq/.env`). Never print or paste them. If one appears in chat, tell the owner to rotate it.

## Reporting after generation
Words per minute while speaking and including pauses, worst gap, every scene's total, any sentence boundary that sounds cut. Claude cannot hear audio: state that the owner judges the voice by ear, and give measured facts only.
