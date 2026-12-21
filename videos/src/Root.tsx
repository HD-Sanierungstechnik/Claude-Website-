import { Composition, Folder } from "remotion";
import { BeispielReel } from "./beispiel-reel/BeispielReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Beispiele">
        <Composition
          id="Beispiel-Reel"
          component={BeispielReel}
          durationInFrames={279}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
