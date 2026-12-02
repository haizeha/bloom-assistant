import { useEffect, useState } from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Login from './pages/Login';
import Inventory from './pages/Inventory';
import Recommend from './pages/Recommend';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 로그인 상태가 바뀔 때마다 user를 업데이트
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <p className="loading">loading…</p>;

  return (
    <div className="frame">
      <header className="header">
        <nav className="nav">
          {user ? (
            <>
              <NavLink to="/inventory">inventory</NavLink>
              <NavLink to="/recommend">recommend</NavLink>
              <span className="nav-link" onClick={() => signOut(auth)}>
                log out
              </span>
            </>
          ) : (
            <NavLink to="/login">login</NavLink>
          )}
        </nav>
        <h1 className="logo">bloom assistant</h1>
        <p className="tagline">arrangements from what's in bloom today</p>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Navigate to={user ? '/recommend' : '/login'} />} />
          <Route
            path="/login"
            element={user ? <Navigate to="/recommend" /> : <Login />}
          />
          <Route
            path="/inventory"
            element={user ? <Inventory user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/recommend"
            element={user ? <Recommend user={user} /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;