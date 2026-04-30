import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import clsx from 'clsx';
import styles from './Header.module.css';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          <Code2 size={24} />
          <span>Alex.dev</span>
        </NavLink>

        <nav className={clsx(styles.nav, menuOpen && styles.navOpen)}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={clsx(
                styles.navLink,
                location.pathname === link.path && styles.navLinkActive
              )}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
