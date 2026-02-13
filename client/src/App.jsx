import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Transcript from './pages/Transcript';
import Items from './pages/Items';
import History from './pages/History';
import Status from './pages/Status';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <header className="header">
        <Link to="/" className="logo">Action Items</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/transcript">Transcript</Link>
          <Link to="/items">Items</Link>
          <Link to="/history">History</Link>
          <Link to="/status">Status</Link>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transcript" element={<Transcript />} />
          <Route path="/items" element={<Items />} />
          <Route path="/history" element={<History />} />
          <Route path="/status" element={<Status />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
