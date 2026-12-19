/* DỮ LIỆU MẪU: số liệu minh họa, KHÔNG phải điểm chuẩn thật. */
DuLieu.themTruong({
  id: 'tdtu',
  ten: 'Trường ĐH Tôn Đức Thắng',
  maTruong: 'DTT',
  khuVuc: 'TP.HCM',
  laMau: true,
  capNhat: '2026-12-19',
  nguon: '',
  phuongThuc: [
    { id: 'thpt', ten: 'Điểm thi tốt nghiệp THPT', thang: 30,
      thanhPhan: [{ nguon: 'thpt', toHop: ['A00', 'A01', 'D01'] }] },
    { id: 'hocba', ten: 'Học bạ THPT (IELTS được quy đổi thay môn Anh)', thang: 30,
      thanhPhan: [{ nguon: 'hocba', toHop: ['A00', 'A01', 'D01'] }],
      ieltsThayAnh: { '5.0': 8.0, '5.5': 8.5, '6.0': 9.0, '6.5': 9.5, '7.0': 10 } },
    { id: 'thpt-anh2', ten: 'Điểm thi THPT, Tiếng Anh nhân đôi (quy về thang 30)', thang: 30,
      thanhPhan: [{ nguon: 'thpt', toHop: ['D01', 'A01'], heSo: { anh: 2 } }] }
  ],
  nganh: [
    { ma: '7480103', ten: 'Kỹ thuật phần mềm', diemChuan: {
      thpt: { 2024: 26.5, 2025: 26.0, 2026: 26.8 }, hocba: { 2024: 28.5, 2025: 28.6, 2026: 28.8 } } },
    { ma: '7220201', ten: 'Ngôn ngữ Anh', diemChuan: {
      'thpt-anh2': { 2024: 25.5, 2025: 25.0, 2026: 25.9 }, hocba: { 2024: 28.0, 2025: 28.2, 2026: 28.4 } } }
  ]
});
