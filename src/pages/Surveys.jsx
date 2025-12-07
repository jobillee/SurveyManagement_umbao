import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const Surveys = () => {
  const { isAdmin, isStaff } = useAuth();
  const [surveys, setSurveys] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    // Mock data
    setSurveys([
      { 
        id: 1, 
        title: 'CS101 Course Evaluation', 
        description: 'Evaluate the Introduction to Computer Science course',
        responses: 234, 
        status: 'active', 
        created_at: '2024-12-01',
        end_date: '2024-12-15',
        created_by: 'Dr. Sarah Johnson',
        questions_count: 15
      },
      { 
        id: 2, 
        title: 'Course Evaluation - Fall Semester', 
        description: 'General course evaluation for Fall 2024',
        responses: 189, 
        status: 'active', 
        created_at: '2024-11-28',
        end_date: '2024-12-20',
        created_by: 'Admin',
        questions_count: 20
      },
      { 
        id: 3, 
        title: 'Campus Facilities Feedback', 
        description: 'Help us improve campus facilities',
        responses: 156, 
        status: 'closed', 
        created_at: '2024-11-15',
        end_date: '2024-11-28',
        created_by: 'Admin',
        questions_count: 12
      },
      { 
        id: 4, 
        title: 'Library Services Survey', 
        description: 'Feedback on library services and resources',
        responses: 0, 
        status: 'draft', 
        created_at: '2024-12-05',
        end_date: null,
        created_by: 'Admin',
        questions_count: 8
      },
      { 
        id: 5, 
        title: 'Student Wellness Survey', 
        description: 'Mental health and wellness assessment',
        responses: 312, 
        status: 'closed', 
        created_at: '2024-10-01',
        end_date: '2024-10-31',
        created_by: 'Health Services',
        questions_count: 25
      },
    ]);
  };

  const handleDelete = async (surveyId) => {
    console.log('Deleting survey:', surveyId);
    setSurveys(surveys.filter(s => s.id !== surveyId));
    setShowDeleteModal(null);
  };

  const handleStatusChange = async (surveyId, newStatus) => {
    setSurveys(surveys.map(s => 
      s.id === surveyId ? { ...s, status: newStatus } : s
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'closed': return 'bg-gray-100 text-gray-700';
      case 'draft': return 'bg-yellow-100 text-yellow-700';
      case 'archived': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredSurveys = surveys.filter(survey => {
    const matchesSearch = survey.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         survey.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || survey.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              {isAdmin ? 'All Surveys' : 'My Surveys'}
            </h1>
            <p className="text-gray-500">Manage and monitor your surveys</p>
          </div>
          <Link
            to="/surveys/create"
            className="px-6 py-3 rounded-xl font-medium text-white transition-all hover:scale-105 flex items-center gap-2 w-fit"
            style={{ backgroundColor: '#1A1F36' }}
          >
            <span>➕</span>
            <span>Create Survey</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search surveys..."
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
              {['all', 'active', 'draft', 'closed', 'archived'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filterStatus === status 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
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
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(survey.status)}`}>
                  {survey.status.charAt(0).toUpperCase() + survey.status.slice(1)}
                </span>
                <div className="relative group">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    ⋮
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 hidden group-hover:block z-10">
                    <Link 
                      to={`/surveys/${survey.id}/edit`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      ✏️ Edit Survey
                    </Link>
                    <Link 
                      to={`/surveys/${survey.id}/responses`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      📊 View Responses
                    </Link>
                    {survey.status === 'draft' && (
                      <button 
                        onClick={() => handleStatusChange(survey.id, 'active')}
                        className="block w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-gray-50"
                      >
                        🚀 Publish
                      </button>
                    )}
                    {survey.status === 'active' && (
                      <button 
                        onClick={() => handleStatusChange(survey.id, 'closed')}
                        className="block w-full text-left px-4 py-2 text-sm text-orange-600 hover:bg-gray-50"
                      >
                        🔒 Close Survey
                      </button>
                    )}
                    <button 
                      onClick={() => setShowDeleteModal(survey)}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {survey.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {survey.description}
              </p>

              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <span>📝</span>
                  <span>{survey.responses} responses</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>❓</span>
                  <span>{survey.questions_count} questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>👤</span>
                  <span>{survey.created_by}</span>
                </div>
                {survey.end_date && (
                  <div className="flex items-center gap-2">
                    <span>📅</span>
                    <span>Ends: {survey.end_date}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Link
                  to={`/surveys/${survey.id}/responses`}
                  className="flex-1 py-2 text-center rounded-lg font-medium text-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  View Results
                </Link>
                <Link
                  to={`/surveys/${survey.id}/edit`}
                  className="flex-1 py-2 text-center rounded-lg font-medium text-sm text-white transition-colors"
                  style={{ backgroundColor: '#1A1F36' }}
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSurveys.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No surveys found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Create your first survey to get started'}
            </p>
            <Link
              to="/surveys/create"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white"
              style={{ backgroundColor: '#1A1F36' }}
            >
              <span>➕</span>
              <span>Create Survey</span>
            </Link>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div 
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
            onClick={() => setShowDeleteModal(null)}
          >
            <div 
              className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="text-5xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Survey?</h3>
                <p className="text-gray-500 mb-6">
                  Are you sure you want to delete "<strong>{showDeleteModal.title}</strong>"? 
                  This action cannot be undone and all responses will be lost.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowDeleteModal(null)}
                    className="flex-1 py-3 rounded-xl font-medium border border-gray-200 text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(showDeleteModal.id)}
                    className="flex-1 py-3 rounded-xl font-medium text-white bg-red-500 hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Surveys;

