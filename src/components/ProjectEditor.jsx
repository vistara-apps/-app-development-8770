import React, { useState } from 'react'
import { Play, Pause, Download, Share2, Users, Waveform, Settings, Sparkles } from 'lucide-react'
import { useProject } from '../context/ProjectContext'
import CollaborationPanel from './CollaborationPanel'
import AIParamSlider from './AIParamSlider'

const ProjectEditor = ({ project, onPageChange }) => {
  const { updateProject } = useProject()
  const [isPlaying, setIsPlaying] = useState(false)
  const [showCollaboration, setShowCollaboration] = useState(false)
  const [showAIPanel, setShowAIPanel] = useState(false)
  const [aiParams, setAiParams] = useState({
    tempo: 120,
    key: 60,
    intensity: 70,
    mood: 50
  })

  const tracks = project?.tracks || [
    {
      id: '1',
      name: 'Main Melody',
      type: 'AI Generated',
      duration: '2:34',
      waveform: Array.from({length: 50}, () => Math.random() * 100)
    },
    {
      id: '2',
      name: 'Bass Line',
      type: 'Uploaded',
      duration: '2:34',
      waveform: Array.from({length: 50}, () => Math.random() * 80)
    }
  ]

  const handleGenerateTrack = () => {
    // Simulate AI generation
    const newTrack = {
      id: Date.now().toString(),
      name: `AI Track ${tracks.length + 1}`,
      type: 'AI Generated',
      duration: '2:34',
      waveform: Array.from({length: 50}, () => Math.random() * 100)
    }
    
    // In a real app, this would update the project with the new track
    console.log('Generated new track:', newTrack)
  }

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-4">No Project Selected</h2>
          <button
            onClick={() => onPageChange('dashboard')}
            className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onPageChange('dashboard')}
              className="text-gray-400 hover:text-white"
            >
              ← Back
            </button>
            <h1 className="text-xl font-bold">{project.projectName}</h1>
            <span className="text-sm text-gray-400">
              {project.collaborators?.length || 0} collaborators
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAIPanel(true)}
              className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI Generate</span>
            </button>
            <button
              onClick={() => setShowCollaboration(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Users className="h-4 w-4" />
              <span>Collaborate</span>
            </button>
            <button className="bg-gray-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-600 transition-colors flex items-center space-x-2">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Editor */}
      <div className="flex-1 flex">
        {/* Track List */}
        <div className="w-80 bg-gray-800 border-r border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Tracks</h2>
            <button
              onClick={handleGenerateTrack}
              className="bg-accent text-white px-3 py-1.5 rounded text-sm hover:bg-green-600 transition-colors"
            >
              + Add
            </button>
          </div>
          
          <div className="space-y-3">
            {tracks.map((track) => (
              <div key={track.id} className="bg-gray-700 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{track.name}</span>
                  <span className="text-xs text-gray-400">{track.duration}</span>
                </div>
                <div className="text-xs text-gray-400 mb-2">{track.type}</div>
                <div className="flex items-center space-x-2">
                  <button className="text-accent hover:text-green-400">
                    <Play className="h-4 w-4" />
                  </button>
                  <div className="flex-1 h-8 bg-gray-600 rounded flex items-end space-x-0.5 px-1">
                    {track.waveform.slice(0, 20).map((height, i) => (
                      <div
                        key={i}
                        className="bg-accent flex-1 rounded-sm"
                        style={{ height: `${height / 4}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="flex-1 bg-gray-900 p-4">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-accent text-white p-3 rounded-full hover:bg-green-600 transition-colors"
                >
                  {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                </button>
                <span className="text-lg font-mono">00:00 / 02:34</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm">BPM: {aiParams.tempo}</span>
                <span className="text-sm">Key: C</span>
              </div>
            </div>

            {/* Timeline Grid */}
            <div className="bg-gray-800 rounded-lg p-4 h-96">
              <div className="grid grid-cols-16 gap-px h-full">
                {Array.from({length: 16}, (_, i) => (
                  <div key={i} className="bg-gray-700 rounded-sm opacity-20" />
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
              <Download className="h-4 w-4" />
            </button>
            <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Generation Panel */}
      {showAIPanel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full shadow-modal text-text-primary">
            <h2 className="text-2xl font-bold mb-6">AI Music Generation</h2>
            
            <div className="space-y-6">
              <AIParamSlider
                label="Tempo"
                value={aiParams.tempo}
                onChange={(value) => setAiParams({...aiParams, tempo: value})}
                min={60}
                max={200}
                unit="BPM"
              />
              
              <AIParamSlider
                label="Key"
                value={aiParams.key}
                onChange={(value) => setAiParams({...aiParams, key: value})}
                min={0}
                max={127}
                unit="MIDI"
              />
              
              <AIParamSlider
                label="Intensity"
                value={aiParams.intensity}
                onChange={(value) => setAiParams({...aiParams, intensity: value})}
              />

              <div>
                <label className="block text-sm font-medium mb-2">Genre</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option>Electronic</option>
                  <option>Hip Hop</option>
                  <option>Jazz</option>
                  <option>Classical</option>
                  <option>Rock</option>
                </select>
              </div>
            </div>

            <div className="flex space-x-3 pt-6">
              <button
                onClick={() => setShowAIPanel(false)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleGenerateTrack()
                  setShowAIPanel(false)
                }}
                className="flex-1 bg-accent text-white px-4 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
              >
                Generate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collaboration Panel */}
      {showCollaboration && (
        <CollaborationPanel 
          project={project}
          onClose={() => setShowCollaboration(false)}
        />
      )}
    </div>
  )
}

export default ProjectEditor