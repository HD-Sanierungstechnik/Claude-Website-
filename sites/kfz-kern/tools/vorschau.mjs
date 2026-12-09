// Erzeugt aus dist/ eine Vorschau mit relativen Pfaden (für Freigabe-Links, z. B. als Artifact).
// Das Formular schickt in der Vorschau nichts ab und sagt das auch.
import { cpSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const src = "dist", out = "dist-vorschau";
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
rmSync(join(out, "anfrage.php"), { force: true });
// Manche Vorschau-Hosts reservieren Namen mit "_" am Anfang: Ordner umbenennen.
renameSync(join(out, "_astro"), join(out, "assets"));

for (const f of readdirSync(out)) {
  if (!f.endsWith(".html")) continue;
  let s = readFileSync(join(out, f), "utf8").replaceAll("/_astro/", "assets/").replaceAll('href="./"', 'href="index.html"');
  s = s.replace("<head>", '<head><script>document.documentElement.dataset.vorschau=""</script>');
  s = s.replace(
    /<title>(.*?)<\/title>/,
    '<title>$1</title><meta name="claude:search" content="Vorschau der neuen Website einer freien Kfz-Werkstatt in Abenberg. Besucher wählen ihr Anliegen, sehen Leistungen, Öffnungszeiten und den Prüftag und füllen einen Auftragszettel aus. Filmische Werkstattbilder, große Schrift, Wechsel aus Dunkel und Hell. Werkstatt-Website, Handwerker-Homepage.">',
  );
  writeFileSync(join(out, f), s);
}
for (const f of readdirSync(join(out, "assets"))) {
  const p = join(out, "assets", f);
  if (f.endsWith(".css")) writeFileSync(p, readFileSync(p, "utf8").replaceAll("url(/_astro/", "url("));
  if (f.endsWith(".js")) writeFileSync(p, readFileSync(p, "utf8").replaceAll('"/_astro/', '"./'));
}
console.log("Vorschau in", out);
