import { useState } from 'react'

const BUDGET_RANGES = [
  { id: 'low', name: 'Budget-Friendly', min: 1000, max: 5000, description: 'DIY and affordable options' },
  { id: 'medium', name: 'Mid-Range', min: 5000, max: 15000, description: 'Quality materials and some professional help' },
  { id: 'high', name: 'Premium', min: 15000, max: 35000, description: 'High-end materials and professional installation' },
  { id: 'luxury', name: 'Luxury', min: 35000, max: 100000, description: 'Designer pieces and custom solutions' }
]

interface BudgetSelectorProps {
  budget: { min: number; max: number }
  onBudgetChange: (budget: { min: number; max: number }) => void
}

export function BudgetSelector({ budget, onBudgetChange }: BudgetSelectorProps) {
  const [customRange, setCustomRange] = useState(false)

  const handlePresetSelect = (range: typeof BUDGET_RANGES[0]) => {
    setCustomRange(false)
    onBudgetChange({ min: range.min, max: range.max })
  }

  const handleCustomChange = (field: 'min' | 'max', value: string) => {
    const numValue = parseInt(value) || 0
    onBudgetChange({
      ...budget,
      [field]: numValue
    })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Set Your Budget</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BUDGET_RANGES.map((range) => (
          <button
            key={range.id}
            onClick={() => handlePresetSelect(range)}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              !customRange && budget.min === range.min && budget.max === range.max
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">{range.name}</h4>
              <p className="text-lg font-semibold text-primary-600">
                ${range.min.toLocaleString()} - ${range.max.toLocaleString()}
              </p>
              <p className="text-sm text-gray-600">{range.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="border-t pt-4">
        <button
          onClick={() => setCustomRange(!customRange)}
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          {customRange ? 'Use preset ranges' : 'Set custom budget range'}
        </button>

        {customRange && (
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Minimum Budget
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">$</span>
                <input
                  type="number"
                  value={budget.min}
                  onChange={(e) => handleCustomChange('min', e.target.value)}
                  className="input-field pl-8"
                  placeholder="1,000"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Maximum Budget
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">$</span>
                <input
                  type="number"
                  value={budget.max}
                  onChange={(e) => handleCustomChange('max', e.target.value)}
                  className="input-field pl-8"
                  placeholder="10,000"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}