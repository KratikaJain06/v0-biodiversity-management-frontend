import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const hotspots = [
  {
    name: 'Western Ghats',
    description: 'Biodiversity hotspot in India with high species richness and endemism',
    lat: 12.5,
    lng: 75.5,
    species: ['Nilgiri Tahr', 'Lion-tailed Macaque', 'Malabar Pied Hornbill'],
    emoji: '🏔️'
  },
  {
    name: 'Himalayas',
    description: 'Mountainous region with unique alpine species and ecosystems',
    lat: 28.0,
    lng: 84.0,
    species: ['Snow Leopard', 'Red Panda', 'Himalayan Musk Deer'],
    emoji: '❄️'
  },
  {
    name: 'Sundarbans',
    description: 'Largest mangrove forest, home to the Bengal Tiger',
    lat: 22.0,
    lng: 89.0,
    species: ['Bengal Tiger', 'Saltwater Crocodile', 'Irrawaddy Dolphin'],
    emoji: '🐯'
  },
  {
    name: 'Indo-Burma Region',
    description: 'Tropical region with exceptional species diversity',
    lat: 16.5,
    lng: 98.0,
    species: ['Asian Elephant', 'Banteng', 'Sumatran Rhinoceros'],
    emoji: '🌴'
  },
  {
    name: 'Madagascar',
    description: 'Island with majority endemic species found nowhere else',
    lat: -18.7,
    lng: 46.9,
    species: ['Ring-tailed Lemur', 'Aye-aye', 'Tomato Frog'],
    emoji: '🐵'
  },
  {
    name: 'Amazon Rainforest',
    description: 'World\'s largest rainforest with unparalleled biodiversity',
    lat: -3.0,
    lng: -60.0,
    species: ['Jaguar', 'Giant Anaconda', 'Pink River Dolphin'],
    emoji: '🦋'
  }
];

export default function Hotspots() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Biodiversity Hotspots</h1>
          <p className="text-gray-400 text-lg">Explore the world's most biodiverse regions</p>
        </div>

        {/* Map */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-cyan-400/20">
          <MapContainer 
            center={[20, 0]} 
            zoom={2} 
            style={{ height: '500px', width: '100%' }}
            className="rounded-2xl"
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap contributors &copy; CARTO'
            />
            
            {hotspots.map((hotspot, idx) => (
              <Marker key={idx} position={[hotspot.lat, hotspot.lng]}>
                <Popup className="custom-popup">
                  <div className="p-3">
                    <h3 className="font-bold text-lg mb-2">{hotspot.emoji} {hotspot.name}</h3>
                    <p className="text-sm text-gray-700 mb-2">{hotspot.description}</p>
                    <p className="text-xs text-gray-600">
                      <strong>Key Species:</strong> {hotspot.species.join(', ')}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Hotspots Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotspots.map((hotspot, idx) => (
            <div
              key={idx}
              className="glassmorphism rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-400/50 transition-all card-hover"
            >
              <div className="text-4xl mb-4">{hotspot.emoji}</div>
              
              <h3 className="text-xl font-bold text-white mb-2">
                {hotspot.name}
              </h3>

              <p className="text-gray-300 text-sm mb-4">
                {hotspot.description}
              </p>

              <div className="space-y-2 pt-4 border-t border-white/10">
                <p className="text-xs font-semibold text-gray-400 uppercase">Notable Species</p>
                <ul className="space-y-1">
                  {hotspot.species.map((species, i) => (
                    <li key={i} className="text-cyan-300 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                      {species}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-xs text-gray-400">
                  📍 {hotspot.lat.toFixed(1)}°, {hotspot.lng.toFixed(1)}°
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Information Section */}
        <div className="mt-12 glassmorphism rounded-2xl p-8 border border-emerald-400/20">
          <h2 className="text-2xl font-bold text-white mb-6">About Biodiversity Hotspots</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <p className="mb-4">
                Biodiversity hotspots are regions with exceptional concentrations of endemic species and threatened by habitat destruction. 
                These areas represent some of the planet's most biologically rich and increasingly threatened ecosystems.
              </p>
            </div>
            
            <div>
              <p className="mb-4">
                While hotspots cover less than 2% of Earth's land area, they support more than half of the world's plant species 
                and about 42% of all vertebrate species. Conservation of these regions is critical for global biodiversity preservation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
