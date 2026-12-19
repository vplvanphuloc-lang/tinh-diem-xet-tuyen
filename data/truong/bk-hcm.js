/* DỮ LIỆU MẪU: số liệu minh họa, KHÔNG phải điểm chuẩn thật. Cập nhật từ đề án tuyển sinh chính thức trước khi dùng. */
DuLieu.themTruong({
  id: 'bk-hcm',
  ten: 'Trường ĐH Bách khoa, ĐHQG-HCM',
  maTruong: 'QSB',
  khuVuc: 'TP.HCM',
  laMau: true,
  capNhat: '2026-12-19',
  nguon: '',
  phuongThuc: [
    {
      id: 'tong-hop',
      ten: 'Xét tuyển tổng hợp (ĐGNL 70%, THPT 20%, học bạ 10%)',
      thang: 100,
      thanhPhan: [
        { nguon: 'dgnl', bai: 'hcm', trongSo: 0.7 },
        { nguon: 'thpt', toHop: ['A00', 'A01'], trongSo: 0.2 },
        { nguon: 'hocba', toHop: ['A00', 'A01'], trongSo: 0.1 }
      ]
    }
  ],
  nganh: [
    { ma: '106', ten: 'Khoa học máy tính', diemChuan: { 'tong-hop': { 2024: 85.0, 2025: 84.2, 2026: 85.5 } } },
    { ma: '108', ten: 'Kỹ thuật điện', diemChuan: { 'tong-hop': { 2024: 76.0, 2025: 75.0, 2026: 77.5 } } },
    { ma: '115', ten: 'Kỹ thuật xây dựng', diemChuan: { 'tong-hop': { 2024: 62.0, 2025: 60.5, 2026: 63.0 } } }
  ]
});
