import { useEffect, useRef } from 'react';
import { education, certifications, achievements } from '../data/portfolio';
import './Education.css';

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section edu-section" id="education" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">// education</span>
          <h2 className="section-title">Academic Journey</h2>
        </div>

        {/* Education timeline */}
        <div className="edu-cards reveal">
          {education.map((ed, i) => (
            <div key={i} className="edu-card hoverable" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="edu-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="edu-content">
                <div className="edu-period">{ed.period}</div>
                <h3 className="edu-degree">{ed.degree}</h3>
                <div className="edu-institution">{ed.institution}</div>
                <div className="edu-detail">{ed.detail}</div>
                {ed.courses.length > 0 && (
                  <div className="edu-courses">
                    {ed.courses.map(c => <span key={c} className="tag">{c}</span>)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="section-subheader reveal">
          <span className="section-tag" style={{ marginBottom: 0 }}>// certifications</span>
        </div>
        <div className="certs-grid reveal">
          {certifications.map((cert, i) => (
            <div key={i} className="cert-card hoverable" style={{ '--cert-color': cert.color, transitionDelay: `${i * 0.08}s` }}>
              <div className="cert-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
              </div>
              <div>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="section-subheader reveal">
          <span className="section-tag" style={{ marginBottom: 0 }}>// achievements</span>
        </div>
        <div className="ach-grid reveal">
          {achievements.map((ach, i) => (
            <article key={ach.title} className="ach-card">
              <span className="ach-index">{String(i + 1).padStart(2, '0')}</span>
              <div className="ach-content">
                <h4 className="ach-title">{ach.title}</h4>
                <p className="ach-detail">{ach.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
