import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender, cancelRender} from 'remotion';
import pages from './captions.json';
import {AudioMix} from './AudioMix';

function useManrope() {
  const [handle]=useState(()=>delayRender('Loading the studio Manrope font'));
  useEffect(()=>{
    const face=new FontFace('StudioManrope','url('+staticFile('S13/Manrope.ttf')+')',{weight:'200 800'});
    face.load().then(face=>{document.fonts.add(face);continueRender(handle)}).catch(cancelRender);
  },[handle]);
}
function Captions(){
  useManrope();
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const clock=(f+.45)*1000/fps;
  const page=pages.find(p=>p[0].startMs<=clock&&clock<p[p.length-1].endMs);
  if(!page) return null;
  const size=page.map(w=>w.text).join(' ').length>21?52:56;
  return <div style={{position:'absolute',left:58,top:1474,width:894,height:182,display:'flex',justifyContent:'center',alignItems:'center'}}>
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',flexWrap:'wrap',backgroundColor:'#210f19',borderRadius:29,padding:'10px 16px 12px',fontFamily:'StudioManrope',fontWeight:800,fontSize:size,lineHeight:1.27,letterSpacing:-.6}}>
      {page.map(({startMs,endMs,text})=>{
        const active=startMs<=clock&&clock<endMs;
        return <span key={startMs} style={{padding:'1px 8px 3px',borderRadius:12,color:active?'#210f19':'#fff9e7',backgroundColor:active?'#ffdb39':'transparent',whiteSpace:'pre'}}>{text}</span>
      })}
    </div>
  </div>;
}
export function S13Cut03(){
  return <AbsoluteFill style={{backgroundColor:'#431329'}}>
    <Sequence name="V1 · Cosmos story and detail animation" layout="none">
      <OffthreadVideo src={staticFile("S13/short.mp4")} muted style={{width:'100%',height:'100%'}}/>
    </Sequence>
    <Sequence name="V3 · English" layout="none"><Captions/></Sequence>
    <Sequence name="V4 · Identity v3" layout="none">
      <Img src={staticFile('S13/Circuit.svg')} style={{position:'absolute',width:72,height:85.09,top:115,left:63,backgroundColor:'#431329',padding:11,borderRadius:21,boxSizing:'content-box'}}/>
    </Sequence>
    <AudioMix/>
  </AbsoluteFill>
}
