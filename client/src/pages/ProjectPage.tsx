import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Download, Share2, Edit3, Sparkles } from 'lucide-react'
import { api } from '../services/api'
import { exportToPDF, shareProject } from '../utils/exportUtils'

interface Project {
  _id: string
  name: string
  originalImage: string
  generatedImages: string[]
  style: string
  roomType: string
  budget: { min: number; max: number; currency: string }
  analysis: {
    roomType: string
    currentStyle?: string
    lighting?: string
    spaceSize?: string
    features?: string[]
    dimensions?: { length: number; width: number; height: number }
    floorType?: string
    wallColor?: string
    issues?: string[]
    suggestions?: string[]
  }
  roomDetails?: {
    roomType: string
    roomSize: string
    occupants: string
    colorPreference: string
    features: string[]
    specialRequests: string
  }
  recommendations: {
    items: Array<{
      category: string
      item: string
      description: string
      estimatedCost: number
      priority: string
      retailer: string
      productUrl?: string
    }>
    costEstimate: {
      total: number
      breakdown: { furniture: number; decor: number; lighting: number; flooring: number; paint: number; labor: number }
    }
  }
  createdAt: string
}

function GeneratedImage({ src }: { src: string }) {
  const [errored, setErrored] = useState(false)
  const url = src.startsWith('http') ? src : `data:image/jpeg;base64,${src}`

  if (errored) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 text-primary-400">
        <Sparkles className="h-10 w-10 mb-2" />
        <p className="text-sm font-medium">Design Preview</p>
        <p className="text-xs mt-1 opacity-70">Image loading...</p>
      </div>
    )
  }

  return (
    <img
      src={url}
      alt="AI Generated Design"
      className="w-full h-full object-cover"
      onError={() => setErrored(true)}
    />
  )
}

export function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    if (id) {
      fetchProject(id)
    }
  }, [id])

  const fetchProject = async (projectId: string) => {
    try {
      const response = await api.get(`/projects/${projectId}`)
      setProject(response.data.data)
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleExportPDF = async () => {
    if (!project) return
    
    setIsExporting(true)
    try {
      await exportToPDF('project-content', `${project.name}-report.pdf`)
    } catch (error) {
      alert('Failed to export PDF. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const handleShare = async () => {
    if (!project) return
    
    try {
      await shareProject(project)
    } catch (error) {
      console.error('Error sharing project:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h2>
        <p className="text-gray-600">The project you're looking for doesn't exist.</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{project.roomType}</span>
            <span>•</span>
            <span>{project.style}</span>
            <span>•</span>
            <span>{new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleShare}
            className="btn-secondary flex items-center space-x-2"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
          </button>
        </div>
      </div>

      <div id="project-content" className="space-y-8">
        {/* Images Section */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Before & After</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Original Room</h3>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                {project.originalImage && (
                  <img
                    src={`data:image/jpeg;base64,${project.originalImage}`}
                    alt="Original room"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">AI Generated Design</h3>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                {project.generatedImages && project.generatedImages.length > 0 ? (
                  <GeneratedImage src={project.generatedImages[0]} />
                ) : (
                  <p className="text-gray-500 text-sm">No generated image available</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Room Details */}
        {project.roomDetails && (
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Room Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Room Type</p>
                <p className="font-semibold text-gray-900 capitalize mt-1">{project.roomDetails.roomType}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Size</p>
                <p className="font-semibold text-gray-900 mt-1">{project.roomDetails.roomSize}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Occupants</p>
                <p className="font-semibold text-gray-900 mt-1">{project.roomDetails.occupants}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Color Palette</p>
                <p className="font-semibold text-gray-900 capitalize mt-1">{project.roomDetails.colorPreference}</p>
              </div>
            </div>
            {project.roomDetails.features?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Design Includes</p>
                <div className="flex flex-wrap gap-2">
                  {project.roomDetails.features.map((f, i) => (
                    <span key={i} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">{f}</span>
                  ))}
                </div>
              </div>
            )}
            {project.roomDetails.specialRequests && (
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                <p className="text-xs font-semibold text-yellow-700 uppercase tracking-wide mb-1">Special Requests</p>
                <p className="text-sm text-yellow-800">{project.roomDetails.specialRequests}</p>
              </div>
            )}
          </div>
        )}

        {/* Analysis Section */}
        {project.analysis && (
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Room Analysis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Room Type</p>
                <p className="text-gray-900 font-medium">{project.analysis.roomType || '—'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Floor Type</p>
                <p className="text-gray-900 font-medium">{project.analysis.floorType || project.analysis.currentStyle || '—'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Wall Color</p>
                <p className="text-gray-900 font-medium">{project.analysis.wallColor || project.analysis.lighting || '—'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Lighting</p>
                <p className="text-gray-900 font-medium">
                  {typeof project.analysis.lighting === 'object'
                    ? (project.analysis.lighting as any)?.quality || '—'
                    : project.analysis.lighting || project.analysis.spaceSize || '—'}
                </p>
              </div>
            </div>

            {project.analysis.issues && project.analysis.issues.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-500 mb-2">Issues Identified</p>
                <div className="flex flex-wrap gap-2">
                  {project.analysis.issues.map((issue, i) => (
                    <span key={i} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm">{issue}</span>
                  ))}
                </div>
              </div>
            )}

            {project.analysis.suggestions && project.analysis.suggestions.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-500 mb-2">Suggestions</p>
                <div className="flex flex-wrap gap-2">
                  {project.analysis.suggestions.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {project.analysis.features && project.analysis.features.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-500 mb-2">Key Features</p>
                <div className="flex flex-wrap gap-2">
                  {project.analysis.features.map((f, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{f}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Budget & Cost Estimate */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.budget && (
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Budget</h2>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-600">
                  ${project.budget.min?.toLocaleString()} - ${project.budget.max?.toLocaleString()}
                </p>
                <p className="text-gray-600 mt-1">Target Budget Range</p>
              </div>
            </div>
          )}

          {project.recommendations?.costEstimate && (
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Cost Estimate</h2>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">
                  ${project.recommendations.costEstimate.total?.toLocaleString()}
                </p>
                <p className="text-gray-600 mt-1">Estimated Total Cost</p>
              </div>
            </div>
          )}
        </div>

        {/* Recommendations */}
        {project.recommendations?.items && project.recommendations.items.length > 0 && (
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recommendations</h2>
            <div className="space-y-4">
              {project.recommendations.items.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium text-gray-900">{item.item}</h3>
                      <p className="text-sm text-gray-600">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        ${item.estimatedCost.toLocaleString()}
                      </p>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        item.priority === 'High' 
                          ? 'bg-red-100 text-red-800'
                          : item.priority === 'Medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {item.priority} Priority
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Available at: {item.retailer}
                    </span>
                    {item.productUrl && (
                      <a
                        href={item.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        View Product →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cost Breakdown */}
        {project.recommendations?.costEstimate?.breakdown && (
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Cost Breakdown</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(project.recommendations.costEstimate.breakdown).map(([category, cost]) => (
                <div key={category} className="text-center">
                  <p className="text-lg font-semibold text-gray-900">
                    ${(cost as number).toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600 capitalize">{category}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}