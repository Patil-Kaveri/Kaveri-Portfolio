import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodingProfiles from './components/CodingProfiles';
import Certificates from './components/Certificates';
import Terminal from './components/Terminal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <CodingProfiles />
        <Skills />
        <Certificates />
        <Terminal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
