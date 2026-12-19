/* Sinh tự động bởi tools/tao-du-lieu.py từ bảng dữ liệu thu thập. Sửa công thức trong CAU_HINH của script rồi chạy lại. */
DuLieu.themTruong({
  "id": "ueh",
  "ten": "Đại học Kinh tế TP.HCM (UEH)",
  "maTruong": "KSA",
  "khuVuc": "Miền Nam",
  "laMau": false,
  "capNhat": "2026-12-19",
  "nguon": [
    "https://diemthi.tuyensinh247.com/de-an-tuyen-sinh/dai-hoc-kinh-te-tphcm-KSA.html",
    "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
  ],
  "trangThai": "Đã xác minh; cách quy V-ACT/THPT về thang 100 chưa thấy chi tiết",
  "phuongThuc": [
    {
      "id": "ket-hop",
      "ten": "Điểm thi (THPT hoặc V-ACT) 60% + điểm TB các năm THPT 40%",
      "thang": 100,
      "cachChon": "cao-nhat",
      "phuongAn": [
        {
          "ten": "Dùng điểm thi THPT",
          "thanhPhan": [
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01",
                "D01",
                "D07"
              ],
              "trongSo": 0.6
            },
            {
              "nguon": "tbnam",
              "heSoNam": {
                "l10": 1,
                "l11": 2,
                "l12": 3
              },
              "trongSo": 0.4
            }
          ]
        },
        {
          "ten": "Dùng điểm V-ACT",
          "thanhPhan": [
            {
              "nguon": "dgnl",
              "bai": "hcm",
              "trongSo": 0.6
            },
            {
              "nguon": "tbnam",
              "heSoNam": {
                "l10": 1,
                "l11": 2,
                "l12": 3
              },
              "trongSo": 0.4
            }
          ]
        }
      ],
      "ghiChu": "Cách trường quy V-ACT và điểm THPT về thang 100 chưa thấy chi tiết; trang quy đổi theo tỉ lệ. Điểm khuyến khích (IELTS, giải thưởng) chưa tính."
    }
  ],
  "nganh": [
    {
      "ma": "khoa-hoc-du-lieu",
      "ten": "Khoa học Dữ liệu",
      "diemChuan": {
        "ket-hop": {
          "2026": 88.1
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 26.3,
          "thang": 30,
          "cach": "Không rõ phương thức"
        },
        {
          "nam": 2025,
          "diem": 26.0,
          "thang": 30,
          "cach": "Không rõ phương thức"
        }
      ],
      "nguon": [
        "https://cellphones.com.vn/sforum/ksa-ueh-diem-chuan-2025-nhung-luu-y-quan-trong-cho-si-tu-thi-2026",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "kinh-doanh-quoc-te",
      "ten": "Kinh doanh quốc tế",
      "diemChuan": {
        "ket-hop": {
          "2026": 92.5
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 26.72,
          "thang": 30,
          "cach": "Quy đổi về thang THPT"
        },
        {
          "nam": 2025,
          "diem": 26.3,
          "thang": 30,
          "cach": "Quy đổi về thang THPT"
        }
      ],
      "nguon": [
        "https://cellphones.com.vn/sforum/ksa-ueh-diem-chuan-2025-nhung-luu-y-quan-trong-cho-si-tu-thi-2026",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "logistics-quan-ly-chuoi-cung-ung",
      "ten": "Logistics & Quản lý chuỗi cung ứng",
      "diemChuan": {
        "ket-hop": {
          "2026": 97
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 27.1,
          "thang": 30,
          "cach": "THPT kết hợp tiếng Anh (PT5)"
        },
        {
          "nam": 2025,
          "diem": 27.7,
          "thang": 30,
          "cach": "THPT kết hợp tiếng Anh (PT5)"
        }
      ],
      "nguon": [
        "https://cellphones.com.vn/sforum/ksa-ueh-diem-chuan-2025-nhung-luu-y-quan-trong-cho-si-tu-thi-2026",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "marketing",
      "ten": "Marketing",
      "diemChuan": {
        "ket-hop": {
          "2026": 90.2
        }
      },
      "lichSuKhac": [
        {
          "nam": 2024,
          "diem": 26.8,
          "thang": 30,
          "cach": "Quy đổi về thang THPT"
        },
        {
          "nam": 2025,
          "diem": 26.5,
          "thang": 30,
          "cach": "Quy đổi về thang THPT"
        }
      ],
      "nguon": [
        "https://cellphones.com.vn/sforum/ksa-ueh-diem-chuan-2025-nhung-luu-y-quan-trong-cho-si-tu-thi-2026",
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "kinh-te",
      "ten": "Kinh tế",
      "diemChuan": {
        "ket-hop": {
          "2026": 85.2
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "ke-toan-doanh-nghiep",
      "ten": "Kế toán doanh nghiệp",
      "diemChuan": {
        "ket-hop": {
          "2026": 79.1
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "quan-tri-kinh-doanh",
      "ten": "Quản trị Kinh doanh",
      "diemChuan": {
        "ket-hop": {
          "2026": 79.4
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    },
    {
      "ma": "tai-chinh",
      "ten": "Tài chính",
      "diemChuan": {
        "ket-hop": {
          "2026": 85.2
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-kinh-te-tphcm-KSA.html"
      ]
    }
  ]
});
