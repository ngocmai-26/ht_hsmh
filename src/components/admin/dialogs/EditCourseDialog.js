import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Typography
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import academicService from '../../../services/academicService';

const validationSchema = Yup.object({
  // Course validation
  code: Yup.string()
    .required('Vui lòng nhập mã khóa học'),
  name: Yup.string()
    .required('Vui lòng nhập tên khóa học'),
  number_of_credits: Yup.number()
    .required('Vui lòng nhập số tín chỉ')
    .min(1, 'Số tín chỉ phải lớn hơn 0'),
  description: Yup.string()
    .required('Vui lòng nhập mô tả'),
  major_id: Yup.number()
    .required('Vui lòng chọn ngành')
});

const EditCourseDialog = ({ open, onClose, onSuccess, courseData }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [majors, setMajors] = useState([]);
  const [cloTypes, setCLOTypes] = useState([]);
  const [courseDetail, setCourseDetail] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [majorsResponse, cloTypesResponse, courseDetailResponse] = await Promise.all([
          academicService.getMajors(token, 1, 100),
          courseData?.id ? academicService.getCLOTypes(token, courseData.id) : null,
          courseData?.id ? academicService.getCourseById(courseData.id, token) : null
        ]);

        if (majorsResponse.data) {
          setMajors(majorsResponse.data.results || []);
        }

        if (cloTypesResponse?.data) {
          setCLOTypes(cloTypesResponse.data || []);
        }

        if (courseDetailResponse?.data) {
          setCourseDetail(courseDetailResponse.data);
          // Cập nhật form với dữ liệu chi tiết
          formik.setValues({
            code: courseDetailResponse.data.code || '',
            name: courseDetailResponse.data.name || '',
            number_of_credits: courseDetailResponse.data.number_of_credits || '',
            description: courseDetailResponse.data.description || '',
            major_id: courseDetailResponse.data.major || ''
          });
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (open) {
      fetchData();
    }
  }, [open, token, courseData?.id]);

  const formik = useFormik({
    initialValues: {
      code: '',
      name: '',
      number_of_credits: '',
      description: '',
      major_id: ''
    },
    validationSchema: validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await academicService.updateCourse(courseData.id, {
          code: values.code,
          name: values.name,
          number_of_credits: parseInt(values.number_of_credits),
          description: values.description,
          major_id: parseInt(values.major_id)
        }, token);
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error updating course:', error);
        formik.setErrors({ submit: error.message });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>Sửa khóa học</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2, mt: 2 }}>
            <TextField
              fullWidth
              name="code"
              label="Mã khóa học"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
            />
            <TextField
              fullWidth
              name="name"
              label="Tên khóa học"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
            <TextField
              fullWidth
              name="number_of_credits"
              label="Số tín chỉ"
              type="number"
              value={formik.values.number_of_credits}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.number_of_credits && Boolean(formik.errors.number_of_credits)}
              helperText={formik.touched.number_of_credits && formik.errors.number_of_credits}
            />
            
            <TextField
              fullWidth
              name="description"
              label="Mô tả"
              multiline
              rows={3}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
            />
            <FormControl 
              fullWidth
              error={formik.touched.major_id && Boolean(formik.errors.major_id)}
            >
              <InputLabel>Ngành</InputLabel>
              <Select
                name="major_id"
                value={formik.values.major_id}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Ngành"
              >
                {majors.map((major) => (
                  <MenuItem key={major.id} value={major.id}>
                    {major.name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.major_id && formik.errors.major_id && (
                <FormHelperText>{formik.errors.major_id}</FormHelperText>
              )}
            </FormControl>
            {/* Danh sách CLO */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Danh sách CLO
              </Typography>
              {cloTypes.map((clo, index) => (
                <Box key={clo.id} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2">CLO {index + 1}</Typography>
                  </Box>
                  <TextField
                    fullWidth
                    label="Tên CLO"
                    value={clo.name}
                    disabled
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    label="Mô tả"
                    value={clo.description}
                    disabled
                    multiline
                    rows={2}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    label="Trọng số"
                    type="number"
                    value={clo.weight}
                    disabled
                    sx={{ mb: 2 }}
                  />
                  <FormControl fullWidth>
                    <InputLabel>Trạng thái đánh giá</InputLabel>
                    <Select
                      value={clo.is_evaluation}
                      disabled
                      label="Trạng thái đánh giá"
                    >
                      <MenuItem value={0}>Không</MenuItem>
                      <MenuItem value={1}>Có</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              ))}
            </Box>

            {formik.errors.submit && (
              <Box sx={{ color: 'error.main' }}>
                {formik.errors.submit}
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Hủy</Button>
          <Button 
            type="submit" 
            variant="contained"
            disabled={loading}
            sx={{ 
              bgcolor: '#1976d2',
              '&:hover': { bgcolor: '#115293' }
            }}
          >
            {loading ? 'Đang xử lý...' : 'Lưu'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditCourseDialog;
