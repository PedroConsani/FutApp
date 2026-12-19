import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { teams } from '../../data/teams';
import { players } from '../../data/player';
import './Favorites.css';

function readIds(kind: 'team' | 'player') {
  try {
    return JSON.parse(localStorage.getItem(`myfooty-${kind}-favorites`) ?? '[]') as number[];
  } catch {
    return [];
  }
}

function Favorites() {
  const [teamIds, setTeamIds] = useState(() => readIds('team'));
  const [playerIds, setPlayerIds] = useState(() => readIds('player'));

  useEffect(() => {
    const refresh = () => {
      setTeamIds(readIds('team'));
      setPlayerIds(readIds('player'));
    };
    window.addEventListener('favorites-changed', refresh);
    return () => window.removeEventListener('favorites-changed', refresh);
  }, []);

  const favoriteTeams = localStorage.getItem('myfooty-team-favorites') === null
    ? teams.slice(0, 2)
    : teams.filter((team) => teamIds.includes(team.id));
  const favoritePlayers = localStorage.getItem('myfooty-player-favorites') === null
    ? players.slice(0, 2)
    : players.filter((player) => playerIds.includes(player.id));

  return (
    <main className="favorites-page">
      <header className="directory-hero">
        <span>YOUR COLLECTION</span>
        <h1>Favorites<span>.</span></h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Your starred teams and players appear here.</p>
      </header>
      <section className="favorites-section">
        <div className="favorites-heading"><Star size={22} fill="currentColor" /><h2>Favorite teams</h2><span>{favoriteTeams.length}</span></div>
        {favoriteTeams.length ? (
          <div className="favorites-grid">
            {favoriteTeams.map((team) => (
              <Link to={`/teams/${team.id}`} className="favorite-team" key={team.id}>
                <img src={team.logo} alt="" /><div><strong>{team.name}</strong><small>{team.competition}</small></div>
              </Link>
            ))}
          </div>
        ) : <p className="favorites-empty">No favorite teams yet. Add teams using the star beside their name.</p>}

        <div className="favorites-heading"><Star size={22} fill="currentColor" /><h2>Favorite players</h2><span>{favoritePlayers.length}</span></div>
        {favoritePlayers.length ? (
          <div className="favorites-grid">
            {favoritePlayers.map((player) => (
              <Link to={`/players/${player.id}`} className="favorite-player" key={player.id}>
                <strong>{player.name}</strong><small>{player.team} · {player.nationality}</small>
              </Link>
            ))}
          </div>
        ) : <p className="favorites-empty">No favorite players yet. Add players using the star on their card.</p>}
      </section>
    </main>
  );
}

export default Favorites;
