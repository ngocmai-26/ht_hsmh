import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';

// Lấy thông tin đăng nhập từ localStorage khi khởi tạo
const loadAuthState = () => {
  try {
    const authState = localStorage.getItem('authState');
    return authState ? JSON.parse(authState) : null;
  } catch (err) {
    return null;
  }
};

const savedState = loadAuthState();

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await authService.login(email, password);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const verify = createAsyncThunk(
  'auth/verify',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await authService.verify(email, otp);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const initialState = savedState || {
  user: null,
  token: null,
  role: null,
  loading: false,
  error: null,
  needsVerification: false,
  verificationEmail: null,
  isAuthenticated: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.needsVerification = false;
      state.verificationEmail = null;
      state.isAuthenticated = false;
      state.error = null;
      state.loading = false;
      // Xóa thông tin đăng nhập khỏi localStorage
      localStorage.removeItem('authState');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.code === 'account_unverify') {
          state.needsVerification = true;
          state.verificationEmail = action.meta.arg.email;
        } else {
          const { access, user_info } = action.payload.data;
          state.token = access;
          state.user = user_info;
          state.role = user_info?.role || null;
          state.isAuthenticated = true;
          // Lưu thông tin đăng nhập vào localStorage
          localStorage.setItem('authState', JSON.stringify({
            user: user_info,
            token: access,
            role: user_info?.role || null,
            isAuthenticated: true
          }));
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verify.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verify.fulfilled, (state, action) => {
        state.loading = false;
        const { access, user_info } = action.payload.data;
        state.token = access;
        state.user = user_info;
        state.role = user_info?.role || null;
        state.needsVerification = false;
        state.verificationEmail = null;
        state.isAuthenticated = true;
        // Lưu thông tin đăng nhập vào localStorage sau khi xác thực
        localStorage.setItem('authState', JSON.stringify({
          user: user_info,
          token: access,
          role: user_info?.role || null,
          isAuthenticated: true
        }));
      })
      .addCase(verify.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearError, logout } = authSlice.actions;
export default authSlice.reducer;