import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { AUTH_STORAGE_KEY } from '../api/axiosClient';
import type { AuthResponse, AuthState, Role } from '../types/auth';

interface AuthContextValue extends AuthState {
  login: (data: AuthResponse) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadFromStorage(): AuthState {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AuthState;
  } catch {
    // ignore
  }
  return { token: null, role: null, name: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>(loadFromStorage);
  const navigate = useNavigate();

  const login = useCallback((data: AuthResponse) => {
    const state: AuthState = { token: data.token, role: data.role as Role, name: data.name };
    setAuthState(state);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
    navigate('/dashboard');
  }, [navigate]);

  const logout = useCallback(() => {
    setAuthState({ token: null, role: null, name: null });
    localStorage.removeItem(AUTH_STORAGE_KEY);
    navigate('/login');
  }, [navigate]);

  return (
    <AuthContext.Provider
      value={{ ...authState, login, logout, isAuthenticated: !!authState.token }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
