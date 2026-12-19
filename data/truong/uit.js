/* Sinh tự động bởi tools/tao-du-lieu.py từ bảng dữ liệu thu thập. Sửa công thức trong CAU_HINH của script rồi chạy lại. */
DuLieu.themTruong({
  "id": "uit",
  "ten": "Trường ĐH Công nghệ Thông tin, ĐHQG-HCM",
  "maTruong": "QSC",
  "khuVuc": "Miền Nam",
  "laMau": false,
  "capNhat": "2026-12-19",
  "nguon": [
    "https://diemthi.tuyensinh247.com/de-an-tuyen-sinh/dai-hoc-cong-nghe-thong-tin-dai-hoc-quoc-gia-tphcm-QSC.html",
    "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
  ],
  "trangThai": "Đã xác minh; cách xử lý thí sinh không thi ĐGNL chưa rõ → PHỎNG ĐOÁN dùng THPT thay",
  "phuongThuc": [
    {
      "id": "tong-hop",
      "ten": "Xét tuyển tổng hợp (một điểm chuẩn chung)",
      "thang": 100,
      "phuongAn": [
        {
          "ten": "THPT 47,5% + ĐGNL 47,5% + học bạ 5%",
          "thanhPhan": [
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01",
                "D01",
                "D07",
                "X06",
                "X26"
              ],
              "trongSo": 0.475
            },
            {
              "nguon": "dgnl",
              "bai": "hcm",
              "trongSo": 0.475
            },
            {
              "nguon": "hocba",
              "toHop": [
                "A00",
                "A01",
                "D01",
                "D07",
                "X06",
                "X26"
              ],
              "trongSo": 0.05
            }
          ]
        },
        {
          "ten": "Không có ĐGNL: tạm dùng điểm THPT thay phần ĐGNL",
          "thanhPhan": [
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01",
                "D01",
                "D07",
                "X06",
                "X26"
              ],
              "trongSo": 0.95
            },
            {
              "nguon": "hocba",
              "toHop": [
                "A00",
                "A01",
                "D01",
                "D07",
                "X06",
                "X26"
              ],
              "trongSo": 0.05
            }
          ]
        }
      ],
      "ghiChu": "Cách trường xử lý thí sinh không thi ĐGNL chưa rõ; phương án thứ hai là phỏng đoán. Điểm cộng chứng chỉ ngoại ngữ (tối đa 5) chưa có bảng nên chưa tính."
    }
  ],
  "nganh": [
    {
      "ma": "khoa-hoc-du-lieu",
      "ten": "Khoa học Dữ liệu",
      "diemChuan": {
        "tong-hop": {
          "2026": 91.7
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 27.5,
          "thang": 30,
          "cach": "Điểm thi THPT"
        },
        {
          "nam": 2025,
          "diem": 27.7,
          "thang": 30,
          "cach": "Điểm thi THPT"
        }
      ],
      "nguon": [
        "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    },
    {
      "ma": "khoa-hoc-may-tinh",
      "ten": "Khoa học Máy tính",
      "diemChuan": {
        "tong-hop": {
          "2026": 88.5
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 27.3,
          "thang": 30,
          "cach": "Điểm thi THPT"
        },
        {
          "nam": 2025,
          "diem": 27.2,
          "thang": 30,
          "cach": "Điểm thi THPT"
        }
      ],
      "nguon": [
        "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    },
    {
      "ma": "tri-tue-nhan-tao",
      "ten": "Trí tuệ nhân tạo",
      "diemChuan": {
        "tong-hop": {
          "2026": 100
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 28.3,
          "thang": 30,
          "cach": "Điểm thi THPT"
        },
        {
          "nam": 2025,
          "diem": 29.6,
          "thang": 30,
          "cach": "Điểm thi THPT"
        }
      ],
      "nguon": [
        "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    },
    {
      "ma": "he-thong-thong-tin",
      "ten": "Hệ thống Thông tin",
      "diemChuan": {
        "tong-hop": {
          "2026": 80.8
        }
      },
      "lichSuKhac": [
        {
          "nam": 2025,
          "diem": 24.7,
          "thang": 30,
          "cach": "Điểm thi THPT"
        }
      ],
      "nguon": [
        "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    },
    {
      "ma": "ky-thuat-phan-mem",
      "ten": "Kỹ thuật Phần mềm",
      "diemChuan": {
        "tong-hop": {
          "2026": 81
        }
      },
      "lichSuKhac": [
        {
          "nam": 2025,
          "diem": 26.0,
          "thang": 30,
          "cach": "Điểm thi THPT"
        }
      ],
      "nguon": [
        "https://tienphong.vn/diem-chuan-cong-nghe-thong-tin-cac-truong-phia-nam-nganh-nao-sat-moc-30-diem-post1859627.tpo",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    },
    {
      "ma": "an-toan-thong-tin",
      "ten": "An toàn Thông tin",
      "diemChuan": {
        "tong-hop": {
          "2026": 88.7
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    },
    {
      "ma": "thuong-mai-dien-tu",
      "ten": "Thương mại Điện tử",
      "diemChuan": {
        "tong-hop": {
          "2026": 79
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-cong-nghe-thong-tin-dhqg-tphcm-QSC.html"
      ]
    }
  ]
});
