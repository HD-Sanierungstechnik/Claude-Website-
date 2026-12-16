#!/usr/bin/env python3
"""Trend-Radar: findet neue Videos beobachteter Creator und wertet sie aus.

Läuft komplett in der Cloud (kein Mac nötig), nur kostenlose Werkzeuge:
yt-dlp (Download), ffmpeg (Frames), faster-whisper (Transkript, lokal).

Befehle:
  setup                       Abhängigkeiten installieren / aktualisieren
  scan [--days N]             Neue Videos der Creator aus quellen.json auflisten (JSON)
  analyze URL --out DIR       Video laden, Transkript + Frames erzeugen, Video wieder löschen
  seen-add URL [URL ...]      URLs als ausgewertet merken
  seen-check URL              Exit 0, wenn schon gesehen

Zustand (gesehen.json) liegt in den Projektdateien, damit er Läufe überdauert.
"""
import argparse
import datetime as dt
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent
QUELLEN = HERE / "quellen.json"
STATE_DIR = Path(os.environ.get("RADAR_STATE", "/mnt/project-files/trend-radar"))
SEEN = STATE_DIR / "gesehen.json"
UA = {"User-Agent": "Mozilla/5.0"}


def sh(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def load_seen():
    if SEEN.exists():
        return json.loads(SEEN.read_text())
    return {}


def norm(url):
    m = re.search(r"(?:v=|youtu\.be/|shorts/)([\w-]{11})", url)
    if m:
        return "yt:" + m.group(1)
    m = re.search(r"tiktok\.com/.*/video/(\d+)", url)
    if m:
        return "tt:" + m.group(1)
    m = re.search(r"instagram\.com/(?:reel|p)/([\w-]+)", url)
    if m:
        return "ig:" + m.group(1)
    m = re.search(r"(?:x|twitter)\.com/.*/status/(\d+)", url)
    if m:
        return "x:" + m.group(1)
    return url.split("?")[0]


def cmd_setup(_):
    r = sh([sys.executable, "-m", "pip", "install", "-q", "-U", "yt-dlp", "faster-whisper"])
    print(r.stdout[-500:], r.stderr[-500:])
    print("yt-dlp", sh(["yt-dlp", "--version"]).stdout.strip())
    print("ffmpeg", "ok" if shutil.which("ffmpeg") else "FEHLT")


def yt_channel_id(handle):
    req = urllib.request.Request(f"https://www.youtube.com/@{handle}", headers=UA)
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    m = re.search(r'"externalId":"(UC[\w-]+)"', html)
    return m.group(1) if m else None


def _alter_tage(text):
    """'8h ago', '2 days ago', 'vor 3 Tagen' -> Alter in Tagen (grob)."""
    m = re.search(r"(\d+)\s*(min|h|hour|Std|day|Tag|week|Woche|month|Monat|year|Jahr)", text or "")
    if not m:
        return 999
    n, e = int(m.group(1)), m.group(2).lower()
    f = {"min": 1 / 1440, "h": 1 / 24, "hour": 1 / 24, "std": 1 / 24, "day": 1, "tag": 1,
         "week": 7, "woche": 7, "month": 30, "monat": 30, "year": 365, "jahr": 365}
    return n * f.get(e, 999)


def scan_youtube_seite(src, since, seen, out):
    req = urllib.request.Request(f"https://www.youtube.com/@{src['handle']}/videos",
                                 headers={**UA, "Accept-Language": "en"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    data = json.loads(re.search(r"var ytInitialData = (\{.*?\});</script>", html).group(1))
    funde = []

    def walk(o):
        if isinstance(o, dict):
            if "lockupViewModel" in o:
                funde.append(o["lockupViewModel"])
                return
            for x in o.values():
                walk(x)
        elif isinstance(o, list):
            for x in o:
                walk(x)
    walk(data)
    max_tage = (dt.datetime.now(dt.timezone.utc) - since).total_seconds() / 86400
    for v in funde:
        vid = v.get("contentId")
        md = v.get("metadata", {}).get("lockupMetadataViewModel", {})
        parts = [p for r in md.get("metadata", {}).get("contentMetadataViewModel", {})
                 .get("metadataRows", []) for p in r.get("metadataParts", [])]
        teile = [p.get("text", {}).get("content", "") for p in parts]
        # Alter aus dem ausgeschriebenen Label lesen ("2 days ago"), nicht aus "2d ago" oder "21K"
        alter = min((_alter_tage(p.get("accessibilityLabel", "")) for p in parts
                     if "ago" in p.get("accessibilityLabel", "")), default=999)
        link = f"https://www.youtube.com/watch?v={vid}"
        if not vid or alter > max_tage or norm(link) in seen:
            continue
        out.append({"plattform": "youtube", "quelle": src["handle"], "themen": src.get("themen", []),
                    "url": link, "titel": md.get("title", {}).get("content"),
                    "datum": (dt.date.today() - dt.timedelta(days=int(alter))).isoformat(),
                    "aufrufe_text": teile[0] if teile else None, "beschreibung": "",
                    "hinweis": "aus Kanalseite (Feed nicht erreichbar)"})


def scan_youtube(src, since, seen, out):
    cid = src.get("channel_id")
    try:
        if not cid:
            cid = yt_channel_id(src["handle"])
        url = f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}"
        for versuch in range(4):  # YouTube-Feeds antworten zeitweise mit 503
            try:
                xml = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
                break
            except Exception:  # noqa: BLE001
                if versuch == 3:
                    raise
                time.sleep(5 * (versuch + 1))
    except Exception as e:  # noqa: BLE001
        # Ersatzweg: Kanalseite /videos lesen (Feeds liefern oft tagelang 503)
        try:
            scan_youtube_seite(src, since, seen, out)
        except Exception as e2:  # noqa: BLE001
            out.append({"quelle": src["handle"], "plattform": "youtube",
                        "fehler": f"Feed: {str(e)[:100]} / Seite: {str(e2)[:100]}"})
        return
    ns = {"a": "http://www.w3.org/2005/Atom", "m": "http://search.yahoo.com/mrss/",
          "yt": "http://www.youtube.com/xml/schemas/2015"}
    for e in ET.fromstring(xml).findall("a:entry", ns):
        link = e.find("a:link", ns).get("href")
        pub = dt.datetime.fromisoformat(e.find("a:published", ns).text)
        if pub < since or norm(link) in seen:
            continue
        desc = e.find("m:group/m:description", ns)
        stats = e.find("m:group/m:community/m:statistics", ns)
        out.append({
            "plattform": "youtube", "quelle": src["handle"], "themen": src.get("themen", []),
            "url": link, "titel": e.find("a:title", ns).text, "datum": pub.date().isoformat(),
            "aufrufe": int(stats.get("views")) if stats is not None else None,
            "beschreibung": (desc.text or "")[:600] if desc is not None else "",
        })


def scan_tiktok(src, since, seen, out, limit=8):
    r = sh(["yt-dlp", "--flat-playlist", "--playlist-items", f"1-{limit}", "-J",
            f"https://www.tiktok.com/@{src['handle']}"], timeout=180)
    if r.returncode != 0:
        out.append({"quelle": src["handle"], "plattform": "tiktok", "fehler": r.stderr.strip()[-200:]})
        return
    for v in json.loads(r.stdout).get("entries", []):
        url = v.get("url") or v.get("webpage_url")
        ts = v.get("timestamp")
        d = dt.datetime.fromtimestamp(ts, dt.timezone.utc) if ts else None
        if (d and d < since) or norm(url) in seen:
            continue
        out.append({
            "plattform": "tiktok", "quelle": src["handle"], "themen": src.get("themen", []),
            "url": url, "titel": (v.get("title") or v.get("description") or "")[:300],
            "datum": d.date().isoformat() if d else None, "aufrufe": v.get("view_count"),
            "dauer_s": v.get("duration"),
        })


def cmd_scan(a):
    q = json.loads(QUELLEN.read_text())
    seen = load_seen()
    since = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=a.days)
    out = []
    for src in q.get("youtube", []):
        scan_youtube(src, since, seen, out)
    for src in q.get("tiktok", []):
        scan_tiktok(src, since, seen, out)
    print(json.dumps(out, ensure_ascii=False, indent=1))


def transcribe(video, model_size):
    import numpy as np
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-f", "s16le", "-ac", "1",
                          "-ar", "16000", "-"], capture_output=True).stdout
    if not raw:
        return "", None
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    segs, info = model.transcribe(audio, vad_filter=True)
    lines = [f"[{int(s.start)//60:02d}:{int(s.start)%60:02d}] {s.text.strip()}" for s in segs]
    return "\n".join(lines), info.language


