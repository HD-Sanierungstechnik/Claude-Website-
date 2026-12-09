#!/usr/bin/env node
// Macht aus einer Video-Datei (Handy, Kamera) alle Fassungen für die Website.
//
//   npm run video -- <eingabe> <name> [Optionen]
//
//   --art stimmung|film   stimmung (Standard): stumm, Loop, Hintergrund. film: mit Ton, Play-Knopf, Steuerung
//   --von 2 --bis 12      nur diese Sekunden verwenden (bei Stimmung 8 bis 12 s empfohlen)
//   --zuschnitt 0:0.8     waagerechter Ausschnitt als Anteil: Start:Breite (z. B. Logo am Rand wegschneiden)
//   --hoch-x 0.5          Mitte des Hochformat-Ausschnitts (0 = links, 1 = rechts), nur bei Quer-Videos
//   --poster 1.5          Sekunde für das Vorschaubild (ab --von gezählt)
//   --angleichen          Farbe leicht an die Bildsprache anpassen (kühler, Schwarz tiefer, weniger Sättigung)
//
// Ergebnis in public/medien/videos/<name>/:
//   1920.mp4 1920.webm 1280.mp4 1280.webm   (lange Kante 1920 bzw. 1280 px)
//   hoch.mp4 hoch.webm                      (Handy-Fassung 720 × 1280, nur bei Quer-Videos)
//   poster.jpg poster.webp
// Danach den ausgegebenen Eintrag in src/data/medien.ts einfügen.

import { execFileSync } from "node:child_process";
import { mkdirSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const mitWert = ["--art", "--von", "--bis", "--zuschnitt", "--hoch-x", "--poster"];
const pos = args.filter((a, i) => !a.startsWith("--") && !mitWert.includes(args[i - 1]));
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const [eingabe, name] = pos;
if (!eingabe || !name || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Aufruf: npm run video -- <eingabe> <name> [--art stimmung|film] [--von s] [--bis s] [--zuschnitt start:breite] [--hoch-x 0.5] [--poster s] [--angleichen]\nDer Name besteht aus Kleinbuchstaben, Ziffern und Bindestrichen, z. B. bremsenpruefstand.");
  process.exit(1);
}
if (!existsSync(eingabe)) { console.error(`Datei nicht gefunden: ${eingabe}`); process.exit(1); }

const art = opt("art", "stimmung");
const von = Number(opt("von", 0));
const bis = opt("bis") ? Number(opt("bis")) : null;
const [zx, zw] = (opt("zuschnitt", "0:1")).split(":").map(Number);
const hochX = Number(opt("hoch-x", 0.5));
const posterBei = Number(opt("poster", 1));
const angleichen = args.includes("--angleichen");
const stumm = art !== "film";

const probe = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-print_format", "json", "-show_streams", "-show_format", eingabe]).toString());
const vs = probe.streams.find((s) => s.codec_type === "video");
const rot = Math.abs(Number(vs.tags?.rotate ?? vs.side_data_list?.find((d) => d.rotation !== undefined)?.rotation ?? 0));
let [w, h] = [vs.width, vs.height];
if (rot === 90 || rot === 270) [w, h] = [h, w];
const hatTon = probe.streams.some((s) => s.codec_type === "audio");
const quer = w * zw >= h;

const ziel = resolve("public/medien/videos", name);
mkdirSync(ziel, { recursive: true });

const zeit = ["-ss", String(von), ...(bis ? ["-t", String(bis - von)] : [])];
const basis = [`crop=iw*${zw}:ih:iw*${zx}:0`, ...(angleichen ? ["eq=contrast=1.04:saturation=0.88:gamma=0.97", "colorbalance=bs=0.03:bm=0.02:rh=-0.01"] : [])];
const ton = (fmt) => (stumm || !hatTon ? ["-an"] : fmt === "mp4" ? ["-c:a", "aac", "-b:a", "128k"] : ["-c:a", "libopus", "-b:a", "96k"]);
const crf = stumm ? { mp4: 26, webm: 36 } : { mp4: 23, webm: 33 };

// Obergrenzen für die Datenrate, damit unruhige Motive (Funken, Regen) nicht ausufern
const deckel = (datei) => {
  const basisRate = datei.startsWith("1920") ? 2.6 : datei.startsWith("1280") ? 1.4 : 1.2;
  return (stumm ? basisRate : basisRate * 1.25).toFixed(1) + "M";
};
function kodiere(datei, filter) {
  const f = [...basis, ...filter, "format=yuv420p"].join(",");
  const aus = join(ziel, datei);
  const gemein = ["-y", "-v", "error", ...zeit, "-i", eingabe, "-vf", f, "-r", "25"];
  if (datei.endsWith(".mp4")) {
    execFileSync("ffmpeg", [...gemein, "-c:v", "libx264", "-preset", "slow", "-crf", String(crf.mp4), "-maxrate", deckel(datei), "-bufsize", String(parseFloat(deckel(datei)) * 2) + "M", "-profile:v", "high", "-movflags", "+faststart", ...ton("mp4"), aus]);
  } else {
    execFileSync("ffmpeg", [...gemein, "-c:v", "libvpx-vp9", "-crf", String(crf.webm), "-b:v", deckel(datei), "-deadline", "good", "-cpu-used", "4", "-row-mt", "1", ...ton("webm"), aus]);
  }
  console.log(`  ${datei.padEnd(11)} ${(statSync(aus).size / 1e6).toFixed(2)} MB`);
}

console.log(`Video „${name}“ (${art}, ${quer ? "quer" : "hoch"}${angleichen ? ", angeglichen" : ""})`);
const lang = (n) => (quer ? `scale=${n}:-2` : `scale=-2:${n}`);
for (const n of [1920, 1280]) for (const ext of ["mp4", "webm"]) kodiere(`${n}.${ext}`, [lang(n)]);
if (quer && stumm) {
  // Filme laufen im Player im Original-Format, eine Hochformat-Fassung brauchen nur Stimmungsvideos
  const hochCrop = `crop=ih*9/16:ih:max(0\\,min(iw-ih*9/16\\,iw*${hochX}-ih*9/32)):0`;
  for (const ext of ["mp4", "webm"]) kodiere(`hoch.${ext}`, [hochCrop, "scale=720:1280"]);
}
const pf = [...basis, quer ? "scale=1920:-2" : "scale=-2:1920"].join(",");
execFileSync("ffmpeg", ["-y", "-v", "error", "-ss", String(von + posterBei), "-i", eingabe, "-frames:v", "1", "-vf", pf, "-q:v", "3", join(ziel, "poster.jpg")]);
execFileSync("ffmpeg", ["-y", "-v", "error", "-i", join(ziel, "poster.jpg"), "-c:v", "libwebp", "-quality", "72", join(ziel, "poster.webp")]);
console.log("  poster.jpg, poster.webp");

const dauer = Math.round((bis ?? Number(probe.format.duration)) - von);
console.log(`\nEintrag für src/data/medien.ts:\n
  "${name}": {
    art: "${art}",
    titel: "…",
    beschreibung: "…",
    format: "${quer ? "16:9" : "9:16"}",
    hochformat: ${quer && stumm},
    dauer: ${dauer},
    ausschnitt: "50% 50%",
  },
`);
