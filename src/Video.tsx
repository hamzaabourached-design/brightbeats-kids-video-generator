import React from 'react';
import {Audio, Composition} from 'remotion';
import {PuzzleVideo} from './PuzzleVideo';

export const RemotionVideo: React.FC = () => (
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
        choices: ['Both friends share', 'One friend takes it', 'Ask a grown-up'],
        answerIndex: 0,
        lesson: 'Sharing fairly makes everyone smile!',
        voiceoverSrc: '',
      }}
    />
  </>
);
