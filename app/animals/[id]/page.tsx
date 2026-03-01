'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import LoadingSpinner from '@/components/LoadingSpinner'
import api from '@/lib/api'
import { ArrowLeft, AlertCircle, MapPin, TrendingUp, TrendingDown, BookOpen } from 'lucide-react'

interface SpeciesDetail {
  _id: string
  commonName: string
  scientificName: string
  conservationStatus: string
  region: string
  populationTrend: string
  overview: string
}

export default function SpeciesDetailPage() {
  const params = useParams()
  const [species, setSpecies] = useState<SpeciesDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchSpeciesDetail()
  }, [params.id])

  const fetchSpeciesDetail = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/api/species/${params.id}`)
      setSpecies(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch species details. Please try again.')
      console.error('Error fetching species:', err)
    } finally {
      setLoading(false)
    }
  }

  const conservationActions: { [key: string]: string[] } = {
    'Extinct': ['Research historical records', 'Museum preservation', 'Genetic research'],
    'Extinct in the Wild': ['Breeding programs', 'Habitat restoration', 'Reintroduction planning'],
    'Critically Endangered': ['Emergency protection', 'Breeding programs', 'Habitat restoration', 'Anti-poaching efforts'],
    'Endangered': ['Population monitoring', 'Habitat protection', 'Breeding programs', 'Legal protection'],
    'Vulnerable': ['Habitat management', 'Population surveys', 'Threat mitigation', 'Community involvement'],
    'Near Threatened': ['Preventive monitoring', 'Habitat management', 'Threat assessment'],
    'Least Concern': ['General monitoring', 'Research support', 'Ecosystem management'],
  }

  const actions = conservationActions[species?.conservationStatus || 'Least Concern'] || []

  const statusColors: { [key: string]: { bg: string; text: string; borderColor: string } } = {
    'Extinct': { bg: 'bg-slate-600', text: 'text-slate-100', borderColor: 'border-slate-500' },
    'Extinct in the Wild': { bg: 'bg-red-900', text: 'text-red-100', borderColor: 'border-red-700' },
    'Critically Endangered': { bg: 'bg-red-600', text: 'text-red-50', borderColor: 'border-red-500' },
    'Endangered': { bg: 'bg-orange-600', text: 'text-orange-50', borderColor: 'border-orange-500' },
    'Vulnerable': { bg: 'bg-yellow-600', text: 'text-yellow-50', borderColor: 'border-yellow-500' },
    'Near Threatened': { bg: 'bg-blue-600', text: 'text-blue-50', borderColor: 'border-blue-500' },
    'Least Concern': { bg: 'bg-emerald-600', text: 'text-emerald-50', borderColor: 'border-emerald-500' },
  }

  const status = statusColors[species?.conservationStatus || 'Least Concern']

  if (loading) {
    return <LoadingSpinner />
  }

  if (error || !species) {
    return (
      <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/animals"
            className="inline-flex items-center gap-2 text-cyan-500 hover:text-emerald-500 smooth-transition mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Species
          </Link>
          <div className="text-center py-20 animate-slide-up">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p className="text-xl text-red-300">{error || 'Species not found'}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/animals"
          className="inline-flex items-center gap-2 text-cyan-500 hover:text-emerald-500 smooth-transition mb-8 group animate-slide-up"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 smooth-transition" />
          Back to Species
        </Link>

        {/* Header */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h1 className="text-5xl font-bold mb-2 gradient-text">{species.commonName}</h1>
          <p className="text-xl text-muted-foreground italic">{species.scientificName}</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Conservation Status */}
            <div className={`p-6 rounded-xl ${status.bg} ${status.text} border-2 ${status.borderColor} animate-slide-up`} style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-6 h-6" />
                <span className="font-semibold">Conservation Status</span>
              </div>
              <p className="text-2xl font-bold">{species.conservationStatus}</p>
            </div>

            {/* Overview */}
            <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-6 h-6 text-cyan-500" />
                <h2 className="text-2xl font-bold gradient-text">Overview</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">{species.overview}</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Facts */}
            <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-xl font-bold gradient-text mb-4">Quick Facts</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Region</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    <p className="font-medium text-foreground">{species.region}</p>
                  </div>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Population Trend</p>
                  <div className="flex items-center gap-2">
                    {species.populationTrend === 'Increasing' ? (
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    ) : species.populationTrend === 'Decreasing' ? (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    ) : (
                      <div className="w-4 h-4 bg-yellow-400 rounded-full" />
                    )}
                    <p className="font-medium text-foreground">{species.populationTrend}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conservation Actions */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <h2 className="text-2xl font-bold gradient-text mb-6">Recommended Conservation Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {actions.map((action, index) => (
              <div key={index} className="p-4 rounded-lg bg-muted/30 dark:bg-muted/10 border border-cyan-500/10 hover:border-cyan-500/30 smooth-transition">
                <p className="font-medium text-foreground">{action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
