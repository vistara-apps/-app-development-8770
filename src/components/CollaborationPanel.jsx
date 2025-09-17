import React, { useState } from 'react'
import { Users, UserPlus, Mail, Crown, Shield, Clock } from 'lucide-react'

export default function CollaborationPanel({ project, variant = 'active' }) {
  const [inviteEmail, setInviteEmail] = useState('')
  const [isInviting, setIsInviting] = useState(false)

  const collaborators = [
    {
      id: project.userId,
      name: 'You',
      email: 'you@example.com',
      role: 'owner',
      status: 'active',
      lastActive: 'now'
    },
    {
      id: 'collab_1',
      name: 'Sarah Music',
      email: 'sarah@example.com',
      role: 'editor',
      status: 'active',
      lastActive: '2 min ago'
    },
    {
      id: 'collab_2',
      name: 'Mike Producer',
      email: 'mike@example.com',
      role: 'viewer',
      status: 'invited',
      lastActive: 'pending'
    }
  ]

  const handleInvite = async (e) => {
    e.preventDefault()
    setIsInviting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setInviteEmail('')
    setIsInviting(false)
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'owner':
        return <Crown className="w-4 h-4 text-yellow-500" />
      case 'editor':
        return <Shield className="w-4 h-4 text-primary" />
      case 'viewer':
        return <Users className="w-4 h-4 text-gray-400" />
      default:
        return <Users className="w-4 h-4 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'invited':
        return 'bg-yellow-100 text-yellow-800'
      case 'offline':
        return 'bg-gray-100 text-gray-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Users className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold text-text-primary">Collaboration</h2>
      </div>

      {/* Invite Section */}
      <div className="card">
        <h3 className="font-medium text-text-primary mb-4">Invite Collaborators</h3>
        <form onSubmit={handleInvite} className="flex space-x-3">
          <div className="flex-1">
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="Enter email address"
              className="input-field"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isInviting}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isInviting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <UserPlus className="w-4 h-4" />
            )}
            <span>{isInviting ? 'Inviting...' : 'Invite'}</span>
          </button>
        </form>
      </div>

      {/* Collaborators List */}
      <div className="card">
        <h3 className="font-medium text-text-primary mb-4">
          Project Members ({collaborators.length})
        </h3>
        
        <div className="space-y-3">
          {collaborators.map((collaborator) => (
            <div
              key={collaborator.id}
              className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {collaborator.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-text-primary">{collaborator.name}</p>
                    {getRoleIcon(collaborator.role)}
                  </div>
                  <p className="text-sm text-text-secondary">{collaborator.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3 h-3 text-text-secondary" />
                  <span className="text-xs text-text-secondary">{collaborator.lastActive}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(collaborator.status)}`}>
                  {collaborator.status}
                </span>
                <select
                  value={collaborator.role}
                  onChange={() => {}}
                  className="text-sm border border-gray-200 rounded px-2 py-1"
                  disabled={collaborator.role === 'owner'}
                >
                  <option value="owner">Owner</option>
                  <option value="editor">Editor</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Activity */}
      {variant === 'active' && (
        <div className="card">
          <h3 className="font-medium text-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-text-secondary">Sarah is editing Track 2</span>
              <span className="text-xs text-text-secondary">now</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-text-secondary">Mike added a comment</span>
              <span className="text-xs text-text-secondary">2 min ago</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span className="text-text-secondary">You generated a new melody</span>
              <span className="text-xs text-text-secondary">5 min ago</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}