import { useLanguage } from '../../i18n/useLanguage';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Icon from '../../components/Icon/Icon';
import './About.css';

export default function About() {
  const { t } = useLanguage();
  return <section id="sobre" className="section section-alt">
    <div className="container">
      <SectionTitle number="01" label={t("Sobre mim")} title={t("Conheça um pouco da minha trajetória")} />
      <div className="about-grid">
        <div className="about-copy">
          <p>{t("Sou Eduardo Felipe, bacharel em Ciência da Computação pela Universidade Federal Rural de Pernambuco (UFRPE). Durante dois anos, atuei como desenvolvedor Full-Stack no desenvolvimento e na manutenção de portais institucionais e sistemas de gestão de processos seletivos.")}</p>
          <p>{t("No back-end, trabalhei com Python, Django, Wagtail, SQL e regras de negócio. No front-end, desenvolvi páginas, componentes e melhorias de interface utilizando HTML, CSS, JavaScript e Tailwind CSS, integrando essas interfaces às funcionalidades dos sistemas.")}</p>
          <p>{t("Também tenho experiência com Java e Spring Boot, suporte e infraestrutura de TI, além de ser coautor do pacote open source django-dsgov. Busco evoluir em desenvolvimento back-end e full-stack, aprofundando meus conhecimentos em APIs, arquitetura de software, segurança e qualidade de código.")}</p>
        </div>
        <div className="about-stats">
          <div className="stat"><Icon name="briefcase"/><strong>{t("2 anos")}</strong><span>{t("Desenvolvimento Full-Stack na UFRPE")}</span></div>
          <div className="stat"><Icon name="terminal"/><strong>2021–2022</strong><span>{t("Desenvolvimento Java e suporte de TI")}</span></div>
          <div className="stat"><Icon name="graduation"/><strong>UFRPE · 2026</strong><span>{t("Bacharel em Ciência da Computação")}</span></div>
          <div className="stat"><Icon name="package"/><strong>Open source</strong><span>{t("Coautoria no django-dsgov")}</span></div>
        </div>
      </div>
    </div>
  </section>;
}
