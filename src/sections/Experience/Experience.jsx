import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { experience } from '../../data/experience';
import Icon from '../../components/Icon/Icon';
import './Experience.css';

export default function Experience() {
  return <section id="experiencia" className="section section-alt"><div className="container">
    <SectionTitle number="03" label="Experiência" title="Trajetória profissional" description="Experiências em desenvolvimento de software, interfaces web e infraestrutura de TI." />
    <div className="timeline">{experience.map(item => <article className="experience-card" key={item.id}>
      <div className="timeline-marker"><Icon name="briefcase" size={21}/></div>
      <div className="experience-top">
        <div><h3>{item.role}</h3><p className="experience-company">{item.company}</p><p className="experience-location"><Icon name="pin" size={14}/>{item.location}</p></div>
        <div className="experience-date"><span>{item.period}</span><small>{item.duration}</small></div>
      </div>
      <p>{item.summary}</p>
      <div className="experience-areas">{item.areas.map(area => <div className="experience-area" key={area.title}>
        <h4>{area.title}</h4>
        <ul className="experience-list">{area.highlights.map(highlight => <li key={highlight}><Icon name="check" size={16}/>{highlight}</li>)}</ul>
      </div>)}</div>
      <ul className="tags">{item.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
    </article>)}</div>
  </div></section>;
}
