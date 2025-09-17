import React, { useState } from 'react'
import { Play, Music, Users, Sparkles, ChevronRight } from 'lucide-react'
import { useUser } from '../context/UserContext'
import AIParamSlider from './AIParamSlider'

const LandingPage = ({ onPageChange }) => {
  const { login } = useUser()
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [formData, setFormData] = useState({ username: '', email: '' })
  const [aiParams, setAiParams] = useState({
    mood: 50,
    genre: 30,
    intensity: 70
  })

  const handleLogin = (e) => {
    e.preventDefault()
    if (formData.username && formData.email) {
      login({
        userId: Date.now().toString(),
        username: formData.username,
        email: formData.email,
        subscriptionTier: 'Free',
        creditsBalance: 10,
        createdAt: new Date().toISOString()
      })
      onPageChange('dashboard')
    }
  }

  const features = [
    {
      icon: Sparkles,
      title: 'AI Music Generation',
      description: 'Generate original melodies, beats, and harmonies with advanced AI models'
    },
    {
      icon: Music,
      title: 'Advanced Editing',
      description: 'Edit stems, apply style transfer, and control tempo with intelligent AI tools'
    },
    {
      icon: Users,
      title: 'Real-time Collaboration',
      description: 'Work together on projects with seamless multi-user editing capabilities'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-text-primary">
                Creatively AI-generated tracks over
                <span className="text-primary"> your entire music</span>
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed max-w-lg">
                Transform your musical ideas with AI-powered creation tools. Generate, edit, 
                and collaborate on tracks with advanced AI music technology in a way to create crisp.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowLoginForm(true)}
                className="bg-primary text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
              >
                <Play className="h-5 w-5" />
                <span>Get Started For Free</span>
              </button>
              <button className="border border-gray-300 text-text-primary px-8 py-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Feedback
              </button>
            </div>
          </div>

          {/* Right Column - AI Demo */}
          <div className="relative">
            <div className="glass-effect rounded-xl p-6 shadow-modal max-w-sm mx-auto lg:mx-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text-primary">Mood & Vibe</span>
                  <button className="text-xs text-text-secondary">×</button>
                </div>
                
                <AIParamSlider
                  label="Mood vs vibe"
                  value={aiParams.mood}
                  onChange={(value) => setAiParams({...aiParams, mood: value})}
                />

                <div className="space-y-2">
                  <span className="text-sm font-medium text-text-primary">Original Music</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                      <Music className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm text-text-primary">Nex-hop</span>
                  </div>
                  
                  <div className="text-xs text-text-secondary">
                    Awesome experimental / afrobeat
                  </div>
                  <div className="text-xs text-text-secondary">
                    Remix
                  </div>
                </div>

                <button className="w-full bg-accent text-white py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
                  Generate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Everything you need to create amazing music
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From AI generation to collaborative editing, we provide all the tools you need to bring your musical vision to life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full shadow-modal">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-text-primary mb-2">Get Started</h2>
              <p className="text-text-secondary">Create your account to start making music</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowLoginForm(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  Sign Up
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default LandingPage