import { useLanguage } from '../../i18n/useLanguage';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Icon from '../../components/Icon/Icon';
import { education, courses } from '../../data/education';
import './Education.css';

export default function Education() {
  const { t } = useLanguage();
  return <section id="formacao" className="section section-alt"><div className="container">
    <SectionTitle number="05" label={t("Formação")} title={t("Formação acadêmica e cursos")} description={t("Minha base em computação, redes e aprendizado contínuo em desenvolvimento de software.")} />
    <div className="education-grid">{education.map(item => <article className="education-card" key={item.title}>
      <span className="icon-box"><Icon name={item.icon} size={30}/></span>
      <div className="education-info"><p className="education-label">{t(item.level)}</p><h3>{t(item.title)}</h3><p>{item.institution}</p><p className="education-location">{item.location}</p></div>
      <span className="education-period">{t(item.period)}</span>
    </article>)}</div>
    <div className="courses-block"><h3>{t("Cursos e certificações")}</h3><ul className="courses-grid">{courses.map(course => <li className="course-card" key={course.title}><span className="icon-box"><Icon name="check" size={20}/></span><div><span>{course.topic}</span><h4>{t(course.title)}</h4></div></li>)}</ul></div>
  </div></section>;
}
