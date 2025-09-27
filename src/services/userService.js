import axiosInstance from './axiosConfig';

const userService = {
  updateProfile: async (userId, data, token) => {
    try {
      const response = await axiosInstance.put(`/users/${userId}`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  changePassword: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/users/me/change-password`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createUser: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/users`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getUsers: async (page = 1, size = 10, role = '', token) => {
    try {
      const response = await axiosInstance.get(`/users`, {
        params: { page, size, role },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  resetPassword: async (userId, token) => {
    try {
      const response = await axiosInstance.post(`/users/${userId}/reset-password`, {}, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default userService;