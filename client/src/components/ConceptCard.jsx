import React from 'react';
import { Link } from 'react-router-dom';

export default function ConceptCard({ concept, isCompleted }) {
  return (
    <Link
      to={`/concepts/${concept.slug}`}
      className="block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-indigo-200 transition-all duration-200 relative"
    >
      {isCompleted && (
        <span className="absolute top-4 right-4 flex items-center justify-center w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full text-sm font-bold">
          ✓
        </span>
      )}
      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
        {concept.category}
      </span>
      <h3 className="text-lg font-semibold text-gray-900 mt-3">{concept.title}</h3>
      <p className="text-sm text-gray-500 mt-2 line-clamp-2">{concept.shortDescription}</p>
    </Link>
  );
}
