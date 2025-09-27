import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthCheck = ({ children }) => {
  const { isAuthenticated, role } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Nếu đã đăng nhập, điều hướng về trang tương ứng với role
    if (isAuthenticated && location.pathname === '/login') {
      if (role === 'root') {
        navigate('/root');
      } else if (role === 'teacher') {
        navigate('/teacher/clo-report');
      }
    }
    // Nếu chưa đăng nhập và không ở trang login, điều hướng về trang login
    else if (!isAuthenticated && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [isAuthenticated, role, navigate, location]);

  return children;
};

export default AuthCheck;
