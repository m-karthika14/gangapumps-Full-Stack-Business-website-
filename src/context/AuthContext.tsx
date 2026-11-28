import React, { createContext, useState, ReactNode } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

// Admin access is verified by the backend (ADMIN_API_KEY env var on the server).
// No credentials live in the frontend bundle.
interface AuthContextType {
  isAuthenticated: boolean;
  adminKey: string | null;
  login: (key: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'gp_admin_key';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [adminKey, setAdminKey] = useState<string | null>(() =>
    typeof window !== 'undefined' ? window.sessionStorage.getItem(STORAGE_KEY) : null
  );

  const login = async (key: string): Promise<boolean> => {
    try {
      await axios.get(`${API_BASE_URL}/admin/verify`, { headers: { 'x-admin-key': key } });
      window.sessionStorage.setItem(STORAGE_KEY, key);
      setAdminKey(key);
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    setAdminKey(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!adminKey, adminKey, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
