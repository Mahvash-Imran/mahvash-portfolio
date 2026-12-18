import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const links = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false); };
    if (menuOpen) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const nextTheme = theme === 'light' ? 'Dark+' : 'Light+';

  return (
    <header className="vscode-chrome">
      <div className="titlebar">
        <div className="window-controls" aria-hidden="true">
          <span className="win-btn close" />
          <span className="win-btn min" />
          <span className="win-btn max" />
        </div>
        <span className="titlebar-label">Mahvash Imran — portfolio</span>
        <div className="titlebar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {nextTheme}
          </button>
          <button
            type="button"
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav id="site-menu" className={`menubar ${menuOpen ? 'open' : ''}`} aria-label="Sections">
        <button type="button" className="menubar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Explorer
        </button>
        {links.map(link => (
          <button key={link} type="button" className="menubar-item" onClick={() => scrollTo(link)}>
            {link}
          </button>
        ))}
      </nav>
    </header>
  );
}
