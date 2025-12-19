import { createContext } from 'react';

type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// @ts-ignore Fast refresh - context creation
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
