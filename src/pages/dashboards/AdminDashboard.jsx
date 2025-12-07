import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSurveys: 0,
    totalResponses: 0,
    activeUsers: 0
  });
  const [recentSurveys, setRecentSurveys] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    // Fetch stats - in production, these would be real queries
    // For now, using mock data for demonstration
    setStats({
      totalUsers: 156,
      totalSurveys: 42,
      totalResponses: 1284,
      activeUsers: 89
    });

    setRecentSurveys([
      { id: 1, title: 'Student Satisfaction Survey 2024', responses: 234, status: 'active', date: '2024-12-05' },
      { id: 2, title: 'Course Evaluation - Fall Semester', responses: 189, status: 'active', date: '2024-12-03' },
      { id: 3, title: 'Campus Facilities Feedback', responses: 156, status: 'closed', date: '2024-11-28' },
      { id: 4, title: 'Library Services Survey', responses: 98, status: 'draft', date: '2024-12-01' },
    ]);

    setRecentUsers([
      { id: 1, name: 'John Smith', email: 'john.smith@email.com', role: 'student', date: '2024-12-07' },
      { id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', role: 'staff', date: '2024-12-06' },
      { id: 3, name: 'Mike Wilson', email: 'mike.w@email.com', role: 'student', date: '2024-12-06' },
    ]);
  };

  const statCards = [
    { 
      label: 'Total Users', 
      value: stats.totalUsers, 
      icon: '👥', 
      change: '+12%',
      color: 'from-violet-500 to-purple-600' 
    },
    { 
      label: 'Active Surveys', 
      value: stats.totalSurveys, 
      icon: '📋', 
      change: '+8%',
      color: 'from-teal-400 to-cyan-500' 
    },
    { 
      label: 'Total Responses', 
      value: stats.totalResponses, 
      icon: '📝', 
      change: '+23%',
      color: 'from-orange-400 to-pink-500' 
    },
    { 
      label: 'Active Users', 
      value: stats.activeUsers, 
      icon: '🟢', 
      change: '+5%',
      color: 'from-green-400 to-emerald-500' 
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'closed': return 'bg-gray-100 text-gray-700';
      case 'draft': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700';
      case 'staff': return 'bg-blue-100 text-blue-700';
      case 'student': return 'bg-teal-100 text-teal-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div 
            key={index}
            className="relative overflow-hidden rounded-2xl p-6 text-white shadow-lg"
            style={{ 
              background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
            }}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${stat.color}`}></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{stat.icon}</span>
                <span className="text-sm font-medium px-2 py-1 rounded-full bg-white/20">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {stat.value.toLocaleString()}
              </h3>
              <p className="text-white/80 text-sm" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link 
          to="/users/new"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center text-white text-xl">
            ➕
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Add New User
            </h4>
            <p className="text-sm text-gray-500">Create user account</p>
          </div>
        </Link>
        
        <Link 
          to="/surveys/create"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-500 flex items-center justify-center text-white text-xl">
            📋
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Create Survey
            </h4>
            <p className="text-sm text-gray-500">Design new survey</p>
          </div>
        </Link>
        
        <Link 
          to="/analytics"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-400 to-pink-500 flex items-center justify-center text-white text-xl">
            🤖
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              AI Analytics
            </h4>
            <p className="text-sm text-gray-500">View insights</p>
          </div>
        </Link>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Surveys */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Recent Surveys
            </h3>
            <Link 
              to="/surveys"
              className="text-teal-500 hover:text-teal-600 text-sm font-medium"
            >
              View All →
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentSurveys.map((survey) => (
              <div 
                key={survey.id}
                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800 mb-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {survey.title}
                  </h4>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span>📝 {survey.responses} responses</span>
                    <span>📅 {survey.date}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(survey.status)}`}>
                  {survey.status.charAt(0).toUpperCase() + survey.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Recent Users
            </h3>
            <Link 
              to="/users"
              className="text-teal-500 hover:text-teal-600 text-sm font-medium"
            >
              View All →
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentUsers.map((user) => (
              <div 
                key={user.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {user.name}
                  </h4>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Response Chart Placeholder */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
          Response Trends
        </h3>
        <div className="h-64 flex items-center justify-center bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
          <div className="text-center">
            <span className="text-4xl mb-2 block">📈</span>
            <p className="text-gray-500">Response analytics chart</p>
            <p className="text-sm text-gray-400">Connect to view real-time data</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

