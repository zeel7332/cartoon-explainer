#!/usr/bin/env python3
"""Make the voiceover for a FINAL script: one take per line, joined with natural pauses.

  python3 voice.py <film_dir>                 # uses `voice:` from script.json
  python3 voice.py <film_dir> --voice elevenlabs:<voice_id> --speed 1.1

Providers (the `voice:` field):
  elevenlabs:<voice_id>   key ELEVENLABS_API_KEY  (US/UK English; default narrator Brian = nPczCjzI2devNBz1zQrb)
  sarvam:<speaker>        key SARVAM_API_KEY      (Hindi / Hinglish; e.g. sarvam:shubh)
  file:<path.wav>         a recording of the whole script you made yourself (timings come from word_cues.py)
Keys are looked up in: the environment, then `elevenlabs.env` / `sarvam.env` / `.env` in the film folder or any
parent folder, then ~/.config/cartoon-explainer/. Keys are never printed.
Writes assets/audio/voice.wav and voice/timing.json. Takes are cached, so re-running only fetches changed lines.
"""
import argparse, base64, hashlib, json, os, re, subprocess, sys, urllib.request, urllib.error

def find_key(name, film):
    if os.environ.get(name): return os.environ[name]
    d = os.path.abspath(film); cands = []
    while True:
        cands += [os.path.join(d, f) for f in (name.split("_")[0].lower() + ".env", ".env")]
        nd = os.path.dirname(d)
        if nd == d: break
        d = nd
    cands.append(os.path.expanduser("~/.config/cartoon-explainer/" + name.split("_")[0].lower() + ".env"))
    for c in cands:
        if os.path.exists(c):
            m = re.search(rf"^{name}=(.*)$", open(c).read(), re.M)
            if m and m.group(1).strip(): return m.group(1).strip().strip('"').strip("'")
    sys.exit(f"{name} not found. Put `{name}=...` in {name.split('_')[0].lower()}.env next to the film folder (see README).")

def http(url, body, headers):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json", **headers})
    try:
        with urllib.request.urlopen(req, timeout=180) as r: return r.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} from {url.split('/')[2]}: {e.read().decode()[:300]}")

def ff(*a): subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *a], check=True)
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).strip())

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("film"); ap.add_argument("--voice"); ap.add_argument("--speed", type=float)
    ap.add_argument("--gap", type=float, default=0.3); ap.add_argument("--scene-gap", type=float, default=0.55); ap.add_argument("--lead", type=float, default=0.35)
    a = ap.parse_args()
    film = os.path.abspath(a.film); S = json.load(open(os.path.join(film, "script.json"), encoding="utf-8"))
    meta = S["meta"]; voice = a.voice or meta.get("voice", "elevenlabs:nPczCjzI2devNBz1zQrb")
    speed = a.speed or float(meta.get("voice_speed", "1.0") or 1.0)
    prov, _, vid = voice.partition(":")
    os.makedirs(os.path.join(film, "voice", "takes"), exist_ok=True); os.makedirs(os.path.join(film, "assets", "audio"), exist_ok=True)
    out = os.path.join(film, "assets", "audio", "voice.wav")
    if prov == "file":
        src = vid if os.path.isabs(vid) else os.path.join(film, vid)
        ff("-i", src, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", "-ac", "1", out)
        json.dump({"voice": voice, "total": round(dur(out), 3), "lines": [], "from_file": True}, open(os.path.join(film, "voice", "timing.json"), "w"), indent=1)
        print("copied your recording; run word_cues.py next (it finds line times from the transcript)"); return
    key = find_key("ELEVENLABS_API_KEY" if prov == "elevenlabs" else "SARVAM_API_KEY", film)
    parts, timing, t, prev_scene = [], [], a.lead, None
    def sil(p, s): ff("-f", "lavfi", "-t", f"{s:.3f}", "-i", "anullsrc=r=44100:cl=mono", p)
    sil(os.path.join(film, "voice", "takes", "lead.wav"), a.lead); parts.append(os.path.join(film, "voice", "takes", "lead.wav"))
    for i, L in enumerate(S["lines"]):
        h = hashlib.sha1(f"{voice}|{speed}|{L['vo']}".encode()).hexdigest()[:10]
        raw = os.path.join(film, "voice", "takes", f"{L['id']}_{h}.raw"); clean = os.path.join(film, "voice", "takes", f"{L['id']}_{h}.wav")
        if not os.path.exists(raw):
            if prov == "elevenlabs":
                b = http(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128",
                         {"text": L["vo"], "model_id": meta.get("voice_model", "eleven_multilingual_v2"),
                          "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True, "speed": speed}},
                         {"xi-api-key": key})
            elif prov == "sarvam":
                lang = "hi-IN" if meta.get("language", "").startswith(("hi", "hinglish")) else "en-IN"
                b = base64.b64decode(json.loads(http("https://api.sarvam.ai/text-to-speech", {"text": L["vo"], "language_code": lang, "model": "bulbul:v3",
                         "speaker": vid, "pace": speed, "speech_sample_rate": 44100, "output_audio_codec": "wav"}, {"api-subscription-key": key}))["audios"][0])
            else: sys.exit(f"unknown voice provider '{prov}'")
            open(raw, "wb").write(b)
        ff("-i", raw, "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse", "-ar", "44100", "-ac", "1", clean)
        if i:
            g = a.scene_gap if L["scene"] != prev_scene else a.gap
            gp = os.path.join(film, "voice", "takes", f"gap_{i}.wav"); sil(gp, g); parts.append(gp); t += g
        d = dur(clean); timing.append({"id": L["id"], "scene": L["scene"], "start": round(t, 3), "end": round(t + d, 3), "text": L["vo"]})
        parts.append(clean); t += d; prev_scene = L["scene"]
        print(f"{L['id']} {timing[-1]['start']:6.2f}–{timing[-1]['end']:6.2f}  {L['vo'][:60]}")
    lst = os.path.join(film, "voice", "takes", "concat.txt")
    with open(lst, "w") as f:
        for p in parts: f.write(f"file '{p}'\n")
    ff("-f", "concat", "-safe", "0", "-i", lst, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", "-ac", "1", out)
    json.dump({"voice": voice, "speed": speed, "total": round(dur(out), 3), "lines": timing}, open(os.path.join(film, "voice", "timing.json"), "w"), indent=1)
    print(f"wrote {out} ({dur(out):.2f}s). Next: word_cues.py")

if __name__ == "__main__":
    main()
