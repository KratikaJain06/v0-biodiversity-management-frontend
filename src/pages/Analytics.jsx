import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const COLORS = ['#06b6d4', '#22c55e', '#eab308', '#f97316', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const [statusData, setStatusData] = useState([]);
  const [regionData, setRegionData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await api.get('/species');
      const species = response.data;

      // Group by conservation status
      const statusCounts = {};
      species.forEach(s => {
        statusCounts[s.conservationStatus] = (statusCounts[s.conservationStatus] || 0) + 1;
      });

      const statusChartData = Object.entries(statusCounts).map(([status, count]) => ({
        name: status,
        count,
        fill: COLORS[Object.keys(statusCounts).indexOf(status) % COLORS.length]
      }));

      // Group by region
      const regionCounts = {};
      species.forEach(s => {
        regionCounts[s.region] = (regionCounts[s.region] || 0) + 1;
      });

      const regionChartData = Object.entries(regionCounts)
        .map(([region, count]) => ({ name: region, value: count }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 8);

      setStatusData(statusChartData);
      setRegionData(regionChartData);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Analytics Dashboard</h1>
          <p className="text-gray-400 text-lg">Explore biodiversity trends and statistics</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bar Chart - Species by Conservation Status */}
          <div className="glassmorphism rounded-2xl p-8 border border-cyan-400/20">
            <h2 className="text-xl font-bold text-white mb-6">Species by Conservation Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart - Species by Conservation Status */}
          <div className="glassmorphism rounded-2xl p-8 border border-cyan-400/20">
            <h2 className="text-xl font-bold text-white mb-6">Conservation Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Line Chart - Species by Region */}
          <div className="glassmorphism rounded-2xl p-8 border border-cyan-400/20 lg:col-span-2">
            <h2 className="text-xl font-bold text-white mb-6">Top Biodiversity Regions</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.7)' }} />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#06b6d4" 
                  dot={{ fill: '#06b6d4', r: 5 }}
                  activeDot={{ r: 7 }}
                  strokeWidth={2}
                  name="Species Count"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphism rounded-xl p-6 border border-emerald-400/20">
            <p className="text-gray-400 text-sm mb-2">Total Regions</p>
            <p className="text-3xl font-bold text-emerald-400">{regionData.length}</p>
          </div>
          
          <div className="glassmorphism rounded-xl p-6 border border-cyan-400/20">
            <p className="text-gray-400 text-sm mb-2">Conservation Categories</p>
            <p className="text-3xl font-bold text-cyan-400">{statusData.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
