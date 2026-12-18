
import { useEffect, useRef } from 'react';
import {
  Mountain,
  Music2,
  Users,
  ArrowUpRight,
  Compass,
  Sparkles,
  Crown,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    number: '01',
    title: 'Beyond the Mountains',
    category: 'TREKKING & EXPLORATION',
    description:
      'Leave the familiar behind. Explore the outdoors, discover breathtaking landscapes and experience the world beyond the kingdom walls.',
    detail: 'THE CALL OF THE WILD',
    icon: Mountain,
  },
  {
    number: '02',
    title: 'Feel the Frequency',
    category: 'CULTURAL EXPERIENCES',
    description:
      'Celebrate creativity, music, art and the energy of a gathering where every moment becomes a memory.',
    detail: 'THE SPIRIT OF CELEBRATION',
    icon: Music2,
  },
  {
    number: '03',
    title: 'Find Your People',
    category: 'COMMUNITY & CONNECTIONS',
    description:
      'Meet curious minds, exchange ideas and discover connections that continue long after the journey ends.',
    detail: 'A KINGDOM OF IDEAS',
    icon: Users,
  },
];

export default function Experience() {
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

        const intro = section.querySelector('.experience-intro');
        const rows = section.querySelectorAll('.experience-row');
        const markers = section.querySelectorAll('.experience-icon');

        if (intro) {
          gsap.fromTo(
            intro,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: intro,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        if (rows.length) {
          gsap.fromTo(
            rows,
            {
              opacity: 0,
              x: desktop ? 35 : 0,
              y: desktop ? 0 : 20,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.95,
              stagger: 0.17,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: rows[0],
                start: 'top 85%',
                once: true,
              },
            }
          );
        }

        markers.forEach((marker, index) => {
          gsap.to(marker, {
            boxShadow: '0 0 28px rgba(204, 164, 94, 0.2)',
            duration: 2.5 + index * 0.4,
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
      className="experience-section"
      id="experience"
      ref={sectionRef}
    >
      <div className="experience-inner">

        {/* INTRO */}
        <div className="experience-intro">
          <div className="experience-eyebrow">
            <Compass size={14} />
            <span>03 — BEYOND THE SCREEN</span>
          </div>

          <p className="experience-overline">
            SOME THINGS GO BEYOND TECHNOLOGY
          </p>

          <h2>
            THE WORLD
            <span>IS YOURS TO EXPLORE.</span>
          </h2>

          <p className="experience-description">
            The journey doesn't end at the edge of a screen.
            Step into a world of exploration, celebration and
            connections. Discover the experiences that make
            ARKYNE more than just a tech fest.
          </p>
        </div>

        {/* JOURNEY */}
        <div className="experience-journey-heading">
          <span>THE KINGDOM JOURNEY</span>
          <span>THREE WAYS TO EXPERIENCE MORE</span>
        </div>

        <div className="experience-list">
          <div className="experience-path" />

          {experiences.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="experience-row"
                key={item.number}
              >
                <div className="experience-number">
                  {item.number}
                </div>

                <div className="experience-icon">
                  <Icon size={25} strokeWidth={1.25} />
                </div>

                <div className="experience-copy">
                  <span className="experience-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <span className="experience-detail">
                    <Sparkles size={12} />
                    {item.detail}
                  </span>
                </div>

                <div className="experience-arrow">
                  <ArrowUpRight size={22} />
                </div>
              </article>
            );
          })}
        </div>

        {/* END OF JOURNEY */}
        <div className="experience-ending">
          <div className="experience-ending-icon">
            <Crown size={22} strokeWidth={1.2} />
          </div>

          <p>EVERY JOURNEY CREATES A STORY.</p>
          <span>MAKE YOURS UNFORGETTABLE.</span>
        </div>

        <div className="experience-bottom-note">
          <span>MAKE IT MORE THAN A MEMORY.</span>
          <span>04 — YOUR JOURNEY AWAITS ↓</span>
        </div>

      </div>
    </section>
  );
}
