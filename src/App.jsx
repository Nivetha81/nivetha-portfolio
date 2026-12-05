import { Download, Mail, Github, Linkedin, MessageCircle, Instagram, ArrowDown,Pin } from "lucide-react";
import Nav from "./components/Nav.jsx";
import Section from "./components/Section.jsx";
import Icon from "./components/Icon.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import Portrait from "./components/Portrait.jsx";
import * as d from "./data.js";

const { profile: P } = d;

export default function App() {
  return (
    <>
      <Nav name={P.name} />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="brand">{P.brand}</p>
              <h1>{P.name}</h1>
              <p className="headline">{P.headline}</p>
              <p className="lead">{P.intro}</p>
              <div className="row">
                <a className="btn primary" href="#contact"><Mail size={18} />Contact me</a>
                <a className="btn ghost" href={P.links.resume} download><Download size={18} />Download resume</a>
              </div>
              <div className="row socials">
                <a className="btn icon" href={P.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
                <a className="btn icon" href={P.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
                <a className="btn icon" href={P.links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a>
              </div>
            </div>
            <div className="portrait-col">
              <Portrait name={P.name} src={P.portrait} />
              <aside className="glass story" aria-label="Past, present and future">
              {d.journey.map((j) => (
                <a key={j.phase} href="#journey" className="story-row">
                  <strong>{j.phase}</strong>
                  <span>{j.title}</span>
                </a>
              ))}
              <a href="#about" className="story-more"><ArrowDown size={16} /> Read my story</a>
              </aside>
            </div>
          </div>
        </section>

        <Section id="about" title="About me">
          <div className="two">
            <div>{d.about.map((t) => <p key={t} className="lead">{t}</p>)}</div>
            <dl className="glass facts">
              {d.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </div>
        </Section>

        <Section id="journey" title="My Journey So Far" intro="Past, present and future in one line of sight.">
          <div className="timeline">
            {d.journey.map((j, i) => (
              <div key={j.phase} className="t-item">
                <span className="dot" />
                <div className="glass">
                  <h3>{j.phase}: {j.title}</h3>
                  <ul>{j.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical skills">
          <div className="grid3">
            {d.skills.map((s) => (
              <div key={s.title} className="card glass">
                <div className="ic"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <div className="chips">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" intro="Replace the bracketed placeholders in src/data.js as you finish each project.">
          <div className="grid2">{d.projects.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
        </Section>

        <Section id="achievements" title="Achievements & certifications">
          <div className="grid3">
            {d.achievements.map((a) => (
              <div key={a.title} className="card glass ach">
                <div className="ic"><Icon name={a.icon} /></div>
                <div><h3>{a.title}</h3><p>{a.note}</p></div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="creative" title="Creative side">
          <div className="glass creative">
            <h3>{d.creative.title}</h3>
            <p className="lead">{d.creative.text}</p>
            <div className="chips">{d.creative.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="row">
              <a className="btn ghost" href={P.links.instagram} target="_blank" rel="noreferrer"><Instagram size={18} />Pixora Studio on Instagram</a>
              <a className="btn ghost" href={P.links.pinterest} target="_blank" rel="noreferrer"><Pin size={18} />Pinterest</a>
            </div>
          </div>
        </Section>

        <Section id="goals" title="Beyond the Code">
          <ul className="goals">{d.goals.map((g) => <li key={g} className="glass">{g}</li>)}</ul>
          <p className="closing">Dreaming Beyond Limits. Building Beyond Imagination.</p>
        </Section>

        <Section id="contact" title="Let's talk" intro="Open to software developer and full stack developer opportunities.">
          <div className="row">
            <a className="btn primary" href={`mailto:${P.email}`}><Mail size={18} />{P.email}</a>
            <a className="btn ghost" href={P.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>
            <a className="btn ghost" href={P.links.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
            <a className="btn ghost" href={P.links.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a>
            <a className="btn ghost" href={P.links.resume} download><Download size={18} />Resume</a>
          </div>
        </Section>
      </main>
      <footer className="footer">© {new Date().getFullYear()} {P.name} · {P.brand}</footer>
    </>
  );
}
