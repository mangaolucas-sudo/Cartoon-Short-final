import React from 'react';
import {Composition} from 'remotion';
import {Exemplo} from './Exemplo';

export const Root: React.FC = () => (
  <Composition id="exemplo" component={Exemplo} width={1080} height={1920} fps={30} durationInFrames={240} />
);
