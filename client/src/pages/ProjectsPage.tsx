import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Calendar, DollarSign } from 'lucide-react'
import { api } from '../services/api'

interface Project {
  _id: string
  name: string
  style: string
  roomType: string
  budget: {
    min: number
    max: number
    currency: string
  }
  costEstimate: {
    total: number
  }
  createdAt: string
  originalImage: string
}

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects')
      setProjects(response.data.data)
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Projects</h1>
          <p className="text-gray-600 mt-1">
            Manage and view your renovation projects
          </p>
        </div>
        <Link to="/" className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Plus className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No projects yet
          </h3>
          <p className="text-gray-600 mb-6">
            Start your first renovation project to see it here
          </p>
          <Link to="/" className="btn-primary">
            Create Your First Project
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project._id}
              to={`/project/${project._id}`}
              className="card p-0 hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="aspect-video bg-gray-200 relative">
                {project.originalImage && (
                  <img
                    src={`data:image/jpeg;base64,${project.originalImage}`}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded text-xs font-medium text-gray-700">
                  {project.style}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {project.roomType}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="h-4 w-4 mr-1" />
                    <span>
                      ${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                {project.costEstimate?.total && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm font-medium text-primary-600">
                      Estimated Cost: ${project.costEstimate.total.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}