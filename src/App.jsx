import { Analytics } from '@vercel/analytics/react';
import { useLanguage } from './i18n/useLanguage';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import Education from './sections/Education/Education';
import Contact from './sections/Contact/Contact';
import './App.css';

export default function App() {
  const { t } = useLanguage();
  return <>
    <a className="skip-link" href="#conteudo">{t("Pular para o conteúdo")}</a>
    <Header />
    <main id="conteudo"><Hero/><About/><Skills/><Experience/><Projects/><Education/><Contact/></main>
    <Footer />
    <Analytics />
  </>;
}
