import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Leaf } from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statusColors = {
  'Extinct': 'from-red-600 to-red-400',
  'Critically Endangered': 'from-orange-600 to-orange-400',
  'Endangered': 'from-yellow-600 to-yellow-400',
  'Vulnerable': 'from-amber-600 to-amber-400',
  'Near Threatened': 'from-green-600 to-green-400',
  'Least Concern': 'from-emerald-600 to-emerald-400',
};

const populationTrendIcons = {
  'Increasing': '📈',
  'Stable': '➡️',
  'Decreasing': '📉',
  'Unknown': '❓'
};

export default function SpeciesDetail() {
  const { id } = useParams();
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSpeciesDetail();
  }, [id]);

  const fetchSpeciesDetail = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/species/${id}`);
      setSpecies(response.data);
    } catch (err) {
      setError('Failed to load species details');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-400">{error}</div>;
  if (!species) return <div className="min-h-screen flex items-center justify-center text-gray-400">Species not found</div>;

  const gradient = statusColors[species.conservationStatus] || 'from-cyan-600 to-cyan-400';

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/animals"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Animals
        </Link>

        {/* Header */}
        <div className="glassmorphism rounded-2xl p-8 md:p-12 border border-cyan-400/20 mb-8">
          <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${gradient} mb-6`}>
            {species.conservationStatus}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {species.commonName}
          </h1>
          
          <p className="text-xl italic text-gray-300 mb-6">
            {species.scientificName}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">Region</p>
              <p className="text-lg font-semibold text-cyan-400">{species.region}</p>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">Population Trend</p>
              <p className="text-lg font-semibold text-white">
                {populationTrendIcons[species.populationTrend]} {species.populationTrend || 'Unknown'}
              </p>
            </div>

            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">Status</p>
              <p className="text-lg font-semibold text-emerald-400">Active</p>
            </div>
          </div>
        </div>

        {/* Overview Section */}
        <div className="glassmorphism rounded-2xl p-8 md:p-12 border border-emerald-400/20">
          <div className="flex items-start gap-3 mb-6">
            <Leaf className="text-emerald-400 flex-shrink-0 mt-1" size={24} />
            <h2 className="text-2xl font-bold text-white">Overview</h2>
          </div>

          <p className="text-gray-300 leading-relaxed text-lg">
            {species.overview}
          </p>

          {/* Additional Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/10">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">Conservation Status</h3>
              <p className="text-gray-300 leading-relaxed">
                This species is listed as {species.conservationStatus}. 
                Global conservation efforts are in place to protect this species and ensure its survival.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">Population Trend</h3>
              <p className="text-gray-300 leading-relaxed">
                Current population trend indicates a {species.populationTrend?.toLowerCase() || 'unknown'} trajectory. 
                Monitoring and protection efforts continue to be crucial for this species.
              </p>
            </div>
          </div>
        </div>

        {/* Conservation Actions */}
        <div className="mt-8 glassmorphism rounded-2xl p-8 border border-cyan-400/20">
          <h2 className="text-2xl font-bold text-white mb-6">How You Can Help</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-cyan-400 font-semibold mb-2">Support Conservation</p>
              <p className="text-gray-300 text-sm">Donate to organizations working to protect {species.commonName}</p>
            </div>

            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-emerald-400 font-semibold mb-2">Spread Awareness</p>
              <p className="text-gray-300 text-sm">Share information about this species and conservation efforts</p>
            </div>

            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-cyan-400 font-semibold mb-2">Habitat Protection</p>
              <p className="text-gray-300 text-sm">Support initiatives to preserve habitats in {species.region}</p>
            </div>

            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-emerald-400 font-semibold mb-2">Research Participation</p>
              <p className="text-gray-300 text-sm">Contribute to scientific research on species conservation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
