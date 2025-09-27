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
import CreateMajorDialog from './dialogs/CreateMajorDialog';
import EditMajorDialog from './dialogs/EditMajorDialog';

const Majors = () => {
  const [majors, setMajors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedMajor, setSelectedMajor] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const { token } = useSelector((state) => state.auth);

  const fetchMajors = useCallback(async () => {
    try {
      setLoading(true);
      const response = await academicService.getMajors(token, page + 1, rowsPerPage);
      if (response.data) {
        setMajors(response.data.results || []);
        setTotalPages(response.data.total_page || 0);
      }
    } catch (error) {
      console.error('Error fetching majors:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, token]);

  useEffect(() => {
    fetchMajors();
  }, [fetchMajors]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa ngành này?')) {
      try {
        await academicService.deleteMajor(id, token);
        fetchMajors();
      } catch (error) {
        console.error('Error deleting major:', error);
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5">Quản lý ngành</Typography>
        <Button 
          variant="contained" 
          onClick={() => setOpenCreateDialog(true)}
          sx={{ 
            bgcolor: '#1976d2',
            '&:hover': { bgcolor: '#115293' }
          }}
        >
          THÊM NGÀNH
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mã ngành</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Tên ngành</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mô tả</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Chương trình học</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">Đang tải...</TableCell>
              </TableRow>
            ) : majors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">Không có dữ liệu</TableCell>
              </TableRow>
            ) : (
              majors.map((major) => (
                <TableRow key={major.id}>
                  <TableCell>{major.code}</TableCell>
                  <TableCell>{major.name}</TableCell>
                  <TableCell>{major.description}</TableCell>
                  <TableCell>{major.academic_program?.name}</TableCell>
                  <TableCell>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ffd700', mr: 1 }}
                      onClick={() => {
                        setSelectedMajor(major);
                        setOpenEditDialog(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ff0000' }}
                      onClick={() => handleDelete(major.id)}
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

      <CreateMajorDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onSuccess={() => {
          fetchMajors();
          setOpenCreateDialog(false);
        }}
      />

      <EditMajorDialog
        open={openEditDialog}
        onClose={() => {
          setOpenEditDialog(false);
          setSelectedMajor(null);
        }}
        onSuccess={() => {
          fetchMajors();
          setOpenEditDialog(false);
          setSelectedMajor(null);
        }}
        majorData={selectedMajor}
      />
    </Box>
  );
};

export default Majors;