'use client'

import { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/LoadingSpinner'
import api from '@/lib/api'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon } from 'lucide-react'

interface Species {
  conservationStatus: string
  populationTrend: string
}

export default function AnalyticsPage() {
  const [species, setSpecies] = useState<Species[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [statusData, setStatusData] = useState<any[]>([])
  const [trendData, setTrendData] = useState<any[]>([])

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const response = await api.get('/api/species')
      setSpecies(response.data)
      processAnalytics(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch analytics data')
      console.error('Error fetching analytics:', err)
    } finally {
      setLoading(false)
    }
  }

  const processAnalytics = (speciesData: Species[]) => {
    // Conservation Status Data
    const statusCounts: { [key: string]: number } = {}
    const trendCounts: { [key: string]: number } = {}

    speciesData.forEach((s) => {
      statusCounts[s.conservationStatus] = (statusCounts[s.conservationStatus] || 0) + 1
      trendCounts[s.populationTrend] = (trendCounts[s.populationTrend] || 0) + 1
    })

    // Format status data for bar chart
    const formattedStatusData = Object.entries(statusCounts).map(([name, value]) => ({
      name: name.length > 15 ? name.substring(0, 12) + '...' : name,
      fullName: name,
      species: value,
    }))

    // Format trend data for line chart
    const formattedTrendData = Object.entries(trendCounts).map(([name, value]) => ({
      name,
      count: value,
    }))

    setStatusData(formattedStatusData)
    setTrendData(formattedTrendData)
  }

  const colors = [
    '#06b6d4', // cyan
    '#10b981', // emerald
    '#3b82f6', // blue
    '#f59e0b', // amber
    '#ef4444', // red
    '#8b5cf6', // purple
    '#ec4899', // pink
  ]

  const pieData = statusData.map((item, index) => ({
    name: item.fullName,
    value: item.species,
  }))

  const stats = [
    { label: 'Total Species', value: species.length },
    {
      label: 'Critically Endangered',
      value: statusData.find((d) => d.fullName === 'Critically Endangered')?.species || 0,
    },
    {
      label: 'Endangered',
      value: statusData.find((d) => d.fullName === 'Endangered')?.species || 0,
    },
    {
      label: 'Vulnerable',
      value: statusData.find((d) => d.fullName === 'Vulnerable')?.species || 0,
    },
  ]

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20 animate-slide-up">
            <p className="text-xl text-red-300">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-slide-up">
          <h1 className="text-5xl font-bold mb-4 gradient-text text-balance">
            Biodiversity Analytics
          </h1>
          <p className="text-xl text-muted-foreground">
            Real-time insights into global species and conservation data
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass rounded-xl p-6 hover:shadow-lg smooth-transition animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-muted-foreground text-sm font-medium mb-2">{stat.label}</p>
              <p className="text-4xl font-bold gradient-text">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bar Chart */}
          <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-cyan-500" />
              <h2 className="text-2xl font-bold gradient-text">Species by Conservation Status</h2>
            </div>
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
                  <XAxis dataKey="name" stroke="rgba(156, 163, 175, 0.5)" />
                  <YAxis stroke="rgba(156, 163, 175, 0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '8px',
                      color: 'var(--foreground)',
                    }}
                  />
                  <Bar dataKey="species" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-20">No data available</p>
            )}
          </div>

          {/* Pie Chart */}
          <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center gap-3 mb-6">
              <PieChartIcon className="w-6 h-6 text-emerald-500" />
              <h2 className="text-2xl font-bold gradient-text">Conservation Status Distribution</h2>
            </div>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#06b6d4"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '8px',
                      color: 'var(--foreground)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-20">No data available</p>
            )}
          </div>
        </div>

        {/* Population Trends */}
        <div className="glass rounded-xl p-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center gap-3 mb-6">
            <LineChartIcon className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold gradient-text">Population Trends</h2>
          </div>
          {trendData.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/10">
                    <th className="px-4 py-3 text-left font-semibold">Trend</th>
                    <th className="px-4 py-3 text-right font-semibold">Species Count</th>
                    <th className="px-4 py-3 text-right font-semibold">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {trendData.map((trend, index) => {
                    const percentage = ((trend.count / species.length) * 100).toFixed(1)
                    return (
                      <tr key={index} className="border-b border-border/10 hover:bg-muted/30 smooth-transition">
                        <td className="px-4 py-3 font-medium text-foreground">{trend.name}</td>
                        <td className="px-4 py-3 text-right text-cyan-500 font-semibold">{trend.count}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 smooth-transition"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <span className="text-muted-foreground text-sm w-12">{percentage}%</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-20">No data available</p>
          )}
        </div>
      </div>
    </div>
  )
}
