/* Sinh tự động bởi tools/tao-du-lieu.py từ bảng dữ liệu thu thập. Sửa công thức trong CAU_HINH của script rồi chạy lại. */
DuLieu.themTruong({
  "id": "hcmiu",
  "ten": "Trường ĐH Quốc tế, ĐHQG-HCM",
  "maTruong": "QSQ",
  "khuVuc": "Miền Nam",
  "laMau": false,
  "capNhat": "2026-12-19",
  "nguon": [
    "https://diemthi.tuyensinh247.com/de-an-tuyen-sinh/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html",
    "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
  ],
  "trangThai": "PHỎNG ĐOÁN trọng số k1-k3 (chỉ có khoảng, giá trị chốt chưa thấy)",
  "phuongThuc": [
    {
      "id": "tong-hop",
      "ten": "Xét tuyển tổng hợp (một điểm chuẩn chung)",
      "thang": 100,
      "phuongAn": [
        {
          "ten": "THPT 35% + ĐGNL 45% + học bạ 20%",
          "thanhPhan": [
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01",
                "B00",
                "D01",
                "D07"
              ],
              "trongSo": 0.35
            },
            {
              "nguon": "dgnl",
              "bai": "hcm",
              "trongSo": 0.45
            },
            {
              "nguon": "hocba",
              "toHop": [
                "A00",
                "A01",
                "B00",
                "D01",
                "D07"
              ],
              "trongSo": 0.2
            }
          ]
        },
        {
          "ten": "Không có ĐGNL: phần ĐGNL thay bằng 0,78 × THPT",
          "thanhPhan": [
            {
              "nguon": "thpt",
              "toHop": [
                "A00",
                "A01",
                "B00",
                "D01",
                "D07"
              ],
              "trongSo": 0.7010000000000001
            },
            {
              "nguon": "hocba",
              "toHop": [
                "A00",
                "A01",
                "B00",
                "D01",
                "D07"
              ],
              "trongSo": 0.2
            }
          ]
        }
      ],
      "ieltsThayAnh": {
        "5.0": 8.0,
        "5.5": 8.5,
        "6.0": 9.0,
        "6.5": 9.5,
        "7.0": 10
      },
      "ghiChu": "Trường công bố trọng số theo khoảng (THPT 30–40%, ĐGNL 40–50%, học bạ 10–20%); trang dùng giá trị giữa. Thang 100 của điểm chuẩn là suy luận theo đề án."
    }
  ],
  "nganh": [
    {
      "ma": "cong-nghe-sinh-hoc",
      "ten": "Công nghệ Sinh học",
      "diemChuan": {
        "tong-hop": {
          "2026": 55
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "cong-nghe-thong-tin",
      "ten": "Công nghệ Thông tin",
      "diemChuan": {
        "tong-hop": {
          "2026": 62
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "khoa-hoc-du-lieu",
      "ten": "Khoa học Dữ liệu",
      "diemChuan": {
        "tong-hop": {
          "2026": 62
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "khoa-hoc-may-tinh",
      "ten": "Khoa học Máy tính",
      "diemChuan": {
        "tong-hop": {
          "2026": 65
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "ky-thuat-y-sinh",
      "ten": "Kỹ thuật Y sinh",
      "diemChuan": {
        "tong-hop": {
          "2026": 68
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "logistics-quan-ly-chuoi-cung-ung",
      "ten": "Logistics & Quản lý chuỗi cung ứng",
      "diemChuan": {
        "tong-hop": {
          "2026": 72
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "quan-tri-kinh-doanh",
      "ten": "Quản trị Kinh doanh",
      "diemChuan": {
        "tong-hop": {
          "2026": 53
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    },
    {
      "ma": "tai-chinh-ngan-hang",
      "ten": "Tài chính – Ngân hàng",
      "diemChuan": {
        "tong-hop": {
          "2026": 53
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-quoc-te-dhqg-tphcm-QSQ.html"
      ]
    }
  ]
});
