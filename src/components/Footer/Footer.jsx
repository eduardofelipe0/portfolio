import { profile } from '../../data/profile';
import './Footer.css';

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><p>© {new Date().getFullYear()} {profile.displayName}.</p><p>Construído com React e JavaScript<span className="accent">.</span></p></div></footer>;
}
