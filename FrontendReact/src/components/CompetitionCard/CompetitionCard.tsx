import type { Competition } from '../../types/competitions';

interface CompetitionCardProps {
  competition: Competition;
}

function CompetitionCard({ competition }: CompetitionCardProps) {
  return (
    <article className="competition-card">
      <div className="competition-logo">
        <img
          src={competition.logo}
          alt={`Logótipo ${competition.name}`}
        />
      </div>

      <div className="competition-info">
        <h3>{competition.name}</h3>
        <span>{competition.country}</span>
      </div>

      <span className="competition-arrow">→</span>
    </article>
  );
}

export default CompetitionCard;