import { personal } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">Mahvash Imran</div>
        <div className="footer-copy">
          Designed &amp; Built by <span>Mahvash Imran</span> · {new Date().getFullYear()}
        </div>
        <div className="footer-links">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hoverable">GitHub</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hoverable">LinkedIn</a>
          <a href={`mailto:${personal.email}`} className="hoverable">Email</a>
        </div>
      </div>
    </footer>
  );
}
