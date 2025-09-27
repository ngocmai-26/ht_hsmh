import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../../../components/common/FileUpload';
import teacherService from '../../../services/teacherService';

const validationSchema = Yup.object({
  program: Yup.string().required('Vui lòng chọn chương trình đào tạo'),
  major: Yup.string().required('Vui lòng chọn ngành'),
  credits: Yup.string().required('Vui lòng nhập số tín chỉ'),
  course_name: Yup.string().required('Vui lòng chọn tên học phần'),
  course_code: Yup.string().required('Vui lòng chọn mã học phần'),
  teacher: Yup.string().required('Vui lòng nhập giảng viên phụ trách'),
  semester: Yup.string().required('Vui lòng nhập học kỳ'),
  academic_year: Yup.string().required('Vui lòng nhập năm học'),
  class_code: Yup.string().required('Vui lòng nhập mã lớp'),
  clo_type: Yup.string().required('Vui lòng chọn loại CLO'),
  exam_format: Yup.string().required('Vui lòng chọn hình thức thi'),
  chapters: Yup.array().of(Yup.number()).min(1, 'Vui lòng nhập ít nhất một chương').required('Vui lòng nhập các chương'),
  name: Yup.string().required('Vui lòng nhập tên').min(1, 'Tên phải có ít nhất 1 ký tự'),
  description: Yup.string().required('Vui lòng nhập mô tả').min(1, 'Mô tả phải có ít nhất 1 ký tự'),
  pass_expectation_rate: Yup.number()
    .required('Vui lòng nhập tỷ lệ kỳ vọng')
    .min(0, 'Tỷ lệ phải từ 0-100')
    .max(100, 'Tỷ lệ phải từ 0-100'),
  max_score: Yup.number()
    .required('Vui lòng nhập điểm tối đa')
    .min(0, 'Điểm tối đa phải lớn hơn 0'),
  clo_pass_threshold: Yup.number()
    .required('Vui lòng nhập điểm chuẩn CLO')
    .min(0, 'Điểm chuẩn phải từ 0-10')
    .max(10, 'Điểm chuẩn phải từ 0-10')
});

