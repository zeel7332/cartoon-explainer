#!/usr/bin/env python3
"""Place music and sound effects from sfx.json into index.html, each hit landing on its word.

  python3 sfx.py <film_dir>

sfx.json (in the film folder):
{
  "volume_scale": 0.7,
  "music": {"file": "bgm.wav", "volume": 0.15, "media_start": 2.0, "fade_in": 0.6, "fade_out": 2.2},
  "sounds": [
    {"file": "shutter.mp3", "at": "L04:banned", "volume": 0.85},          // peak lands on the cue word
    {"file": "stamp.mp3",   "at": "banned", "offset": 0.1, "volume": 0.7},
    {"file": "night.mp3",   "at": 0, "volume": 0.28, "bed": true, "dur": 9.4}, // bed: starts at `at`, no peak alignment
    {"intent": "glass door sliding closed", "at": 0.6, "volume": 0.5}     // fetched from the HyperFrames catalog
  ]
}
Files are looked for in assets/audio/, then the bundled HyperFrames sfx folder. `intent` fetches a new effect with
`npx hyperframes media-use resolve` (free with a HeyGen sign-in). Peaks are measured once and cached.
"""
import glob, json, os, re, shutil, subprocess, sys

def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).strip())

def main():
    film = os.path.abspath(sys.argv[1]); cfg = json.load(open(os.path.join(film, "sfx.json")))
    C = json.load(open(os.path.join(film, "voice", "cues.json"))); D = C["duration"]
    aud = os.path.join(film, "assets", "audio"); os.makedirs(aud, exist_ok=True)
    bundled = sorted(glob.glob(os.path.expanduser("~/.claude/skills/media-use/audio/assets/sfx")) + glob.glob(os.path.expanduser("~/.claude/plugins/**/media-use/audio/assets/sfx"), recursive=True))
    peaks_p = os.path.join(film, "voice", "sfx_peaks.json"); peaks = json.load(open(peaks_p)) if os.path.exists(peaks_p) else {}
    scale = cfg.get("volume_scale", 1.0)
    def when(at):
        if isinstance(at, (int, float)): return float(at)
        k = at.split(":"); key = (k[0].upper() + ":" + re.sub(r"[^a-z0-9]", "", k[1].lower())) if len(k) > 1 else re.sub(r"[^a-z0-9]", "", at.lower())
        if key not in C["cues"]: sys.exit(f"sfx.json: cue '{at}' is not a marked cue word in the script")
        return C["cues"][key]
    def locate(s):
        if s.get("intent"):
            r = subprocess.run(["npx", "--yes", "hyperframes@0.9.41", "media-use", "resolve", "--project", film, "--type", "sfx", "--intent", s["intent"], "--json"], capture_output=True, text=True)
            try: p = json.loads(r.stdout.strip().splitlines()[-1])["path"]
            except Exception: sys.exit("could not fetch sfx: " + s["intent"] + "\n" + r.stderr[-400:])
            name = re.sub(r"[^a-z0-9]+", "-", s["intent"].lower())[:40] + os.path.splitext(p)[1]
            shutil.copy(os.path.join(film, p) if not os.path.isabs(p) else p, os.path.join(aud, name)); return name
        f = s["file"]
        if os.path.exists(os.path.join(aud, f)): return f
        for b in bundled:
            if os.path.exists(os.path.join(b, f)): shutil.copy(os.path.join(b, f), aud); return f
        sys.exit(f"sfx file not found: {f}")
    def peak(f):
        if f not in peaks:
            r = subprocess.run(["npx", "--yes", "hyperframes@0.9.41", "audio", os.path.join(aud, f), "--json"], capture_output=True, text=True, cwd=film)
            try: peaks[f] = json.loads(r.stdout)["items"][0]["moments"].get("peak") or 0.0
            except Exception: peaks[f] = 0.0
        return peaks[f]
    tags, ends = [], {}
    def track(st, d):
        tr = 3
        while ends.get(tr, -1) > st - 0.01: tr += 1
        ends[tr] = st + d; return tr
    m = cfg.get("music")
    if m:
        f = locate(m) if (m.get("file") or m.get("intent")) else None
        if f:
            tags.append(f'      <audio id="a-music" class="clip" src="assets/audio/{f}" data-start="0" data-media-start="{m.get("media_start", 0)}" data-duration="{D}" data-volume="{round(m.get("volume", 0.15) * scale, 3)}" data-fade-in="{m.get("fade_in", 0.6)}" data-fade-out="{m.get("fade_out", 2.0)}" data-track-index="2"></audio>')
    for i, s in enumerate(sorted(cfg.get("sounds", []), key=lambda s: when(s["at"]))):
        f = locate(s); t = when(s["at"]) + s.get("offset", 0.0)
        st = t if s.get("bed") else max(0.0, t + 1 / 30 - peak(f))
        d = min(s.get("dur", 99), dur(os.path.join(aud, f)), D - st)
        if d <= 0.05: continue
        tags.append(f'      <audio id="sfx{i:02d}" class="clip" src="assets/audio/{f}" data-start="{round(st, 3)}" data-duration="{round(d, 3)}" data-volume="{round(s.get("volume", 0.5) * scale, 3)}" data-track-index="{track(st, d)}"></audio>')
    json.dump(peaks, open(peaks_p, "w"), indent=1)
    idx = os.path.join(film, "index.html"); h = open(idx).read()
    block = "      <!-- SFX:BEGIN -->\n" + "\n".join(tags) + "\n      <!-- SFX:END -->"
    h = re.sub(r"[ \t]*<!-- SFX:BEGIN -->.*?<!-- SFX:END -->", lambda _: block, h, flags=re.S)
    h = re.sub(r'(<audio id="a-voice"[^>]*data-volume=")[\d.]+', lambda mm: mm.group(1) + str(round(1.0 * scale, 3)), h)
    open(idx, "w").write(h); print(f"placed {len(tags)} audio clips into index.html")

if __name__ == "__main__":
    main()
