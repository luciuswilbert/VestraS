import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Upload from './pages/Upload';
import Search from './pages/Search';
import VestraChat from './pages/VestraChat';
import SmartCollections from './pages/SmartCollections';
import './styles/App.css';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
    
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading VestraS...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Landing />} />
          
          <Route 
            path="/login" 
            element={
              !isAuthenticated ? 
              <Login onLogin={login} /> : 
              <Navigate to="/dashboard" replace />
            } 
          />
          
          <Route 
            path="/dashboard" 
            element={
              isAuthenticated ? 
              <Dashboard user={user} onLogout={logout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/upload" 
            element={
              isAuthenticated ? 
              <Upload user={user} onLogout={logout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/chat" 
            element={
              isAuthenticated ? 
              <VestraChat user={user} onLogout={logout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/search" 
            element={
              isAuthenticated ? 
              <Search user={user} onLogout={logout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          
          <Route 
            path="/smart-collections" 
            element={
              isAuthenticated ? 
              <SmartCollections user={user} onLogout={logout} /> : 
              <Navigate to="/login" replace />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;