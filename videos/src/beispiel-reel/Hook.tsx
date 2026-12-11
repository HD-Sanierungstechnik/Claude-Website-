import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Szene 1: Hook in der ersten Sekunde. Eine Frage, die der Zuschauer mit "ja" beantwortet,
// und ein Wasserfleck, der sichtbar wächst (Verlustangst, ehrlich eingesetzt).
const HookInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Wasserfleck"
        style={{
          position: "absolute",
          left: 540,
          top: 620,
          width: 900,
          height: 900,
          marginLeft: -450,
          marginTop: -450,
          borderRadius: "48% 52% 45% 55% / 55% 45% 55% 45%",
          background:
            "radial-gradient(circle at 50% 50%, rgba(120,92,52,0.55) 0%, rgba(120,92,52,0.32) 38%, rgba(120,92,52,0.12) 62%, rgba(120,92,52,0) 72%)",
          scale: interpolate(frame, [0, 2.5 * fps], [0.25, 1.05], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
            output: "perceptual-scale",
          }),
        }}
      />
      <Interactive.Div
        name="Hook-Zeile klein"
        style={{
          position: "absolute",
          left: 96,
          top: 1180,
          fontFamily: "Barlow",
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#E8590C",
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Kennen Sie das?
      </Interactive.Div>
      <Interactive.Div
        name="Hook-Headline"
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 1250,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 150,
          lineHeight: 0.92,
          color: "#14161A",
          textTransform: "uppercase",
          translate: interpolate(frame, [0, 0.6 * fps], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Der Fleck an der Decke wird größer.
      </Interactive.Div>
    </>
  );
};

export const Hook = Interactive.create({
  Component: HookInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
