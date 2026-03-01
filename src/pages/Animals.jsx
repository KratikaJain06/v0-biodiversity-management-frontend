import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import api from '../services/api';
import AnimalCard from '../components/AnimalCard';
import LoadingSpinner from '../components/LoadingSpinner';

const conservationStatuses = [
  'All',
  'Extinct',
  'Critically Endangered',
  'Endangered',
  'Vulnerable',
  'Near Threatened',
  'Least Concern'
];

export default function Animals() {
  const [species, setSpecies] = useState([]);
  const [filteredSpecies, setFilteredSpecies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');

  useEffect(() => {
    fetchSpecies();
  }, []);

  const fetchSpecies = async () => {
    try {
      setLoading(true);
      const response = await api.get('/species');
      setSpecies(response.data);
      setFilteredSpecies(response.data);
    } catch (error) {
      console.error('Error fetching species:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = species;

    // Filter by search term
    if (searchTerm) {
      result = result.filter(s =>
        s.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by conservation status
    if (selectedStatus !== 'All') {
      result = result.filter(s => s.conservationStatus === selectedStatus);
    }

    setFilteredSpecies(result);
  }, [searchTerm, selectedStatus, species]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Explore Species</h1>
          <p className="text-gray-400 text-lg">Discover and learn about endangered species from around the world</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by common name or scientific name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white placeholder-gray-400"
            />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="mb-8 flex flex-wrap gap-2">
          {conservationStatuses.map(status => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedStatus === status
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                  : 'bg-white/10 border border-white/20 text-gray-300 hover:bg-white/20'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Species Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpecies.length > 0 ? (
            filteredSpecies.map(animal => (
              <AnimalCard key={animal.id} species={animal} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 text-lg">No species found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mt-8 text-center text-gray-400">
          Showing {filteredSpecies.length} of {species.length} species
        </div>
      </div>
    </div>
  );
}
