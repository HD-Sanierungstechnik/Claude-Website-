import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Szene 2: Vorher/Nachher, der stärkste Hook im Handwerk.
// Platzhalter-Flächen: hier später echte Projektfotos per <Img src={staticFile(...)} /> einsetzen.
const VorherNachherInner = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Vorher-Fläche"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 40% at 40% 35%, rgba(98,74,40,0.6), rgba(98,74,40,0) 70%), radial-gradient(ellipse 30% 25% at 70% 60%, rgba(60,70,60,0.45), rgba(60,70,60,0) 70%), #CFC6B6",
        }}
      />
      <Interactive.Div
        name="Nachher-Fläche"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          background: "linear-gradient(180deg, #F7F4EE 0%, #ECE6DB 100%)",
          width: interpolate(frame, [0.5 * fps, 2.2 * fps], [0, 1088], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.65, 0, 0.35, 1),
          }),
        }}
      />
      <Interactive.Div
        name="Trennlinie"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: 8,
          backgroundColor: "#E8590C",
          left: interpolate(frame, [0.5 * fps, 2.2 * fps], [1080, -8], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.65, 0, 0.35, 1),
          }),
        }}
      />
      <Interactive.Div
        name="Label Vorher"
        style={{
          position: "absolute",
          left: 96,
          top: 160,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 96,
          color: "#14161A",
          textTransform: "uppercase",
          opacity: interpolate(frame, [0.9 * fps, 1.3 * fps], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Vorher
      </Interactive.Div>
      <Interactive.Div
        name="Label Nachher"
        style={{
          position: "absolute",
          left: 96,
          top: 160,
          fontFamily: "Barlow Condensed",
          fontWeight: 800,
          fontSize: 96,
          color: "#E8590C",
          textTransform: "uppercase",
          opacity: interpolate(frame, [1.6 * fps, 2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Nachher
      </Interactive.Div>
      <Interactive.Div
        name="Untertitel Vorher/Nachher"
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 220,
          fontFamily: "Barlow",
          fontWeight: 600,
          fontSize: 56,
          lineHeight: 1.2,
          color: "#14161A",
          opacity: interpolate(frame, [2 * fps, 2.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [2 * fps, 2.5 * fps], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Ursache finden. Trocknen. Sauber instand setzen.
      </Interactive.Div>
    </>
  );
};

export const VorherNachher = Interactive.create({
  Component: VorherNachherInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
