import type { Team } from '../../types/teams';

interface TeamCardProps {
  team: Team;
}

function TeamCard({ team }: TeamCardProps) {
  return (
    <article className="team-card">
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
        <h3>{team.name}</h3>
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