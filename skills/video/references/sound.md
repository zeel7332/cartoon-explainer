# Sound

A film over 15 s gets a music bed and a sound on its visible actions. Each sound has a cause on screen; too many sounds read as a template.

## Music
Search the HeyGen catalog with the script's `music:` line (describe the feel and tempo, not the subject). It's free with a sign-in:
```bash
npx hyperframes media-use resolve --project . --type bgm --intent "investigative documentary score, tense synth pads, 90 bpm, no vocals"
```
Copy the resulting file to `assets/audio/bgm.wav`. Check its energy per 5 s window (`ffmpeg -ss N -t 5 -i bgm.wav -af volumedetect -f null -`) and set `media_start` so the track's strong section plays and its natural drop lands on the closing line.

## sfx.json
```json
{
  "volume_scale": 0.7,
  "music": {"file": "bgm.wav", "volume": 0.15, "media_start": 2.0, "fade_in": 0.6, "fade_out": 2.2},
  "sounds": [
    {"file": "night.mp3", "at": 0, "volume": 0.28, "bed": true, "dur": 9.4},
    {"file": "shutter.mp3", "at": "L04:banned", "offset": -0.03, "volume": 0.85},
    {"intent": "rubber stamp hit on paper", "at": "banned", "offset": 0.1, "volume": 0.7}
  ]
}
```
- **`at`:** a cue word (`"banned"` or `"L04:banned"`) or seconds. **`offset`:** shift in seconds. The sound's measured peak lands one frame after that moment.
- **`bed: true`:** starts exactly at `at`, for ambience.
- **`intent`:** fetches a new effect from the catalog.
- **Bundled effects** (from the HyperFrames skill): whoosh, whoosh-short, whoosh-cinematic, pop, click, click-soft, impact-bass-1/2, riser, typing, key-press, notification, glitch-1/2/3.
- Rotate two or three takes of a repeated sound. A riser goes into the one payoff of the film only.

## Levels
Voice 1.0 × volume_scale, music about 0.15 × scale, hits 3–6 dB over the bed. Target −16 to −14 LUFS and true peak ≤ −1 dB, checked with `npx hyperframes audio <video> --json`. Say "measured, not heard" when you report it.
