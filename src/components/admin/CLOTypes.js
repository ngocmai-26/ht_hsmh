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
import CreateCLOTypeDialog from './dialogs/CreateCLOTypeDialog';
import EditCLOTypeDialog from './dialogs/EditCLOTypeDialog';

const CLOTypes = () => {
  const [cloTypes, setCLOTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedCLOType, setSelectedCLOType] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const { token } = useSelector((state) => state.auth);

  const fetchCLOTypes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await academicService.getCLOTypes(token);
      if (response.data) {
        // Dữ liệu trả về trực tiếp là mảng các CLO
        setCLOTypes(response.data || []);
        // Tính tổng số trang dựa trên số lượng items
        setTotalPages(Math.ceil((response.data || []).length / rowsPerPage));
      }
    } catch (error) {
      console.error('Error fetching CLO types:', error);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, token]);

  useEffect(() => {
    fetchCLOTypes();
  }, [fetchCLOTypes]);

  // Tính toán dữ liệu cho trang hiện tại
  const getCurrentPageData = () => {
    const start = page * rowsPerPage;
    const end = start + rowsPerPage;
    return cloTypes.slice(start, end);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa loại CLO này?')) {
      try {
        await academicService.deleteCLOType(id, token);
        fetchCLOTypes();
      } catch (error) {
        console.error('Error deleting CLO type:', error);
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5">Quản lý loại CLO</Typography>
        <Button 
          variant="contained" 
          onClick={() => setOpenCreateDialog(true)}
          sx={{ 
            bgcolor: '#1976d2',
            '&:hover': { bgcolor: '#115293' }
          }}
        >
          THÊM LOẠI CLO
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mã CLO</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Tên CLO</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Mô tả</TableCell>
              <TableCell sx={{ bgcolor: '#f5f5f5', fontWeight: 'bold' }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">Đang tải...</TableCell>
              </TableRow>
            ) : cloTypes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">Không có dữ liệu</TableCell>
              </TableRow>
            ) : (
              getCurrentPageData().map((cloType) => (
                <TableRow key={cloType.id}>
                  <TableCell>{cloType.code}</TableCell>
                  <TableCell>{cloType.name}</TableCell>
                  <TableCell>{cloType.description}</TableCell>
                  <TableCell>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ffd700', mr: 1 }}
                      onClick={() => {
                        setSelectedCLOType(cloType);
                        setOpenEditDialog(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton 
                      size="small"
                      sx={{ color: '#ff0000' }}
                      onClick={() => handleDelete(cloType.id)}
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
          count={cloTypes.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Số dòng mỗi trang:"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} của ${count}`}
        />
      </TableContainer>

      <CreateCLOTypeDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
        onSuccess={() => {
          fetchCLOTypes();
          setOpenCreateDialog(false);
        }}
      />

      <EditCLOTypeDialog
        open={openEditDialog}
        onClose={() => {
          setOpenEditDialog(false);
          setSelectedCLOType(null);
        }}
        onSuccess={() => {
          fetchCLOTypes();
          setOpenEditDialog(false);
          setSelectedCLOType(null);
        }}
        cloTypeData={selectedCLOType}
      />
    </Box>
  );
};

export default CLOTypes;
