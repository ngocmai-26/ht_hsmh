import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  MenuItem
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import userService from '../../services/userService';

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Email không hợp lệ')
    .required('Vui lòng nhập email'),
  card_id: Yup.string()
    .required('Vui lòng nhập mã thẻ'),
  fullname: Yup.string()
    .required('Vui lòng nhập họ tên'),
  birth_date: Yup.string()
    .required('Vui lòng nhập ngày sinh')
    .matches(/^\d{4}-\d{2}-\d{2}$/, 'Định dạng ngày sinh không hợp lệ (YYYY-MM-DD)'),
  gender: Yup.string()
    .required('Vui lòng chọn giới tính')
    .oneOf(['male', 'female', 'other'], 'Giới tính không hợp lệ'),
  phone: Yup.string()
    .required('Vui lòng nhập số điện thoại'),
  password: Yup.string()
    .required('Vui lòng nhập mật khẩu')
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
});

const CreateUserDialog = ({ open, onClose, onSuccess }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = React.useState(false);

  const formik = useFormik({
    initialValues: {
      email: '',
      card_id: '',
      fullname: '',
      birth_date: '',
      gender: '',
      phone: '',
      password: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await userService.createUser(values, token);
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error creating user:', error);
        formik.setErrors({ submit: error.message });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Thêm tài khoản mới</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField
              fullWidth
              name="email"
              label="Email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
            <TextField
              fullWidth
              name="card_id"
              label="Mã thẻ"
              value={formik.values.card_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.card_id && Boolean(formik.errors.card_id)}
              helperText={formik.touched.card_id && formik.errors.card_id}
            />
            <TextField
              fullWidth
              name="fullname"
              label="Họ và tên"
              value={formik.values.fullname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.fullname && Boolean(formik.errors.fullname)}
              helperText={formik.touched.fullname && formik.errors.fullname}
            />
            <TextField
              fullWidth
              name="birth_date"
              label="Ngày sinh"
              type="date"
              InputLabelProps={{
                shrink: true,
              }}
              value={formik.values.birth_date}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.birth_date && Boolean(formik.errors.birth_date)}
              helperText={formik.touched.birth_date && formik.errors.birth_date}
            />
            <TextField
              fullWidth
              select
              name="gender"
              label="Giới tính"
              value={formik.values.gender}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.gender && Boolean(formik.errors.gender)}
              helperText={formik.touched.gender && formik.errors.gender}
            >
              <MenuItem value="male">Nam</MenuItem>
              <MenuItem value="female">Nữ</MenuItem>
              <MenuItem value="other">Khác</MenuItem>
            </TextField>
            <TextField
              fullWidth
              name="phone"
              label="Số điện thoại"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
            />
            <TextField
              fullWidth
              name="password"
              label="Mật khẩu"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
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

export default CreateUserDialog;