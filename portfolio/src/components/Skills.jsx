import { Code2, Monitor, Server, Database, Wrench } from 'lucide-react';
import { Section, Tags } from './Shared.jsx';
import { skills } from '../data/profile.js';
const icons = { Code2, Monitor, Server, Database, Wrench };
export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid">{skills.map(([name, icon, list]) => {
        const Icon = icons[icon];
        return <article className="card pad" key={name}><Icon className="accent" /><h3>{name}</h3><Tags items={list} /></article>;
      })}</div>
    </Section>
  );
}
