import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const statusColors = {
  'Extinct': 'from-red-600 to-red-400',
  'Critically Endangered': 'from-orange-600 to-orange-400',
  'Endangered': 'from-yellow-600 to-yellow-400',
  'Vulnerable': 'from-amber-600 to-amber-400',
  'Near Threatened': 'from-green-600 to-green-400',
  'Least Concern': 'from-emerald-600 to-emerald-400',
};

export default function AnimalCard({ species }) {
  const gradient = statusColors[species.conservationStatus] || 'from-cyan-600 to-cyan-400';

  return (
    <Link to={`/species/${species.id}`}>
      <div className="group card-hover glassmorphism rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/50 cursor-pointer h-full">
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${gradient} mb-4`}>
          {species.conservationStatus}
        </div>
        
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
          {species.commonName}
        </h3>
        
        <p className="text-sm italic text-gray-400 mb-4">
          {species.scientificName}
        </p>

        <p className="text-gray-300 text-sm mb-4 line-clamp-3">
          {species.overview}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-xs text-gray-400 uppercase tracking-wide">
            {species.region}
          </span>
          <ArrowRight size={16} className="text-cyan-400 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
