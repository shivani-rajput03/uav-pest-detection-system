import { useState } from 'react'
import axios from 'axios'

export default function UploadZone({ farmConfig, setResults }) {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)

  const handleFiles = (selected) => {
    setFiles(Array.from(selected))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleSubmit = async () => {
    if (files.length === 0) return
    setLoading(true)

    const formData = new FormData()
    files.forEach(f => formData.append('files', f))
    formData.append('farm_name', farmConfig.farmName || 'My Farm')
    formData.append('crop_type', farmConfig.cropType || 'Rice')

    try {
      const res = await axios.post('http://localhost:8000/api/upload', formData)
      setResults(res.data)
    } catch (err) {
      alert('Upload failed. Make sure backend is running.')
    }

    setLoading(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById('fileInput').click()}
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all
          ${dragging ? 'border-accent bg-accent/10' : 'border-gray-600 hover:border-accent hover:bg-gray-800/50'}`}
      >
        <div className="text-5xl mb-4">📷</div>
        <p className="text-gray-300 text-lg font-rajdhani tracking-wide">
          Drop crop images here or click to browse
        </p>
        <p className="text-gray-500 text-sm mt-2">Supports JPG, PNG, WEBP</p>
        <input
          id="fileInput"
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={e => handleFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div>
          <p className="text-gray-400 text-sm mb-3">
            {files.length} file{files.length > 1 ? 's' : ''} selected
          </p>
          <div className="grid grid-cols-4 gap-3">
            {files.map((f, i) => (
              <div key={i} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src={URL.createObjectURL(f)}
                  alt={f.name}
                  className="w-full h-20 object-cover"
                />
                <p className="text-xs text-gray-400 p-1 truncate">{f.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading || files.length === 0}
        className={`py-3 px-8 rounded-xl font-rajdhani font-bold text-lg tracking-widest uppercase transition-all
          ${loading || files.length === 0
            ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
            : 'bg-accent text-navy hover:shadow-lg hover:shadow-accent/30 glow-green'}`}
      >
        {loading ? '⏳ Analyzing...' : '🚀 Run Detection'}
      </button>
    </div>
  )
}