"use client";

import React, { createContext, useContext, useEffect, useReducer } from "react";

type AuthState = {
  token: string | null;
  userId: string | null;
  username: string | null;
  loaded: boolean;
};

type AuthAction =
  | {
      type: "LOGIN";
      payload: { token: string; userId: string; username: string };
    }
  | { type: "LOGOUT" }
  | { type: "HYDRATE"; payload: AuthState };

type AuthContextType = AuthState & {
  login: (token: string, userId: string, username: string) => void;
  logout: () => void;
};

const initialState: AuthState = {
  token: null,
  userId: null,
  username: null,
  loaded: false,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "LOGIN":
      return {
        ...state,
        loaded: true,
        token: action.payload.token,
        userId: action.payload.userId,
        username: action.payload.username,
      };
    case "LOGOUT":
      return { ...initialState, loaded: true };
    default:
      return state;
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_KEY = "auth_session";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Omit<AuthState, "loaded">;
        dispatch({
          type: "HYDRATE",
          payload: { ...parsed, loaded: true },
        });
        return;
      }
    } catch {
      // ignore parse errors
    }
    dispatch({ type: "HYDRATE", payload: { ...initialState, loaded: true } });
  }, []);

  useEffect(() => {
    if (!state.loaded) return;
    if (state.token) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }, [state]);

  const login = (token: string, userId: string, username: string) => {
    dispatch({ type: "LOGIN", payload: { token, userId, username } });
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
