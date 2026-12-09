import { useEffect, useState } from 'react';
import { LanguageContext } from './useLanguage';
import { english } from './translations';

function initialLanguage() {
  try {
    const query = new URLSearchParams(window.location.search).get('lang');
    if (query === 'en' || query === 'pt') return query;
    return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt';
  } catch { return 'pt'; }
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);
  const t = (text) => language === 'en' ? (Object.hasOwn(english, text) ? english[text] : text) : text;
  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    try { localStorage.setItem('portfolio-language', language); } catch { /* Storage may be unavailable. */ }
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'en' ? 'Eduardo Felipe da Silva — back-end developer with full-stack experience and a Computer Science degree from UFRPE.' : 'Portfólio de Eduardo Felipe da Silva, desenvolvedor back-end com experiência Full-Stack e formação em Ciência da Computação pela UFRPE.');
    document.title = language === 'en' ? 'Eduardo Felipe | Back-End Developer & Full-Stack Experience' : 'Eduardo Felipe | Back-End & Full-Stack';
  }, [language]);
  function changeLanguage(next) {
    setLanguage(next);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  }
  return <LanguageContext.Provider value={{ language, changeLanguage, t }}>{children}</LanguageContext.Provider>;
}
