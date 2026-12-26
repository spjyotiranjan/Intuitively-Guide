import React from "react";
import {Audio, Sequence, staticFile} from "remotion";
const busGain = 1; // The +1 dB bus lift is printed on the stems in sound.py.
const stems = [
  ['A1 · Performance v2', 'A1'],
  ['A2 · Workshop score', 'A2'],
  ['A3 · Switches', 'interface'],
  ['A4 · Transitions', 'transitions'],
  ['A5 · Car and workbench', 'foley']
];
export function AudioMix() {
  return <>{stems.map(([name,stem]) => <Sequence key={stem} name={name} layout="none">
      <Audio src={staticFile('S13/'+stem+'.wav')} volume={busGain} playbackRate={1}/>
  </Sequence>)}</>;
}
