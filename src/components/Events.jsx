
import { useEffect, useRef } from 'react';
import {
  Scan,
  Glasses,
  Code2,
  Terminal,
  Mic2,
  Mountain,
  Music2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Events.css';

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    number: '01',
    title: 'Augmented Reality',
    category: 'IMMERSIVE TECHNOLOGY',
    description:
      'Discover digital experiences that blend virtual elements with the world around you.',
    icon: Scan,
    accent: 'reality',
  },
  {
    number: '02',
    title: 'Virtual Reality',
    category: 'NEW DIMENSIONS',
    description:
      'Step into immersive environments and experience technology from a completely new perspective.',
    icon: Glasses,
    accent: 'virtual',
  },
  {
    number: '03',
    title: 'Vibe Coding',
    category: 'CREATIVE DEVELOPMENT',
    description:
      'Turn ambitious ideas into working experiences through creativity, experimentation and code.',
    icon: Code2,
    accent: 'coding',
  },
  {
    number: '04',
    title: 'Technical Workshops',
    category: 'LEARN & BUILD',
    description:
      'Explore practical skills, emerging technologies and hands-on technical experiences.',
    icon: Terminal,
    accent: 'workshop',
  },
  {
    number: '05',
    title: 'Expert Sessions',
    category: 'INSIGHTS & INSPIRATION',
    description:
      'Learn from experienced voices and discover perspectives that go beyond the classroom.',
    icon: Mic2,
    accent: 'expert',
  },
  {
    number: '06',
    title: 'Trekking',
    category: 'BEYOND THE ORDINARY',
    description:
      'Leave the familiar paths behind and discover the beauty of the world beyond the screen.',
    icon: Mountain,
    accent: 'trekking',
  },
  {
    number: '07',
    title: 'Cultural Programmes',
    category: 'CELEBRATE TOGETHER',
    description:
      'Experience the energy of creativity, music, culture and unforgettable moments.',
    icon: Music2,
    accent: 'culture',
  },
];

export default function Events() {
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
        const { reduceMotion, desktop } = context.conditions;

        if (reduceMotion) return;

        const heading = section.querySelector('.events-heading');
        const cards = section.querySelectorAll('.event-panel');
        const bottomNote = section.querySelector('.events-bottom-note');

        if (heading) {
          gsap.fromTo(
            heading,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: heading,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            {
              opacity: 0,
              y: desktop ? 38 : 22,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: desktop ? 0.13 : 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: cards[0],
                start: 'top 85%',
                once: true,
              },
            }
          );
        }

        if (bottomNote) {
          gsap.fromTo(
            bottomNote,
            { opacity: 0, y: 15 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: bottomNote,
                start: 'top 92%',
                once: true,
              },
            }
          );
        }
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="events-section"
      id="events"
      ref={sectionRef}
    >
      <div className="events-inner">

        {/* SECTION HEADING */}
        <div className="events-heading">
          <div className="events-eyebrow">
            <Sparkles size={14} />
            <span>02 — WHAT AWAITS</span>
          </div>

          <p className="events-overline">
            ENTER A WORLD OF POSSIBILITIES
          </p>

          <h2>
            EXPLORE THE
            <span>EXTRAORDINARY.</span>
          </h2>

          <p className="events-intro">
            Beyond the familiar lies a world of discovery.
            From immersive realities to creative experiments
            and adventures beyond the screen, find your
            next experience in the kingdom.
          </p>
        </div>

        {/* EXPERIENCE COLLECTION */}
        <div className="events-grid">
          {events.map((event) => {
            const Icon = event.icon;

            return (
              <article
                className={`event-panel event-${event.accent}`}
                key={event.number}
              >
                <div className="event-panel-top">
                  <span>{event.number} / 07</span>

                  <div className="event-icon">
                    <Icon size={24} strokeWidth={1.3} />
                  </div>
                </div>

                <div className="event-panel-content">
                  <span className="event-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>
                </div>

                <div className="event-panel-bottom">
                  <span>ARKYNE'27 EXPERIENCE</span>
                  <ArrowUpRight size={17} />
                </div>

                <span className="event-panel-watermark">
                  {event.number}
                </span>
              </article>
            );
          })}
        </div>

        {/* BOTTOM LABEL */}
        <div className="events-bottom-note">
          <span>MORE EXPERIENCES AWAIT</span>
          <span>03 — BEYOND THE SCREEN ↓</span>
        </div>

      </div>
    </section>
  );
}
