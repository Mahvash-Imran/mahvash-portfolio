import { useCallback, useEffect, useRef, useState } from 'react';
import { useEditor } from '../context/EditorContext';
import { useTheme } from '../context/ThemeContext';
import { FILES, fileByName } from '../editor/files';
import {
  personal, experience, projects, skills, education, certifications, achievements,
} from '../data/portfolio';
import './Terminal.css';

const PROMPT_USER = 'guest@mahvash';

const HELP = [
  ['help', 'list the commands'],
  ['whoami', 'who I am, in one line'],
  ['about', 'bio and research interests'],
  ['experience', 'where I have worked'],
  ['projects', 'things I have built'],
  ['skills', 'my tech stack'],
  ['education', 'degrees and grades'],
  ['awards', 'honors and certifications'],
  ['contact', 'how to reach me'],
  ['ls', 'list the files'],
  ['cat <file>', 'print a file, e.g. cat skills.json'],
  ['open <file>', 'jump to a section, e.g. open projects'],
  ['github | linkedin | email', 'open a link'],
  ['theme [dark|light]', 'switch the color theme'],
  ['clear', 'clear the screen'],
  ['exit', 'close the terminal'],
];

const COMMANDS = [
  'help', 'whoami', 'about', 'experience', 'projects', 'skills', 'education', 'awards',
  'contact', 'ls', 'cat', 'open', 'cd', 'github', 'linkedin', 'email', 'theme', 'clear',
  'exit', 'echo', 'date', 'history', 'pwd', 'sudo',
];

const welcome = () => [
  { kind: 'muted', text: 'Mahvash Imran — portfolio terminal' },
  { kind: 'out', text: <>Type <span className="t-cmd">help</span> to see what you can do. Try <span className="t-cmd">projects</span> or <span className="t-cmd">cat skills.json</span>.</> },
];

function Rows({ rows }) {
  return (
    <div className="t-rows">
      {rows.map(([a, b]) => (
        <div key={a} className="t-row">
          <span className="t-key">{a}</span>
          <span className="t-val">{b}</span>
        </div>
      ))}
    </div>
  );
}

function A({ href, children }) {
  return <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">{children}</a>;
}

