import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext({
  user: null,
  s3Config: null,
  login: () => {},
  logout: () => {},
  setS3Config: () => {}
});

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [s3Config, setS3Config] = useState(null);

  const login = (username) => setUser({ username });
  const logout = () => {
    setUser(null);
    setS3Config(null);
  };

  return (
    <AppContext.Provider value={{ user, s3Config, login, logout, setS3Config }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
