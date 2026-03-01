import { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';

const conservationStatuses = [
  'Extinct',
  'Critically Endangered',
  'Endangered',
  'Vulnerable',
  'Near Threatened',
  'Least Concern'
];

const populationTrends = ['Increasing', 'Stable', 'Decreasing', 'Unknown'];

export default function Admin() {
  const [formData, setFormData] = useState({
    commonName: '',
    scientificName: '',
    conservationStatus: 'Least Concern',
    region: '',
    populationTrend: 'Unknown',
    overview: ''
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.commonName.trim() || !formData.scientificName.trim() || 
        !formData.region.trim() || !formData.overview.trim()) {
      setAlert({ type: 'error', message: 'All fields are required' });
      return;
    }

    try {
      setLoading(true);
      await api.post('/species', formData);
      
      setAlert({ type: 'success', message: 'Species added successfully!' });
      setFormData({
        commonName: '',
        scientificName: '',
        conservationStatus: 'Least Concern',
        region: '',
        populationTrend: 'Unknown',
        overview: ''
      });

      setTimeout(() => setAlert(null), 5000);
    } catch (error) {
      setAlert({ type: 'error', message: error.response?.data?.message || 'Failed to add species' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">Admin Panel</h1>
          <p className="text-gray-400 text-lg">Add new species to the biodiversity database</p>
        </div>

        {/* Alert Messages */}
        {alert && (
          <div className={`mb-8 p-4 rounded-lg border flex items-start gap-3 ${
            alert.type === 'success'
              ? 'bg-emerald-400/10 border-emerald-400/30'
              : 'bg-red-400/10 border-red-400/30'
          }`}>
            {alert.type === 'success' ? (
              <CheckCircle className="text-emerald-400 flex-shrink-0" size={20} />
            ) : (
              <AlertCircle className="text-red-400 flex-shrink-0" size={20} />
            )}
            <p className={alert.type === 'success' ? 'text-emerald-300' : 'text-red-300'}>
              {alert.message}
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="glassmorphism rounded-2xl p-8 border border-cyan-400/20 space-y-6">
          {/* Common Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Common Name
            </label>
            <input
              type="text"
              name="commonName"
              value={formData.commonName}
              onChange={handleChange}
              placeholder="e.g., Bengal Tiger"
              className="w-full px-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white placeholder-gray-400"
            />
          </div>

          {/* Scientific Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Scientific Name
            </label>
            <input
              type="text"
              name="scientificName"
              value={formData.scientificName}
              onChange={handleChange}
              placeholder="e.g., Panthera tigris tigris"
              className="w-full px-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white placeholder-gray-400"
            />
          </div>

          {/* Region */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Region
            </label>
            <input
              type="text"
              name="region"
              value={formData.region}
              onChange={handleChange}
              placeholder="e.g., Asia, South India"
              className="w-full px-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white placeholder-gray-400"
            />
          </div>

          {/* Conservation Status */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Conservation Status
            </label>
            <select
              name="conservationStatus"
              value={formData.conservationStatus}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white"
            >
              {conservationStatuses.map(status => (
                <option key={status} value={status} className="bg-slate-900">
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Population Trend */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Population Trend
            </label>
            <select
              name="populationTrend"
              value={formData.populationTrend}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white"
            >
              {populationTrends.map(trend => (
                <option key={trend} value={trend} className="bg-slate-900">
                  {trend}
                </option>
              ))}
            </select>
          </div>

          {/* Overview */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Overview
            </label>
            <textarea
              name="overview"
              value={formData.overview}
              onChange={handleChange}
              placeholder="Provide detailed information about the species..."
              rows="5"
              className="w-full px-4 py-3 bg-white/10 border border-cyan-400/30 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-colors text-white placeholder-gray-400 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Adding Species...' : 'Add Species'}
          </button>
        </form>
      </div>
    </div>
  );
}
