/* DỮ LIỆU MẪU: số liệu minh họa, KHÔNG phải điểm chuẩn thật. */
DuLieu.themTruong({
  id: 'ueh',
  ten: 'Đại học Kinh tế TP.HCM (UEH)',
  maTruong: 'KSA',
  khuVuc: 'TP.HCM',
  laMau: true,
  capNhat: '2026-12-19',
  nguon: '',
  phuongThuc: [
    { id: 'hocba', ten: 'Học bạ THPT, có điểm cộng IELTS', thang: 30,
      thanhPhan: [{ nguon: 'hocba', toHop: ['A00', 'A01', 'D01', 'D07'] }],
      diemCongIELTS: { '5.5': 0.5, '6.0': 0.75, '6.5': 1.0, '7.0': 1.25, '7.5': 1.5 } },
    { id: 'thpt', ten: 'Điểm thi tốt nghiệp THPT', thang: 30,
      thanhPhan: [{ nguon: 'thpt', toHop: ['A00', 'A01', 'D01', 'D07'] }],
      ieltsThayAnh: { '5.5': 8.0, '6.0': 8.5, '6.5': 9.0, '7.0': 9.5, '7.5': 10 } },
    { id: 'dgnl', ten: 'Điểm ĐGNL ĐHQG-HCM', thang: 1200,
      thanhPhan: [{ nguon: 'dgnl', bai: 'hcm' }] }
  ],
  nganh: [
    { ma: '7340120', ten: 'Kinh doanh quốc tế', diemChuan: {
      hocba: { 2024: 27.5, 2025: 27.8, 2026: 28.0 }, thpt: { 2024: 26.4, 2025: 26.1, 2026: 26.6 }, dgnl: { 2024: 920, 2025: 935, 2026: 940 } } },
    { ma: '7340115', ten: 'Marketing', diemChuan: {
      hocba: { 2024: 27.8, 2025: 28.0, 2026: 28.3 }, thpt: { 2024: 26.7, 2025: 26.3, 2026: 26.9 }, dgnl: { 2024: 930, 2025: 945, 2026: 950 } } },
    { ma: '7340201', ten: 'Tài chính – Ngân hàng', diemChuan: {
      hocba: { 2024: 26.5, 2025: 26.8, 2026: 27.0 }, thpt: { 2024: 25.2, 2025: 24.9, 2026: 25.4 }, dgnl: { 2024: 860, 2025: 880, 2026: 885 } } }
  ]
});
