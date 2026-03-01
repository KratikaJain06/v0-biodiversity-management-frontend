'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

const hotspotIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxNCIgZmlsbD0iIzA2YjZkNCIgc3Ryb2tlPSIjMTBlMjAwIiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSI3IiBmaWxsPSIjMTBlMjAwIi8+PC9zdmc+',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
})

interface Hotspot {
  name: string
  location: string
  lat: number
  lng: number
  description: string
  species: string
}

interface HotspotsMapProps {
  hotspots: Hotspot[]
}

export default function HotspotsMap({ hotspots }: HotspotsMapProps) {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      style={{ width: '100%', height: '100%' }}
      className="rounded-lg"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {hotspots.map((hotspot, index) => (
        <Marker
          key={index}
          position={[hotspot.lat, hotspot.lng]}
          icon={hotspotIcon}
        >
          <Popup className="rounded-lg bg-slate-800 border border-cyan-500">
            <div className="p-3 bg-slate-800 rounded-lg text-white">
              <h3 className="font-bold text-cyan-400 mb-2">{hotspot.name}</h3>
              <p className="text-sm text-slate-300 mb-2">{hotspot.location}</p>
              <p className="text-sm text-slate-300 mb-3">{hotspot.description}</p>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Species:</span>
                <span className="text-emerald-400 font-semibold">{hotspot.species}</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
