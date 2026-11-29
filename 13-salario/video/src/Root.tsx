import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import tt from './data/tiktok.json';

export const Root: React.FC = () => (
  <>
    <Composition id="tiktok" component={Video} width={1080} height={1920} fps={30}
      durationInFrames={tt.frames} defaultProps={{data: tt as any, mix: true}} />
  </>
);
