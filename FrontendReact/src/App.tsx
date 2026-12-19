import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/NavBar/NavBar';
import Home from './pages/Home/Home';
import Matches from './pages/Matches/Matches';
import Teams from './pages/Teams/Teams';
import Footer from './components/Footer/Footer';
import Players from './pages/Players/Players';
import PlayerDetail from './pages/Players/PlayerDetail';
import Competitions from './pages/Competitions/Competitions';
import TeamDetail from './pages/Teams/TeamDetail';
import Favorites from './pages/Favorites/Favorites';
import MatchDetail from './pages/Matches/MatchDetail';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/matches/:id" element={<MatchDetail />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/teams/:id" element={<TeamDetail />} />
        <Route path="/players" element={<Players />} />
        <Route path="/players/:id" element={<PlayerDetail />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;