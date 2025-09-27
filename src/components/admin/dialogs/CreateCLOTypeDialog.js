import React, { useState, useEffect } from 'react';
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
  major_id: Yup.number().required('Vui lòng chọn ngành'),
  code: Yup.string().required('Vui lòng nhập mã CLO'),
  name: Yup.string().required('Vui lòng nhập tên CLO'),
  description: Yup.string().required('Vui lòng nhập mô tả'),
  weight: Yup.number()
    .required('Vui lòng nhập trọng số')
    .min(0, 'Trọng số phải từ 0-100')
    .max(100, 'Trọng số phải từ 0-100'),
  is_evaluation: Yup.number()
    .required('Vui lòng chọn trạng thái đánh giá')
    .min(0, 'Giá trị phải là 0 hoặc 1')
    .max(1, 'Giá trị phải là 0 hoặc 1')
});

const CreateCLOTypeDialog = ({ open, onClose, onSuccess }) => {
  const { token } = useSelector((state) => state.auth);
  const [academicPrograms, setAcademicPrograms] = useState([]);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [majors, setMajors] = useState([]);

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
      setSelectedProgram('');
      setMajors([]);
    }
  }, [open, token]);

  const fetchMajors = async (programId) => {
    try {
      const response = await academicService.getMajors(token, 1, 100, programId);
      if (response.data) {
        setMajors(response.data.results || []);
      }
    } catch (error) {
      console.error('Error fetching majors:', error);
    }
  };

  const formik = useFormik({
    initialValues: {
      major_id: '',
      code: '',
      name: '',
      description: '',
      weight: '',
      is_evaluation: 0
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await academicService.createCLOType({
          ...values,
          weight: parseFloat(values.weight),
          is_evaluation: parseInt(values.is_evaluation)
        }, token);
        onSuccess();
      } catch (error) {
        console.error('Error creating CLO type:', error);
      }
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Thêm loại CLO</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <FormControl 
              fullWidth
              sx={{ mb: 2 }}
            >
              <InputLabel>Chương trình đào tạo</InputLabel>
              <Select
                value={selectedProgram}
                onChange={(e) => {
                  const programId = e.target.value;
                  setSelectedProgram(programId);
                  console.log('Selected program:', programId);
                  formik.setFieldValue('major_id', '');
                  if (programId) {
                    fetchMajors(programId);
                  } else {
                    setMajors([]);
                  }
                }}
                label="Chương trình đào tạo"
              >
                {academicPrograms.map((program) => (
                  <MenuItem key={program.id} value={program.id}>
                    {program.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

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
                disabled={!selectedProgram}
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

            <TextField
              fullWidth
              label="Mã CLO"
              name="code"
              value={formik.values.code}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.code && Boolean(formik.errors.code)}
              helperText={formik.touched.code && formik.errors.code}
            />
            <TextField
              fullWidth
              label="Tên CLO"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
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
              label="Trọng số"
              name="weight"
              type="number"
              value={formik.values.weight}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.weight && Boolean(formik.errors.weight)}
              helperText={formik.touched.weight && formik.errors.weight}
              inputProps={{ min: 0, max: 100 }}
            />
            <FormControl fullWidth>
              <InputLabel>Trạng thái đánh giá</InputLabel>
              <Select
                name="is_evaluation"
                value={formik.values.is_evaluation}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Trạng thái đánh giá"
              >
                <MenuItem value={0}>Không</MenuItem>
                <MenuItem value={1}>Có</MenuItem>
              </Select>
            </FormControl>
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
            Thêm
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateCLOTypeDialog;
