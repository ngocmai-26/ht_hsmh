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
  clo_weight: Yup.number()
    .required('Vui lòng nhập trọng số CLO')
    .min(0, 'Trọng số phải từ 0-100')
    .max(100, 'Trọng số phải từ 0-100'),
  description: Yup.string()
    .required('Vui lòng nhập mô tả'),
  major_id: Yup.number()
    .required('Vui lòng chọn ngành'),
  
  // CLO validation
  clos: Yup.array().of(
    Yup.object().shape({
      code: Yup.string()
        .required('Vui lòng nhập mã CLO'),
      name: Yup.string()
        .required('Vui lòng nhập tên CLO'),
      description: Yup.string()
        .required('Vui lòng nhập mô tả CLO'),
      weight: Yup.number()
        .required('Vui lòng nhập trọng số')
        .min(0, 'Trọng số phải từ 0-100')
        .max(100, 'Trọng số phải từ 0-100'),
      is_evaluation: Yup.number()
        .required('Vui lòng chọn trạng thái đánh giá')
        .min(0, 'Giá trị phải là 0 hoặc 1')
        .max(1, 'Giá trị phải là 0 hoặc 1')
    })
  ).min(1, 'Vui lòng thêm ít nhất một CLO')
});

const CreateCourseDialog = ({ open, onClose, onSuccess }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [majors, setMajors] = useState([]);

  useEffect(() => {
    const fetchMajors = async () => {
      try {
        const response = await academicService.getMajors(token, 1, 100);
        if (response.data) {
          setMajors(response.data.results || []);
        }
      } catch (error) {
        console.error('Error fetching majors:', error);
      }
    };

    if (open) {
      fetchMajors();
    }
  }, [open, token]);

  const formik = useFormik({
    initialValues: {
      // Course values
      code: '',
      name: '',
      number_of_credits: '',
      clo_weight: '',
      description: '',
      major_id: '',

      // CLO values
      clos: [{
        code: '',
        name: '',
        description: '',
        weight: '',
        is_evaluation: 0
      }]
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        // Tạo khóa học trước
        const courseResponse = await academicService.createCourse({
          code: values.code,
          name: values.name,
          number_of_credits: parseInt(values.number_of_credits),
          clo_weight: parseInt(values.clo_weight),
          description: values.description,
          major: parseInt(values.major_id)
        }, token);

        // Sau khi có course_id, tạo tất cả CLO cùng lúc
        if (courseResponse.data?.id) {
          const bulkData = {
            clo_types: values.clos.map(clo => ({
              name: clo.name,
              description: clo.description,
              is_evaluation: parseInt(clo.is_evaluation),
              weight: parseFloat(clo.weight)
            })),
            course: courseResponse.data.id
          };
          await academicService.createCLOTypesBulk(bulkData, token);
        }

        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error creating course and CLO:', error);
        formik.setErrors({ submit: error.message });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>Thêm khóa học</DialogTitle>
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
              inputProps={{ min: 1 }}
            />
            <TextField
              fullWidth
              name="clo_weight"
              label="Trọng số CLO (%)"
              type="number"
              value={formik.values.clo_weight}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.clo_weight && Boolean(formik.errors.clo_weight)}
              helperText={formik.touched.clo_weight && formik.errors.clo_weight}
              inputProps={{ min: 0, max: 100 }}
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

            {/* CLO Fields */}
            <Box sx={{ mt: 2, mb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1">Thông tin CLO</Typography>
              <Button
                variant="contained"
                size="small"
                onClick={() => {
                  const newClos = [...formik.values.clos, {
                    code: '',
                    name: '',
                    description: '',
                    weight: '',
                    is_evaluation: 0
                  }];
                  formik.setFieldValue('clos', newClos);
                }}
              >
                + Thêm CLO
              </Button>
            </Box>
            
            {formik.values.clos.map((clo, index) => (
                <Box key={index} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle2">CLO {index + 1}</Typography>
                  {formik.values.clos.length > 1 && (
                    <Button
                      color="error"
                      size="small"
                      onClick={() => {
                        const newClos = formik.values.clos.filter((_, i) => i !== index);
                        formik.setFieldValue('clos', newClos);
                      }}
                    >
                      - Xóa
                    </Button>
                  )}
                </Box>

                <TextField
                  fullWidth
                  name={`clos.${index}.code`}
                  label="Mã CLO"
                  value={clo.code}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.clos?.[index]?.code && Boolean(formik.errors.clos?.[index]?.code)}
                  helperText={formik.touched.clos?.[index]?.code && formik.errors.clos?.[index]?.code}
                  sx={{ mb: 2 }}
                />
                
                <TextField
                  fullWidth
                  name={`clos.${index}.name`}
                  label="Tên CLO"
                  value={clo.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.clos?.[index]?.name && Boolean(formik.errors.clos?.[index]?.name)}
                  helperText={formik.touched.clos?.[index]?.name && formik.errors.clos?.[index]?.name}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  name={`clos.${index}.description`}
                  label="Mô tả CLO"
                  multiline
                  rows={2}
                  value={clo.description}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.clos?.[index]?.description && Boolean(formik.errors.clos?.[index]?.description)}
                  helperText={formik.touched.clos?.[index]?.description && formik.errors.clos?.[index]?.description}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  name={`clos.${index}.weight`}
                  label="Trọng số"
                  type="number"
                  value={clo.weight}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.clos?.[index]?.weight && Boolean(formik.errors.clos?.[index]?.weight)}
                  helperText={formik.touched.clos?.[index]?.weight && formik.errors.clos?.[index]?.weight}
                  inputProps={{ min: 0, max: 100 }}
                  sx={{ mb: 2 }}
                />
                <FormControl fullWidth>
                  <InputLabel>Trạng thái đánh giá</InputLabel>
                  <Select
                    name={`clos.${index}.is_evaluation`}
                    value={clo.is_evaluation}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    label="Trạng thái đánh giá"
                  >
                    <MenuItem value={0}>Không</MenuItem>
                    <MenuItem value={1}>Có</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            ))}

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
            {loading ? 'Đang xử lý...' : 'Thêm mới'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateCourseDialog;