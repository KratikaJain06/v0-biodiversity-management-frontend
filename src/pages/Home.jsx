import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [stats, setStats] = useState({
    totalSpecies: 0,
    endangered: 0,
    extinct: 0,
    regions: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/species');
        const species = response.data;
        
        const endangered = species.filter(s => 
          ['Extinct', 'Critically Endangered', 'Endangered'].includes(s.conservationStatus)
        ).length;
        
        const extinct = species.filter(s => s.conservationStatus === 'Extinct').length;
        
        const uniqueRegions = new Set(species.map(s => s.region)).size;

        setStats({
          totalSpecies: species.length,
          endangered,
          extinct,
          regions: uniqueRegions
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { label: 'Total Species', value: stats.totalSpecies, icon: '🦁', color: 'from-cyan-400 to-blue-400' },
    { label: 'Endangered', value: stats.endangered, icon: '⚠️', color: 'from-orange-400 to-red-400' },
    { label: 'Extinct', value: stats.extinct, icon: '💀', color: 'from-gray-400 to-slate-400' },
    { label: 'Regions', value: stats.regions, icon: '🌍', color: 'from-emerald-400 to-green-400' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-cyan-400/20 via-transparent to-transparent rounded-full blur-3xl -top-40 -right-40"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/30">
              <Leaf size={16} className="text-emerald-400" />
              <span className="text-sm font-semibold text-cyan-300">Global Biodiversity Initiative</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold gradient-text">
              Protect Our Planet's Diversity
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore, understand, and contribute to the conservation of endangered species across the globe. Together, we can make a difference.
            </p>

            <div className="flex justify-center gap-4 pt-4">
              <Link
                to="/animals"
                className="group inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Explore Species
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/hotspots"
                className="px-8 py-3 bg-white/10 border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition-colors"
              >
                View Hotspots
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Global Statistics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, idx) => (
              <div
                key={idx}
                className="glassmorphism rounded-xl p-8 border border-cyan-400/20 hover:border-cyan-400/50 transition-all group card-hover"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Biodiversity Introduction */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glassmorphism rounded-xl p-8 md:p-12 border border-emerald-400/20">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Why Biodiversity Matters</h3>
            
            <div className="space-y-4 text-gray-300">
              <p>
                Biodiversity is the variety of all living organisms on Earth, from plants and animals to microorganisms. 
                It encompasses the genetic diversity within species, the diversity of species in ecosystems, and the 
                diversity of ecosystems themselves.
              </p>
              <p>
                Our planet's biodiversity is under unprecedented threat due to habitat destruction, climate change, 
                pollution, and overexploitation. Protecting and preserving biodiversity is crucial for:
              </p>
              <ul className="space-y-2 ml-4">
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Maintaining ecosystem stability</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Supporting human food security</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Providing medicines and resources</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Fighting climate change</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
