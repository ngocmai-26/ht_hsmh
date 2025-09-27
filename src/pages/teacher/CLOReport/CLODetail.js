import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  CircularProgress,
  Tabs,
  Tab,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import teacherService from '../../../services/teacherService';
import academicService from '../../../services/academicService';

// Component cho phần thông tin chung về học phần
const CommonInformation = ({ examDetail }) => (
  <Box>
    <Typography variant="h6" gutterBottom>
      I. Thông tin chung về học phần
    </Typography>
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Tên ngành/CTĐT"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.academic_program?.name || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Số tín chỉ"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.course?.number_of_credits || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Năm học"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.course_class?.year || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Tên Học Phần"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.course_class?.name || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Giảng viên phụ trách"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.teacher?.name || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Mã lớp"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.course_class?.code || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Mã học phần"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.course?.code || ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Học kì"
          variant="outlined"
          size="small"
          value={examDetail?.metadata?.course_class?.semester || ''}
          disabled
        />
      </Grid>
    </Grid>
  </Box>
);

// Hàm chuyển đổi điểm số sang điểm chữ
const convertToLetterGrade = (score) => {
  if (score >= 8.5) return "A";
  if (score >= 7) return "B";
  if (score >= 5.5) return "C";
  if (score >= 4) return "D";
  return "";
};

// Hàm tính số lượng sinh viên theo từng mức điểm
const calculateGradeDistribution = (examResults) => {
  if (!examResults) return { A: 0, B: 0, C: 0, D: 0 };

  return examResults.reduce((acc, result) => {
    // Sử dụng điểm từ metadata nếu có, nếu không thì tính từ dữ liệu cũ
    const score = result.metadata?.score_on_scale_10 || ((result.total_correct_easy_questions + result.total_correct_medium_questions) * 0.25) / 6 * 10;

    if (score >= 8.5) acc.A++;
    else if (score >= 7) acc.B++;
    else if (score >= 5.5) acc.C++;
    else if (score >= 4) acc.D++;

    return acc;
  }, { A: 0, B: 0, C: 0, D: 0 });
};

// Hàm chuyển đổi định dạng thi sang tiếng Việt
const convertExamFormat = (format) => {
  switch (format?.toUpperCase()) {
    case 'ESSAY':
      return 'Tiểu luận';
    case 'PRACTICE':
      return 'Thực hành';
    case 'WRITING':
      return 'Tự luận';
    case 'MCQ':
      return 'Trắc nghiệm';
    default:
      return format || '';
  }
};

