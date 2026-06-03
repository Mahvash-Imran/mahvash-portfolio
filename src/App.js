import './index.css';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import StatusBar from './components/StatusBar';

function App() {
  return (
    <ThemeProvider>
      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
          <Footer />
        </main>
        <StatusBar />
        <ScrollTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
