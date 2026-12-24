import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Resume from './components/Resume.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Capstone from './components/Capstone.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const saved = () => { try { return localStorage.getItem('theme') === 'dark'; } catch { return false; } };

export default function App() {
  const [dark, setDark] = useState(saved), [top, setTop] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage blocked */ }
  }, [dark]);
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('shown')));
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);
  return (
    <>
      <Navbar dark={dark} toggle={() => setDark(!dark)} />
      <main><Hero /><About /><Resume /><Skills /><Projects /><Capstone /><Contact /></main>
      <Footer />
      {top && <button className="btn totop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}><ArrowUp /></button>}
    </>
  );
}
