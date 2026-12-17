#!/usr/bin/env python3
"""Fuehrt normalisierte Posts mehrerer Plattformen zusammen.

Entfernt Doppelte und schon gesehene Posts, filtert nach Zeitraum und
sortiert nach Engagement relativ zur eigenen Plattform. Nur Standardbibliothek.

Aufruf:
  merge.py norm-*.json --since 24h --seen ~/.trend-recherche/thema.json --top 60
"""
import argparse
import json
import math
import os
import re
import sys
import time
from datetime import datetime, timezone

GEWICHTE = {"views": 0.05, "likes": 1.0, "comments": 3.0, "shares": 4.0}


def parse_dauer(text):
    m = re.fullmatch(r"(\d+)\s*([hdw])", text.strip().lower())
    if not m:
        raise argparse.ArgumentTypeError("Zeitraum wie 24h, 3d oder 1w angeben")
    return int(m.group(1)) * {"h": 3600, "d": 86400, "w": 604800}[m.group(2)]


def zeitstempel(wert):
    if wert in (None, ""):
        return None
    if isinstance(wert, (int, float)):
        return float(wert) / (1000 if wert > 1e12 else 1)
    s = str(wert).strip()
    if s.isdigit():
        return zeitstempel(int(s))
    try:
        dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.timestamp()


def zahl(wert):
    try:
        return max(0.0, float(wert or 0))
    except (TypeError, ValueError):
        return 0.0


def schluessel(post):
    url = (post.get("url") or "").split("?")[0].rstrip("/").lower()
    return f"{post.get('platform', '?')}:{post.get('id') or url}"


def text_schluessel(post):
    return re.sub(r"\W+", " ", (post.get("text") or "").lower()).strip()[:80]


def laden(pfade):
    posts = []
    for pfad in pfade:
        with open(pfad, encoding="utf-8") as f:
            daten = json.load(f)
        if isinstance(daten, dict):
            daten = daten.get("posts") or daten.get("items") or []
        posts.extend(p for p in daten if isinstance(p, dict))
    return posts


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("dateien", nargs="+")
    ap.add_argument("--since", type=parse_dauer, default=parse_dauer("24h"))
    ap.add_argument("--seen", help="JSON-Datei mit schon gezeigten Posts")
    ap.add_argument("--top", type=int, default=60)
    ap.add_argument("--now", type=float, default=None, help="nur fuer Tests")
    args = ap.parse_args(argv)

    jetzt = args.now or time.time()
    gesehen = set()
    seen_pfad = os.path.expanduser(args.seen) if args.seen else None
    if seen_pfad and os.path.exists(seen_pfad):
        with open(seen_pfad, encoding="utf-8") as f:
            gesehen = set(json.load(f))

    eindeutig, texte = {}, set()
    alt = ohne_datum = doppelt = schon_gesehen = 0
    for p in laden(args.dateien):
        k = schluessel(p)
        if k in gesehen:
            schon_gesehen += 1
            continue
        ts = zeitstempel(p.get("created_at"))
        if ts is None:
            ohne_datum += 1
        elif jetzt - ts > args.since:
            alt += 1
            continue
        t = text_schluessel(p)
        if k in eindeutig or (len(t) > 20 and t in texte):
            doppelt += 1
            continue
        texte.add(t)
        p["_ts"] = ts
        p["_roh"] = sum(zahl(p.get(f)) * g for f, g in GEWICHTE.items())
        eindeutig[k] = p

    # Rang innerhalb der Plattform (0..1), damit Plattformen vergleichbar sind
    nach_plattform = {}
    for p in eindeutig.values():
        nach_plattform.setdefault(p.get("platform", "?"), []).append(p)
    for liste in nach_plattform.values():
        liste.sort(key=lambda p: p["_roh"])
        n = len(liste)
        for i, p in enumerate(liste):
            perzentil = (i + 1) / n
            # Absolute Reichweite zaehlt etwas mit, Frische ebenso
            stunden = (jetzt - p["_ts"]) / 3600 if p["_ts"] else 24
            frische = 1 / (1 + max(stunden, 0) / 48)
            p["score"] = round(
                0.7 * perzentil + 0.2 * min(math.log10(1 + p["_roh"]) / 6, 1) + 0.1 * frische, 4
            )

    ergebnis = sorted(eindeutig.values(), key=lambda p: p["score"], reverse=True)[: args.top]
    for p in ergebnis:
        p.pop("_roh", None)
        p.pop("_ts", None)

    if seen_pfad:
        os.makedirs(os.path.dirname(seen_pfad) or ".", exist_ok=True)
        with open(seen_pfad, "w", encoding="utf-8") as f:
            json.dump(sorted(gesehen | {schluessel(p) for p in ergebnis}), f)

    json.dump(ergebnis, sys.stdout, ensure_ascii=False, indent=1)
    print(
        f"\n# {len(ergebnis)} gezeigt · {len(eindeutig)} eindeutig · {alt} zu alt · "
        f"{doppelt} doppelt · {schon_gesehen} schon gesehen · {ohne_datum} ohne Datum · "
        f"Plattformen: {', '.join(sorted(nach_plattform))}",
        file=sys.stderr,
    )


if __name__ == "__main__":
    main()
