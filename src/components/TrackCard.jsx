import React, { useState } from 'react'
import { Play, Pause, Download, Heart, Share2, Music } from 'lucide-react'

const TrackCard = ({ track, variant = 'playable' }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const handlePlay = () => {
    setIsPlaying(!isPlaying)
    // In a real app, this would control audio playback
  }

  if (variant === 'licenseable') {
    return (
      <div className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePlay}
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <div>
                <h3 className="font-medium text-text-primary">{track.name}</h3>
                <p className="text-sm text-text-secondary">{track.genre}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-semibold text-text-primary">{track.price}</p>
              <p className="text-sm text-text-secondary">{track.duration}</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-1 rounded ${isLiked ? 'text-red-500' : 'text-text-secondary hover:text-red-500'} transition-colors`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <button className="p-1 text-text-secondary hover:text-text-primary transition-colors">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
            
            <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
              License
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow">
      <div className="flex items-center space-x-3">
        <button
          onClick={handlePlay}
          className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        
        <div className="flex-1">
          <h3 className="font-medium text-text-primary">{track.name}</h3>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <span>{track.duration}</span>
            {track.generatedByAI && (
              <>
                <span>•</span>
                <span className="text-accent">AI Generated</span>
              </>
            )}
            {track.genre && (
              <>
                <span>•</span>
                <span>{track.genre}</span>
              </>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Download className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded ${isLiked ? 'text-red-500' : 'text-text-secondary hover:text-red-500'} transition-colors`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TrackCard