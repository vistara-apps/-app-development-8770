import React from 'react'

const AIParamSlider = ({ 
  label, 
  value, 
  onChange, 
  min = 0, 
  max = 100, 
  step = 1, 
  unit = '', 
  variant = 'tempo' 
}) => {
  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-primary">{label}</label>
        <span className="text-sm text-text-secondary">
          {value}{unit && ` ${unit}`}
        </span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`
          }}
        />
        <div 
          className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-primary border-2 border-white rounded-full shadow-sm pointer-events-none"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
      
      {/* Preset markers for specific variants */}
      {variant === 'tempo' && (
        <div className="flex justify-between text-xs text-text-secondary">
          <span>Slow</span>
          <span>Medium</span>
          <span>Fast</span>
        </div>
      )}
      
      {variant === 'intensity' && (
        <div className="flex justify-between text-xs text-text-secondary">
          <span>Calm</span>
          <span>Moderate</span>
          <span>Intense</span>
        </div>
      )}
      
      {variant === 'key' && (
        <div className="flex justify-between text-xs text-text-secondary">
          <span>Low</span>
          <span>Mid</span>
          <span>High</span>
        </div>
      )}
    </div>
  )
}

export default AIParamSlider