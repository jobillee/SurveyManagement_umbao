import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const AvailableSurveys = () => {
  const { profile } = useAuth();
  const [surveys, setSurveys] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    // Mock data for demonstration
    setSurveys([
      { 
        id: 1, 
        title: 'CS101 Course Evaluation', 
        description: 'Please share your feedback about the Introduction to Computer Science course. Your responses will help us improve the learning experience.',
        instructor: 'Dr. Sarah Johnson',
        department: 'Computer Science',
        deadline: '2024-12-15',
        estimatedTime: '5-10 mins',
        questions: 15,
        isUrgent: true,
        status: 'new'
      },
      { 
        id: 2, 
        title: 'Library Services Feedback', 
        description: 'Help us improve library services, resources, and facilities. Your input is valuable for enhancing your study experience.',
        instructor: 'Admin',
        department: 'Administration',
        deadline: '2024-12-20',
        estimatedTime: '3-5 mins',
        questions: 8,
        isUrgent: false,
        status: 'new'
      },
      { 
        id: 3, 
        title: 'Campus Dining Survey', 
        description: 'Share your experience with campus dining facilities, food quality, and service. Help us serve you better!',
        instructor: 'Admin',
        department: 'Student Services',
        deadline: '2024-12-25',
        estimatedTime: '5 mins',
        questions: 10,
        isUrgent: false,
        status: 'new'
      },
      { 
        id: 4, 
        title: 'Math 201 Mid-term Feedback', 
        description: 'Provide feedback on the Mathematics 201 course content, teaching methods, and overall experience.',
        instructor: 'Prof. David Lee',
        department: 'Mathematics',
        deadline: '2024-12-18',
        estimatedTime: '8-10 mins',
        questions: 20,
        isUrgent: false,
        status: 'in_progress'
      },
      { 
        id: 5, 
        title: 'Student Wellness Check', 
        description: 'This confidential survey helps us understand student wellness and mental health needs on campus.',
        instructor: 'Health Services',
        department: 'Student Health',
        deadline: '2024-12-30',
        estimatedTime: '10-15 mins',
        questions: 25,
        isUrgent: false,
        status: 'new'
      },
    ]);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">New</span>;
      case 'in_progress':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">In Progress</span>;
      case 'completed':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Completed</span>;
      default:
        return null;
    }
  };

  const filteredSurveys = surveys.filter(survey => {
    const matchesSearch = survey.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         survey.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         survey.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'urgent' && survey.isUrgent) ||
                         (filterType === 'in_progress' && survey.status === 'in_progress') ||
                         (filterType === 'new' && survey.status === 'new');
    return matchesSearch && matchesFilter;
  });

  const urgentSurveys = surveys.filter(s => s.isUrgent);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Available Surveys
          </h1>
          <p className="text-gray-500">Complete surveys to share your valuable feedback</p>
        </div>

        {/* Urgent Surveys Alert */}
        {urgentSurveys.length > 0 && (
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-200 p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <h3 className="font-semibold text-red-800">Urgent Surveys</h3>
                <p className="text-sm text-red-600">
                  You have {urgentSurveys.length} survey{urgentSurveys.length > 1 ? 's' : ''} with approaching deadlines
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search surveys by title, description, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </span>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {[
                { value: 'all', label: 'All' },
                { value: 'urgent', label: '⚡ Urgent' },
                { value: 'new', label: 'New' },
                { value: 'in_progress', label: 'In Progress' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setFilterType(filter.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filterType === filter.value 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Surveys Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSurveys.map((survey) => (
            <div 
              key={survey.id}
              className={`bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition-all ${
                survey.isUrgent ? 'border-red-200' : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                {getStatusBadge(survey.status)}
                {survey.isUrgent && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-600">
                    ⚡ Urgent
                  </span>
                )}
              </div>

              <h3 className="font-semibold text-gray-800 mb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {survey.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {survey.description}
              </p>

              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <span>👨‍🏫</span>
                  <span>{survey.instructor}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🏢</span>
                  <span>{survey.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📅</span>
                  <span className={survey.isUrgent ? 'text-red-600 font-medium' : ''}>
                    Due: {survey.deadline}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⏱️</span>
                  <span>{survey.estimatedTime} • {survey.questions} questions</span>
                </div>
              </div>

              <Link
                to={`/survey/${survey.id}/answer`}
                className="block w-full py-3 text-center rounded-xl font-medium text-white transition-all hover:opacity-90"
                style={{ backgroundColor: '#1A1F36' }}
              >
                {survey.status === 'in_progress' ? 'Continue Survey' : 'Start Survey'}
              </Link>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSurveys.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No surveys available</h3>
            <p className="text-gray-500">
              {searchTerm || filterType !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Check back later for new surveys'}
            </p>
          </div>
        )}

        {/* Info Card */}
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl border border-teal-200 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 flex items-center justify-center text-white text-xl flex-shrink-0">
              💡
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Why Your Feedback Matters</h4>
              <p className="text-sm text-gray-600">
                Your responses help improve courses, facilities, and services. Survey responses are often anonymous and all feedback is carefully reviewed to make meaningful improvements to your educational experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AvailableSurveys;

