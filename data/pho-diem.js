/*
 * Phổ điểm thi tốt nghiệp THPT theo tổ hợp: bách phân vị 50 (trung vị) và 90
 * (10% thí sinh cao nhất đạt từ mức này trở lên), do Bộ GD&ĐT công bố.
 * Khi Bộ công bố phổ điểm năm mới (thường đầu tháng 7), thêm một khối DuLieu.datPhoDiem
 * cho năm đó: trang sẽ tự quy đổi điểm chuẩn các năm trước theo phổ điểm mới nhất.
 */
DuLieu.datPhoDiem(2025, {
  A00: { p50: 17.60, p90: 24.50 },
  A01: { p50: 16.85, p90: 23.25 },
  B00: { p50: 16.35, p90: 23.50 },
  C00: { p50: 20.35, p90: 26.00 },
  D01: { p50: 18.85, p90: 24.50 },
  C01: { p50: 17.10, p90: 22.75 },
  D07: { p50: 15.85, p90: 22.75 }
}, 'https://giaoduc.net.vn/bo-gddt-cong-bo-bach-phan-vi-29-diem-to-hop-c00-bang-275-diem-to-hop-d01-post253020.gd');

DuLieu.datPhoDiem(2026, {
  A00: { p50: 19.75, p90: 24.75 },
  A01: { p50: 18.50, p90: 23.50 },
  B00: { p50: 19.95, p90: 25.10 },
  C00: { p50: 17.25, p90: 22.50 },
  D01: { p50: 19.00, p90: 23.00 }
}, 'https://thanhnien.vn/nhung-con-so-bach-phan-vi-cua-5-to-hop-mon-xet-tuyen-dh-co-y-nghia-gi-185260702102147664.htm');
