import { useLanguage } from '../../i18n/useLanguage';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { projects } from '../../data/projects';
import './Projects.css';

export default function Projects() {
  const { t } = useLanguage();
  return <section id="projetos" className="section"><div className="container">
    <SectionTitle number="04" label={t("Projetos")} title={t("Projetos em destaque")} description={t("Uma seleção de aplicações e contribuições que representam minha evolução como desenvolvedor.")} />
    <div className="projects-grid">{projects.map(project => <ProjectCard key={project.id} project={project}/>)}</div>
  </div></section>;
}
