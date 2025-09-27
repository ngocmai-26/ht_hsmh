import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Typography,
  IconButton
} from '@mui/material';
import { LockReset } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import userService from '../../services/userService';
import AcademicPrograms from '../../components/admin/AcademicPrograms';
import Classes from '../../components/admin/Classes';
import Courses from '../../components/admin/Courses';
import Majors from '../../components/admin/Majors';
import CreateUserDialog from '../../components/admin/CreateUserDialog';
import ResetPasswordDialog from '../../components/admin/dialogs/ResetPasswordDialog';

const Dashboard = () => {
  const [currentTab] = useState('users');
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openResetDialog, setOpenResetDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const { token } = useSelector((state) => state.auth);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await userService.getUsers(page + 1, rowsPerPage, '', token);
      if (response.data) {
        setUsers(response.data.results || []);
        setTotalPages(response.data.total_page || 0);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, token]);

  useEffect(() => {
    if (currentTab === 'users') {
      fetchUsers();
    }
  }, [currentTab, fetchUsers]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ p: 3 }}>
      {currentTab === 'users' && (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5">Quản lý tài khoản</Typography>
            <Button 
              variant="contained" 
              onClick={() => setOpenCreateDialog(true)}
              sx={{ 
                bgcolor: '#1976d2',
                '&:hover': { bgcolor: '#115293' }
              }}
            >
              THÊM TÀI KHOẢN
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mã</TableCell>
                  <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Họ và tên</TableCell>
                  <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Số điện thoại</TableCell>
                  <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Vai trò</TableCell>
                  <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Thao tác</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">Đang tải...</TableCell>
                  </TableRow>
                ) : users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">Không có dữ liệu</TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.card_id}</TableCell>
                      <TableCell>{user.fullname}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.phone}</TableCell>
                      <TableCell>{user.role}</TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          sx={{ color: '#1976d2' }}
                          onClick={() => {
                            setSelectedUser(user);
                            setOpenResetDialog(true);
                          }}
                        >
                          <LockReset />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={totalPages * rowsPerPage}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage="Số dòng mỗi trang:"
              labelDisplayedRows={({ from, to, count }) => `${from}-${to} của ${count}`}
            />
          </TableContainer>

      <CreateUserDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onSuccess={() => {
          fetchUsers();
          setOpenCreateDialog(false);
        }}
      />

      <ResetPasswordDialog
        open={openResetDialog}
        onClose={() => {
          setOpenResetDialog(false);
          setSelectedUser(null);
        }}
        userId={selectedUser?.id}
        userName={selectedUser?.fullname}
      />
        </>
      )}

      {currentTab === 'programs' && <AcademicPrograms />}
      {currentTab === 'classes' && <Classes />}
      {currentTab === 'courses' && <Courses />}
      {currentTab === 'majors' && <Majors />}
    </Box>
  );
};

export default Dashboard;