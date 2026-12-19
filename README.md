# Trang tính điểm xét tuyển và khả năng đậu (bản thử)

Trang tĩnh, không cần cài đặt: mở `index.html` bằng trình duyệt là chạy.

## Cấu trúc
- `js/tinh-diem.js`: bộ máy tính điểm (công thức, ưu tiên, ước lượng khả năng đậu). Không cần sửa khi thêm trường.
- `js/du-lieu.js`: nơi các file trường tự đăng ký.
- `data/truong/*.js`: mỗi trường một file, **sinh tự động** bởi `tools/tao-du-lieu.py` từ bảng dữ liệu thu thập (`cong-thuc-xet-tuyen-2026.json`).
- `data/pho-diem.js`: phổ điểm (bách phân vị 50 và 90) theo tổ hợp từng năm của Bộ GD&ĐT.

## Cập nhật dữ liệu
- Điểm chuẩn mới: thêm dòng vào bảng dữ liệu JSON rồi chạy `python3 tools/tao-du-lieu.py <file.json>`.
- Công thức trường thay đổi: sửa `CAU_HINH` trong `tools/tao-du-lieu.py` rồi chạy lại.
- Phổ điểm năm mới (đầu tháng 7): thêm `DuLieu.datPhoDiem(<năm>, {...}, '<nguồn>')` vào `data/pho-diem.js`. Dự đoán của các phương thức chỉ dùng điểm thi THPT sẽ tự quy đổi điểm chuẩn các năm trước theo phổ điểm mới nhất.
- `js/app.js`, `index.html`, `style.css`: giao diện.

## Thêm hoặc cập nhật một trường
1. Chép một file trong `data/truong/` thành file mới, sửa `id`, `ten`, `maTruong`, `nguon` (link đề án tuyển sinh), `capNhat`.
2. Khai báo `phuongThuc`: mỗi phương thức có `id`, `ten`, `thang` (thang điểm) và `thanhPhan`:
   - `{ nguon: 'thpt', toHop: ['A00','D01'], heSo: { toan: 2 }, trongSo: 0.2 }` – điểm thi THPT, lấy tổ hợp cao nhất, quy về thang 30.
   - `{ nguon: 'hocba', toHop: [...] }` – học bạ (điểm TB cả năm 10, 11, 12).
   - `{ nguon: 'dgnl', bai: 'hcm' | 'hsa' | 'tsa' }` – điểm ĐGNL / đánh giá tư duy.
   - `{ nguon: 'tbnam', heSoNam: { l10: 1, l11: 2, l12: 3 } }` – điểm TB cả năm (mọi môn) có hệ số theo năm.
   - `{ nguon: 'ielts', bang: { '6.0': 8, '7.0': 10 }, toiDa: 10 }` – IELTS như một thành phần.
   - `trongSo` là tỉ trọng (tổng các thành phần = 1). Điểm = thang × Σ(tỉ lệ đạt × trọng số).
   - Nhiều phương án (ví dụ có hoặc không có ĐGNL): dùng `phuongAn: [{ ten, thanhPhan: [...] }, ...]` thay cho `thanhPhan`; mặc định lấy phương án đầu tiên đủ điểm, `cachChon: 'cao-nhat'` để lấy phương án cho điểm cao nhất.
   - `phoDiem: 'A00'`: bật quy đổi điểm chuẩn giữa các năm theo phổ điểm của tổ hợp này (chỉ cho phương thức thang 30 dùng điểm thi THPT).
   - `ghiChu`: lưu ý hiển thị cho học sinh (công thức tạm tính, phần chưa tính).
   - Tùy chọn: `ieltsThayAnh` (bảng quy đổi IELTS thay điểm Tiếng Anh nếu cao hơn), `diemCongIELTS` (bảng điểm cộng), `uuTien: false` (không cộng ưu tiên), `dieuKien: { ieltsToiThieu: 6.0 }`.
3. Khai báo `nganh`: `{ ma, ten, diemChuan: { <id phương thức>: { 2024: x, 2025: y, 2026: z } } }`.
4. Thêm một dòng `<script src="data/truong/<file>.js"></script>` vào `index.html`.
5. Khi đã thay bằng số liệu chính thức, đổi `laMau: false` để bỏ nhãn "Dữ liệu mẫu".

## Cách ước lượng
- Chỉ các năm cùng cách tính mới được so với nhau; năm dùng cách tính cũ nằm ở `lichSuKhac` để tham khảo.
- Phổ điểm: điểm chuẩn năm y đổi sang độ lệch z = (điểm − p50)/(p90 − p50) × 1,2816 của tổ hợp năm đó, rồi đổi ngược theo phổ điểm mới nhất.
- Ưu tiên khu vực/đối tượng theo quy chế từ 2025 (giảm dần khi tổng ≥ 22,5 trên thang 30; thang khác được quy đổi).
- Điểm chuẩn dự kiến = trung bình có trọng số các năm (năm gần nặng hơn); độ dao động = độ lệch chuẩn giữa các năm, tối thiểu 1,5% thang.
- Khả năng đậu = P(điểm chuẩn năm tới ≤ điểm của bạn), giới hạn trong 3%–97%.
