import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { Session, User } from '../types';
import { readJson, writeJson, removeKey } from '../utils/storage';

const USERS_KEY = import.meta.env.VITE_USERS_KEY;
const SESSION_KEY = import.meta.env.VITE_SESSION_KEY;
const SESSION_DURATION_MS = Number(import.meta.env.VITE_SESSION_DURATION_MS) * 60 * 1000;

export type AuthContextValue = {
  session: Session | null;
  remainingMs: number;
  register: (input: User) => { ok: boolean; message?: string };
  login: (email: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
  updateProfile: (updates: Partial<User>) => { ok: boolean; message?: string };
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  

  // SESSION STATE

  const [session, setSession] = useState<Session | null>(() => {
    const storedSession = readJson<Session | null>(SESSION_KEY, null);

    if (!storedSession) {
      return null;
    }

    const isExpired = storedSession.expiresAt <= Date.now();

    if (isExpired) {
      removeKey(SESSION_KEY);
      return null;
    }

    return storedSession;
  });

  const [remainingMs, setRemainingMs] = useState<number>(() => {
    if (!session) return 0;
    return Math.max(session.expiresAt - Date.now(), 0);
  });

  
  // SESSION TIMER

  useEffect(() => {
    if (!session) {
      setRemainingMs(0);
      return;
    }

    const updateRemainingTime = () => {
      const timeLeft = Math.max(session.expiresAt - Date.now(), 0);
      setRemainingMs(timeLeft);

      if (timeLeft === 0) {
        removeKey(SESSION_KEY);
        setSession(null);
      }
    };

    updateRemainingTime();

    const intervalId = window.setInterval(updateRemainingTime, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [session]);

  // REGISTER

  const register = useCallback((input: User) => {
    const users = readJson<User[]>(USERS_KEY, []);

    const emailAlreadyExists = users.some(
      (user) => user.email === input.email
    );

    if (emailAlreadyExists) {
      return { ok: false, message: 'Email already registered.' };
    }

    const updatedUsers = [...users, input];
    writeJson(USERS_KEY, updatedUsers);

    return { ok: true };
  }, []);


  // LOGIN

  const login = (email: string, password: string) => {
    const users = readJson<User[]>(USERS_KEY, []);

    const matchedUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (!matchedUser) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    const newSession: Session = {
      name: matchedUser.name,
      email: matchedUser.email,
      expiresAt: Date.now() + SESSION_DURATION_MS,
    };

    writeJson(SESSION_KEY, newSession);
    setSession(newSession);

    return { ok: true };
  };


  // LOGOUT

  const logout = () => {
    removeKey(SESSION_KEY);
    setSession(null);
  };


  // UPDATE PROFILE

  const updateProfile = (updates: Partial<User>) => {
    if (!session) {
      return { ok: false, message: "No active session." };
    }

    const users = readJson<User[]>(USERS_KEY, []);

    // Check if email is changing and already taken
    if (updates.email && updates.email !== session.email) {
      const emailTaken = users.some((user) => user.email === updates.email);

      if (emailTaken) {
        return { ok: false, message: "Email already registered." };
      }
    }

    const newUsers = users.map((user) => {
      if (user.email === session.email) {
        return { ...user, ...updates };
      }
      return user;
    });

    writeJson(USERS_KEY, newUsers);

    const newSession: Session = {
      ...session,
      name: updates.name ?? session.name,
      email: updates.email ?? session.email,
    };

    writeJson(SESSION_KEY, newSession);
    setSession(newSession);

    return { ok: true };
  };


  // CONTEXT VALUE

  // console.log(session);
  
  const value: AuthContextValue = {
    session,
    remainingMs,
    register,
    login,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};