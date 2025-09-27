import React from 'react';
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
  InputLabel
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import academicService from '../../../services/academicService';

const validationSchema = Yup.object({
  code: Yup.string().required('Vui lòng nhập mã CLO'),
  name: Yup.string().required('Vui lòng nhập tên CLO'),
  description: Yup.string().required('Vui lòng nhập mô tả'),
  is_evaluation: Yup.number()
    .required('Vui lòng chọn trạng thái đánh giá')
    .min(0, 'Giá trị phải là 0 hoặc 1')
    .max(1, 'Giá trị phải là 0 hoặc 1')
});

const EditCLOTypeDialog = ({ open, onClose, onSuccess, cloTypeData }) => {
  const { token } = useSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: {
      code: cloTypeData?.code || '',
      name: cloTypeData?.name || '',
      description: cloTypeData?.description || '',
      is_evaluation: cloTypeData?.is_evaluation || 0
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        await academicService.updateCLOType(cloTypeData.id, {
          ...values,
          is_evaluation: parseInt(values.is_evaluation)
        }, token);
        onSuccess();
      } catch (error) {
        console.error('Error updating CLO type:', error);
      }
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Sửa loại CLO</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2 }}>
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
            Lưu
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditCLOTypeDialog;
