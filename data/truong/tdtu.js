/* Sinh tự động bởi tools/tao-du-lieu.py từ bảng dữ liệu thu thập. Sửa công thức trong CAU_HINH của script rồi chạy lại. */
DuLieu.themTruong({
  "id": "tdtu",
  "ten": "Trường ĐH Tôn Đức Thắng",
  "maTruong": "DTT",
  "khuVuc": "Miền Nam",
  "laMau": false,
  "capNhat": "2026-12-19",
  "nguon": [
    "https://diemthi.tuyensinh247.com/de-an-tuyen-sinh/dai-hoc-ton-duc-thang-DTT.html",
    "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
  ],
  "trangThai": "Đã xác minh; mức ƯT quy đổi thang 100/1200 chưa thấy",
  "phuongThuc": [
    {
      "id": "thpt-hb",
      "ten": "THPT 75% + học bạ 25% (môn chính nhân đôi)",
      "thang": 100,
      "thanhPhan": [
        {
          "nguon": "thpt",
          "toHop": [
            "A00",
            "A01",
            "D01"
          ],
          "trongSo": 0.75,
          "heSo": {
            "toan": 2
          }
        },
        {
          "nguon": "hocba",
          "toHop": [
            "A00",
            "A01",
            "D01"
          ],
          "trongSo": 0.25,
          "heSo": {
            "toan": 2
          }
        }
      ],
      "ghiChu": "Trang lấy Toán làm môn chính nhân đôi; ngành Ngôn ngữ Anh, Luật dùng môn chính khác nên điểm là gần đúng. Quy đổi chứng chỉ tiếng Anh chưa tính."
    },
    {
      "id": "vact",
      "ten": "Điểm ĐGNL V-ACT",
      "thang": 1200,
      "thanhPhan": [
        {
          "nguon": "dgnl",
          "bai": "hcm",
          "trongSo": 1
        }
      ]
    }
  ],
  "nganh": [
    {
      "ma": "duoc-hoc",
      "ten": "Dược học",
      "diemChuan": {
        "thpt-hb": {
          "2026": 65.75
        },
        "vact": {
          "2026": 772.82
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "khoa-hoc-may-tinh",
      "ten": "Khoa học Máy tính",
      "diemChuan": {
        "thpt-hb": {
          "2026": 71.2
        },
        "vact": {
          "2026": 821.01
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "kinh-doanh-quoc-te",
      "ten": "Kinh doanh quốc tế",
      "diemChuan": {
        "thpt-hb": {
          "2026": 76.45
        },
        "vact": {
          "2026": 900.71
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "ke-toan",
      "ten": "Kế toán",
      "diemChuan": {
        "thpt-hb": {
          "2026": 70.8
        },
        "vact": {
          "2026": 823.25
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "ky-thuat-phan-mem",
      "ten": "Kỹ thuật Phần mềm",
      "diemChuan": {
        "thpt-hb": {
          "2026": 68.5
        },
        "vact": {
          "2026": 785.65
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "luat",
      "ten": "Luật",
      "diemChuan": {
        "thpt-hb": {
          "2026": 66.45
        },
        "vact": {
          "2026": 771.54
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "marketing",
      "ten": "Marketing",
      "diemChuan": {
        "thpt-hb": {
          "2026": 76.75
        },
        "vact": {
          "2026": 902.53
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    },
    {
      "ma": "ngon-ngu-anh",
      "ten": "Ngôn ngữ Anh",
      "diemChuan": {
        "thpt-hb": {
          "2026": 76.77
        },
        "vact": {
          "2026": 911.52
        }
      },
      "nguon": [
        "https://diemthi.tuyensinh247.com/diem-chuan/dai-hoc-ton-duc-thang-DTT.html"
      ]
    }
  ]
});
