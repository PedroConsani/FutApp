import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { players } from '../../data/player';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton';
import './PlayerDetail.css';

const details = [
  { height: '1.87 m', born: '5 February 1985', club: 'Al Nassr', weight: '83 kg', nationality: 'Portuguese' },
  { height: '1.78 m', born: '20 December 1998', club: 'Real Madrid', weight: '73 kg', nationality: 'French' },
  { height: '1.95 m', born: '21 July 2000', club: 'Manchester City', weight: '88 kg', nationality: 'Norwegian' },
  { height: '1.80 m', born: '13 July 2007', club: 'Barcelona', weight: '72 kg', nationality: 'Spanish' },
];

const matches = [
  ['VS', 'Manchester United', 'W 3–1', '18 Feb'],
  ['VS', 'Al Hilal', 'D 2–2', '14 Feb'],
  ['VS', 'Al Fateh', 'W 3–0', '8 Feb'],
  ['VS', 'Al Ittihad', 'L 1–2', '31 Jan'],
];

function PlayerDetail() {
  const { id } = useParams();
  const player = players.find((item) => item.id === Number(id)) ?? players[0];
  const detail = details[player.id - 1] ?? details[0];

  return (
    <main className="player-detail-page">
      <Link className="back-link" to="/players"><ArrowLeft size={18} /> Players</Link>
      <section className="player-profile">
        <div className="player-profile-photo">
          <FavoriteButton kind="player" id={player.id} label={player.name} />
        </div>
        <div className="player-profile-info">
          <span>{player.position} · #{player.number}</span>
          <h1>{player.name}</h1>
          <div className="profile-meta">
            <div><small>Height</small><strong>{detail.height}</strong></div>
            <div><small>Date of birth</small><strong>{detail.born}</strong></div>
            <div><small>Current club</small><strong>{detail.club}</strong></div>
            <div><small>Weight</small><strong>{detail.weight}</strong></div>
            <div><small>Nationality</small><strong>{detail.nationality}</strong></div>
          </div>
        </div>
      </section>
      <section className="recent-matches">
        <div className="directory-heading"><h2>Recent matches</h2><span>Sample data</span></div>
        <div className="recent-match-list">
          {matches.map(([venue, opponent, score, date]) => (
            <div className="recent-match" key={`${opponent}-${date}`}>
              <span className="match-venue">{venue}</span>
              <strong>{opponent}</strong>
              <b>{score}</b>
              <small>{date}</small>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default PlayerDetail;
