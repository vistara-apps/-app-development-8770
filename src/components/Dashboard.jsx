import React, { useState } from 'react'
import { Plus, Play, Users, Clock, Music, TrendingUp } from 'lucide-react'
import { useProject } from '../context/ProjectContext'
import { useUser } from '../context/UserContext'
import ProjectList from './ProjectList'
import TrackCard from './TrackCard'

const Dashboard = ({ onPageChange }) => {
  const { user } = useUser()
  const { projects, createProject } = useProject()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newProjectName, setNewProjectName] = useState('')

  const stats = [
    { label: 'Projects', value: projects.length, icon: Music, color: 'text-blue-600' },
    { label: 'Collaborations', value: '3', icon: Users, color: 'text-green-600' },
    { label: 'Credits Left', value: user.creditsBalance, icon: TrendingUp, color: 'text-purple-600' },
    { label: 'Hours Created', value: '12.5', icon: Clock, color: 'text-orange-600' },
  ]

  const recentTracks = [
    {
      id: '1',
      name: 'Chill Vibes Beat',
      duration: '2:34',
      generatedByAI: true,
      genre: 'Lo-fi',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Epic Orchestra',
      duration: '4:12',
      generatedByAI: true,
      genre: 'Orchestral',
      createdAt: '2024-01-14'
    }
  ]

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (newProjectName.trim()) {
      const project = createProject(newProjectName.trim())
      setNewProjectName('')
      setShowCreateModal(false)
      onPageChange('editor', project)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Welcome back, {user.username}!
        </h1>
        <p className="text-text-secondary">
          Ready to create some amazing music today?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>New Project</span>
          </button>
          <button
            onClick={() => onPageChange('marketplace')}
            className="border border-gray-300 text-text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Browse Marketplace
          </button>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Projects</h2>
          <ProjectList 
            projects={projects} 
            onProjectSelect={(project) => onPageChange('editor', project)}
            variant="list"
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Tracks</h2>
          <div className="space-y-3">
            {recentTracks.map((track) => (
              <TrackCard 
                key={track.id} 
                track={track} 
                variant="playable"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full shadow-modal">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Create New Project</h2>
            
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter project name"
                  required
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard