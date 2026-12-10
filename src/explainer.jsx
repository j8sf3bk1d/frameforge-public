import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

const files = ['corridor.jpg','prism.jpg','which.jpg','meticulous.jpg','lumera.jpg','vigiles.jpg'];
const beats = [
  {eyebrow: 'FRAMEFORGE', title: 'Make videos with\na coding agent.', sub: 'A creative workflow you can pick up again.'},
  {eyebrow: '01 / THE IDEA', title: 'Start with a brief.\nBring your media.', sub: 'A story, a song, a script, a handful of notes.'},
  {eyebrow: '02 / THE BUILD', title: 'Shape the story.\nBuild the video.', sub: 'The agent turns assets and timing into a composition.'},
  {eyebrow: '03 / THE REVIEW', title: 'Watch. Listen.\nGive a precise note.', sub: '“Move that cut eight frames later.”'},
  {eyebrow: '04 / THE REVISION', title: 'Make a new version.\nKeep the last one.', sub: 'Compare the result and continue the conversation.'},
  {eyebrow: 'FRAMEFORGE', title: 'Your ideas.\nYour creative direction.', sub: 'An open starting point for making videos with an agent.'},
];

export const Explainer = () => {
  const frame = useCurrentFrame();
  const beat = Math.min(5, Math.floor(frame / 120));
  const local = frame - beat * 120;
  const opacity = interpolate(local, [0, 9, 108, 119], [0, 1, 1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
  const rise = interpolate(local, [0, 15], [16, 0], {extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:'#090e1c',color:'#fff6e7',fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>
    <Audio src={staticFile('explainer/ambient.wav')} />
    <div style={{position:'absolute', inset:'-40px -130px', transform:`rotate(-7deg) scale(1.1) translateX(${-frame * .075}px)`, display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gridTemplateRows:'repeat(2, 1fr)', gap:14, opacity:.76}}>
      {files.map((file,i)=><div key={file} style={{overflow:'hidden',border:'2px solid rgba(252,205,163,.27)',borderRadius:8,background:'#141d2c'}}><Img src={staticFile(`explainer/${file}`)} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:i===0?'right center':'center'}} /></div>)}
    </div>
    <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(7,12,25,.98) 0%,rgba(7,12,25,.90) 45%,rgba(7,12,25,.40) 100%)'}} />
    <div style={{position:'absolute',left:92,top:72,right:92,display:'flex',justifyContent:'space-between',fontSize:16,fontWeight:700,letterSpacing:3,color:'#ffc997'}}><span>FRAMEFORGE</span><span>VIDEO / WITH AN AGENT</span></div>
    <div style={{position:'absolute',left:92,right:80,top:190,opacity,transform:`translateY(${rise}px)`}}>
      <div style={{fontSize:19,letterSpacing:4,fontWeight:700,color:'#f8be87'}}>{beats[beat].eyebrow}</div>
      <div style={{fontSize:71,lineHeight:1.06,fontWeight:750,letterSpacing:-2,marginTop:24,whiteSpace:'pre-line'}}>{beats[beat].title}</div>
      <div style={{fontSize:26,color:'#ede5de',marginTop:29,maxWidth:950,lineHeight:1.35}}>{beats[beat].sub}</div>
    </div>
    <div style={{position:'absolute',left:92,right:92,bottom:60,height:3,background:'rgba(255,255,255,.18)'}}><div style={{height:3,width:`${(frame+1)/720*100}%`,background:'#ffc997'}} /></div>
  </AbsoluteFill>;
};
