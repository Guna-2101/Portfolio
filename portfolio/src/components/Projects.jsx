import { Section, Shot, Links, Tags } from './Shared.jsx';
import { projects } from '../data/projects.js';
export default function Projects() {
  return (
    <Section id="projects" title="My Milestone Projects">
      <div className="grid">{projects.map((p, i) => (
        <article className="card" key={p.title}>
          <Shot src={p.image} alt={p.title + ' screenshot'} />
          <div className="pad">
            <small>Project {i + 1}</small><h3>{p.title}</h3><p>{p.text}</p>
            {p.tech.length > 0 && <Tags items={p.tech} />}
            <Links code={p.code} live={p.live} />
          </div>
        </article>
      ))}</div>
    </Section>
  );
}
