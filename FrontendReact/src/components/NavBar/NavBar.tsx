import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">

        {/* LOGOTIPO */}
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="MyFootyTracker" />
        </NavLink>

        {/* NAVEGAÇÃO DESKTOP */}
        <nav className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/matches">Matches</NavLink>
          <NavLink to="/teams">Teams</NavLink>
          <NavLink to="/players">Players</NavLink>
          <NavLink to="/competitions">Competitions</NavLink>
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
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/matches" onClick={closeMenu}>Matches</NavLink>
          <NavLink to="/teams" onClick={closeMenu}>Teams</NavLink>
          <NavLink to="/players" onClick={closeMenu}>Players</NavLink>
          <NavLink to="/competitions" onClick={closeMenu}>Competitions</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;