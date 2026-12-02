import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Inventory from './pages/Inventory';
import Recommend from './pages/Recommend';
import './App.css';

function App() {
  return (
    <div className="frame">
      <header className="header">
        <nav className="nav">
          <NavLink to="/inventory">inventory</NavLink>
          <NavLink to="/recommend">recommend</NavLink>
          <NavLink to="/login">login</NavLink>
        </nav>
        <h1 className="logo">bloom assistant</h1>
        <p className="tagline">arrangements from what's in bloom today</p>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/recommend" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/recommend" element={<Recommend />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;