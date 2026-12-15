import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import { ShowcaseVideo, type ShowcaseVideoProps } from './remotion/ShowcaseVideo';

const TOTAL_FRAMES = 180;
const FPS = 30;

const ACCENTS = [
  { label: 'Sky', value: '#38bdf8' },
  { label: 'Violet', value: '#a855f7' },
  { label: 'Emerald', value: '#10b981' },
];

export default function App() {
  const playerRef = useRef<PlayerRef>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [headline, setHeadline] = useState('Programmatic Motion in React');
  const [accentColor, setAccentColor] = useState('#38bdf8');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const handleFrameUpdate = (event: { detail: { frame: number } }) => {
      setCurrentFrame(event.detail.frame);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    player.addEventListener('frameupdate', handleFrameUpdate);
    player.addEventListener('play', handlePlay);
    player.addEventListener('pause', handlePause);

    return () => {
      player.removeEventListener('frameupdate', handleFrameUpdate);
      player.removeEventListener('play', handlePlay);
      player.removeEventListener('pause', handlePause);
    };
  }, []);

  const inputProps = useMemo<ShowcaseVideoProps>(
    () => ({
      headline,
      subtitle: 'Sequences, spring physics, and local SVG assets',
      accentColor,
      reducedMotion,
    }),
    [headline, accentColor, reducedMotion],
  );

  const togglePlayback = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  };

  const seekToFrame = (frame: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, frame));
    playerRef.current?.seekTo(clamped);
    setCurrentFrame(clamped);
  };

  return (
    <main className="studio-layout">
      <header className="studio-header">
        <div>
          <p className="eyebrow">Remotion 4 + React + TypeScript</p>
          <h1>Composition Timeline Studio</h1>
        </div>
        <div className="badge-row">
          <span className="pill" data-testid="remotion-frame-readout">
            Frame {currentFrame} / {TOTAL_FRAMES} ({FPS} fps)
          </span>
          {reducedMotion && (
            <span className="pill pill-warn" data-testid="remotion-reduced-motion">
              Reduced Motion
            </span>
          )}
        </div>
      </header>

      <section className="player-stage" aria-label="Remotion Composition Player">
        <Player
          ref={playerRef}
          component={ShowcaseVideo}
          inputProps={inputProps}
          durationInFrames={TOTAL_FRAMES}
          fps={FPS}
          compositionWidth={1280}
          compositionHeight={720}
          controls
          loop
          autoPlay={!reducedMotion}
          style={{ width: '100%', maxWidth: 880, aspectRatio: '16 / 9', borderRadius: 8 }}
        />
      </section>

      <section className="timeline-controls" aria-label="Timeline and Composition Controls">
        <div className="scrubber-row">
          <button
            type="button"
            className="btn btn-primary"
            data-testid="remotion-play-toggle"
            onClick={togglePlayback}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <input
            type="range"
            min={0}
            max={TOTAL_FRAMES - 1}
            value={currentFrame}
            aria-label="Timeline frame scrubber"
            data-testid="remotion-scrubber"
            onChange={(e) => seekToFrame(Number(e.target.value))}
          />
        </div>

        <div className="controls-grid">
          <div className="field-group">
            <span className="field-label">Jump to Scene</span>
            <div className="btn-group">
              <button type="button" className="btn" data-testid="scene-intro" onClick={() => seekToFrame(15)}>
                01 Intro (f15)
              </button>
              <button type="button" className="btn" data-testid="scene-timeline" onClick={() => seekToFrame(75)}>
                02 Cards (f75)
              </button>
              <button type="button" className="btn" data-testid="scene-media" onClick={() => seekToFrame(135)}>
                03 Media (f135)
              </button>
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="headline-input" className="field-label">
              Headline Prop
            </label>
            <input
              id="headline-input"
              type="text"
              className="text-input"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          <div className="field-group">
            <span className="field-label">Accent</span>
            <div className="btn-group">
              {ACCENTS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`btn ${accentColor === item.value ? 'active' : ''}`}
                  onClick={() => setAccentColor(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="runtime-note" data-testid="remotion-runtime-note">
          Browser preview runs via @remotion/player on Vite. Native Remotion Studio bundling and
          Chromium/FFmpeg MP4 export require a desktop/CI Node environment outside WebContainer.
        </p>
      </section>
    </main>
  );
}
