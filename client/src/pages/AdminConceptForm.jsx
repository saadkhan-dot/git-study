import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminConceptForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    category: '',
    shortDescription: '',
    whatIsIt: '',
    whyUsed: '',
    howItWorks: '',
    implementation: '',
    codeExample: '',
    realWorldApplication: '',
    relatedConcepts: '',
  });

  useEffect(() => {
    if (!isEditing) return;

    const fetchConcept = async () => {
      try {
        const res = await api.get('/admin/concepts');
        const concepts = res.data.concepts || res.data || [];
        const concept = concepts.find((c) => c._id === id);
        if (concept) {
          setForm({
            title: concept.title || '',
            category: concept.category || '',
            shortDescription: concept.shortDescription || '',
            whatIsIt: concept.whatIsIt || '',
            whyUsed: concept.whyUsed || '',
            howItWorks: concept.howItWorks || '',
            implementation: concept.implementation || '',
            codeExample: concept.codeExample || '',
            realWorldApplication: concept.realWorldApplication || '',
            relatedConcepts: Array.isArray(concept.relatedConcepts)
              ? concept.relatedConcepts.join(', ')
              : concept.relatedConcepts || '',
          });
        }
      } catch (err) {
        console.error('Failed to fetch concept', err);
        setError('Failed to load concept data.');
      } finally {
        setLoading(false);
      }
    };
    fetchConcept();
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const payload = {
      ...form,
      relatedConcepts: form.relatedConcepts
        ? form.relatedConcepts.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
    };

    try {
      if (isEditing) {
        await api.put(`/admin/concepts/${id}`, payload);
      } else {
        await api.post('/admin/concepts', payload);
      }
      navigate('/admin/concepts');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save concept. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const inputClass =
    'w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        {isEditing ? 'Edit Concept' : 'Create Concept'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="e.g. React Hooks"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className={inputClass}
            placeholder="e.g. React"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
          <textarea
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            required
            rows={2}
            className={inputClass}
            placeholder="Brief description of the concept"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">What is it?</label>
          <textarea
            name="whatIsIt"
            value={form.whatIsIt}
            onChange={handleChange}
            required
            rows={4}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Why is it used?</label>
          <textarea
            name="whyUsed"
            value={form.whyUsed}
            onChange={handleChange}
            required
            rows={4}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">How does it work?</label>
          <textarea
            name="howItWorks"
            value={form.howItWorks}
            onChange={handleChange}
            required
            rows={4}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Implementation</label>
          <textarea
            name="implementation"
            value={form.implementation}
            onChange={handleChange}
            required
            rows={4}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Code Example</label>
          <textarea
            name="codeExample"
            value={form.codeExample}
            onChange={handleChange}
            required
            rows={6}
            className={`${inputClass} font-mono`}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Real-World Application</label>
          <textarea
            name="realWorldApplication"
            value={form.realWorldApplication}
            onChange={handleChange}
            required
            rows={4}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Related Concepts <span className="text-gray-400 font-normal">(comma-separated)</span>
          </label>
          <input
            name="relatedConcepts"
            value={form.relatedConcepts}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. useState, useEffect, Custom Hooks"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting
              ? 'Saving...'
              : isEditing
              ? 'Update Concept'
              : 'Create Concept'}
          </button>
          <Link
            to="/admin/concepts"
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
