import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import academicService from '../../../services/academicService';

const validationSchema = Yup.object({
  code: Yup.string()
    .required('Vui lòng nhập mã chương trình'),
  name: Yup.string()
    .required('Vui lòng nhập tên chương trình'),
  description: Yup.string()
    .required('Vui lòng nhập mô tả')
});

const CreateProgramDialog = ({ open, onClose, onSuccess }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = React.useState(false);

  const formik = useFormik({
    initialValues: {
      code: '',
      name: '',
      description: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await academicService.createAcademicProgram({
          code: values.code,
          name: values.name,
          description: values.description
        }, token);
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error creating program:', error);
        formik.setErrors({ submit: error.message });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Thêm chương trình học</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField
              fullWidth
              name="code"
              label="Mã chương trình"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
            />
            <TextField
              fullWidth
              name="name"
              label="Tên chương trình"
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
              rows={4}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
            />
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

export default CreateProgramDialog;
