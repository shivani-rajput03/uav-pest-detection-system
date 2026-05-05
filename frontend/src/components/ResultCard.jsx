export default function ResultCard({ result }) {
  const zoneColors = {
    RED: { border: 'zone-red', badge: 'bg-red-900/50 text-danger border border-red-700', glow: 'glow-red' },
    YELLOW: { border: 'zone-yellow', badge: 'bg-yellow-900/50 text-warning border border-yellow-700', glow: '' },
    GREEN: { border: 'zone-green', badge: 'bg-green-900/50 text-accent border border-green-700', glow: 'glow-green' },
  }

  const colors = zoneColors[result.zone] || zoneColors.GREEN

  const formatLabel = (label) => {
    return label.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  }

  const confidencePct = Math.round(result.confidence * 100)

  return (
    <div className={`bg-card rounded-xl p-5 ${colors.border} ${colors.glow} transition-all hover:scale-[1.02]`}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-gray-300 text-sm font-medium truncate max-w-[60%]">{result.filename}</p>
        <span className={`text-xs px-3 py-1 rounded-full font-bold tracking-widest ${colors.badge}`}>
          {result.zone}
        </span>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-16 h-16">
          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1f2937" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15.9" fill="none"
              stroke={result.zone === 'RED' ? '#FF3B3B' : result.zone === 'YELLOW' ? '#FFB800' : '#00FF88'}
              strokeWidth="3"
              strokeDasharray={`${confidencePct} 100`}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-bold">
            {confidencePct}%
          </span>
        </div>

        <div>
          <p className="text-white font-rajdhani font-bold text-lg">{result.status}</p>
          <p className="text-gray-400 text-sm">{formatLabel(result.class_label)}</p>
          <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded mt-1 inline-block">
            {result.stress_type} Stress
          </span>
        </div>
      </div>

      <p className="text-gray-400 text-xs italic border-t border-gray-700 pt-3">
        {result.recommendation}
      </p>

      <p className="text-gray-600 text-xs mt-2">
        📍 {result.gps_lat}, {result.gps_lon}
      </p>
    </div>
  )
}