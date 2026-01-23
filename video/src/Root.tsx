import { Composition, Folder } from "remotion";
import { Video } from "./Video";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Transformation } from "./scenes/Transformation";
import { CTA } from "./scenes/CTA";
import { timing } from "./lib/animations";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main video composition */}
      <Composition
        id="Video"
        component={Video}
        durationInFrames={timing.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Individual scenes for development/preview */}
      <Folder name="Scenes">
        <Composition
          id="Hook"
          component={Hook}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Problem"
          component={Problem}
          durationInFrames={360}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Transformation"
          component={Transformation}
          durationInFrames={390}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="CTA"
          component={CTA}
          durationInFrames={450}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
