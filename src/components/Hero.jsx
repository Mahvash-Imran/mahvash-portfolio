import { TypeAnimation } from 'react-type-animation';
import { personal, projects, experience, certifications } from '../data/portfolio';
import { useEditor } from '../context/EditorContext';
import { isMac, prefersReducedMotion } from '../editor/files';
import './Hero.css';

// Roles the hero cycles through; the first one is what screen readers and
// reduced-motion users see.
const ROLES = [personal.title, 'HCI & UX Researcher', 'AI Developer', 'Full-Stack Builder'];

const stats = [
  { num: String(projects.length), label: 'projects' },
  { num: personal.gpa.split('/')[0].trim(), label: 'cgpa' },
  { num: String(experience.length), label: 'internships' },
  { num: String(certifications.length), label: 'certificates' },
];

const scrollToProjects = e => {
  e.preventDefault();
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  const { setPaletteOpen, setTerminalOpen } = useEditor();
  const animate = !prefersReducedMotion();

  return (
    <section className="hero" id="about">
      <div className="hero-wrap">
        <div className="editor-window">
          <div className="editor-body">
            <p className="code-line hero-reveal hero-badge">
              <span className="syn-comment">{'// '}{personal.availableFor.join(' · ')}</span>
            </p>

            <h1 className="hero-name hero-reveal">
              <span className="syn-keyword">const</span>{' '}
              <span className="syn-property">name</span>
              <span className="syn-text"> = </span>
              <span className="syn-string">&quot;{personal.name}&quot;</span>
              <span className="syn-text">;</span>
            </h1>

            <p className="hero-title hero-reveal">
              <span className="syn-keyword">const</span>{' '}
              <span className="syn-property">role</span>
              <span className="syn-text"> = </span>
              {animate ? (
                <>
                  <span className="sr-only">&quot;{personal.title}&quot;</span>
                  <span className="syn-string" aria-hidden="true">
                    &quot;
                    <TypeAnimation
                      sequence={ROLES.flatMap(r => [r, 2200])}
                      wrapper="span"
                      speed={55}
                      deletionSpeed={70}
                      repeat={Infinity}
                      cursor={false}
                    />
                    <span className="type-caret" />
                    &quot;
                  </span>
                </>
              ) : (
                <span className="syn-string">&quot;{personal.title}&quot;</span>
              )}
              <span className="syn-text">;</span>
            </p>

            <p className="hero-bio hero-reveal">{personal.bio}</p>

            {personal.researchInterests && (
              <p className="hero-research hero-reveal">
                <span className="hero-research-label syn-comment">{'// '}research interests</span>
                <span className="hero-research-text">{personal.researchInterests}</span>
              </p>
            )}

            <div className="hero-meta hero-reveal">
              {personal.location}
              <span className="syn-comment"> · GIKI · {personal.gpa} CGPA</span>
            </div>

            <div className="hero-actions hero-reveal">
              <a href="#projects" className="vscode-btn vscode-btn-primary hoverable" onClick={scrollToProjects}>
                View Projects
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="vscode-btn vscode-btn-secondary hoverable"
              >
                LinkedIn
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="vscode-btn vscode-btn-secondary hoverable"
              >
                GitHub
              </a>
              <a href={`mailto:${personal.email}`} className="vscode-btn vscode-btn-secondary hoverable">
                Email
              </a>
            </div>

            <p className="hero-hint hero-reveal">
              <span className="syn-comment">{'// '}this site is an editor.</span>{' '}
              <button type="button" className="hint-btn" onClick={() => setPaletteOpen(true)}>
                <kbd>{isMac() ? '⌘' : 'Ctrl'}</kbd><kbd>K</kbd> search
              </button>
              <button type="button" className="hint-btn" onClick={() => setTerminalOpen(true)}>
                <kbd>&gt;_</kbd> open terminal
              </button>
            </p>

            <dl className="hero-stats hero-reveal">
              {stats.map(s => (
                <div key={s.label} className="stat-item">
                  <dt className="stat-label syn-comment">{s.label}</dt>
                  <dd className="stat-num syn-number">{s.num}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
