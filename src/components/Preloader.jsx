
import { useEffect, useState } from 'react';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let current = 0;
    let interval;
    let exitTimer;
    let completeTimer;

    const finishLoading = () => {
      setProgress(100);

      exitTimer = setTimeout(() => {
        setExiting(true);

        completeTimer = setTimeout(() => {
          onComplete?.();
        }, 850);
      }, 350);
    };

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      finishLoading();
    } else {
      interval = setInterval(() => {
        current = Math.min(current + 3, 100);
        setProgress(current);

        if (current >= 100) {
          clearInterval(interval);
          finishLoading();
        }
      }, 45);
    }

    return () => {
      clearInterval(interval);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`cinematic-preloader ${exiting ? 'preloader-exit' : ''}`}
      role="status"
      aria-label="Loading ARKYNE 2027"
      aria-live="polite"
    >
      <div className="preloader-atmosphere" />

      <div className="preloader-content">
        <div className="preloader-emblem">
          <div className="emblem-ring emblem-ring-one" />
          <div className="emblem-ring emblem-ring-two" />
          <span>A</span>
        </div>

        <div className="preloader-wordmark">
          ARKYNE<span>'27</span>
        </div>

        <p className="preloader-tagline">
          BUILT FOR THE CURIOUS
        </p>

        <div className="preloader-progress">
          <div className="progress-info">
            <span>INITIALIZING EXPERIENCE</span>
            <span>{String(progress).padStart(2, '0')}%</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="preloader-footer">
          <span>EST. 2027</span>
          <span>THE UNKNOWN AWAITS</span>
        </div>
      </div>
    </div>
  );
}
