import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import academicService from '../../../services/academicService';

const validationSchema = Yup.object({
  code: Yup.string().required('Vui lòng nhập mã lớp'),
  name: Yup.string().required('Vui lòng nhập tên lớp'),
  semester: Yup.number().required('Vui lòng nhập học kỳ').min(1, 'Học kỳ phải lớn hơn 0').max(3, 'Học kỳ không được lớn hơn 3'),
  year: Yup.number().required('Vui lòng nhập năm học').min(2020, 'Năm học không hợp lệ'),
  course: Yup.number().required('Vui lòng chọn khóa học'),
  teacher: Yup.string().required('Vui lòng nhập giảng viên'),
  description: Yup.string().required('Vui lòng nhập mô tả')
});

const EditClassDialog = ({ open, onClose, onSuccess, classData }) => {
  const { token } = useSelector((state) => state.auth);
  const [courses, setCourses] = React.useState([]);
  const [teachers, setTeachers] = React.useState([]);
  const [loading, setLoading] = React.useState({
    courses: false,
    teachers: false
  });

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(prev => ({ ...prev, courses: true }));
        const coursesResponse = await academicService.getCourses(token);
        setCourses(coursesResponse.data?.results || []);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(prev => ({ ...prev, courses: false }));
      }
    };

    const fetchTeachers = async () => {
      try {
        setLoading(prev => ({ ...prev, teachers: true }));
        const response = await academicService.getUsers(token);
        // Lọc ra những user có role là teacher
        const teachersList = (response.data?.results || []).filter(user => user.role === "teacher");
        setTeachers(teachersList);
      } catch (error) {
        console.error('Error fetching teachers:', error);
      } finally {
        setLoading(prev => ({ ...prev, teachers: false }));
      }
    };

    if (open) {
      fetchData();
      fetchTeachers();
    }
  }, [token, open]);

  const formik = useFormik({
    initialValues: {
      code: classData?.code || '',
      name: classData?.name || '',
      semester: classData?.semester || 1,
      year: classData?.year || new Date().getFullYear(),
      course: classData?.course || '',
      teacher: classData?.teacher || '',
      description: classData?.description || ''
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        await academicService.updateClass(classData.id, values, token);
        onSuccess();
      } catch (error) {
        console.error('Error updating class:', error);
      }
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Sửa lớp học</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField
              fullWidth
              label="Mã lớp"
              name="code"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
            />
            <TextField
              fullWidth
              label="Tên lớp"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
            <FormControl fullWidth error={formik.touched.semester && Boolean(formik.errors.semester)}>
              <InputLabel id="semester-label">Học kỳ</InputLabel>
              <Select
                labelId="semester-label"
                label="Học kỳ"
                name="semester"
                value={formik.values.semester}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <MenuItem value={1}>1</MenuItem>
                <MenuItem value={2}>2</MenuItem>
                <MenuItem value={3}>3</MenuItem>
              </Select>
              {formik.touched.semester && formik.errors.semester && (
                <FormHelperText>{formik.errors.semester}</FormHelperText>
              )}
            </FormControl>
            <FormControl fullWidth error={formik.touched.course && Boolean(formik.errors.course)}>
              <InputLabel id="course-label">Khóa học</InputLabel>
              <Select
                labelId="course-label"
                label="Khóa học"
                name="course"
                value={formik.values.course}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                {loading.courses ? (
                  <MenuItem value="">Đang tải...</MenuItem>
                ) : courses.length === 0 ? (
                  <MenuItem value="">Không có dữ liệu</MenuItem>
                ) : (
                  courses.map((course) => (
                    <MenuItem key={course.id} value={course.id}>
                      {course.name}
                    </MenuItem>
                  ))
                )}
              </Select>
              {formik.touched.course && formik.errors.course && (
                <FormHelperText>{formik.errors.course}</FormHelperText>
              )}
            </FormControl>
            <FormControl fullWidth error={formik.touched.teacher && Boolean(formik.errors.teacher)}>
              <InputLabel id="teacher-label">Giảng viên</InputLabel>
              <Select
                labelId="teacher-label"
                label="Giảng viên"
                name="teacher"
                value={formik.values.teacher}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                {loading.teachers ? (
                  <MenuItem value="">Đang tải...</MenuItem>
                ) : teachers.length === 0 ? (
                  <MenuItem value="">Không có dữ liệu</MenuItem>
                ) : (
                  teachers.map((teacher) => (
                    <MenuItem key={teacher.id} value={teacher.id}>
                      {teacher.fullname}
                    </MenuItem>
                  ))
                )}
              </Select>
              {formik.touched.teacher && formik.errors.teacher && (
                <FormHelperText>{formik.errors.teacher}</FormHelperText>
              )}
            </FormControl>
            <TextField
              fullWidth
              label="Năm học"
              name="year"
              type="number"
              value={formik.values.year}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.year && Boolean(formik.errors.year)}
              helperText={formik.touched.year && formik.errors.year}
              inputProps={{ min: 2020 }}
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
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Hủy</Button>
          <Button 
            type="submit" 
            variant="contained"
            sx={{ 
              bgcolor: '#1976d2',
              '&:hover': { bgcolor: '#115293' }
            }}
          >
            Lưu
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditClassDialog;
