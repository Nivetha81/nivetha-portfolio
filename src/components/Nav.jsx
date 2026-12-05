import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["about", "About"], ["journey", "Journey"], ["skills", "Skills"], ["projects", "Projects"], ["achievements", "Achievements"], ["creative", "Creative"], ["goals", "Goals"], ["contact", "Contact"]];
export default function Nav({ name }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="logo">{name}</a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "links open" : "links"}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
