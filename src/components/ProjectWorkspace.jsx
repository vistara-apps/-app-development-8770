import React, { useState } from 'react'
import { ArrowLeft, Play, Pause, Plus, Users, Download, Share2, Settings } from 'lucide-react'
import TrackCard from './TrackCard'
import AIGenerationPanel from './AIGenerationPanel'
import CollaborationPanel from './CollaborationPanel'

export default function ProjectWorkspace({ project }) {
  const [activePanel, setActivePanel] = useState('tracks')
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedTrack, setSelectedTrack] = useState(null)

  const panels = [
    { id: 'tracks', label: 'Tracks', count: project.tracks?.length || 0 },
    { id: 'ai-generate', label: 'AI Generate' },
    { id: 'collaborate', label: 'Collaborate', count: project.collaborators?.length || 1 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-text-secondary" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{project.projectName}</h1>
            <p className="text-text-secondary capitalize">
              {project.genre} • {project.mood} • Updated {new Date(project.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200">
        {panels.map((panel) => (
          <button
            key={panel.id}
            onClick={() => setActivePanel(panel.id)}
            className={`px-4 py-2 rounded-t-lg font-medium transition-colors duration-200 flex items-center space-x-2 ${
              activePanel === panel.id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
            }`}
          >
            <span>{panel.label}</span>
            {panel.count !== undefined && (
              <span className={`px-2 py-1 rounded-full text-xs ${
                activePanel === panel.id ? 'bg-white/20' : 'bg-gray-200'
              }`}>
                {panel.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="min-h-[500px]">
        {activePanel === 'tracks' && (
          <TracksPanel 
            project={project} 
            selectedTrack={selectedTrack}
            onTrackSelect={setSelectedTrack}
          />
        )}
        {activePanel === 'ai-generate' && (
          <AIGenerationPanel project={project} />
        )}
        {activePanel === 'collaborate' && (
          <CollaborationPanel project={project} />
        )}
      </div>
    </div>
  )
}

function TracksPanel({ project, selectedTrack, onTrackSelect }) {
  const tracks = project.tracks || []

  if (tracks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Plus className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-text-primary mb-2">No tracks yet</h3>
        <p className="text-text-secondary mb-6">Generate your first AI track or upload audio files</p>
        <button className="btn-primary">Generate AI Track</button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text-primary">Project Tracks</h2>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Track</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tracks.map((track) => (
          <TrackCard
            key={track.trackId}
            track={track}
            isSelected={selectedTrack?.trackId === track.trackId}
            onSelect={() => onTrackSelect(track)}
          />
        ))}
      </div>
    </div>
  )
}