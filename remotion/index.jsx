import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";

function WorkspacePreview() {
  return (
    <AbsoluteFill style={{
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#101823",
      color: "#fff4e0",
      fontFamily: "sans-serif",
      fontSize: 64,
    }}>
      Intuitively Studio
    </AbsoluteFill>
  );
}

function Root() {
  return (
    <>
      <Composition id="ShortPreview" component={WorkspacePreview} width={1080} height={1920} fps={30} durationInFrames={90} />
      <Composition id="LongFormPreview" component={WorkspacePreview} width={1920} height={1080} fps={30} durationInFrames={90} />
    </>
  );
}

registerRoot(Root);
