import { useEffect, useRef, useState } from 'react';
import { experience } from '../data/portfolio';
import './Experience.css';

export default function Experience() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const item = experience[active];

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section exp-section" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">// experience</span>
          <h2 className="section-title">Where I&apos;ve Worked</h2>
        </div>

        <div className="exp-workspace reveal">
          <aside className="exp-sidebar" aria-label="Companies">
            <div className="exp-sidebar-title">EXPLORER</div>
            <ul className="exp-tab-list" role="tablist">
              {experience.map((job, i) => (
                <li key={job.company + job.period} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    aria-controls={`exp-panel-${i}`}
                    id={`exp-tab-${i}`}
                    className={`exp-tab ${active === i ? 'active' : ''}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="exp-tab-marker" aria-hidden="true" />
                    <span className="exp-tab-label">{job.company}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div
            className="exp-panel"
            role="tabpanel"
            id={`exp-panel-${active}`}
            aria-labelledby={`exp-tab-${active}`}
          >
            <div className="exp-panel-tabbar">
              <span className="exp-file-tab active">
                <span className="exp-file-icon">◆</span>
                {item.company.toLowerCase().replace(/\s+/g, '-')}.ts
              </span>
            </div>

            <div className="exp-panel-body" key={active}>
              <div className="exp-line">
                <span className="line-num">1</span>
                <span className="syn-keyword">export const</span>{' '}
                <span className="syn-property">role</span>
                <span className="syn-text"> = </span>
                <span className="syn-string">&quot;{item.role}&quot;</span>
                <span className="syn-text">;</span>
              </div>
              <div className="exp-line">
                <span className="line-num">2</span>
                <span className="syn-keyword">const</span>{' '}
                <span className="syn-property">company</span>
                <span className="syn-text"> = </span>
                <span className="syn-string">&quot;{item.company}&quot;</span>
                <span className="syn-text">;</span>
              </div>
              <div className="exp-line">
                <span className="line-num">3</span>
                <span className="syn-keyword">const</span>{' '}
                <span className="syn-property">period</span>
                <span className="syn-text"> = </span>
                <span className="syn-string">&quot;{item.period}&quot;</span>
                <span className="syn-text">;</span>
              </div>
              <div className="exp-line">
                <span className="line-num">4</span>
                <span className="syn-keyword">const</span>{' '}
                <span className="syn-property">type</span>
                <span className="syn-text"> = </span>
                <span className="syn-string">&quot;{item.type}&quot;</span>
                <span className="syn-text">;</span>
              </div>
              <div className="exp-line exp-line-gap">
                <span className="line-num">5</span>
                <span className="syn-comment">/** responsibilities */</span>
              </div>
              <ul className="exp-bullets">
                {item.points.map((pt, j) => (
                  <li key={j} className="exp-line">
                    <span className="line-num">{6 + j}</span>
                    <span className="syn-text">· {pt}</span>
                  </li>
                ))}
              </ul>
              <div className="exp-line exp-line-gap">
                <span className="line-num">{6 + item.points.length}</span>
                <span className="syn-comment">// stack</span>
              </div>
              <div className="exp-line">
                <span className="line-num">{7 + item.points.length}</span>
                <span className="syn-keyword">const</span>{' '}
                <span className="syn-property">technologies</span>
                <span className="syn-text"> = [</span>
                {item.tags.map((t, j) => (
                  <span key={t}>
                    <span className="syn-string">&quot;{t}&quot;</span>
                    {j < item.tags.length - 1 ? <span className="syn-text">, </span> : null}
                  </span>
                ))}
                <span className="syn-text">];</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
