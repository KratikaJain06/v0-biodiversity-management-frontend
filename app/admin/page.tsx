'use client'

import { useState } from 'react'
import api from '@/lib/api'
import { Check, AlertCircle, Leaf } from 'lucide-react'

interface FormData {
  commonName: string
  scientificName: string
  conservationStatus: string
  region: string
  populationTrend: string
  overview: string
}

interface Alert {
  type: 'success' | 'error'
  message: string
}

export default function AdminPage() {
  const [formData, setFormData] = useState<FormData>({
    commonName: '',
    scientificName: '',
    conservationStatus: 'Least Concern',
    region: '',
    populationTrend: 'Stable',
    overview: '',
  })

  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState<Alert | null>(null)

  const conservationStatuses = [
    'Extinct',
    'Extinct in the Wild',
    'Critically Endangered',
    'Endangered',
    'Vulnerable',
    'Near Threatened',
    'Least Concern',
  ]

  const populationTrends = ['Increasing', 'Stable', 'Decreasing', 'Unknown']

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setAlert(null)

    // Validation
    if (!formData.commonName.trim() || !formData.scientificName.trim() || !formData.region.trim() || !formData.overview.trim()) {
      setAlert({ type: 'error', message: 'Please fill in all required fields' })
      return
    }

    try {
      setLoading(true)
      await api.post('/api/species', formData)

      setAlert({ type: 'success', message: 'Species added successfully!' })
      setFormData({
        commonName: '',
        scientificName: '',
        conservationStatus: 'Least Concern',
        region: '',
        populationTrend: 'Stable',
        overview: '',
      })

      // Clear alert after 5 seconds
      setTimeout(() => setAlert(null), 5000)
    } catch (error) {
      console.error('Error adding species:', error)
      setAlert({ type: 'error', message: 'Failed to add species. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center animate-slide-up">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-lg">
              <Leaf className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 gradient-text">
            Add New Species
          </h1>
          <p className="text-xl text-muted-foreground">
            Contribute to our biodiversity database by adding new species information
          </p>
        </div>

        {/* Alert */}
        {alert && (
          <div
            className={`mb-8 p-4 rounded-lg border flex items-center gap-3 animate-slide-up ${
              alert.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}
          >
            {alert.type === 'success' ? (
              <Check className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
            )}
            <span>{alert.message}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass rounded-xl p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Common Name */}
            <div>
              <label className="block text-sm font-semibold text-cyan-500 mb-2">
                Common Name *
              </label>
              <input
                type="text"
                name="commonName"
                value={formData.commonName}
                onChange={handleChange}
                placeholder="e.g., African Elephant"
                className="w-full px-4 py-2 rounded-lg glass border border-cyan-500/20 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
              />
            </div>

            {/* Scientific Name */}
            <div>
              <label className="block text-sm font-semibold text-cyan-500 mb-2">
                Scientific Name *
              </label>
              <input
                type="text"
                name="scientificName"
                value={formData.scientificName}
                onChange={handleChange}
                placeholder="e.g., Loxodonta africana"
                className="w-full px-4 py-2 rounded-lg glass border border-cyan-500/20 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
              />
            </div>

            {/* Conservation Status */}
            <div>
              <label className="block text-sm font-semibold text-cyan-500 mb-2">
                Conservation Status *
              </label>
              <select
                name="conservationStatus"
                value={formData.conservationStatus}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg glass border border-cyan-500/20 text-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
              >
                {conservationStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Region */}
            <div>
              <label className="block text-sm font-semibold text-cyan-500 mb-2">
                Region *
              </label>
              <input
                type="text"
                name="region"
                value={formData.region}
                onChange={handleChange}
                placeholder="e.g., Africa"
                className="w-full px-4 py-2 rounded-lg glass border border-cyan-500/20 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
              />
            </div>

            {/* Population Trend */}
            <div>
              <label className="block text-sm font-semibold text-cyan-500 mb-2">
                Population Trend *
              </label>
              <select
                name="populationTrend"
                value={formData.populationTrend}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg glass border border-cyan-500/20 text-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition"
              >
                {populationTrends.map((trend) => (
                  <option key={trend} value={trend}>
                    {trend}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Overview */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-cyan-500 mb-2">
              Overview *
            </label>
            <textarea
              name="overview"
              value={formData.overview}
              onChange={handleChange}
              placeholder="Provide a detailed overview of the species (habitat, behavior, threats, etc.)"
              rows={6}
              className="w-full px-4 py-2 rounded-lg glass border border-cyan-500/20 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring smooth-transition resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 smooth-transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Adding Species...' : 'Add Species'}
          </button>

          <p className="text-muted-foreground text-sm mt-4 text-center">
            * Required fields
          </p>
        </form>
      </div>
    </div>
  )
}
