import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import Favorites from './pages/Favorites';
import { Toaster } from 'react-hot-toast';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div style={{ background: '#0a0a0f', minHeight: '100vh', color: '#f1f5f9' }}>
        <nav className="p-4 flex space-x-4">
          <Link to="/" className="font-syne text-xl">CurrencyConverter</Link>
          <Link to="/history" className="text-secondary">History</Link>
          <Link to="/favorites" className="text-secondary">Favorites</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;
