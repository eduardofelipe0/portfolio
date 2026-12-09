import { useLanguage } from '../../i18n/useLanguage';
import { navigation } from '../../data/profile';
import Icon from '../Icon/Icon';
import './Header.css';

function NavLinks({ mobile = false }) {
  const { t } = useLanguage();
  function closeMenu(event) {
    if (mobile) event.currentTarget.closest('details')?.removeAttribute('open');
  }
  return <>
    {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={closeMenu}>{t(label)}</a>)}
    <a className="nav-contact" href="#contato" onClick={closeMenu}>{t("Contato")} <Icon name="arrow" size={16}/></a>
  </>;
}

export default function Header() {
  const { t, language, changeLanguage } = useLanguage();
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.currentTarget.removeAttribute('open');
      event.currentTarget.querySelector('summary')?.focus();
    }
  }
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label={t("Eduardo Felipe — início")}><span className="brand-icon"><Icon name="code" size={22}/></span><span>eduardo<span className="accent">.</span>dev</span></a>
        <nav className="desktop-nav" aria-label={t("Navegação principal")}><NavLinks /></nav>
        <div className="language-switch" role="group" aria-label={language === 'en' ? 'Language' : 'Idioma'}>
          <button type="button" lang="pt-BR" aria-label="Português" aria-pressed={language === 'pt'} onClick={() => changeLanguage('pt')}>PT</button>
          <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>EN</button>
        </div>
        <details className="mobile-menu" onKeyDown={handleKeyDown}>
          <summary aria-label={t("Menu de navegação")}><Icon name="menu" size={25}/></summary>
          <nav aria-label={t("Navegação móvel")}><NavLinks mobile /></nav>
        </details>
      </div>
    </header>
  );
}
