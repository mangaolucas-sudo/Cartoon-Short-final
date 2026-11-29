import React from 'react';
import {Composition} from 'remotion';
import {Exemplo} from './Exemplo';
import {Exemplo2} from './Exemplo2';

export const Root: React.FC = () => (
  <>
    <Composition id="exemplo" component={Exemplo} width={1080} height={1920} fps={30} durationInFrames={240} />
    <Composition id="exemplo2" component={Exemplo2} width={1080} height={1920} fps={30} durationInFrames={240} />
  </>
);
