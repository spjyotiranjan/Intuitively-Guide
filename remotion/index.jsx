import {S13Cut03} from "./episodes/S13/Cut";
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";

function WorkspacePreview({short = false}) {
  return (
    <AbsoluteFill style={{
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: short ? "#db2544" : "#101823",
      color: short ? "#fffae6" : "#fff4e0",
      fontFamily: "sans-serif",
      fontSize: 64,
    }}>
      Intuitively Studio
    </AbsoluteFill>
  );
}

function ShortsPreview() {
  return <WorkspacePreview short />;
}

function Root() {
  return (
    <>
      <Composition id="S13-Cut03" component={S13Cut03} width={1080} height={1920} fps={30} durationInFrames={1562} />
      <Composition id="ShortPreview" component={ShortsPreview} width={1080} height={1920} fps={30} durationInFrames={90} />
      <Composition id="LongFormPreview" component={WorkspacePreview} width={1920} height={1080} fps={30} durationInFrames={90} />
    </>
  );
}

registerRoot(Root);
