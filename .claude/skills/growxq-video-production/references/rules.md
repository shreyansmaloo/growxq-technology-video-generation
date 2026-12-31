# GrowXQ video rules: the current rulebook

This is the one rulebook. Every rule here is current; there are no "newer section wins" overrides. When the owner gives a new rule, change the matching line here (with its date), and add the owner's words and the reason to `feedback-log.md`. The history of how each rule came about lives in `feedback-log.md` and in git history. If the owner's current message conflicts with a rule, the message wins: follow it, log it, and ask whether it should become a standing rule.

## 1. Working with the owner
- The owner (GrowXQ founder) is the client. They talk only to the manager (the main session). Never pass agent questions on to the owner.
- **Decide, don't ask (2026-12-24):** make every creative choice yourself: hook, story shape, theme, accent, music, wording, ending. Prepare the options, pick one, and say in one line what you chose. No pick-one questions.
- **Ask only for:** the GO, publishing, spend or credit, and essentials you cannot know (an account, a file, a login). Never re-ask a decided question.
- **Status lines:** done / running / next, before every long run (voice, renders, captures, QA). Never go silent.
- **Show, don't point:** hooks, script, storyboard, stills and findings go in chat, not "see file X". Offer only the formats asked for.
- **Human quality only.** The owner rejects: an AI-sounding voice, poor or fake screen recordings, abrupt camera moves, static slides, ignoring installed skills.
- **Files:** delete only scratch and superseded files you made (takes, auditions, test renders). Ask before deleting anything of the owner's. When updating a delivered film, SRT, log or script, replace the same file in place (Drive keeps the old version).
- **Git holds only what is needed to make videos (owner, 2026-12-29):** never videos, images, stills, parts or takes; `.gitignore` blocks them. Those go to Google Drive.
- **No commits or pushes unless the owner asks in that conversation.** Never commit footage, voice files, keys or private details, even in a private repo.

## 2. Gates (the hooks enforce these)
- **GO gate (2026-12-28):** nothing is voiced, recorded, rendered or assembled before a GO. In a normal chat, the person running the session gives it. In a Telegram-run session, any current member of the GrowXQ team group may give it by replying to that video's bot request; the runner verifies and records it before resuming Claude. The pre-go package is shown in chat and copied to Drive; then stop.
- **How a GO is given (2026-12-28):** in a normal chat, only the person running that chat may give it: the whole message is "GO" / "go", or it starts with the word "GO" ("GO, but use a darker theme"), or "produce it end to end" (also allows assembly; named checkpoints still stop). In a Telegram-run session, a current group member replies to the specific bot request with GO; the runner validates and records it. GO inside a sentence, quoted or pasted text, and anything from agents, other sessions or task notices never counts. "cancel GO" withdraws an unused normal-chat GO.
- **Stills gate (2026-12-24/28):** show a still of every scene; render the parts only after a human approves them. In Telegram-run sessions, a current group member replies to the specific stills request.
- **Parts gate:** hand over per-scene parts (`Parts/part1.mp4` …). Re-render only the part with a mistake. Join into the full film only on a GO given after the latest parts, from the active chat or the specific Telegram request.
- **Publish gate:** never publish, upload, post or send anything outside the approved production destinations without explicit OK. The shared Technology/Videos Drive folder and the configured GrowXQ team Telegram bot are approved for review material and questions. Never use a social-publish tool (including `video-shotcraft`'s publish feature, HyperFrames' `publish`, `share`, `cloud`).
- **Keys:** live in the git-ignored `.env` in the project folder (older setups: `~/.growxq/.env`; cloud sessions: environment variables). Never read, print, paste or commit them. If a key is pasted in chat, advise rotating it.
- **Spend:** ask before anything that costs money or credit beyond the approved video (extra voice runs, paid assets). Keep real chats on claude.ai to the minimum a recording needs.
- **Loops:** at most 3 fix loops per gate, then the manager stops and tells the owner what is blocking. A rejected cut restarts at research and script, not shot patching. Small named corrections to an approved film re-render only the affected part.

