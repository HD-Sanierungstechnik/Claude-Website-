// Erzeugt aus dist/ eine Vorschau mit relativen Pfaden (für Freigabe-Links, z. B. als Artifact).
// Jede Seite bekommt Pfade relativ zu ihrem Ordner, Ordner-Links zeigen auf index.html.
// Das Formular schickt in der Vorschau nichts ab und sagt das auch.
import { cpSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const src = "dist", out = "dist-vorschau";
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
rmSync(join(out, "anfrage.php"), { force: true });
// Manche Vorschau-Hosts reservieren Namen mit "_" am Anfang: Ordner umbenennen.
renameSync(join(out, "_astro"), join(out, "assets"));

const alle = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? alle(p) : [p]; });
const meta = '<meta name="claude:search" content="Vorschau der Multi-Page-Website einer freien Kfz-Werkstatt in Abenberg: Start, Leistungen, HU und AU, Werkstatt mit Filmen, Kontakt. Filmische Werkstattbilder, große Schrift, Video-System. Werkstatt-Website, Handwerker-Homepage.">';

for (const datei of alle(out)) {
  if (datei.endsWith(".html")) {
    const tiefe = relative(out, datei).split(sep).length - 1;
    const vor = "../".repeat(tiefe);
    let s = readFileSync(datei, "utf8").replaceAll("/_astro/", "/assets/");
    s = s.replace(/(["(]|&quot;| )\/(?!\/)([^"'\s)&]*)/g, (_, a, rest) => {
      // rest = Pfad ohne führenden Schrägstrich, evtl. mit ?query und #anker
      const m = rest.match(/^([^?#]*)(.*)$/);
      let pfad = m[1];
      if (pfad === "" || pfad.endsWith("/")) pfad += "index.html";
      return a + (vor || "./") + pfad + m[2];
    });
    s = s.replace("<head>", '<head><script>document.documentElement.dataset.vorschau=""</script>');
    s = s.replace(/<\/title>/, "</title>" + meta);
    writeFileSync(datei, s);
  } else if (datei.endsWith(".css")) {
    writeFileSync(datei, readFileSync(datei, "utf8").replaceAll("url(/_astro/", "url(./"));
  } else if (datei.endsWith(".js")) {
    writeFileSync(datei, readFileSync(datei, "utf8").replaceAll('"/_astro/', '"./'));
  }
}
console.log("Vorschau in", out);
