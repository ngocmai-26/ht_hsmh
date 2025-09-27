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
  FormHelperText
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import academicService from '../../../services/academicService';

const validationSchema = Yup.object({
  code: Yup.string()
    .required('Vui lòng nhập mã ngành'),
  name: Yup.string()
    .required('Vui lòng nhập tên ngành'),
  description: Yup.string(),
  academic_program: Yup.number()
    .required('Vui lòng chọn chương trình học')
});

const CreateMajorDialog = ({ open, onClose, onSuccess }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [academicPrograms, setAcademicPrograms] = useState([]);

  useEffect(() => {
    const fetchAcademicPrograms = async () => {
      try {
        const response = await academicService.getAcademicPrograms(token, 1, 100);
        if (response.data) {
          setAcademicPrograms(response.data.results || []);
        }
      } catch (error) {
        console.error('Error fetching academic programs:', error);
      }
    };

    if (open) {
      fetchAcademicPrograms();
    }
  }, [open, token]);

  const formik = useFormik({
    initialValues: {
      code: '',
      name: '',
      description: '',
      academic_program: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await academicService.createMajor(values, token);
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error creating major:', error);
        formik.setErrors({ submit: error.message });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>Thêm ngành</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              mt: 2
            }}
          >
            <TextField
              fullWidth
              name="code"
              label="Mã ngành"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
            />
            <TextField
              fullWidth
              name="name"
              label="Tên ngành"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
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
              error={formik.touched.academic_program && Boolean(formik.errors.academic_program)}
            >
              <InputLabel>Chương trình học</InputLabel>
              <Select
                name="academic_program"
                value={formik.values.academic_program}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Chương trình học"
              >
                {academicPrograms.map((program) => (
                  <MenuItem key={program.id} value={program.id}>
                    {program.name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.academic_program && formik.errors.academic_program && (
                <FormHelperText>{formik.errors.academic_program}</FormHelperText>
              )}
            </FormControl>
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
          >
            {loading ? 'Đang xử lý...' : 'Thêm mới'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateMajorDialog;