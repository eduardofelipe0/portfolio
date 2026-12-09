import { useLanguage } from '../../i18n/useLanguage';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Icon from '../../components/Icon/Icon';
import { skills } from '../../data/skills';
import './Skills.css';

export default function Skills() {
  const { t } = useLanguage();
  return <section id="tecnologias" className="section"><div className="container">
    <SectionTitle number="02" label={t("Tecnologias")} title={t("Tecnologias e ferramentas")} description={t("Tecnologias utilizadas na minha trajetória profissional, em projetos e nos estudos contínuos.")} />
    <div className="skills-grid">{skills.map(skill => <article className={`skill-card${skill.featured ? ' skill-featured' : ''}`} key={skill.title}><span className="icon-box"><Icon name={skill.icon} size={23}/></span><h3>{t(skill.title)}</h3><p>{t(skill.description)}</p><ul className="tags">{skill.items.map(item => <li key={item}>{t(item)}</li>)}</ul></article>)}</div>
  </div></section>;
}
