"use client";

import { createContext, useState, ReactNode } from "react";

type AppContextType = {
  user: string;
  login: (name: string) => void;
  logout: () => void;
};

export const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState("Guest");

  const login = (name: string) => setUser(name);
  const logout = () => setUser("Guest");

  return (
    <AppContext.Provider value={{ user, login, logout }}>
      {children}
    </AppContext.Provider>
  );
};