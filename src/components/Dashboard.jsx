import React, { useState } from 'react'
import { Plus, Play, MoreHorizontal, Calendar, Users } from 'lucide-react'
import { useProjects } from '../contexts/ProjectContext'
import ProjectList from './ProjectList'
import CreateProjectModal from './CreateProjectModal'

export default function Dashboard({ onProjectSelect }) {
  const { projects, isLoading } = useProjects()
  const [showCreateModal, setShowCreateModal] = useState(false)

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-4 leading-tight">
          Create unlimited tracks over
          <span className="text-primary"> AI Music</span>
        </h1>
        <p className="text-lg text-text-secondary mb-8 leading-relaxed">
          Join creators generating original hits with our AI assistant. Mix every element 
          and make music in multiple collaborations within steps and customize everything.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Start a New Project
          </button>
          <button className="btn-secondary">
            Explore Marketplace
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary mb-2">{projects.length}</div>
          <div className="text-text-secondary">Active Projects</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent mb-2">
            {projects.reduce((acc, p) => acc + (p.tracks?.length || 0), 0)}
          </div>
          <div className="text-text-secondary">Tracks Created</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-500 mb-2">AI</div>
          <div className="text-text-secondary">Powered Generation</div>
        </div>
      </div>

      {/* Projects Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Your Projects</h2>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>

        <ProjectList
          projects={projects}
          isLoading={isLoading}
          onProjectSelect={onProjectSelect}
        />
      </div>

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={(project) => {
            setShowCreateModal(false)
            onProjectSelect(project)
          }}
        />
      )}
    </div>
  )
}