## 3. Audience, length and story
- Brand GrowXQ, for the GrowXQ learnings page and YouTube. Viewer: professionals new to tech and AI, mainly **tax, legal and finance** (Indian CA firms, lawyers, finance teams). English only.
- Format: landscape 1920x1080, constant 30 fps. Reels (9:16) only when asked.
- **Length (2026-12-28):** a simple topic is 2.5-3 minutes. Longer only when the topic needs it, with the length and reason in the pre-go package, or split into a series. Never pad, never rush: hold text instead of cutting holds; if the script runs over, flag it once.
- **Research first, every topic (2026-12-28):** what the feature is, what changed recently (dated, sourced, official docs first), how others explain it and what they miss, and concrete tasks for tax, legal and finance professionals.
- **Non-technical viewers (2026-12-26/28):** explain so someone with no context can follow. Familiar problem first, plain words before technical names, every term explained or avoided, one running example tied to the viewer's own work. Relatable and engaging; a flat explanation is rejected. Never open with programmers, models, terminals or agent jargon.
- **Don't explain what everyone knows (2026-12-28):** viewers know ChatGPT, so say what it does for this job and never what it is. Still explain newer tools (Lovable, n8n) and terms such as "credits". Cover one path well: don't add a second case (for example new site and revamp) unless the owner asks.
- **Order of questions:** what it is, what is different, where it is and how to start, what for, one worked example, what happens behind the screen, limits, who it is for. Lead with the explanation, not a demo.
- **Hooks must be catchy, every video (2026-12-28):** the hook decides whether people watch the rest, so it is crisp and strong, never a slow set-up. The first sentence is at most about 10 words and lands a cost, a surprise or a bold claim by itself; the whole hook is about 15 s (40 words) and ends on what the viewer will get. The picture is already moving on frame one. No throat-clearing ("In this video", "Let's look at", "Have you ever"), no tool explanation inside it, and nothing the video doesn't show. Write 10 with `hook-forge`, shortlist 3, rewrite the best one until no word can be cut. Show it in the pre-go package, where the owner can finalize it. A weak or slow hook is a blocking script QA finding. (Series parts keep their section 8 opening, then follow this.)
- **Strong copywriting in the hook (owner, 2026-12-29):** put the viewer in the scene and state what it costs them, then why it matters today, then the way out. Approved pattern to beat: "A new client just searched for your firm. You weren't found. Another firm was. Today, most new clients check you online before they trust you. And your website is the main place you earn that trust." Short spoken sentences, "you" and "your", facts kept to what the research supports.
- **Hook style:** 3 options, pick one yourself. Human and belief-breaking: "a normal chatbot can't do X, this tool can", with the best real use case. Every video has its own hook and story shape.
- **Banned (2026-12-28):** opening with "AI gives you neat steps, you still do the work"; any time of day, clock or "evening" framing; any "only on paid plans" or pricing line (say what it is, where, how to use it, and what happens behind the screen instead).
- **Ending:** a spoken call to action that is also on the end card, worded differently from earlier videos (check `video-history.md`). No countdowns or "pause and do it now".
- **Script:** written at about 140 wpm (about 360-450 spoken words for 2.5-3 minutes), contractions, one beat per sentence, run through `humanizer`. Script and storyboard are shown together in **one table**: scene, time, full narration, what is on screen, real or drawn, cloud or local.
- **Narration matches the take (2026-12-15):** after recording, rewrite any line that does not describe what the screen shows, and name the concrete results visible.

