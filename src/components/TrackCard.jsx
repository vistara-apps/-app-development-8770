import React, { useState } from 'react'
import { Play, Pause, MoreHorizontal, Waveform, Robot } from 'lucide-react'

export default function TrackCard({ track, isSelected, onSelect, variant = 'playable' }) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayToggle = (e) => {
    e.stopPropagation()
    setIsPlaying(!isPlaying)
  }

  return (
    <div
      onClick={onSelect}
      className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {track.generatedByAI && (
            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
              <Robot className="w-3 h-3 text-white" />
            </div>
          )}
          <h3 className="font-medium text-text-primary truncate">{track.trackName}</h3>
        </div>
        <button
          onClick={(e) => e.stopPropagation()}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <MoreHorizontal className="w-4 h-4 text-text-secondary" />
        </button>
      </div>

      {/* Waveform Visualization */}
      <div className="h-12 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
        <Waveform className="w-8 h-8 text-gray-400" />
      </div>

      {/* Track Info */}
      <div className="space-y-2 mb-4">
        {track.metadata?.duration && (
          <p className="text-xs text-text-secondary">
            Duration: {track.metadata.duration}
          </p>
        )}
        {track.metadata?.key && (
          <p className="text-xs text-text-secondary">
            Key: {track.metadata.key}
          </p>
        )}
        {track.metadata?.bpm && (
          <p className="text-xs text-text-secondary">
            BPM: {track.metadata.bpm}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handlePlayToggle}
          className="flex-1 bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-1"
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>

        {variant === 'licenseable' && (
          <button className="btn-secondary text-sm py-2">
            License
          </button>
        )}
      </div>

      {/* Stems indicator */}
      {track.stemUrls && track.stemUrls.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-text-secondary">
            {track.stemUrls.length} stems available
          </p>
        </div>
      )}
    </div>
  )
}