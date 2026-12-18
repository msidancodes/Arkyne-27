
import { useEffect, useRef } from 'react';
import {
  LockKeyhole,
  ArrowUpRight,
  Sparkles,
  Crown,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Passes.css';

gsap.registerPlugin(ScrollTrigger);

export default function Passes() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();

    media.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        desktop: '(min-width: 769px)',
      },
      (context) => {
        const { reduceMotion, desktop } = context.conditions;

        if (reduceMotion) return;

        const content = section.querySelector('.passes-content');
        const elements = section.querySelectorAll('.passes-reveal');
        const orbit = section.querySelector('.passes-orbit');
        const emblem = section.querySelector('.passes-emblem');

        if (elements.length) {
          gsap.fromTo(
            elements,
            {
              opacity: 0,
              y: desktop ? 30 : 18,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.13,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: content,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }

        if (orbit) {
          gsap.to(orbit, {
            rotation: 360,
            duration: 65,
            repeat: -1,
            ease: 'none',
            transformOrigin: 'center center',
          });
        }

        if (emblem) {
          gsap.to(emblem, {
            y: -7,
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="passes-section"
      id="passes"
      ref={sectionRef}
    >
      {/* ATMOSPHERE */}
      <div className="passes-atmosphere" aria-hidden="true" />
      <div className="passes-light-beam" aria-hidden="true" />

      {/* ANCIENT ORBIT */}
      <div className="passes-orbit" aria-hidden="true">
        <span className="orbit-point" />
      </div>

      <div className="passes-content">

        {/* EYEBROW */}
        <div className="passes-eyebrow passes-reveal">
          <Sparkles size={14} />
          <span>04 — CLAIM YOUR PLACE</span>
        </div>

        {/* EMBLEM */}
        <div className="passes-emblem passes-reveal">
          <div className="passes-emblem-inner">
            <Crown size={19} strokeWidth={1.2} />
            <span>A</span>
          </div>
        </div>

        <p className="passes-overline passes-reveal">
          THE GATES WILL OPEN SOON
        </p>

        {/* TITLE */}
        <h2 className="passes-reveal">
          YOUR JOURNEY
          <span>AWAITS.</span>
        </h2>

        <div className="passes-title-divider passes-reveal">
          <span />
          <Sparkles size={13} />
          <span />
        </div>

        {/* PASS INFORMATION */}
        <div className="passes-information passes-reveal">
          <p className="passes-label">
            ENTRY PASSES
          </p>

          <p className="passes-launch">
            – LAUNCHING SOON
          </p>
        </div>

        <p className="passes-description passes-reveal">
          An extraordinary experience is taking shape.
          Prepare to explore new worlds, meet curious minds
          and become part of something beyond the ordinary.
          Your journey into ARKYNE begins soon.
        </p>

        {/* STATUS */}
        <div className="passes-status passes-reveal">
          <span className="status-indicator" />
          REGISTRATION NOT YET OPEN
        </div>

        {/* DISABLED BUTTON */}
        <button
          className="passes-button passes-reveal"
          type="button"
          disabled
          aria-disabled="true"
        >
          <LockKeyhole size={16} />
          <span>GET YOUR PASS</span>
          <ArrowUpRight size={16} />
        </button>

        <p className="passes-footer-note passes-reveal">
          STAY CURIOUS. THE UNKNOWN IS CLOSER THAN YOU THINK.
        </p>

      </div>
    </section>
  );
}
