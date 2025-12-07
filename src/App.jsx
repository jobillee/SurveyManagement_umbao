import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import Surveys from './pages/Surveys';
import SurveyCreate from './pages/SurveyCreate';
import SurveyAnswer from './pages/SurveyAnswer';
import AvailableSurveys from './pages/AvailableSurveys';
import MyResponses from './pages/MyResponses';
import AIAnalytics from './pages/AIAnalytics';
import Reports from './pages/Reports';
import Logout from './pages/Logout';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, profile, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(profile?.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

// Public Route - redirect to dashboard if already logged in
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/" 
        element={
          <PublicRoute>
            <LandingPage />
          </PublicRoute>
        } 
      />
      
      {/* Protected Routes - All Authenticated Users */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/notifications" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      {/* Admin Only Routes */}
      <Route 
        path="/users" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserManagement />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/users/new" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserManagement />
          </ProtectedRoute>
        } 
      />
      
      {/* Admin & Staff Routes */}
      <Route 
        path="/surveys" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <Surveys />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/my-surveys" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <Surveys />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/surveys/create" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <SurveyCreate />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/create-survey" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <SurveyCreate />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/surveys/:surveyId/edit" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <SurveyCreate />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/surveys/:surveyId/responses" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/responses" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/analytics" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <AIAnalytics />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/reports" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'staff']}>
            <Reports />
          </ProtectedRoute>
        } 
      />
      
      {/* Student Routes */}
      <Route 
        path="/available-surveys" 
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <AvailableSurveys />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/my-responses" 
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <MyResponses />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/survey/:surveyId/answer" 
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <SurveyAnswer />
          </ProtectedRoute>
        } 
      />
      
      {/* Settings - All Users */}
      <Route 
        path="/settings" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      {/* Logout */}
      <Route 
        path="/logout" 
        element={<Logout />} 
      />
      
      {/* Catch all - redirect to dashboard or home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
