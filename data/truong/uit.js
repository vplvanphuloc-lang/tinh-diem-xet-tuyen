/* DỮ LIỆU MẪU: số liệu minh họa, KHÔNG phải điểm chuẩn thật. */
DuLieu.themTruong({
  id: 'uit',
  ten: 'Trường ĐH Công nghệ Thông tin, ĐHQG-HCM',
  maTruong: 'QSC',
  khuVuc: 'TP.HCM',
  laMau: true,
  capNhat: '2026-12-19',
  nguon: '',
  phuongThuc: [
    { id: 'thpt', ten: 'Điểm thi tốt nghiệp THPT', thang: 30,
      thanhPhan: [{ nguon: 'thpt', toHop: ['A00', 'A01', 'D01', 'D07'] }] },
    { id: 'dgnl', ten: 'Điểm ĐGNL ĐHQG-HCM', thang: 1200,
      thanhPhan: [{ nguon: 'dgnl', bai: 'hcm' }] }
  ],
  nganh: [
    { ma: '7480101', ten: 'Khoa học máy tính', diemChuan: {
      thpt: { 2024: 27.3, 2025: 26.9, 2026: 27.5 }, dgnl: { 2024: 980, 2025: 965, 2026: 990 } } },
    { ma: '7480107', ten: 'Trí tuệ nhân tạo', diemChuan: {
      thpt: { 2024: 27.8, 2025: 27.4, 2026: 28.0 }, dgnl: { 2024: 1010, 2025: 1000, 2026: 1025 } } },
    { ma: '7340405', ten: 'Hệ thống thông tin quản lý', diemChuan: {
      thpt: { 2024: 26.0, 2025: 25.6, 2026: 26.2 }, dgnl: { 2024: 900, 2025: 880, 2026: 905 } } }
  ]
});
