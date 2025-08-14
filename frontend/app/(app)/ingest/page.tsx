'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, CheckCircle, AlertCircle, X, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import { mutate } from 'swr'

interface UploadFile {
  file: File
  id: string
  status: 'pending' | 'uploading' | 'success' | 'error'
  progress: number
  error?: string
}

const CSV_TEMPLATE_HEADERS = [
  'name',
  'description',
  'category',
  'url',
  'vendor',
  'users',
  'data_classification',
  'business_owner',
  'technical_owner'
]

export default function IngestPage() {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [isUploading, setIsUploading] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadFile[] = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substring(7),
      status: 'pending',
      progress: 0
    }))

    setFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    multiple: true
  })

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id))
  }

  const uploadFile = async (uploadFile: UploadFile) => {
    setFiles(prev => prev.map(f =>
      f.id === uploadFile.id ? { ...f, status: 'uploading', progress: 0 } : f
    ))

    try {
      const formData = new FormData()
      formData.append('file', uploadFile.file)

      const response = await api.post('/apps/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const progress = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0

          setFiles(prev => prev.map(f =>
            f.id === uploadFile.id ? { ...f, progress } : f
          ))
        }
      })

      setFiles(prev => prev.map(f =>
        f.id === uploadFile.id ? { ...f, status: 'success', progress: 100 } : f
      ))

      toast.success(`Successfully uploaded ${uploadFile.file.name}`)

      // Refresh the apps list
      mutate('/apps')

    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Upload failed'

      setFiles(prev => prev.map(f =>
        f.id === uploadFile.id ? {
          ...f,
          status: 'error',
          progress: 0,
          error: errorMessage
        } : f
      ))

      toast.error(`Failed to upload ${uploadFile.file.name}: ${errorMessage}`)
    }
  }

  const uploadAllFiles = async () => {
    setIsUploading(true)

    const pendingFiles = files.filter(f => f.status === 'pending')

    for (const file of pendingFiles) {
      await uploadFile(file)
    }

    setIsUploading(false)
  }

  const downloadTemplate = () => {
    const csvContent = CSV_TEMPLATE_HEADERS.join(',') + '\n' +
      'Slack,Team communication and collaboration,Communication,https://slack.com,Slack Technologies,500,Internal,John Doe,jane.smith@company.com\n' +
      'Figma,Design and prototyping tool,Design,https://figma.com,Figma Inc,50,Confidential,Mary Johnson,bob.wilson@company.com'

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = url
    a.download = 'shadow-it-template.csv'
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  const getStatusColor = (status: UploadFile['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-500/10 text-green-400 border-green-500/20'
      case 'error':
        return 'bg-red-500/10 text-red-400 border-red-500/20'
      case 'uploading':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20'
    }
  }

  const getStatusIcon = (status: UploadFile['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4" />
      case 'error':
        return <AlertCircle className="h-4 w-4" />
      case 'uploading':
        return <Upload className="h-4 w-4 animate-spin" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Data Ingestion</h1>
        <p className="text-gray-400 mt-1">
          Upload CSV files to discover and import applications into Shadow IT Radar
        </p>
      </div>

      {/* Template Download */}
      <Card className="p-6 bg-gray-900/50 border-purple-500/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">CSV Template</h3>
            <p className="text-gray-400 text-sm">
              Download the template to see the required format for your data uploads
            </p>
          </div>
          <Button
            onClick={downloadTemplate}
            variant="outline"
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Template
          </Button>
        </div>
      </Card>

      {/* File Upload */}
      <Card className="p-6 bg-gray-900/50 border-purple-500/20">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
            isDragActive
              ? 'border-purple-400 bg-purple-500/10'
              : 'border-gray-600 hover:border-purple-500/50 hover:bg-purple-500/5'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />

          {isDragActive ? (
            <div>
              <p className="text-lg font-medium text-white">Drop files here</p>
              <p className="text-gray-400">Release to upload your CSV files</p>
            </div>
          ) : (
            <div>
              <p className="text-lg font-medium text-white mb-2">
                Drag & drop CSV files here
              </p>
              <p className="text-gray-400 mb-4">
                or click to browse files
              </p>
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white">
                Select Files
              </Button>
            </div>
          )}
        </div>

        <div className="mt-4 text-sm text-gray-500">
          Supported formats: CSV (.csv), Excel (.xls, .xlsx)
        </div>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <Card className="p-6 bg-gray-900/50 border-purple-500/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Files to Upload</h3>
            <div className="flex gap-2">
              <Button
                onClick={() => setFiles([])}
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-400 hover:bg-gray-700"
              >
                Clear All
              </Button>
              <Button
                onClick={uploadAllFiles}
                disabled={isUploading || files.every(f => f.status !== 'pending')}
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
              >
                {isUploading ? 'Uploading...' : 'Upload All'}
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {files.map((fileItem) => (
              <div key={fileItem.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-purple-400" />
                  <div>
                    <p className="font-medium text-white">{fileItem.file.name}</p>
                    <p className="text-sm text-gray-400">
                      {(fileItem.file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Badge className={`${getStatusColor(fileItem.status)} border flex items-center gap-1`}>
                    {getStatusIcon(fileItem.status)}
                    {fileItem.status.charAt(0).toUpperCase() + fileItem.status.slice(1)}
                  </Badge>

                  {fileItem.status === 'uploading' && (
                    <div className="w-20">
                      <div className="text-xs text-gray-400 mb-1">{fileItem.progress}%</div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-600 to-cyan-600 h-2 rounded-full transition-all"
                          style={{ width: `${fileItem.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {fileItem.status === 'pending' && (
                    <Button
                      onClick={() => uploadFile(fileItem)}
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
                    >
                      Upload
                    </Button>
                  )}

                  <Button
                    onClick={() => removeFile(fileItem.id)}
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-red-400"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {fileItem.error && (
                  <div className="mt-2 text-sm text-red-400 bg-red-500/10 p-2 rounded">
                    {fileItem.error}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Upload Instructions */}
      <Card className="p-6 bg-gray-900/50 border-purple-500/20">
        <h3 className="text-lg font-semibold text-white mb-4">Upload Guidelines</h3>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start space-x-2">
            <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
            <span>Use the provided CSV template for the correct data format</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
            <span>Include all required fields: name, description, category, and URL</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
            <span>Maximum file size: 10MB per file</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
            <span>Supported formats: CSV, XLS, XLSX</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
