import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FILES, prefersReducedMotion } from '../editor/files';

const EditorContext = createContext(null);

const scrollToId = id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
};

export function EditorProvider({ children }) {
  const [openTabs, setOpenTabs] = useState(['about']);
  const [activeId, setActiveId] = useState('about');
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [expIndex, setExpIndex] = useState(0);
  const [highlight, setHighlight] = useState(null);
  // While a click-triggered scroll is running, ignore scroll-spy so the
  // active tab doesn't flicker through every section on the way.
  const lockUntil = useRef(0);

  const addTab = useCallback(id => {
    setOpenTabs(tabs => (tabs.includes(id) ? tabs : [...tabs, id]));
  }, []);

  const openFile = useCallback(id => {
    addTab(id);
    setActiveId(id);
    setExplorerOpen(false);
    lockUntil.current = Date.now() + 900;
    scrollToId(id);
  }, [addTab]);

  const closeTab = useCallback(id => {
    setOpenTabs(tabs => tabs.filter(t => t !== id));
  }, []);

  const openProject = useCallback(projectId => {
    addTab('projects');
    setActiveId('projects');
    setExplorerOpen(false);
    setHighlight({ id: projectId, at: Date.now() });
    lockUntil.current = Date.now() + 900;
  }, [addTab]);

  const openExperience = useCallback(index => {
    setExpIndex(index);
    openFile('experience');
  }, [openFile]);

  // Scroll-spy: the section crossing the middle of the screen is the active file.
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (Date.now() < lockUntil.current) return;
        entries.forEach(e => {
          if (e.isIntersecting) {
            setActiveId(e.target.id);
            addTab(e.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    FILES.forEach(f => {
      const el = document.getElementById(f.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [addTab]);

  // Global shortcuts: Ctrl/Cmd+K or Ctrl/Cmd+Shift+P for the palette, Ctrl+` for the terminal.
  useEffect(() => {
    const onKey = e => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && (e.key.toLowerCase() === 'k' || (e.shiftKey && e.key.toLowerCase() === 'p'))) {
        e.preventDefault();
        setPaletteOpen(open => !open);
      } else if (e.ctrlKey && (e.key === '`' || e.code === 'Backquote')) {
        e.preventDefault();
        setTerminalOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const value = useMemo(() => ({
    openTabs, activeId, openFile, closeTab,
    terminalOpen, setTerminalOpen,
    paletteOpen, setPaletteOpen,
    explorerOpen, setExplorerOpen,
    expIndex, setExpIndex, openExperience,
    highlight, openProject,
  }), [openTabs, activeId, openFile, closeTab, terminalOpen, paletteOpen, explorerOpen, expIndex, openExperience, highlight, openProject]);

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

export function useEditor() {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error('useEditor must be used within EditorProvider');
  return ctx;
}
