
import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const elements = section.querySelectorAll('.contact-reveal');

      gsap.fromTo(
        elements,
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-atmosphere" aria-hidden="true" />

      <div className="contact-inner">

        {/* INTRO */}
        <div className="contact-heading contact-reveal">
          <div className="contact-eyebrow">
            <Sparkles size={14} />
            <span>THE JOURNEY DOESN'T END HERE</span>
          </div>

          <p className="contact-overline">
            FIND YOUR WAY TO US
          </p>

          <h2>
            EVERY GREAT
            <span>JOURNEY STARTS</span>
            WITH A CONNECTION.
          </h2>

          <p className="contact-description">
            Have a question, an idea or something exciting to share?
            We'd love to hear from you. Reach out and become part
            of the ARKYNE experience.
          </p>
        </div>

        {/* CONTACT DETAILS */}
        <div className="contact-grid">

          <article className="contact-card contact-reveal">
            <div className="contact-card-icon">
              <Mail size={21} />
            </div>

            <p className="contact-card-label">
              WRITE TO US
            </p>

            <h3>
              Got something to ask?
            </h3>

            <p>
              For enquiries, collaborations and event-related
              questions.
            </p>

            <span className="contact-placeholder">
              Official email coming soon
            </span>
          </article>

          <article className="contact-card contact-reveal">
            <div className="contact-card-icon">
              <Instagram size={21} />
            </div>

            <p className="contact-card-label">
              FOLLOW THE JOURNEY
            </p>

            <h3>
              Stay in the loop.
            </h3>

            <p>
              Follow our social channels for announcements,
              updates and glimpses of what's coming.
            </p>

            <span className="contact-placeholder">
              Instagram link coming soon
            </span>
          </article>

          <article className="contact-card contact-reveal">
            <div className="contact-card-icon">
              <MapPin size={21} />
            </div>

            <p className="contact-card-label">
              FIND US
            </p>

            <h3>
              Your destination awaits.
            </h3>

            <p>
              Join us at our campus for a journey
              filled with technology, creativity and discovery.
            </p>

            <span className="contact-placeholder">
              Venue details coming soon
            </span>
          </article>

        </div>

        {/* FINAL BRAND MOMENT */}
        <div className="contact-ending contact-reveal">
          <div className="contact-ending-line" />

          <p className="contact-ending-label">
            UNTIL THE GATES OPEN
          </p>

          <h3>ARKYNE’27</h3>

          <p className="contact-tagline">
            BUILT FOR THE CURIOUS.
          </p>

          <div className="contact-ending-symbol">
            <Sparkles size={15} />
          </div>
        </div>

      </div>
    </section>
  );
}
