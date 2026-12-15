import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { ShowcaseVideo, type ShowcaseVideoProps } from './ShowcaseVideo';

export const RemotionRoot: React.FC = () => {
  const defaultProps: ShowcaseVideoProps = {
    headline: 'Programmatic Motion in React',
    subtitle: 'Sequences, spring physics, and local SVG assets',
    accentColor: '#38bdf8',
    reducedMotion: false,
  };

  return (
    <Composition
      id="CreativeShowcase"
      component={ShowcaseVideo}
      durationInFrames={180}
      fps={30}
      width={1280}
      height={720}
      defaultProps={defaultProps}
    />
  );
};

registerRoot(RemotionRoot);
