# cartoon-explainer

Turn any story into a flat-vector caricature explainer film with Claude Code: a 2D cartoon style with famous-person caricatures, a recurring hero character, camera moves, sound design and a narrated voice.

Two skills, one workflow:

| Step | What happens | Skill |
|---|---|---|
| 1 | You give a story (topic, article, link, notes, voice memo). Claude researches it, finds the story inside the facts, and proposes **2–3 story shapes, 3 hooks and the spine**. Every film gets a different shape from the last two. | `/cartoon-explainer:script` |
| 2 | Claude writes the full script (DRAFT v1): every line has its picture, cue words, source and story beat. Before you see it, it is checked with a **retention map** (where the film would sag) and a **phone test** (three imaginary viewers say where they'd get bored), and fixed. You give notes. | script |
| 3 | Claude applies the notes (v2, v3…, with a change log) until you say **"approved"**. The script is locked as **FINAL**. | script |
| 4 | Claude builds the film from the FINAL script: voice → word-synced cues → scenes → music and SFX → render → review. | `/cartoon-explainer:video` |

The FINAL script (`script.md`) is the contract. Cue words are marked in the narration like `{banned}`, and the video syncs each action to the moment that word is spoken, whatever voice reads it.

## Install

**You need:** Claude Code, Node.js 18+, ffmpeg, Python 3 (macOS: `brew install node ffmpeg python`).

From GitHub (private repo: ask the owner to add your GitHub username as a collaborator first):
```
/plugin marketplace add zeel7332/cartoon-explainer
/plugin install cartoon-explainer@cartoon-explainer-market
```
From a local folder (for example a copy someone sent you):
```
/plugin marketplace add /path/to/cartoon-explainer
/plugin install cartoon-explainer@cartoon-explainer-market
```
Updates: `/plugin marketplace update cartoon-explainer-market`.

## Your own accounts (never shared)
- **Voice (ElevenLabs, US English):** create a file named `elevenlabs.env` in the folder where you keep your films (or at `~/.config/cartoon-explainer/elevenlabs.env`) containing one line: `ELEVENLABS_API_KEY=your-key`. The free tier covers several short films a month.
  - The default narrator is "Brian" (deep US documentary voice); change it with `voice:` in the script.
  - Hindi or Hinglish: `voice: sarvam:shubh` and a `sarvam.env` with `SARVAM_API_KEY=…`.
  - Your own recording: `voice: file:my-take.wav`.
- **Music and sound effects:** a free HeyGen sign-in, run once: `npx hyperframes auth login`.
- **Claude memory:** stays on your account. The style and workflow rules live in the skills, so everyone gets the same results.

## Use it
In Claude Code, in the folder where you keep films:
- "Write a script for a cartoon explainer about <story>. It's for a US audience, about 45 seconds."
- Give notes: "Make the hook scarier", "Cut line 6", "Simpler words in scene 3".
- "Approved." The script is locked as FINAL.
- "Make the video."

Each film lives in its own folder:
```
films/<slug>/
  script.md  script.json         ← the approved script (source of truth)
  voice/  assets/audio/voice.wav ← generated voice, transcript, cue times
  assets/scenes/S1.js …          ← this film's scenes (started from the set library, then adapted)
  assets/overlay.js              ← optional film-specific overlays (news chyron, dates, end lines)
  sfx.json                       ← music and sound effects, each tied to a cue word
  renders/<slug>-v1.mp4
```

## What's inside
```
skills/script/   story → hooks → drafts → FINAL (format spec, story craft rules)
skills/video/    FINAL script → film (style rules, set catalog, rig API, sound, review checklist)
kit/lib/         rig.js (characters), fx.js (camera, easing, grain, line boil), cues.js (CUE/LINE/SCENE)
kit/sets/        7 ready sets: night-exterior, border-road, keynote-stage, flap-board, dusk-skyline,
                 office-corridor, map-room, plus a blank starter
kit/tools/       script_check.py, voice.py, word_cues.py, film.py, sfx.py
examples/nvidia/ a complete worked example (script, overlays, sound list)
```

## Make it better together
- When a film produces a great new set (a courtroom, a stock exchange floor), copy it into `kit/sets/`, add a row to `skills/video/references/sets.md`, and push. Everyone gets it on the next update.
- When you find a rule that improves results ("hooks must name a person"), add it to the skill files rather than telling Claude each time.
- Keep keys out of the repo: never commit `*.env`.

## Share it for testing
Run `./build_dist.sh`. It writes two zips to `dist/`:
- **cartoon-explainer-script-<ver>.zip:** the script skill alone. Anyone can upload it to the Claude app (Settings → Capabilities → Skills → Upload skill) and use it in a normal chat. No coding needed.
- **cartoon-explainer-plugin-<ver>.zip:** the full plugin for Claude Code (script + video).

Send them with `dist/TESTERS.md` (setup steps, test tasks, feedback form). Bump `version` in `.claude-plugin/plugin.json` before each new round so testers know which build they have.
