import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import ProtectedRoute from './components/common/ProtectedRoute';
import AuthCheck from './components/common/AuthCheck';
import MainLayout from './layouts/MainLayout';

// Pages
import Login from './pages/Login';
import Verify from './pages/Verify';
import Unauthorized from './pages/Unauthorized';
import AdminDashboard from './pages/admin/Dashboard';
import TeacherCLOReport from './pages/teacher/CLOReport';
import CLODetail from './pages/teacher/CLOReport/CLODetail';
import Step1 from './pages/teacher/CLOReport/Step1';
import TeacherPredictScore from './pages/teacher/PredictScore';
import TeacherPLOReport from './pages/teacher/PLOReport';
import Profile from './pages/Profile';
import AcademicPrograms from './components/admin/AcademicPrograms';
import Classes from './components/admin/Classes';
import Courses from './components/admin/Courses';
import Majors from './components/admin/Majors';
import CLOTypes from './components/admin/CLOTypes';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AuthCheck>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Admin routes */}
            <Route
              path="/root/*"
              element={
                <ProtectedRoute allowedRoles={['root']}>
                  <MainLayout>
                    <Routes>
                      <Route index element={<AdminDashboard />} />
                      <Route path="profile" element={<Profile />} />
                                  <Route path="programs" element={<AcademicPrograms />} />
                                  <Route path="classes" element={<Classes />} />
                                  <Route path="courses" element={<Courses />} />
                                  <Route path="majors" element={<Majors />} />
                                  <Route path="clo-types" element={<CLOTypes />} />
                    </Routes>
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            {/* Teacher routes */}
            <Route
              path="/teacher/*"
              element={
                <ProtectedRoute allowedRoles={['teacher']}>
                  <MainLayout>
                    <Routes>
                      <Route path="predict" element={<TeacherPredictScore />} />
                      <Route path="clo-report" element={<TeacherCLOReport />} />
                      <Route path="clo-report/create" element={<Step1 />} />
                      <Route path="clo-report/:id" element={<CLODetail />} />
                      <Route path="plo-report" element={<TeacherPLOReport />} />
                      <Route path="profile" element={<Profile />} />
                      <Route path="*" element={<Navigate to="/teacher/clo-report" replace />} />
                    </Routes>
                  </MainLayout>
                </ProtectedRoute>
              }
            />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthCheck>
      </Router>
    </Provider>
  );
}

export default App;