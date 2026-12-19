import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react';
import { matches } from '../../data/matches';
import './MatchDetail.css';

function MatchDetail() {
  const { id } = useParams();
  const match = matches.find((item) => item.id === Number(id)) ?? matches[0];

  return (
    <main className="match-detail-page">
      <Link className="back-link" to="/matches"><ArrowLeft size={18} /> Matches</Link>
      <section className="match-detail-header">
        <span>{match.competition} · {match.country}</span>
        <div className="match-detail-scoreboard">
          <div className="match-detail-team">
            <img src={match.homeTeamLogo} alt="" />
            <strong>{match.homeTeam}</strong>
          </div>
          <div className="match-detail-score">
            <strong>{match.homeScore ?? '-'} <i>–</i> {match.awayScore ?? '-'}</strong>
            <small>{match.status === 'NS' ? match.time : match.status}</small>
          </div>
          <div className="match-detail-team">
            <img src={match.awayTeamLogo} alt="" />
            <strong>{match.awayTeam}</strong>
          </div>
        </div>
        <div className="match-detail-meta">
          <span><CalendarDays size={17} /> {match.date} · {match.time}</span>
          <span><MapPin size={17} /> Sample Stadium</span>
        </div>
      </section>

      <section className="match-detail-content">
        <div className="match-detail-panel">
          <h2>Match statistics</h2>
          {[
            ['Possession', '54%', '46%'],
            ['Shots', '14', '9'],
            ['On target', '6', '4'],
            ['Corners', '7', '5'],
          ].map(([label, home, away]) => (
            <div className="match-stat" key={label}>
              <strong>{home}</strong><span>{label}</span><strong>{away}</strong>
            </div>
          ))}
        </div>
        <div className="match-detail-panel">
          <h2>Lineups</h2>
          <p><strong>{match.homeTeam}</strong> · 4-3-3</p>
          <p><strong>{match.awayTeam}</strong> · 4-2-3-1</p>
          <h3>Sample goals</h3>
          <p>18' — A. Example ({match.homeTeam})</p>
          <p>67' — J. Player ({match.awayTeam})</p>
        </div>
      </section>
    </main>
  );
}

export default MatchDetail;
