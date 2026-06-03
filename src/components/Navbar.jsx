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
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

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
            aria-label={theme === 'light' ? 'Dark+' : 'Light+'}
            title={theme === 'light' ? 'Switch to Dark+' : 'Switch to Light+'}
          >
            {theme === 'light' ? 'Dark+' : 'Light+'}
          </button>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav className={`menubar ${menuOpen ? 'open' : ''}`}>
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
