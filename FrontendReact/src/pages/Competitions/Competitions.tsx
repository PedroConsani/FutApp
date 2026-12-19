import { Link } from 'react-router-dom';
import './Competitions.css';

const leagues = [
  { name: 'Bundesliga', country: 'Germany', logo: 'https://media.api-sports.io/football/leagues/78.png' },
  { name: 'La Liga', country: 'Spain', logo: 'https://media.api-sports.io/football/leagues/140.png' },
  { name: 'Ligue 1', country: 'France', logo: 'https://media.api-sports.io/football/leagues/61.png' },
  { name: 'Liga Portugal', country: 'Portugal', logo: 'https://media.api-sports.io/football/leagues/94.png' },
  { name: 'Premier League', country: 'England', logo: 'https://media.api-sports.io/football/leagues/39.png' },
];

function Competitions() {
  return (
    <main className="competitions-page">
      <header className="directory-hero">
        <span>COMPETITION HUB</span>
        <h1>Leagues<span>.</span></h1>
        <p>Quisque velit nisi, pretium ut lacinia in, elementum id enim. Vivamus suscipit tortor eget felis porttitor volutpat.</p>
      </header>
      <section className="leagues-section">
        <div className="directory-heading"><h2>European leagues</h2><span>{leagues.length} competitions</span></div>
        <div className="leagues-grid">
          {leagues.map((league) => (
            <Link to="/teams" className="league-card" key={league.name}>
              <div className="league-code"><img src={league.logo} alt={`${league.name} logo`} /></div>
              <div><span>{league.country}</span><h2>{league.name}</h2></div>
              <b>Explore →</b>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Competitions;
