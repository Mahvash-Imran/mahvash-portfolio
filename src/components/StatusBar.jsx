import './StatusBar.css';

export default function StatusBar() {
  return (
    <footer className="statusbar" aria-label="Status bar">
      <div className="statusbar-left">
        <span className="status-item">main*</span>
        <span className="status-item">↳ portfolio</span>
      </div>
      <div className="statusbar-right">
        <span className="status-item">UTF-8</span>
        <span className="status-item">TypeScript React</span>
        <span className="status-item">Ln 1, Col 1</span>
      </div>
    </footer>
  );
}
