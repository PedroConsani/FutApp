import { Camera, CodeXml, BriefcaseBusiness } from 'lucide-react';
import logo from '../../assets/logotipo.png';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <img src={logo} alt="MyFootyTracker" />

          <p>
            Everything happening in football.
            Matches, teams, players and competitions.
            All in one place.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <Camera size={18} />
            </a>

            <a href="#" aria-label="GitHub">
              <CodeXml size={18} />
            </a>

            <a href="#" aria-label="LinkedIn">
              <BriefcaseBusiness size={18} />
            </a>
          </div>
        </div>

        {/* EXPLORE */}
        <div className="footer-column">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/jogos">Matches</a>
          <a href="/equipas">Teams</a>
          <a href="/jogadores">Players</a>
          <a href="/competicoes">Competitions</a>
        </div>

        {/* COMPETITIONS */}
        <div className="footer-column">
          <h3>Competitions</h3>
          <a href="#">Champions League</a>
          <a href="#">Premier League</a>
          <a href="#">La Liga</a>
          <a href="#">Serie A</a>
          <a href="#">Liga Portugal</a>
        </div>

        {/* INFORMATION */}
        <div className="footer-column">
          <h3>Information</h3>
          <a href="#">About us</a>
          <a href="#">Privacy policy</a>
          <a href="#">Terms of service</a>
          <a href="#">Contact</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MyFootyTracker. All rights reserved.</p>

        <span>
          Made for football lovers.
        </span>
      </div>
    </footer>
  );
}

export default Footer;