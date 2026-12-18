import { useState, useEffect } from 'react';
import {
  Search,
  Bell,
  Menu,
  X,
  UserRound,
} from 'lucide-react';
import logo from '../../assets/logotipo.png';
import './Navbar.css';

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 20);
  };

  window.addEventListener('scroll', handleScroll);

  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">

        {/* LOGOTIPO */}
        <a href="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="MyFootyTracker" />
        </a>

        {/* NAVEGAÇÃO DESKTOP */}
        <nav className="navbar-links">
          <a href="/" className="active">Home</a>
          <a href="/jogos">Matches</a>
          <a href="/equipas">Teams</a>
          <a href="/jogadores">Players</a>
          <a href="/competicoes">Competitions</a>
        </nav>

        {/* AÇÕES */}
        <div className="navbar-actions">
          <button aria-label="Search">
            <Search size={20} />
          </button>

          <button aria-label="Notifications">
            <Bell size={20} />
          </button>

          <button className="navbar-profile" aria-label="Profile">
            <UserRound size={19} />
          </button>
        </div>

        {/* BOTÃO MOBILE */}
        <button
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav>
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/jogos" onClick={closeMenu}>Matches</a>
          <a href="/equipas" onClick={closeMenu}>Teams</a>
          <a href="/jogadores" onClick={closeMenu}>Players</a>
          <a href="/competicoes" onClick={closeMenu}>Competitions</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;