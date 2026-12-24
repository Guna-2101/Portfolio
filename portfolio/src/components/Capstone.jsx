import { useState } from 'react';
import { Check } from 'lucide-react';
import { Section, Shot, Links, Tags } from './Shared.jsx';
import { capstone as c } from '../data/projects.js';
export default function Capstone() {
  const [n, setN] = useState(0);
  return (
    <Section id="capstone" title="My Capstone Project">
      <div className="showcase">
        <div>
          <Shot src={c.shots[n]} alt={`StudyFlow screenshot ${n + 1}`} />
          <div className="row">{c.shots.map((s, i) => <button key={s} className={'btn small ' + (i === n ? '' : 'ghost')} onClick={() => setN(i)}>View {i + 1}</button>)}</div>
        </div>
        <div>
          <h3>{c.title}</h3><p>{c.text}</p><Tags items={c.tech} />
          <ul className="features">{c.features.map(f => <li key={f}><Check size={16} />{f}</li>)}</ul>
          <Links code={c.code} live={c.live} codeText="View GitHub Repository" liveText="Open Live Application" />
        </div>
      </div>
    </Section>
  );
}
