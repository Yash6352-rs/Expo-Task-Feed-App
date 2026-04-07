import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: any) =>  {
    const [theme, setTheme] = useState('light')

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        const saved = await AsyncStorage.getItem('theme');
        if (saved) setTheme(saved);
    };

    const toggleTheme = async () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        await AsyncStorage.setItem('theme', newTheme);
    };

    const themeStyles = {
        light: {
            bg: 'bg-gray-100',
            card: 'bg-white',
            text: 'text-black',
        },
        dark: {
            bg: 'bg-black',
            card: 'bg-gray-800',
            text: 'text-white',
        }
    }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeStyles}}>
        {children}
    </ThemeContext.Provider> 
  )
}