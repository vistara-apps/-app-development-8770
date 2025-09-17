import React, { useState } from 'react'
import AppShell from './components/AppShell'
import AuthModal from './components/AuthModal'
import Dashboard from './components/Dashboard'
import ProjectWorkspace from './components/ProjectWorkspace'
import Marketplace from './components/Marketplace'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ProjectProvider } from './contexts/ProjectContext'

function AppContent() {
  const { user, isAuthenticated } = useAuth()
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)

  const handleViewChange = (view) => {
    setCurrentView(view)
    if (view !== 'project') {
      setSelectedProject(null)
    }
  }

  const handleProjectSelect = (project) => {
    setSelectedProject(project)
    setCurrentView('project')
  }

  if (!isAuthenticated) {
    return <AuthModal />
  }

  return (
    <AppShell currentView={currentView} onViewChange={handleViewChange}>
      {currentView === 'dashboard' && (
        <Dashboard onProjectSelect={handleProjectSelect} />
      )}
      {currentView === 'project' && selectedProject && (
        <ProjectWorkspace project={selectedProject} />
      )}
      {currentView === 'marketplace' && <Marketplace />}
    </AppShell>
  )
}

function App() {
  return (
    <AuthProvider>
      <ProjectProvider>
        <AppContent />
      </ProjectProvider>
    </AuthProvider>
  )
}

export default App