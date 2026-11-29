import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import api from '../services/api';
import ConceptCard from '../components/ConceptCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Dashboard() {
  const { user } = useAuth();
  const [concepts, setConcepts] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [conceptsRes, progressRes] = await Promise.all([
          api.get('/concepts'),
          api.get('/progress/me'),
        ]);
        setConcepts(conceptsRes.data.concepts || conceptsRes.data || []);
        setProgress(progressRes.data.progress || progressRes.data || []);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const completedIds = new Set(
    progress.map((p) => p.concept?._id || p.concept || p.conceptId)
  );
  const totalCount = concepts.length;
  const completedCount = completedIds.size;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const recentConcepts = [...concepts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const continueLearning = concepts
    .filter((c) => !completedIds.has(c._id))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Concepts</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{totalCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{completedCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm text-gray-500">Progress</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{percentage}%</p>
          <div className="mt-3 bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 rounded-full h-2 transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Recently Added */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recently Added</h2>
        {recentConcepts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentConcepts.map((concept) => (
              <ConceptCard
                key={concept._id}
                concept={concept}
                isCompleted={completedIds.has(concept._id)}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No concepts have been added yet.</p>
        )}
      </div>

      {/* Continue Learning */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Continue Learning</h2>
        {continueLearning.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {continueLearning.map((concept) => (
              <ConceptCard
                key={concept._id}
                concept={concept}
                isCompleted={false}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">
            {completedCount === totalCount && totalCount > 0
              ? "🎉 You've completed all concepts! Great job!"
              : 'No concepts available to learn right now.'}
          </p>
        )}
      </div>
    </div>
  );
}
