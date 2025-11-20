'use client';

import { createContext, useContext, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const isAuthenticated = true;

  return (
    <AuthContext.Provider value={{ isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthenticatedContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthenticatedContext must be used within AuthProvider');
  }
  return context;
}
