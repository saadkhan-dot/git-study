import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `text-sm transition ${
      isActive(path)
        ? 'text-indigo-600 font-medium'
        : 'text-gray-600 hover:text-gray-900'
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/dashboard" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <span>📘</span>
            <span>Study</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                <Link to="/login" className={linkClass('/login')}>Login</Link>
                <Link to="/register" className={linkClass('/register')}>Register</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>
                <Link to="/explore" className={linkClass('/explore')}>Explore</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className={linkClass('/admin')}>Admin</Link>
                )}
                <span className="text-sm text-gray-700 font-medium">{user.name}</span>
                <button
                  onClick={logout}
                  className="text-sm text-gray-500 hover:text-red-500 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-2">
          {!user ? (
            <>
              <Link to="/login" className={`block ${linkClass('/login')}`} onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" className={`block ${linkClass('/register')}`} onClick={() => setMobileOpen(false)}>Register</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className={`block ${linkClass('/dashboard')}`} onClick={() => setMobileOpen(false)}>Dashboard</Link>
              <Link to="/explore" className={`block ${linkClass('/explore')}`} onClick={() => setMobileOpen(false)}>Explore</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className={`block ${linkClass('/admin')}`} onClick={() => setMobileOpen(false)}>Admin</Link>
              )}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                <span className="text-sm text-gray-700 font-medium">{user.name}</span>
                <button
                  onClick={() => { setMobileOpen(false); logout(); }}
                  className="text-sm text-gray-500 hover:text-red-500 transition"
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
