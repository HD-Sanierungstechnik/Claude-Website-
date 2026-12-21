import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Szene 4: genau eine Handlung. Die wichtigste Zeile kommt zuletzt an und bekommt den Fokus.
const AbschlussInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Abschluss-Headline"
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 640,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 140,
          lineHeight: 0.95,
          color: "#14161A",
          textTransform: "uppercase",
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Lieber heute als nach dem Schimmel.
      </Interactive.Div>
      <Interactive.Div
        name="Handlungsaufforderung"
        style={{
          position: "absolute",
          left: 96,
          top: 1260,
          paddingTop: 34,
          paddingBottom: 34,
          paddingLeft: 56,
          paddingRight: 56,
          backgroundColor: "#E8590C",
          color: "#FFFFFF",
          fontFamily: "Barlow",
          fontWeight: 600,
          fontSize: 54,
          borderRadius: 6,
          scale: interpolate(frame, [0.6 * fps, 1.2 * fps], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0.6 * fps, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Schaden melden →
      </Interactive.Div>
      <Interactive.Div
        name="Absender"
        style={{
          position: "absolute",
          left: 96,
          bottom: 180,
          fontFamily: "Barlow",
          fontWeight: 500,
          fontSize: 44,
          letterSpacing: "0.08em",
          color: "#14161A",
          opacity: interpolate(frame, [1 * fps, 1.4 * fps], [0, 0.7], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Ihr Betrieb · Ihre Stadt
      </Interactive.Div>
    </>
  );
};

export const Abschluss = Interactive.create({
  Component: AbschlussInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
