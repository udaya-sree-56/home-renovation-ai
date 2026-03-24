import { Home, BedDouble, UtensilsCrossed, Sofa, Bath, BookOpen, Dumbbell } from 'lucide-react'

export interface RoomDetails {
  roomType: string
  roomSize: string
  occupants: string
  colorPreference: string
  features: string[]
  existingItems: string[]
  specialRequests: string
}

const ROOM_TYPES = [
  { id: 'bedroom', label: 'Bedroom', icon: BedDouble, features: ['King/Queen Bed', 'Wardrobe', 'TV Unit', 'Study Desk', 'Dressing Table', 'Bedside Lamps', 'Wallpaper Accent Wall', 'Walk-in Closet'] },
  { id: 'living room', label: 'Living Room', icon: Sofa, features: ['Sofa Set', 'Coffee Table', 'TV Unit', 'Curtains', 'Wallpaper', 'Bookshelf', 'Accent Chairs', 'Center Rug'] },
  { id: 'kitchen', label: 'Kitchen', icon: UtensilsCrossed, features: ['Modular Cabinets', 'Island Counter', 'Open Shelves', 'Backsplash Tiles', 'Pendant Lights', 'Pantry Storage', 'Breakfast Bar', 'Appliance Nook'] },
  { id: 'bathroom', label: 'Bathroom', icon: Bath, features: ['Freestanding Tub', 'Walk-in Shower', 'Vanity Mirror', 'Storage Cabinets', 'Heated Floors', 'Towel Rack', 'Accent Tiles', 'Skylight'] },
  { id: 'home office', label: 'Home Office', icon: BookOpen, features: ['Standing Desk', 'Bookshelf Wall', 'Ergonomic Chair', 'Cable Management', 'Accent Lighting', 'Whiteboard Wall', 'Storage Ottoman', 'Plant Corner'] },
  { id: 'gym', label: 'Home Gym', icon: Dumbbell, features: ['Rubber Flooring', 'Mirror Wall', 'Equipment Storage', 'Pull-up Bar', 'Motivational Wall Art', 'Sound System', 'Ventilation', 'Water Station'] },
  { id: 'dining room', label: 'Dining Room', icon: Home, features: ['Dining Table', 'Chairs', 'Buffet Cabinet', 'Chandelier', 'Bar Cart', 'Wallpaper', 'Curtains', 'Display Cabinet'] },
  { id: 'kids room', label: "Kid's Room", icon: Home, features: ['Bunk Bed', 'Study Table', 'Toy Storage', 'Colorful Wallpaper', 'Play Area', 'Bookshelf', 'Wardrobe', 'Night Light'] },
]

const ROOM_SIZES = ['Small (< 100 sq ft)', 'Medium (100–200 sq ft)', 'Large (200–350 sq ft)', 'Extra Large (350+ sq ft)']

const COLOR_PREFERENCES = [
  { id: 'neutral', label: 'Neutral & Warm', colors: ['#F5F0EB', '#E8DDD0', '#C4A882'] },
  { id: 'cool', label: 'Cool & Calm', colors: ['#E8EEF4', '#B8CCE0', '#6B9AB8'] },
  { id: 'bold', label: 'Bold & Vibrant', colors: ['#2C3E50', '#E74C3C', '#F39C12'] },
  { id: 'earthy', label: 'Earthy & Natural', colors: ['#8B7355', '#6B8E6B', '#D4A853'] },
  { id: 'monochrome', label: 'Monochrome', colors: ['#1A1A1A', '#666666', '#F0F0F0'] },
  { id: 'pastel', label: 'Soft Pastels', colors: ['#FFD1DC', '#B5EAD7', '#C7CEEA'] },
]

interface Props {
  details: RoomDetails
  onChange: (details: RoomDetails) => void
}

export function RoomDetailsForm({ details, onChange }: Props) {
  const selectedRoom = ROOM_TYPES.find(r => r.id === details.roomType)

  const toggleFeature = (feature: string) => {
    const updated = details.features.includes(feature)
      ? details.features.filter(f => f !== feature)
      : [...details.features, feature]
    onChange({ ...details, features: updated })
  }

  return (
    <div className="space-y-8">
      {/* Room Type */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-3">What room are you designing?</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ROOM_TYPES.map(room => {
            const Icon = room.icon
            return (
              <button
                key={room.id}
                onClick={() => onChange({ ...details, roomType: room.id, features: [] })}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  details.roomType === room.id
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="text-sm font-medium">{room.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Room Size */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-3">Room size</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ROOM_SIZES.map(size => (
            <button
              key={size}
              onClick={() => onChange({ ...details, roomSize: size })}
              className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                details.roomSize === size
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Preference */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-3">Color palette preference</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {COLOR_PREFERENCES.map(cp => (
            <button
              key={cp.id}
              onClick={() => onChange({ ...details, colorPreference: cp.id })}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                details.colorPreference === cp.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex gap-1">
                {cp.colors.map(c => (
                  <div key={c} className="w-5 h-5 rounded-full border border-gray-200" style={{ backgroundColor: c }} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{cp.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Features to include */}
      {selectedRoom && (
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-1">What should the design include?</h3>
          <p className="text-sm text-gray-500 mb-3">Select all that apply</p>
          <div className="flex flex-wrap gap-2">
            {selectedRoom.features.map(feature => (
              <button
                key={feature}
                onClick={() => toggleFeature(feature)}
                className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                  details.features.includes(feature)
                    ? 'border-primary-500 bg-primary-500 text-white'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {feature}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Occupants */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-3">Who uses this room?</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['Single Adult', 'Couple', 'Family with Kids', 'Elderly'].map(o => (
            <button
              key={o}
              onClick={() => onChange({ ...details, occupants: o })}
              className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                details.occupants === o
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-2">Any special requests or notes?</h3>
        <textarea
          value={details.specialRequests}
          onChange={e => onChange({ ...details, specialRequests: e.target.value })}
          className="input-field resize-none h-20"
          placeholder="e.g. I want a reading nook, need extra storage, prefer no dark colors..."
        />
      </div>
    </div>
  )
}
