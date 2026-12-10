import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import Button from './Button';
import Icon from './Icon';

function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'escuro';

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Marcos Gabriel, início">
        <span className="monogram" aria-hidden="true">MG</span>
        <span>Marcos Gabriel</span>
      </Link>
      <nav className="main-nav" aria-label="Principal">
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/projetos">Projetos</NavLink>
        <NavLink to="/sobre">Sobre mim</NavLink>
      </nav>
      <Button className="theme-button" aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'} onClick={toggleTheme}>
        <Icon name={isDark ? 'sun' : 'moon'} size={21} />
      </Button>
    </header>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const content = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    content.current.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="shell">
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" ref={content} tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <p><strong>Marcos Gabriel</strong><br />Engenharia de Software</p>
        <p>São Luís, Maranhão · Brasil</p>
      </footer>
    </div>
  );
}
