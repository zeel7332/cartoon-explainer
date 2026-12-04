# Review before showing the person

Make a contact sheet from the rendered file, not the preview:
```bash
mkdir -p renders/sheet && for t in <every cue time from word_cues.py> <each scene start+0.3> <last 0.5 s>; do
  ffmpeg -v error -ss $t -i renders/<file>.mp4 -frames:v 1 -vf "scale=480:-1,drawtext=text='$t':x=6:y=6:fontsize=22:fontcolor=yellow" renders/sheet/f_$t.png; done
ffmpeg -v error -y -pattern_type glob -i 'renders/sheet/f_*.png' -vf tile=4x4 renders/sheet.jpg
```
Look at it and check:
- [ ] Each `CUE` is visible on its word: the action has happened in the frame at the cue time, not before or after.
- [ ] No character or prop from another scene shows through. Scenes hide with `display`; never set `visibility="visible"` on a scene root.
- [ ] Nothing important is cut off at the frame edges; text is inside the title-safe 80%.
- [ ] No text overlaps another text, including the source note at the bottom right.
- [ ] Faces read: real people are recognisable from their markers; expressions match the line.
- [ ] Every seam has its transition; no jump where an element changes between the last frame of one scene and the first of the next.
- [ ] The opening frame is already interesting (no blank or black first second); the last line holds at least 2 s.
- [ ] Numbers on screen match the script's `SHOW:` and `## Facts`; allegations are labelled; the denial and "no charges" appear when the script has them.
- [ ] Audio: loudness in range, no clipping, the voice clearly above the music.
- [ ] At phone width (scale the sheet to 400 px wide), the key text is still readable.

Report to the person: what's in the film (scene by scene, one line each), what was measured, and the two or three things you'd improve next.
