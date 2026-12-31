# The manager: how a video moves through the team (2026-12-28)

The **manager is the main Claude session** (subagents cannot start subagents, so only the main session can hand work out). `/video <topic>` makes the session the manager; `claude --agent growxq-manager` starts a session that is the manager from the first message. The manager never hands a step on until its gate is passed, and keeps the owner informed with one-line status updates (done / running / next).

**Telegram-run sessions:** use `docs/TELEGRAM.md`. At every checkpoint that needs a human (pre-go, stills, parts, and a blocking question), place the review package in Drive, update the tracker, post a concise bot request with `node scripts/telegram-relay.mjs request <slug> <stage> "question" "Drive URL"` from `tools/growxq-remotion`, and stop the turn. The runner resumes the same session with the first authorized team reply. Any current GrowXQ group member may approve these video checkpoints. Only a matching approval unlocks the next stage; comments return to the affected earlier stage. Never treat a Telegram answer as permission to commit, push, publish, or spend beyond the approved video.

## Stages and gates
| # | Stage | Manager sends to | Gets back | Gate before the next stage |
|---|---|---|---|---|
| 1 | **Research** | `growxq-researcher` (topic, audience, must-shows) | `Research.md` + 15-line summary | Manager checks the sources behind the key claims, confirms the tool's advantage and the tax/legal/finance uses are concrete, and decides angle and length. Weak research goes back once with what is missing. |
| 2 | **Script** | `growxq-script-writer` (Research.md, angle, length, slug) | 3 hooks + chosen one, script-and-storyboard table, `script.json`, lint and dry-run clean | Manager reads it, owns the final hook and ending. |
| 3 | **Script QA** | `growxq-qa-script` (the draft, Research.md) | findings with severity | No blocking finding. Blocking or should-fix findings go back to the script writer with the exact lines; then re-check with `growxq-qa-script`. At most 3 loops, then the manager decides and says so. |
| 4 | **Human approval (GO)** | the video requester in chat, or the team via Telegram: the pre-go package | GO, or changes | **STOP.** Nothing costs money, records or renders before GO (the hooks enforce it). Changes go back to the earliest affected stage (facts -> 1, wording -> 2) and through the gates again. |
| 5 | **Voice** | the manager runs `make-vo.mjs <slug>` (house voice `reva`), keeps the one pace (0.9) for every scene, then runs `scripts/qa/voice-pace.mjs` | `vo-timing.json` | Voice check passes (every sentence at the one pace, none dragging), every sentence boundary checked, no gap over 1.8 s. |
| 6 | **Recording** | `growxq-recorder`, one take per agent (cloud or local per `cloud-and-local.md`) | baked takes + beat list | Manager checks each take's beats against the script; mismatched lines go back to stage 2 for a narration fix (and voice for that scene only). |
| 7 | **Scenes and stills** | `growxq-scene-builder`, 1-2 scenes per agent, a few in parallel | scene code + stills | `growxq-qa-visual` on the stills; fixes back to the scene builder. Then **a human approves the stills** (rules section 2). |
| 8 | **Parts and parts QA** | manager renders parts (`parts.mjs render`); then the QA team | QA lead's merged report | QA team runs (below). Each routed finding goes to its worker; re-run only the affected specialists. No blocking finding left. |
| 9 | **Human review of parts (GO)** | the video requester in chat, or the team via Telegram: the parts, with what changed | GO, or notes by part and timestamp | Notes go to the owning worker, then stage 8 again for those parts. |
| 10 | **Assembly, final QA, delivery** | manager runs `parts.mjs assemble`, then the QA team on the full film | QA verdict PASS | `growxq-packager` writes the titles (eye-catching, overselling allowed, true to the video), SEO description with chapters, tags and the thumbnail; the manager reviews them, then packages SRT, production log and tracker row in `output/<video name>/`. Nothing is published. |

## How the QA team works with the manager
- **Script gate (stage 3):** only `growxq-qa-script`. The manager acts on its findings directly.
- **Stills gate (stage 7):** only `growxq-qa-visual`.
- **Parts and final film (stages 8 and 10):** the manager starts `growxq-qa-script`, `growxq-qa-visual`, `growxq-qa-audio` and `growxq-qa-sync` **in parallel** on the same cut, then gives all four reports to `growxq-qa-lead`. The QA lead runs the mechanical checks, rejects reports without evidence, removes duplicates, sorts every finding (blocking / should-fix / nice-to-have), names the worker who must fix each one, and gives a PASS or FAIL. It reports **to the manager**; the manager sends each finding to the named worker, then asks the QA lead to re-check after the affected specialists re-run.
- QA never fixes anything itself, and the manager never approves on "files exist" or on a report without evidence.

## Status tracker (automatic, every stage)
The manager keeps the **GrowXQ video tracker** Google Sheet current by itself; the owner never has to update it. At each moment below, run `node scripts/track.mjs <slug> "<Status>" --next "<next action>" [--waiting Owner]` (in `tools/growxq-remotion`), and it updates the sheet row itself through the tracker web app (`tools/tracker/tracker.gs`). Only if it says it fell back (web app not set up or unreachable): update the row it names with the Google Sheets connector, then run `node scripts/track.mjs <slug> --synced`. The script also adds a dated line to `output/<video name>/Production status.md`. A Stop hook keeps the session from ending while any row is behind.

| When | Status | Waiting on |
|---|---|---|
| Topic taken (from the sheet or a new `/video <topic>`; add the row and fill Started) | Research | |
| Research passed, script writer started | Script | |
| Draft sent to `growxq-qa-script` (also on each re-check loop) | Script QA | |
| Pre-go package posted in chat | Pre-go: waiting for GO | Owner |
| Owner's GO received, voice started | Voice | |
| Voice done, takes started | Recording | |
| Takes done, scene builders started | Scenes and stills | |
| Stills shown to the owner | Stills: waiting for approval | Owner |
| Stills approved, parts rendering and QA team running | Parts and QA | |
| Parts handed over (and copied to Drive) | Parts: waiting for review | Owner |
| Owner's GO on the parts, assembly and final QA | Assembly and final QA | |
| Final QA passed, packager started | Packaging | |
| Everything in the video's Drive folder (fill Delivered, Drive folder, Final video, Chosen title) | Delivered | |
| Owner pauses or cancels it | On hold / Dropped | Owner |

Also update the row (same status, new Next action) when a gate sends work back ("Script QA, loop 2: hook rewrite") or when something blocks ("Waiting on: Owner, Smallest key empty"). When the owner sends changes after a waiting status, set the status of the earliest stage being redone. If the Sheets connector is unavailable (some cloud sessions), say in chat which row and cells to change.
When the owner starts work without a topic ("next video"), take the highest-priority row with Status "To do".

## Loops and escalation
At most 3 fix loops per gate. If a gate still fails, the manager stops, tells the owner what is blocking and what it recommends. A rejected cut goes back to research and script, not shot patching.
