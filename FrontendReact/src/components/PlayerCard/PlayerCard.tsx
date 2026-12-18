import type { Player } from '../../types/player';

interface PlayerCardProps {
  player: Player;
}

function PlayerCard({ player }: PlayerCardProps) {
  return (
    <article className="player-card">
      <div className="player-image">
        <img
          src={player.photo}
          alt={player.name}
          loading="lazy"
        />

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