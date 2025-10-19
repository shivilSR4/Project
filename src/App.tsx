
import { useEffect } from 'react'
import AppRouter from './routes/AppRouter'
import { useThemeStore } from './store/themeStore'

function App() {
  const { theme } = useThemeStore()

  useEffect(() => {
    // Apply theme on initial load
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return <AppRouter />
}

export default App
