import { useState } from 'react';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';
import { Section } from './Shared.jsx';
import { contact } from '../data/profile.js';
const empty = { name: '', email: '', message: '' };
export default function Contact() {
  const [form, setForm] = useState(empty), [errors, setErrors] = useState({}), [status, setStatus] = useState('');
  const change = e => { setForm({ ...form, [e.target.name]: e.target.value }); setStatus(''); };
  const submit = e => {
    e.preventDefault();
    const x = {};
    if (form.name.trim().length < 2) x.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) x.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) x.message = 'Write at least 10 characters.';
    setErrors(x);
    if (Object.keys(x).length) return;
    if (!contact.email) return setStatus('The form is not connected yet. Please reach me on GitHub.');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Portfolio message from ' + form.name)}&body=${encodeURIComponent(form.message + '\n\nReply to: ' + form.email)}`;
    setStatus('Your email app should open. Press send there to finish.');
  };
  const field = (name, label, Tag = 'input', type = 'text') => (
    <label>{label}
      <Tag name={name} type={Tag === 'input' ? type : undefined} rows={Tag === 'textarea' ? 5 : undefined} value={form[name]} onChange={change} aria-invalid={!!errors[name]} />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </label>
  );
  const rows = [[Mail, 'Email', contact.email, 'mailto:' + contact.email], [Phone, 'Phone', contact.phone, 'tel:' + contact.phone],
    [Github, 'GitHub', contact.github, contact.github], [Linkedin, 'LinkedIn', contact.linkedin, contact.linkedin]];
  return (
    <Section id="contact" title="Contact me">
      <div className="two">
        <ul className="contacts">{rows.map(([Icon, label, value, href]) => (
          <li key={label}><Icon className="accent" /><div><b>{label}</b><br />{value ? <a href={href} target="_blank" rel="noreferrer">{value}</a> : 'Not added yet'}</div></li>
        ))}</ul>
        <form onSubmit={submit} noValidate>
          {field('name', 'Full Name')}{field('email', 'Email Address', 'input', 'email')}{field('message', 'Message', 'textarea')}
          <button className="btn">Submit</button>
          <p role="status">{status}</p>
        </form>
      </div>
    </Section>
  );
}
