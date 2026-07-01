import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Profile from './pages/Profile';
import Login from './pages/Login';

export default function App() {
  // Read state from localStorage to persist authentications
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('lms_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [courses, setCourses] = useState([
    { id: 1, title: 'Introduction to React.js', instructor: 'Alex M.', progress: 75, completed: false, category: 'Frontend' },
    { id: 2, title: 'Backend APIs with Node.js & Express', instructor: 'Sarah K.', progress: 40, completed: false, category: 'Backend' },
    { id: 3, title: 'Database Design with MySQL', instructor: 'David O.', progress: 100, completed: true, category: 'Databases' },
  ]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('lms_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lms_user');
  };

  const toggleCourseComplete = (id) => {
    setCourses(prevCourses => 
      prevCourses.map(course => 
        course.id === id ? { ...course, completed: !course.completed } : course
      )
    );
  };

  // Condition 1: If user is not authenticated, render Login layout exclusively
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Condition 2: If user is authenticated, render standard application routes
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 flex">
        <Sidebar onLogout={handleLogout} />

        <main className="flex-1 pl-64 p-8">
          <div className="max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Home courses={courses} />} />
              <Route path="/courses" element={<Courses courses={courses} onToggleComplete={toggleCourseComplete} />} />
              <Route path="/profile" element={<Profile />} />
              {/* Fallback route redirection */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}