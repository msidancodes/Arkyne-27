
import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import './Navbar.css';

gsap.registerPlugin(ScrollToPlugin);

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Events', href: '#events' },
  { name: 'Experience', href: '#experience' },
  { name: 'Passes', href: '#passes' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  const navigationTween = useRef(null);

  // SCROLL STATE
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // ACTIVE SECTION DETECTION
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // MOBILE SCROLL LOCK
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // CLOSE MENU WITH ESCAPE
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // CLEAN UP ACTIVE SCROLL ANIMATION
  useEffect(() => {
    return () => {
      navigationTween.current?.kill();
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // CINEMATIC NAVIGATION
  const handleNavigation = (event, href) => {
    event.preventDefault();

    const target = document.querySelector(href);

    if (!target) return;

    // Stop previous navigation animation
    navigationTween.current?.kill();
    gsap.killTweensOf(window);

    // Close mobile menu
    closeMenu();

    // Calculate destination below fixed navbar
    const navbar = document.querySelector('.navbar');
    const navbarHeight = navbar?.offsetHeight || 80;

    const destination =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight -
      12;

    const distance = Math.abs(
      destination - window.scrollY
    );

    // Smooth cinematic duration
    const duration = Math.min(
      4.2,
      Math.max(2, distance / 420)
    );

    setActiveSection(href);

    navigationTween.current = gsap.to(window, {
      duration,
      scrollTo: {
        y: Math.max(0, destination),
        autoKill: false,
      },
      ease: 'power2.inOut',
      overwrite: 'auto',
      onComplete: () => {
        navigationTween.current = null;
      },
    });
  };

  return (
    <header
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
    >
      {/* BRAND */}
      <a
        href="#home"
        className="nav-brand"
        onClick={(event) =>
          handleNavigation(event, '#home')
        }
      >
        ARKYNE<span>’27</span>
        <small>BUILT FOR THE CURIOUS</small>
      </a>

      {/* NAVIGATION */}
      <nav
        id="primary-navigation"
        className={`nav-links ${
          menuOpen ? 'nav-links-open' : ''
        }`}
        aria-label="Main navigation"
      >
        {navLinks.map((link, index) => (
          <a
            key={link.name}
            href={link.href}
            className={
              activeSection === link.href
                ? 'nav-link-active'
                : ''
            }
            aria-current={
              activeSection === link.href
                ? 'location'
                : undefined
            }
            style={{
              '--link-index': index,
            }}
            onClick={(event) =>
              handleNavigation(event, link.href)
            }
          >
            {link.name}
          </a>
        ))}
      </nav>

      {/* DESKTOP PASS CTA */}
      <a
        href="#passes"
        className="nav-button"
        onClick={(event) =>
          handleNavigation(event, '#passes')
        }
      >
        GET YOUR PASS
        <ArrowUpRight size={15} />
      </a>

      {/* MOBILE MENU */}
      <button
        className="mobile-menu-button"
        type="button"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? (
          <X size={23} />
        ) : (
          <Menu size={23} />
        )}
      </button>
    </header>
  );
}
