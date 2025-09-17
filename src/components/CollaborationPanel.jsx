import React, { useState } from 'react'
import { X, Plus, User, Mail, Link, Users } from 'lucide-react'

const CollaborationPanel = ({ project, onClose, variant = 'active' }) => {
  const [inviteEmail, setInviteEmail] = useState('')
  const [shareableLink] = useState(`https://melodymind.studio/project/${project?.projectId}`)

  const collaborators = project?.collaborators || [
    {
      id: '1',
      username: 'Sarah Chen',
      email: 'sarah@example.com',
      role: 'Producer',
      status: 'online',
      joinedAt: '2024-01-15'
    },
    {
      id: '2',
      username: 'Alex Rivera',
      email: 'alex@example.com',
      role: 'Composer',
      status: 'offline',
      joinedAt: '2024-01-14'
    }
  ]

  const handleInvite = (e) => {
    e.preventDefault()
    if (inviteEmail.trim()) {
      // In a real app, this would send an invitation
      console.log('Inviting:', inviteEmail)
      setInviteEmail('')
    }
  }

  const copyShareableLink = () => {
    navigator.clipboard.writeText(shareableLink)
    // Show toast notification
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl max-w-md w-full shadow-modal text-text-primary max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Collaboration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Current Collaborators */}
          <div>
            <h3 className="font-semibold mb-3">Current Collaborators ({collaborators.length})</h3>
            <div className="space-y-3">
              {collaborators.map((collaborator) => (
                <div key={collaborator.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{collaborator.username}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        collaborator.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                    </div>
                    <p className="text-sm text-text-secondary">{collaborator.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Invite New Collaborator */}
          <div>
            <h3 className="font-semibold mb-3">Invite Collaborator</h3>
            <form onSubmit={handleInvite} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Send Invitation</span>
              </button>
            </form>
          </div>

          {/* Shareable Link */}
          <div>
            <h3 className="font-semibold mb-3">Shareable Link</h3>
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  type="text"
                  value={shareableLink}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              <button
                onClick={copyShareableLink}
                className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Copy
              </button>
            </div>
            <p className="text-sm text-text-secondary mt-2">
              Anyone with this link can join the collaboration
            </p>
          </div>

          {/* Collaboration Settings */}
          <div>
            <h3 className="font-semibold mb-3">Settings</h3>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">Allow real-time editing</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">Enable version history</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Require approval for changes</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollaborationPanel