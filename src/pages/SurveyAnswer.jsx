import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { GoogleGenAI } from '@google/genai';

const SurveyAnswer = () => {
  const { surveyId } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [aiSuggesting, setAiSuggesting] = useState({});

  useEffect(() => {
    fetchSurvey();
  }, [surveyId]);

  const fetchSurvey = async () => {
    // Mock data for demonstration
    setTimeout(() => {
      setSurvey({
        id: surveyId,
        title: 'CS101 Course Evaluation',
        description: 'Please share your feedback about the Introduction to Computer Science course. Your responses will help us improve the learning experience.',
        instructor: 'Dr. Smith',
        is_anonymous: true,
        questions: [
          {
            id: 1,
            question_text: 'How would you rate the overall quality of this course?',
            question_type: 'rating_scale',
            is_required: true,
            settings: { min_rating: 1, max_rating: 5 }
          },
          {
            id: 2,
            question_text: 'Which aspects of the course did you find most valuable?',
            question_type: 'checkbox',
            is_required: false,
            options: [
              { id: 'a', option_text: 'Lectures' },
              { id: 'b', option_text: 'Lab Sessions' },
              { id: 'c', option_text: 'Assignments' },
              { id: 'd', option_text: 'Group Projects' },
              { id: 'e', option_text: 'Office Hours' }
            ]
          },
          {
            id: 3,
            question_text: 'How satisfied are you with the course materials and resources?',
            question_type: 'multiple_choice',
            is_required: true,
            options: [
              { id: 'a', option_text: 'Very Satisfied' },
              { id: 'b', option_text: 'Satisfied' },
              { id: 'c', option_text: 'Neutral' },
              { id: 'd', option_text: 'Dissatisfied' },
              { id: 'e', option_text: 'Very Dissatisfied' }
            ]
          },
          {
            id: 4,
            question_text: 'What improvements would you suggest for this course?',
            question_type: 'textarea',
            is_required: false
          },
          {
            id: 5,
            question_text: 'Would you recommend this course to other students?',
            question_type: 'multiple_choice',
            is_required: true,
            options: [
              { id: 'a', option_text: 'Definitely Yes' },
              { id: 'b', option_text: 'Probably Yes' },
              { id: 'c', option_text: 'Not Sure' },
              { id: 'd', option_text: 'Probably No' },
              { id: 'e', option_text: 'Definitely No' }
            ]
          }
        ]
      });
      setLoading(false);
    }, 500);
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleCheckboxChange = (questionId, optionId) => {
    const currentAnswers = answers[questionId] || [];
    const newAnswers = currentAnswers.includes(optionId)
      ? currentAnswers.filter(id => id !== optionId)
      : [...currentAnswers, optionId];
    setAnswers({ ...answers, [questionId]: newAnswers });
  };

  const handleAiSuggest = async (question) => {
    setAiSuggesting({ ...aiSuggesting, [question.id]: true });
    
    try {
      // Note: In production, API key should be handled securely via backend
      const apiKey = import.meta.env.VITE_GOOGLE_AI_KEY;
      
      if (!apiKey) {
        // Mock AI suggestion for demo
        setTimeout(() => {
          const mockSuggestion = getMockSuggestion(question);
          handleAnswerChange(question.id, mockSuggestion);
          setAiSuggesting({ ...aiSuggesting, [question.id]: false });
        }, 1000);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const model = ai.getGenerativeModel({ model: 'gemini-pro' });
      
      const prompt = `You are helping a student answer a survey question. The survey is about: "${survey.title}". 
      
The question is: "${question.question_text}"

${question.question_type === 'textarea' ? 'Please provide a thoughtful, constructive response that would be helpful feedback.' : ''}

Keep the response concise, professional, and constructive.`;

      const result = await model.generateContent(prompt);
      const suggestion = result.response.text();
      
      handleAnswerChange(question.id, suggestion);
    } catch (error) {
      console.error('AI suggestion error:', error);
      // Fallback to mock suggestion
      const mockSuggestion = getMockSuggestion(question);
      handleAnswerChange(question.id, mockSuggestion);
    } finally {
      setAiSuggesting({ ...aiSuggesting, [question.id]: false });
    }
  };

  const getMockSuggestion = (question) => {
    if (question.question_type === 'textarea') {
      return 'The course content was well-structured and the instructor explained complex concepts clearly. I would suggest adding more hands-on coding exercises and perhaps some real-world project examples to help bridge the gap between theory and practice.';
    }
    return '';
  };

  const handleSubmit = async () => {
    // Validate required questions
    const unansweredRequired = survey.questions.filter(q => 
      q.is_required && !answers[q.id]
    );
    
    if (unansweredRequired.length > 0) {
      alert('Please answer all required questions before submitting.');
      return;
    }

    setSubmitting(true);
    
    // In production, this would submit to Supabase
    console.log('Submitting answers:', answers);
    
    setTimeout(() => {
      setSubmitting(false);
      navigate('/my-responses', { state: { submitted: true } });
    }, 1000);
  };

  const getProgress = () => {
    const answered = Object.keys(answers).length;
    const total = survey?.questions.length || 0;
    return Math.round((answered / total) * 100);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500">Loading survey...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Survey Header */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl p-6 text-white">
          <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            {survey.title}
          </h1>
          <p className="text-white/90 mb-4">{survey.description}</p>
          
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              👨‍🏫 {survey.instructor}
            </span>
            {survey.is_anonymous && (
              <span className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
                🔒 Anonymous
              </span>
            )}
            <span className="flex items-center gap-1">
              ❓ {survey.questions.length} questions
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{getProgress()}%</span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full transition-all"
                style={{ width: `${getProgress()}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {survey.questions.map((question, index) => (
            <div 
              key={question.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-400">Question {index + 1}</span>
                    {question.is_required && (
                      <span className="text-xs px-2 py-0.5 bg-red-100 rounded-full text-red-600">Required</span>
                    )}
                  </div>
                  <h3 className="text-lg font-medium text-gray-800" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {question.question_text}
                  </h3>
                </div>
                
                {/* AI Suggest Button for text questions */}
                {(question.question_type === 'textarea' || question.question_type === 'text_input') && (
                  <button
                    onClick={() => handleAiSuggest(question)}
                    disabled={aiSuggesting[question.id]}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-violet-100 text-violet-700 hover:bg-violet-200 transition-colors disabled:opacity-50"
                  >
                    {aiSuggesting[question.id] ? (
                      <>
                        <span className="animate-spin">⏳</span>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <span>✨</span>
                        <span>AI Suggest</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Rating Scale */}
              {question.question_type === 'rating_scale' && (
                <div className="flex items-center justify-center gap-4 py-4">
                  {[...Array(question.settings?.max_rating || 5)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswerChange(question.id, i + 1)}
                      className={`text-4xl transition-all hover:scale-110 ${
                        answers[question.id] && answers[question.id] >= i + 1
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              )}

              {/* Multiple Choice */}
              {question.question_type === 'multiple_choice' && (
                <div className="space-y-2">
                  {question.options.map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        answers[question.id] === option.id
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={answers[question.id] === option.id}
                        onChange={() => handleAnswerChange(question.id, option.id)}
                        className="w-4 h-4 text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-gray-700">{option.option_text}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* Checkbox */}
              {question.question_type === 'checkbox' && (
                <div className="space-y-2">
                  {question.options.map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        (answers[question.id] || []).includes(option.id)
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={(answers[question.id] || []).includes(option.id)}
                        onChange={() => handleCheckboxChange(question.id, option.id)}
                        className="w-4 h-4 rounded text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-gray-700">{option.option_text}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* Text Input */}
              {question.question_type === 'text_input' && (
                <input
                  type="text"
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Type your answer here..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              )}

              {/* Textarea */}
              {question.question_type === 'textarea' && (
                <textarea
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Type your detailed response here..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                />
              )}
            </div>
          ))}
        </div>

        {/* Submit Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">
                {survey.is_anonymous ? (
                  <span className="flex items-center gap-2">
                    <span>🔒</span>
                    Your response is anonymous
                  </span>
                ) : (
                  <span>Your response will be submitted as {profile?.full_name}</span>
                )}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-6 py-3 rounded-xl font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-8 py-3 rounded-xl font-medium text-white transition-all hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: '#1A1F36' }}
              >
                {submitting ? 'Submitting...' : 'Submit Response'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SurveyAnswer;

