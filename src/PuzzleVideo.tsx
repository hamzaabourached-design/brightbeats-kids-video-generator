import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const COLORS = {
  navy: '#26367A',
  blue: '#36C5F0',
  purple: '#7C5CFF',
  yellow: '#FFD84D',
  pink: '#FF7A8A',
  white: '#FFFFFF',
};

type Props = {
  title: string;
  question: string;
  choices: string[];
  answerIndex: number;
  lesson: string;
  voiceoverSrc?: string;
};

const Card: React.FC<React.PropsWithChildren<{delay: number}>> = ({children, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({frame: frame - delay, fps, from: 0, to: 1, durationInFrames: 18});
  return <div style={{transform: `scale(${scale})`, width: '100%'}}>{children}</div>;
};

export const PuzzleVideo: React.FC<Props> = ({
  title,
  question,
  choices,
  answerIndex,
  lesson,
  voiceoverSrc,
}) => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const answerVisible = frame >= 645;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.blue})`,
        fontFamily: 'Arial, sans-serif',
        color: COLORS.navy,
      }}
    >
      <Audio src={staticFile('audio/brightbeats-bed.wav')} volume={0.16} loop />
      {voiceoverSrc ? <Audio src={staticFile(voiceoverSrc)} volume={1} /> : null}

      <div style={{position: 'absolute', left: 70, right: 70, top: 75, textAlign: 'center', opacity: titleOpacity}}>
        <div style={{display: 'inline-block', background: COLORS.yellow, borderRadius: 40, padding: '18px 38px', fontSize: 42, fontWeight: 900}}>
          BRIGHTBEATS KIDS
        </div>
      </div>

      <div style={{position: 'absolute', left: 75, right: 75, top: 210, textAlign: 'center'}}>
        <Card delay={20}>
          <div style={{background: COLORS.white, borderRadius: 50, padding: '42px 50px', boxShadow: '0 18px 0 rgba(38,54,122,.18)'}}>
            <div style={{fontSize: 46, fontWeight: 900, marginBottom: 18}}>{title}</div>
            <div style={{fontSize: 38, lineHeight: 1.25}}>{question}</div>
          </div>
        </Card>
      </div>

      <div style={{position: 'absolute', left: 100, right: 100, top: 610, display: 'flex', flexDirection: 'column', gap: 28}}>
        {choices.map((choice, index) => {
          const highlighted = answerVisible && index === answerIndex;
          return (
            <Card key={choice} delay={110 + index * 22}>
              <div style={{
                background: highlighted ? COLORS.yellow : COLORS.white,
                border: `10px solid ${highlighted ? COLORS.navy : COLORS.white}`,
                borderRadius: 40,
                minHeight: 150,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 42,
                fontWeight: 900,
                textAlign: 'center',
                boxShadow: '0 16px 0 rgba(38,54,122,.16)',
              }}>
                {choice}
              </div>
            </Card>
          );
        })}
      </div>

      {frame >= 645 ? (
        <div style={{position: 'absolute', left: 55, right: 55, bottom: 90, textAlign: 'center'}}>
          <Card delay={645}>
            <div style={{background: COLORS.pink, color: COLORS.white, borderRadius: 45, padding: '38px 42px', border: `10px solid ${COLORS.white}`, boxShadow: '0 18px 0 rgba(38,54,122,.22)'}}>
              <div style={{fontSize: 38, fontWeight: 900}}>SMART ANSWER!</div>
              <div style={{fontSize: 36, marginTop: 12, lineHeight: 1.25}}>{lesson}</div>
            </div>
          </Card>
        </div>
      ) : (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 130, textAlign: 'center', fontSize: 50, fontWeight: 900, color: COLORS.white}}>
          Think... which choice is kindest?
        </div>
      )}

      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: COLORS.yellow}} />
    </AbsoluteFill>
  );
};
