import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import CodeBlock from '../components/CodeBlock';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ConceptDetail() {
  const { slug } = useParams();
  const [concept, setConcept] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [conceptRes, progressRes] = await Promise.all([
          api.get(`/concepts/${slug}`),
          api.get('/progress/me'),
        ]);
        const conceptData = conceptRes.data.concept || conceptRes.data;
        setConcept(conceptData);

        const progressList = progressRes.data.progress || progressRes.data || [];
        const isCompleted = progressList.some(
          (p) => (p.concept?._id || p.concept || p.conceptId) === conceptData._id
        );
        setCompleted(isCompleted);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        }
        console.error('Failed to fetch concept', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  const toggleComplete = async () => {
    if (!concept || toggling) return;
    setToggling(true);
    try {
      if (completed) {
        await api.delete(`/progress/${concept._id}`);
        setCompleted(false);
      } else {
        await api.post(`/progress/${concept._id}`);
        setCompleted(true);
      }
    } catch (err) {
      console.error('Failed to toggle progress', err);
    } finally {
      setToggling(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (notFound || !concept) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-900">Concept Not Found</h2>
        <p className="text-gray-500 mt-2">The concept you're looking for doesn't exist.</p>
        <Link
          to="/explore"
          className="inline-block mt-4 text-indigo-600 hover:text-indigo-700 font-medium"
        >
          ← Back to Explore
        </Link>
      </div>
    );
  }

  const toSlug = (title) => title.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back link */}
      <Link
        to="/explore"
        className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition"
      >
        ← Back to Explore
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
            {concept.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">{concept.title}</h1>
          <p className="text-lg text-gray-600 mt-2">{concept.shortDescription}</p>
        </div>
        <div className="flex-shrink-0">
          {completed ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-emerald-600 font-medium">Completed ✓</span>
              <button
                onClick={toggleComplete}
                disabled={toggling}
                className="px-4 py-2 text-sm border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-medium transition disabled:opacity-50"
              >
                Mark as Incomplete
              </button>
            </div>
          ) : (
            <button
              onClick={toggleComplete}
              disabled={toggling}
              className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition disabled:opacity-50"
            >
              Mark as Complete
            </button>
          )}
        </div>
      </div>

      {/* Content sections */}
      {concept.whatIsIt && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">What is it?</h2>
          <p className="text-gray-700 whitespace-pre-line">{concept.whatIsIt}</p>
        </section>
      )}

      {concept.whyUsed && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Why is it used?</h2>
          <p className="text-gray-700 whitespace-pre-line">{concept.whyUsed}</p>
        </section>
      )}

      {concept.howItWorks && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">How does it work?</h2>
          <p className="text-gray-700 whitespace-pre-line">{concept.howItWorks}</p>
        </section>
      )}

      {concept.implementation && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Implementation</h2>
          <p className="text-gray-700 whitespace-pre-line">{concept.implementation}</p>
        </section>
      )}

      {concept.codeExample && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Code Example</h2>
          <CodeBlock code={concept.codeExample} language={concept.codeLanguage || 'javascript'} />
        </section>
      )}

      {concept.realWorldApplication && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Real-World Application</h2>
          <p className="text-gray-700 whitespace-pre-line">{concept.realWorldApplication}</p>
        </section>
      )}

      {concept.relatedConcepts && concept.relatedConcepts.length > 0 && (
        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Related Concepts</h2>
          <div className="flex flex-wrap gap-2">
            {concept.relatedConcepts.map((related) => (
              <Link
                key={related}
                to={`/concepts/${toSlug(related)}`}
                className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition"
              >
                {related}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
