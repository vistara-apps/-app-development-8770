import React, { useState } from 'react'
import { Search, Filter, Play, Download, Heart, Star } from 'lucide-react'
import TrackCard from './TrackCard'

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState({
    genre: '',
    mood: '',
    priceRange: '',
    license: ''
  })

  const mockTracks = [
    {
      trackId: 'market_1',
      trackName: 'Sunset Vibes',
      audioFileUrl: '/mock-audio.mp3',
      generatedByAI: true,
      metadata: {
        duration: '2:30',
        key: 'C Major',
        bpm: 128,
        genre: 'electronic',
        mood: 'uplifting',
        artist: 'AI Studio',
        price: '$25',
        downloads: 142,
        rating: 4.8
      }
    },
    {
      trackId: 'market_2',
      trackName: 'Urban Dreams',
      audioFileUrl: '/mock-audio.mp3',
      generatedByAI: false,
      metadata: {
        duration: '3:15',
        key: 'A Minor',
        bpm: 95,
        genre: 'hip-hop',
        mood: 'chill',
        artist: 'BeatMaker Pro',
        price: '$35',
        downloads: 89,
        rating: 4.6
      }
    },
    {
      trackId: 'market_3',
      trackName: 'Cosmic Journey',
      audioFileUrl: '/mock-audio.mp3',
      generatedByAI: true,
      metadata: {
        duration: '4:00',
        key: 'F# Minor',
        bpm: 110,
        genre: 'ambient',
        mood: 'mysterious',
        artist: 'Sonic AI',
        price: '$40',
        downloads: 234,
        rating: 4.9
      }
    }
  ]

  const genres = ['electronic', 'hip-hop', 'ambient', 'pop', 'rock', 'jazz']
  const moods = ['uplifting', 'chill', 'mysterious', 'energetic', 'calm', 'happy']
  const priceRanges = ['Free', '$1-$25', '$26-$50', '$51-$100', '$100+']
  const licenseTypes = ['Standard', 'Extended', 'Exclusive']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Music Marketplace</h1>
        <p className="text-text-secondary">Discover and license high-quality AI-generated and original music</p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracks, artists, or keywords..."
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedFilters.genre}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, genre: e.target.value }))}
              className="input-field min-w-[120px]"
            >
              <option value="">All Genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre} className="capitalize">{genre}</option>
              ))}
            </select>

            <select
              value={selectedFilters.mood}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, mood: e.target.value }))}
              className="input-field min-w-[120px]"
            >
              <option value="">All Moods</option>
              {moods.map(mood => (
                <option key={mood} value={mood} className="capitalize">{mood}</option>
              ))}
            </select>

            <select
              value={selectedFilters.priceRange}
              onChange={(e) => setSelectedFilters(prev => ({ ...prev, priceRange: e.target.value }))}
              className="input-field min-w-[120px]"
            >
              <option value="">Any Price</option>
              {priceRanges.map(range => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>

            <button className="btn-secondary flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Featured Tracks ({mockTracks.length})
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">Sort by:</span>
            <select className="text-sm border border-gray-200 rounded px-2 py-1">
              <option>Most Popular</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTracks.map((track) => (
            <MarketplaceTrackCard key={track.trackId} track={track} />
          ))}
        </div>
      </div>
    </div>
  )
}

function MarketplaceTrackCard({ track }) {
  const [isLiked, setIsLiked] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="card hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-1">{track.trackName}</h3>
          <p className="text-sm text-text-secondary">by {track.metadata.artist}</p>
        </div>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'text-red-500 fill-current' : 'text-text-secondary'}`} />
        </button>
      </div>

      {/* Track Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary capitalize">{track.metadata.genre}</span>
          <span className="text-text-secondary capitalize">{track.metadata.mood}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">{track.metadata.duration} • {track.metadata.bpm} BPM</span>
          <span className="text-text-secondary">{track.metadata.key}</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-sm text-text-secondary">{track.metadata.rating}</span>
          </div>
          <span className="text-xs text-text-secondary">•</span>
          <span className="text-xs text-text-secondary">{track.metadata.downloads} downloads</span>
        </div>
      </div>

      {/* Price and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="text-lg font-bold text-primary">{track.metadata.price}</div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Play className="w-4 h-4 text-text-primary" />
          </button>
          <button className="btn-primary text-sm px-4 py-2 flex items-center space-x-1">
            <Download className="w-3 h-3" />
            <span>License</span>
          </button>
        </div>
      </div>
    </div>
  )
}