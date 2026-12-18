import type { Standing } from '../../types/standing';

interface StandingsProps {
  standings: Standing[];
  competitionName: string;
}

function Standings({ standings, competitionName }: StandingsProps) {
  return (
    <section className="standings-card">
      <div className="standings-header">
        <div>
          <span className="section-label">LEAGUE TABLE</span>
          <h2>{competitionName}</h2>
        </div>

        <button className="standings-filter">
          2026/27
        </button>
      </div>

      <div className="standings-table-wrapper">
        <table className="standings-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th>MP</th>
              <th>W</th>
              <th>D</th>
              <th>L</th>
              <th>GF</th>
              <th>GA</th>
              <th>PTS</th>
            </tr>
          </thead>

          <tbody>
            {standings.map((team) => (
              <tr key={team.position}>
                <td>{team.position}</td>

                <td>
                  <div className="standing-team">
                    <img src={team.logo} alt="" />
                    <span>{team.teamName}</span>
                  </div>
                </td>

                <td>{team.played}</td>
                <td>{team.won}</td>
                <td>{team.drawn}</td>
                <td>{team.lost}</td>
                <td>{team.goalsFor}</td>
                <td>{team.goalsAgainst}</td>

                <td className="standing-points">
                  {team.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="standings-footer">
        <span>MP: Matches Played</span>
        <span>PTS: Points</span>
      </div>
    </section>
  );
}

export default Standings;