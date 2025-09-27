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
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import academicService from '../../services/academicService';
import { useSelector } from 'react-redux';
import CreateClassDialog from './dialogs/CreateClassDialog';
import EditClassDialog from './dialogs/EditClassDialog';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const { token } = useSelector((state) => state.auth);

  const fetchClasses = useCallback(async () => {
    try {
      setLoading(true);
      const response = await academicService.getClasses(token, page + 1, rowsPerPage);
      if (response.data) {
        setClasses(response.data.results || []);
        setTotalPages(response.data.total_page || 0);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, token]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lớp học này?')) {
      try {
        await academicService.deleteClass(id, token);
        fetchClasses();
      } catch (error) {
        console.error('Error deleting class:', error);
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5">Quản lý lớp học</Typography>
        <Button 
          variant="contained" 
          onClick={() => setOpenCreateDialog(true)}
          sx={{ 
            bgcolor: '#1976d2',
            '&:hover': { bgcolor: '#115293' }
          }}
        >
          THÊM LỚP HỌC
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mã lớp</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Tên lớp</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Học kỳ</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Năm học</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mô tả</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">Đang tải...</TableCell>
              </TableRow>
            ) : classes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">Không có dữ liệu</TableCell>
              </TableRow>
            ) : (
              classes.map((classItem) => (
                <TableRow key={classItem.id}>
                  <TableCell>{classItem.code}</TableCell>
                  <TableCell>{classItem.name}</TableCell>
                  <TableCell>{classItem.semester}</TableCell>
                  <TableCell>{classItem.year}</TableCell>
                  <TableCell>{classItem.description}</TableCell>
                  <TableCell>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ffd700', mr: 1 }}
                      onClick={() => {
                        setSelectedClass(classItem);
                        setOpenEditDialog(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ff0000' }}
                      onClick={() => handleDelete(classItem.id)}
                    >
                      <DeleteIcon />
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

      <CreateClassDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onSuccess={() => {
          fetchClasses();
          setOpenCreateDialog(false);
        }}
      />

      <EditClassDialog
        open={openEditDialog}
        onClose={() => {
          setOpenEditDialog(false);
          setSelectedClass(null);
        }}
        onSuccess={() => {
          fetchClasses();
          setOpenEditDialog(false);
          setSelectedClass(null);
        }}
        classData={selectedClass}
      />
    </Box>
  );
};

export default Classes;