def frames(video, outdir, n):
    dur = float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                    "csv=p=0", str(video)]).stdout.strip() or 0)
    outdir.mkdir(parents=True, exist_ok=True)
    paths = []
    for i in range(n):
        t = dur * (i + 0.5) / n
        p = outdir / f"frame_{i+1:02d}_{int(t)//60:02d}m{int(t)%60:02d}s.jpg"
        sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1",
            "-vf", "scale=540:-2", "-q:v", "4", str(p)])
        if p.exists():
            paths.append(str(p))
    return dur, paths


def cmd_analyze(a):
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    tmp = out / "_video"
    tmp.mkdir(exist_ok=True)
    r = sh(["yt-dlp", "-f", "bv*[height<=720]+ba/b[height<=720]/b", "--merge-output-format", "mp4",
            "--max-filesize", "400M", "--no-playlist", "--write-info-json",
            "-o", str(tmp / "v.%(ext)s"), a.url], timeout=900)
    vids = [p for p in tmp.glob("v.*") if p.suffix in (".mp4", ".webm", ".mkv", ".mov")]
    meta = {"url": a.url, "id": norm(a.url)}
    info = tmp / "v.info.json"
    if info.exists():
        j = json.loads(info.read_text())
        meta.update({k: j.get(k) for k in ("title", "uploader", "upload_date", "view_count",
                                           "like_count", "duration", "description")})
    if not vids:
        meta["fehler"] = (r.stderr.strip().splitlines() or ["unbekannt"])[-1][:300]
        meta["hinweis"] = ("YouTube blockt Cloud-Server: Video in mac-warteschlange.md eintragen"
                           if "youtu" in a.url else "Download aus der Cloud nicht möglich")
        (out / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
        shutil.rmtree(tmp, ignore_errors=True)
        print(json.dumps(meta, ensure_ascii=False, indent=1))
        sys.exit(2)
    video = vids[0]
    dur, fr = frames(video, out / "frames", a.frames)
    text, lang = transcribe(video, a.model)
    (out / "transkript.txt").write_text(text)
    meta.update({"dauer_s": round(dur), "sprache": lang, "frames": fr,
                 "transkript": str(out / "transkript.txt"), "woerter": len(text.split())})
    (out / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    shutil.rmtree(tmp, ignore_errors=True)  # fremde Videos nicht aufbewahren
    print(json.dumps(meta, ensure_ascii=False, indent=1))


def cmd_seen_add(a):
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    seen = load_seen()
    today = dt.date.today().isoformat()
    for u in a.urls:
        seen.setdefault(norm(u), {"url": u, "datum": today})
    SEEN.write_text(json.dumps(seen, ensure_ascii=False, indent=1))
    print(f"{len(seen)} Einträge gemerkt")


def cmd_seen_check(a):
    sys.exit(0 if norm(a.url) in load_seen() else 1)


def main():
    p = argparse.ArgumentParser()
    s = p.add_subparsers(dest="cmd", required=True)
    s.add_parser("setup").set_defaults(f=cmd_setup)
    x = s.add_parser("scan"); x.add_argument("--days", type=int, default=3); x.set_defaults(f=cmd_scan)
    x = s.add_parser("analyze"); x.add_argument("url"); x.add_argument("--out", required=True)
    x.add_argument("--frames", type=int, default=8); x.add_argument("--model", default="small")
    x.set_defaults(f=cmd_analyze)
    x = s.add_parser("seen-add"); x.add_argument("urls", nargs="+"); x.set_defaults(f=cmd_seen_add)
    x = s.add_parser("seen-check"); x.add_argument("url"); x.set_defaults(f=cmd_seen_check)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
