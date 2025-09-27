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
import CreateCourseDialog from './dialogs/CreateCourseDialog';
import EditCourseDialog from './dialogs/EditCourseDialog';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const { token } = useSelector((state) => state.auth);

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const response = await academicService.getCourses(token, page + 1, rowsPerPage);
      if (response.data) {
        setCourses(response.data.results || []);
        setTotalPages(response.data.total_page || 0);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, token]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa khóa học này?')) {
      try {
        await academicService.deleteCourse(id, token);
        fetchCourses();
      } catch (error) {
        console.error('Error deleting course:', error);
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5">Quản lý khóa học</Typography>
        <Button 
          variant="contained" 
          onClick={() => setOpenCreateDialog(true)}
          sx={{ 
            bgcolor: '#1976d2',
            '&:hover': { bgcolor: '#115293' }
          }}
        >
          THÊM KHÓA HỌC
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mã khóa học</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Tên khóa học</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Số tín chỉ</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mô tả</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Ngành</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">Đang tải...</TableCell>
              </TableRow>
            ) : courses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">Không có dữ liệu</TableCell>
              </TableRow>
            ) : (
              courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>{course.code}</TableCell>
                  <TableCell>{course.name}</TableCell>
                  <TableCell>{course.number_of_credits}</TableCell>
                  <TableCell>{course.description}</TableCell>
                  <TableCell>{course.major?.name}</TableCell>
                  <TableCell>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ffd700', mr: 1 }}
                      onClick={() => {
                        setSelectedCourse(course);
                        setOpenEditDialog(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ff0000' }}
                      onClick={() => handleDelete(course.id)}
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

      <CreateCourseDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onSuccess={() => {
          fetchCourses();
          setOpenCreateDialog(false);
        }}
      />

      <EditCourseDialog
        open={openEditDialog}
        onClose={() => {
          setOpenEditDialog(false);
          setSelectedCourse(null);
        }}
        onSuccess={() => {
          fetchCourses();
          setOpenEditDialog(false);
          setSelectedCourse(null);
        }}
        courseData={selectedCourse}
      />
    </Box>
  );
};

export default Courses;