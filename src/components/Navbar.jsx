import { useState, useEffect } from 'react';

const LINKS = [
  { id: 'home',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'skills',     label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
  { id: 'contact',    label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [active, setActive] = useState('home');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrolled = doc.scrollTop || document.body.scrollTop;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollPct(total > 0 ? (scrolled / total) * 100 : 0);

      const ids = LINKS.map(l => l.id);
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) {
          setActive(id); break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-bar" style={{ width: `${scrollPct}%` }} />
      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="nav-logo">
            <span className="br">&lt;</span>AK<span className="br">/&gt;</span>
          </a>
          <div className="nav-links">
            {LINKS.map(l => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''}>
                {l.label}
              </a>
            ))}
            <button className="theme-btn" onClick={toggleTheme}>
              {theme === 'dark' ? '☀ light' : '☽ dark'}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
