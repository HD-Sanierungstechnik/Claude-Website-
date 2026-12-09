/**
 * Farbwerte der Studio-Designsprache. Spiegeln app/styles/tokens.css;
 * hier nur für die automatische Kontrastprüfung.
 */
export const COLORS = {
  paper: "#f3f0e8",
  paperRaised: "#faf8f3",
  ink: "#16161a",
  inkMuted: "#5a5852",
  accent: "#a63c17",
  night: "#121214",
  nightText: "#ece8df",
} as const;

export const TEXT_PAIRS: [string, string, string][] = [
  ["Text auf Papier", COLORS.ink, COLORS.paper],
  ["Gedämpfter Text auf Papier", COLORS.inkMuted, COLORS.paper],
  ["Gedämpfter Text auf hellem Papier", COLORS.inkMuted, COLORS.paperRaised],
  ["Akzent auf Papier", COLORS.accent, COLORS.paper],
  ["Papier auf Akzent", COLORS.paperRaised, COLORS.accent],
  ["Text auf Nacht", COLORS.nightText, COLORS.night],
];
