import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const AIAnalytics = () => {
  const { isAdmin, isStaff } = useAuth();
  const [selectedSurvey, setSelectedSurvey] = useState(null);
  const [surveys, setSurveys] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    // Mock data for demonstration
    setSurveys([
      { id: 1, title: 'CS101 Course Evaluation', responses: 234, status: 'active' },
      { id: 2, title: 'Course Evaluation - Fall Semester', responses: 189, status: 'active' },
      { id: 3, title: 'Campus Facilities Feedback', responses: 156, status: 'closed' },
      { id: 4, title: 'Library Services Survey', responses: 98, status: 'closed' },
      { id: 5, title: 'Student Wellness Survey', responses: 312, status: 'closed' },
    ]);
  };

  const runAnalysis = async () => {
    if (!selectedSurvey) return;
    
    setAnalyzing(true);
    
    // Simulate AI analysis - in production, this would call Google AI API
    setTimeout(() => {
      setAnalysis({
        summary: {
          totalResponses: selectedSurvey.responses,
          completionRate: 87,
          averageTime: '4.5 minutes',
          sentiment: 'Positive'
        },
        sentimentBreakdown: {
          positive: 68,
          neutral: 22,
          negative: 10
        },
        keyInsights: [
          {
            type: 'positive',
            title: 'High Course Satisfaction',
            description: '78% of students rated the course quality as "Good" or "Excellent", indicating strong overall satisfaction with the curriculum and teaching methods.'
          },
          {
            type: 'positive',
            title: 'Effective Lab Sessions',
            description: 'Lab sessions were highlighted as the most valuable aspect of the course, with 85% of students finding them "Very Helpful" for practical learning.'
          },
          {
            type: 'suggestion',
            title: 'More Practice Exercises Requested',
            description: '45% of respondents suggested adding more coding practice exercises and real-world project examples to reinforce theoretical concepts.'
          },
          {
            type: 'warning',
            title: 'Office Hours Accessibility',
            description: '32% of students indicated difficulty in accessing office hours due to scheduling conflicts. Consider offering additional time slots or virtual options.'
          }
        ],
        topicAnalysis: [
          { topic: 'Course Content', sentiment: 82, mentions: 156 },
          { topic: 'Instructor Teaching', sentiment: 89, mentions: 134 },
          { topic: 'Lab Sessions', sentiment: 85, mentions: 98 },
          { topic: 'Assignments', sentiment: 71, mentions: 87 },
          { topic: 'Resources', sentiment: 76, mentions: 65 },
        ],
        wordCloud: [
          { word: 'helpful', count: 89 },
          { word: 'clear', count: 76 },
          { word: 'engaging', count: 65 },
          { word: 'practical', count: 58 },
          { word: 'informative', count: 52 },
          { word: 'challenging', count: 45 },
          { word: 'interesting', count: 43 },
          { word: 'organized', count: 38 },
        ],
        recommendations: [
          'Consider adding more interactive coding exercises to complement lectures',
          'Expand office hours or introduce virtual Q&A sessions',
          'Create a study group matching system for collaborative learning',
          'Develop additional video tutorials for complex topics',
          'Implement a peer mentoring program for students needing extra support'
        ]
      });
      setAnalyzing(false);
    }, 2500);
  };

  const getSentimentColor = (type) => {
    switch (type) {
      case 'positive': return 'bg-green-100 text-green-700 border-green-200';
      case 'suggestion': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'warning': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'negative': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getSentimentIcon = (type) => {
    switch (type) {
      case 'positive': return '✅';
      case 'suggestion': return '💡';
      case 'warning': return '⚠️';
      case 'negative': return '❌';
      default: return '📌';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              AI-Powered Analytics
            </h1>
            <p className="text-gray-500">Get intelligent insights from your survey responses</p>
          </div>
        </div>

        {/* Survey Selection */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Select a Survey to Analyze</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {surveys.map((survey) => (
              <button
                key={survey.id}
                onClick={() => setSelectedSurvey(survey)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedSurvey?.id === survey.id
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h4 className="font-medium text-gray-800 mb-1">{survey.title}</h4>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span>📝 {survey.responses} responses</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    survey.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {survey.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={runAnalysis}
              disabled={!selectedSurvey || analyzing}
              className="px-6 py-3 rounded-xl font-medium text-white transition-all hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
              style={{ backgroundColor: '#1A1F36' }}
            >
              {analyzing ? (
                <>
                  <span className="animate-spin">⏳</span>
                  <span>Analyzing with AI...</span>
                </>
              ) : (
                <>
                  <span>🤖</span>
                  <span>Generate AI Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-6 animate-fadeIn">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl p-5 text-white">
                <div className="text-3xl mb-2">📊</div>
                <div className="text-2xl font-bold">{analysis.summary.totalResponses}</div>
                <div className="text-white/80 text-sm">Total Responses</div>
              </div>
              <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-5 text-white">
                <div className="text-3xl mb-2">✅</div>
                <div className="text-2xl font-bold">{analysis.summary.completionRate}%</div>
                <div className="text-white/80 text-sm">Completion Rate</div>
              </div>
              <div className="bg-gradient-to-r from-orange-400 to-pink-500 rounded-2xl p-5 text-white">
                <div className="text-3xl mb-2">⏱️</div>
                <div className="text-2xl font-bold">{analysis.summary.averageTime}</div>
                <div className="text-white/80 text-sm">Avg. Response Time</div>
              </div>
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl p-5 text-white">
                <div className="text-3xl mb-2">😊</div>
                <div className="text-2xl font-bold">{analysis.summary.sentiment}</div>
                <div className="text-white/80 text-sm">Overall Sentiment</div>
              </div>
            </div>

            {/* Sentiment Analysis */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Sentiment Analysis</h3>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="h-6 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-green-500 transition-all"
                      style={{ width: `${analysis.sentimentBreakdown.positive}%` }}
                    ></div>
                    <div 
                      className="bg-gray-400 transition-all"
                      style={{ width: `${analysis.sentimentBreakdown.neutral}%` }}
                    ></div>
                    <div 
                      className="bg-red-500 transition-all"
                      style={{ width: `${analysis.sentimentBreakdown.negative}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Positive ({analysis.sentimentBreakdown.positive}%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <span>Neutral ({analysis.sentimentBreakdown.neutral}%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Negative ({analysis.sentimentBreakdown.negative}%)</span>
                </div>
              </div>
            </div>

            {/* Key Insights */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Key Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.keyInsights.map((insight, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-xl border ${getSentimentColor(insight.type)}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{getSentimentIcon(insight.type)}</span>
                      <div>
                        <h4 className="font-medium mb-1">{insight.title}</h4>
                        <p className="text-sm opacity-80">{insight.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Topic Analysis */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Topic Analysis</h3>
              <div className="space-y-4">
                {analysis.topicAnalysis.map((topic, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-32 text-sm font-medium text-gray-700">{topic.topic}</div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${
                            topic.sentiment >= 80 ? 'bg-green-500' :
                            topic.sentiment >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${topic.sentiment}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 w-20 text-right">{topic.sentiment}% positive</div>
                    <div className="text-sm text-gray-400 w-20 text-right">{topic.mentions} mentions</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Word Cloud */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Frequently Used Words</h3>
              <div className="flex flex-wrap gap-3">
                {analysis.wordCloud.map((item, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 text-teal-700"
                    style={{ 
                      fontSize: `${Math.max(0.8, Math.min(1.5, item.count / 50))}rem`,
                      opacity: Math.max(0.6, item.count / 100)
                    }}
                  >
                    {item.word} <span className="text-xs text-teal-500">({item.count})</span>
                  </span>
                ))}
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl border border-violet-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center text-white">
                  🤖
                </div>
                <h3 className="font-semibold text-gray-800">AI Recommendations</h3>
              </div>
              <ul className="space-y-3">
                {analysis.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-violet-200 text-violet-700 flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Export Options */}
            <div className="flex justify-end gap-3">
              <button className="px-6 py-3 rounded-xl font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center gap-2">
                <span>📋</span>
                <span>Copy Summary</span>
              </button>
              <button className="px-6 py-3 rounded-xl font-medium text-white transition-all hover:opacity-90 flex items-center gap-2" style={{ backgroundColor: '#1A1F36' }}>
                <span>📄</span>
                <span>Generate PDF Report</span>
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!analysis && !analyzing && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to Analyze</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Select a survey above and click "Generate AI Analysis" to get intelligent insights, sentiment analysis, and actionable recommendations.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AIAnalytics;

