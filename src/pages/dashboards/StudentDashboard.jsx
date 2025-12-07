import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    availableSurveys: 0,
    completedSurveys: 0,
    pendingSurveys: 0
  });
  const [availableSurveys, setAvailableSurveys] = useState([]);
  const [completedSurveys, setCompletedSurveys] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    // Mock data for demonstration
    setStats({
      availableSurveys: 5,
      completedSurveys: 12,
      pendingSurveys: 3
    });

    setAvailableSurveys([
      { 
        id: 1, 
        title: 'CS101 Course Evaluation', 
        description: 'Please share your feedback about the Introduction to Computer Science course.',
        instructor: 'Dr. Smith',
        deadline: '2024-12-15',
        estimatedTime: '5-10 mins',
        questions: 15,
        isUrgent: true
      },
      { 
        id: 2, 
        title: 'Library Services Feedback', 
        description: 'Help us improve library services and resources.',
        instructor: 'Admin',
        deadline: '2024-12-20',
        estimatedTime: '3-5 mins',
        questions: 8,
        isUrgent: false
      },
      { 
        id: 3, 
        title: 'Campus Dining Survey', 
        description: 'Share your experience with campus dining facilities.',
        instructor: 'Admin',
        deadline: '2024-12-25',
        estimatedTime: '5 mins',
        questions: 10,
        isUrgent: false
      },
    ]);

    setCompletedSurveys([
      { id: 1, title: 'Math 201 Mid-term Feedback', completedAt: '2024-12-01', score: null },
      { id: 2, title: 'Student Wellness Survey', completedAt: '2024-11-28', score: null },
      { id: 3, title: 'Online Learning Experience', completedAt: '2024-11-20', score: null },
    ]);
  };

  const statCards = [
    { 
      label: 'Available Surveys', 
      value: stats.availableSurveys, 
      icon: '📋', 
      color: 'from-teal-400 to-cyan-500',
      description: 'Waiting for your response'
    },
    { 
      label: 'Completed', 
      value: stats.completedSurveys, 
      icon: '✅', 
      color: 'from-green-400 to-emerald-500',
      description: 'Surveys you\'ve finished'
    },
    { 
      label: 'Pending', 
      value: stats.pendingSurveys, 
      icon: '⏳', 
      color: 'from-orange-400 to-amber-500',
      description: 'In progress'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div 
        className="relative overflow-hidden rounded-2xl p-8 text-white"
        style={{ 
          background: 'linear-gradient(135deg, #1A1F36 0%, #2D3748 100%)'
        }}
      >
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Hello, {profile?.full_name?.split(' ')[0] || 'Student'}! 👋
          </h2>
          <p className="text-gray-300 mb-4" style={{ fontFamily: 'Quicksand, sans-serif' }}>
            Your voice matters! Complete surveys to help improve your educational experience.
          </p>
          <Link 
            to="/available-surveys"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all hover:scale-105"
            style={{ backgroundColor: '#5EE6C5', color: '#1A1F36' }}
          >
            <span>View Available Surveys</span>
            <span>→</span>
          </Link>
        </div>
        <div className="absolute right-0 top-0 w-64 h-64 opacity-10">
          <div className="w-full h-full rounded-full bg-white transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                {stat.value}
              </h3>
              <p className="text-white/90 font-medium" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                {stat.label}
              </p>
              <p className="text-white/70 text-sm mt-1">
                {stat.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Available Surveys */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Available Surveys
            </h3>
            <p className="text-sm text-gray-500">Complete these surveys to share your feedback</p>
          </div>
          <Link 
            to="/available-surveys"
            className="text-teal-500 hover:text-teal-600 text-sm font-medium"
          >
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableSurveys.map((survey) => (
            <div 
              key={survey.id}
              className="p-5 rounded-xl border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all relative"
            >
              {survey.isUrgent && (
                <span className="absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-600">
                  ⚡ Urgent
                </span>
              )}
              
              <h4 className="font-semibold text-gray-800 mb-2 pr-16" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {survey.title}
              </h4>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {survey.description}
              </p>
              
              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <span>👨‍🏫</span>
                  <span>{survey.instructor}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📅</span>
                  <span>Due: {survey.deadline}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⏱️</span>
                  <span>{survey.estimatedTime} • {survey.questions} questions</span>
                </div>
              </div>
              
              <Link 
                to={`/survey/${survey.id}/answer`}
                className="block w-full py-2.5 text-center rounded-lg font-medium transition-all hover:scale-[1.02]"
                style={{ 
                  backgroundColor: '#1A1F36', 
                  color: '#FFFFFF',
                  fontFamily: 'Open Sans, sans-serif'
                }}
              >
                Start Survey
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Completed Surveys */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Recently Completed
          </h3>
          <Link 
            to="/my-responses"
            className="text-teal-500 hover:text-teal-600 text-sm font-medium"
          >
            View All →
          </Link>
        </div>
        
        <div className="space-y-3">
          {completedSurveys.map((survey) => (
            <div 
              key={survey.id}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-green-600">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {survey.title}
                  </h4>
                  <p className="text-sm text-gray-500">Completed on {survey.completedAt}</p>
                </div>
              </div>
              <Link 
                to={`/response/${survey.id}`}
                className="text-teal-500 hover:text-teal-600 text-sm font-medium"
              >
                View Response →
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* AI Helper Tip */}
      <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center text-white text-xl flex-shrink-0">
            🤖
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              AI-Powered Assistance
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Need help answering survey questions? Our AI assistant can suggest thoughtful responses based on the question context. Look for the ✨ button when answering surveys!
            </p>
            <Link 
              to="/help/ai-assistant"
              className="text-violet-600 hover:text-violet-700 text-sm font-medium"
            >
              Learn more about AI assistance →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

