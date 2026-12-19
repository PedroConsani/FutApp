import type { Match } from '../../types/match';
import { useNavigate } from 'react-router-dom';

interface MatchCardProps {
  match: Match;
}

function MatchCard({ match }: MatchCardProps) {
  const navigate = useNavigate();
  const isLive = match.status === 'LIVE' || match.status === 'HT';
  const isFinished = match.status === 'FT';

  return (
    <article
      className="match-card"
      onClick={() => navigate(`/matches/${match.id}`)}
      role="link"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') navigate(`/matches/${match.id}`);
      }}
    >
      <div className="match-card-status">
        {isLive ? (
          <span className="match-status live">
            <span className="live-dot" />
            {match.status === 'HT' ? 'HALF TIME' : `LIVE ${match.minute ?? ''}'`}
          </span>
        ) : isFinished ? (
          <span className="match-status finished">FINISHED</span>
        ) : match.status === 'POSTPONED' ? (
          <span className="match-status postponed">POSTPONED</span>
        ) : (
          <span className="match-status upcoming">{match.time}</span>
        )}
      </div>

      <div className="match-card-teams">
        <div className="match-card-team">
          <div className="match-team-info">
            <img src={match.homeTeamLogo} alt="" />
            <span>{match.homeTeam}</span>
          </div>

          <strong>{match.homeScore ?? '-'}</strong>
        </div>

        <div className="match-card-team">
          <div className="match-team-info">
            <img src={match.awayTeamLogo} alt="" />
            <span>{match.awayTeam}</span>
          </div>

          <strong>{match.awayScore ?? '-'}</strong>
        </div>
      </div>

      <div className="match-card-footer">
        <span>{match.competition}</span>
        <span>{match.country}</span>
      </div>
    </article>
  );
}

export default MatchCard;