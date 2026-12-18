
import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Compass,
  Lightbulb,
  Zap,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    number: '01',
    title: 'EXPLORE',
    description:
      'Enter unfamiliar worlds, discover new technologies and venture beyond the limits of imagination.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'CREATE',
    description:
      'Build bold ideas, experiment with possibilities and turn your curiosity into something real.',
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'EXPERIENCE',
    description:
      'Meet creative minds, share unforgettable moments and become part of something extraordinary.',
    icon: Zap,
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();

    media.add(
      {
        desktop: '(min-width: 769px)',
        mobile: '(max-width: 768px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { desktop, reduceMotion } = context.conditions;

        if (reduceMotion) return;

        const intro = section.querySelectorAll('.about-reveal');
        const visual = section.querySelector('.about-visual');
        const cards = section.querySelectorAll('.about-card');
        const floating = section.querySelectorAll(
          '.about-floating-element'
        );
        const image = section.querySelector('.about-image-frame img');

        // TEXT REVEAL
        gsap.fromTo(
          intro,
          {
            y: 26,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
            },
          }
        );

        // KINGDOM IMAGE REVEAL
        if (visual) {
          gsap.fromTo(
            visual,
            {
              x: desktop ? 45 : 0,
              y: desktop ? 0 : 25,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 1.35,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: visual,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        // SUBTLE IMAGE PARALLAX
        if (image && desktop) {
          gsap.fromTo(
            image,
            {
              yPercent: -3,
            },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: visual,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 2.5,
              },
            }
          );
        }

        // THREE PILLARS — STAGGERED REVEAL
        if (cards.length) {
          gsap.fromTo(
            cards,
            {
              y: 32,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.18,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: cards[0].parentElement,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        // FLOATING DECORATIVE DETAILS
        floating.forEach((element, index) => {
          gsap.to(element, {
            y: index % 2 === 0 ? -13 : 13,
            rotation: index % 2 === 0 ? 5 : -5,
            duration: 4 + index,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="about-section"
      id="about"
      ref={sectionRef}
    >
      <div className="about-section-inner">

        <div className="about-top-label about-reveal">
          <span className="section-eyebrow">
            <Sparkles size={13} />
            01 — THE KINGDOM
          </span>

          <span className="about-coordinate">
            A WORLD WAITING TO BE DISCOVERED
          </span>
        </div>

        <div className="about-main-grid">

          <div className="about-copy">
            <p className="about-small-heading about-reveal">
              BEYOND THE KNOWN HORIZON
            </p>

            <h2 className="about-title about-reveal">
              Every world
              <br />
              has a <span>beginning.</span>
            </h2>

            <div className="about-divider about-reveal">
              <span />
            </div>

            <p className="about-description about-reveal">
              Somewhere beyond the ordinary lies a kingdom built
              for curious minds. A place where technology meets
              imagination, creativity becomes an adventure and
              every idea opens a new path.
            </p>

            <p className="about-description secondary about-reveal">
              Welcome to ARKYNE'27 — a celebration of innovation,
              exploration and the people who dare to think beyond
              boundaries. Your journey into the unknown starts here.
            </p>

            <a href="#events" className="about-link about-reveal">
              DISCOVER THE EXPERIENCES
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-visual">
            <div className="about-image-frame">
              <img
                src="/images/lost-kingdom-hero.png"
                alt="A mysterious voxel kingdom with floating islands and an ancient glowing castle"
                loading="lazy"
              />

              <div className="about-image-overlay" />

              <div className="about-image-caption">
                <span>THE LOST KINGDOM</span>
                <span>EST. ARKYNE'27</span>
              </div>

              <div className="about-visual-corner top-left" />
              <div className="about-visual-corner top-right" />
              <div className="about-visual-corner bottom-left" />
              <div className="about-visual-corner bottom-right" />
            </div>

            <div className="about-floating-mark about-floating-element">
              A
            </div>

            <div className="about-floating-element about-orbit-mark">
              ✧
            </div>

            <div className="about-image-index">
              <span>01</span>
              <span>THE BEGINNING</span>
            </div>
          </div>
        </div>

        <div className="about-highlights">
          <div className="about-highlights-heading about-reveal">
            <span>THE THREE PILLARS</span>
            <span>WHAT DEFINES THE JOURNEY</span>
          </div>

          <div className="about-card-grid">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article className="about-card" key={item.number}>
                  <div className="about-card-top">
                    <span>{item.number} / 03</span>
                    <Icon size={21} strokeWidth={1.4} />
                  </div>

                  <div className="about-card-symbol">
                    <Icon size={28} strokeWidth={1.2} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="about-card-bottom">
                    <span>ARKYNE'27</span>
                    <span>✦</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="about-bottom-line">
          <span>CURIOUS MINDS. LIMITLESS POSSIBILITIES.</span>
          <span>02 — THE ADVENTURE CONTINUES ↓</span>
        </div>

      </div>
    </section>
  );
}
