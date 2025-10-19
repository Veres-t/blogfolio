import React, { createContext, useState, useContext, ReactNode, FC } from 'react';


type ThemeMode = 'light' | 'dark';


interface IThemeContext {
  mode: ThemeMode;
  switchTheme: () => void;
}


const AppThemeContext = createContext<IThemeContext | undefined>(undefined);


export const AppThemeProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>('light');

  const switchTheme = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <AppThemeContext.Provider value={{ mode, switchTheme }}>
      {children}
    </AppThemeContext.Provider>
  );
};


export const useAppTheme = (): IThemeContext => {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
};
