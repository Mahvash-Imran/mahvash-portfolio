import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useEditor } from '../context/EditorContext';
import { fileById, isMac } from '../editor/files';
import { FileIcon } from './Explorer';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const {
    openTabs, activeId, openFile, closeTab,
    explorerOpen, setExplorerOpen, setPaletteOpen,
  } = useEditor();
  const stripRef = useRef(null);
  const tabRefs = useRef({});
  const nextTheme = theme === 'light' ? 'Dark+' : 'Light+';
  const modKey = isMac() ? '⌘' : 'Ctrl';

  // Keep the active tab in view when the strip overflows (scroll the strip only, not the page).
  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabRefs.current[activeId];
    if (!strip || !tab) return;
    const left = tab.offsetLeft;
    const right = left + tab.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollLeft = left;
    else if (right > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = right - strip.clientWidth;
  }, [activeId, openTabs]);

  return (
    <header className="vscode-chrome">
      <div className="titlebar">
        <div className="window-controls" aria-hidden="true">
          <span className="win-btn close" />
          <span className="win-btn min" />
          <span className="win-btn max" />
        </div>
        <button
          type="button"
          className={`hamburger ${explorerOpen ? 'open' : ''}`}
          onClick={() => setExplorerOpen(!explorerOpen)}
          aria-label={explorerOpen ? 'Close file explorer' : 'Open file explorer'}
          aria-expanded={explorerOpen}
          aria-controls="explorer"
        >
          <span /><span /><span />
        </button>

        <button
          type="button"
          className="command-center"
          onClick={() => setPaletteOpen(true)}
          aria-label="Search the portfolio (command palette)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <span className="command-center-label">mahvash-imran — portfolio</span>
          <span className="command-center-keys" aria-hidden="true"><kbd>{modKey}</kbd><kbd>K</kbd></span>
        </button>

        <div className="titlebar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {nextTheme}
          </button>
        </div>
      </div>

      <nav className="tabstrip" aria-label="Open files" ref={stripRef}>
        {openTabs.length === 0 && (
          <span className="tabstrip-empty">No open editors. Pick a file from the explorer.</span>
        )}
        {openTabs.map(id => {
          const file = fileById(id);
          const active = id === activeId;
          return (
            <div
              key={id}
              ref={el => { tabRefs.current[id] = el; }}
              className={`editor-tab ${active ? 'active' : ''}`}
            >
              <button
                type="button"
                className="editor-tab-open"
                aria-current={active ? 'location' : undefined}
                onClick={() => openFile(id)}
              >
                <FileIcon file={file} />
                {file.name}
              </button>
              <button
                type="button"
                className="editor-tab-close"
                aria-label={`Close ${file.name}`}
                title={`Close ${file.name}`}
                onClick={() => closeTab(id)}
              >
                ×
              </button>
            </div>
          );
        })}
      </nav>
    </header>
  );
}
