import type { Player } from '../../types/player';
import FavoriteButton from '../FavoriteButton/FavoriteButton';

interface PlayerCardProps {
  player: Player;
}

function PlayerCard({ player }: PlayerCardProps) {
  return (
    <article className="player-card">
      <div className="player-image">
        <FavoriteButton kind="player" id={player.id} label={player.name} />
        <span className="player-number">
          {String(player.number).padStart(2, '0')}
        </span>
      </div>

      <div className="player-info">
        <span className="player-position">{player.position}</span>

        <h3>{player.name}</h3>

        <div className="player-details">
          <span>{player.team}</span>
          <span>{player.nationality}</span>
        </div>
      </div>
    </article>
  );
}

export default PlayerCard;