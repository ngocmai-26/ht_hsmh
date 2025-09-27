import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  Button,
  Typography,
  Container,
  Box,
  Paper
} from '@mui/material';
import { verify } from '../redux/slices/authSlice';

const validationSchema = Yup.object({
  otp: Yup.string()
    .required('Vui lòng nhập mã OTP')
});

const Verify = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, verificationEmail, needsVerification } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!needsVerification) {
      navigate('/login');
    }
  }, [needsVerification, navigate]);

  const handleSubmit = async (values) => {
    if (verificationEmail) {
      dispatch(verify({ email: verificationEmail, otp: values.otp }));
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Typography component="h1" variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            Xác thực tài khoản
          </Typography>
          <Typography variant="body2" sx={{ mb: 3, textAlign: 'center', color: 'text.secondary' }}>
            Vui lòng nhập mã OTP đã được gửi đến email của bạn
          </Typography>
          <Formik
            initialValues={{ otp: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, handleChange, handleBlur, values }) => (
              <Form style={{ width: '100%' }}>
                <TextField
                  margin="normal"
                  fullWidth
                  id="otp"
                  name="otp"
                  label="Mã OTP"
                  value={values.otp}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.otp && Boolean(errors.otp)}
                  helperText={touched.otp && errors.otp}
                  sx={{ mb: 2 }}
                />
                {error && (
                  <Typography color="error" variant="body2" sx={{ mt: 1, mb: 1, textAlign: 'center' }}>
                    {error.message}
                  </Typography>
                )}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2,
                    mb: 2,
                    py: 1.5,
                    bgcolor: '#1976d2',
                    '&:hover': {
                      bgcolor: '#115293'
                    }
                  }}
                  disabled={loading || !verificationEmail}
                >
                  {loading ? 'Đang xác thực...' : 'Xác thực'}
                </Button>
              </Form>
            )}
          </Formik>
        </Paper>
      </Box>
    </Container>
  );
};

export default Verify;