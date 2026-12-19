import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

import CompetitionCard from '../../components/CompetitionCard/CompetitionCard';
import { competitions } from '../../data/competitions';
import Standings from '../../components/Standings/Standings';
import { standings } from '../../data/standing';
import PlayerCard from '../../components/PlayerCard/PlayerCard';
import { players } from '../../data/player';

function Home() {
  const navigate = useNavigate();

  return (
    <main className="home">
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <motion.span className="hero-label" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>THE HOME OF FOOTBALL</motion.span>
          <h1>Football.<br />Beyond the game.</h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Matches, teams, players and competitions. All in one place.
          </motion.p>
          <motion.button className="hero-button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/matches')}>
            Explore matches
          </motion.button>
        </motion.div>
      </section>

      <motion.section className="competitions-section">
        <div className="section-heading">
          <div><span className="section-label">DISCOVER FOOTBALL</span><h2>Popular competitions</h2></div>
          <Link to="/competitions" className="view-all">View all competitions →</Link>
        </div>
        <div className="competitions-grid">
          {competitions.map((competition) => <CompetitionCard key={competition.id} competition={competition} />)}
        </div>
      </motion.section>

      <motion.section className="standings-section">
        <Standings standings={standings} competitionName="Liga Portugal" />
      </motion.section>

      <motion.section className="players-section">
        <div className="section-heading">
          <div><span className="section-label">THE STARS OF FOOTBALL</span><h2>Featured players</h2></div>
          <Link to="/players" className="view-all">View all players →</Link>
        </div>
        <div className="players-grid">
          {players.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      </motion.section>
    </main>
  );
}

export default Home;
