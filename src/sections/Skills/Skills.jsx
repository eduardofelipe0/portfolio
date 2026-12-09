import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Icon from '../../components/Icon/Icon';
import { skills } from '../../data/skills';
import './Skills.css';

export default function Skills() {
  return <section id="tecnologias" className="section"><div className="container">
    <SectionTitle number="02" label="Tecnologias" title="Tecnologias e ferramentas" description="Tecnologias utilizadas na minha trajetória profissional, em projetos e nos estudos contínuos." />
    <div className="skills-grid">{skills.map(skill => <article className={`skill-card${skill.featured ? ' skill-featured' : ''}`} key={skill.title}><span className="icon-box"><Icon name={skill.icon} size={23}/></span><h3>{skill.title}</h3><p>{skill.description}</p><ul className="tags">{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
  </div></section>;
}
