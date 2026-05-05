import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function FarmMap({ results }) {
  const zoneColors = {
    RED: '#FF3B3B',
    YELLOW: '#FFB800',
    GREEN: '#00FF88',
  }

  return (
    <div className="relative rounded-xl overflow-hidden border border-gray-700" style={{ height: '600px' }}>
      <MapContainer
        center={[17.33, 76.82]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {results.map((r, i) => (
          <Circle
            key={i}
            center={[r.gps_lat, r.gps_lon]}
            radius={400}
            pathOptions={{
              color: zoneColors[r.zone],
              fillColor: zoneColors[r.zone],
              fillOpacity: 0.4,
            }}
          >
            <Popup>
              <div style={{ fontFamily: 'Inter, sans-serif', minWidth: '150px' }}>
                <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>{r.filename}</p>
                <p>Zone: <strong>{r.zone}</strong></p>
                <p>Status: {r.status}</p>
                <p>Confidence: {Math.round(r.confidence * 100)}%</p>
                <p>Class: {r.class_label}</p>
              </div>
            </Popup>
          </Circle>
        ))}
      </MapContainer>

      <div className="absolute bottom-4 right-4 bg-gray-900/90 border border-gray-700 rounded-lg p-3 z-[1000]">
        <p className="text-white text-xs font-bold mb-2 uppercase tracking-wider">Legend</p>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-danger"></div>
            <span className="text-xs text-gray-300">Critical (RED)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning"></div>
            <span className="text-xs text-gray-300">At Risk (YELLOW)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent"></div>
            <span className="text-xs text-gray-300">Healthy (GREEN)</span>
          </div>
        </div>
      </div>
    </div>
  )
}