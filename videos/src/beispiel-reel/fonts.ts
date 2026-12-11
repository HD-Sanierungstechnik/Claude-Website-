import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Schriften liegen lokal in public/fonts (Barlow, SIL Open Font License).
// Lokal statt Google-CDN: rendert offline und ohne Abhängigkeit von Drittservern.
// In den Szenen werden die Familiennamen als Text geschrieben ("Barlow Condensed", "Barlow"),
// damit Remotion Studio die Styles bearbeiten kann.
loadFont({ family: "Barlow Condensed", url: staticFile("fonts/barlow-condensed-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: "Barlow Condensed", url: staticFile("fonts/barlow-condensed-latin-800-normal.woff2"), weight: "800" });
loadFont({ family: "Barlow", url: staticFile("fonts/barlow-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "Barlow", url: staticFile("fonts/barlow-latin-600-normal.woff2"), weight: "600" });
