import Link from 'next/link'
import { ChevronRight, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react'

interface AnimalCardProps {
  id: string
  commonName: string
  scientificName: string
  conservationStatus: string
  region: string
}

export default function AnimalCard({
  id,
  commonName,
  scientificName,
  conservationStatus,
  region,
}: AnimalCardProps) {
  const statusColors: { [key: string]: { bg: string; text: string; icon: typeof AlertCircle } } = {
    'Extinct': { bg: 'from-slate-600 to-slate-700', text: 'text-slate-300', icon: AlertCircle },
    'Extinct in the Wild': { bg: 'from-red-900 to-red-800', text: 'text-red-300', icon: AlertCircle },
    'Critically Endangered': { bg: 'from-red-600 to-red-500', text: 'text-red-100', icon: AlertCircle },
    'Endangered': { bg: 'from-orange-600 to-orange-500', text: 'text-orange-100', icon: AlertCircle },
    'Vulnerable': { bg: 'from-yellow-600 to-yellow-500', text: 'text-yellow-100', icon: TrendingDown },
    'Near Threatened': { bg: 'from-blue-600 to-blue-500', text: 'text-blue-100', icon: TrendingDown },
    'Least Concern': { bg: 'from-emerald-600 to-emerald-500', text: 'text-emerald-100', icon: TrendingUp },
  }

  const status = statusColors[conservationStatus] || statusColors['Least Concern']
  const StatusIcon = status.icon

  return (
    <Link href={`/animals/${id}`}>
      <div className="group h-full glass rounded-xl p-6 hover:shadow-lg smooth-transition cursor-pointer border border-cyan-500/10 hover:border-cyan-500/30">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-foreground group-hover:gradient-text smooth-transition mb-1">
              {commonName}
            </h3>
            <p className="text-sm text-muted-foreground italic">{scientificName}</p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-cyan-500 group-hover:translate-x-1 smooth-transition" />
        </div>

        <div className="space-y-3">
          {/* Conservation Status Badge */}
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${status.bg} ${status.text} text-xs font-semibold flex items-center gap-1`}>
              <StatusIcon className="w-3 h-3" />
              {conservationStatus}
            </div>
          </div>

          {/* Region */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Region:</span>
            <span className="font-medium text-foreground">{region}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border/10">
          <span className="text-xs text-muted-foreground group-hover:text-cyan-500 smooth-transition font-medium">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  )
}
