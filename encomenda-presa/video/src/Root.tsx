import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import tt from './data/tiktok.json';
import yt from './data/youtube.json';

export const Root: React.FC = () => (
  <>
    <Composition id="tiktok" component={Video} width={1080} height={1920} fps={30}
      durationInFrames={tt.frames} defaultProps={{data: tt as any, mix: true}} />
    <Composition id="youtube" component={Video} width={1080} height={1920} fps={30}
      durationInFrames={yt.frames} defaultProps={{data: yt as any, mix: true}} />
  </>
);
