import { useEffect, useState } from 'react';
import { useEditor } from '../context/EditorContext';
import { useTheme } from '../context/ThemeContext';
import { FILES, projectFiles } from '../editor/files';
import { personal } from '../data/portfolio';
import './Explorer.css';

export function FileIcon({ file }) {
  return <span className={`file-icon ${file.iconClass}`} aria-hidden="true">{file.icon}</span>;
}

const Icon = {
  files: <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  terminal: <><path d="m5 8 4 4-4 4" /><path d="M12 17h7" /></>,
  github: <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><path d="M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
  theme: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />,
};

function Svg({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {Icon[name]}
    </svg>
  );
}

export default function Explorer() {
  const {
    activeId, openFile, openProject, highlight,
    explorerOpen, setExplorerOpen, setPaletteOpen, terminalOpen, setTerminalOpen,
  } = useEditor();
  const { theme, toggleTheme } = useTheme();
  const [projectsExpanded, setProjectsExpanded] = useState(true);

  useEffect(() => {
    if (!explorerOpen) return undefined;
    const onKey = e => { if (e.key === 'Escape') setExplorerOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [explorerOpen, setExplorerOpen]);

  return (
    <>
      <div
        className={`explorer-backdrop ${explorerOpen ? 'open' : ''}`}
        onClick={() => setExplorerOpen(false)}
        aria-hidden="true"
      />
      <aside id="explorer" className={`explorer ${explorerOpen ? 'open' : ''}`} aria-label="File explorer">
        <nav className="activity-bar" aria-label="Activity bar">
          <button type="button" className="activity-btn active" title="Explorer" aria-label="Explorer"
            onClick={() => openFile('about')}>
            <Svg name="files" />
          </button>
          <button type="button" className="activity-btn" title="Search (Ctrl+K)" aria-label="Open command palette"
            onClick={() => { setExplorerOpen(false); setPaletteOpen(true); }}>
            <Svg name="search" />
          </button>
          <button type="button" className={`activity-btn ${terminalOpen ? 'active' : ''}`}
            title="Terminal (Ctrl+`)" aria-label="Toggle terminal" aria-pressed={terminalOpen}
            onClick={() => { setExplorerOpen(false); setTerminalOpen(!terminalOpen); }}>
            <Svg name="terminal" />
          </button>
          <a className="activity-btn" href={personal.github} target="_blank" rel="noopener noreferrer"
            title="GitHub" aria-label="GitHub profile">
            <Svg name="github" />
          </a>
          <a className="activity-btn" href={personal.linkedin} target="_blank" rel="noopener noreferrer"
            title="LinkedIn" aria-label="LinkedIn profile">
            <Svg name="linkedin" />
          </a>
          <span className="activity-spacer" />
          <button type="button" className="activity-btn" onClick={toggleTheme}
            title={`Switch to ${theme === 'light' ? 'Dark+' : 'Light+'} theme`}
            aria-label={`Switch to ${theme === 'light' ? 'Dark+' : 'Light+'} theme`}>
            <Svg name="theme" />
          </button>
        </nav>

        <div className="explorer-panel">
          <div className="explorer-title">Explorer</div>
          <div className="explorer-root" aria-hidden="true">▾ mahvash-portfolio</div>
          <ul className="tree">
            {FILES.map(file => (
              <li key={file.id}>
                <button
                  type="button"
                  className={`tree-item ${activeId === file.id ? 'active' : ''}`}
                  aria-current={activeId === file.id ? 'location' : undefined}
                  onClick={() => openFile(file.id)}
                >
                  <FileIcon file={file} />
                  <span className="tree-name">{file.name}</span>
                </button>
                {file.id === 'projects' && (
                  <>
                    <button
                      type="button"
                      className="tree-item tree-folder"
                      aria-expanded={projectsExpanded}
                      onClick={() => setProjectsExpanded(v => !v)}
                    >
                      <span className="tree-chevron" aria-hidden="true">{projectsExpanded ? '▾' : '▸'}</span>
                      <span className="tree-name">projects/</span>
                    </button>
                    {projectsExpanded && (
                      <ul className="tree tree-nested">
                        {projectFiles.map(pf => (
                          <li key={pf.id}>
                            <button
                              type="button"
                              className={`tree-item ${highlight?.id === pf.id ? 'recent' : ''}`}
                              onClick={() => openProject(pf.id)}
                              title={pf.project.name}
                            >
                              <span className={`file-icon ic-${pf.name.split('.').pop()}`} aria-hidden="true">
                                {pf.name.split('.').pop()}
                              </span>
                              <span className="tree-name">{pf.name}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>

          <div className="explorer-hint">
            <span className="syn-comment">{'// '}tip</span>
            <span>
              <span className="hint-keys">Press <kbd>Ctrl</kbd> <kbd>K</kbd> to search, or{' '}</span>
              <button type="button" className="link-btn" onClick={() => { setExplorerOpen(false); setTerminalOpen(true); }}>
                open the terminal
              </button>.
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
