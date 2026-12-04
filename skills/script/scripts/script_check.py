#!/usr/bin/env python3
"""Check a cartoon-explainer script.md, estimate its length, and (with --final) write script.json.

  python3 script_check.py films/x/script.md           # errors, warnings, length, retention map
  python3 script_check.py films/x/script.md --final   # also require status FINAL and write script.json
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
_sets_dir = os.path.normpath(os.path.join(HERE, "..", "..", "..", "kit", "sets"))   # present in the full plugin
SETS = sorted(f[:-3] for f in os.listdir(_sets_dir) if f.endswith(".js") and not f.startswith("_")) if os.path.isdir(_sets_dir) else None
OUTS = {"whip", "dip", "cut", "zoom-through", "window-zoom", "match", "end"}
WPS = {"en-US": 2.85, "en-GB": 2.75, "hi-IN": 2.5, "hinglish": 2.7}  # words/second at voice_speed 1.0


def parse(text):
    meta, sections, cur = {}, {}, None
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if m:
        for ln in m.group(1).splitlines():
            if ":" in ln and not ln.strip().startswith("#"):
                k, v = ln.split(":", 1)
                meta[k.strip()] = re.sub(r"\s+#.*$", "", v).strip()
        text = text[m.end():]
    for ln in text.splitlines():
        h = re.match(r"^##\s+(.+?)\s*$", ln)
        if h and not ln.startswith("###"):
            cur = h.group(1).strip().lower(); sections[cur] = []; continue
        if cur is not None: sections[cur].append(ln)
    return meta, sections


def rows(lines, n):
    out = []
    for ln in lines:
        if ln.strip().startswith("- ") and "|" in ln:
            parts = [p.strip() for p in ln.strip()[2:].split("|")]
            out.append(parts + [""] * (n - len(parts)))
    return out


def parse_lines(block):
    items, cur = [], None
    for ln in block:
        h = re.match(r"^###\s+(L\d+)\s*\|\s*(S\d+)\s*$", ln.strip())
        if h:
            cur = {"id": h.group(1), "scene": h.group(2), "vo_marked": "", "cues": [], "show": [], "sfx": [], "source": "", "beat": []}; items.append(cur); continue
        if not cur: continue
        s = ln.strip()
        if s.startswith("VO:"): cur["vo_marked"] = s[3:].strip()
        elif re.match(r"^CUE\s+\S+\s*:", s):
            w, act = re.match(r"^CUE\s+(\S+?)\s*:\s*(.*)$", s).groups(); cur["cues"].append({"word": w.strip("{}"), "action": act})
        elif s.startswith("SHOW:"): cur["show"] = [x.strip() for x in s[5:].split("·") if x.strip()]
        elif s.startswith("SFX:"): cur["sfx"] = [x.strip() for x in s[4:].split("·") if x.strip()]
        elif s.startswith("SOURCE:"): cur["source"] = s[7:].strip()
        elif s.startswith("BEAT:"): cur["beat"] = [x.strip().lower() for x in re.split(r"[,·/+]", s[5:]) if x.strip()]
    return items


REWARD = {"hook", "reveal", "turn", "payoff", "joke", "stakes"}
FUEL = {"question", "clue", "promise"}
COST = {"context", "breather", "reflection"}

def retention_map(lines, wps, total, loops_block, warns):
    if not lines: return ""
    tagged = [L for L in lines if L.get("beat")]
    if not tagged:
        warns.append("no BEAT tags: add `BEAT: …` to every line to get a retention map (references/retention.md)"); return ""
    miss = [L["id"] for L in lines if not L.get("beat")]
    if miss: warns.append("lines without BEAT: " + ", ".join(miss))
    short = total <= 90; budget = 12 if short else 30
    t = 0.6
    for L in lines:
        L["t0"] = t; t += len(L.get("vo", "").split()) / wps + 0.32; L["t1"] = t
    fmt = lambda x: f"{int(x // 60)}:{int(x % 60):02d}"
    # sags: time since the last reward
    last_t, last_id = 0.0, lines[0]["id"]
    for L in lines:
        if set(L.get("beat", [])) & REWARD:
            gap = L["t0"] - last_t
            if gap > budget: warns.append(f"SAG {fmt(last_t)}–{fmt(L['t0'])}: {gap:.0f}s with no reward after {last_id} (budget {budget}s); add a turn, reveal, joke or stakes, or cut")
            last_t, last_id = L["t1"], L["id"]
    if lines[-1]["t1"] - last_t > budget: warns.append(f"SAG at the end: {lines[-1]['t1'] - last_t:.0f}s with no reward after {last_id}")
    # context runs
    run = []
    for L in lines + [{"beat": ["end"], "t0": 0, "t1": 0, "id": ""}]:
        if L.get("beat") and set(L["beat"]) <= COST: run.append(L); continue
        if len(run) >= 3 or (run and run[-1]["t1"] - run[0]["t0"] > 15): warns.append(f"CONTEXT CLIFF {run[0]['id']}–{run[-1]['id']}: {len(run)} lines / {run[-1]['t1'] - run[0]['t0']:.0f}s of context; attach it to a choice or cut")
        run = []
    # first 30 s
    first = set(b for L in lines if L["t0"] < 30 for b in L.get("beat", []))
    if "hook" not in first: warns.append("no `hook` beat in the first 30 s")
    if not (first & {"question", "promise"}): warns.append("no `question` or `promise` in the first 30 s: the viewer needs a reason to stay")
    # open loops from the ledger
    idx = {L["id"]: i for i, L in enumerate(lines)}; spans = []
    for row in loops_block:
        if row.count("|") < 3 or set(row.replace("|", "").strip()) <= set("-: "): continue
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(cells) < 3 or cells[1].lower() == "line": continue
        a_ = re.findall(r"L(\d+)", cells[1]); b_ = re.findall(r"L(\d+)", cells[2])
        if a_ and b_:
            i0 = idx.get(f"L{a_[0]}"); i1 = idx.get(f"L{b_[-1]}")
            if i0 is not None and i1 is not None and i1 > i0: spans.append((i0, i1))
    if spans:
        dead = [L["id"] for i, L in enumerate(lines[:-2]) if i > 0 and not any(a0 <= i < b0 for a0, b0 in spans)]
        if dead: warns.append("NO OPEN LOOP at " + ", ".join(dead) + ": plant the next question before closing the last one")
    # ending
    tail = " ".join(L.get("vo", "").lower() for L in lines[int(len(lines) * 0.85):])
    for p_ in ["in conclusion", "to sum up", "in summary", "so, what can we learn", "the lesson"]:
        if p_ in tail: warns.append(f"false ending: '{p_}' near the end")
    # the map
    out = [f"retention map ({'Short' if short else 'long-form'}, reward budget {budget}s; █ reward · ▒ fuel · ░ cost):"]
    b0 = 0.0
    while b0 < lines[-1]["t1"]:
        ls = [L for L in lines if L["t0"] < b0 + 15 and L["t1"] > b0]
        tags = [b for L in ls for b in L.get("beat", [])]
        bar = "".join("█" if x in REWARD else "▒" if x in FUEL else "░" for x in tags)[:12]
        flag = "  ← no reward" if not (set(tags) & REWARD) else ""
        out.append(f"  {fmt(b0):>5} {bar:<12} {ls[0]['id'] if ls else ''}–{ls[-1]['id'] if ls else ''}{flag}")
        b0 += 15
    return "\n".join(out)

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    path = sys.argv[1]; final = "--final" in sys.argv
    meta, sec = parse(open(path, encoding="utf-8").read())
    errs, warns = [], []
    for k in ["title", "status", "language", "aspect", "voice"]:
        if k not in meta: errs.append(f"frontmatter is missing '{k}'")
    cast = [{"id": r[0], "kind": r[1], "name": r[2], "markers": r[3]} for r in rows(sec.get("cast", []), 4)]
    scenes = []
    for r in rows(sec.get("scenes", []), 4):
        oi = next((i for i, p in enumerate(r) if p.startswith("out:")), None)
        out = r[oi].replace("out:", "").strip() if oi is not None else "cut"
        if oi is not None and oi < 3: r = r[:oi] + [""] * (3 - oi) + r[oi:]
        scenes.append({"id": r[0], "set": r[1], "desc": r[2], "out": out})
        if not re.match(r"^S\d+$", r[0]): errs.append(f"scene id '{r[0]}' must look like S1")
        if SETS is not None and not (r[1] in SETS or r[1].startswith("new:")): warns.append(f"{r[0]}: set '{r[1]}' is not in the catalog ({', '.join(SETS)}); use one of those or 'new: <description>'")
        if out not in OUTS: warns.append(f"{r[0]}: transition '{out}' unknown (use {', '.join(sorted(OUTS))})")
    sids = {s["id"] for s in scenes}
    lines = parse_lines(sec.get("lines", []))
    if not lines: errs.append("no lines found (### L01 | S1 blocks under ## Lines)")
    seen, last_src, words = set(), "", 0
    for L in lines:
        if L["id"] in seen: errs.append(f"{L['id']} is used twice")
        seen.add(L["id"])
        if L["scene"] not in sids: errs.append(f"{L['id']}: scene {L['scene']} is not listed under ## Scenes")
        if not L["vo_marked"]: errs.append(f"{L['id']}: missing VO"); continue
        marked = re.findall(r"\{([^}]+)\}", L["vo_marked"])
        L["vo"] = re.sub(r"\{([^}]+)\}", r"\1", L["vo_marked"])
        words += len(L["vo"].split())
        cw = [c["word"] for c in L["cues"]]
        for w in marked:
            if " " in w.strip(): errs.append(f"{L['id']}: cue {{{w}}} must be a single word")
            if w not in cw: errs.append(f"{L['id']}: {{{w}}} has no 'CUE {w}:' line")
        for w in cw:
            if w not in marked: errs.append(f"{L['id']}: 'CUE {w}' but {{{w}}} is not marked in the VO")
        if not L["cues"]: warns.append(f"{L['id']}: no CUE: every line needs a picture that happens on a word")
        src = L["source"]
        if src.lower() == "same": src = last_src
        L["source"] = src
        if src: last_src = src
        elif re.search(r"\d|reported|according|said|allegedly", L["vo"], re.I): warns.append(f"{L['id']}: factual-looking line has no SOURCE")
    SLOP = ["let's dive", "in this video", "buckle up", "picture this", "imagine a world", "have you ever wondered", "today we're going", "here's the thing", "here's the kicker",
            "here's where it gets", "little did", "plot twist", "but wait", "you won't believe", "game-changer", "game changer", "revolutionary", "legendary", "iconic", "unprecedented",
            "the rest is history", "changed everything", "a testament to", "in the world of", "navigat", "landscape", "journey", "tapestry", "delve", "realm", "unlock", "harness",
            "fast forward", "and that's not all", "spoiler", "arguably", "one of the most", "the lesson here", "that teaches us", "it's worth noting", "needless to say"]
    for L in lines:
        low = L.get("vo", "").lower().replace("’", "'")
        for p in SLOP:
            if p in low: warns.append(f"{L['id']}: slop phrase '{p}': rewrite it as something only this story could say")
    if len(re.findall(r"\bit'?s not\b[^.]*,\s*it'?s\b", " ".join(L.get("vo", "") for L in lines), re.I)) > 1: warns.append("'It's not X, it's Y' used more than once")
    if "loops" not in sec or not any("|" in x for x in sec.get("loops", [])[2:]): warns.append("no ## Loops ledger: list every question you plant and the line that answers it")
    used = {L["scene"] for L in lines}
    for s in scenes:
        if s["id"] not in used: warns.append(f"{s['id']} has no lines")
    lang = meta.get("language", "en-US"); wps = WPS.get(lang, 2.8) * float(meta.get("voice_speed", "1") or 1)
    est = words / wps + 0.32 * len(lines) + 0.6
    tgt = float(meta.get("target_seconds", "0") or 0)
    shape = meta.get("shape", "").strip().lower()
    SHAPES = ["outcome-first", "mystery", "investigation", "follow-the-object", "clock", "two-hander", "myth-break", "rise-fall", "second-person", "anomalies", "thought-experiment", "wager"]
    if not shape: warns.append("no 'shape:' in frontmatter: choose one from references/shapes.md")
    elif shape not in SHAPES: warns.append(f"shape '{shape}' unknown ({', '.join(SHAPES)})")
    log = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(path))), "STORY-LOG.md")
    if shape and os.path.exists(log):
        title_slug = os.path.basename(os.path.dirname(os.path.abspath(path)))
        prev = [ln.split("|") for ln in open(log, encoding="utf-8").read().splitlines() if ln.count("|") >= 2 and title_slug not in ln]
        recent = [p[2].strip().lower() for p in prev[-2:]]
        if shape in recent: warns.append(f"shape '{shape}' was used in one of the last two films (STORY-LOG.md): tell this story a different way")
    retention = retention_map(lines, wps, tgt or est, sec.get("loops", []), warns)
    status = meta.get("status", "")
    if final and status.upper() != "FINAL": errs.append(f"status is '{status}': set 'status: FINAL' only after the person approves")
    print(f"{meta.get('title','(untitled)')} · {status} · {len(scenes)} scenes · {len(lines)} lines · {words} words · ≈{est:.0f}s" + (f" (target {tgt:.0f}s)" if tgt else ""))
    if tgt and abs(est - tgt) / tgt > 0.15: warns.append(f"estimated {est:.0f}s vs target {tgt:.0f}s: trim or add about {abs(est - tgt) * wps:.0f} words")
    if retention: print(retention)
    for e in errs: print("ERROR  ", e)
    for w in warns: print("warning", w)
    if final:
        if errs: sys.exit("not written: fix the errors first")
        out = {"meta": meta, "question": "\n".join(sec.get("question", [])).strip(), "spine": "\n".join(sec.get("spine", [])).strip(),
               "device": "\n".join(sec.get("device", [])).strip(), "cast": cast, "scenes": scenes, "lines": lines,
               "words": words, "estimated_seconds": round(est, 1)}
        jp = os.path.join(os.path.dirname(os.path.abspath(path)), "script.json")
        json.dump(out, open(jp, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print("wrote", jp)
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
