import React, { useState } from 'react'
import { Sparkles, Wand2, Music, Sliders } from 'lucide-react'
import { useProjects } from '../contexts/ProjectContext'
import { useAuth } from '../contexts/AuthContext'
import AIParamSlider from './AIParamSlider'

export default function AIGenerationPanel({ project }) {
  const { addTrackToProject } = useProjects()
  const { updateCredits } = useAuth()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationType, setGenerationType] = useState('melody')
  const [parameters, setParameters] = useState({
    tempo: 120,
    key: 'C',
    intensity: 50,
    style: project.genre || 'electronic',
    mood: project.mood || 'energetic',
    length: 30
  })

  const generationTypes = [
    { id: 'melody', label: 'Melody', icon: Music, cost: 10 },
    { id: 'beat', label: 'Beat', icon: Wand2, cost: 8 },
    { id: 'harmony', label: 'Harmony', icon: Sparkles, cost: 12 },
    { id: 'vocal', label: 'Vocal Synth', icon: Music, cost: 15 },
  ]

  const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
  const styles = ['electronic', 'pop', 'rock', 'hip-hop', 'jazz', 'classical', 'ambient']
  const moods = ['energetic', 'calm', 'happy', 'melancholic', 'aggressive', 'romantic']

  const handleGenerate = async () => {
    const selectedType = generationTypes.find(t => t.id === generationType)
    setIsGenerating(true)

    try {
      // Simulate AI generation with delay
      await new Promise(resolve => setTimeout(resolve, 3000))

      // Create mock track data
      const newTrack = {
        name: `AI ${selectedType.label} ${Date.now()}`,
        audioFileUrl: '/mock-audio.mp3',
        generatedByAI: true,
        metadata: {
          duration: `${parameters.length}s`,
          key: parameters.key,
          bpm: parameters.tempo,
          style: parameters.style,
          mood: parameters.mood,
          type: generationType
        }
      }

      await addTrackToProject(project.projectId, newTrack)
      updateCredits(-selectedType.cost)
      
    } catch (error) {
      console.error('Generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const updateParameter = (key, value) => {
    setParameters(prev => ({ ...prev, [key]: value }))
  }

  const selectedType = generationTypes.find(t => t.id === generationType)

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-bold text-text-primary">AI Music Generation</h2>
      </div>

      {/* Generation Type Selection */}
      <div>
        <h3 className="text-sm font-medium text-text-primary mb-3">What would you like to generate?</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {generationTypes.map((type) => {
            const Icon = type.icon
            return (
              <button
                key={type.id}
                onClick={() => setGenerationType(type.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  generationType === type.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${
                  generationType === type.id ? 'text-primary' : 'text-text-secondary'
                }`} />
                <div className="text-sm font-medium text-text-primary">{type.label}</div>
                <div className="text-xs text-text-secondary">{type.cost} credits</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Parameters */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Sliders className="w-5 h-5 text-text-secondary" />
          <h3 className="font-medium text-text-primary">Generation Parameters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <AIParamSlider
              label="Tempo (BPM)"
              value={parameters.tempo}
              min={60}
              max={200}
              onChange={(value) => updateParameter('tempo', value)}
              variant="tempo"
            />
            
            <AIParamSlider
              label="Intensity"
              value={parameters.intensity}
              min={0}
              max={100}
              onChange={(value) => updateParameter('intensity', value)}
              variant="intensity"
            />

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Length (seconds)
              </label>
              <select
                value={parameters.length}
                onChange={(e) => updateParameter('length', parseInt(e.target.value))}
                className="input-field"
              >
                <option value={15}>15 seconds</option>
                <option value={30}>30 seconds</option>
                <option value={60}>1 minute</option>
                <option value={120}>2 minutes</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Musical Key
              </label>
              <select
                value={parameters.key}
                onChange={(e) => updateParameter('key', e.target.value)}
                className="input-field"
              >
                {keys.map(key => (
                  <option key={key} value={key}>{key}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Style
              </label>
              <select
                value={parameters.style}
                onChange={(e) => updateParameter('style', e.target.value)}
                className="input-field"
              >
                {styles.map(style => (
                  <option key={style} value={style} className="capitalize">{style}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Mood
              </label>
              <select
                value={parameters.mood}
                onChange={(e) => updateParameter('mood', e.target.value)}
                className="input-field"
              >
                {moods.map(mood => (
                  <option key={mood} value={mood} className="capitalize">{mood}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div>
          <p className="font-medium text-text-primary">
            Generate AI {selectedType?.label}
          </p>
          <p className="text-sm text-text-secondary">
            Cost: {selectedType?.cost} credits
          </p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}