import { useState, useEffect } from 'react'
import axios from 'axios'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import UploadZone from './components/UploadZone'
import ResultCard from './components/ResultCard'
import FarmMap from './components/FarmMap'

export default function App() {
  const [activeTab, setActiveTab] = useState('upload')
  const [currentResults, setCurrentResults] = useState([])
  const [allResults, setAllResults] = useState([])
  const [farmConfig, setFarmConfig] = useState({
    farmName: 'My Farm',
    cropType: 'Rice',
    area: '',
    season: 'Kharif'
  })

  const fetchAllResults = async () => {
    const res = await axios.get('http://localhost:8000/api/results')
    setAllResults(res.data)
  }

  useEffect(() => {
    fetchAllResults()
  }, [])

  const handleNewResults = (results) => {
    setCurrentResults(results)
    fetchAllResults()
  }

  const handleReset = async () => {
    await axios.delete('http://localhost:8000/api/results')
    setCurrentResults([])
    setAllResults([])
  }

  const tabs = [
    { id: 'upload', label: '📤 Upload & Detect' },
    { id: 'results', label: '📋 All Results' },
    { id: 'map', label: '🗺️ Farm Map' },
  ]

  return (
   <div className="min-h-screen flex flex-col" style={{backgroundColor: 'rgba(10, 14, 26, 0.92)', backgroundImage: "url('/field.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed'}}>
      <Header />
      <div className="flex flex-1">
        <Sidebar
          farmConfig={farmConfig}
          setFarmConfig={setFarmConfig}
          results={allResults}
          onReset={handleReset}
        />
        <main className="flex-1 p-6">
          <div className="flex gap-2 mb-6 border-b border-gray-800 pb-0">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); if(tab.id === 'results') fetchAllResults() }}
                className={`px-5 py-2 font-rajdhani font-semibold tracking-wider text-sm transition-all border-b-2 -mb-px
                  ${activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'upload' && (
            <div className="flex flex-col gap-8">
              <UploadZone farmConfig={farmConfig} setResults={handleNewResults} />
              {currentResults.length > 0 && (
                <div>
                  <h2 className="text-white font-rajdhani text-xl font-bold mb-4 tracking-wider uppercase">
                    Detection Results — {currentResults.length} image{currentResults.length > 1 ? 's' : ''} analyzed
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentResults.map((r, i) => (
                      <ResultCard key={i} result={r} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'results' && (
            <div>
              <h2 className="text-white font-rajdhani text-xl font-bold mb-4 tracking-wider uppercase">
                All Scan Results
              </h2>
              {allResults.length === 0 ? (
                <p className="text-gray-500">No results yet. Upload images first.</p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-gray-700">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-800 text-gray-400 uppercase text-xs tracking-wider">
                      <tr>
                        <th className="px-4 py-3 text-left">Filename</th>
                        <th className="px-4 py-3 text-left">Status</th>
                        <th className="px-4 py-3 text-left">Zone</th>
                        <th className="px-4 py-3 text-left">Confidence</th>
                        <th className="px-4 py-3 text-left">Class</th>
                        <th className="px-4 py-3 text-left">Stress</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allResults.map((r, i) => (
                        <tr key={i} className="border-t border-gray-800 hover:bg-gray-800/50 transition-all">
                          <td className="px-4 py-3 text-gray-300">{r.filename}</td>
                          <td className="px-4 py-3 text-white">{r.status}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-bold
                              ${r.zone === 'RED' ? 'bg-red-900/50 text-danger' :
                                r.zone === 'YELLOW' ? 'bg-yellow-900/50 text-warning' :
                                'bg-green-900/50 text-accent'}`}>
                              {r.zone}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-300">{Math.round(r.confidence * 100)}%</td>
                          <td className="px-4 py-3 text-gray-300">{r.class_label}</td>
                          <td className="px-4 py-3 text-gray-300">{r.stress_type}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'map' && (
            <div>
              <h2 className="text-white font-rajdhani text-xl font-bold mb-4 tracking-wider uppercase">
                Farm Risk Map — Kalaburagi Region
              </h2>
              <FarmMap results={currentResults} />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}