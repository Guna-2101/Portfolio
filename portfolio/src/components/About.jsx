import { Section } from './Shared.jsx';
export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="two">
        <img className="about-img" src="/photo.jpg" alt="Guna Sree V in college blazer" />
        <div>
          <p>I am an enthusiastic Electronics and Communication Engineering student with an interest in software development and emerging technologies. I enjoy learning new technologies, developing innovative applications and solving real-world problems. I am a quick learner, adaptable and always eager to improve my technical knowledge.</p>
          <p>I am in my pre-final year at Prathyusha Engineering College. Alongside hardware, I love learning programming and building full-stack applications, and I am ready to adapt and take responsibility.</p>
        </div>
      </div>
    </Section>
  );
}
