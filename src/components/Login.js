import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });
      onLogin(response.data.token);
    } catch (err) {
      setError(err.response?.data?.message || 'ლოგინის შეცდომა');
    }
  };

  return (
    <div>
      <h2>ლოგინი</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="ელ-ფოსტა"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="პაროლი"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">შესვლა</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default Login;