import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('melody_user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('melody_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const userData = {
      userId: 'user_' + Date.now(),
      username: email.split('@')[0],
      email,
      subscriptionTier: 'free',
      creditsBalance: 100,
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('melody_user', JSON.stringify(userData))
    
    return userData
  }

  const register = async (username, email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const userData = {
      userId: 'user_' + Date.now(),
      username,
      email,
      subscriptionTier: 'free',
      creditsBalance: 100,
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('melody_user', JSON.stringify(userData))
    
    return userData
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('melody_user')
  }

  const updateCredits = (amount) => {
    if (user) {
      const updatedUser = { ...user, creditsBalance: user.creditsBalance + amount }
      setUser(updatedUser)
      localStorage.setItem('melody_user', JSON.stringify(updatedUser))
    }
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateCredits
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}