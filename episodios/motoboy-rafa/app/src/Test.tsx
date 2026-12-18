import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Bento, Rafa, FontFaces} from './Kit';
export const Test: React.FC = () => {
  const f = useCurrentFrame();
  const page = Math.floor(f / 10);
  return (
    <AbsoluteFill style={{background: '#F3E6C4'}}>
      <FontFaces />
      {page === 0 && <>
        <Bento f={5} x={200} y={900} s={0.8} talk={false} />
        <Bento f={5} x={540} y={900} s={0.8} talk={false} armR={{a: -165, b: -8, hand: 'aberta'}} />
        <Bento f={5} x={880} y={900} s={0.8} talk={false} armR={{a: -25, b: 155, hand: 'joinha'}} armL={{a: 160, b: 10, hand: 'dois'}} />
        <Bento f={5} x={200} y={1850} s={0.8} talk={false} armL={{a: 0, aim: [0, 1100], hand: 'apontando'}} />
        <Bento f={5} x={540} y={1850} s={0.8} talk={false} armR={{a: 0, aim: [1080, 1350], hand: 'apontando'}} />
        <Bento f={5} x={880} y={1850} s={0.8} talk={false} armL={{a: 25, b: 95, hand: 'aberta'}} armR={{a: -25, b: 95, hand: 'aberta'}} />
      </>}
      {page === 1 && <>
        <Rafa f={5} x={200} y={900} s={0.8} />
        <Rafa f={5} x={540} y={900} s={0.8} face="susto" armL={{a: 150, b: 40, hand: 'mao'}} armR={{a: -10, b: 150, hand: 'celular'}} />
        <Rafa f={5} x={880} y={900} s={0.8} face="sorriso" armR={{a: -35, b: 125, hand: 'celular'}} />
        <Rafa f={5} x={200} y={1850} s={0.8} walking walk={0.25} armR={{a: -18, hand: 'sacola'}} armL={{a: 15}} />
        <Rafa f={5} x={540} y={1850} s={0.8} face="preocupado" slump={1} />
        <Rafa f={5} x={880} y={1850} s={0.8} face="sorriso" armR={{a: -33, hand: 'capacete'}} />
      </>}
    </AbsoluteFill>
  );
};
