import { useEffect, useRef } from 'react';
import { experience } from '../data/portfolio';
import { useEditor } from '../context/EditorContext';
import './Experience.css';

const fileName = company =>
  company
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') + '.ts';

function Assign({ keyword = 'const', name, value }) {
  return (
    <>
      <span className="syn-keyword">{keyword}</span>{' '}
      <span className="syn-property">{name}</span>
      <span className="syn-text">{' = '}</span>
      <span className="syn-string">&quot;{value}&quot;</span>
      <span className="syn-text">;</span>
    </>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const tabRefs = useRef([]);
  const { expIndex: active, setExpIndex: setActive } = useEditor();
  const item = experience[active];

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onTabKeyDown = e => {
    const last = experience.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  // Build the editor lines so the gutter numbers always run in order.
  const lines = [
    { code: <Assign keyword="export const" name="role" value={item.role} /> },
    { code: <Assign name="company" value={item.company} /> },
    { code: <Assign name="period" value={item.period} /> },
    { code: <Assign name="type" value={item.type} /> },
  ];
  if (item.meta) lines.push({ code: <span className="syn-comment">{'// '}{item.meta}</span>, gap: true });
  lines.push({ code: <span className="syn-comment">{'// '}what I did</span>, gap: !item.meta });
  item.points.forEach(pt => lines.push({ code: <span className="exp-point">{pt}</span>, bullet: true }));
  lines.push({ code: <span className="syn-comment">{'// '}stack</span>, gap: true });
  lines.push({
    code: (
      <>
        <span className="syn-keyword">const</span>{' '}
        <span className="syn-property">technologies</span>
        <span className="syn-text">{' = ['}</span>
        {item.tags.map((t, j) => (
          <span key={t}>
            <span className="syn-string">&quot;{t}&quot;</span>
            {j < item.tags.length - 1 && <span className="syn-text">{', '}</span>}
          </span>
        ))}
        <span className="syn-text">];</span>
      </>
    ),
  });

  return (
    <section className="section exp-section" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">experience</span>
          <h2 className="section-title">Where I&apos;ve Worked</h2>
        </div>

        <div className="exp-workspace reveal">
          <aside className="exp-sidebar">
            <div className="exp-sidebar-title" aria-hidden="true">EXPLORER</div>
            <div className="exp-tab-list" role="tablist" aria-label="Experience" aria-orientation="vertical">
              {experience.map((job, i) => (
                <button
                  key={job.company + job.period}
                  ref={el => { tabRefs.current[i] = el; }}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-controls="exp-panel"
                  id={`exp-tab-${i}`}
                  tabIndex={active === i ? 0 : -1}
                  className={`exp-tab ${active === i ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  onKeyDown={onTabKeyDown}
                >
                  <span className="exp-tab-marker" aria-hidden="true" />
                  <span className="exp-tab-label">
                    {job.company}
                    <span className="exp-tab-period">{job.period}</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div
            className="exp-panel"
            role="tabpanel"
            id="exp-panel"
            aria-labelledby={`exp-tab-${active}`}
            tabIndex={0}
          >
            <div className="exp-panel-tabbar" aria-hidden="true">
              <span className="exp-file-tab active">
                <span className="exp-file-icon">◆</span>
                {fileName(item.company)}
              </span>
            </div>

            <ol className="exp-panel-body" key={active}>
              {lines.map((line, n) => (
                <li
                  key={n}
                  className={`exp-line${line.gap ? ' exp-line-gap' : ''}${line.bullet ? ' exp-line-bullet' : ''}`}
                >
                  <span className="line-num" aria-hidden="true">{n + 1}</span>
                  <span className="exp-code">{line.code}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