const CLODetail = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [examDetail, setExamDetail] = useState(null);
  const [cloTypes, setCloTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchData();
  }, [id]);

  useEffect(() => {
    if (examDetail?.metadata?.course?.id) {
      fetchCLOTypes(examDetail.metadata.course.id);
    }
  }, [examDetail, token]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const examResponse = await teacherService.getExamDetail(token, id);
      setExamDetail(examResponse.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching details:', error);
      setError('Có lỗi xảy ra khi tải thông tin chi tiết');
    } finally {
      setLoading(false);
    }
  };

  const fetchCLOTypes = async (courseId) => {
    try {
      const response = await academicService.getCLOTypes(token, courseId);
      setCloTypes(response.data || []);
    } catch (error) {
      console.error('Error fetching CLO types:', error);
      setCloTypes([]);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 3, textAlign: 'center', color: 'error.main' }}>
          <Typography>{error}</Typography>
        </Paper>
      </Container>
    );
  }

  const renderThongTinHPVaCLO = () => (
    <Box>
      <CommonInformation examDetail={examDetail} />

      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
        II. Chuẩn đầu ra học phần (CLO)
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Ký hiệu CLO</TableCell>
              <TableCell>Nội dung CLO</TableCell>
              <TableCell>Cấp độ năng mức đạt CLO</TableCell>
              <TableCell>Có sử dụng để đánh giá mức đạt PLO/PI</TableCell>
              <TableCell>Dữ liệu được sử dụng</TableCell>
              <TableCell>Mục tiêu</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cloTypes?.map((clo, index) => (
              <TableRow key={clo.id} sx={clo.name === 'CLO2' ? { backgroundColor: '#fff9c4' } : {}}>
                <TableCell>{clo.name}</TableCell>
                <TableCell>{clo.description}</TableCell>
                <TableCell></TableCell>
                <TableCell>{clo.is_evaluation ? 'X' : ''}</TableCell>
                <TableCell></TableCell>
                <TableCell>{clo.weight}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderThongTinLop = () => (
    <Box>
      <CommonInformation examDetail={examDetail} />

      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
        II. Ví dụ demo (CLO cần đo lường mức đạt được bôi vàng)
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Thành phần đánh giá</TableCell>
              <TableCell>Trọng số (%)</TableCell>
              <TableCell>Hình thức/công cụ kiểm tra - đánh giá</TableCell>
              <TableCell>CLO</TableCell>
              <TableCell>Trọng số CLO trong thành phần đánh giá (%)</TableCell>
              <TableCell>Điểm tối đa (thang điểm 10)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>{examDetail?.description || 'Đánh giá cuối kỳ'}</TableCell>
              <TableCell>{examDetail?.pass_expectation_rate || ""}%</TableCell>
              <TableCell>{convertExamFormat(examDetail?.exam_format)}</TableCell>
              <TableCell>
                {cloTypes.find(type => type.id === examDetail?.clo_type)?.name || examDetail?.clo_type || ''}
              </TableCell>
              <TableCell>{cloTypes.find(type => type.id === examDetail?.clo_type)?.weight || 100}%</TableCell>
              <TableCell>{examDetail?.max_score || 6}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
        III. Xác định điểm đo lường mức đạt CLO (gọi tắt là điểm CLO)
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Mã số SV</TableCell>
              <TableCell>Họ và tên SV</TableCell>
              <TableCell colSpan={3}>Điểm đo lường mức đạt CLO2</TableCell>
              <TableCell>Điểm CLO2 (điểm chữ)</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={2}></TableCell>
              <TableCell>Điểm tối đa</TableCell>
              <TableCell>Điểm thực tế</TableCell>
              <TableCell>Điểm quy đổi về thang 10</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {examDetail?.exam_results?.map((result, index) => (
              <TableRow key={index}>
                <TableCell>{result.student_code}</TableCell>
                <TableCell>{result.student_name}</TableCell>
                <TableCell>{result.metadata?.max_score || 6}</TableCell>
                <TableCell>
                  {result.metadata?.actual_score?.toFixed(2) || ((result.total_correct_easy_questions + result.total_correct_medium_questions) * 0.25).toFixed(2)}
                </TableCell>
                <TableCell>
                  {result.metadata?.score_on_scale_10?.toFixed(2) || (((result.total_correct_easy_questions + result.total_correct_medium_questions) * 0.25) / 6 * 10).toFixed(2)}
                </TableCell>
                <TableCell>
                  {result.metadata?.letter_grade || convertToLetterGrade(((result.total_correct_easy_questions + result.total_correct_medium_questions) * 0.25) / 6 * 10)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderBaoCaoKetQua = () => (
    <Box>
      <CommonInformation examDetail={examDetail} />

      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
        II. Thống kê tỷ lệ người học đạt được CLO5
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell rowSpan={2}>Lớp học phần</TableCell>
              <TableCell rowSpan={2}>Tổng số người học</TableCell>
              <TableCell colSpan={5}>Phân loại số lượng người học đạt điểm CLO2 đạt</TableCell>
              <TableCell colSpan={5}>Tỷ lệ người học đạt điểm CLO2 đạt</TableCell>
              <TableCell rowSpan={2}>Tỷ lệ người học đạt CLO2 (so với mục tiêu học kỳ vạch)</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Mức A</TableCell>
              <TableCell>Mức B</TableCell>
              <TableCell>Mức C</TableCell>
              <TableCell>Mức D</TableCell>
              <TableCell>Mức F</TableCell>
              <TableCell>Mức A</TableCell>
              <TableCell>Mức B</TableCell>
              <TableCell>Mức C</TableCell>
              <TableCell>Mức D</TableCell>
              <TableCell>Mức F</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(() => {
              const cloClassification = examDetail?.metadata?.clo_classification || {};
              const totalStudents = examDetail?.metadata?.total_students || 0;
              const passRate = examDetail?.metadata?.pass_rate || 0;

              return (
                <TableRow>
                  <TableCell>{examDetail?.metadata?.course_class?.code || ''}</TableCell>
                  <TableCell>{totalStudents}</TableCell>
                  <TableCell>{cloClassification.A?.count || 0}</TableCell>
                  <TableCell>{cloClassification.B?.count || 0}</TableCell>
                  <TableCell>{cloClassification.C?.count || 0}</TableCell>
                  <TableCell>{cloClassification.D?.count || 0}</TableCell>
                  <TableCell>{cloClassification.F?.count || 0}</TableCell>
                  <TableCell>{cloClassification.A?.percentage ? cloClassification.A.percentage.toFixed(2) : 0}%</TableCell>
                  <TableCell>{cloClassification.B?.percentage ? cloClassification.B.percentage.toFixed(2) : 0}%</TableCell>
                  <TableCell>{cloClassification.C?.percentage ? cloClassification.C.percentage.toFixed(2) : 0}%</TableCell>
                  <TableCell>{cloClassification.D?.percentage ? cloClassification.D.percentage.toFixed(2) : 0}%</TableCell>
                  <TableCell>{cloClassification.F?.percentage ? cloClassification.F.percentage.toFixed(2) : 0}%</TableCell>
                  <TableCell>{passRate.toFixed(2)}%</TableCell>
                </TableRow>
              );
            })()}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
        III. Nhận xét, đánh giá chung
      </Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          1. Những nguyên nhân có thể
        </Typography>
        <ul>
          <li>Một số sinh viên chưa có thói quen tự học thường xuyên, dẫn đến hạn chế trong việc nắm vững kiến thức.</li>
          <li>Thời gian tham gia lớp học và thảo luận còn chưa đều đặn, ảnh hưởng đến khả năng tiếp thu.</li>
          <li>Kỹ năng quản lý thời gian và lập kế hoạch học tập của sinh viên chưa được chú trọng.</li>
        </ul>

        <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
          2. Những nguyên nhân có thể
        </Typography>
        <ul>
          <li>Phương pháp giảng dạy chưa thật sự đa dạng, chưa kết hợp nhiều hình thức trực quan để tăng tính hứng thú.</li>
          <li>Hệ thống bài tập, bài kiểm tra chưa được khai thác triệt để, khiến việc cảnh báo sớm còn hạn chế.</li>
          <li>Cơ sở dữ liệu ban đầu chưa đồng bộ, gây khó khăn trong việc phân tích kết quả học tập.</li>
        </ul>
      </Paper>

      <Typography variant="h6" gutterBottom>
        IV. Biểu đồ thống kê
      </Typography>
      <TextField
        fullWidth
        label="Mục tiêu kì vọng"
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
      />
      {/* Phần biểu đồ sẽ được thêm sau */}
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Thông tin HP và CLO" sx={{ textTransform: 'none' }} />
          <Tab label="Thông tin lớp" sx={{ textTransform: 'none' }} />
          <Tab label="Báo cáo Kết quả" sx={{ textTransform: 'none' }} />
        </Tabs>
      </Box>

      {activeTab === 0 && renderThongTinHPVaCLO()}
      {activeTab === 1 && renderThongTinLop()}
      {activeTab === 2 && renderBaoCaoKetQua()}
    </Container>
  );
};

export default CLODetail;