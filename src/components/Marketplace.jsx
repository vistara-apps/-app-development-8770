import React, { useState } from 'react'
import { Search, Filter, Play, Download, Heart, Star } from 'lucide-react'
import TrackCard from './TrackCard'

const Marketplace = ({ onPageChange }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')
  const [selectedLicense, setSelectedLicense] = useState('all')

  const genres = ['all', 'electronic', 'hip-hop', 'jazz', 'classical', 'rock', 'ambient']
  const licenseTypes = ['all', 'standard', 'premium', 'exclusive']

  const tracks = [
    {
      id: '1',
      name: 'Cosmic Journey',
      artist: 'AI Studio',
      genre: 'Electronic',
      duration: '3:45',
      price: '$15',
      rating: 4.8,
      downloads: 1240,
      generatedByAI: true,
      licenseType: 'standard',
      tags: ['upbeat', 'synthwave', 'energetic'],
      previewUrl: '#'
    },
    {
      id: '2',
      name: 'Urban Vibes',
      artist: 'BeatMaker Pro',
      genre: 'Hip Hop',
      duration: '2:58',
      price: '$25',
      rating: 4.9,
      downloads: 890,
      generatedByAI: false,
      licenseType: 'premium',
      tags: ['chill', 'lo-fi', 'urban'],
      previewUrl: '#'
    },
    {
      id: '3',
      name: 'Peaceful Dawn',
      artist: 'AI Composer',
      genre: 'Ambient',
      duration: '4:12',
      price: '$12',
      rating: 4.7,
      downloads: 567,
      generatedByAI: true,
      licenseType: 'standard',
      tags: ['relaxing', 'meditation', 'nature'],
      previewUrl: '#'
    },
    {
      id: '4',
      name: 'Jazz Fusion Flow',
      artist: 'Neural Jazz',
      genre: 'Jazz',
      duration: '5:23',
      price: '$35',
      rating: 4.9,
      downloads: 432,
      generatedByAI: true,
      licenseType: 'exclusive',
      tags: ['complex', 'improvisation', 'sophisticated'],
      previewUrl: '#'
    }
  ]

  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesGenre = selectedGenre === 'all' || 
                        track.genre.toLowerCase() === selectedGenre.toLowerCase()
    
    const matchesLicense = selectedLicense === 'all' || 
                          track.licenseType === selectedLicense
    
    return matchesSearch && matchesGenre && matchesLicense
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Music Marketplace</h1>
        <p className="text-text-secondary">
          Discover and license high-quality music for your projects
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-surface rounded-lg p-6 shadow-card mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search tracks, artists, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Genre Filter */}
          <div className="lg:w-48">
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>
                  {genre === 'all' ? 'All Genres' : genre.charAt(0).toUpperCase() + genre.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* License Filter */}
          <div className="lg:w-48">
            <select
              value={selectedLicense}
              onChange={(e) => setSelectedLicense(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {licenseTypes.map(license => (
                <option key={license} value={license}>
                  {license === 'all' ? 'All Licenses' : license.charAt(0).toUpperCase() + license.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-6">
        <p className="text-text-secondary">
          Showing {filteredTracks.length} of {tracks.length} tracks
        </p>
      </div>

      {/* Track Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTracks.map((track) => (
          <div key={track.id} className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary mb-1">{track.name}</h3>
                  <p className="text-sm text-text-secondary">{track.artist}</p>
                </div>
                <button className="text-text-secondary hover:text-red-500 transition-colors">
                  <Heart className="h-5 w-5" />
                </button>
              </div>

              {/* Genre and AI Badge */}
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-2 py-1 bg-gray-100 text-xs rounded-full text-text-secondary">
                  {track.genre}
                </span>
                {track.generatedByAI && (
                  <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                    AI Generated
                  </span>
                )}
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                  {track.licenseType}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {track.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-50 text-xs rounded text-text-secondary">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span>{track.rating}</span>
                </div>
                <span>{track.duration}</span>
                <span>{track.downloads} downloads</span>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <button className="flex items-center space-x-2 text-primary hover:text-blue-600 transition-colors">
                  <Play className="h-4 w-4" />
                  <span className="text-sm">Preview</span>
                </button>
                
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-text-primary">{track.price}</span>
                  <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                    License
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTracks.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎵</div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No tracks found</h3>
          <p className="text-text-secondary">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  )
}

export default Marketplace