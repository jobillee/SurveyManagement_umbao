import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const StaffDashboard = () => {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    mySurveys: 0,
    totalResponses: 0,
    pendingReviews: 0,
    completionRate: 0
  });
  const [mySurveys, setMySurveys] = useState([]);
  const [recentResponses, setRecentResponses] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    // Mock data for demonstration
    setStats({
      mySurveys: 8,
      totalResponses: 342,
      pendingReviews: 15,
      completionRate: 78
    });

    setMySurveys([
      { id: 1, title: 'CS101 Course Evaluation', responses: 45, target: 60, status: 'active', deadline: '2024-12-15' },
      { id: 2, title: 'Lab Equipment Feedback', responses: 23, target: 30, status: 'active', deadline: '2024-12-10' },
      { id: 3, title: 'Teaching Method Survey', responses: 67, target: 50, status: 'closed', deadline: '2024-12-01' },
      { id: 4, title: 'Student Support Services', responses: 0, target: 40, status: 'draft', deadline: '2024-12-20' },
    ]);

    setRecentResponses([
      { id: 1, survey: 'CS101 Course Evaluation', student: 'Anonymous', time: '5 mins ago' },
      { id: 2, survey: 'Lab Equipment Feedback', student: 'Anonymous', time: '15 mins ago' },
      { id: 3, survey: 'CS101 Course Evaluation', student: 'Anonymous', time: '1 hour ago' },
    ]);

    setNotifications([
      { id: 1, message: 'Survey "CS101 Course Evaluation" received 10 new responses', time: '2 hours ago', type: 'success' },
      { id: 2, message: 'Deadline approaching for "Lab Equipment Feedback"', time: '5 hours ago', type: 'warning' },
      { id: 3, message: 'AI analysis complete for "Teaching Method Survey"', time: '1 day ago', type: 'info' },
    ]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'closed': return 'bg-gray-100 text-gray-700';
      case 'draft': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '📌';
    }
  };

  const statCards = [
    { 
      label: 'My Surveys', 
      value: stats.mySurveys, 
      icon: '📋', 
      color: 'from-blue-500 to-indigo-600' 
    },
    { 
      label: 'Total Responses', 
      value: stats.totalResponses, 
      icon: '📝', 
      color: 'from-teal-400 to-cyan-500' 
    },
    { 
      label: 'Pending Reviews', 
      value: stats.pendingReviews, 
      icon: '👁️', 
      color: 'from-orange-400 to-amber-500' 
    },
    { 
      label: 'Completion Rate', 
      value: `${stats.completionRate}%`, 
      icon: '📊', 
      color: 'from-green-400 to-emerald-500' 
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div 
            key={index}
            className="relative overflow-hidden rounded-2xl p-6 text-white shadow-lg"
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${stat.color}`}></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{stat.icon}</span>
              </div>
              <h3 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
              </h3>
              <p className="text-white/80 text-sm" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link 
          to="/create-survey"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-500 flex items-center justify-center text-white text-xl">
            ➕
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Create Survey
            </h4>
            <p className="text-sm text-gray-500">New questionnaire</p>
          </div>
        </Link>
        
        <Link 
          to="/analytics"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center text-white text-xl">
            🤖
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              AI Analysis
            </h4>
            <p className="text-sm text-gray-500">Get insights</p>
          </div>
        </Link>
        
        <Link 
          to="/reports"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-400 to-pink-500 flex items-center justify-center text-white text-xl">
            📄
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Generate Report
            </h4>
            <p className="text-sm text-gray-500">Export to PDF</p>
          </div>
        </Link>
        
        <Link 
          to="/send-reminder"
          className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xl">
            🔔
          </div>
          <div>
            <h4 className="font-semibold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Send Reminder
            </h4>
            <p className="text-sm text-gray-500">Notify students</p>
          </div>
        </Link>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Surveys */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              My Surveys
            </h3>
            <Link 
              to="/my-surveys"
              className="text-teal-500 hover:text-teal-600 text-sm font-medium"
            >
              View All →
            </Link>
          </div>
          
          <div className="space-y-4">
            {mySurveys.map((survey) => (
              <div 
                key={survey.id}
                className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {survey.title}
                  </h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(survey.status)}`}>
                    {survey.status.charAt(0).toUpperCase() + survey.status.slice(1)}
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="flex justify-between text-sm text-gray-500 mb-1">
                    <span>{survey.responses} / {survey.target} responses</span>
                    <span>{Math.round((survey.responses / survey.target) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-teal-400 to-cyan-500 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min((survey.responses / survey.target) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>📅 Deadline: {survey.deadline}</span>
                  <Link 
                    to={`/survey/${survey.id}`}
                    className="text-teal-500 hover:text-teal-600 font-medium ml-auto"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Responses */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Recent Responses
            </h3>
            <div className="space-y-3">
              {recentResponses.map((response) => (
                <div key={response.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 flex items-center justify-center text-white text-sm">
                    👤
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{response.survey}</p>
                    <p className="text-xs text-gray-500">{response.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Notifications
            </h3>
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link 
              to="/notifications"
              className="block text-center text-teal-500 hover:text-teal-600 text-sm font-medium mt-4"
            >
              View All Notifications →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;

