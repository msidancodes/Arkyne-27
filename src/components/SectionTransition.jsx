
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SectionTransition.css';

gsap.registerPlugin(ScrollTrigger);

export default function SectionTransition() {
  const lightRef = useRef(null);

  useEffect(() => {
    const light = lightRef.current;
    if (!light) return;

    const media = gsap.matchMedia();

    media.add(
      {
        isMobile: '(max-width: 768px)',
        isDesktop: '(min-width: 769px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isMobile, reduceMotion } = context.conditions;

        if (reduceMotion) return;

        gsap.set(light, {
          x: '-110vw',
          opacity: 0,
        });

        let isSweeping = false;

        const sweep = gsap.timeline({
          paused: true,
          onStart: () => {
            isSweeping = true;
          },
          onComplete: () => {
            isSweeping = false;
          },
        });

        sweep
          .fromTo(
            light,
            {
              x: '-110vw',
              opacity: 0,
            },
            {
              x: '110vw',
              opacity: isMobile ? 0.38 : 0.58,
              duration: isMobile ? 2.8 : 3.4,
              ease: 'power2.inOut',
            }
          )
          .to(light, {
            opacity: 0,
            duration: 1.2,
            ease: 'power2.out',
          });

        const sections = gsap.utils.toArray('main > section');

        sections.forEach((section) => {
          ScrollTrigger.create({
            trigger: section,
            start: 'top 72%',
            end: 'bottom 28%',

            onEnter: () => {
              if (!isSweeping) sweep.restart();
            },

            onEnterBack: () => {
              if (!isSweeping) sweep.restart();
            },
          });
        });

        return () => {
          sweep.kill();
        };
      }
    );

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      media.revert();
    };
  }, []);

  return (
    <div className="section-transition" aria-hidden="true">
      <div
        className="section-light-sweep"
        ref={lightRef}
      />
    </div>
  );
}
