import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image as ImageIcon, X } from 'lucide-react'

interface RoomUploadProps {
  onImageUpload: (file: File, preview: string) => void
  isLoading?: boolean
}

export function RoomUpload({ onImageUpload, isLoading }: RoomUploadProps) {
  const [preview, setPreview] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setPreview(result)
        onImageUpload(file, result)
      }
      reader.readAsDataURL(file)
    }
  }, [onImageUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    disabled: isLoading
  })

  const clearImage = () => {
    setPreview(null)
  }

  if (preview) {
    return (
      <div className="relative">
        <img
          src={preview}
          alt="Room preview"
          className="w-full h-64 object-cover rounded-lg"
        />
        <button
          onClick={clearImage}
          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          disabled={isLoading}
        >
          <X className="h-4 w-4" />
        </button>
        {isLoading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
              <p>Analyzing room...</p>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
        isDragActive
          ? 'border-primary-500 bg-primary-50'
          : 'border-gray-300 hover:border-gray-400'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <input {...getInputProps()} />
      <div className="space-y-4">
        <div className="mx-auto w-12 h-12 text-gray-400">
          {isDragActive ? (
            <Upload className="w-full h-full" />
          ) : (
            <ImageIcon className="w-full h-full" />
          )}
        </div>
        <div>
          <p className="text-lg font-medium text-gray-900">
            {isDragActive ? 'Drop your room photo here' : 'Upload a room photo'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Drag and drop or click to select • JPG, PNG, WebP up to 10MB
          </p>
        </div>
      </div>
    </div>
  )
}