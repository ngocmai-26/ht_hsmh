import axiosInstance from './axiosConfig';

const teacherService = {
  // Academic Programs
  getAcademicPrograms: async (token) => {
    try {
      const response = await axiosInstance.get(`/academic-programs`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  // Lấy danh sách ngành/CTĐT
  getUserById: async (id, token) => {
    try {
      const response = await axiosInstance.get(`/users/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getMajorById: async (id, token) => {
    try {
      const response = await axiosInstance.get(`/majors/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getMajors: async (token, page = 1, size = 10, academic_program = null) => {
    try {
      const response = await axiosInstance.get(`/majors`, {
        params: { page, size, academic_program },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy danh sách học phần
  getCourses: async (token) => {
    try {
      const response = await axiosInstance.get(`/courses`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy danh sách lớp học
  getClasses: async (token, page = 1, size = 10, course_id = null) => {
    try {
      const response = await axiosInstance.get(`/classes`, {
        params: { page, size, course_id: course_id },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy danh sách loại CLO
  getCLOTypes: async (courseId, token) => {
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

  // Gửi báo cáo CLO
  submitCLOReport: async (data, token) => {
    try {
      // Tạo FormData để gửi files
      const formData = new FormData();
      
      // Thêm các trường dữ liệu
      formData.append('course_class', parseInt(data.class_code));
      formData.append('name', data.name);
      formData.append('description', data.description);
      formData.append('clo_type', data.clo_type);
      formData.append('exam_format', data.exam_format);
      formData.append('max_score', parseFloat(data.max_score));
      formData.append('clo_pass_threshold', parseFloat(data.clo_pass_threshold));
      formData.append('pass_expectation_rate', parseFloat(data.pass_expectation_rate));
      // Thêm từng chapter riêng lẻ
      const chapters = Array.isArray(data.chapters) ? data.chapters : [];
      chapters.forEach(chapter => {
        formData.append('chapters', chapter.toString());
      });

      // Thêm các files
      if (data.files.answerFile) {
        formData.append('answer_file', data.files.answerFile);
      }
      if (data.files.retakeAnswerFile) {
        formData.append('classification_file', data.files.retakeAnswerFile);
      }
      if (data.files.finalFile) {
        formData.append('student_answer_file', data.files.finalFile);
      }

      const response = await axiosInstance.post(`/exams/upload-exam-results`, formData, {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy danh sách báo cáo CLO
  getExams: async (token) => {
    try {
      const response = await axiosInstance.get('/exams', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy chi tiết báo cáo CLO
  getExamDetail: async (token, id) => {
    try {
      const response = await axiosInstance.get(`/exams/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy thông tin chi tiết lớp học
  getClassDetail: async (token, id) => {
    try {
      const response = await axiosInstance.get(`/classes/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy thông tin chi tiết giảng viên
  getTeacherDetail: async (token, id) => {
    try {
      const response = await axiosInstance.get(`/users/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy thông tin chi tiết khóa học
  getCourseDetail: async (token, id) => {
    try {
      const response = await axiosInstance.get(`/courses/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default teacherService;