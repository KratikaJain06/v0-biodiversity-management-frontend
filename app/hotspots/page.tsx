'use client'

import dynamic from 'next/dynamic'
import { MapPin, Info } from 'lucide-react'

const Map = dynamic(() => import('@/components/HotspotsMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-background flex items-center justify-center">
      <div className="text-muted-foreground">Loading map...</div>
    </div>
  ),
})

const hotspots = [
  {
    name: 'Western Ghats',
    location: 'India',
    lat: 12.0,
    lng: 75.0,
    description: 'One of the world\'s most biodiverse regions with endemic species and unique ecosystems.',
    species: '4000+',
  },
  {
    name: 'Himalayas',
    location: 'South Asia',
    lat: 28.0,
    lng: 85.0,
    description: 'Mountain biodiversity hotspot with snow leopards, red pandas, and alpine flora.',
    species: '3500+',
  },
  {
    name: 'Sundarbans',
    location: 'Bangladesh & India',
    lat: 21.9,
    lng: 89.2,
    description: 'Largest mangrove forest in the world, home to Bengal tigers and unique aquatic species.',
    species: '500+',
  },
  {
    name: 'Indo-Burma Region',
    location: 'Southeast Asia',
    lat: 17.0,
    lng: 101.0,
    description: 'Tropical forests with high species endemism, including elephants and gibbons.',
    species: '7000+',
  },
  {
    name: 'Amazon Rainforest',
    location: 'South America',
    lat: -3.0,
    lng: -60.0,
    description: 'The world\'s largest tropical rainforest with unparalleled biodiversity.',
    species: '10,000,000+',
  },
  {
    name: 'Madagascar',
    location: 'Indian Ocean',
    lat: -18.0,
    lng: 46.0,
    description: 'Island biodiversity hotspot with 90% endemic species, unique lemurs and plants.',
    species: '3500+',
  },
]

export default function HotspotsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 animate-slide-up">
            <h1 className="text-5xl font-bold mb-4 gradient-text text-balance">
              Biodiversity Hotspots
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore the world's most biodiverse regions
            </p>
          </div>

          {/* Hotspots Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotspots.map((hotspot, index) => (
              <div
                key={index}
                className="glass rounded-xl p-4 hover:shadow-lg smooth-transition animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold gradient-text text-lg">{hotspot.name}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4" />
                      {hotspot.location}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-3">{hotspot.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Species:</span>
                  <span className="text-xs font-semibold text-emerald-500">{hotspot.species}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-screen lg:h-96 border-t border-border/10">
        <Map hotspots={hotspots} />
      </div>

      {/* Additional Info */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-12 bg-muted/30 dark:bg-muted/10 border-t border-border/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center gap-3 mb-4">
                <Info className="w-6 h-6 text-cyan-500" />
                <h2 className="text-2xl font-bold gradient-text">About Hotspots</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Biodiversity hotspots are regions that contain high levels of biodiversity and are threatened by human activities. These regions cover only about 1.4% of Earth's land surface but contain about 60% of the world's species.
              </p>
              <p className="text-muted-foreground">
                Conservation efforts in these hotspots are crucial for preserving global biodiversity and ensuring the survival of countless endangered species.
              </p>
            </div>

            <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-emerald-500" />
                <h2 className="text-2xl font-bold gradient-text">Why They Matter</h2>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Contain majority of Earth's species</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Provide ecosystem services worth trillions</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Face highest extinction risks</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>Priority areas for conservation funding</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
