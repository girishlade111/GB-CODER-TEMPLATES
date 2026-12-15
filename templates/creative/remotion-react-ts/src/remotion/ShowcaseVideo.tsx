import React from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type ShowcaseVideoProps = {
  headline: string;
  subtitle: string;
  accentColor: string;
  reducedMotion: boolean;
};

const SceneIntro: React.FC<ShowcaseVideoProps> = ({
  headline,
  subtitle,
  accentColor,
  reducedMotion,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = reducedMotion
    ? 1
    : spring({
        frame,
        fps,
        config: { damping: 14, stiffness: 120 },
      });

  const opacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = reducedMotion ? 0 : interpolate(progress, [0, 1], [32, 0]);
  const badgeScale = reducedMotion ? 1 : interpolate(progress, [0, 1], [0.82, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070b14',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 64,
        color: '#f8fafc',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <Img
          src={staticFile('brand-badge.svg')}
          alt="Remotion composition emblem"
          style={{
            width: 112,
            height: 112,
            transform: `scale(${badgeScale})`,
            borderRadius: 20,
          }}
        />
        <div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: accentColor,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            Remotion Composition
          </div>
          <h1 style={{ fontSize: 60, lineHeight: 1.08, margin: 0, fontWeight: 800 }}>
            {headline}
          </h1>
          <p style={{ fontSize: 24, color: '#94a3b8', marginTop: 14, marginBottom: 0 }}>
            {subtitle}
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SceneTimeline: React.FC<{ accentColor: string; reducedMotion: boolean }> = ({
  accentColor,
  reducedMotion,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    { label: 'Keyframe Engine', metric: `${fps} FPS` },
    { label: 'Spring Physics', metric: 'Deterministic' },
    { label: 'Local Media', metric: 'SVG Assets' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0b1120',
        padding: 64,
        justifyContent: 'center',
        color: '#f8fafc',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ fontSize: 18, color: accentColor, fontWeight: 700, marginBottom: 24 }}>
        SEQUENCE 02 : TIMELINE &amp; STAGGER
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {cards.map((card, index) => {
          const delay = index * 8;
          const cardProgress = reducedMotion
            ? 1
            : spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 16, stiffness: 130 },
              });
          const y = reducedMotion ? 0 : interpolate(cardProgress, [0, 1], [36, 0]);
          const alpha = interpolate(frame - delay, [0, 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={card.label}
              style={{
                background: '#111c33',
                border: `1px solid ${accentColor}`,
                borderRadius: 16,
                padding: 28,
                opacity: alpha,
                transform: `translateY(${y}px)`,
              }}
            >
              <div style={{ fontSize: 18, color: '#94a3b8', marginBottom: 10 }}>{card.label}</div>
              <div style={{ fontSize: 38, fontWeight: 700 }}>{card.metric}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SceneMedia: React.FC<{ accentColor: string; reducedMotion: boolean }> = ({
  accentColor,
  reducedMotion,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const scale = reducedMotion
    ? 1
    : interpolate(frame, [0, 60], [0.96, 1.02], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070b14',
        padding: 64,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#f8fafc',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ textAlign: 'center', opacity, transform: `scale(${scale})` }}>
        <div style={{ fontSize: 18, color: accentColor, fontWeight: 700, marginBottom: 16 }}>
          SEQUENCE 03 : LOCAL ASSET COMPOSITION
        </div>
        <Img
          src={staticFile('studio-grid.svg')}
          alt="Studio spline timeline curve"
          style={{
            width: 680,
            height: 380,
            borderRadius: 16,
            border: `1px solid ${accentColor}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const ShowcaseVideo: React.FC<ShowcaseVideoProps> = (props) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames - 1)) * 100));

  return (
    <AbsoluteFill style={{ backgroundColor: '#070b14' }}>
      <Sequence from={0} durationInFrames={65}>
        <SceneIntro {...props} />
      </Sequence>
      <Sequence from={60} durationInFrames={65}>
        <SceneTimeline accentColor={props.accentColor} reducedMotion={props.reducedMotion} />
      </Sequence>
      <Sequence from={120} durationInFrames={60}>
        <SceneMedia accentColor={props.accentColor} reducedMotion={props.reducedMotion} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 6,
          backgroundColor: '#1e293b',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            backgroundColor: props.accentColor,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
