/* DỮ LIỆU MẪU: số liệu minh họa, KHÔNG phải điểm chuẩn thật. */
DuLieu.themTruong({
  id: 'ump',
  ten: 'Đại học Y Dược TP.HCM',
  maTruong: 'YDS',
  khuVuc: 'TP.HCM',
  laMau: true,
  capNhat: '2026-12-19',
  nguon: '',
  phuongThuc: [
    { id: 'thpt', ten: 'Điểm thi tốt nghiệp THPT', thang: 30,
      thanhPhan: [{ nguon: 'thpt', toHop: ['B00'] }] },
    { id: 'thpt-ielts', ten: 'Điểm thi THPT kết hợp chứng chỉ IELTS từ 6.0', thang: 30,
      thanhPhan: [{ nguon: 'thpt', toHop: ['B00'] }],
      dieuKien: { ieltsToiThieu: 6.0 } }
  ],
  nganh: [
    { ma: '7720101', ten: 'Y khoa', diemChuan: {
      thpt: { 2024: 27.4, 2025: 27.3, 2026: 27.8 }, 'thpt-ielts': { 2024: 26.3, 2025: 26.0, 2026: 26.5 } } },
    { ma: '7720201', ten: 'Dược học', diemChuan: {
      thpt: { 2024: 25.8, 2025: 25.5, 2026: 26.1 }, 'thpt-ielts': { 2024: 24.6, 2025: 24.3, 2026: 24.9 } } },
    { ma: '7720301', ten: 'Điều dưỡng', diemChuan: {
      thpt: { 2024: 22.5, 2025: 22.0, 2026: 22.9 } } }
  ]
});
