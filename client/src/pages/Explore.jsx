import React, { useEffect, useState, useMemo } from 'react';
import api from '../services/api';
import ConceptCard from '../components/ConceptCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Explore() {
  const [concepts, setConcepts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [conceptsRes, categoriesRes, progressRes] = await Promise.all([
          api.get('/concepts'),
          api.get('/concepts/categories'),
          api.get('/progress/me'),
        ]);
        setConcepts(conceptsRes.data.concepts || conceptsRes.data || []);
        setCategories(categoriesRes.data.categories || categoriesRes.data || []);
        setProgress(progressRes.data.progress || progressRes.data || []);
      } catch (err) {
        console.error('Failed to fetch explore data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const completedIds = useMemo(
    () => new Set(progress.map((p) => p.concept?._id || p.concept || p.conceptId)),
    [progress]
  );

  const filteredConcepts = useMemo(() => {
    return concepts.filter((c) => {
      const matchesSearch = search === '' || c.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [concepts, search, activeCategory]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Explore Concepts</h1>

      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        <input
          type="text"
          placeholder="Search concepts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
        />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveCategory('All')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
            activeCategory === 'All'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500">Showing {filteredConcepts.length} concepts</p>

      {/* Results grid */}
      {filteredConcepts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConcepts.map((concept) => (
            <ConceptCard
              key={concept._id}
              concept={concept}
              isCompleted={completedIds.has(concept._id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No concepts found</p>
          <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
        </div>
      )}
    </div>
  );
}
