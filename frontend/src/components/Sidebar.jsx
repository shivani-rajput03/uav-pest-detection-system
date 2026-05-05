import axios from 'axios'

export default function Sidebar({ farmConfig, setFarmConfig, results, onReset }) {
  const redCount = results.filter(r => r.zone === 'RED').length
  const yellowCount = results.filter(r => r.zone === 'YELLOW').length
  const greenCount = results.filter(r => r.zone === 'GREEN').length

  const handleReset = async () => {
    await axios.delete('http://localhost:8000/api/results')
    onReset()
  }

  return (
    <aside className="w-64 min-h-screen bg-card border-r border-gray-800 p-4 flex flex-col gap-6">
      <div>
        <h2 className="text-accent font-rajdhani text-lg font-bold tracking-widest uppercase mb-4">
          Farm Config
        </h2>

        <div className="flex flex-col gap-3">
          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider">Farm Name</label>
            <input
              type="text"
              value={farmConfig.farmName}
              onChange={e => setFarmConfig({ ...farmConfig, farmName: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm mt-1 focus:outline-none focus:border-accent"
              placeholder="Enter farm name"
            />
          </div>

          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider">Crop Type</label>
            <select
              value={farmConfig.cropType}
              onChange={e => setFarmConfig({ ...farmConfig, cropType: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm mt-1 focus:outline-none focus:border-accent"
            >
              <option>Rice</option>
              <option>Cotton</option>
              <option>Sugarcane</option>
              <option>Wheat</option>
              <option>Soybean</option>
              <option>Maize</option>
            </select>
          </div>

          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider">Farm Area (acres)</label>
            <input
              type="number"
              value={farmConfig.area}
              onChange={e => setFarmConfig({ ...farmConfig, area: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm mt-1 focus:outline-none focus:border-accent"
              placeholder="Enter area"
            />
          </div>

          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider">Season</label>
            <select
              value={farmConfig.season}
              onChange={e => setFarmConfig({ ...farmConfig, season: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm mt-1 focus:outline-none focus:border-accent"
            >
              <option>Kharif</option>
              <option>Rabi</option>
              <option>Zaid</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-accent font-rajdhani text-lg font-bold tracking-widest uppercase mb-4">
          Risk Summary
        </h2>
        <div className="flex flex-col gap-3">
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-3 text-center">
            <div className="text-3xl font-bold text-danger font-rajdhani">{redCount}</div>
            <div className="text-red-400 text-xs uppercase tracking-wider">Critical Zones</div>
          </div>
          <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-3 text-center">
            <div className="text-3xl font-bold text-warning font-rajdhani">{yellowCount}</div>
            <div className="text-yellow-400 text-xs uppercase tracking-wider">At Risk Zones</div>
          </div>
          <div className="bg-green-900/30 border border-green-700 rounded-lg p-3 text-center">
            <div className="text-3xl font-bold text-accent font-rajdhani">{greenCount}</div>
            <div className="text-green-400 text-xs uppercase tracking-wider">Healthy Zones</div>
          </div>
        </div>
      </div>

      <button
        onClick={handleReset}
        className="mt-auto bg-red-900/40 hover:bg-red-800 border border-red-700 text-red-400 hover:text-white rounded-lg py-2 px-4 text-sm transition-all"
      >
        🗑 Reset All Results
      </button>
    </aside>
  )
}