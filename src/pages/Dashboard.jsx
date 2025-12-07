import React from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/Layout/DashboardLayout';
import AdminDashboard from './dashboards/AdminDashboard';
import StaffDashboard from './dashboards/StaffDashboard';
import StudentDashboard from './dashboards/StudentDashboard';

const Dashboard = () => {
  const { isAdmin, isStaff, isStudent, profile, loading } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // If no profile exists, show a default view
  if (!profile) {
    return (
      <DashboardLayout>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="text-6xl mb-4">👋</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to InsightHub!</h2>
          <p className="text-gray-500 mb-6">
            Your profile is being set up. Please wait a moment or try refreshing the page.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-xl font-medium text-white transition-all hover:opacity-90"
            style={{ backgroundColor: '#1A1F36' }}
          >
            Refresh Page
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {isAdmin && <AdminDashboard />}
      {isStaff && <StaffDashboard />}
      {isStudent && <StudentDashboard />}
      
      {/* Fallback if role is not recognized */}
      {!isAdmin && !isStaff && !isStudent && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {profile.full_name}!</h2>
            <p className="text-gray-500 mb-4">
              Your role: <span className="font-semibold">{profile.role || 'Not assigned'}</span>
            </p>
            <p className="text-sm text-gray-400">
              Please contact an administrator if you need role assignment.
            </p>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
