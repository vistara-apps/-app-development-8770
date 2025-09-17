import React from 'react'
import { Play, MoreHorizontal, Calendar, Users, Music } from 'lucide-react'

export default function ProjectList({ projects, isLoading, onProjectSelect }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-3 bg-gray-200 rounded mb-2 w-2/3"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    )
  }

  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <Music className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">No projects yet</h3>
        <p className="text-text-secondary mb-6">Create your first AI-powered music project</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.projectId}
          project={project}
          onSelect={() => onProjectSelect(project)}
        />
      ))}
    </div>
  )
}

function ProjectCard({ project, onSelect }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div
      onClick={onSelect}
      className="card hover:shadow-lg transition-all duration-200 cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Music className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
              {project.projectName}
            </h3>
            <p className="text-xs text-text-secondary capitalize">
              {project.genre} • {project.mood}
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreHorizontal className="w-4 h-4 text-text-secondary" />
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1 text-text-secondary">
            <Music className="w-4 h-4" />
            <span>{project.tracks?.length || 0} tracks</span>
          </div>
          <div className="flex items-center space-x-1 text-text-secondary">
            <Users className="w-4 h-4" />
            <span>{project.collaborators?.length || 1}</span>
          </div>
        </div>

        <div className="flex items-center space-x-1 text-xs text-text-secondary">
          <Calendar className="w-3 h-3" />
          <span>Updated {formatDate(project.updatedAt)}</span>
        </div>

        <div className="flex items-center space-x-2 pt-2">
          <button className="flex-1 bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-1">
            <Play className="w-3 h-3" />
            <span>Open Project</span>
          </button>
        </div>
      </div>
    </div>
  )
}