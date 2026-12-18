
import { ArrowUp, Sparkles } from 'lucide-react';
import './Footer.css';

const footerLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EVENTS', href: '#events' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PASSES', href: '#passes' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Footer() {
  const handleBackToTop = () => {
    const home = document.querySelector('#home');

    if (home) {
      home.scrollIntoView({
        behavior: window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="footer-section">
      <div className="footer-atmosphere" aria-hidden="true" />

      <div className="footer-inner">

        {/* TOP BRAND AREA */}
        <div className="footer-top">

          <div className="footer-brand">
            <div className="footer-brand-symbol">
              <Sparkles size={17} />
            </div>

            <h2>ARKYNE<span>’27</span></h2>

            <p>BUILT FOR THE CURIOUS.</p>
          </div>

          <div className="footer-navigation">
            <p className="footer-heading">EXPLORE THE KINGDOM</p>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-message">
            <p className="footer-heading">THE JOURNEY AWAITS</p>

            <p>
              A world of technology, creativity and discovery.
              Stay curious and be part of the experience.
            </p>

            <span>SEE YOU BEYOND THE ORDINARY.</span>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="footer-divider">
          <span />
          <Sparkles size={13} />
          <span />
        </div>

        {/* BOTTOM AREA */}
        <div className="footer-bottom">

          <p className="footer-copyright">
            © 2027 ARKYNE’27. ALL RIGHTS RESERVED.
          </p>

          <p className="footer-credit">
            BUILT FOR THE CURIOUS.
          </p>

          <button
            className="footer-top-button"
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={15} />
          </button>

        </div>

      </div>
    </footer>
  );
}
