import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext.jsx';
import Login from './pages/Login';
import About from './pages/About';
import Overview from './pages/Overview';
import Services from './pages/Services';
import S3Config from './pages/S3Config';
import Confirm from './pages/Confirm';
import Success from './pages/Success';
import Manage from './pages/Manage';

const ProtectedRoute = ({ children }) => {
  const { user } = useApp();
  if (!user) return <Navigate to="/" replace />;
  return <>{children}</>;
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
          <Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
          <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
          <Route path="/config/s3" element={<ProtectedRoute><S3Config /></ProtectedRoute>} />
          <Route path="/confirm" element={<ProtectedRoute><Confirm /></ProtectedRoute>} />
          <Route path="/success" element={<ProtectedRoute><Success /></ProtectedRoute>} />
          <Route path="/manage" element={<ProtectedRoute><Manage /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AppProvider>
  );
}
