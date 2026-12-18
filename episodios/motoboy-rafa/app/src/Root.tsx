import React from 'react';
import {Composition} from 'remotion';
import {Test} from './Test';
import {Episode, TOTAL, Cover} from './Episode';
export const Root: React.FC = () => (
  <>
    <Composition id="Test" component={Test} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Motoboy" component={Episode} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="CapaA" component={() => <Cover v="A" />} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CapaB" component={() => <Cover v="B" />} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);
