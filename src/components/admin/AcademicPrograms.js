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
import CreateProgramDialog from './dialogs/CreateProgramDialog';
import EditProgramDialog from './dialogs/EditProgramDialog';

const AcademicPrograms = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const { token } = useSelector((state) => state.auth);

  const fetchPrograms = useCallback(async () => {
    try {
      setLoading(true);
      const response = await academicService.getAcademicPrograms(token, page + 1, rowsPerPage);
      if (response.data) {
        setPrograms(response.data.results || []);
        setTotalPages(response.data.total_page || 0);
      }
    } catch (error) {
      console.error('Error fetching programs:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, token]);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa chương trình này?')) {
      try {
        await academicService.deleteAcademicProgram(id, token);
        fetchPrograms();
      } catch (error) {
        console.error('Error deleting program:', error);
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5">Quản lý chương trình học</Typography>
        <Button 
          variant="contained" 
          onClick={() => setOpenCreateDialog(true)}
          sx={{ 
            bgcolor: '#1976d2',
            '&:hover': { bgcolor: '#115293' }
          }}
        >
          THÊM CHƯƠNG TRÌNH
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mã</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Tên chương trình</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mô tả</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">Đang tải...</TableCell>
              </TableRow>
            ) : programs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">Không có dữ liệu</TableCell>
              </TableRow>
            ) : (
              programs.map((program) => (
                <TableRow key={program.id}>
                  <TableCell>{program.code}</TableCell>
                  <TableCell>{program.name}</TableCell>
                  <TableCell>{program.description}</TableCell>
                  <TableCell>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ffd700', mr: 1 }}
                      onClick={() => {
                        setSelectedProgram(program);
                        setOpenEditDialog(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ff0000' }}
                      onClick={() => handleDelete(program.id)}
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

      <CreateProgramDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onSuccess={() => {
          fetchPrograms();
          setOpenCreateDialog(false);
        }}
      />

      <EditProgramDialog
        open={openEditDialog}
        onClose={() => {
          setOpenEditDialog(false);
          setSelectedProgram(null);
        }}
        onSuccess={() => {
          fetchPrograms();
          setOpenEditDialog(false);
          setSelectedProgram(null);
        }}
        program={selectedProgram}
      />
    </Box>
  );
};

export default AcademicPrograms;