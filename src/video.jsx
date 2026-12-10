import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import project from '../projects/first-light/timing.json';

const Film = ({shots, audio}) => {
  const frame = useCurrentFrame();
  const shot = shots.find(s => frame >= s.start && frame < s.end);
  if (!shot) throw new Error(`No shot covers frame ${frame}`);
  const local = frame - shot.start;
  const progress = interpolate(local, [0, shot.end - shot.start], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: shot.background, color: '#f8f4e8', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
    <Audio src={staticFile(audio)} />
    <Img src={staticFile(shot.image)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + progress * 0.04})`}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(9,17,30,.76), transparent 90%)'}} />
    <div style={{position: 'absolute', left: 100, bottom: 110, maxWidth: 850, textShadow: '0 2px 15px #101820'}}>
      <div style={{fontSize: 20, letterSpacing: 5, textTransform: 'uppercase', color: '#f2c57c'}}>A small story</div>
      <div style={{fontSize: 70, fontWeight: 700, lineHeight: 1.08, marginTop: 20}}>{shot.title}</div>
    </div>
  </AbsoluteFill>;
};

export const Root = () => <Composition id="FirstLight" component={Film} durationInFrames={project.durationInFrames} fps={project.fps} width={1280} height={720} defaultProps={project} calculateMetadata={({props}) => ({durationInFrames: props.durationInFrames, fps: props.fps})} />;
