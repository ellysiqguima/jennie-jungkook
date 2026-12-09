
import { useState } from 'react';
import '../styles/header.css';

const navigation = [
  { label: 'HOME', href: '#home' },
  { label: 'TOGETHER', href: '#together' },
  { label: 'JUNGKOOK', href: '#jungkook' },
  { label: 'JENNIE', href: '#jennie' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'MERCH', href: '#merch' },
  { label: 'NEWS', href: '#news' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a href="#home" className="header-logo" onClick={closeMenu}>
        J<span>&</span>J
      </a>

      <nav className={`header-nav ${menuOpen ? 'active' : ''}`}>
        {navigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
      </button>
    </header>
  );
}

export default Header;
