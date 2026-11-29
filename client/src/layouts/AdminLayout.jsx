import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function AdminLayout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const sidebarLinkClass = (path) =>
    `block px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive(path)
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 p-4 min-h-[calc(100vh-64px)]">
          <nav className="space-y-1">
            <Link to="/admin" className={sidebarLinkClass('/admin')}>
              Dashboard
            </Link>
            <Link to="/admin/concepts" className={sidebarLinkClass('/admin/concepts')}>
              Manage Concepts
            </Link>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 lg:p-8 bg-gray-50 min-h-[calc(100vh-64px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
