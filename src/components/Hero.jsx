
import { useEffect, useRef } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import './Hero.css';

const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 17) % 100}%`,
  delay: `${(i % 9) * -1.2}s`,
  duration: `${9 + (i % 5) * 1.5}s`,
  size: `${2 + (i % 3)}px`,
}));

export default function Hero() {
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);
  const contentRef = useRef(null);
  const portalRef = useRef(null);
  const underlineRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const background = backgroundRef.current;
    const content = contentRef.current;
    const portal = portalRef.current;
    const underline = underlineRef.current;

    if (!hero || !background || !content) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 769px)',
        mobile: '(max-width: 768px)',
        reducedMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { desktop, reducedMotion } = context.conditions;

        if (reducedMotion) {
          gsap.set(
            [
              '.hero-intro',
              '.hero-edition',
              '.hero-title',
              '.hero-tagline',
              '.hero-description',
              '.hero-actions',
            ],
            { clearProps: 'all' }
          );
          return;
        }

        const select = (selector) =>
          gsap.utils.toArray(selector, hero);

        const intro = select('.hero-intro');
        const edition = select('.hero-edition');
        const title = select('.hero-title');
        const tagline = select('.hero-tagline');
        const description = select('.hero-description');
        const actions = select('.hero-actions');
        const bottom = select('.hero-bottom');

        // INITIAL STATES
        gsap.set(
          [...intro, ...edition, ...title, ...tagline, ...description, ...actions, ...bottom],
          { opacity: 0 }
        );

        if (underline) {
          gsap.set(underline, {
            scaleX: 0,
            transformOrigin: 'center',
          });
        }

        // CINEMATIC INTRODUCTION
        const timeline = gsap.timeline({
          defaults: {
            ease: 'power3.out',
          },
        });

        timeline
          .fromTo(
            intro,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1 }
          )
          .fromTo(
            edition,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9 },
            '-=0.55'
          )
          .fromTo(
            title,
            { y: 55, opacity: 0, scale: 0.94 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1.6,
              ease: 'power3.out',
            },
            '-=0.35'
          );

        if (underline) {
          timeline.to(
            underline,
            {
              scaleX: 1,
              duration: 1.2,
              ease: 'power2.inOut',
            },
            '-=0.85'
          );
        }

        timeline
          .fromTo(
            tagline,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 },
            '-=0.65'
          )
          .fromTo(
            description,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 },
            '-=0.6'
          )
          .fromTo(
            actions,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9 },
            '-=0.55'
          )
          .fromTo(
            bottom,
            { opacity: 0 },
            { opacity: 1, duration: 1.1 },
            '-=0.3'
          );

        // BACKGROUND DEPTH
        gsap.fromTo(
          background,
          { scale: 1.12 },
          {
            scale: 1.045,
            duration: 16,
            ease: 'sine.inOut',
          }
        );

        // PORTAL ATMOSPHERE
        if (portal) {
          gsap.set(portal, {
            xPercent: -50,
            scale: 1,
          });

          gsap.to(portal, {
            scale: 1.14,
            opacity: 0.75,
            duration: 6,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        // DESKTOP MOUSE PARALLAX
        if (desktop) {
          let moveTween;

          const handleMouseMove = (event) => {
            const rect = hero.getBoundingClientRect();

            const x =
              (event.clientX - rect.left) / rect.width - 0.5;

            const y =
              (event.clientY - rect.top) / rect.height - 0.5;

            moveTween?.kill();

            moveTween = gsap.timeline();

            moveTween
              .to(
                background,
                {
                  x: x * -13,
                  y: y * -9,
                  duration: 1.5,
                  ease: 'power2.out',
                },
                0
              )
              .to(
                content,
                {
                  x: x * 4,
                  y: y * 3,
                  duration: 1.7,
                  ease: 'power2.out',
                },
                0
              );
          };

          const handleMouseLeave = () => {
            moveTween?.kill();

            gsap.to([background, content], {
              x: 0,
              y: 0,
              duration: 1.5,
              ease: 'power3.out',
            });
          };

          hero.addEventListener('mousemove', handleMouseMove);
          hero.addEventListener('mouseleave', handleMouseLeave);

          return () => {
            hero.removeEventListener('mousemove', handleMouseMove);
            hero.removeEventListener('mouseleave', handleMouseLeave);
            moveTween?.kill();
          };
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div
        className="hero-background"
        ref={backgroundRef}
      />

      <div className="hero-world-overlay" />

      <div
        className="hero-portal-glow"
        ref={portalRef}
      />

      <div className="hero-vignette" />

      <div className="hero-particles">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="hero-particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              width: particle.size,
              height: particle.size,
            }}
          />
        ))}
      </div>

      <div
        className="hero-content"
        ref={contentRef}
      >
        <div className="hero-intro">
          <Sparkles size={15} />
          <span>WELCOME TO THE LOST KINGDOM</span>
          <Sparkles size={15} />
        </div>

        <div className="hero-edition">
          AN UNKNOWN WORLD · A NEW ADVENTURE
        </div>

        <div className="hero-title-container">
          <h1 className="hero-title">
            ARKYNE<span className="hero-apostrophe">’27</span>
          </h1>
          <div
            className="hero-title-underline"
            ref={underlineRef}
          />
        </div>

        <div className="hero-tagline-row">
          <span className="hero-tagline">
            BUILT FOR THE CURIOUS
          </span>
        </div>

        <p className="hero-description">
          Beyond the familiar lies a world waiting to be
          discovered. Explore new dimensions, unlock ideas
          and become part of something extraordinary.
        </p>

        <div className="hero-actions">
          <a href="#events" className="hero-primary-button">
            <Compass size={17} />
            START YOUR ADVENTURE
            <ArrowUpRight size={17} />
          </a>

          <a href="#about" className="hero-text-button">
            DISCOVER THE KINGDOM
            <span>↗</span>
          </a>
        </div>
      </div>

      <div className="hero-side-label hero-side-left">
        <span>WORLD 01 — THE LOST KINGDOM</span>
      </div>

      <div className="hero-bottom">
        <span className="hero-bottom-left">
          ARKYNE’27 · COMPUTER SCIENCE
        </span>

        <a href="#about" className="hero-scroll-indicator">
          <span>EXPLORE THE WORLD</span>
          <ArrowDown size={16} />
        </a>

        <span className="hero-bottom-right">
          BUILT FOR THE CURIOUS
        </span>
      </div>
    </section>
  );
}
