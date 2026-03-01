'use client'

import { useEffect, useState } from 'react'
import AnimalCard from '@/components/AnimalCard'
import LoadingSpinner from '@/components/LoadingSpinner'
import api from '@/lib/api'
import { Search } from 'lucide-react'

interface Species {
  _id: string
  commonName: string
  scientificName: string
  conservationStatus: string
  region: string
}

export default function AnimalsPage() {
  const [species, setSpecies] = useState<Species[]>([])
  const [filteredSpecies, setFilteredSpecies] = useState<Species[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchSpecies()
  }, [])

  useEffect(() => {
    filterSpecies()
  }, [species, searchTerm, statusFilter])

  const fetchSpecies = async () => {
    try {
      setLoading(true)
      const response = await api.get('/api/species')
      setSpecies(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch species. Please try again later.')
      console.error('Error fetching species:', err)
    } finally {
      setLoading(false)
    }
  }

  const filterSpecies = () => {
    let filtered = species

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (s) =>
          s.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((s) => s.conservationStatus === statusFilter)
    }

    setFilteredSpecies(filtered)
  }

  const conservationStatuses = [
    'Extinct',
    'Extinct in the Wild',
    'Critically Endangered',
    'Endangered',
    'Vulnerable',
    'Near Threatened',
    'Least Concern',
  ]

  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-slide-up">
          <h1 className="text-5xl font-bold mb-4 gradient-text text-balance">
            Explore Species
          </h1>
          <p className="text-xl text-muted-foreground">
            Discover and learn about thousands of species from around the world
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by common or scientific name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg glass border border-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 rounded-lg glass border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
          >
            <option value="all">All Conservation Status</option>
            {conservationStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 animate-slide-up">
            {error}
          </div>
        )}

        {/* Species Grid */}
        {loading ? (
          <LoadingSpinner />
        ) : filteredSpecies.length === 0 ? (
          <div className="text-center py-20 animate-slide-up">
            <p className="text-xl font-semibold mb-4">No species found</p>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Showing {filteredSpecies.length} of {species.length} species
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpecies.map((animal, index) => (
                <div key={animal._id} className="animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
                  <AnimalCard
                    id={animal._id}
                    commonName={animal.commonName}
                    scientificName={animal.scientificName}
                    conservationStatus={animal.conservationStatus}
                    region={animal.region}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
