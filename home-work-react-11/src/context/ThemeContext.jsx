import { createContext, useState, useEffect } from 'react'
import {
  createTheme,
  ThemeProvider as MuiThemeProvider,
} from '@mui/material/styles'

export const ThemeContext = createContext(null)

const lightColors = {
  background: '#ffffff',
  paper: '#f5efe9',
  text: '#2b1a12',
}

const darkColors = {
  background: '#17110d',
  paper: '#261c16',
  text: '#f5efe9',
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('coffee-theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('coffee-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const colors = theme === 'light' ? lightColors : darkColors

  const muiTheme = createTheme({
    palette: {
      mode: theme,
      primary: {
        main: '#a07a55',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#2b1a12',
      },
      error: {
        main: '#d9442b',
      },
      background: {
        default: colors.background,
        paper: colors.paper,
      },
      text: {
        primary: colors.text,
      },
    },
    shape: {
      borderRadius: 0,
    },
    typography: {
      fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
      button: {
        textTransform: 'none',
      },
    },
  })

  const contextValue = {
    theme,
    toggleTheme,
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  )
}
