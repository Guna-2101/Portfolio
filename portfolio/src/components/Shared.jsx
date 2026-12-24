import { useState, useEffect } from 'react';
import { Github, ExternalLink, ImageIcon } from 'lucide-react';

export const Section = ({ id, title, children }) => (
  <section id={id} className="section reveal"><h2>{title}</h2>{children}</section>
);
export const Shot = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return failed
    ? <div className="shot empty"><ImageIcon /><span>Screenshot coming soon</span></div>
    : <img className="shot" src={src} alt={alt} onError={() => setFailed(true)} />;
};
export const Links = ({ code, live, codeText = 'View Source Code', liveText = 'Live Demo' }) => (
  <div className="row">
    <a className="btn ghost" href={code} target="_blank" rel="noreferrer"><Github size={17} />{codeText}</a>
    {live && <a className="btn" href={live} target="_blank" rel="noreferrer"><ExternalLink size={17} />{liveText}</a>}
  </div>
);
export const Tags = ({ items }) => <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>;
