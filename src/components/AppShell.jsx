import React from 'react'
import { Music, Home, ShoppingBag, Settings, User } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AppShell = ({ children, currentPage, onPageChange }) => {
  const { user, logout } = useUser()

  const navigation = [
    { name: 'Home', icon: Home, page: user ? 'dashboard' : 'landing' },
    { name: 'Marketplace', icon: ShoppingBag, page: 'marketplace' },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Music className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">MelodyMind Studio</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => onPageChange(item.page)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item.page
                      ? 'text-primary bg-blue-50'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              ))}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-text-secondary">
                    {user.subscriptionTier} Plan
                  </span>
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-text-secondary" />
                    <span className="text-sm font-medium text-text-primary">{user.username}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-sm text-text-secondary hover:text-text-primary"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onPageChange('landing')}
                    className="text-sm text-text-secondary hover:text-text-primary px-3 py-2"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => onPageChange('landing')}
                    className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Navigation */}
      {user && (
        <nav className="md:hidden bg-surface border-t border-gray-200 px-4 py-2">
          <div className="flex justify-around">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => onPageChange(item.page)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-md ${
                  currentPage === item.page
                    ? 'text-primary'
                    : 'text-text-secondary'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs">{item.name}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </div>
  )
}

export default AppShell