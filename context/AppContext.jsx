"use client";

import { createContext, useState } from "react";

export const { AppContext } = createContext();

export const AppProvider = (props) => {
  const [user, setUser] = useState("Guest");

  const login = (name) => {
    setUser(name);
  };

  const logout = () => {
    setUser("Guest");
  };

  return (
    <AppContext.Provider value={{ user, login, logout }}>
      {props.children}
    </AppContext.Provider>
  );
};