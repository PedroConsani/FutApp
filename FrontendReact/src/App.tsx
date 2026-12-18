import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/NavBar/NavBar';
import Home from './pages/Home/Home';
import Matches from './pages/Matches/Matches';
import Teams from './pages/Teams/Teams';
import Footer from './components/Footer/Footer';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/teams" element={<Teams />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;