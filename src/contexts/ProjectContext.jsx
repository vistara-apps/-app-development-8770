import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const ProjectContext = createContext()

export function useProjects() {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider')
  }
  return context
}

export function ProjectProvider({ children }) {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      loadProjects()
    }
  }, [user])

  const loadProjects = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const savedProjects = localStorage.getItem(`projects_${user.userId}`)
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects))
      } catch (error) {
        setProjects([])
      }
    }
    setIsLoading(false)
  }

  const createProject = async (projectData) => {
    const newProject = {
      projectId: 'proj_' + Date.now(),
      userId: user.userId,
      projectName: projectData.name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      collaborators: [user.userId],
      tracks: [],
      genre: projectData.genre || 'electronic',
      mood: projectData.mood || 'energetic'
    }

    const updatedProjects = [...projects, newProject]
    setProjects(updatedProjects)
    localStorage.setItem(`projects_${user.userId}`, JSON.stringify(updatedProjects))
    
    return newProject
  }

  const updateProject = async (projectId, updates) => {
    const updatedProjects = projects.map(project =>
      project.projectId === projectId
        ? { ...project, ...updates, updatedAt: new Date().toISOString() }
        : project
    )
    
    setProjects(updatedProjects)
    localStorage.setItem(`projects_${user.userId}`, JSON.stringify(updatedProjects))
  }

  const deleteProject = async (projectId) => {
    const updatedProjects = projects.filter(project => project.projectId !== projectId)
    setProjects(updatedProjects)
    localStorage.setItem(`projects_${user.userId}`, JSON.stringify(updatedProjects))
  }

  const addTrackToProject = async (projectId, trackData) => {
    const newTrack = {
      trackId: 'track_' + Date.now(),
      projectId,
      trackName: trackData.name,
      audioFileUrl: trackData.audioFileUrl,
      stemUrls: trackData.stemUrls || [],
      generatedByAI: trackData.generatedByAI || false,
      metadata: trackData.metadata || {}
    }

    const updatedProjects = projects.map(project =>
      project.projectId === projectId
        ? {
            ...project,
            tracks: [...(project.tracks || []), newTrack],
            updatedAt: new Date().toISOString()
          }
        : project
    )
    
    setProjects(updatedProjects)
    localStorage.setItem(`projects_${user.userId}`, JSON.stringify(updatedProjects))
    
    return newTrack
  }

  const value = {
    projects,
    isLoading,
    createProject,
    updateProject,
    deleteProject,
    addTrackToProject,
    loadProjects
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}