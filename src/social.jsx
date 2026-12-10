import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
const tiles = ['corridor.jpg','prism.jpg','which.jpg','meticulous.jpg','lumera.jpg','vigiles.jpg'];
export const SocialPreview = () => <AbsoluteFill style={{background:'#090e1c',color:'#fff6e7',fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>
  <div style={{position:'absolute',inset:'-50px -65px',transform:'rotate(-5deg) scale(1.05)',display:'grid',gridTemplateColumns:'repeat(3, 1fr)',gridTemplateRows:'repeat(2, 1fr)',gap:12}}>
    {tiles.map((file,i)=><div key={file} style={{overflow:'hidden',border:'2px solid rgba(255,255,255,.23)',borderRadius:6}}><Img src={staticFile(`explainer/${file}`)} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:i===0?'right center':'center'}} /></div>)}
  </div>
  <AbsoluteFill style={{background:'linear-gradient(90deg,rgba(7,12,25,.91),rgba(7,12,25,.48))'}} />
  <div style={{position:'absolute',left:82,top:145,right:82}}><div style={{fontSize:96,fontWeight:800,letterSpacing:-4}}>Frameforge</div><div style={{fontSize:36,marginTop:18,color:'#ffcfaa'}}>Make videos with a coding agent.</div><div style={{width:160,height:4,background:'#ffbb7c',marginTop:36}} /></div>
</AbsoluteFill>;
