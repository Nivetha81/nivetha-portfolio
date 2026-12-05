import { Github, ExternalLink } from "lucide-react";
import Icon from "./Icon.jsx";
function LinkBtn({ href, icon, label }) {
  if (!href) return <span className="btn small ghost disabled" title="Add this link in src/data.js">{icon}{label} link: add later</span>;
  return <a className="btn small ghost" href={href} target="_blank" rel="noreferrer">{icon}{label}</a>;
}
export default function ProjectCard({ p }) {
  return (
    <article className={`card project ${p.theme}`}>
      <div className="preview">
        {p.image ? <img src={p.image} alt={`${p.title} preview`} /> : <Icon name={p.icon} size={54} />}
        <span className="preview-note">{p.image ? "" : "Preview image: add later"}</span>
      </div>
      <div className="p-body">
        <p className="cat">{p.category}</p>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
        <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <p className="status">{p.status}</p>
        <div className="row">
          <LinkBtn href={p.github} icon={<Github size={16} />} label="GitHub" />
          <LinkBtn href={p.demo} icon={<ExternalLink size={16} />} label="Live demo" />
        </div>
      </div>
    </article>
  );
}
