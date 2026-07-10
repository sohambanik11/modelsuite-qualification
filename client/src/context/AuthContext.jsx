import { createContext, useContext, useState } from 'react';
import { logoutUser } from '../api/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // — if token is expired, user stays "logged in" until a request fails
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

 const logout = async () => {
    try {
      // Invalidate the session server-side so the token can't be reused
      await logoutUser();
    } catch (error) {
      // Even if the request fails (e.g. token already expired/offline),
      // still clear local state so the user is logged out on this device.
      console.error('Server-side logout failed:', error);
    } finally {
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
