/* Sinh tự động bởi tools/tao-du-lieu.py từ bảng dữ liệu thu thập. Sửa công thức trong CAU_HINH của script rồi chạy lại. */
DuLieu.themTruong({
  "id": "bk-hcm",
  "ten": "Trường ĐH Bách khoa, ĐHQG-HCM",
  "maTruong": "QSB",
  "khuVuc": "Miền Nam",
  "laMau": false,
  "capNhat": "2026-12-19",
  "nguon": [
    "https://diemthi.tuyensinh247.com/de-an-tuyen-sinh/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html",
    "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html",
    "https://diemthi.tuyensinh247.com/tin/quy-doi-diem-dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-hcmut-2026-963.html",
    "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo",
    "https://viettelstore.vn/tin-tuc/diem-chuan-dai-hoc-bach-khoa-tp-hcm-qsb-2025-moi-nhat-chi-tiet-theo-tung-nganh"
  ],
  "trangThai": "Đã xác minh (lưu ý: công thức học bạ '/4×10' là suy luận để ra thang 100; nguồn ghi '×10')",
  "phuongThuc": [
    {
      "id": "tong-hop",
      "ten": "Xét tuyển tổng hợp (một điểm chuẩn chung)",
      "thang": 100,
      "phuongAn": [
        {
          "ten": "Có ĐGNL: ĐGNL 70% + THPT 20% + học bạ 10%",
          "thanhPhan": [
            {
              "nguon": "dgnl",
              "bai": "hcm",
              "trongSo": 0.7
            },
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01"
              ],
              "trongSo": 0.2,
              "heSo": {
                "toan": 2
              }
            },
            {
              "nguon": "hocba",
              "toHop": [
                "A00",
                "A01"
              ],
              "trongSo": 0.1,
              "heSo": {
                "toan": 2
              }
            }
          ]
        },
        {
          "ten": "Không có ĐGNL: năng lực = THPT × 0,75",
          "thanhPhan": [
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01"
              ],
              "trongSo": 0.7249999999999999,
              "heSo": {
                "toan": 2
              }
            },
            {
              "nguon": "hocba",
              "toHop": [
                "A00",
                "A01"
              ],
              "trongSo": 0.1,
              "heSo": {
                "toan": 2
              }
            }
          ]
        }
      ],
      "ieltsThayAnh": {
        "6.0": 8.0,
        "6.5": 8.5,
        "7.0": 9.0,
        "7.5": 9.5,
        "8.0": 10
      },
      "ghiChu": "Trường tính ĐGNL trên thang 1500 với phần Toán nhân đôi; trang dùng tổng điểm V-ACT/1200 nên điểm ĐGNL là gần đúng. Bảng quy đổi IELTS (6.0 → 8 đến 8.0 → 10) là nội suy theo khoảng trường công bố."
    }
  ],
  "nganh": [
    {
      "ma": "khoa-hoc-du-lieu",
      "ten": "Khoa học Dữ liệu",
      "diemChuan": {
        "tong-hop": {
          "2024": 82.14,
          "2025": 83.85
        }
      },
      "nguon": [
        "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo"
      ]
    },
    {
      "ma": "khoa-hoc-may-tinh",
      "ten": "Khoa học Máy tính",
      "diemChuan": {
        "tong-hop": {
          "2024": 84.16,
          "2025": 85.41,
          "2026": 85.45
        }
      },
      "nguon": [
        "https://viettelstore.vn/tin-tuc/diem-chuan-dai-hoc-bach-khoa-tp-hcm-qsb-2025-moi-nhat-chi-tiet-theo-tung-nganh",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "ky-thuat-co-khi-nhom-co-khi-co-dien-tu",
      "ten": "Kỹ thuật Cơ khí (nhóm Cơ khí – Cơ điện tử)",
      "diemChuan": {
        "tong-hop": {
          "2024": 73.89,
          "2025": 75.43,
          "2026": 80.75
        }
      },
      "nguon": [
        "https://viettelstore.vn/tin-tuc/diem-chuan-dai-hoc-bach-khoa-tp-hcm-qsb-2025-moi-nhat-chi-tiet-theo-tung-nganh",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "ky-thuat-may-tinh",
      "ten": "Kỹ thuật Máy tính",
      "diemChuan": {
        "tong-hop": {
          "2024": 82.87,
          "2025": 82.91,
          "2026": 84.98
        }
      },
      "nguon": [
        "https://viettelstore.vn/tin-tuc/diem-chuan-dai-hoc-bach-khoa-tp-hcm-qsb-2025-moi-nhat-chi-tiet-theo-tung-nganh",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "logistics-va-he-thong-cong-nghiep",
      "ten": "Logistics và Hệ thống Công nghiệp",
      "diemChuan": {
        "tong-hop": {
          "2024": 80.1,
          "2025": 80.52,
          "2026": 82.4
        }
      },
      "nguon": [
        "https://viettelstore.vn/tin-tuc/diem-chuan-dai-hoc-bach-khoa-tp-hcm-qsb-2025-moi-nhat-chi-tiet-theo-tung-nganh",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "nhom-dien-dien-tu-vien-thong-tu-dong-hoa-thiet-ke-vi-mach",
      "ten": "Nhóm Điện – Điện tử – Viễn thông – Tự động hóa – Thiết kế vi mạch",
      "diemChuan": {
        "tong-hop": {
          "2024": 80.03,
          "2025": 80.77,
          "2026": 84.29
        }
      },
      "nguon": [
        "https://viettelstore.vn/tin-tuc/diem-chuan-dai-hoc-bach-khoa-tp-hcm-qsb-2025-moi-nhat-chi-tiet-theo-tung-nganh",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "ky-thuat-ban-dan",
      "ten": "Kỹ thuật Bán dẫn",
      "diemChuan": {
        "tong-hop": {
          "2026": 85.8
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "ky-thuat-hoa-hoc",
      "ten": "Kỹ thuật Hóa học",
      "diemChuan": {
        "tong-hop": {
          "2026": 69.22
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    },
    {
      "ma": "quan-ly-cong-nghiep",
      "ten": "Quản lý Công nghiệp",
      "diemChuan": {
        "tong-hop": {
          "2026": 80.17
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-bach-khoa-dai-hoc-quoc-gia-tphcm-QSB.html"
      ]
    }
  ]
});
