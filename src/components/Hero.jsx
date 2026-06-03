import { personal } from '../data/portfolio';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-wrap">
        <div className="editor-window">
          <div className="editor-tabs">
            <div className="tab active">
              <span className="tab-icon">◆</span>
              about.md
            </div>
            <div className="tab inactive">portfolio.json</div>
          </div>

          <div className="editor-body">
            <p className="code-line hero-reveal hero-badge">
              <span className="syn-comment">// {personal.availableFor.join(' · ')}</span>
            </p>

            <h1 className="hero-name hero-reveal">
              <span className="syn-keyword">const</span>{' '}
              <span className="syn-property">name</span>
              <span className="syn-text"> = </span>
              <span className="syn-string">&quot;Mahvash Imran&quot;</span>
              <span className="syn-text">;</span>
            </h1>

            <p className="hero-title hero-reveal">
              <span className="syn-keyword">const</span>{' '}
              <span className="syn-property">role</span>
              <span className="syn-text"> = </span>
              <span className="syn-string">&quot;Software Engineer&quot;</span>
              <span className="syn-text">;</span>
            </p>

            <p className="hero-bio hero-reveal">{personal.bio}</p>

            <div className="hero-meta hero-reveal">
              <span className="meta-item">
                <span className="syn-comment">/* </span>
                {personal.location}
                <span className="syn-comment"> · GIKI · {personal.gpa} GPA */</span>
              </span>
            </div>

            <div className="hero-actions hero-reveal">
              <a
                href="#projects"
                className="vscode-btn vscode-btn-primary hoverable"
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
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
              <a href={`mailto:${personal.email}`} className="vscode-btn vscode-btn-secondary hoverable">
                Email
              </a>
            </div>

            <div className="hero-stats hero-reveal">
              {[
                { num: '7+', label: 'projects' },
                { num: '3.62', label: 'gpa' },
                { num: '4+', label: 'internships' },
                { num: '5+', label: 'certificates' },
              ].map(s => (
                <div key={s.label} className="stat-item">
                  <span className="stat-num syn-number">{s.num}</span>
                  <span className="stat-label syn-comment">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
