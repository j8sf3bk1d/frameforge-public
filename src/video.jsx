import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import project from '../projects/first-light/timing.json';
import captions from '../examples/captions/cues.json';
import {Explainer} from './explainer.jsx';
import {SocialPreview} from './social.jsx';

const Film = ({shots, audio, cues = []}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shot = shots.find(s => frame >= s.start && frame < s.end);
  const cue = cues.find(c => frame >= Math.round(c.startSeconds * fps) && frame < Math.round(c.endSeconds * fps));
  if (!shot) throw new Error(`No shot covers frame ${frame}`);
  const local = frame - shot.start;
  const progress = interpolate(local, [0, shot.end - shot.start], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: shot.background, color: '#f8f4e8', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
    <Audio src={staticFile(audio)} />
    <Img src={staticFile(shot.image)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + progress * 0.04})`}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(9,17,30,.76), transparent 90%)'}} />
    {!cues.length && <div style={{position: 'absolute', left: 100, bottom: 110, maxWidth: 850, textShadow: '0 2px 15px #101820'}}>
      <div style={{fontSize: 20, letterSpacing: 5, textTransform: 'uppercase', color: '#f2c57c'}}>A small story</div>
      <div style={{fontSize: 70, fontWeight: 700, lineHeight: 1.08, marginTop: 20}}>{shot.title}</div>
    </div>}
    {cue && <div style={{position: 'absolute', left: 120, right: 120, bottom: 70, textAlign: 'center', fontSize: 46, fontWeight: 700, whiteSpace: 'pre-line', textShadow: '0 2px 8px #000', background: 'rgba(0,0,0,.65)', padding: 18}}>{cue.text}</div>}
  </AbsoluteFill>;
};

export const Root = () => <>
  <Composition id="FirstLight" component={Film} durationInFrames={project.durationInFrames} fps={project.fps} width={1280} height={720} defaultProps={project} calculateMetadata={({props}) => ({durationInFrames: props.durationInFrames, fps: props.fps})} />
  <Composition id="FrameforgeSocial" component={SocialPreview} durationInFrames={1} fps={30} width={1280} height={640} />
  <Composition id="FrameforgeExplainer" component={Explainer} durationInFrames={720} fps={30} width={1280} height={720} />
  <Composition id="CaptionExample" component={Film} durationInFrames={project.durationInFrames} fps={project.fps} width={1280} height={720} defaultProps={{...project, ...captions}} />
</>;
