import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);    
  const [token, setToken] = useState(null);  

  const login = async (tokenFromLogin) => {
    setIsLoggedIn(true);
    setToken(tokenFromLogin);

   try {
  const res = await axios.post('http://192.168.35.47:3000/userData', { token: tokenFromLogin });
  if (res.data.status === 'ok') {
    setUser(res.data.data);
  } else {
    console.error('Failed to fetch user data:', res.data.message);
  }
} catch (err) {
  console.error('Axios error:', err.response ? err.response.data : err.message);
}
};

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
