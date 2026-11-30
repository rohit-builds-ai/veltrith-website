import { Composition } from "remotion";
import { VeltrithExplainer } from "./VeltrithExplainer";

export const RemotionRoot = () => (
  <Composition
    id="VeltrithExplainer"
    component={VeltrithExplainer}
    durationInFrames={168}
    fps={24}
    width={1280}
    height={720}
  />
);
