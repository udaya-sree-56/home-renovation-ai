import { useState } from 'react'

const DESIGN_STYLES = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean lines, minimal clutter, neutral colors',
    image: '/styles/modern.jpg'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Less is more, functional, serene spaces',
    image: '/styles/minimal.jpg'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'High-end materials, rich textures, elegant',
    image: '/styles/luxury.jpg'
  },
  {
    id: 'traditional',
    name: 'Traditional',
    description: 'Classic, timeless, warm and inviting',
    image: '/styles/traditional.jpg'
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Raw materials, exposed elements, urban feel',
    image: '/styles/industrial.jpg'
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Light woods, cozy textures, hygge vibes',
    image: '/styles/scandinavian.jpg'
  }
]

interface StyleSelectorProps {
  selectedStyle: string
  onStyleChange: (style: string) => void
}

export function StyleSelector({ selectedStyle, onStyleChange }: StyleSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Choose Your Style</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {DESIGN_STYLES.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style.id)}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              selectedStyle === style.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">{style.name}</h4>
              <p className="text-sm text-gray-600">{style.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}