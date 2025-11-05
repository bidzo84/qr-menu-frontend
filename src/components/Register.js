import React, { useState } from 'react';
import axios from 'axios';

function Register({ onRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        email,
        password,
        restaurantName,
        phone,
      });
      onRegister(response.data.data.id);
    } catch (err) {
      setError(err.response?.data?.message || 'რეგისტრაციის შეცდომა');
    }
  };

  return (
    <div>
      <h2>რეგისტრაცია</h2>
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
        <input
          type="text"
          placeholder="რესტორნის სახელი"
          value={restaurantName}
          onChange={(e) => setRestaurantName(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="ტელეფონი"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button type="submit">რეგისტრაცია</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default Register;