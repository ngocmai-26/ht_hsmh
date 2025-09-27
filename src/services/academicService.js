import axiosInstance from './axiosConfig';

const academicService = {
  // Academic Programs
  getAcademicPrograms: async (token, page = 1, size = 10) => {
    try {
      const response = await axiosInstance.get(`/academic-programs`, {
        params: { page, size },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createAcademicProgram: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/academic-programs`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateAcademicProgram: async (id, data, token) => {
    try {
      const response = await axiosInstance.put(`/academic-programs/${id}`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteAcademicProgram: async (id, token) => {
    try {
      const response = await axiosInstance.delete(`/academic-programs/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Classes
  getClasses: async (token, page = 1, size = 10) => {
    try {
      const response = await axiosInstance.get(`/classes`, {
        params: { page, size },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createClass: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/classes`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateClass: async (id, data, token) => {
    try {
      const response = await axiosInstance.put(`/classes/${id}`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteClass: async (id, token) => {
    try {
      const response = await axiosInstance.delete(`/classes/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Courses
  getCourses: async (token, page = 1, size = 10) => {
    try {
      const response = await axiosInstance.get(`/courses`, {
        params: { page, size },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getCourseById: async (id, token) => {
    try {
      const response = await axiosInstance.get(`/courses/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createCourse: async (data, token) => {
    try {
      // Đảm bảo number_of_credits được gửi lên
      const courseData = {
        ...data,
        number_of_credits: parseInt(data.number_of_credits) || 0
      };
      const response = await axiosInstance.post(`/courses`, courseData, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateCourse: async (id, data, token) => {
    try {
      // Đảm bảo number_of_credits được gửi lên
      const courseData = {
        ...data,
        number_of_credits: parseInt(data.number_of_credits) || 0
      };
      const response = await axiosInstance.put(`/courses/${id}`, courseData, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteCourse: async (id, token) => {
    try {
      const response = await axiosInstance.delete(`/courses/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Majors
  getMajors: async (token, page = 1, size = 10) => {
    try {
      const response = await axiosInstance.get(`/majors`, {
        params: { page, size },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createMajor: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/majors`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateMajor: async (id, data, token) => {
    try {
      const response = await axiosInstance.put(`/majors/${id}`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteMajor: async (id, token) => {
    try {
      const response = await axiosInstance.delete(`/majors/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Subjects
  getSubjects: async (token) => {
    try {
      const response = await axiosInstance.get(`/subjects`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createSubject: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/subjects`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateSubject: async (id, data, token) => {
    try {
      const response = await axiosInstance.put(`/subjects/${id}`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteSubject: async (id, token) => {
    try {
      const response = await axiosInstance.delete(`/subjects/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Users
  getUsers: async (token, page = 1, size = 10) => {
    try {
      const response = await axiosInstance.get(`/users`, {
        params: { page, size },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // CLO Types
  getCLOTypes: async (token, courseId) => {
    try {
      const response = await axiosInstance.get(`/clo-types`, {
        headers: { 'Authorization': `Bearer ${token}` },
        params: { course: courseId }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createCLOType: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/clo-types`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateCLOType: async (id, data, token) => {
    try {
      const response = await axiosInstance.put(`/clo-types/${id}`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteCLOType: async (id, token) => {
    try {
      const response = await axiosInstance.delete(`/clo-types/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createCLOTypesBulk: async (data, token) => {
    try {
      const response = await axiosInstance.post(`/clo-types/bulk`, data, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default academicService;