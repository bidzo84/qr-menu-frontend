import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('login'); // 'login', 'register', 'dashboard'
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setCurrentPage('login');
  };

  return (
    <div className="App">
      {!token ? (
        <>
          {currentPage === 'login' && (
            <>
              <Login onLogin={handleLogin} />
              <p>
                ანგარიში არ გაქვს?{' '}
                <button onClick={() => setCurrentPage('register')}>რეგისტრაცია</button>
              </p>
            </>
          )}
          {currentPage === 'register' && (
            <>
              <Register onRegister={handleLogin} />
              <p>
                უკვე გაქვს ანგარიში?{' '}
                <button onClick={() => setCurrentPage('login')}>ლოგინი</button>
              </p>
            </>
          )}
        </>
      ) : (
        <Dashboard onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;