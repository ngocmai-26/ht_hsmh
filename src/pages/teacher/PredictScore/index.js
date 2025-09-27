import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText
} from '@mui/material';

const PredictScore = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    teacherName: '',
    courseCode: ''
  });

  const [predictionResult, setPredictionResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Call API to get prediction
    setPredictionResult({
      result: 'Đạt',
      score: 7.0,
      reasons: [
        'Điểm quá trình tốt',
        'Tham gia đầy đủ các buổi học',
        'Hoàn thành tốt bài tập'
      ],
      suggestions: [
        'Cần tăng cường làm bài tập thêm',
        'Nên tham gia các hoạt động nhóm',
        'Tập trung hơn trong giờ học'
      ]
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        I. Thông tin dự đoán
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <TextField
              required
              label="Mã số sinh viên"
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            />
            <TextField
              required
              label="Tên giảng viên"
              value={formData.teacherName}
              onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
            />
            <TextField
              required
              label="Mã Môn học"
              value={formData.courseCode}
              onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
            />
          </Box>
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              type="submit"
              sx={{ bgcolor: '#1976d2' }}
            >
              Dự đoán
            </Button>
          </Box>
        </form>
      </Paper>

      {predictionResult && (
        <>
          <Typography variant="h6" gutterBottom>
            II. Kết quả dự đoán
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Kết quả môn học: <span style={{ color: 'green' }}>{predictionResult.result}</span>
              </Typography>
              <Typography variant="subtitle1" gutterBottom>
                Điểm CLO dự đoán: {predictionResult.score}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Nguyên nhân:
              </Typography>
              <List>
                {predictionResult.reasons.map((reason, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${reason}`} />
                  </ListItem>
                ))}
              </List>
            </Box>

            <Box>
              <Typography variant="subtitle1" gutterBottom>
                Cách khắc phục:
              </Typography>
              <List>
                {predictionResult.suggestions.map((suggestion, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${suggestion}`} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Paper>
        </>
      )}
    </Box>
  );
};

export default PredictScore;
