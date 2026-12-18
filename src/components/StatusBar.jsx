import { useEffect, useState } from 'react';
import { useEditor } from '../context/EditorContext';
import { fileById, isMac } from '../editor/files';
import './StatusBar.css';

const LANG = { md: 'Markdown', ts: 'TypeScript', tsx: 'TypeScript React', json: 'JSON', sh: 'Shell Script' };

export default function StatusBar() {
  const { activeId, terminalOpen, setTerminalOpen, setPaletteOpen } = useEditor();
  const [line, setLine] = useState(1);
  const file = fileById(activeId);
  const ext = file?.name.split('.').pop();

  // "Ln" follows the scroll position, as if the page were one long file.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setLine(Math.floor(window.scrollY / 22) + 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <footer className="statusbar" aria-label="Status bar">
      <div className="statusbar-left">
        <span className="status-item" title="Git branch">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="8" r="2" />
            <path d="M6 7v10M18 10c0 4-6 3-12 7" />
          </svg>
          main
        </span>
        <span className="status-item status-hide-sm" aria-label="No problems">⊗ 0 ⚠ 0</span>
        <button type="button" className="status-item status-btn" onClick={() => setTerminalOpen(!terminalOpen)}
          aria-pressed={terminalOpen}>
          <span aria-hidden="true">&gt;_</span> Terminal
        </button>
        <button type="button" className="status-item status-btn" onClick={() => setPaletteOpen(true)}>
          <span aria-hidden="true">⌕</span> Search
          <span className="status-hide-sm status-keys">{isMac() ? '⌘K' : 'Ctrl+K'}</span>
        </button>
      </div>
      <div className="statusbar-right">
        <span className="status-item">Ln {line}, Col 1</span>
        <span className="status-item status-hide-sm">UTF-8</span>
        <span className="status-item status-hide-sm">{LANG[ext] || 'Plain Text'}</span>
      </div>
    </footer>
  );
}
