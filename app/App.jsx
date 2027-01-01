import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import LanguageProvider from '../components/LanguageProvider';
export default function App() {
  return <LanguageProvider><Navbar /><main><Hero /><About /><Skills /><Projects /><Contact /></main><Footer /><Reveal /></LanguageProvider>;
}
