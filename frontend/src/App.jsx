import { Routes, Route, Navigate } from "react-router-dom";

import CitizenDashboard from "./pages/Citizen/CitizenDashboard";
import AuthorityDashboard from "./pages/Authority/AuthorityDashboard";
import AnalyticsDashboard from "./pages/Analytics/AnalyticsDashboard";
import ChatbotPage from "./pages/Chatbot/ChatbotPage";
import TrackingPage from "./pages/Tracking/TrackingPage";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import LoadingScreen from "./components/LoadingScreen";

import { useAuth } from "./auth/AuthContext";

export default function App() {

  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Routes>

      {/* Default */}

      <Route
        path="/"
        element={
          user
            ? <Navigate to="/citizen" replace />
            : <Navigate to="/login" replace />
        }
      />

      {/* Authentication */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Citizen */}

      <Route
        path="/citizen"
        element={
          user
            ? <CitizenDashboard />
            : <Navigate to="/login" replace />
        }
      />

      {/* Authority */}

      <Route
        path="/authority"
        element={
          user
            ? <AuthorityDashboard />
            : <Navigate to="/login" replace />
        }
      />

      {/* Analytics */}

      <Route
        path="/analytics"
        element={
          user
            ? <AnalyticsDashboard />
            : <Navigate to="/login" replace />
        }
      />

      {/* AI Chatbot */}

      <Route
        path="/chatbot"
        element={
          user
            ? <ChatbotPage />
            : <Navigate to="/login" replace />
        }
      />

      {/* Tracking */}

      <Route
        path="/tracking"
        element={
          user
            ? <TrackingPage />
            : <Navigate to="/login" replace />
        }
      />

      {/* Invalid Route */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}