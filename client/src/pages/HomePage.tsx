import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RoomUpload } from '../components/RoomUpload/RoomUpload'
import { StyleSelector } from '../components/Design/StyleSelector'
import { BudgetSelector } from '../components/Budget/BudgetSelector'
import { RoomDetailsForm, RoomDetails } from '../components/RoomDetails/RoomDetailsForm'
import { Sparkles, ArrowRight, CheckCircle } from 'lucide-react'
import { api } from '../services/api'
import { generateRoomDesign } from '../services/imageGeneration'

const STEPS = [
  { num: 1, label: 'Upload' },
  { num: 2, label: 'Room Details' },
  { num: 3, label: 'Style' },
  { num: 4, label: 'Budget' },
  { num: 5, label: 'Generate' },
]

export function HomePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingStatus, setLoadingStatus] = useState('')

  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [style, setStyle] = useState('')
  const [budget, setBudget] = useState({ min: 5000, max: 15000 })
  const [projectName, setProjectName] = useState('')
  const [roomDetails, setRoomDetails] = useState<RoomDetails>({
    roomType: '',
    roomSize: '',
    occupants: '',
    colorPreference: '',
    features: [],
    existingItems: [],
    specialRequests: '',
  })

  const handleImageUpload = (file: File, preview: string) => {
    setImage(file)
    setImagePreview(preview)
    setStep(2)
  }

  const canProceedStep2 = roomDetails.roomType && roomDetails.roomSize && roomDetails.colorPreference
  const canProceedStep3 = !!style
  const canSubmit = !!projectName

  const handleSubmit = async () => {
    if (!image || !style || !projectName) return

    setIsLoading(true)
    try {
      setLoadingStatus('Uploading image...')
      const uploadFormData = new FormData()
      uploadFormData.append('image', image)
      const uploadResponse = await api.post('/upload', uploadFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      const { base64 } = uploadResponse.data.data

      setLoadingStatus('Analyzing room...')
      const analysisResponse = await api.post('/analysis', { imageBase64: base64 })
      const analysis = { ...analysisResponse.data.data, ...roomDetails }

      setLoadingStatus('Generating recommendations...')
      const recResponse = await api.post('/design/recommendations', {
        analysis,
        style,
        budget,
        region: 'US',
        roomDetails,
      })
      const recommendations = recResponse.data.data

      setLoadingStatus('Generating design image...')
      const generatedImage = await generateRoomDesign(style, roomDetails.roomType, budget, roomDetails)

      setLoadingStatus('Saving project...')
      const projectData = {
        name: projectName,
        originalImage: base64,
        generatedImages: [generatedImage],
        roomType: roomDetails.roomType,
        style,
        budget,
        analysis,
        recommendations,
        costEstimate: recommendations.costEstimate,
        roomDetails,
        region: 'US',
      }

      const projectResponse = await api.post('/projects', projectData)
      navigate(`/project/${projectResponse.data.data._id}`)
    } catch (error: any) {
      const message = error?.response?.data?.error?.message || error?.message || 'Unknown error'
      alert(`Failed to create project: ${message}`)
    } finally {
      setIsLoading(false)
      setLoadingStatus('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Transform Your Space with AI</h1>
        <p className="text-lg text-gray-500">Answer a few questions and get a professional room design with cost estimates</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s.num} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                step > s.num ? 'bg-green-500 text-white' :
                step === s.num ? 'bg-primary-600 text-white ring-4 ring-primary-100' :
                'bg-gray-200 text-gray-500'
              }`}>
                {step > s.num ? <CheckCircle className="h-5 w-5" /> : s.num}
              </div>
              <span className={`text-xs mt-1 font-medium ${step === s.num ? 'text-primary-600' : 'text-gray-400'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-12 h-1 mx-1 mb-4 rounded transition-all ${step > s.num ? 'bg-green-400' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="card p-8">
        {/* Step 1: Upload */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Upload Your Room Photo</h2>
              <p className="text-gray-500 mt-1">A clear photo helps us give you the most accurate design</p>
            </div>
            <RoomUpload onImageUpload={handleImageUpload} isLoading={isLoading} />
          </div>
        )}

        {/* Step 2: Room Details */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Tell Us About Your Room</h2>
              <p className="text-gray-500 mt-1">The more details you share, the better your design will be</p>
            </div>
            <RoomDetailsForm details={roomDetails} onChange={setRoomDetails} />
            <div className="flex justify-between pt-4 border-t">
              <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
              <button
                onClick={() => setStep(3)}
                disabled={!canProceedStep2}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Style */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Choose Your Design Style</h2>
              <p className="text-gray-500 mt-1">Pick the aesthetic that speaks to you</p>
            </div>
            <StyleSelector selectedStyle={style} onStyleChange={setStyle} />
            <div className="flex justify-between pt-4 border-t">
              <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
              <button
                onClick={() => setStep(4)}
                disabled={!canProceedStep3}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Budget */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Set Your Budget</h2>
              <p className="text-gray-500 mt-1">We'll tailor recommendations to fit your budget</p>
            </div>
            <BudgetSelector budget={budget} onBudgetChange={setBudget} />
            <div className="flex justify-between pt-4 border-t">
              <button onClick={() => setStep(3)} className="btn-secondary">Back</button>
              <button onClick={() => setStep(5)} className="btn-primary flex items-center gap-2">
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Review & Generate */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Review & Generate</h2>
              <p className="text-gray-500 mt-1">Give your project a name and we'll create your design</p>
            </div>

            {/* Preview summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {imagePreview && (
                <div className="md:col-span-2">
                  <img src={imagePreview} alt="Your room" className="w-full h-48 object-cover rounded-xl" />
                </div>
              )}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Room</p>
                <p className="font-semibold text-gray-900 capitalize">{roomDetails.roomType || '—'}</p>
                <p className="text-sm text-gray-500">{roomDetails.roomSize}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Style</p>
                <p className="font-semibold text-gray-900 capitalize">{style || '—'}</p>
                <p className="text-sm text-gray-500 capitalize">{roomDetails.colorPreference} palette</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Budget</p>
                <p className="font-semibold text-gray-900">${budget.min.toLocaleString()} – ${budget.max.toLocaleString()}</p>
                <p className="text-sm text-gray-500">{roomDetails.occupants}</p>
              </div>
              {roomDetails.features.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Includes</p>
                  <div className="flex flex-wrap gap-1">
                    {roomDetails.features.slice(0, 4).map(f => (
                      <span key={f} className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">{f}</span>
                    ))}
                    {roomDetails.features.length > 4 && (
                      <span className="text-xs text-gray-400">+{roomDetails.features.length - 4} more</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={e => setProjectName(e.target.value)}
                className="input-field text-lg"
                placeholder={`e.g. My ${roomDetails.roomType || 'Room'} Makeover`}
              />
            </div>

            <div className="flex justify-between pt-4 border-t">
              <button onClick={() => setStep(4)} className="btn-secondary" disabled={isLoading}>Back</button>
              <button
                onClick={handleSubmit}
                disabled={!canSubmit || isLoading}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 px-6"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    <span>{loadingStatus || 'Generating...'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate My Design</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
