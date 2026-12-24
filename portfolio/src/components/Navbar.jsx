import { useState } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
const items = ['Home', 'About', 'Resume', 'Skills', 'Projects', 'Capstone', 'Contact'];
export default function Navbar({ dark, toggle }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="logo" href="#home">Guna Sree V</a>
      <nav className={open ? 'open' : ''}>
        {items.map(i => <a key={i} href={'#' + i.toLowerCase()} onClick={() => setOpen(false)}>{i}</a>)}
      </nav>
      <a className="btn small" href="/resume.pdf" download="Guna_Sree_V_Resume.pdf"><Download size={15} />Download CV</a>
      <button className="icon" onClick={toggle} aria-label="Toggle dark mode">{dark ? <Sun /> : <Moon />}</button>
      <button className="icon menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}
