import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/portfolio';
import { useEditor } from '../context/EditorContext';
import { slug, prefersReducedMotion } from '../editor/files';
import './Projects.css';

const FILTERS = ['All', ...new Set(projects.map(p => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [flashId, setFlashId] = useState(null);
  const sectionRef = useRef(null);
  const { highlight } = useEditor();

  // Opening a project from the explorer or palette: show all, scroll to the card, flash it.
  useEffect(() => {
    if (!highlight) return undefined;
    setFilter('All');
    setFlashId(highlight.id);
    const t1 = setTimeout(() => {
      const card = document.getElementById(highlight.id);
      if (!card) return;
      card.classList.add('visible');
      card.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    }, 30);
    const t2 = setTimeout(() => setFlashId(null), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [highlight]);

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  return (
    <section className="section projects-section" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">projects</span>
          <h2 className="section-title">Things I've Built</h2>
        </div>

        <div className="filter-bar reveal" role="group" aria-label="Filter projects by category">
          {FILTERS.map(f => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              className={`filter-btn hoverable ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="filter-count">
                {f === 'All' ? projects.length : projects.filter(p => p.category === f).length}
              </span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((proj, i) => (
            <article
              key={proj.name}
              id={`project-${slug(proj.name)}`}
              className={`project-card reveal hoverable ${flashId === `project-${slug(proj.name)}` ? 'flash' : ''}`}
              style={{ transitionDelay: `${Math.min(i, 5) * 0.06}s` }}
            >
              <span className="proj-category">{proj.category}</span>
              <h3 className="proj-name">{proj.name}</h3>
              <p className="proj-subtitle">{proj.subtitle}</p>
              <p className="proj-desc">{proj.description}</p>
              <div className="proj-tags">
                {proj.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="proj-github hoverable"
                aria-label={`${proj.name} on GitHub`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
