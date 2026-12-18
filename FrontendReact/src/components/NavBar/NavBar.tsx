import { Search, Bell, UserRound } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      {/* Logótipo */}
      <div className="navbar-logo">
        <span className="logo-symbol">F.</span>
        <span className="logo-name">football</span>
      </div>

      {/* Navegação */}
      <nav className="navbar-links">
        <a href="/" className="active">Início</a>
        <a href="/jogos">Jogos</a>
        <a href="/equipas">Equipas</a>
        <a href="/jogadores">Jogadores</a>
        <a href="/competicoes">Competições</a>
      </nav>

      {/* Ações */}
      <div className="navbar-actions">
        <button aria-label="Pesquisar">
          <Search size={20} />
        </button>

        <button aria-label="Notificações">
          <Bell size={20} />
        </button>

        <button className="navbar-profile" aria-label="Perfil">
          <UserRound size={19} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;