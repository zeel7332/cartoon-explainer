---
name: video
description: Build the cartoon-explainer film from a FINAL script.md (made with the script skill) - voiceover, word-synced cues, flat-vector caricature scenes in HyperFrames, music and sound effects, render and review. Use for "make the video", "build the film from this script", "animate the approved script", "change scene 3 / redo the map", "swap the voice", or any edit to a film built with this plugin. Requires the script's status to be FINAL.
---

# Video: FINAL script → finished film

`KIT` = this skill's base directory + `/../../kit`. Tools are Python 3 scripts in `$KIT/tools/`; rendering uses `npx hyperframes` (HyperFrames). If the HyperFrames skills are installed, follow their render contract too.

## 0. Preconditions
- `script.md` has `status: FINAL` and `script.json` exists beside it. If not, stop and use the script skill. Never build from a draft.
- Tools: `node`/`npx`, `ffmpeg`, `python3`. Voice key: `ELEVENLABS_API_KEY` in `elevenlabs.env` next to the film folder (or `~/.config/cartoon-explainer/elevenlabs.env`), or `SARVAM_API_KEY` for Hindi. If one is missing, tell the person exactly which file and line to add, and wait.
- Music and sound effects: `npx hyperframes auth status`. A free HeyGen sign-in gives the music and SFX catalog.

## 1. Voice → word cues → project (automatic)
```bash
cd <film_dir>
python3 "$KIT/tools/voice.py" .        # one take per line → assets/audio/voice.wav + voice/timing.json
python3 "$KIT/tools/word_cues.py" .    # transcribes, finds every {cue} word → assets/cues.js
python3 "$KIT/tools/film.py" .         # project files, one scene file per scene, index.html
```
`word_cues.py` prints every scene window and cue time. If it warns that a cue was *estimated*, the voice skipped or changed that word: fix the line or the voice before building. To change the voice later, rerun these three; scenes follow automatically because they read `CUE()`.

## 2. Build each scene (the creative part)
`film.py` copied each scene's set from the catalog into `assets/scenes/S<n>.js` (or the blank template for `new: …`). Now make each one show exactly what the script's `CUE` lines say:
- Read `references/sets.md` for what each set already does, `references/rig.md` for the drawing and animation API, `references/style.md` for the look rules (mandatory).
- **Every timed event uses the script's words:** `const T = CUE("banned")`, `SCENE("S2").start`, `LINE("L05").end`. Never type seconds that come from the voice.
- Characters: real people get the template body plus 3–4 markers from the `## Cast` line (hair, glasses, signature clothes, colours). Generic people use `RIG.makePerson`. Draw new props with `RIG.el`.
- Labels and on-screen text come from `SHOW:`; land them on their cue, hold them, never let them float.
- One scene file at a time: edit, then snapshot it (`npx hyperframes snapshot --at <t1,t2,…>`) at its cue times, look, fix, move on.
- Film-specific HTML overlays (a news chyron, a date type-on, end lines) go in `assets/overlay.js` (see `examples/nvidia/overlay.js`); rerun `film.py` to include it. Tweaks to scene windows or notes go in `assets/film.overrides.js`.

## 3. Sound
Write `sfx.json` from the script's `SFX:` lines (format in `references/sound.md`): music bed, then one entry per effect, with `at` set to the cue word so the hit lands on it. Fetch music with:
```bash
npx hyperframes media-use resolve --project . --type bgm --intent "<script's music: line>"
```
then copy it into `assets/audio/`. Then run:
```bash
python3 "$KIT/tools/sfx.py" .
```

## 4. Check, render, review
```bash
npx hyperframes check                 # fix errors; "dead_stretch" warnings are false for SVG scenes
npx hyperframes render -o renders/<slug>-v1.mp4
npx hyperframes audio renders/<slug>-v1.mp4 --json   # loudness about -16 to -14 LUFS, no clipping
```
Then go through `references/review.md`: a contact sheet of frames at every cue time, every seam, the first and last 3 s, and phone-size readability. Fix, re-render, and show the person the video with a short list of what's in it and what you'd improve next.

## Edits after delivery
- **"Change scene X":** edit `assets/scenes/SX.js` only, snapshot it, then re-render.
- **"Change a line":** that's a script change. Do it with the script skill (new draft → approve → FINAL), then rerun step 1 (only changed lines are re-voiced) and check that scene's cues.
- **"Swap the voice":** set `voice:` in the script frontmatter, then rerun step 1.
