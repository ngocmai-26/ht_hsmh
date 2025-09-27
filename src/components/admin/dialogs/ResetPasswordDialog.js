import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert
} from '@mui/material';
import { useSelector } from 'react-redux';
import userService from '../../../services/userService';

const ResetPasswordDialog = ({ open, onClose, userId, userName }) => {
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async () => {
    try {
      setLoading(true);
      setError('');
      await userService.resetPassword(userId, token);
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Error resetting password:', error);
      setError(error.message || 'Có lỗi xảy ra khi reset mật khẩu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Reset mật khẩu</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography>
            Bạn có chắc chắn muốn reset mật khẩu cho tài khoản <strong>{userName}</strong>?
          </Typography>
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Reset mật khẩu thành công!
            </Alert>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Hủy</Button>
        <Button 
          onClick={handleReset}
          variant="contained"
          disabled={loading || success}
          sx={{ 
            bgcolor: '#1976d2',
            '&:hover': { bgcolor: '#115293' }
          }}
        >
          {loading ? 'Đang xử lý...' : 'Reset'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ResetPasswordDialog;
