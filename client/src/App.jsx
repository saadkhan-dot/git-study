import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import ConceptDetail from './pages/ConceptDetail';
import AdminDashboard from './pages/AdminDashboard';
import AdminConcepts from './pages/AdminConcepts';
import AdminConceptForm from './pages/AdminConceptForm';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public routes with MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected student routes with MainLayout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/concepts/:slug" element={<ConceptDetail />} />
          </Route>
        </Route>

        {/* Protected admin routes with AdminLayout */}
        <Route element={<ProtectedRoute requireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/concepts" element={<AdminConcepts />} />
            <Route path="/admin/concepts/new" element={<AdminConceptForm />} />
            <Route path="/admin/concepts/:id/edit" element={<AdminConceptForm />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}