## 4. Brand and theme
- Official brand: `brand/BRAND.md`. Green #00A682 and its darker shade, ink #0B0B0C, paper #EFEEE7, white, neutral greys. Amber only as a small "check this" marker. No coral, blue or violet accents. The older teal/cream/Instrument Serif brand is retired.
- Type: Cormorant Garamond headlines, Geist text and captions. `font-variant-numeric: lining-nums` on serif numbers.
- **Theme:** light paper ground by default, matching the channel (2026-12-29, section 5). Vary the ground only when the owner agrees (ink ground with paper cards, paper ground with ink, green variations) and propose it in the pre-go package. Series keep their series look.
- Spelling: write GrowXQ as one word everywhere (TTS otherwise says "Grow X Q"). On screen always `growxq.com`; voice text "GrowXQ.com", and check its word timings.
- **End card (every video):** GrowXQ logo, "Follow GrowXQ for the next lesson", one-colour Instagram, LinkedIn and YouTube glyphs; music keeps playing and the card holds. Account links go in the description.

## 5. Visuals and motion
- **Remotion leads.** HyperFrames may improve an animation inside a Remotion edit, never alone; log its use per scene and never claim it if unused. HyperFrames-flavoured skills (`fx`, `motion-graphics`, `cut-the-curve`, `seam-craft`) are translated into Remotion. No Framer Motion or CSS animations (not frame-accurate). Never InVideo (2026-12-24).
- **Calm channel look (owner, 2026-12-29; wins over any line here that asks for more motion):** match the published videos on the GrowXQ YouTube channel (youtube.com/@Growxqchannel). Light paper ground, white cards with thin borders and soft shadows, lots of empty space, one idea on screen at a time, one short serif heading, small neat text (about 26-36 px, headings about 60 px), simple line icons. Things slide or rise in once and rest; a thin green underline marks the point. No tilted piles, bounces, morphs, zooming type, heavy outlines or fancy metaphors: they read as "AI slop". Every picture must explain itself to a non-technical person. Look at the channel before designing scenes. Components: `tools/growxq-remotion/src/lib/soft.tsx` (the new-project template already uses it).
- **Calm, never still (owner, 2026-12-29):** a clean slide with no motion graphics is rejected too. Something small always moves with the voice: a line drawing from one thing to the next, an icon sketching itself, text typing, a result being highlighted, a slow push-in. Each move happens once and explains the sentence being spoken.
- **Pictures look real and appealing (owner, 2026-12-29):** when the story involves an app or page people know (Google, email, WhatsApp, Excel), show it as it really looks, with believable content, never an abstract box. Capture the real page when possible; otherwise redraw it faithfully with made-up names and the "Illustration" note. Use the real result of the video (the finished site, sheet or document) as a picture wherever it fits. Comparisons are stated plainly side by side ("Your firm: Not found", "Another firm: Found"). Worked example: `src/lovable-website/scenes/s1.tsx`.
- **Chapter pills fit the video (owner, 2026-12-29):** the first label names what the opening does in that video ("Intro", "Problem", "Why it matters"...). "Intro" was right for the Lovable website video; it is not a fixed rule. Don't put a topic label such as "Why Lovable" on a hook that isn't about that yet.
- **One part first (owner, 2026-12-29):** after a look is chosen or changed, build and render ONE part for the owner's OK before building the others.
- **Authored motion, kept calm (2026-12-29):** small designed moves that explain the sentence, within "Calm channel look" above; no big kinetic type or showy metaphors. A storyboard that could pass for a slideshow is rejected. No crossfades, no idle wobble. Identical frames 20 apart are a static hold: add a stepping highlight, not wobble.
- **Real screens and real output.** For software topics, run the tool and show its real output. Mocks are a last resort: logged, labelled "Illustration" on screen, narration worded to match. A screenshot of a fictional page does not prove Claude operated it. Never claim a skill or recording you did not use.
- **How-to videos are never all illustration (owner, 2026-12-30):** show the real app, the real set-up steps and a live demo of the feature working. Drawings only for the hook, summary cards and safety points. If a take needs the owner's hands or voice, ask for one short session with exact steps; do not replace it with drawings, even after "do whatever you want".
- **Show the full app window (owner, 2026-12-30):** screen scenes show the whole window, large, not small cropped pieces of it. Move closer only a little. Hide private details, or cover them in the clip and put made-up data on top, labelled "Real recording, names changed".
- **Framing:** whatever the voice talks about stays fully in frame, with margin. Push-ins 1.2-1.5x at most. Text never falls into the caption band. Check a still at every camera hold and at each narrated object's cue.
- **Text holds** 2.5-3 s after it settles; longer for UI screens and lists.
- **Mix the scene changes (owner, 2026-12-29; replaces "push slides everywhere" and "seamless everywhere"):** never the same change all the time; each kind has a job, taken from the published videos. The ground, logo, pills and captions never move in any of them.
  1. **In place** (the most used): the same objects stay, only the heading and their contents change. For the next point on the same topic.
  2. **Slide with a soft swoosh:** for a new topic or chapter. At most about one per 20 s; when possible something carries across (Workflow Automation Part 1 keeps the invoice and cursor).
  3. **A panel slides in beside** what is already there: to add to or compare with it (Claude Artifacts: the invoice list beside the chat).
  4. **Reshape:** one object becomes the next (circle opens into a website). A highlight: at most once per part, 3-4 times in a film.
  5. **Move closer:** the picture grows towards the viewer. For the reveal or result, once or twice in a film.
  Never use the same kind twice in a row, except in place. Recorded screens keep plain cuts. The storyboard names the kind for every change. Old content leaves before new arrives, no overlapping pictures, no crossing cards, a staying object is not empty for more than about 0.4 s, and a short breath before and after the voice. Kit: `usePose` and `Layer` in `lib/soft.tsx`; between scenes, `change: [...]` in `film.tsx` (`seamless`, `push`, `closer`) and `cutInto`. Worked example with all five: `src/lovable-website/scenes/s1.tsx`. When you remove content, bridge it with a new voice line (same voice and speed, matched loudness) without waiting for approval.
