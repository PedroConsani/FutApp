function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">THE HOME OF FOOTBALL</span>

          <h1>
            Football.
            <br />
            Beyond the game.
          </h1>

          <p>
            Everything happening in football.
            Matches, teams, players and competitions.
            All in one place.
          </p>

          <button className="hero-button">
            Explore matches
          </button>
        </div>

        <div className="hero-visual">
          <span>01</span>
          <p>LIVE THE GAME</p>
        </div>
      </section>

      <section className="live-section">
        <div className="section-heading">
          <div>
            <span className="section-label">MATCH CENTER</span>
            <h2>Live matches</h2>
          </div>

          <span className="live-indicator">LIVE NOW</span>
        </div>

        <div className="empty-state">
          <p>Live matches will appear here.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;