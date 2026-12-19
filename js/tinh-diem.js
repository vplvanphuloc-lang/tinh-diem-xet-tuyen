/*
 * Bộ máy tính điểm xét tuyển và ước lượng khả năng đậu.
 * Không phụ thuộc giao diện: chạy được trong trình duyệt (window.TinhDiem)
 * và trong Node (require) để kiểm thử.
 *
 * Mỗi phương thức xét tuyển của một trường được mô tả bằng dữ liệu
 * (xem data/truong/*.js và README.md), không cần sửa file này khi thêm trường.
 */
(function (root) {
  'use strict';

  const MON = {
    toan: 'Toán', van: 'Ngữ văn', anh: 'Tiếng Anh', ly: 'Vật lý', hoa: 'Hóa học',
    sinh: 'Sinh học', su: 'Lịch sử', dia: 'Địa lý', gdktpl: 'GDKT và PL',
    tin: 'Tin học', cn: 'Công nghệ'
  };

  const TO_HOP = {
    A00: ['toan', 'ly', 'hoa'],
    A01: ['toan', 'ly', 'anh'],
    B00: ['toan', 'hoa', 'sinh'],
    C00: ['van', 'su', 'dia'],
    C01: ['van', 'toan', 'ly'],
    D01: ['van', 'toan', 'anh'],
    D07: ['toan', 'hoa', 'anh']
  };

  const BAI_DGNL = {
    hcm: { ten: 'ĐGNL ĐHQG-HCM (V-ACT)', thang: 1200 },
    hsa: { ten: 'ĐGNL ĐHQG Hà Nội (HSA)', thang: 150 },
    tsa: { ten: 'Đánh giá tư duy ĐHBK Hà Nội (TSA)', thang: 100 }
  };

  // Mức điểm ưu tiên theo quy chế tuyển sinh của Bộ GD&ĐT (thang 30).
  const KHU_VUC = {
    KV1: { ten: 'Khu vực 1', diem: 0.75 },
    KV2NT: { ten: 'Khu vực 2 nông thôn', diem: 0.5 },
    KV2: { ten: 'Khu vực 2', diem: 0.25 },
    KV3: { ten: 'Khu vực 3', diem: 0 }
  };
  const DOI_TUONG = {
    none: { ten: 'Không thuộc diện ưu tiên', diem: 0 },
    UT1: { ten: 'Nhóm UT1 (đối tượng 01 đến 04)', diem: 2 },
    UT2: { ten: 'Nhóm UT2 (đối tượng 05 đến 07)', diem: 1 }
  };

  const so = (v) => {
    if (v === null || v === undefined || v === '') return null;
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  };
  const lam = (x, k = 2) => Math.round(x * 10 ** k) / 10 ** k;
  const fmt = (x, k = 2) => lam(x, k).toLocaleString('vi-VN', { maximumFractionDigits: k });

  // Tra bảng dạng {"5.5": 8, "6.0": 8.5}: lấy giá trị của mốc lớn nhất không vượt quá x.
  function traBang(bang, x) {
    if (!bang || x === null) return null;
    let tot = null, moc = -Infinity;
    for (const k of Object.keys(bang)) {
      const m = parseFloat(k);
      if (m <= x + 1e-9 && m > moc) { moc = m; tot = bang[k]; }
    }
    return tot;
  }

  // Điểm một môn từ điểm thi THPT hoặc học bạ; Tiếng Anh có thể thay bằng IELTS quy đổi.
  function diemMon(input, nguon, mon, pt) {
    const goc = so((input[nguon] || {})[mon]);
    if (mon === 'anh' && pt.ieltsThayAnh) {
      const qd = traBang(pt.ieltsThayAnh, so(input.ielts));
      if (qd !== null && (goc === null || qd > goc)) {
        return { v: qd, ghiChu: `IELTS ${fmt(so(input.ielts), 1)} quy đổi thành ${fmt(qd)}` };
      }
    }
    return { v: goc, ghiChu: null };
  }

  // Tổng điểm tổ hợp tốt nhất, quy về thang 30 (có hệ số môn nếu trường dùng).
  function tinhToHop(input, nguon, dsToHop, heSo, pt) {
    let tot = null;
    const thieuTheoToHop = [];
    for (const ma of dsToHop) {
      const mons = TO_HOP[ma];
      if (!mons) continue;
      let tong = 0, tongHs = 0;
      const thieu = [], chiTiet = [];
      for (const m of mons) {
        const d = diemMon(input, nguon, m, pt);
        if (d.v === null) { thieu.push(MON[m]); continue; }
        const hs = (heSo && heSo[m]) || 1;
        tong += d.v * hs; tongHs += hs;
        chiTiet.push(`${MON[m]} ${fmt(d.v)}${hs !== 1 ? ' × ' + hs : ''}${d.ghiChu ? ' (' + d.ghiChu + ')' : ''}`);
      }
      if (thieu.length) { thieuTheoToHop.push({ ma, thieu }); continue; }
      const diem30 = (tong / tongHs) * 3;
      if (!tot || diem30 > tot.diem30) tot = { toHop: ma, diem30, chiTiet };
    }
    if (tot) return tot;
    // Báo những môn còn thiếu của tổ hợp thiếu ít nhất.
    thieuTheoToHop.sort((a, b) => a.thieu.length - b.thieu.length);
    return { thieu: thieuTheoToHop.length ? thieuTheoToHop[0].thieu : ['tổ hợp môn'] };
  }

  const TEN_NGUON = { thpt: 'điểm thi THPT', hocba: 'học bạ' };

  // Một thành phần của công thức, trả về tỉ lệ 0..1 so với điểm tối đa của thành phần đó.
  function tinhThanhPhan(input, tp, pt) {
    if (tp.nguon === 'thpt' || tp.nguon === 'hocba') {
      const r = tinhToHop(input, tp.nguon, tp.toHop, tp.heSo, pt);
      if (r.thieu) return { thieu: r.thieu.map((m) => `${m} (${TEN_NGUON[tp.nguon]})`) };
      return {
        tiLe: r.diem30 / 30,
        moTa: `${TEN_NGUON[tp.nguon][0].toUpperCase() + TEN_NGUON[tp.nguon].slice(1)}, tổ hợp ${r.toHop}: ${r.chiTiet.join(' + ')} = ${fmt(r.diem30)}/30`
      };
    }
    if (tp.nguon === 'dgnl') {
      const bai = BAI_DGNL[tp.bai];
      const v = so((input.dgnl || {})[tp.bai]);
      if (v === null) return { thieu: [bai.ten] };
      return { tiLe: Math.min(v / bai.thang, 1), moTa: `${bai.ten}: ${fmt(v)}/${bai.thang}` };
    }
    if (tp.nguon === 'ielts') {
      const v = so(input.ielts);
      if (v === null) return { thieu: ['IELTS'] };
      const qd = tp.bang ? traBang(tp.bang, v) : v;
      const toiDa = tp.toiDa || 9;
      if (qd === null) return { thieu: [`IELTS từ ${Math.min(...Object.keys(tp.bang).map(parseFloat))} trở lên`] };
      return { tiLe: Math.min(qd / toiDa, 1), moTa: `IELTS ${fmt(v, 1)}${tp.bang ? ` quy đổi ${fmt(qd)}/${toiDa}` : '/9'}` };
    }
    return { thieu: ['thành phần không rõ: ' + tp.nguon] };
  }

  /*
   * Điểm ưu tiên theo quy chế từ 2025: thí sinh đạt từ 22,5 (thang 30) trở lên
   * được hưởng ưu tiên giảm dần: [(30 − tổng điểm)/7,5] × mức ưu tiên.
   * Với thang khác 30, quy về thang 30 để tính rồi đổi ngược lại.
   */
  function diemUuTien(tong, thang, input) {
    const muc = ((KHU_VUC[input.khuVuc] || KHU_VUC.KV3).diem) + ((DOI_TUONG[input.doiTuong] || DOI_TUONG.none).diem);
    if (!muc) return { diem: 0, muc: 0 };
    const t30 = tong * 30 / thang;
    const ut30 = t30 >= 22.5 ? Math.max(0, (30 - t30) / 7.5) * muc : muc;
    return { diem: ut30 * thang / 30, muc, giam: t30 >= 22.5 };
  }

  function tinhPhuongThuc(input, pt) {
    const thanhPhan = [];
    const thieu = [];
    const dk = pt.dieuKien || {};
    if (dk.ieltsToiThieu && !((so(input.ielts) ?? 0) >= dk.ieltsToiThieu)) {
      thieu.push(`IELTS từ ${fmt(dk.ieltsToiThieu, 1)} (điều kiện của phương thức)`);
    }
    for (const tp of pt.thanhPhan) {
      const r = tinhThanhPhan(input, tp, pt);
      if (r.thieu) thieu.push(...r.thieu);
      else thanhPhan.push({ ...r, trongSo: tp.trongSo ?? 1 });
    }
    if (thieu.length) return { thieu: [...new Set(thieu)] };

    const chiTiet = [];
    let goc = 0;
    for (const t of thanhPhan) {
      const phan = t.tiLe * t.trongSo * pt.thang;
      goc += phan;
      chiTiet.push(thanhPhan.length > 1
        ? `${t.moTa}, chiếm ${Math.round(t.trongSo * 100)}% → ${fmt(phan)} điểm`
        : t.moTa);
    }
    if (thanhPhan.length > 1) chiTiet.push(`Điểm theo công thức: ${fmt(goc)}/${pt.thang}`);

    let cong = 0;
    if (pt.diemCongIELTS) {
      cong = traBang(pt.diemCongIELTS, so(input.ielts)) || 0;
      if (cong) chiTiet.push(`Điểm cộng IELTS ${fmt(so(input.ielts), 1)}: +${fmt(cong)}`);
    }
    let tong = Math.min(goc + cong, pt.thang);

    let ut = { diem: 0 };
    if (pt.uuTien !== false) {
      ut = diemUuTien(tong, pt.thang, input);
      if (ut.diem > 0) {
        chiTiet.push(`Điểm ưu tiên: +${fmt(ut.diem)}${ut.giam ? ` (mức ${fmt(ut.muc)} trên thang 30, giảm dần vì tổng từ 22,5 trở lên)` : ''}${pt.thang !== 30 ? `, đã quy sang thang ${pt.thang}` : ''}`);
      }
    }
    const diem = lam(tong + ut.diem);
    return { diem, chiTiet };
  }

  // Ước lượng điểm chuẩn năm tới từ các năm trước: trung bình có trọng số, năm gần nặng hơn.
  function uocLuongDiemChuan(lichSu, thang) {
    const nam = Object.keys(lichSu || {}).filter((k) => so(lichSu[k]) !== null).sort();
    if (!nam.length) return null;
    const gt = nam.map((k) => so(lichSu[k]));
    let tongW = 0, s = 0;
    gt.forEach((v, i) => { const w = i + 1; s += v * w; tongW += w; });
    const duKien = s / tongW;
    let doLech;
    if (gt.length === 1) doLech = 0.03 * thang;
    else {
      const tb = gt.reduce((a, b) => a + b, 0) / gt.length;
      const sd = Math.sqrt(gt.reduce((a, b) => a + (b - tb) ** 2, 0) / (gt.length - 1));
      doLech = Math.max(sd, 0.015 * thang);
    }
    return { duKien: lam(duKien), doLech, nam, gt };
  }

  // Hàm phân phối chuẩn (xấp xỉ Abramowitz–Stegun).
  function phi(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }

  const MUC = [
    { tu: 0.85, ten: 'Rất cao', ma: 'r-cao' },
    { tu: 0.6, ten: 'Khá cao', ma: 'k-cao' },
    { tu: 0.4, ten: 'Ngang điểm chuẩn', ma: 'ngang' },
    { tu: 0.15, ten: 'Thấp', ma: 'thap' },
    { tu: 0, ten: 'Rất thấp', ma: 'r-thap' }
  ];

  function khaNang(diem, uocLuong) {
    if (!uocLuong) return null;
    const z = (diem - uocLuong.duKien) / uocLuong.doLech;
    const p = Math.min(0.97, Math.max(0.03, phi(z)));
    return { xacSuat: p, muc: MUC.find((m) => p >= m.tu), chenhLech: lam(diem - uocLuong.duKien) };
  }

  // Đánh giá tất cả (ngành, phương thức) của một hoặc nhiều trường.
  function danhGia(input, dsTruong, loc = {}) {
    const ketQua = [];
    for (const tr of dsTruong) {
      if (loc.truong && loc.truong !== tr.id) continue;
      for (const ng of tr.nganh) {
        if (loc.nganh && loc.nganh !== ng.ma) continue;
        for (const pt of tr.phuongThuc) {
          const lichSu = (ng.diemChuan || {})[pt.id];
          if (!lichSu) continue;
          const r = tinhPhuongThuc(input, pt);
          const ul = uocLuongDiemChuan(lichSu, pt.thang);
          ketQua.push({
            truong: tr, nganh: ng, phuongThuc: pt,
            thieu: r.thieu || null,
            diem: r.diem ?? null,
            chiTiet: r.chiTiet || [],
            uocLuong: ul,
            khaNang: r.thieu ? null : khaNang(r.diem, ul)
          });
        }
      }
    }
    ketQua.sort((a, b) => (b.khaNang ? b.khaNang.xacSuat : -1) - (a.khaNang ? a.khaNang.xacSuat : -1));
    return ketQua;
  }

  const api = {
    MON, TO_HOP, BAI_DGNL, KHU_VUC, DOI_TUONG,
    traBang, tinhToHop, tinhPhuongThuc, diemUuTien, uocLuongDiemChuan, khaNang, danhGia, fmt
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TinhDiem = api;
})(typeof window !== 'undefined' ? window : globalThis);
