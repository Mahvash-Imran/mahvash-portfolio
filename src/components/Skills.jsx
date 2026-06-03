import { useEffect, useRef } from 'react';
import { skills } from '../data/portfolio';
import './Skills.css';

const SKILL_ICONS = {
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  C: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
  SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  MATLAB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg',
  LaTeX: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/latex/latex-original.svg',
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  TailwindCSS: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'HTML/CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  FastAPI: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  PyTorch: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
  TensorFlow: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
  'Git/GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
  'Google Colab': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
  Docker2: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  Vercel: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
  Notion: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg',
};

const CATEGORIES = [
  { label: 'Languages', key: 'languages', color: '#569cd6' },
  { label: 'Frontend', key: 'frontend', color: '#4ec9b0' },
  { label: 'Backend & DB', key: 'backend', color: '#ce9178' },
  { label: 'AI / ML', key: 'aiml', color: '#dcdcaa' },
  { label: 'Tools', key: 'tools', color: '#9cdcfe' },
];

function SkillPill({ name, color }) {
  const icon = SKILL_ICONS[name];
  return (
    <div className="skill-pill hoverable" style={{ '--pill-color': color }}>
      {icon ? (
        <img src={icon} alt={name} className="skill-icon" onError={e => e.target.style.display = 'none'} />
      ) : (
        <span className="skill-dot" />
      )}
      <span>{name}</span>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section skills-section" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">// skills</span>
          <h2 className="section-title">Tech Stack</h2>
        </div>

        <div className="skills-grid">
          {CATEGORIES.map((cat, ci) => (
            <div key={cat.key} className="skills-category reveal" style={{ transitionDelay: `${ci * 0.08}s` }}>
              <div className="cat-header">
                <span className="cat-dot" style={{ background: cat.color }} />
                <h3 className="cat-label">{cat.label}</h3>
              </div>
              <div className="skills-pills">
                {skills[cat.key].map(s => (
                  <SkillPill key={s} name={s} color={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="soft-skills reveal">
          <h3 className="soft-title">Soft Skills</h3>
          <div className="soft-grid">
            {skills.soft.map((s, i) => (
              <div key={s} className="soft-item hoverable" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="soft-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
