#!/usr/bin/env python3
"""
Sinh data/truong/*.js từ bảng dữ liệu thu thập (cong-thuc-xet-tuyen-*.json).

Cách dùng:
    python3 tools/tao-du-lieu.py duong/dan/cong-thuc-xet-tuyen-2026.json

Công thức từng trường được khai báo trong CAU_HINH bên dưới (chuyển từ mô tả chữ
trong bảng dữ liệu sang dạng máy tính được). Điểm chuẩn lấy từ bảng dữ liệu:
mỗi dòng được gán vào một phương thức qua hàm `gan`; dòng thuộc cách tính cũ
(khác thang hoặc khác công thức) được giữ ở `lichSuKhac` để hiển thị tham khảo.
"""
import json
import re
import sys
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent

IELTS_BK = {'6.0': 8.0, '6.5': 8.5, '7.0': 9.0, '7.5': 9.5, '8.0': 10}
IELTS_IU = {'5.0': 8.0, '5.5': 8.5, '6.0': 9.0, '6.5': 9.5, '7.0': 10}
IELTS_YDS = {str(x / 2): round(0.9 * (x / 2) / 9, 2) for x in range(12, 19)}  # 0,9 × IELTS/9 từ 6.0

TH_CNTT = ['A00', 'A01', 'D01', 'D07', 'X06', 'X26']
TH_KT = ['A00', 'A01', 'D01', 'D07', 'X25', 'X26']


def th(nguon, to_hop, trong_so=1, he_so=None):
    d = {'nguon': nguon, 'toHop': to_hop, 'trongSo': trong_so}
    if he_so:
        d['heSo'] = he_so
    return d


def dgnl(trong_so=1):
    return {'nguon': 'dgnl', 'bai': 'hcm', 'trongSo': trong_so}


def to_hop_trong(chuoi, mac_dinh):
    """Lấy các mã tổ hợp mà trang biết từ chuỗi như 'A00; A01; X06; …'."""
    from_row = [m for m in re.findall(r'[A-Z]\d\d', chuoi or '') if m in TO_HOP_BIET]
    return from_row or mac_dinh


TO_HOP_BIET = {'A00', 'A01', 'B00', 'B08', 'C00', 'C01', 'C03', 'D01', 'D07', 'D14', 'X06', 'X25', 'X26'}

