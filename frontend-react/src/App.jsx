import React, { useState, useEffect } from 'react'
import HomeView from './views/HomeView'
import LoginView from './views/LoginView'
import AdminView from './views/AdminView'

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname)
    }

    // Capture browser history navigation
    window.addEventListener('popstate', handleLocationChange)
    return () => window.removeEventListener('popstate', handleLocationChange)
  }, [])

  // Routing conditions
  if (currentPath === '/login') {
    return <LoginView />
  }
  
  if (currentPath === '/admin') {
    return <AdminView />
  }

  // Fallback to Home page
  return <HomeView />
}
