import { useEffect, useMemo, useRef, useState } from 'react';
import { useEditor } from '../context/EditorContext';
import { useTheme } from '../context/ThemeContext';
import { FILES, projectFiles, isMac } from '../editor/files';
import { personal, experience } from '../data/portfolio';
import { FileIcon } from './Explorer';
import './CommandPalette.css';

// Subsequence match: every typed character must appear in order.
// Lower score is better: contiguous matches near the start win.
function score(text, query) {
  if (!query) return 0;
  const t = text.toLowerCase();
  const q = query.toLowerCase();
  const idx = t.indexOf(q);
  if (idx !== -1) return idx;
  let ti = 0;
  let gaps = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found === -1) return Infinity;
    gaps += found - ti;
    ti = found + 1;
  }
  // Letters scattered across the whole string aren't a meaningful match.
  if (gaps > q.length * 2) return Infinity;
  return 100 + gaps;
}

export default function CommandPalette() {
  const {
    paletteOpen, setPaletteOpen, openFile, openProject, openExperience,
    terminalOpen, setTerminalOpen,
  } = useEditor();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocus = useRef(null);
  const mod = isMac() ? '⌘' : 'Ctrl';

  const items = useMemo(() => [
    ...FILES.map(f => ({
      id: `file-${f.id}`, group: 'Go to file', label: f.name, detail: f.label,
      icon: <FileIcon file={f} />, run: () => openFile(f.id),
    })),
    ...experience.map((e, i) => ({
      id: `exp-${i}`, group: 'Experience', label: `${e.role}`, detail: `${e.company} · ${e.period}`,
      keywords: `${e.meta || ''} ${e.tags.join(' ')}`,
      icon: <span className="file-icon ic-ts" aria-hidden="true">TS</span>, run: () => openExperience(i),
    })),
    ...projectFiles.map(pf => ({
      id: pf.id, group: 'Projects', label: pf.project.name, detail: pf.project.subtitle,
      keywords: `${pf.name} ${pf.project.tags.join(' ')}`,
      icon: <span className={`file-icon ic-${pf.name.split('.').pop()}`} aria-hidden="true">{pf.name.split('.').pop()}</span>,
      run: () => openProject(pf.id),
    })),
    {
      id: 'cmd-terminal', group: 'Commands', label: `View: ${terminalOpen ? 'Close' : 'Open'} Terminal`,
      detail: 'Ctrl+`', icon: <span className="cmd-icon" aria-hidden="true">&gt;_</span>,
      run: () => setTerminalOpen(!terminalOpen),
    },
    {
      id: 'cmd-theme', group: 'Commands', label: `Preferences: Switch to ${theme === 'dark' ? 'Light+' : 'Dark+'} Theme`,
      detail: 'Color theme', icon: <span className="cmd-icon" aria-hidden="true">◐</span>, run: toggleTheme,
    },
    {
      id: 'cmd-copy-email', group: 'Commands', label: 'Contact: Copy Email Address', detail: personal.email,
      icon: <span className="cmd-icon" aria-hidden="true">@</span>,
      run: async () => {
        try {
          await navigator.clipboard.writeText(personal.email);
          setToast(`Copied ${personal.email}`);
        } catch {
          setToast(personal.email);
        }
        setTimeout(() => setToast(''), 2200);
      },
    },
    {
      id: 'cmd-email', group: 'Commands', label: 'Contact: Send Email', detail: 'Opens your mail app',
      icon: <span className="cmd-icon" aria-hidden="true">✉</span>,
      run: () => { window.location.href = `mailto:${personal.email}`; },
    },
    {
      id: 'cmd-github', group: 'Commands', label: 'Open: GitHub Profile', detail: 'github.com/Mahvash-Imran',
      icon: <span className="cmd-icon" aria-hidden="true">⎇</span>,
      run: () => window.open(personal.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'cmd-linkedin', group: 'Commands', label: 'Open: LinkedIn Profile', detail: 'linkedin.com/in/mahvash-imran',
      icon: <span className="cmd-icon" aria-hidden="true">in</span>,
      run: () => window.open(personal.linkedin, '_blank', 'noopener,noreferrer'),
    },
  ], [openFile, openExperience, openProject, terminalOpen, setTerminalOpen, theme, toggleTheme]);

  const results = useMemo(() => {
    const q = query.trim().replace(/^>\s*/, '');
    const onlyCommands = query.trim().startsWith('>');
    return items
      .filter(it => !onlyCommands || it.group === 'Commands')
      .map(it => ({
        it,
        s: Math.min(
          score(it.label, q),
          score(`${it.detail} ${it.group}`, q) + 50,
          score(it.keywords || '', q) + 80,
        ),
      }))
      .filter(r => r.s !== Infinity)
      .sort((a, b) => (q ? a.s - b.s : 0))
      .map(r => r.it);
  }, [items, query]);

  useEffect(() => {
    if (paletteOpen) {
      returnFocus.current = document.activeElement;
      setQuery('');
      setIndex(0);
      const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 20);
      return () => clearTimeout(t);
    }
    if (returnFocus.current && document.body.contains(returnFocus.current)) returnFocus.current.focus({ preventScroll: true });
    return undefined;
  }, [paletteOpen]);

  useEffect(() => { setIndex(0); }, [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const choose = item => {
    if (!item) return;
    setPaletteOpen(false);
    // Run after the palette closes so focus/scroll land in the page.
    setTimeout(() => item.run(), 0);
  };

  const onKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex(i => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex(i => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[index]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setPaletteOpen(false);
    } else if (e.key === 'Tab') {
      e.preventDefault();
    }
  };

  let lastGroup = null;

  return (
    <>
      {paletteOpen && (
        <div className="palette-backdrop" onMouseDown={() => setPaletteOpen(false)}>
          <div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={e => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              className="palette-input"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search files, projects, experience… (type > for commands)"
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={results[index] ? `palette-${results[index].id}` : undefined}
              aria-autocomplete="list"
              autoComplete="off"
              spellCheck={false}
            />
            <ul className="palette-list" id="palette-list" role="listbox" ref={listRef}>
              {results.length === 0 && <li className="palette-empty">No matching results</li>}
              {results.map((it, i) => {
                const showGroup = it.group !== lastGroup;
                lastGroup = it.group;
                return (
                  <li
                    key={it.id}
                    id={`palette-${it.id}`}
                    role="option"
                    aria-selected={i === index}
                    className={`palette-item ${i === index ? 'selected' : ''}`}
                    onMouseMove={() => setIndex(i)}
                    onClick={() => choose(it)}
                  >
                    {it.icon}
                    <span className="palette-label">{it.label}</span>
                    <span className="palette-detail">{it.detail}</span>
                    {showGroup && <span className="palette-group">{it.group}</span>}
                  </li>
                );
              })}
            </ul>
            <div className="palette-footer" aria-hidden="true">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>Enter</kbd> open</span>
              <span><kbd>Esc</kbd> close</span>
              <span className="palette-footer-right"><kbd>{mod}</kbd><kbd>K</kbd> anywhere</span>
            </div>
          </div>
        </div>
      )}
      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
