import React from 'react'

export default function AIParamSlider({ 
  label, 
  value, 
  min, 
  max, 
  onChange, 
  variant = 'default',
  step = 1 
}) {
  const getSliderColor = () => {
    switch (variant) {
      case 'tempo':
        return 'accent-primary'
      case 'intensity':
        return 'accent-accent'
      case 'key':
        return 'accent-purple-500'
      default:
        return 'accent-primary'
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-text-primary">
          {label}
        </label>
        <span className="text-sm font-mono text-text-secondary bg-gray-100 px-2 py-1 rounded">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-${variant}`}
        style={{
          background: `linear-gradient(to right, hsl(210, 90%, 50%) 0%, hsl(210, 90%, 50%) ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
        }}
      />
      <div className="flex justify-between text-xs text-text-secondary mt-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}