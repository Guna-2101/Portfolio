import { Download } from 'lucide-react';
import { Section, Tags } from './Shared.jsx';
import { skills } from '../data/profile.js';
import { projects, capstone } from '../data/projects.js';
export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="paper">
        <h3>Guna Sree V</h3>
        <h4>Career objective</h4>
        <p>To obtain an opportunity where I can apply my technical knowledge, develop practical skills and contribute to innovative projects while continuously learning and growing professionally.</p>
        <h4>Education</h4>
        <p><b>B.E. Electronics and Communication Engineering</b><br />Prathyusha Engineering College, CGPA 9.2</p>
        <p><b>Schooling</b><br />Don Bosco Matriculation Higher Secondary School, Pannur, Thiruvallur</p>
        <h4>Technical skills</h4>
        <Tags items={[...skills.flatMap(s => s[2])]} />
        <h4>Academic projects</h4>
        <ul>{[capstone, ...projects].map(p => (
          <li key={p.title}>{p.title}: <a href={p.code} target="_blank" rel="noreferrer">Code</a>{p.live && <>, <a href={p.live} target="_blank" rel="noreferrer">Live</a></>}</li>
        ))}</ul>
        <h4>Certification</h4><p>Chip Start 2.0 – Semiconductor Industry</p>
        <h4>Strengths</h4><p>Quick learner, adaptable, responsible, eager to learn new technologies, problem-solving attitude.</p>
        <h4>Languages</h4><p>Tamil and English</p>
        <a className="btn" href="/resume.pdf" download="Guna_Sree_V_Resume.pdf"><Download size={17} />Download Resume PDF</a>
      </div>
    </Section>
  );
}
