---
name: script
description: Write and redraft the script for a cartoon-explainer film from any story, topic, article, notes or voice memo, so it flows like the best story channels and never sounds like AI. It picks a story shape that fits this story (never the same formula twice), plans every beat for retention, tests where a viewer would reach for their phone, fixes it, and improves the draft with the person's notes until they approve a FINAL script with cue words for the video skill. Use for "write a script for…", "turn this story into a video", "this part is boring", "make it flow better", "redraft", "change the hook", "approve the script", and before any cartoon-explainer video is built.
---

# Script: story → a script people can't stop watching → FINAL

The script is the whole film on paper; the video skill builds only what it says. The bar: **a viewer never feels the urge to check their phone**, and every film feels told in its own way, not stamped from a template.

Read once per session, before writing: `references/masters.md` (what the best storytellers do), `references/shapes.md` (12 story shapes), `references/retention.md` (where viewers leave), `references/craft-and-anti-slop.md` (line craft and the slop list), and `references/script-format.md` (the file format). The finished example is `references/example-buffett.md`, including its v2 → v3 redraft.

`CHECK` = this skill's base directory + `/scripts/script_check.py` (run with `python3`). Without a code tool, do its checks by hand: the retention map, slop list, cues, sources and length. The film's folder defaults to `./films/<slug>/`, with `script.md` inside it; `./films/STORY-LOG.md` lists past films. In a chat without files, keep the script and the story log in the conversation and give the person `script.md` to download.

## 1. Understand and research (no prose yet)
- Read or watch what the person gave. Research the facts; every claim goes into `## Facts` with source and date. Check that the story is still true *today* (people die, deals change), and correct the person's numbers when sources differ, saying so.
- Settle the audience and language (default US English), the length (Short 40–60 s, or long-form), the aspect (16:9 default) and the one question the viewer will have answered. Ask at most 3 questions, only for what you can't infer.

## 2. Find the story inside the facts
Write these down for yourself first:
- **Who** we follow, **what they want**, **what's in the way** (often their own flaw), **what's at stake**, the **surprising truth** at the centre, and the **final image**.
- **The shape:** score the raw material in `shapes.md`, pick the best shape, and check `STORY-LOG.md` so you don't repeat the last two films' shape, opening move, device or ending.

Then show the person (`status: DRAFT v0`):
- **2–3 shape options**, each one sentence on how the film would feel told that way, plus your recommendation;
- **3 hooks** for the recommended shape, each with a different opening move;
- **the spine** in one breath (but / so / because), the **device**, and the **ending image**.

Wait for their pick or notes. No full script before this.

## 3. Beat sheet, then prose
1. **Beat sheet:** list every planned line as `### Lnn | Sn`, with a one-line VO stub and its `BEAT:` tag. Fill the `## Loops` ledger. Run `python3 "$CHECK" script.md` and read the **retention map**. Fix sags, context cliffs and loop gaps *here*, while it's cheap: move reveals, merge context into choices, add turns.
2. **Prose:** write every line in full (VO with `{cue}` words, CUE, SHOW, SFX, SOURCE, BEAT) in the voice of a sharp person telling a story they love.
3. **The seven craft passes** (`craft-and-anti-slop.md`): causality, loops, specificity, picture, cut 10–15%, ear, facts.
4. **The phone test** (`retention.md`): three viewers, chunk by chunk. Write the `## Phone test` table and fix every "reaching for the phone". Re-run the checker until it shows no SAG, CONTEXT CLIFF, NO OPEN LOOP or slop warnings, or until you can say exactly why a remaining one is deliberate.

Show the person (`status: DRAFT v1`):
- the hook and the first 30 seconds as they'll be heard;
- the chapter or scene flow, one line each, with the question that pulls into the next;
- the retention map;
- anything you're unsure about.

Point to `script.md` for the full text.

## 4. Redraft with their notes (v2, v3…)
- Apply exactly what they asked. If a note forces another change, say so. Never silently rewrite lines they didn't mention.
- When the note is a feeling ("boring", "doesn't flow", "too AI", "too fast"), don't polish sentences. Diagnose it with the map and the phone test, then restructure:

| they say | usually means | fix |
|---|---|---|
| "boring here" | no reward for 30 s+, or a context cliff | add a turn, reveal or joke; attach context to a choice; cut |
| "doesn't flow" | beats joined by "and then"; a loop closed with no new one | rebuild the causal chain; plant the next question before closing the last |
| "sounds like AI" | summary instead of scene, symmetric sentences, grand words, morals | dramatise one moment; vary rhythm; concrete nouns; delete the moral |
| "confusing" | two new names or numbers per line; time jumps without markers | one new thing per line; on-screen dates and labels; a picture for the mechanism |
| "too slow at the start" | the promise or paradox lands after 30 s | merge the opening lines; open on the strangest true thing |
| "the ending is flat" | summary or moral; no callback | end on a callback to the opening image, or a final turn, then one quiet line |

- Bump the status (`DRAFT v2`…), add a `## Changes` entry saying what changed and *why* (with the before and after of the map when structure changed), re-run all checks, and show only what changed.

## 5. Approve and lock (FINAL)
When they approve ("approved", "final", "lock it", "go"):
1. Set `status: FINAL` and date it in `## Changes`.
2. Run `python3 "$CHECK" script.md --final`, which writes `script.json` (zero errors required).
3. Add one line to `films/STORY-LOG.md`: date | slug | shape | opening | device | ending.
4. Tell them it's locked and ready for the video skill.

After FINAL, any change means a new draft and a new approval.

## Non-negotiables
- One person or object to follow; but / so / because between beats.
- The paradox or stakes land in the first 30 s.
- A reward every 20–30 s (Shorts: 8–12 s); always one open loop.
- Every line has a picture (CUE). Spoken, plain words. No slop list phrases.
- Real people only say what sources show; allegations are labelled; denials included.
- Ask the person for their own one-line take when the story invites an opinion; never invent opinions for them.
