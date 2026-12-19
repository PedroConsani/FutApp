import type { Team } from '../../types/teams';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import { useNavigate } from 'react-router-dom';

interface TeamCardProps {
  team: Team;
}

function TeamCard({ team }: TeamCardProps) {
  const navigate = useNavigate();

  return (
    <article className="team-card" onClick={() => navigate(`/teams/${team.id}`)}>
      <div className="team-card-top">
        <span className="team-country">{team.country}</span>
        <span className="team-card-number">
          #{String(team.id).padStart(2, '0')}
        </span>
      </div>

      <div className="team-card-logo">
        <img src={team.logo} alt={team.name} />
      </div>

      <div className="team-card-info">
        <div className="team-name-with-favorite">
          <h3>{team.name}</h3>
          <FavoriteButton kind="team" id={team.id} label={team.name} />
        </div>
        <span>{team.competition}</span>
      </div>

      <div className="team-card-footer">
        <span>Founded</span>
        <strong>{team.founded}</strong>
      </div>
    </article>
  );
}

export default TeamCard;