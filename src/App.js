import './index.css';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import { EditorProvider } from './context/EditorContext';
import Navbar from './components/Navbar';
import Explorer from './components/Explorer';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import StatusBar from './components/StatusBar';
import Terminal from './components/Terminal';
import CommandPalette from './components/CommandPalette';

function App() {
  return (
    <ThemeProvider>
      <EditorProvider>
        <a className="skip-link" href="#about">Skip to content</a>
        <div className="app-shell">
          <Navbar />
          <Explorer />
          <main className="editor-area">
            <Hero />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
            <Footer />
          </main>
          <Terminal />
          <StatusBar />
          <ScrollTop />
          <CommandPalette />
        </div>
      </EditorProvider>
    </ThemeProvider>
  );
}

export default App;
