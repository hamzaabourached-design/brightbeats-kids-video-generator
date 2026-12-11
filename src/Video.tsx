import React from 'react';
import {AbsoluteFill, Audio, Composition, staticFile} from 'remotion';
import {PuzzleVideo} from './PuzzleVideo';

export const RemotionVideo: React.FC = () => {
  return (
    <>
      <Composition
        id="PuzzleVideo"
        component={PuzzleVideo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: 'The Sharing Puzzle',
          question: 'Who gets the last red apple?',
          choices: ['Both share', 'One takes it', 'Ask a friend'],
          lesson: 'Sharing fairly makes everyone smile!',
        }}
      />
    </>
  );
};
