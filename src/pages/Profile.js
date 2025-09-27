import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Alert,
  MenuItem,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import userService from '../services/userService';

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Email không hợp lệ')
    .required('Vui lòng nhập email'),
  fullname: Yup.string()
    .required('Vui lòng nhập họ tên'),
  phone: Yup.string()
    .required('Vui lòng nhập số điện thoại'),
  gender: Yup.string()
    .required('Vui lòng chọn giới tính'),
  birth_date: Yup.string()
    .required('Vui lòng nhập ngày sinh')
    .matches(/^\d{4}-\d{2}-\d{2}$/, 'Định dạng ngày sinh không hợp lệ (YYYY-MM-DD)')
});

const Profile = () => {
  const { user, token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const profileFormik = useFormik({
    initialValues: {
      email: user?.email || '',
      fullname: user?.fullname || '',
      phone: user?.phone || '',
      gender: user?.gender || '',
      birth_date: user?.birth_date || ''
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        setErrorMessage('');
        await userService.updateProfile(user.id, values, token);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } catch (error) {
        setErrorMessage(error.message || 'Có lỗi xảy ra khi cập nhật thông tin');
      } finally {
        setLoading(false);
      }
    }
  });

  const passwordFormik = useFormik({
    initialValues: {
      current_password: '',
      new_password: ''
    },
    validationSchema: Yup.object({
      current_password: Yup.string()
        .required('Vui lòng nhập mật khẩu hiện tại'),
      new_password: Yup.string()
        .min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự')
        .required('Vui lòng nhập mật khẩu mới')
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        setErrorMessage('');
        await userService.changePassword(values, token);
        setSuccess(true);
        setOpenChangePassword(false);
        passwordFormik.resetForm();
        setTimeout(() => setSuccess(false), 3000);
      } catch (error) {
        setErrorMessage(error.message || 'Có lỗi xảy ra khi đổi mật khẩu');
      } finally {
        setLoading(false);
      }
    }
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ 
          fontSize: '20px',
          fontWeight: 500,
          color: '#333'
        }}>
          Thông tin tài khoản
        </Typography>
      </Box>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Cập nhật thành công!
        </Alert>
      )}

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      <form onSubmit={profileFormik.handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="email"
              label="Email"
              variant="outlined"
              size="small"
              value={profileFormik.values.email}
              onChange={profileFormik.handleChange}
              error={profileFormik.touched.email && Boolean(profileFormik.errors.email)}
              helperText={profileFormik.touched.email && profileFormik.errors.email}
              disabled
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#f5f5f5'
                }
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="fullname"
              label="Họ và tên"
              variant="outlined"
              size="small"
              value={profileFormik.values.fullname}
              onChange={profileFormik.handleChange}
              error={profileFormik.touched.fullname && Boolean(profileFormik.errors.fullname)}
              helperText={profileFormik.touched.fullname && profileFormik.errors.fullname}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="phone"
              label="Số điện thoại"
              variant="outlined"
              size="small"
              value={profileFormik.values.phone}
              onChange={profileFormik.handleChange}
              error={profileFormik.touched.phone && Boolean(profileFormik.errors.phone)}
              helperText={profileFormik.touched.phone && profileFormik.errors.phone}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              select
              name="gender"
              label="Giới tính"
              variant="outlined"
              size="small"
              value={profileFormik.values.gender}
              onChange={profileFormik.handleChange}
              error={profileFormik.touched.gender && Boolean(profileFormik.errors.gender)}
              helperText={profileFormik.touched.gender && profileFormik.errors.gender}
            >
              <MenuItem value="male">Nam</MenuItem>
              <MenuItem value="female">Nữ</MenuItem>
              <MenuItem value="other">Khác</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="birth_date"
              label="Ngày sinh"
              type="date"
              variant="outlined"
              size="small"
              InputLabelProps={{
                shrink: true,
              }}
              value={profileFormik.values.birth_date}
              onChange={profileFormik.handleChange}
              error={profileFormik.touched.birth_date && Boolean(profileFormik.errors.birth_date)}
              helperText={profileFormik.touched.birth_date && profileFormik.errors.birth_date}
            />
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              bgcolor: '#1976d2',
              '&:hover': {
                bgcolor: '#1565c0'
              },
              textTransform: 'none',
              minWidth: '150px'
            }}
          >
            {loading ? 'Đang xử lý...' : 'CẬP NHẬT THÔNG TIN'}
          </Button>
          <Button
            variant="outlined"
            onClick={() => setOpenChangePassword(true)}
            sx={{
              color: '#1976d2',
              borderColor: '#1976d2',
              '&:hover': {
                borderColor: '#1565c0',
                bgcolor: 'rgba(25, 118, 210, 0.04)'
              },
              textTransform: 'none',
              minWidth: '150px'
            }}
          >
            ĐỔI MẬT KHẨU
          </Button>
        </Box>
      </form>

      {/* Dialog đổi mật khẩu */}
      <Dialog open={openChangePassword} onClose={() => setOpenChangePassword(false)}>
        <form onSubmit={passwordFormik.handleSubmit}>
          <DialogTitle>Đổi mật khẩu</DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                fullWidth
                name="current_password"
                label="Mật khẩu hiện tại"
                type="password"
                value={passwordFormik.values.current_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.touched.current_password && Boolean(passwordFormik.errors.current_password)}
                helperText={passwordFormik.touched.current_password && passwordFormik.errors.current_password}
              />
              <TextField
                fullWidth
                name="new_password"
                label="Mật khẩu mới"
                type="password"
                value={passwordFormik.values.new_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.touched.new_password && Boolean(passwordFormik.errors.new_password)}
                helperText={passwordFormik.touched.new_password && passwordFormik.errors.new_password}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenChangePassword(false)}>Hủy</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Đang xử lý...' : 'Đổi mật khẩu'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default Profile;