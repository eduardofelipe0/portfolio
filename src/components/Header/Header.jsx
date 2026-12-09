import { navigation } from '../../data/profile';
import Icon from '../Icon/Icon';
import './Header.css';

function NavLinks({ mobile = false }) {
  function closeMenu(event) {
    if (mobile) event.currentTarget.closest('details')?.removeAttribute('open');
  }
  return <>
    {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
    <a className="nav-contact" href="#contato" onClick={closeMenu}>Contato <Icon name="arrow" size={16}/></a>
  </>;
}

export default function Header() {
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.currentTarget.removeAttribute('open');
      event.currentTarget.querySelector('summary')?.focus();
    }
  }
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="Eduardo Felipe — início"><span className="brand-icon"><Icon name="code" size={22}/></span><span>eduardo<span className="accent">.</span>dev</span></a>
        <nav className="desktop-nav" aria-label="Navegação principal"><NavLinks /></nav>
        <details className="mobile-menu" onKeyDown={handleKeyDown}>
          <summary aria-label="Menu de navegação"><Icon name="menu" size={25}/></summary>
          <nav aria-label="Navegação móvel"><NavLinks mobile /></nav>
        </details>
      </div>
    </header>
  );
}