CAU_HINH = {
    'QSB': {
        'id': 'bk-hcm', 'ten': 'Trường ĐH Bách khoa, ĐHQG-HCM',
        'phuongThuc': [{
            'id': 'tong-hop', 'ten': 'Xét tuyển tổng hợp (một điểm chuẩn chung)', 'thang': 100,
            'phuongAn': [
                {'ten': 'Có ĐGNL: ĐGNL 70% + THPT 20% + học bạ 10%',
                 'thanhPhan': [dgnl(0.7), th('thpt', ['A00', 'A01'], 0.2, {'toan': 2}), th('hocba', ['A00', 'A01'], 0.1, {'toan': 2})]},
                {'ten': 'Không có ĐGNL: năng lực = THPT × 0,75',
                 'thanhPhan': [th('thpt', ['A00', 'A01'], 0.7 * 0.75 + 0.2, {'toan': 2}), th('hocba', ['A00', 'A01'], 0.1, {'toan': 2})]},
            ],
            'ieltsThayAnh': IELTS_BK,
            'ghiChu': 'Trường tính ĐGNL trên thang 1500 với phần Toán nhân đôi; trang dùng tổng điểm V-ACT/1200 nên điểm ĐGNL là gần đúng. Bảng quy đổi IELTS (6.0 → 8 đến 8.0 → 10) là nội suy theo khoảng trường công bố.',
        }],
        'gan': lambda r: 'tong-hop',
    },
    'QSC': {
        'id': 'uit', 'ten': 'Trường ĐH Công nghệ Thông tin, ĐHQG-HCM',
        'phuongThuc': [{
            'id': 'tong-hop', 'ten': 'Xét tuyển tổng hợp (một điểm chuẩn chung)', 'thang': 100,
            'phuongAn': [
                {'ten': 'THPT 47,5% + ĐGNL 47,5% + học bạ 5%',
                 'thanhPhan': [th('thpt', TH_CNTT, 0.475), dgnl(0.475), th('hocba', TH_CNTT, 0.05)]},
                {'ten': 'Không có ĐGNL: tạm dùng điểm THPT thay phần ĐGNL',
                 'thanhPhan': [th('thpt', TH_CNTT, 0.95), th('hocba', TH_CNTT, 0.05)]},
            ],
            'ghiChu': 'Cách trường xử lý thí sinh không thi ĐGNL chưa rõ; phương án thứ hai là phỏng đoán. Điểm cộng chứng chỉ ngoại ngữ (tối đa 5) chưa có bảng nên chưa tính.',
        }],
        'gan': lambda r: 'tong-hop' if r['thang'] == 100 else None,
    },
    'QSK': {
        'id': 'uel', 'ten': 'Trường ĐH Kinh tế – Luật, ĐHQG-HCM',
        'phuongThuc': [{
            'id': 'tong-hop', 'ten': 'Xét tuyển kết hợp (một điểm chuẩn chung)', 'thang': 100,
            'phuongAn': [
                {'ten': 'Có ĐGNL: ĐGNL 55% + THPT 35% + học bạ 10%',
                 'thanhPhan': [dgnl(0.55), th('thpt', TH_KT, 0.35), th('hocba', TH_KT, 0.1)]},
                {'ten': 'Không có ĐGNL: THPT 50% + học bạ 50%',
                 'thanhPhan': [th('thpt', TH_KT, 0.5), th('hocba', TH_KT, 0.5)]},
            ],
            'ghiChu': 'Điểm cộng IELTS và điểm cộng trường THPT ưu tiên chưa tính (bảng chưa trích được).',
        }],
        'gan': lambda r: 'tong-hop' if r['thang'] == 100 else None,
    },
    'QST': {
        'id': 'hcmus', 'ten': 'Trường ĐH Khoa học Tự nhiên, ĐHQG-HCM',
        'phuongThuc': [{
            'id': 'thpt', 'ten': 'Theo điểm thi THPT (tạm tính)', 'thang': 30,
            'thanhPhan': [th('thpt', ['A00', 'A01', 'B00', 'D07'])],
            'phoDiem': 'A00',
            'ghiChu': 'Năm 2026 trường kết hợp THPT hoặc ĐGNL với học bạ, nhưng trọng số chưa chốt. Trang tạm tính bằng điểm thi THPT, cùng thang 30 với điểm chuẩn các năm.',
        }],
        'gan': lambda r: 'thpt',
    },
    'QSQ': {
        'id': 'hcmiu', 'ten': 'Trường ĐH Quốc tế, ĐHQG-HCM',
        'phuongThuc': [{
            'id': 'tong-hop', 'ten': 'Xét tuyển tổng hợp (một điểm chuẩn chung)', 'thang': 100,
            'phuongAn': [
                {'ten': 'THPT 35% + ĐGNL 45% + học bạ 20%',
                 'thanhPhan': [th('thpt', ['A00', 'A01', 'B00', 'D01', 'D07'], 0.35), dgnl(0.45), th('hocba', ['A00', 'A01', 'B00', 'D01', 'D07'], 0.2)]},
                {'ten': 'Không có ĐGNL: phần ĐGNL thay bằng 0,78 × THPT',
                 'thanhPhan': [th('thpt', ['A00', 'A01', 'B00', 'D01', 'D07'], 0.35 + 0.45 * 0.78), th('hocba', ['A00', 'A01', 'B00', 'D01', 'D07'], 0.2)]},
            ],
            'ieltsThayAnh': IELTS_IU,
            'ghiChu': 'Trường công bố trọng số theo khoảng (THPT 30–40%, ĐGNL 40–50%, học bạ 10–20%); trang dùng giá trị giữa. Thang 100 của điểm chuẩn là suy luận theo đề án.',
        }],
        'gan': lambda r: 'tong-hop',
    },
    'KSA': {
        'id': 'ueh', 'ten': 'Đại học Kinh tế TP.HCM (UEH)',
        'phuongThuc': [{
            'id': 'ket-hop', 'ten': 'Điểm thi (THPT hoặc V-ACT) 60% + điểm TB các năm THPT 40%', 'thang': 100,
            'cachChon': 'cao-nhat',
            'phuongAn': [
                {'ten': 'Dùng điểm thi THPT', 'thanhPhan': [th('thpt', ['A00', 'A01', 'D01', 'D07'], 0.6), {'nguon': 'tbnam', 'heSoNam': {'l10': 1, 'l11': 2, 'l12': 3}, 'trongSo': 0.4}]},
                {'ten': 'Dùng điểm V-ACT', 'thanhPhan': [dgnl(0.6), {'nguon': 'tbnam', 'heSoNam': {'l10': 1, 'l11': 2, 'l12': 3}, 'trongSo': 0.4}]},
            ],
            'ghiChu': 'Cách trường quy V-ACT và điểm THPT về thang 100 chưa thấy chi tiết; trang quy đổi theo tỉ lệ. Điểm khuyến khích (IELTS, giải thưởng) chưa tính.',
        }],
        'gan': lambda r: 'ket-hop' if r['thang'] == 100 else None,
    },
    'YDS': {
        'id': 'ump', 'ten': 'Đại học Y Dược TP.HCM',
        'phuongThuc': [
            {'id': 'thpt-b00', 'ten': 'Điểm thi THPT, tổ hợp B00', 'thang': 30,
             'thanhPhan': [th('thpt', ['B00'])], 'diemCongIELTS': IELTS_YDS, 'phoDiem': 'B00',
             'ghiChu': 'Điểm khuyến khích IELTS = 0,9 × IELTS/9 khi IELTS từ 6.0.'},
            {'id': 'thpt-a00-b00', 'ten': 'Điểm thi THPT, tổ hợp A00 hoặc B00', 'thang': 30,
             'thanhPhan': [th('thpt', ['A00', 'B00'])], 'diemCongIELTS': IELTS_YDS, 'phoDiem': 'B00',
             'ghiChu': 'Điểm khuyến khích IELTS = 0,9 × IELTS/9 khi IELTS từ 6.0.'},
            {'id': 'thpt-d07', 'ten': 'Điểm thi THPT, tổ hợp D07', 'thang': 30,
             'thanhPhan': [th('thpt', ['D07'])], 'diemCongIELTS': IELTS_YDS},
        ],
        # Ngành nhận cả A00 (Dược, Xét nghiệm, Điều dưỡng) từ 2025; gộp các năm trước (chỉ B00) vào cùng chuỗi để so sánh.
        'gan': lambda r: 'thpt-d07' if r['to_hop'].strip() == 'D07' else (
            'thpt-a00-b00' if 'A00' in r['to_hop'] or r['nganh'] in ('Dược học', 'Kỹ thuật Xét nghiệm Y học') else 'thpt-b00'),
    },
    'DTT': {
        'id': 'tdtu', 'ten': 'Trường ĐH Tôn Đức Thắng',
        'phuongThuc': [
            {'id': 'thpt-hb', 'ten': 'THPT 75% + học bạ 25% (môn chính nhân đôi)', 'thang': 100,
             'thanhPhan': [th('thpt', ['A00', 'A01', 'D01'], 0.75, {'toan': 2}), th('hocba', ['A00', 'A01', 'D01'], 0.25, {'toan': 2})],
             'ghiChu': 'Trang lấy Toán làm môn chính nhân đôi; ngành Ngôn ngữ Anh, Luật dùng môn chính khác nên điểm là gần đúng. Quy đổi chứng chỉ tiếng Anh chưa tính.'},
            {'id': 'vact', 'ten': 'Điểm ĐGNL V-ACT', 'thang': 1200, 'thanhPhan': [dgnl()]},
        ],
        'gan': lambda r: 'thpt-hb' if r['thang'] == 100 else 'vact',
    },
    'SPS': {
        'id': 'hcmue', 'ten': 'Trường ĐH Sư phạm TP.HCM',
        'phuongThuc': [],  # sinh theo tổ hợp của từng dòng điểm chuẩn
        'theoToHop': True,
        'gan': None,
    },
    'SPK': {
        'id': 'hcmute', 'ten': 'Trường ĐH Sư phạm Kỹ thuật TP.HCM',
        'phuongThuc': [{
            'id': 'thpt', 'ten': 'Điểm thi THPT', 'thang': 30,
            'thanhPhan': [th('thpt', ['A00', 'A01', 'C01', 'D01'])], 'phoDiem': 'A00',
            'ghiChu': 'Trường lấy điểm cao nhất giữa THPT độc lập, THPT + học bạ, THPT + ĐGNL; công thức hai cách sau chưa công bố đủ nên trang chỉ tính THPT độc lập.',
        }],
        'gan': lambda r: 'thpt',
    },
    'TCT': {
        'id': 'ctu', 'ten': 'Trường ĐH Cần Thơ',
        'phuongThuc': [{
            'id': 'thpt', 'ten': 'Điểm thi THPT (điểm chuẩn chung đã quy đổi)', 'thang': 30,
            'thanhPhan': [th('thpt', ['A00', 'A01', 'B00', 'C00', 'D01'])],
            'ghiChu': 'Tổ hợp từng ngành chưa trích được; trang lấy tổ hợp cao nhất của bạn trong A00, A01, B00, C00, D01. Bảng quy đổi học bạ và V-SAT chưa có.',
        }],
        'gan': lambda r: 'thpt',
    },
}


