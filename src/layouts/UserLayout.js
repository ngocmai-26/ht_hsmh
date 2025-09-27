import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const UserLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-primary shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-white text-2xl font-bold">HSMH</div>
            <div className="flex items-center space-x-4">
              <Link to="/user/clo" className="text-white hover:text-gray-200">
                Báo cáo CLO
              </Link>
              <Link to="/user/plo" className="text-white hover:text-gray-200">
                Báo cáo PLO
              </Link>
              <button
                onClick={handleLogout}
                className="text-white hover:text-gray-200"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="clo" element={<div>CLO Report Page</div>} />
          <Route path="plo" element={<div>PLO Report Page</div>} />
          {/* Add more user routes as needed */}
        </Routes>
      </main>
    </div>
  );
};

export default UserLayout;
