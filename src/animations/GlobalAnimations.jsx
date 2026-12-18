
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GlobalAnimations() {
  useEffect(() => {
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

        // GLOBAL REVEALS
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          gsap.fromTo(
            element,
            {
              y: isMobile ? 16 : 28,
              opacity: 0,
              filter: 'blur(4px)',
            },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: isMobile ? 1 : 1.35,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // STAGGERED CHILD REVEALS
        gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
          const children = group.querySelectorAll('[data-reveal-child]');

          if (!children.length) return;

          gsap.fromTo(
            children,
            {
              y: isMobile ? 14 : 24,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: isMobile ? 0.85 : 1.1,
              stagger: isMobile ? 0.12 : 0.18,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 84%',
                once: true,
              },
            }
          );
        });

        // BACKGROUND PARALLAX
        gsap.utils.toArray('[data-parallax]').forEach((element) => {
          const originalSpeed =
            Number(element.dataset.parallax) || 0.15;

          const speed = isMobile
            ? originalSpeed * 0.3
            : originalSpeed;

          gsap.to(element, {
            yPercent: speed * -20,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: isMobile ? 3 : 2,
              invalidateOnRefresh: true,
            },
          });
        });
      }
    );

    const refreshAnimations = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('load', refreshAnimations);

    return () => {
      window.removeEventListener('load', refreshAnimations);
      media.revert();
    };
  }, []);

  return null;
}
