import { useLanguage } from '../../i18n/useLanguage';
import { profile, publicFile } from '../../data/profile';
import Icon from '../../components/Icon/Icon';
import './Contact.css';

export default function Contact() {
  const { t } = useLanguage();
  const links = [
    { label: 'E-mail', value: profile.email, href: profile.email && `mailto:${profile.email}`, icon: 'mail' },
    { label: 'LinkedIn', value: 'Perfil profissional', href: profile.linkedin, icon: 'linkedin', external: true },
    { label: 'GitHub', value: 'Repositórios e contribuições', href: profile.github, icon: 'github', external: true },
  ].filter(link => link.href);
  return <section id="contato" className="section contact"><div className="container"><div className="contact-panel">
    <p className="eyebrow"><span>06 /</span> {t("Contato")}</p><h2>{t("Vamos conversar")}<span className="accent">?</span></h2><p>{t("Tenho interesse em oportunidades de desenvolvimento back-end e full-stack, novos desafios e troca de experiências.")}</p>
    {links.length > 0 ? <div className="contact-links">{links.map(link => <a className="contact-link" href={link.href} key={link.label} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}><Icon name={link.icon} size={23}/><span><strong>{t(link.label)}</strong><small>{t(link.value)}</small></span><Icon name="external" size={17}/></a>)}</div> : <p className="contact-note">{t("Canais de contato em breve.")}</p>}
    <div className="contact-actions">{profile.resume && <a className="button button-primary" href={publicFile(profile.resume)} download="Curriculo_Eduardo_Felipe_da_Silva.pdf">{t("Baixar currículo")} <Icon name="download"/></a>}<a className="button button-outline" href="#inicio">{t("Voltar ao início")} <Icon name="arrow"/></a></div>
  </div></div></section>;
}
