import { useLanguage } from '../../i18n/useLanguage';
import { profile, publicFile } from '../../data/profile';
import Icon from '../../components/Icon/Icon';
import './Hero.css';

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="status-dot"/> {t("Olá, eu sou")}</p>
          <h1 id="hero-title">{profile.displayName}<span className="accent">.</span></h1>
          <p className="hero-role">{t(profile.role)}</p>
          <p className="hero-specialization">{t(profile.specialization)}</p>
          <p className="hero-description">{t("Bacharel em Ciência da Computação pela UFRPE, com dois anos de experiência em desenvolvimento Full-Stack. Atuo da lógica de negócio à construção de interfaces web, com foco em Python, Django, Java e Spring Boot.")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">{t("Explorar projetos")} <Icon name="arrow"/></a>
            {profile.resume ? <a className="button button-outline" href={publicFile(profile.resume)} download="Curriculo_Eduardo_Felipe_da_Silva.pdf">{t("Baixar currículo")} <Icon name="download"/></a> : <a className="button button-outline" href="#contato">{t("Entre em contato")} <Icon name="mail"/></a>}
          </div>
          <div className="hero-meta"><span><Icon name="pin" size={17}/>{t(profile.location)}</span>{profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={18}/> GitHub</a>}{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={18}/> LinkedIn</a>}</div>
        </div>
        <div className="hero-visual">
          {profile.photo ? <img className="profile-photo" src={publicFile(profile.photo)} alt={`${t("Foto de")} ${profile.displayName}`}/> : <div className="code-window" aria-label={t("Representação visual das principais tecnologias")}>
            <div className="window-bar"><span className="window-dots"><i/><i/><i/></span><span>developer.py</span><Icon name="code" size={17}/></div>
            <div className="code-body" aria-hidden="true">
              <div className="code-line"><span>01</span><code className="comment">{t("# Construindo soluções")}</code></div>
              <div className="code-line"><span>02</span><code><b>class</b> <em>Developer</em>:</code></div>
              <div className="code-line"><span>03</span><code>  name = <i>"Eduardo Felipe"</i></code></div>
              <div className="code-line"><span>04</span><code>  focus = <i>"Back-end / Full-stack"</i></code></div>
              <div className="code-line"><span>05</span><code>  stack = [</code></div>
              <div className="code-line"><span>06</span><code>    <i>"Python"</i>, <i>"Django"</i>,</code></div>
              <div className="code-line"><span>07</span><code>    <i>"Java"</i>, <i>"Spring Boot"</i>,</code></div>
              <div className="code-line"><span>08</span><code>    <i>"SQL"</i>, <i>"JavaScript"</i>,</code></div>
              <div className="code-line"><span>09</span><code>    <i>"HTML"</i>, <i>"CSS"</i></code></div>
              <div className="code-line"><span>10</span><code>  ]</code></div>
              <div className="code-line"><span>11</span><code className="comment">  {t("# Sempre aprendendo.")}</code></div>
            </div>
            <div className="window-footer"><span><i className="status-dot"/> Python</span><span>UTF-8 &nbsp; · &nbsp; LF</span></div>
          </div>}
          <div className="visual-label"><Icon name="terminal" size={19}/><span>{t("Curiosidade.")}<br/><strong>{t("Aprendizado contínuo.")}</strong></span></div>
        </div>
      </div>
      <div className="container hero-bottom"><span>PYTHON &nbsp; / &nbsp; JAVA &nbsp; / &nbsp; JAVASCRIPT &nbsp; / &nbsp; SQL</span><a href="#sobre">{t("Conheça minha trajetória")} <Icon name="down" size={16}/></a></div>
    </section>
  );
}
