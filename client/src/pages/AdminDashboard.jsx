import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminDashboard() {
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/admin/concepts');
        setConcepts(res.data.concepts || res.data || []);
      } catch (err) {
        console.error('Failed to fetch admin data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const categoryMap = {};
  concepts.forEach((c) => {
    categoryMap[c.category] = (categoryMap[c.category] || 0) + 1;
  });
  const categoryEntries = Object.entries(categoryMap);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Concepts</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{concepts.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Categories</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{categoryEntries.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex items-center justify-center">
          <Link
            to="/admin/concepts"
            className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
          >
            Manage Concepts →
          </Link>
        </div>
      </div>

      {/* Concepts by category */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Concepts by Category</h2>
        {categoryEntries.length > 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
            {categoryEntries.map(([category, count]) => (
              <div key={category} className="px-6 py-4 flex items-center justify-between">
                <span className="text-gray-900 font-medium">{category}</span>
                <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                  {count}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No concepts yet.</p>
        )}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-4">
        <Link
          to="/admin/concepts"
          className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
        >
          Manage Concepts
        </Link>
        <Link
          to="/admin/concepts/new"
          className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition"
        >
          Create New Concept
        </Link>
      </div>
    </div>
  );
}
