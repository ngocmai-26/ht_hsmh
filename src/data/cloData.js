export const cloStandards = [
  {
    id: 'CLO1',
    content: 'Phân biệt sự khác nhau giữa kế toán theo cơ sở tiền và kế toán theo cơ sở dồn tích. Trình bày được mối trường pháp lý của kế toán tài chính và các nguyên tắc kế toán cơ bản. Nắm được các khái niệm cơ bản về tài chính.',
    weight: null,
    plo_weight: null,
    self_assessment: null,
    target: null
  },
  {
    id: 'CLO2',
    content: 'Vận dụng lý thuyết để hoạt động trong nghiệp vụ kinh tế phát sinh liên quan đến tiền và các khoản phải thu, hàng tồn kho, tài sản cố định.',
    weight: 'X',
    plo_weight: null,
    self_assessment: 'Đánh giá cuối kỳ - Bài thi tự luận',
    target: '60%'
  },
  {
    id: 'CLO3',
    content: 'Thể hiện kỹ năng tư duy, lập luận logic, hệ thống hóa được các kiến thức đã học để ứng dụng vào lý các tình huống phát sinh.',
    weight: null,
    plo_weight: null,
    self_assessment: null,
    target: null
  },
  {
    id: 'CLO4',
    content: 'Tôn trọng pháp luật, văn hóa trong tổ chức; thể hiện trách nhiệm đạo đức nghề nghiệp, trách nhiệm công dân.',
    weight: null,
    plo_weight: null,
    self_assessment: null,
    target: null
  }
];

export const demoData = {
  components: [
    {
      name: 'Đánh giá cuối kỳ',
      weight: '60%',
      type: 'Phần thi trắc nghiệm',
      clo: 'CLO2',
      achievement: '100%',
      score: 10
    }
  ]
};

export const studentScores = {
  class_code: '277TH01',
  total_students: 123,
  score_distribution: {
    'Mức A': 123,
    'Mức B': 123,
    'Mức C': 123,
    'Mức D': 123
  },
  achievement_rate: '40%'
};

export const evaluationReasons = {
  positive: [
    'Sinh viên có thái độ học tập tích cực',
    'Kết quả kiểm tra đạt yêu cầu',
    'Tham gia đầy đủ các hoạt động'
  ],
  negative: [
    'Một số sinh viên chưa hoàn thành bài tập',
    'Cần cải thiện kỹ năng thực hành',
    'Tỷ lệ vắng mặt cao trong một số buổi học'
  ]
};
