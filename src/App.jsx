import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Animals from './pages/Animals';
import SpeciesDetail from './pages/SpeciesDetail';
import Admin from './pages/Admin';
import Analytics from './pages/Analytics';
import Hotspots from './pages/Hotspots';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animals" element={<Animals />} />
        <Route path="/species/:id" element={<SpeciesDetail />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/hotspots" element={<Hotspots />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
