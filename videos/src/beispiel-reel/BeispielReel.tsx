import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { useVideoConfig } from "remotion";
import "./fonts";
import { Abschluss } from "./Abschluss";
import { Belege } from "./Belege";
import { Hook } from "./Hook";
import { VorherNachher } from "./VorherNachher";

// Beispiel-Reel 9:16 für Handwerk/Sanierung: Hook → Vorher/Nachher → Belege → eine Handlung.
// Gesamtlänge: 2,5 + 3 + 2,2 + 2,5 s minus 3 Übergänge à 0,3 s = 9,3 s.
export const BeispielReel = () => {
  const { fps } = useVideoConfig();

  return (
    <TransitionSeries name="Szenen">
      <TransitionSeries.Sequence name="Hook" durationInFrames={2.5 * fps}>
        <Hook name="Hook" style={{ backgroundColor: "#F2EEE6" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 0.3 * fps })}
      />
      <TransitionSeries.Sequence name="Vorher/Nachher" durationInFrames={3 * fps}>
        <VorherNachher name="Vorher/Nachher" style={{ backgroundColor: "#CFC6B6" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 0.3 * fps })}
      />
      <TransitionSeries.Sequence name="Belege" durationInFrames={2.2 * fps}>
        <Belege name="Belege" style={{ backgroundColor: "#14161A" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 0.3 * fps })}
      />
      <TransitionSeries.Sequence name="Abschluss" durationInFrames={2.5 * fps}>
        <Abschluss name="Abschluss" style={{ backgroundColor: "#F2EEE6" }} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
