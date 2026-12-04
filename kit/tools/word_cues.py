#!/usr/bin/env python3
"""Find the exact time of every word in the voiceover and write assets/cues.js for the scenes.

  python3 word_cues.py <film_dir> [--tail 1.6] [--engine auto|whisper|parakeet]

Transcribes assets/audio/voice.wav with `npx hyperframes transcribe`, aligns the transcript to the script's words
(numbers spoken as words still align, by interpolation), and writes:
  assets/cues.js      window.CUES = {duration, lines, scenes, cues, words}  (loaded by the film)
  voice/cues.json     the same data for tools (sfx.py, film.py)
Scenes then use CUE("banned") / CUE("L04:banned"), LINE("L04"), SCENE("S2") instead of hand-typed seconds.
"""
import argparse, json, os, re, subprocess, sys

norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("film"); ap.add_argument("--tail", type=float, default=1.6); ap.add_argument("--engine", default="auto")
    a = ap.parse_args(); film = os.path.abspath(a.film)
    S = json.load(open(os.path.join(film, "script.json"), encoding="utf-8"))
    T = json.load(open(os.path.join(film, "voice", "timing.json")))
    wav = os.path.join(film, "assets", "audio", "voice.wav")
    lang = S["meta"].get("language", "en-US")[:2]
    tr_path = os.path.join(film, "voice", "transcript.json")
    if not os.path.exists(tr_path) or os.path.getmtime(tr_path) < os.path.getmtime(wav):
        print("transcribing the voiceover (first run may download a speech model)…")
        r = subprocess.run(["npx", "--yes", "hyperframes@0.9.41", "transcribe", wav, "-l", "en" if lang == "en" else lang, "--engine", a.engine, "--json"],
                           cwd=film, capture_output=True, text=True)
        try: info = json.loads(r.stdout.strip().splitlines()[-1])
        except Exception: sys.exit("transcribe failed:\n" + r.stderr[-800:])
        os.replace(info["transcriptPath"], tr_path)
    tw = json.load(open(tr_path))
    if isinstance(tw, dict): tw = tw.get("words") or [w for s in tw.get("segments", []) for w in s.get("words", [])]
    tw = [{"w": norm(x.get("text") or x.get("word") or ""), "s": float(x["start"]), "e": float(x.get("end", x["start"]))} for x in tw]
    tw = [x for x in tw if x["w"]]
    # script words in order
    sw = []
    for L in S["lines"]:
        cues = {c["word"].lower() for c in L["cues"]}
        for raw in re.sub(r"\{([^}]+)\}", r"\1", L["vo_marked"]).split():
            sw.append({"line": L["id"], "raw": raw, "w": norm(raw), "cue": norm(raw) in {norm(c) for c in cues}})
    # greedy sequential alignment with lookahead
    j = 0
    for x in sw:
        if not x["w"]: continue
        for k in range(j, min(j + 7, len(tw))):
            a1, b1 = x["w"], tw[k]["w"]
            if a1 == b1 or (len(a1) > 3 and (b1.startswith(a1[:4]) or a1.startswith(b1[:4]))):
                x["s"], x["e"] = tw[k]["s"], tw[k]["e"]; j = k + 1; break
    # line windows: from timing.json when the voice was made per line, else from aligned words
    lines = {}
    tl = {l["id"]: l for l in T.get("lines", [])}
    # speech-to-text timestamps drift around pauses: a word heard outside its own line's window is re-estimated
    for x in sw:
        lw = tl.get(x["line"])
        if lw and "s" in x and not (lw["start"] - 0.15 <= x["s"] <= lw["end"] + 0.05): x.pop("s"); x.pop("e", None)
    for L in S["lines"]:
        ws = [x for x in sw if x["line"] == L["id"] and "s" in x]
        if L["id"] in tl: lines[L["id"]] = {"start": tl[L["id"]]["start"], "end": tl[L["id"]]["end"], "scene": L["scene"]}
        elif ws: lines[L["id"]] = {"start": ws[0]["s"], "end": ws[-1]["e"], "scene": L["scene"]}
    # interpolate unmatched words inside their line by character position
    for L in S["lines"]:
        ws = [x for x in sw if x["line"] == L["id"]]; lw = lines.get(L["id"])
        if not lw: continue
        tot = sum(len(x["raw"]) + 1 for x in ws) or 1; acc = 0
        for x in ws:
            if "s" not in x:
                x["s"] = round(lw["start"] + (lw["end"] - lw["start"]) * acc / tot, 3); x["e"] = x["s"] + 0.25; x["est"] = True
            acc += len(x["raw"]) + 1
    cues, missing = {}, []
    for x in sw:
        if x["cue"]:
            cues[f"{x['line']}:{x['w']}"] = round(x["s"], 3)
            cues.setdefault(x["w"], round(x["s"], 3))
            if x.get("est"): missing.append(f"{x['line']}:{x['raw']}")
    total = float(T.get("total") or max(l["end"] for l in lines.values()))
    order = [s["id"] for s in S["scenes"]]
    first = {}
    for L in S["lines"]:
        if L["id"] in lines: first.setdefault(L["scene"], lines[L["id"]]["start"])
    scenes, starts = {}, []
    for sid in order:
        if sid in first: starts.append((sid, 0.0 if not starts else round(max(0, first[sid] - 0.3), 3)))
    for i, (sid, st) in enumerate(starts):
        en = starts[i + 1][1] if i + 1 < len(starts) else round(total + a.tail, 3)
        sc = next(s for s in S["scenes"] if s["id"] == sid)
        scenes[sid] = {"start": st, "end": en, "set": sc["set"], "out": sc["out"]}
    duration = round(round((total + a.tail) * 30) / 30, 3)
    data = {"duration": duration, "voice_total": total, "lines": lines, "scenes": scenes, "cues": cues,
            "words": [[x["raw"], round(x["s"], 3), round(x["e"], 3), x["line"]] for x in sw]}
    json.dump(data, open(os.path.join(film, "voice", "cues.json"), "w"), indent=1)
    os.makedirs(os.path.join(film, "assets"), exist_ok=True)
    open(os.path.join(film, "assets", "cues.js"), "w").write("/* generated by word_cues.py: do not edit by hand */\nwindow.CUES = " + json.dumps(data) + ";\n")
    for sid, s in scenes.items(): print(f"{sid} {s['start']:6.2f}–{s['end']:6.2f}  {s['set']}  out:{s['out']}")
    for k, v in cues.items():
        if ":" in k: print(f"  cue {k:<26} {v:6.2f}s")
    if missing: print("warning: estimated (not heard in transcript):", ", ".join(missing))
    print(f"duration {duration}s · wrote assets/cues.js")

if __name__ == "__main__":
    main()
