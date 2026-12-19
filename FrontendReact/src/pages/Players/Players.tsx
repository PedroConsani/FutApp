import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { players } from '../../data/player';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton';
import './Players.css';

function Players() {
  const [search, setSearch] = useState('');
  const filteredPlayers = useMemo(
    () => players.filter((player) =>
      `${player.name} ${player.team} ${player.nationality}`.toLowerCase().includes(search.toLowerCase()),
    ),
    [search],
  );

  return (
    <main className="directory-page">
      <header className="directory-hero">
        <span>PLAYER INDEX</span>
        <h1>Players<span>.</span></h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.</p>
        <label className="directory-search">
          <Search size={19} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search players" />
        </label>
      </header>

      <section className="directory-section">
        <div className="directory-heading">
          <h2>Player directory</h2>
          <span>{filteredPlayers.length} players</span>
        </div>
        <div className="player-directory-grid">
          {filteredPlayers.map((player) => (
            <Link to={`/players/${player.id}`} className="directory-player-card" key={player.id}>
              <div className="directory-player-photo">
                <FavoriteButton kind="player" id={player.id} label={player.name} />
              </div>
              <div className="directory-player-info">
                <span>{player.position}</span>
                <h3>{player.name}</h3>
                <p>{player.team} · {player.nationality}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Players;