const Step1 = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [programs, setPrograms] = useState([]);
  const [majors, setMajors] = useState([]);
  const [courses, setCourses] = useState([]);
  const [cloTypes, setCLOTypes] = useState([]);
  const [classes, setClasses] = useState([]);
  const [files, setFiles] = useState({
    answerFile: null,
    retakeAnswerFile: null,
    finalFile: null
  });

  // Fetch all data when component mounts
  const fetchData = async () => {
      try {
        setLoading(true);
        const [programsResponse, coursesResponse] = await Promise.all([
          teacherService.getAcademicPrograms(token),
          teacherService.getCourses(token)
        ]);
        
        // Lấy dữ liệu từ results
        setPrograms(programsResponse?.data?.results || []);
        setCourses(coursesResponse?.data?.results || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchData();
  }, []); // Chỉ gọi một lần khi component mount

  // Thêm useEffect để theo dõi thay đổi của token
  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token]);


  const handleFileSelect = (type) => (file) => {
    setFiles(prev => ({ ...prev, [type]: file }));
  };

  const formik = useFormik({
    initialValues: {
      program: '',
      major: '',
      credits: '',
      course_name: '',
      course_code: '',
      teacher: '',
      semester: '',
      academic_year: '',
      class_code: '',
      clo_type: '',
      exam_format: '',
      chapters: [],
      chapters_input: '',
      name: '',
      description: '',
      pass_expectation_rate: '',
      max_score: '',
      clo_pass_threshold: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        // Convert string values to numbers where needed
        const formattedValues = {
          ...values,
          class_code: parseInt(values.class_code),
          max_score: parseFloat(values.max_score),
          clo_pass_threshold: parseFloat(values.clo_pass_threshold),
          pass_expectation_rate: parseFloat(values.pass_expectation_rate),
          chapters: values.chapters.map(ch => parseInt(ch))
        };
        await teacherService.submitCLOReport({
          ...formattedValues,
          files: files
        }, token);
        // Chuyển về trang quản lý CLO
        navigate('/teacher/clo-report');
      } catch (error) {
        console.error('Error submitting report:', error);
        alert('Có lỗi xảy ra: ' + (error.message || 'Vui lòng thử lại'));
      } finally {
        setLoading(false);
      }
    }
  });

  // Xử lý khi chọn học phần
  const handleCourseChange = async (event) => {
    const courseId = event.target.value;
    formik.handleChange(event); // Cập nhật giá trị course_name

    // Reset CLO type khi đổi course
    formik.setFieldValue('clo_type', '');
    setCLOTypes([]);

    // Reset class selection
    formik.setFieldValue('class_code', '');
    setClasses([]);

    // Tìm khóa học được chọn
    const selectedCourse = courses.find(course => course.id === courseId);
    if (selectedCourse) {
      try {
        // Tự động cập nhật số tín chỉ và mã học phần
        formik.setFieldValue('credits', selectedCourse.number_of_credits?.toString() || '');
        formik.setFieldValue('course_code', courseId);

        // Lấy thông tin ngành từ API và cập nhật
        const [majorResponse, cloTypesResponse, classesResponse] = await Promise.all([
          teacherService.getMajorById(selectedCourse.major, token),
          teacherService.getCLOTypes(courseId, token),
          teacherService.getClasses(token, 1, 100, courseId)
        ]);

        // Cập nhật danh sách lớp học
        setClasses(classesResponse?.data?.results || []);

        if (majorResponse.data) {
          formik.setFieldValue('program', majorResponse.data.academic_program?.toString() || '');
          formik.setFieldValue('major', majorResponse.data.id?.toString() || '');
        }

        // Cập nhật danh sách CLO types
        const cloData = cloTypesResponse?.data || [];
        console.log('CLO Types:', cloData);
        setCLOTypes(cloData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
  };

  // Xử lý khi chọn lớp học
  const handleClassChange = async (event) => {
    const classId = event.target.value;
    formik.handleChange(event); // Cập nhật giá trị class_code

    // Tìm lớp học được chọn
    const selectedClass = classes.find(classItem => classItem.id === parseInt(classId));
    
    if (selectedClass) {
      try {
        // Tự động cập nhật học kỳ và năm học
        formik.setFieldValue('semester', selectedClass.semester || '');
        formik.setFieldValue('academic_year', selectedClass.year || '2025');

        // Lấy thông tin giảng viên từ API
        if (selectedClass.teacher) {
          const teacherResponse = await teacherService.getUserById(selectedClass.teacher, token);
          console.log('Teacher response:', teacherResponse);
          if (teacherResponse.data) {
            formik.setFieldValue('teacher', teacherResponse.data.fullname || '');
          }
        }
      } catch (error) {
        console.error('Error fetching teacher:', error);
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Phần 1: Thông tin chung */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          I. Thông tin chung về học phần
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 3, mt: 2 }}>
          <FormControl fullWidth error={formik.touched.program && Boolean(formik.errors.program)}>
            <InputLabel>Chương trình đào tạo</InputLabel>
            <Select
              name="program"
              value={formik.values.program}
              onChange={async (e) => {
                const programId = e.target.value;
                formik.setFieldValue('program', programId);
                formik.setFieldValue('major', '');
                setMajors([]); // Clear majors list
                
                if (programId) {
                  try {
                    const response = await teacherService.getMajors(token, 1, 100, programId);
                    if (response.data) {
                      setMajors(response.data.results || []);
                    }
                  } catch (error) {
                    console.error('Error fetching majors:', error);
                  }
                }
              }}
              onBlur={formik.handleBlur}
              label="Chương trình đào tạo"
              disabled={loading}
            >
              {programs.map((program) => (
                <MenuItem key={program.id} value={program.id}>
                  {program.name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.program && formik.errors.program && (
              <FormHelperText>{formik.errors.program}</FormHelperText>
            )}
          </FormControl>

          <FormControl fullWidth error={formik.touched.major && Boolean(formik.errors.major)}>
            <InputLabel>Ngành</InputLabel>
            <Select
              name="major"
              value={formik.values.major}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              label="Ngành"
              disabled={!formik.values.program || loading}
            >
              {majors.map((major) => (
                  <MenuItem key={major.id} value={major.id}>
                    {major.name}
                  </MenuItem>
                ))}
            </Select>
            {formik.touched.major && formik.errors.major && (
              <FormHelperText>{formik.errors.major}</FormHelperText>
            )}
          </FormControl>

          <TextField
            fullWidth
            label="Số tín chỉ"
            name="credits"
            value={formik.values.credits}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.credits && Boolean(formik.errors.credits)}
            helperText={formik.touched.credits && formik.errors.credits}
            disabled // Disable vì sẽ tự động điền từ học phần
          />

          <TextField
            fullWidth
            label="Năm học"
            name="academic_year"
            value={formik.values.academic_year}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.academic_year && Boolean(formik.errors.academic_year)}
            helperText={formik.touched.academic_year && formik.errors.academic_year}
            disabled // Disable vì sẽ tự động điền từ lớp học
          />

          <FormControl fullWidth error={formik.touched.course_name && Boolean(formik.errors.course_name)}>
            <InputLabel>Tên Học Phần</InputLabel>
            <Select
              name="course_name"
              value={formik.values.course_name}
              onChange={handleCourseChange} // Sử dụng handler mới
              onBlur={formik.handleBlur}
              label="Tên Học Phần"
              disabled={loading}
            >
              {courses.map((course) => (
                <MenuItem key={course.id} value={course.id}>
                  {course.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Giảng viên phụ trách"
            name="teacher"
            value={formik.values.teacher}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.teacher && Boolean(formik.errors.teacher)}
            helperText={formik.touched.teacher && formik.errors.teacher}
          />

          <FormControl fullWidth error={formik.touched.class_code && Boolean(formik.errors.class_code)}>
            <InputLabel>Mã lớp</InputLabel>
            <Select
              name="class_code"
              value={formik.values.class_code}
              onChange={handleClassChange}
              onBlur={formik.handleBlur}
              label="Mã lớp"
              disabled={loading}
            >
              {classes.map((classItem) => (
                <MenuItem key={classItem.id} value={classItem.id}>
                  {classItem.code}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth error={formik.touched.course_code && Boolean(formik.errors.course_code)}>
            <InputLabel>Mã học phần</InputLabel>
            <Select
              name="course_code"
              value={formik.values.course_code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              label="Mã học phần"
              disabled // Disable vì sẽ tự động điền từ học phần
            >
              {courses.map((course) => (
                <MenuItem key={course.id} value={course.id}>
                  {course.code}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Học kỳ"
            name="semester"
            value={formik.values.semester}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.semester && Boolean(formik.errors.semester)}
            helperText={formik.touched.semester && formik.errors.semester}
            disabled // Disable vì sẽ tự động điền từ lớp học
          />


          <TextField
            fullWidth
            label="Tên"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />

          <FormControl fullWidth error={formik.touched.clo_type && Boolean(formik.errors.clo_type)}>
            <InputLabel>Loại CLO</InputLabel>
            <Select
              name="clo_type"
              value={formik.values.clo_type}
              onChange={(e) => {
                console.log('Selected CLO:', e.target.value);
                formik.handleChange(e);
              }}
              onBlur={formik.handleBlur}
              label="Loại CLO"
              disabled={loading}
            >
              {cloTypes.map((cloType) => (
                <MenuItem key={cloType.id} value={cloType.id}>
                  {cloType.name}
                </MenuItem>
              ))}
              {cloTypes.length === 0 && (
                <MenuItem disabled>Không có dữ liệu</MenuItem>
              )}
            </Select>
            {formik.touched.clo_type && formik.errors.clo_type && (
              <FormHelperText>{formik.errors.clo_type}</FormHelperText>
            )}
          </FormControl>

          <FormControl fullWidth error={formik.touched.exam_format && Boolean(formik.errors.exam_format)}>
            <InputLabel>Hình thức thi</InputLabel>
            <Select
              name="exam_format"
              value={formik.values.exam_format}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              label="Hình thức thi"
            >
              <MenuItem value="ESSAY">Tiểu luận</MenuItem>
              <MenuItem value="PRACTICE">Thực hành</MenuItem>
              <MenuItem value="WRITTEN">Tự luận</MenuItem>
              <MenuItem value="MCQ">Trắc nghiệm</MenuItem>
            </Select>
            {formik.touched.exam_format && formik.errors.exam_format && (
              <FormHelperText>{formik.errors.exam_format}</FormHelperText>
            )}
          </FormControl>

          <TextField
            fullWidth
            label="Các chương (VD: 1,2,3)"
            name="chapters"
            value={formik.values.chapters_input || ''}
            onChange={(e) => {
              const value = e.target.value;
              formik.setFieldValue('chapters_input', value);
              
              // Chuyển đổi thành mảng số nguyên
              const chaptersArr = value
                .split(',')
                .map(ch => ch.trim())
                .filter(ch => ch !== '')
                .map(ch => parseInt(ch))
                .filter(ch => !isNaN(ch));
              
              formik.setFieldValue('chapters', chaptersArr);
            }}
            onBlur={formik.handleBlur}
            error={formik.touched.chapters && Boolean(formik.errors.chapters)}
            helperText={formik.touched.chapters && formik.errors.chapters}
          />

          <TextField
            fullWidth
            label="Mô tả"
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.description && Boolean(formik.errors.description)}
            helperText={formik.touched.description && formik.errors.description}
            multiline
            rows={4}
          />

          <TextField
            fullWidth
            label="Tỷ lệ kỳ vọng (%)"
            name="pass_expectation_rate"
            type="number"
            value={formik.values.pass_expectation_rate}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.pass_expectation_rate && Boolean(formik.errors.pass_expectation_rate)}
            helperText={formik.touched.pass_expectation_rate && formik.errors.pass_expectation_rate}
            inputProps={{ min: 0, max: 100 }}
          />

          <TextField
            fullWidth
            label="Điểm chuẩn CLO"
            name="clo_pass_threshold"
            type="number"
            value={formik.values.clo_pass_threshold}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.clo_pass_threshold && Boolean(formik.errors.clo_pass_threshold)}
            helperText={formik.touched.clo_pass_threshold && formik.errors.clo_pass_threshold}
            inputProps={{ min: 0, max: 10, step: 0.1 }}
          />

          <TextField
            fullWidth
            label="Điểm tối đa"
            name="max_score"
            type="number"
            value={formik.values.max_score}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.max_score && Boolean(formik.errors.max_score)}
            helperText={formik.touched.max_score && formik.errors.max_score}
            inputProps={{ min: 0, step: 0.1 }}
          />
        </Box>
      </Paper>

      {/* Phần 2: Upload files */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          II. Upload các file cần thiết
          <Typography variant="caption" sx={{ ml: 2, color: 'error.main' }}>
            (Dành cho hình thức thi trắc nghiệm)
          </Typography>
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 3, mt: 3 }}>
          <Box>
            <Typography sx={{ mb: 1 }}>File đáp án (answer_file) *</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <FileUpload onFileSelect={handleFileSelect('answerFile')} />
              <Typography sx={{ color: 'text.secondary' }}>
                {files.answerFile ? files.answerFile.name : 'Không có dữ liệu'}
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography sx={{ mb: 1 }}>File phân loại (classification_file) *</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <FileUpload onFileSelect={handleFileSelect('retakeAnswerFile')} />
              <Typography sx={{ color: 'text.secondary' }}>
                {files.retakeAnswerFile ? files.retakeAnswerFile.name : 'Không có dữ liệu'}
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography sx={{ mb: 1 }}>File bài làm sinh viên (student_answer_file) *</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <FileUpload onFileSelect={handleFileSelect('finalFile')} />
              <Typography sx={{ color: 'text.secondary' }}>
                {files.finalFile ? files.finalFile.name : 'Không có dữ liệu'}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="contained"
            onClick={formik.handleSubmit}
            disabled={loading}
            sx={{
              bgcolor: '#1976d2',
              '&:hover': { bgcolor: '#115293' },
              px: 4
            }}
          >
            {loading ? 'ĐANG XỬ LÝ...' : 'GỬI BÁO CÁO'}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Step1;