- **Scene changes, screen tutorials (2026-12-26):** plain cuts and still framing; no slide or push animation between steps.
- **Quality bar:** `reference/claude-code-for-complete-beginners.mp4` is the minimum, not a template. Each video beats it and the previous video: name 3 concrete improvements before building. At QA, "no visible improvement" or a slideshow feel is blocking. Keep the family feel (rich motion, meaningful icons, moving camera, clean type, readable captions); vary the world, layout, accent and transitions.
- **Launch films:** follow the owner's reference videos, show a short sample first. Do not search YouTube for a reference the owner said not to.

## 6. Screen recording
- One continuous take per screen scene; no stitched stills. Cut only waiting time. Capptivo look: rounded window (radius about 14-26 px) with a large soft shadow on a ground matching the theme, eased follow-cursor zoom, large smooth cursor with click bounce and ripple, dead time cut.
- **Where:** browser takes on public pages or private test copies run in Claude's own headless Chrome (Playwright/CDP), slowly, every step done for real, even if a take runs minutes. Takes in the owner's signed-in accounts and desktop apps (Tally, Excel, Claude desktop) run on the owner's machine (`cloud-and-local.md`). Never the Claude in Chrome extension. Never play audio on the owner's PC. Never sign in to the owner's accounts for them.
- **Test environment (2026-12-23):** if the owner's tool is not signed in or should not be changed, build a private test copy with made-up data (for example a local n8n plus a Mailpit inbox) and say so in the log.
- **Privacy:** blur real email addresses, people, accounts and keys in films and thumbnails; made-up test data needs no blur (2026-12-26). Show no clock times (crop timestamp columns). Keep chat sidebars and account names out of frame.
- **Desktop takes:** record only while the app shown is in front (check the foreground window), close sidebars, stop if a private window appears. After any recording or device control, bring the terminal back to the front. Worked example: `tools/growxq-remotion/examples/claude-cowork`.
- **Smoothness (2026-12-14):** count distinct frames per second on the video stream only (`-map 0:v`, framemd5); interpolate takes to a true 30 fps and bake speed changes with ffmpeg, never a fractional Remotion `playbackRate`. Build each screen scene as one forward pass: no dead scrolling, no scrolling back and forth.

