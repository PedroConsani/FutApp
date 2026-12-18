import type { Match } from '../../types/match';

interface MatchCardProps {
  match: Match;
}

function MatchCard({ match }: MatchCardProps) {
  const isLive = match.status === 'LIVE';
  const isFinished = match.status === 'FT';

  return (
    <article className="match-card">
      <div className="match-card-header">
        <span className="match-date">{match.date}</span>

        {isLive ? (
          <span className="match-status live">● LIVE {match.minute}'</span>
        ) : isFinished ? (
          <span className="match-status finished">TERMINADO</span>
        ) : (
          <span className="match-status upcoming">{match.time}</span>
        )}
      </div>

      <div className="match-teams">
        <div className="match-team">
          <span className="team-name">{match.homeTeam}</span>
          <span className="team-score">
            {match.homeScore ?? '-'}
          </span>
        </div>

        <div className="match-team">
          <span className="team-name">{match.awayTeam}</span>
          <span className="team-score">
            {match.awayScore ?? '-'}
          </span>
        </div>
      </div>

      <div className="match-card-footer">
        <span>Football</span>
        <span>Ver detalhes →</span>
      </div>
    </article>
  );
}

export default MatchCard;