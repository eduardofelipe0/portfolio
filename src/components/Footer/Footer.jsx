import { useLanguage } from '../../i18n/useLanguage';
import { profile } from '../../data/profile';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  return <footer className="site-footer"><div className="container footer-inner"><p>© {new Date().getFullYear()} {profile.displayName}.</p><p>{t("Construído com React e JavaScript")}<span className="accent">.</span></p></div></footer>;
}
