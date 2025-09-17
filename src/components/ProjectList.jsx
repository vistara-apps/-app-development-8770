import React from 'react'
import { Music, Clock, Users, MoreHorizontal } from 'lucide-react'

const ProjectList = ({ projects, onProjectSelect, variant = 'grid' }) => {
  if (projects.length === 0) {
    return (
      <div className="text-center py-8 bg-surface rounded-lg shadow-card">
        <Music className="h-12 w-12 text-text-secondary mx-auto mb-4" />
        <p className="text-text-secondary">No projects yet. Create your first project to get started!</p>
      </div>
    )
  }

  if (variant === 'list') {
    return (
      <div className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.projectId}
            onClick={() => onProjectSelect(project)}
            className="bg-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Music className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">{project.projectName}</h3>
                  <p className="text-sm text-text-secondary">
                    {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-text-secondary">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">{project.collaborators?.length || 0}</span>
                </div>
                <button className="text-text-secondary hover:text-text-primary">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div
          key={project.projectId}
          onClick={() => onProjectSelect(project)}
          className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Music className="h-6 w-6 text-primary" />
            </div>
            <button className="text-text-secondary hover:text-text-primary">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
          
          <h3 className="font-semibold text-text-primary mb-2">{project.projectName}</h3>
          
          <div className="flex items-center justify-between text-sm text-text-secondary">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{project.collaborators?.length || 0}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProjectList