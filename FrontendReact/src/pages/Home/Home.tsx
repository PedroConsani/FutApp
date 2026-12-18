import { motion } from 'motion/react';

import MatchCard from '../../components/MatchCard/MatchCard';
import { matches } from '../../data/matches';

import CompetitionCard from '../../components/CompetitionCard/CompetitionCard';
import { competitions } from '../../data/competitions';

import Standings from '../../components/Standings/Standings';
import { standings } from '../../data/standing';

import PlayerCard from '../../components/PlayerCard/PlayerCard';
import { players } from '../../data/player';

// Animação geral das secções
const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut' as const,
    },
  },
};

// Animação dos cartões em sequência
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
};

function Home() {
  return (
    <main className="home">

      {/* HERO */}
      <section className="hero">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <motion.span
            className="hero-label"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            THE HOME OF FOOTBALL
          </motion.span>

          <h1>
            Football.
            <br />
            Beyond the game.
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Everything happening in football.
            Matches, teams, players and competitions.
            All in one place.
          </motion.p>

          <motion.button
            className="hero-button"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore matches
          </motion.button>
        </motion.div>

<motion.div
  className="hero-visual"
  initial={{ opacity: 0, scale: 0.94, x: 30 }}
  animate={{ opacity: 1, scale: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
>
  {/* Informação superior */}
  <div className="hero-visual-top">
    <div>
      <span className="hero-number">01</span>
      <p>LIVE THE GAME</p>
    </div>

    <span className="hero-visual-tag">MYFOOTYTRACKER</span>
  </div>

  {/* Cartão do jogo */}
  <motion.div
    className="hero-live-card"
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.8 }}
  >
    <div className="hero-live-header">
      <span className="hero-live-indicator">LIVE</span>
      <span className="hero-live-minute">67'</span>
    </div>

    <div className="hero-match-content">
      {/* Benfica */}
      <div className="hero-team">
        <div className="hero-team-crest benfica-crest">SLB</div>
        <span>Benfica</span>
      </div>

      {/* Resultado */}
      <div className="hero-score">
        <span>2</span>
        <span className="hero-score-separator">:</span>
        <span>1</span>
      </div>

      {/* Porto */}
      <div className="hero-team">
        <div className="hero-team-crest porto-crest">FCP</div>
        <span>Porto</span>
      </div>
    </div>

    <div className="hero-live-footer">
      <span>LIGA PORTUGAL</span>
      <span>LIVE MATCH CENTER</span>
    </div>
  </motion.div>

  {/* Informação inferior */}
  <div className="hero-visual-bottom">
    <span>FOOTBALL. CONNECTED.</span>
    <span>01 / 10</span>
  </div>
</motion.div>

      </section>

      {/* MATCHES */}
      <motion.section
        className="matches-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-heading">
          <div>
            <span className="section-label">MATCH CENTER</span>
            <h2>Today's matches</h2>
          </div>

          <a href="/jogos" className="view-all">
            View all matches →
          </a>
        </div>

        <motion.div
          className="matches-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {matches.map((match) => (
            <motion.div key={match.id} variants={cardVariants}>
              <MatchCard match={match} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* COMPETITIONS */}
      <motion.section
        className="competitions-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-heading">
          <div>
            <span className="section-label">DISCOVER FOOTBALL</span>
            <h2>Popular competitions</h2>
          </div>

          <a href="/competicoes" className="view-all">
            View all competitions →
          </a>
        </div>

        <motion.div
          className="competitions-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {competitions.map((competition) => (
            <motion.div key={competition.id} variants={cardVariants}>
              <CompetitionCard competition={competition} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* STANDINGS */}
      <motion.section
        className="standings-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <Standings
          standings={standings}
          competitionName="Liga Portugal"
        />
      </motion.section>

      {/* PLAYERS */}
      <motion.section
        className="players-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-heading">
          <div>
            <span className="section-label">THE STARS OF FOOTBALL</span>
            <h2>Featured players</h2>
          </div>

          <a href="/jogadores" className="view-all">
            View all players →
          </a>
        </div>

        <motion.div
          className="players-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {players.map((player) => (
            <motion.div key={player.id} variants={cardVariants}>
              <PlayerCard player={player} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

    </main>
  );
}

export default Home;