import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, role } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Kiểm tra role và điều hướng đến trang tương ứng
  if (role === 'teacher') {
    // Nếu đang cố truy cập vào route của root
    if (location.pathname.startsWith('/root') || location.pathname === '/user') {
      return <Navigate to="/unauthorized" replace />;
    }
    // Cho phép truy cập vào route của teacher
    if (location.pathname.startsWith('/teacher')) {
      return children;
    }
    // Mặc định chuyển về trang báo cáo CLO
    return <Navigate to="/teacher/clo-report" replace />;
  }

  if (role === 'root') {
    // Nếu đang cố truy cập vào route của teacher
    if (location.pathname.startsWith('/teacher')) {
      return <Navigate to="/unauthorized" replace />;
    }
    // Cho phép truy cập vào route của admin
    if (location.pathname.startsWith('/root')) {
      return children;
    }
    // Mặc định chuyển về trang admin
    return <Navigate to="/root" replace />;
  }

  // Nếu không có role hợp lệ
  return <Navigate to="/unauthorized" replace />;
};

export default ProtectedRoute;