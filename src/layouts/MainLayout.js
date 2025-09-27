import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Button
} from '@mui/material';
import { AccountCircle } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice';

const MainLayout = ({ children }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { role } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const handleProfileClick = () => {
    handleClose();
    navigate(`/${role}/profile`);
  };

  // Định nghĩa menu items dựa trên role
  const getMenuItems = () => {
    switch (role) {
      case 'root':
        return [
          { label: 'QUẢN LÝ TÀI KHOẢN', path: '/root' },
                    { label: 'QUẢN LÝ CHƯƠNG TRÌNH', path: '/root/programs' },
                    { label: 'QUẢN LÝ LỚP HỌC', path: '/root/classes' },
                    { label: 'QUẢN LÝ KHÓA HỌC', path: '/root/courses' },
                    { label: 'QUẢN LÝ NGÀNH', path: '/root/majors' },
                    { label: 'QUẢN LÝ CLO', path: '/root/clo-types' }
        ];
      case 'teacher':
        return [
          { label: 'BÁO CÁO CLO', path: '/teacher/clo-report' },
          { label: 'DỰ ĐOÁN ĐIỂM', path: '/teacher/predict' },
          { label: 'BÁO CÁO PLO', path: '/teacher/plo-report' }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  const getButtonStyle = (path) => ({
    color: 'white',
    textDecoration: 'none',
    padding: '20px',
    borderBottom: location.pathname === path ? '3px solid white' : 'none',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
    }
  });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" sx={{ bgcolor: '#c41e3a' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 0, mr: 4 }}>
            HSMH
          </Typography>
          
          <Box sx={{ flexGrow: 1, display: 'flex' }}>
            {menuItems.map((item) => (
              <Button
                key={item.path}
                sx={getButtonStyle(item.path)}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <IconButton
            size="large"
            onClick={handleMenu}
            color="inherit"
          >
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleProfileClick}>Thông tin tài khoản</MenuItem>
            <MenuItem onClick={handleLogout}>Đăng xuất</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