## 7. Tutorials (step-by-step builds, 2026-12-26)
- Say what the tool is in one plain sentence at the start, even in a later part.
- Never show a finished result and talk over it. Build on screen from an empty start, one step at a time, and for every step: (a) say in plain words what it is for, (b) set it up click by click, saying what each field means, (c) run it and show its result, saying what happened. Then the next step.
- "Slow" means more steps explained, not a slower voice.
- Say the previous step's output is this step's input when moving on. Explain a formula in words before typing it. Give a 5-10 s plain explainer of AND and OR when building conditions.
- When a demo uses a stand-in for where real data usually lives (for example n8n's data table), say so once, and that Excel or Google Sheets connect the same way.
- Put actions in the natural order (send the email, then mark the row sent).
- Repeated branches: build and run the first copy on screen; say later copies are set up the same way without building them.
- An "AI can build this for you" tip is a short teaser that says a dedicated video is coming.

## 8. Series (Workflow Automation and later series)
- Open with "This is Part N of our <series> series", ask new viewers to watch earlier parts, then one plain sentence on what the tool is.
- Explain the problem in detail, including how long it takes by hand; then "In this video, we'll automate it in <tool>": show the data and the plan in plain words, then build (section 7).
- Run the whole thing at the end and show the result, then run it again to show nothing is sent twice.
- Close with "The JSON file for this workflow is in the description." Export the workflow, blank IDs, credentials and data links, replace real addresses with placeholders, add a sticky note with setup steps, import-test it, and save it next to the film as `<Workflow name> - n8n workflow.json`.
- Workflow Automation style: tool-neutral (say "AI", no AI brand names on screen), light paper theme, chapter pills, captions burned in.

## 9. Voice
- **House voice (2026-12-24):** Smallest.ai `reva`, model `lightning_v3.1_pro`, recorded at speed 0.88 and played at pace 0.9, unless the owner names another. Do not ask. Sarvam is the alternative provider.
- One file per sentence, so a cut never lands mid-sentence. `[pause X]` only between finished sentences; no mid-sentence ellipses (use a comma or dash).
- **The GrowXQ voice: one pace for the whole film (owner, 2026-12-30, replaces "never stretch" and the 155-165 wpm step):** record at `"speed": 0.88` and play every sentence at `"pace": 0.9` (both in `script.json`; the voice script applies them). This keeps Reva's held word endings, which the owner wants as a mark of the brand. The pace is the same for every sentence, part and video: never re-pace one scene, never set a scene's or sentence's own speed, never chase a words-per-minute number. If a sentence drags, reword it or record it again at the same speed. The pictures follow the voice (`design` in `film.tsx`).
- **Voice check:** `node scripts/qa/voice-pace.mjs <slug>` must pass before parts are rendered and again in QA (it also runs inside `verify.mjs`). Blocking: a sentence off the one pace, a dragging sentence (under 2.6 syllables a second), or a part more than 15% off the film's middle part.
- **Opening voice (owner, 2026-12-30):** `node scripts/qa/opening-voice.mjs <slug>` must pass on the joined film (it runs inside `verify.mjs`): first words not over 7 dB above the rest, and a pause at the first comma. Averages hid this fault once. Ask the owner to play the first 10 seconds.
- Check every sentence boundary and report it; repair by regenerating only the affected sentence.
- **Lag rule (2026-12-14):** no voice pause over about 1.8 s while the screen idles or scrolls; no section where the screen moves and nothing is said. Re-time voice gaps and the shot list together.

## 10. Captions, music and sound
- Burned-in captions as an overlay in their own band at the bottom, plus an SRT that matches. One line, at most 44 characters, split at clauses, balanced. No split currency ("₹4,230") or hyphenated words, proper nouns right ("GrowXQ"). Line N ends before line N+1 starts; check SRT cues at edit boundaries.
- **Mix:** voice -14 LUFS, music about 24 dB under, SFX on impact frames about -17 dB, true peak below -1 dB. Music keeps playing under the end card.
- **Own music for every video (2026-12-24):** copy `scripts/synth-music.mjs`, change seed, BPM, key and arpeggio, write its own file, pass it to `finish.mjs` with `GROWXQ_MUSIC`, and note the settings in the production log. Never reuse a track.
- **SFX (2026-12-14):** sparse: a soft whoosh only on slides to a new topic (2026-12-29), clicks on real clicks, one success chime. No "pop". Make new effects with `earshot`; you cannot hear them, so check duration and loudness and let the owner judge.
- **Licences:** check every asset's commercial-use licence and log it in `LICENSES.md`. Mixkit business and law clips are mostly personal-use only (forbidden). Prefer music made in this repo.

## 11. Packaging and delivery
- **Titles (2026-12-28):** eye-catching and bold; overselling the benefit is fine, but the promise must be something the video shows (no invented features or results). Main search phrase in the first 50 characters, under 70 characters. 10 options, best 3 ranked, one picked (`growxq-packager`).
- **SEO (2026-12-28):** search research, description with the hook in the first 2 lines, chapters, sources, growxq.com, hashtags; 15-25 tags; a pinned-comment question.
- **Thumbnail (2026-12-24):** the video's plain name is the main text, with an optional bold kicker of 2-4 words; eye-catching, brand colours, readable at 320x180.
- **Deliverables** go only to the video's folder in the shared Google Drive output folder (`GROWXQ_FINAL`, or `output/<video name>/` locally): final mp4 at constant 30 fps, SRT, thumbnail, `Packaging.md`, `LICENSES.md`, `QA/`, `Parts/`, and a production log with a timecoded plan table that says honestly what was real and what was illustration.
- **Tracker:** every video has a row in the GrowXQ video tracker Google Sheet, updated in place at each stage.
- Finished videos are added to `video-history.md`.

## 12. Team and where things run
- **The manager** is the main session (`/video <topic>` or `claude --agent growxq-manager`) and moves each video through the stages in `manager.md`; no stage starts before the previous gate passes. Subagents cannot start subagents, so the manager starts every agent and routes every finding.
- **Agents** (`.claude/agents/`): researcher, script writer, scene builder, recorder, packager, and the QA team (`growxq-qa-script`, `-visual`, `-audio`, `-sync`, led by `growxq-qa-lead`, which merges, decides and names the worker for each finding). Cheap models for research, capture, QA and scene building; 1-2 scenes per scene builder, under 25 minutes, a few in parallel. The manager reviews everything and owns the hook and the ending.
- **Every agent loads its named skills** (Skill tool) and names in its report only the skills it actually loaded.
- **Cloud first (2026-12-28):** work in Claude Code cloud sessions when possible; use the owner's machine only for signed-in or desktop-app takes, then hand the files over (`cloud-and-local.md`).
- **Repository layout (2026-12-28):** engine and tools in `tools/`, brand in `brand/`, docs in `docs/`; `output/`, `footage/` and `reference/` are git-ignored working folders.

## Pre-render checklist (all YES, with concrete findings)
1. Every storyboard shot exists; rendered runtime equals the voice length.
2. Every skill named in the log was actually applied; captions burned in; sound pass done; QA run.
3. Real tool output shown for software topics (or mocks logged and labelled).
4. Script, hooks and storyboard were shown inline before building, and the owner said GO.
5. Per-scene components, distinct visuals, no static holds, no crossfades.
6. Own frame review: 15-frame contact sheet, full-size cut-in and cut-out frames, a frame at each camera hold, findings stated. A QA tool call is not a review until its concrete findings are stated.
7. Voice gaps all under about 1.8 s; text holds 2.5-3 s; framing checked.
8. Housekeeping done; deliverables in the video's output folder with the plan table and SRT; tracker row updated.
