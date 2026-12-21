// Hauptnavigation. Reihenfolge = Fragen der Besucher: Was macht ihr? Wann TÜV? Wer seid ihr? Wie erreiche ich euch?
export const SEITEN = [
  { name: "Leistungen", pfad: "/leistungen/" },
  { name: "HU & AU", pfad: "/hu-au/" },
  { name: "Werkstatt", pfad: "/werkstatt/" },
  { name: "Kontakt", pfad: "/kontakt/" },
] as const;

/** Link zum Formular, optional mit vorausgewähltem Anliegen (id aus ANLIEGEN) */
export const anfrageLink = (anliegen?: string) => (anliegen ? `/kontakt/?anliegen=${anliegen}#anfrage` : "/kontakt/#anfrage");
