import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Alert,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import userService from '../../services/userService';

const validationSchema = Yup.object({
  current_password: Yup.string()
    .required('Vui lòng nhập mật khẩu hiện tại'),
  new_password: Yup.string()
    .required('Vui lòng nhập mật khẩu mới')
    .min(8, 'Mật khẩu phải có ít nhất 8 ký tự')
});

const ChangePasswordDialog = ({ open, onClose }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const formik = useFormik({
    initialValues: {
      current_password: '',
      new_password: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await userService.changePassword(values, token);
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          formik.resetForm();
        }, 1500);
      } catch (error) {
        formik.setErrors({ submit: error.message });
      } finally {
        setLoading(false);
      }
    }
  });

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '8px'
        }
      }}
    >
      <DialogTitle sx={{ 
        m: 0, 
        p: 2,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #e0e0e0'
      }}>
        Đổi mật khẩu
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            color: (theme) => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <form onSubmit={formik.handleSubmit}>
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ display: 'grid', gap: 2 }}>
            <TextField
              fullWidth
              type="password"
              name="current_password"
              label="Mật khẩu hiện tại"
              variant="outlined"
              size="small"
              value={formik.values.current_password}
              onChange={formik.handleChange}
              error={formik.touched.current_password && Boolean(formik.errors.current_password)}
              helperText={formik.touched.current_password && formik.errors.current_password}
            />
            <TextField
              fullWidth
              type="password"
              name="new_password"
              label="Mật khẩu mới"
              variant="outlined"
              size="small"
              value={formik.values.new_password}
              onChange={formik.handleChange}
              error={formik.touched.new_password && Boolean(formik.errors.new_password)}
              helperText={formik.touched.new_password && formik.errors.new_password}
            />
            {formik.errors.submit && (
              <Alert severity="error">{formik.errors.submit}</Alert>
            )}
            {success && (
              <Alert severity="success">Đổi mật khẩu thành công!</Alert>
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ 
          p: 2,
          borderTop: '1px solid #e0e0e0'
        }}>
          <Button 
            onClick={handleClose}
            sx={{
              color: '#666',
              '&:hover': {
                bgcolor: 'rgba(0, 0, 0, 0.04)'
              },
              textTransform: 'none',
              minWidth: '100px'
            }}
          >
            Hủy
          </Button>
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
              minWidth: '100px'
            }}
          >
            {loading ? 'Đang xử lý...' : 'Đổi mật khẩu'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ChangePasswordDialog;