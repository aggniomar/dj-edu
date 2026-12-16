import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import { ToastProvider } from './components/Toast';
import { ThemeProvider } from './contexts/ThemeContext';
import LiveChat, { ChatToggle } from './components/LiveChat';
import Messaging from './components/Messaging';
import MessagingToggle from './components/MessagingToggle';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Coaching from './pages/Coaching';
import Events from './pages/Events';
import RaveTalk from './pages/RaveTalk';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardStudent from './pages/DashboardStudent';
import DashboardCoach from './pages/DashboardCoach';
import DashboardAdmin from './pages/DashboardAdmin';
import AdminUsers from './pages/AdminUsers';
import AdminCourses from './pages/AdminCourses';
import AdminSessionsManagement from './pages/AdminSessionsManagement';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token');
  const location = useLocation();
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}

function DashboardRouter() {
  return <Navigate to="/login" replace />;
}

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMessagingOpen, setIsMessagingOpen] = useState(false);
  const isAuthed = Boolean(localStorage.getItem('token'));

  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/coaching" element={<Coaching />} />
          <Route path="/events" element={<Events />} />
          <Route path="/blog" element={<RaveTalk />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<DashboardRouter />} />
          <Route path="/dashboard/student" element={<PrivateRoute><DashboardStudent /></PrivateRoute>} />
          <Route path="/dashboard/coach" element={<PrivateRoute><DashboardCoach /></PrivateRoute>} />
          <Route path="/dashboard/admin" element={<PrivateRoute><DashboardAdmin /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute><AdminUsers /></PrivateRoute>} />
          <Route path="/admin/courses" element={<PrivateRoute><AdminCourses /></PrivateRoute>} />
          <Route path="/admin/sessions" element={<PrivateRoute><AdminSessionsManagement /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
      {/* Live Chat & Messaging - only when authenticated */}
      {isAuthed && (
        <>
          <ChatToggle onClick={() => setIsChatOpen(true)} />
          <LiveChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
          <MessagingToggle onClick={() => setIsMessagingOpen(true)} />
          <Messaging isOpen={isMessagingOpen} onClose={() => setIsMessagingOpen(false)} />
        </>
      )}
    </div>
      </ToastProvider>
    </ThemeProvider>
  );
}


