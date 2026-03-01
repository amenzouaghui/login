// App.js
import './App.css';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './Login';
import Profile from './Profile';
import Contact from './Contact';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLog') === 'true';
  });

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLog', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('isLog', 'false');
  };

  return (
    <BrowserRouter>
      <div className="App">
        {isLoggedIn && (
          <nav>
            <div>
              <h1>MyApp</h1>
            </div>
            <ul>
              <li><Link to="/profile">Profile</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li onClick={handleLogout}><a>Logout</a></li>
            </ul>
          </nav>
        )}

        <Routes>
          {isLoggedIn ? (
            <>
              <Route path="/" element={<Navigate to="/profile" />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/profile" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Login onLogin={handleLogin} />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;