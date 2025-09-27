import React, { useState } from 'react';
import {
  Box,
  Container,
  Button,
  Typography,
  Paper,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Stack
} from '@mui/material';

const PLOReport = () => {
  const [activeTab, setActiveTab] = useState('student-score');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 3 }}>
      <Container maxWidth="lg">
        {/* Tab Buttons */}
        <Stack direction="row" spacing={2} mb={3}>
          <Button
            variant={activeTab === 'student-score' ? 'contained' : 'outlined'}
            onClick={() => handleTabChange('student-score')}
            sx={{
              bgcolor: activeTab === 'student-score' ? '#2196f3' : 'white',
              color: activeTab === 'student-score' ? 'white' : '#666',
              '&:hover': {
                bgcolor: activeTab === 'student-score' ? '#1976d2' : '#f5f5f5'
              },
              textTransform: 'none',
              boxShadow: 'none'
            }}
          >
            Phiếu điểm từng SV
          </Button>
          <Button
            variant={activeTab === 'plo-course' ? 'contained' : 'outlined'}
            onClick={() => handleTabChange('plo-course')}
            sx={{
              bgcolor: activeTab === 'plo-course' ? '#2196f3' : 'white',
              color: activeTab === 'plo-course' ? 'white' : '#666',
              '&:hover': {
                bgcolor: activeTab === 'plo-course' ? '#1976d2' : '#f5f5f5'
              },
              textTransform: 'none',
              boxShadow: 'none'
            }}
          >
            PLO toàn khóa
          </Button>
          <Button
            variant={activeTab === 'report-result' ? 'contained' : 'outlined'}
            onClick={() => handleTabChange('report-result')}
            sx={{
              bgcolor: activeTab === 'report-result' ? '#2196f3' : 'white',
              color: activeTab === 'report-result' ? 'white' : '#666',
              '&:hover': {
                bgcolor: activeTab === 'report-result' ? '#1976d2' : '#f5f5f5'
              },
              textTransform: 'none',
              boxShadow: 'none'
            }}
          >
            Báo cáo kết quả
          </Button>
        </Stack>

        {/* Student Score Tab */}
        {activeTab === 'student-score' && (
          <>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                I. Thông tin chung về học phần
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Mã số sinh viên *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Nơi sinh *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Họ tên *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Chương trình đào tạo *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Ngày sinh *"
                    type="date"
                    size="small"
                    InputLabelProps={{
                      shrink: true,
                    }}
                    placeholder="mm/dd/yyyy"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Khóa *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                III. Xác định điểm đo lường mức đạt CLO (gọi tắt là điểm CLO)
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" sx={{ fontWeight: 500, minWidth: 120 }}>Mã học phần</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500, minWidth: 200 }}>Tên học phần</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO1</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO2</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO3</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO4</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO5</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO6</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO7</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO8</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO9</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO10</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO11</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>PLO12</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {/* Empty row for demonstration */}
                    <TableRow>
                      <TableCell colSpan={14} align="center" sx={{ py: 4, color: '#666', fontStyle: 'italic' }}>
                        Dữ liệu nhập từ dữ liệu trước đó đã nhập vào CLO hoặc trong Database các bạn đã đạt CLO
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {/* PLO Course Tab */}
        {activeTab === 'plo-course' && (
          <>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                I. Thông tin chung
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="CTĐT"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Khóa *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                III. Xác định điểm đo lường mức đạt CLO (gọi tắt là điểm CLO)
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" rowSpan={2} sx={{ fontWeight: 500, verticalAlign: 'middle' }}>TT</TableCell>
                      <TableCell align="center" rowSpan={2} sx={{ fontWeight: 500, verticalAlign: 'middle' }}>Mã số SV</TableCell>
                      <TableCell align="center" rowSpan={2} sx={{ fontWeight: 500, verticalAlign: 'middle' }}>Tên sinh viên</TableCell>
                      <TableCell align="center" colSpan={3} sx={{ fontWeight: 500 }}>PLO1</TableCell>
                      <TableCell align="center" colSpan={3} sx={{ fontWeight: 500 }}>PLO2</TableCell>
                      <TableCell align="center" colSpan={3} sx={{ fontWeight: 500 }}>PLO3</TableCell>
                      <TableCell align="center" colSpan={3} sx={{ fontWeight: 500 }}>PLO4</TableCell>
                      <TableCell align="center" colSpan={3} sx={{ fontWeight: 500 }}>PLO5</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Triển khai</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Lịch sử</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500, bgcolor: '#fff3cd' }}>Mức đạt</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Triển khai</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Lịch sử</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500, bgcolor: '#fff3cd' }}>Mức đạt</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Triển khai</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Lịch sử</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500, bgcolor: '#fff3cd' }}>Mức đạt</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Triển khai</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Lịch sử</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500, bgcolor: '#fff3cd' }}>Mức đạt</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Triển khai</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Lịch sử</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500, bgcolor: '#fff3cd' }}>Mức đạt</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell align="center">1</TableCell>
                      <TableCell align="center">10515004</TableCell>
                      <TableCell align="center">Nguyễn Văn A</TableCell>
                      <TableCell align="center">7.5</TableCell>
                      <TableCell align="center">5.5</TableCell>
                      <TableCell align="center" sx={{ bgcolor: '#fff3cd' }}>6.5</TableCell>
                      <TableCell align="center">7.3</TableCell>
                      <TableCell align="center">7.5</TableCell>
                      <TableCell align="center" sx={{ bgcolor: '#fff3cd' }}>7.6</TableCell>
                      <TableCell align="center">7.5</TableCell>
                      <TableCell align="center">7.7</TableCell>
                      <TableCell align="center" sx={{ bgcolor: '#fff3cd' }}>8.2</TableCell>
                      <TableCell align="center">8.5</TableCell>
                      <TableCell align="center">8.1</TableCell>
                      <TableCell align="center" sx={{ bgcolor: '#fff3cd' }}>8.0</TableCell>
                      <TableCell align="center">7.2</TableCell>
                      <TableCell align="center">6.0</TableCell>
                      <TableCell align="center" sx={{ bgcolor: '#fff3cd' }}>5.0</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Typography variant="body2" sx={{ mt: 2, color: '#666', fontStyle: 'italic' }}>
                Dữ liệu nhập từ dữ liệu trước đó đã nhập vào CLO hoặc trong Database các bạn đã đạt CLO
              </Typography>
            </Paper>
          </>
        )}

        {/* Report Result Tab */}
        {activeTab === 'report-result' && (
          <>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                I. Thông tin chung về học phần
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Tên khoa *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Tên CTĐT *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Tổng số sinh viên *"
                    size="small"
                    sx={{ bgcolor: 'white' }}
                  />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                II. Thống kê tỷ lệ người học đạt được CLO3
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell rowSpan={2} align="center" sx={{ fontWeight: 500, verticalAlign: 'middle' }}>PLO</TableCell>
                      <TableCell colSpan={4} align="center" sx={{ fontWeight: 500 }}>Phân loại về lượng sinh viên có điểm PLO đạt</TableCell>
                      <TableCell colSpan={3} align="center" sx={{ fontWeight: 500 }}>Tỷ lệ sinh viên có điểm PLO đạt</TableCell>
                      <TableCell rowSpan={2} align="center" sx={{ fontWeight: 500, verticalAlign: 'middle' }}>Tỷ lệ sinh viên</TableCell>
                      <TableCell rowSpan={2} align="center" sx={{ fontWeight: 500, verticalAlign: 'middle' }}>Nhận xét, đánh giá chung</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm A</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm B</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm C</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm D</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm A</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm B</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 500 }}>Điểm C</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell align="center">PLO1</TableCell>
                      <TableCell align="center">0</TableCell>
                      <TableCell align="center">0</TableCell>
                      <TableCell align="center">1</TableCell>
                      <TableCell align="center">0</TableCell>
                      <TableCell align="center">0%</TableCell>
                      <TableCell align="center">0%</TableCell>
                      <TableCell align="center">1%</TableCell>
                      <TableCell align="center">1%</TableCell>
                      <TableCell align="center"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>

            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                III. Nhận xét, đánh giá chung
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom sx={{ fontSize: '14px', fontWeight: 500 }}>
                    1. Những nguyên nhân có thể
                  </Typography>
                  <ul style={{ paddingLeft: '20px', margin: 0 }}>
                    <li>aaaaaaaaaaaaaaaaaaaaaaaaaaaa</li>
                    <li>aaaaaaaaaaaaaaaaaaaaaaaaaaaa</li>
                    <li>aaaaaaaaaaaaaaaaaaaaaaaaaaaa</li>
                  </ul>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom sx={{ fontSize: '14px', fontWeight: 500 }}>
                    2. Những nguyên nhân có thể
                  </Typography>
                  <ul style={{ paddingLeft: '20px', margin: 0 }}>
                    <li>aaaaaaaaaaaaaaaaaaaaaaaaaaaa</li>
                    <li>aaaaaaaaaaaaaaaaaaaaaaaaaaaa</li>
                    <li>aaaaaaaaaaaaaaaaaaaaaaaaaaaa</li>
                  </ul>
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                IV. Biểu đồ thống kê
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom sx={{ fontSize: '14px', fontWeight: 500, textAlign: 'center', color: '#2196f3' }}>
                    Thống kê các mức điểm PLO của sinh viên toàn khóa
                  </Typography>
                  {/* Add chart here */}
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom sx={{ fontSize: '14px', fontWeight: 500, textAlign: 'center', color: '#2196f3' }}>
                    Tỷ lệ sinh viên đạt chuẩn đầu ra CTĐT
                  </Typography>
                  {/* Add chart here */}
                </Grid>
              </Grid>
            </Paper>
          </>
        )}
      </Container>
    </Box>
  );
};

export default PLOReport;