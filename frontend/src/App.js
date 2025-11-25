import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Schedule from './components/Schedule';
import { AuthProvider, useAuth } from './components/AuthContext';
import Login from './components/Login';
import { Box, Button, Typography } from '@mui/material';
import Dashboard from './components/Dashboard';
import Events from './components/Events.tsx';
import Assignments from './components/Assignments';
import Attendance from './components/Attendance';
import Fees from './components/Fees';
import Profile from './components/Profile';

function Home() {
  return <Dashboard />;
}
function SchedulePage() {
  return <Schedule />;
}
function EventsPage() {
  return <Events />;
}

const navToRoute = ["/", "/chat", "/events", "/profile"];

function roleLabel(role) {
  if (role === 'ROLE_ADMIN') return 'Admin';
  if (role === 'ROLE_TEACHER') return 'Teacher';
  if (role === 'ROLE_STUDENT') return 'Student';
  return role;
}

function AppRoutes() {
  const [navValue, setNavValue] = useState(0);
  const navigate = useNavigate();
  const handleNavChange = (event, newValue) => {
    setNavValue(newValue);
    navigate(navToRoute[newValue]);
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<SchedulePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees" element={<Fees />} />
      </Routes>
      <BottomNav value={navValue} onChange={handleNavChange} />
    </>
  );
}

function App() {
  const { user, logout } = useAuth();
  return (
    <Router>
      <div style={{ minHeight: '100vh', background: '#18171c' }}>
        {user ? <AppRoutes /> : <Login />}
      </div>
    </Router>
  );
}

export default function AppWithProvider() {
  return <AuthProvider><App /></AuthProvider>;
} 