def ma_nganh(ten):
    import unicodedata
    s = unicodedata.normalize('NFD', ten.replace('đ', 'd').replace('Đ', 'D'))
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn').lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def main(duong_dan):
    du_lieu = json.loads(Path(duong_dan).read_text(encoding='utf-8'))
    truong_goc = {t['ma']: t for t in du_lieu['truong']}
    ra = GOC / 'data' / 'truong'
    ra.mkdir(parents=True, exist_ok=True)
    tao = []
    for ma, ch in CAU_HINH.items():
        tg = truong_goc[ma]
        dong = [r for r in du_lieu['diem_chuan'] if r['ma_truong'] == ma]
        pts = [dict(p) for p in ch['phuongThuc']]
        gan = ch['gan']
        if ch.get('theoToHop'):
            ids = {}
            for r in dong:
                key = r['to_hop'].strip()
                if key not in ids:
                    dsth = to_hop_trong(key, ['A00'])
                    pid = 'thpt-' + '-'.join(x.lower() for x in dsth)
                    ids[key] = pid
                    pt = {'id': pid, 'ten': 'Điểm thi THPT, tổ hợp ' + ', '.join(dsth), 'thang': 30,
                          'thanhPhan': [th('thpt', dsth)]}
                    if dsth[0] in ('A00', 'A01', 'B00', 'C00', 'D01'):
                        pt['phoDiem'] = dsth[0]
                    pts.append(pt)
            gan = lambda r, ids=ids: ids[r['to_hop'].strip()]
        nganh = {}
        nguon = set()
        for r in sorted(dong, key=lambda r: r['nam']):
            n = nganh.setdefault(r['nganh'], {'ma': ma_nganh(r['nganh']), 'ten': r['nganh'], 'diemChuan': {}, 'lichSuKhac': []})
            pid = gan(r)
            if r.get('nguon') and r['nguon'] not in n.setdefault('nguon', []):
                n['nguon'].append(r['nguon'])
            if pid:
                n['diemChuan'].setdefault(pid, {})[str(r['nam'])] = r['diem']
                nguon.add(r['nguon'])
            else:
                n['lichSuKhac'].append({'nam': r['nam'], 'diem': r['diem'], 'thang': r['thang'], 'cach': r['phuong_thuc']})
            if r.get('ghi_chu') and 'MÂU THUẪN' in r['ghi_chu']:
                n.setdefault('canhBao', []).append(f"{r['nam']}: {r['ghi_chu']}")
        for n in nganh.values():
            if not n['lichSuKhac']:
                del n['lichSuKhac']
        truong = {
            'id': ch['id'], 'ten': ch['ten'], 'maTruong': ma, 'khuVuc': 'Miền Nam', 'laMau': False,
            'capNhat': du_lieu.get('version', ''),
            'nguon': sorted(set(tg['nguon']) | nguon) if isinstance(tg['nguon'], list) else sorted(nguon),
            'trangThai': tg['trang_thai'],
            'phuongThuc': pts,
            'nganh': [n for n in nganh.values() if n['diemChuan']],
        }
        noi_dung = ('/* Sinh tự động bởi tools/tao-du-lieu.py từ bảng dữ liệu thu thập. Sửa công thức trong CAU_HINH của script rồi chạy lại. */\n'
                    'DuLieu.themTruong(' + json.dumps(truong, ensure_ascii=False, indent=2) + ');\n')
        (ra / f"{ch['id']}.js").write_text(noi_dung, encoding='utf-8')
        tao.append(ch['id'])
        print(f"{ch['id']}: {len(truong['nganh'])} ngành, {len(pts)} phương thức")
    (GOC / 'data' / 'danh-sach-truong.txt').write_text('\n'.join(tao) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main(sys.argv[1])
