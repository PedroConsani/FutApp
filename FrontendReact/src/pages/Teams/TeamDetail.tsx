import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Trophy } from 'lucide-react';
import { teams } from '../../data/teams';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton';
import './TeamDetail.css';

const fakeDetails: Record<number, { stadium: string; city: string; capacity: string }> = {
  1: { stadium: 'Estádio da Luz', city: 'Lisbon', capacity: '64,642' },
};

function TeamDetail() {
  const { id } = useParams();
  const team = teams.find((item) => item.id === Number(id)) ?? teams[0];
  const detail = fakeDetails[team.id] ?? { stadium: 'Sample Arena', city: 'Football City', capacity: '45,000' };

  return (
    <main className="team-detail-page">
      <Link to="/teams" className="back-link"><ArrowLeft size={18} /> Teams</Link>
      <section className="team-profile">
        <div className="team-profile-logo"><img src={team.logo} alt={team.name} /></div>
        <div className="team-profile-info">
          <div className="team-profile-title">
            <div><span>{team.country} · {team.competition}</span><h1>{team.name}</h1></div>
            <FavoriteButton kind="team" id={team.id} label={team.name} />
          </div>
          <div className="team-profile-meta">
            <div><Trophy size={20} /><small>Founded</small><strong>{team.founded}</strong></div>
            <div><MapPin size={20} /><small>City</small><strong>{detail.city}</strong></div>
            <div><Trophy size={20} /><small>Stadium</small><strong>{detail.stadium}</strong></div>
            <div><MapPin size={20} /><small>Capacity</small><strong>{detail.capacity}</strong></div>
          </div>
        </div>
      </section>
      <section className="team-squad">
        <div className="directory-heading"><h2>Recent results</h2><span>Sample data</span></div>
        <div className="team-results">
          {[
            ['Win', `${team.name} 3–1 FC Sample`, '18 Feb'],
            ['Draw', `${team.name} 2–2 City Eleven`, '14 Feb'],
            ['Win', `${team.name} 2–0 United Club`, '8 Feb'],
          ].map(([status, result, date]) => (
            <div className="team-result" key={result}><b className={status.toLowerCase()}>{status}</b><strong>{result}</strong><small>{date}</small></div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default TeamDetail;
