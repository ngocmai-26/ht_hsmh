import axiosInstance from './axiosConfig';

const authService = {
  login: async (email, password) => {
    try {
      const response = await axiosInstance.post(`/auth/token`, {
        email,
        password
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  verify: async (email, otp) => {
    try {
      const response = await axiosInstance.post(`/auth/verify`, {
        email,
        otp
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default authService;