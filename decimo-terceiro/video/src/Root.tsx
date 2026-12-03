import React from 'react';
import {Composition} from 'remotion';
import {Longo} from './Longo';
import {Thumb} from './Thumb';
import lg from './data/longo.json';

export const Root: React.FC = () => (
  <>
    <Composition id="longo" component={Longo} width={1920} height={1080} fps={30} durationInFrames={lg.frames} defaultProps={{data: lg as any}} />
    <Composition id="thumb-a" component={Thumb} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{v: 'A' as const}} />
    <Composition id="thumb-b" component={Thumb} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{v: 'B' as const}} />
  </>
);
