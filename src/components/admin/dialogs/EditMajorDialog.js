import React, { useState, useEffect } from 'react';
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
  MenuItem
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import academicService from '../../../services/academicService';

const validationSchema = Yup.object({
  code: Yup.string().required('Vui lòng nhập mã ngành'),
  name: Yup.string().required('Vui lòng nhập tên ngành'),
  description: Yup.string().required('Vui lòng nhập mô tả'),
  academic_program_id: Yup.string().required('Vui lòng chọn chương trình học')
});

const EditMajorDialog = ({ open, onClose, onSuccess, majorData }) => {
  const { token } = useSelector((state) => state.auth);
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
      code: majorData?.code || '',
      name: majorData?.name || '',
      description: majorData?.description || '',
      academic_program_id: majorData?.academic_program_id || ''
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        await academicService.updateMajor(majorData.id, values, token);
        onSuccess();
      } catch (error) {
        console.error('Error updating major:', error);
      }
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Sửa ngành</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField
              fullWidth
              label="Mã ngành"
              name="code"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
            />
            <TextField
              fullWidth
              label="Tên ngành"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
            <FormControl fullWidth error={formik.touched.academic_program_id && Boolean(formik.errors.academic_program_id)}>
              <InputLabel>Chương trình học</InputLabel>
              <Select
                name="academic_program_id"
                value={formik.values.academic_program_id}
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
            </FormControl>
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

export default EditMajorDialog;
