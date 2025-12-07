import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import DashboardLayout from '../components/Layout/DashboardLayout';

const MyResponses = () => {
  const location = useLocation();
  const [responses, setResponses] = useState([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    if (location.state?.submitted) {
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
    fetchResponses();
  }, [location]);

  const fetchResponses = async () => {
    // Mock data
    setResponses([
      {
        id: 1,
        survey: {
          title: 'CS101 Course Evaluation',
          instructor: 'Dr. Sarah Johnson',
        },
        completed_at: '2024-12-06 14:30',
        status: 'completed',
        questions_answered: 15,
        total_questions: 15,
      },
      {
        id: 2,
        survey: {
          title: 'Math 201 Mid-term Feedback',
          instructor: 'Prof. David Lee',
        },
        completed_at: '2024-12-01 10:15',
        status: 'completed',
        questions_answered: 20,
        total_questions: 20,
      },
      {
        id: 3,
        survey: {
          title: 'Student Wellness Survey',
          instructor: 'Health Services',
        },
        completed_at: '2024-11-28 09:45',
        status: 'completed',
        questions_answered: 25,
        total_questions: 25,
      },
      {
        id: 4,
        survey: {
          title: 'Online Learning Experience',
          instructor: 'Academic Affairs',
        },
        completed_at: '2024-11-20 16:20',
        status: 'completed',
        questions_answered: 18,
        total_questions: 18,
      },
      {
        id: 5,
        survey: {
          title: 'Campus Dining Survey',
          instructor: 'Student Services',
        },
        completed_at: null,
        status: 'in_progress',
        questions_answered: 5,
        total_questions: 10,
      },
    ]);
  };

  const completedResponses = responses.filter(r => r.status === 'completed');
  const inProgressResponses = responses.filter(r => r.status === 'in_progress');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Success Message */}
        {showSuccessMessage && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <h4 className="font-semibold text-green-800">Response Submitted Successfully!</h4>
              <p className="text-sm text-green-600">Thank you for your valuable feedback.</p>
            </div>
          </div>
        )}

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            My Responses
          </h1>
          <p className="text-gray-500">View your survey submission history</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl p-5 text-white">
            <div className="text-3xl mb-2">✅</div>
            <div className="text-2xl font-bold">{completedResponses.length}</div>
            <div className="text-white/80 text-sm">Completed Surveys</div>
          </div>
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-5 text-white">
            <div className="text-3xl mb-2">⏳</div>
            <div className="text-2xl font-bold">{inProgressResponses.length}</div>
            <div className="text-white/80 text-sm">In Progress</div>
          </div>
          <div className="bg-gradient-to-r from-teal-400 to-cyan-500 rounded-2xl p-5 text-white">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold">{responses.length}</div>
            <div className="text-white/80 text-sm">Total Surveys</div>
          </div>
        </div>

        {/* In Progress */}
        {inProgressResponses.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span>⏳</span>
              <span>In Progress</span>
            </h3>
            <div className="space-y-3">
              {inProgressResponses.map((response) => (
                <div 
                  key={response.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-yellow-50 border border-yellow-200"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">{response.survey.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                      <span>👨‍🏫 {response.survey.instructor}</span>
                      <span>📝 {response.questions_answered}/{response.total_questions} answered</span>
                    </div>
                    {/* Progress bar */}
                    <div className="mt-2 w-48">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-yellow-500 h-1.5 rounded-full"
                          style={{ width: `${(response.questions_answered / response.total_questions) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/survey/${response.id}/answer`}
                    className="px-4 py-2 rounded-lg font-medium text-white text-sm"
                    style={{ backgroundColor: '#1A1F36' }}
                  >
                    Continue
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Responses */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span>✅</span>
            <span>Completed Surveys</span>
          </h3>
          
          {completedResponses.length > 0 ? (
            <div className="space-y-3">
              {completedResponses.map((response) => (
                <div 
                  key={response.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600">✓</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">{response.survey.title}</h4>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <span>👨‍🏫 {response.survey.instructor}</span>
                        <span>📅 {response.completed_at}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-teal-500 hover:text-teal-600 text-sm font-medium">
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📋</div>
              <p className="text-gray-500">No completed surveys yet</p>
              <Link 
                to="/available-surveys"
                className="text-teal-500 hover:text-teal-600 text-sm font-medium"
              >
                Browse available surveys →
              </Link>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl flex-shrink-0">
              ℹ️
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">About Your Responses</h4>
              <p className="text-sm text-gray-600">
                Your survey responses are securely stored and used only for the purposes stated in each survey. 
                Anonymous surveys do not store any identifying information. You can view your response history 
                at any time, but you cannot modify submitted responses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyResponses;

