# Example: "The Chips Were the Story" (47 s, 16:9)

A complete film built with this plugin. To rebuild it (uses about 1,000 ElevenLabs characters):
```bash
mkdir -p films/nvidia && cp examples/nvidia/* films/nvidia/ && cd films/nvidia
python3 $KIT/tools/script_check.py script.md --final
python3 $KIT/tools/voice.py . && python3 $KIT/tools/word_cues.py . && python3 $KIT/tools/film.py .
# fetch a music bed into assets/audio/bgm.wav (see skills/video/references/sound.md); the other sounds in sfx.json
# (shutter, buzz, thud, door, stamp, boing, needle, night, coin) are fetched with `media-use resolve` intents or swapped for bundled ones
python3 $KIT/tools/sfx.py . && npx hyperframes render -o renders/nvidia.mp4
```
Files: `script.md` (the FINAL script), `overlay.js` (date type-on, news chyron, end lines), `film.overrides.js` (S8 reuses S1's set), `sfx.json`.
