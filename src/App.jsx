import React, { useState } from 'react'
import AppShell from './components/AppShell'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import ProjectEditor from './components/ProjectEditor'
import Marketplace from './components/Marketplace'
import { UserProvider, useUser } from './context/UserContext'
import { ProjectProvider } from './context/ProjectContext'

function AppContent() {
  const { user } = useUser()
  const [currentPage, setCurrentPage] = useState('landing')
  const [currentProject, setCurrentProject] = useState(null)

  const handlePageChange = (page, data = null) => {
    setCurrentPage(page)
    if (page === 'editor' && data) {
      setCurrentProject(data)
    }
  }

  const renderPage = () => {
    if (!user && currentPage !== 'landing') {
      return <LandingPage onPageChange={handlePageChange} />
    }

    switch (currentPage) {
      case 'landing':
        return <LandingPage onPageChange={handlePageChange} />
      case 'dashboard':
        return <Dashboard onPageChange={handlePageChange} />
      case 'editor':
        return <ProjectEditor project={currentProject} onPageChange={handlePageChange} />
      case 'marketplace':
        return <Marketplace onPageChange={handlePageChange} />
      default:
        return <LandingPage onPageChange={handlePageChange} />
    }
  }

  return (
    <ProjectProvider>
      <AppShell currentPage={currentPage} onPageChange={handlePageChange}>
        {renderPage()}
      </AppShell>
    </ProjectProvider>
  )
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  )
}

export default App