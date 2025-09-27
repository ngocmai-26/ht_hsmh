import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">
          Không có quyền truy cập
        </h1>
        <p className="text-gray-600 mb-8">
          Bạn không có quyền truy cập vào trang này. Vui lòng liên hệ quản trị viên nếu bạn cho rằng đây là một lỗi.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="btn-primary mx-2"
        >
          Quay lại
        </button>
        <button
          onClick={() => navigate('/')}
          className="btn-primary bg-gray-600 hover:bg-gray-700 mx-2"
        >
          Về trang chủ
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
