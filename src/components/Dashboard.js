import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard({ onLogout }) {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/menus', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMenus(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error('შეცდომა:', err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/menus/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMenus(menus.filter((menu) => menu._id !== id));
    } catch (err) {
      console.error('წაშლის შეცდომა:', err);
    }
  };

  return (
    <div>
      <h2>ადმინ დაშბორდი</h2>
      <button onClick={onLogout}>გამოსვლა</button>

      <h3>ჩემი მენიუები</h3>
      {loading ? (
        <p>ჩამოიტვირტება...</p>
      ) : menus.length === 0 ? (
        <p>მენიუები ჯერ არ აქვთ შექმნილი</p>
      ) : (
        <ul>
          {menus.map((menu) => (
            <li key={menu._id}>
              <h4>{menu.restaurantName}</h4>
              <p>კატეგორია: {menu.category}</p>
              <p>პროდუქტები: {menu.items.length}</p>
              {menu.qrCode && (
                <div>
                  <img src={menu.qrCode} alt="QR Code" width="100" />
                </div>
              )}
              <button onClick={() => handleDelete(menu._id)}>წაშლა</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;