
import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './App.css';

import Navbar from './components/Navbar.jsx';
import Preloader from './components/Preloader.jsx';

import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Events from './components/Events.jsx';
import Experience from './components/Experience.jsx';
import Passes from './components/Passes.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

import GlobalAnimations from './animations/GlobalAnimations.jsx';
import AmbientParticles from './components/AmbientParticles.jsx';
import CinematicAtmosphere from './components/CinematicAtmosphere.jsx';
import SectionTransition from './components/SectionTransition.jsx';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.classList.toggle('site-loading', loading);

    return () => {
      document.body.classList.remove('site-loading');
    };
  }, [loading]);

  useEffect(() => {
    if (loading) return;

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(frame);
  }, [loading]);

  return (
    <div className={`site-shell ${loading ? 'is-loading' : 'is-ready'}`}>
      {/* GLOBAL VISUAL EFFECTS */}
      <div className="noise-overlay" aria-hidden="true" />

      <CinematicAtmosphere />
      <SectionTransition />
      <GlobalAnimations />
      <AmbientParticles />

      {/* PRELOADER */}
      {loading && (
        <Preloader onComplete={() => setLoading(false)} />
      )}

      {/* NAVIGATION */}
      <Navbar />

      {/* MAIN WEBSITE */}
      <main>
        <Hero />
        <About />
        <Events />
        <Experience />
        <Passes />
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App;
