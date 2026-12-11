import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Szene 3: drei kurze Belege, gestaffelt. Eine Idee pro Zeile, alles zieht in dieselbe Richtung.
const BelegeInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Beleg 1"
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 640,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 1,
          color: "#F2EEE6",
          textTransform: "uppercase",
          opacity: interpolate(frame, [0.1 * fps, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.1 * fps, 0.7 * fps], ["-60px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Leck finden ohne Stemmen
      </Interactive.Div>
      <Interactive.Div
        name="Beleg 2"
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 900,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 1,
          color: "#F2EEE6",
          textTransform: "uppercase",
          opacity: interpolate(frame, [0.5 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.5 * fps, 1.1 * fps], ["-60px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Trocknung mit Messprotokoll
      </Interactive.Div>
      <Interactive.Div
        name="Beleg 3"
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 1160,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 1,
          color: "#E8590C",
          textTransform: "uppercase",
          opacity: interpolate(frame, [0.9 * fps, 1.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.9 * fps, 1.5 * fps], ["-60px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Ein Ansprechpartner bis zum Schluss
      </Interactive.Div>
    </>
  );
};

export const Belege = Interactive.create({
  Component: BelegeInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
