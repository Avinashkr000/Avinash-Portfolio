import { useState, useEffect } from 'react';
import './portfolio.css';

import Splash     from './components/Splash';
import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import About      from './components/About';
import Skills     from './components/Skills';
import Experience from './components/Experience';
import Projects   from './components/Projects';
import Contact    from './components/Contact';
import Footer     from './components/Footer';

const THEME_KEY = 'ak_theme';

export default function App() {
  const [theme, setTheme]   = useState(() => localStorage.getItem(THEME_KEY) || 'dark');
  const [ready, setReady]   = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <>
      {!ready && <Splash onDone={() => setReady(true)} />}

      <div className="noise-overlay" aria-hidden="true" />

      {ready && (
        <>
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
