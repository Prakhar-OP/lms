import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const USERS = [
  { userId: 'admin', password: 'admin123', role: 'ROLE_ADMIN' },
  { userId: 'teacher', password: 'teacher123', role: 'ROLE_TEACHER' },
  { userId: 'student', password: 'student123', role: 'ROLE_STUDENT' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const login = (userId, password) => {
    setError(null);
    const found = USERS.find(u => u.userId === userId && u.password === password);
    if (found) {
      setUser({ userId: found.userId, role: found.role });
      return true;
    } else {
      setError('Invalid userId or password');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
} 