// Content printed by `cat <file>` and the matching shortcut commands.
const output = {
  about: () => [
    { kind: 'out', text: <><span className="t-heading"># {personal.name}</span></> },
    { kind: 'out', text: personal.bio },
    { kind: 'out', text: <><span className="t-comment">{'// '}research interests</span><br />{personal.researchInterests}</> },
  ],
  experience: () => [{
    kind: 'out',
    text: <Rows rows={experience.map(e => [e.period, <><b>{e.role}</b>, {e.company}</>])} />,
  }],
  projects: () => [{
    kind: 'out',
    text: <Rows rows={projects.map(p => [p.name, `${p.subtitle}. ${p.tags.slice(0, 4).join(', ')}`])} />,
  }],
  skills: () => [{
    kind: 'out',
    text: (
      <pre className="t-json">
        {'{\n'}
        {Object.entries(skills).map(([k, v], i, arr) => (
          <span key={k}>
            {'  '}<span className="t-prop">"{k}"</span>: [{v.map((s, j) => (
              <span key={s}><span className="t-str">"{s}"</span>{j < v.length - 1 ? ', ' : ''}</span>
            ))}]{i < arr.length - 1 ? ',' : ''}{'\n'}
          </span>
        ))}
        {'}'}
      </pre>
    ),
  }],
  education: () => [{
    kind: 'out',
    text: <Rows rows={education.map(e => [e.period, <><b>{e.degree}</b>, {e.institution}. {e.detail}</>])} />,
  }],
  awards: () => [
    { kind: 'out', text: <Rows rows={achievements.map(a => ['★', <><b>{a.title}</b>. {a.detail}</>])} /> },
    { kind: 'out', text: <Rows rows={certifications.map(c => ['✓', <>{c.name} <span className="t-comment">({c.issuer})</span></>])} /> },
  ],
  contact: () => [{
    kind: 'out',
    text: (
      <Rows rows={[
        ['email', <A href={`mailto:${personal.email}`}>{personal.email}</A>],
        ['linkedin', <A href={personal.linkedin}>{personal.linkedin.replace('https://', '')}</A>],
        ['github', <A href={personal.github}>{personal.github.replace('https://', '')}</A>],
        ['location', personal.location],
      ]} />
    ),
  }],
};

export default function Terminal() {
  const { terminalOpen, setTerminalOpen, openFile } = useEditor();
  const { theme, toggleTheme } = useTheme();
  const [lines, setLines] = useState(welcome);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIndex, setHistIndex] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    if (terminalOpen) {
      returnFocus.current = document.activeElement;
      // Wait for the panel to become visible before focusing.
      const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
      return () => clearTimeout(t);
    }
    if (returnFocus.current && document.body.contains(returnFocus.current)) {
      returnFocus.current.focus({ preventScroll: true });
    }
    return undefined;
  }, [terminalOpen]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const print = useCallback(newLines => setLines(l => [...l, ...newLines]), []);

  const run = useCallback(raw => {
    const text = raw.trim();
    const echo = { kind: 'cmd', text };
    if (!text) { print([echo]); return; }

    const [cmd, ...args] = text.split(/\s+/);
    const arg = args.join(' ');
    const c = cmd.toLowerCase();
    const err = msg => print([echo, { kind: 'err', text: msg }]);
    const out = rows => print([echo, ...rows]);

    switch (c) {
      case 'help':
        out([{ kind: 'out', text: <Rows rows={HELP} /> }]);
        break;
      case 'whoami':
        out([{ kind: 'out', text: `${personal.name}: ${personal.title}. ${personal.tagline}.` }]);
        break;
      case 'about':
      case 'experience':
      case 'projects':
      case 'skills':
      case 'education':
      case 'awards':
      case 'contact':
        out(output[c]());
        break;
      case 'ls':
        out([{
          kind: 'out',
          text: (
            <div className="t-ls">
              {FILES.map(f => <span key={f.id} className={`t-file ${f.iconClass}`}>{f.name}</span>)}
            </div>
          ),
        }]);
        break;
      case 'cat': {
        if (!arg) { err('usage: cat <file>   (try: ls)'); break; }
        const f = fileByName(arg);
        if (!f) { err(`cat: ${arg}: No such file. Try: ls`); break; }
        out(output[f.id]());
        break;
      }
      case 'open':
      case 'cd': {
        if (!arg || arg === '~' || arg === '/') { openFile('about'); out([{ kind: 'muted', text: 'opened about.md' }]); break; }
        const f = fileByName(arg);
        if (!f) { err(`${c}: ${arg}: No such file or section. Try: ls`); break; }
        openFile(f.id);
        out([{ kind: 'muted', text: `opened ${f.name}` }]);
        break;
      }
      case 'github':
      case 'linkedin':
        window.open(personal[c], '_blank', 'noopener,noreferrer');
        out([{ kind: 'muted', text: `opening ${personal[c]} …` }]);
        break;
      case 'email':
        window.location.href = `mailto:${personal.email}`;
        out([{ kind: 'muted', text: `opening your mail app for ${personal.email} …` }]);
        break;
      case 'theme': {
        const want = arg.toLowerCase();
        if (want && want !== 'dark' && want !== 'light') { err('usage: theme [dark|light]'); break; }
        if (!want || want !== theme) toggleTheme();
        out([{ kind: 'muted', text: `theme set to ${want || (theme === 'dark' ? 'light' : 'dark')}` }]);
        break;
      }
      case 'clear':
        setLines([]);
        break;
      case 'exit':
        print([echo]);
        setTerminalOpen(false);
        break;
      case 'echo':
        out([{ kind: 'out', text: arg }]);
        break;
      case 'pwd':
        out([{ kind: 'out', text: '/home/guest/mahvash-portfolio' }]);
        break;
      case 'date':
        out([{ kind: 'out', text: new Date().toString() }]);
        break;
      case 'history':
        out([{ kind: 'out', text: history.length ? history.map((h, i) => `${i + 1}  ${h}`).join('\n') : '(empty)' }]);
        break;
      case 'sudo':
        if (/^hire\b/i.test(arg)) {
          openFile('contact');
          out([{ kind: 'ok', text: 'Permission granted. Opening contact.sh, let\'s talk!' }]);
        } else {
          err('guest is not in the sudoers file. This incident will be reported. (Try: sudo hire mahvash)');
        }
        break;
      default:
        err(`command not found: ${cmd}. Type 'help' for the list.`);
    }
  }, [history, openFile, print, setTerminalOpen, theme, toggleTheme]);

  const complete = () => {
    const parts = input.split(/\s+/);
    if (parts.length === 1) {
      const matches = COMMANDS.filter(c => c.startsWith(parts[0].toLowerCase()));
      if (matches.length === 1) setInput(matches[0] + ' ');
      else if (matches.length > 1) print([{ kind: 'cmd', text: input }, { kind: 'muted', text: matches.join('   ') }]);
      return;
    }
    const last = parts[parts.length - 1].toLowerCase();
    const names = FILES.map(f => f.name);
    const matches = names.filter(n => n.startsWith(last));
    if (matches.length === 1) setInput([...parts.slice(0, -1), matches[0]].join(' '));
    else if (matches.length > 1) print([{ kind: 'cmd', text: input }, { kind: 'muted', text: matches.join('   ') }]);
  };

  const onKeyDown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      run(input);
      if (input.trim()) setHistory(h => [...h, input.trim()]);
      setHistIndex(-1);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const i = histIndex === -1 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(i);
      setInput(history[i]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIndex === -1) return;
      const i = histIndex + 1;
      if (i >= history.length) { setHistIndex(-1); setInput(''); } else { setHistIndex(i); setInput(history[i]); }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setTerminalOpen(false);
    } else if (e.key.toLowerCase() === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <section
      className={`terminal ${terminalOpen ? 'open' : ''}`}
      aria-label="Terminal"
      aria-hidden={!terminalOpen}
    >
      <div className="terminal-header">
        <div className="terminal-tabs" aria-hidden="true">
          <span className="terminal-tab">Problems</span>
          <span className="terminal-tab">Output</span>
          <span className="terminal-tab active">Terminal</span>
        </div>
        <span className="terminal-shell" aria-hidden="true">bash</span>
        <button type="button" className="terminal-close" onClick={() => setTerminalOpen(false)}
          aria-label="Close terminal" title="Close (Esc)" tabIndex={terminalOpen ? 0 : -1}>
          ×
        </button>
      </div>
      <div className="terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus({ preventScroll: true })} role="log" aria-live="polite">
        {lines.map((line, i) => (
          <div key={i} className={`t-line t-${line.kind}`}>
            {line.kind === 'cmd' ? (
              <>
                <span className="t-prompt">{PROMPT_USER}</span>
                <span className="t-path">:~$</span> {line.text}
              </>
            ) : line.text}
          </div>
        ))}
        <div className="t-input-line">
          <label htmlFor="terminal-input" className="t-prompt-label">
            <span className="t-prompt">{PROMPT_USER}</span>
            <span className="t-path">:~$</span>
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            className="t-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            tabIndex={terminalOpen ? 0 : -1}
            aria-label="Terminal command"
          />
        </div>
      </div>
    </section>
  );
}
