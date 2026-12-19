/* Giao diện: đọc điểm từ form, gọi TinhDiem.danhGia, vẽ kết quả. */
{
  const T = window.TinhDiem;
  const DS = window.DuLieu.dsTruong;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const KHOA = 'tinhdiem.v1';

  const MON_THPT = ['toan', 'van', 'anh', 'ly', 'hoa', 'sinh', 'su', 'dia', 'gdktpl', 'tin', 'cn'];
  const MON_HOCBA = MON_THPT;
  const VI_DU = {
    'thpt-toan': 8.6, 'thpt-van': 7.5, 'thpt-anh': 8.2, 'thpt-ly': 8.25, 'thpt-hoa': 8.5, 'thpt-sinh': '',
    'hocba-toan': 9.1, 'hocba-van': 8.4, 'hocba-anh': 8.9, 'hocba-ly': 8.9, 'hocba-hoa': 8.8,
    'tb-l10': 8.6, 'tb-l11': 8.8, 'tb-l12': 9.0,
    'dgnl-hcm': 905, ielts: 6.5, khuVuc: 'KV2', doiTuong: 'none'
  };

  const oMon = (nguon) => (m) =>
    `<label for="${nguon}-${m}">${esc(T.MON[m])}<input id="${nguon}-${m}" name="${nguon}-${m}" type="number" inputmode="decimal" min="0" max="10" step="0.01" placeholder="0 đến 10"></label>`;
  $('o-thpt').innerHTML = MON_THPT.map(oMon('thpt')).join('');
  $('o-hocba').innerHTML = MON_HOCBA.map(oMon('hocba')).join('');
  $('khuVuc').innerHTML = Object.entries(T.KHU_VUC).map(([k, v]) => `<option value="${k}">${esc(v.ten)} (+${T.fmt(v.diem)})</option>`).join('');
  $('khuVuc').value = 'KV3';
  $('doiTuong').innerHTML = Object.entries(T.DOI_TUONG).map(([k, v]) => `<option value="${k}">${esc(v.ten)}${v.diem ? ' (+' + T.fmt(v.diem) + ')' : ''}</option>`).join('');
  $('loc-truong').innerHTML = '<option value="">Tất cả trường</option>' +
    DS.map((t) => `<option value="${esc(t.id)}">${esc(t.ten)}</option>`).join('');

  const truCacO = () => [...document.querySelectorAll('#form-diem input, #form-diem select')];

  function docForm() {
    const v = {};
    for (const e of truCacO()) v[e.id] = e.value;
    return v;
  }
  function ghiForm(v) {
    for (const e of truCacO()) if (e.id in v) e.value = v[e.id];
  }
  function trangThai() {
    return { form: docForm(), truong: $('loc-truong').value, nganh: $('loc-nganh').value, anThieu: $('an-thieu').checked };
  }
  function apDung(s) {
    if (!s) return;
    if (s.form) ghiForm(s.form);
    if (s.truong !== undefined) $('loc-truong').value = s.truong;
    capNhatNganh();
    if (s.nganh !== undefined) $('loc-nganh').value = s.nganh;
    if (s.anThieu !== undefined) $('an-thieu').checked = s.anThieu;
  }

  function capNhatNganh() {
    const id = $('loc-truong').value;
    const cu = $('loc-nganh').value;
    const ds = id ? DS.find((t) => t.id === id).nganh : [];
    $('loc-nganh').innerHTML = '<option value="">' + (id ? 'Tất cả ngành của trường' : 'Chọn trường trước') + '</option>' +
      ds.map((n) => `<option value="${esc(n.ma)}">${esc(n.ten)}</option>`).join('');
    $('loc-nganh').disabled = !id;
    if (ds.some((n) => n.ma === cu)) $('loc-nganh').value = cu;
  }

  function sangDauVao(f) {
    const thpt = {}, hocba = {};
    MON_THPT.forEach((m) => { thpt[m] = f['thpt-' + m]; });
    MON_HOCBA.forEach((m) => { hocba[m] = f['hocba-' + m]; });
    return {
      thpt, hocba,
      dgnl: { hcm: f['dgnl-hcm'] },
      tbNam: { l10: f['tb-l10'], l11: f['tb-l11'], l12: f['tb-l12'] },
      ielts: f.ielts, khuVuc: f.khuVuc, doiTuong: f.doiTuong
    };
  }

  // Đánh dấu ô có điểm ngoài khoảng cho phép.
  function kiemTra() {
    let ok = true;
    for (const e of document.querySelectorAll('#form-diem input[type=number]')) {
      const v = e.value === '' ? null : parseFloat(e.value);
      const sai = v !== null && (v < parseFloat(e.min) || v > parseFloat(e.max));
      e.classList.toggle('loi', sai);
      e.setAttribute('aria-invalid', sai ? 'true' : 'false');
      if (sai) ok = false;
    }
    return ok;
  }

  const tenMien = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'nguồn'; } };
  const linkNguon = (ds) => (ds || []).filter((u) => /^https?:\/\//.test(u))
    .map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(tenMien(u))}</a>`).join(', ');

  function lichSuHtml(r) {
    const ul = r.uocLuong;
    const ds = ul.nam.map((n, i) => {
      const qd = ul.quyDoi && ul.theoPhoDiem.daQuyDoi[i] && n !== ul.theoPhoDiem.namDich
        ? ` <span class="qd">(≈ ${T.fmt(ul.quyDoi[i])} theo phổ điểm ${esc(ul.theoPhoDiem.namDich)})</span>` : '';
      return `<span>${esc(n)}: <b>${T.fmt(ul.gt[i])}</b>${qd}</span>`;
    }).join('');
    const khac = (r.nganh.lichSuKhac || []).map((k) => `<span class="cu">${esc(k.nam)}: ${T.fmt(k.diem)}/${esc(k.thang)} (cách tính cũ)</span>`).join('');
    return ds + khac;
  }

  function the(r) {
    const pt = r.phuongThuc;
    const dau = `<p class="truong">${esc(r.truong.ten)}${r.truong.laMau ? '<span class="mau">Dữ liệu mẫu</span>' : ''}</p>
      <h3>${esc(r.nganh.ten)}</h3><p class="pt">${esc(pt.ten)}</p>`;
    const nguon = linkNguon(r.nganh.nguon);
    const ghiChu = [pt.ghiChu, ...(r.nganh.canhBao || [])].filter(Boolean).map((g) => `<li>${esc(g)}</li>`).join('');
    const chiTietThem = `${ghiChu ? `<p class="luu-y-tieu-de">Lưu ý</p><ul>${ghiChu}</ul>` : ''}${nguon ? `<p class="nguon">Nguồn điểm chuẩn: ${nguon}</p>` : ''}`;
    if (r.thieu) {
      return `<li class="kq"><div>${dau}</div><div></div>
        <p class="thieu">Cần thêm: <b>${r.thieu.map(esc).join(', ')}</b></p>
        <div class="lich-su">Điểm chuẩn ${lichSuHtml(r)}</div></li>`;
    }
    const k = r.khaNang;
    const pct = Math.round(k.xacSuat * 100);
    const lech = k.chenhLech >= 0 ? `cao hơn ${T.fmt(k.chenhLech)}` : `thấp hơn ${T.fmt(-k.chenhLech)}`;
    const so1Nam = r.uocLuong.nam.length === 1 ? ' Mới có một năm cùng cách tính nên dự đoán còn rộng.' : '';
    const th = r.thuHang;
    const thuHang = th ? `<p class="thu-hang">Điểm thi THPT tổ hợp ${esc(th.toHop)} của bạn (${T.fmt(th.diem30)}) xếp khoảng <b>top ${th.top < 0.01 ? 'dưới 1' : T.fmt(th.top * 100, th.top < 0.1 ? 1 : 0)}%</b> theo phổ điểm ${esc(th.nam)}.</p>` : '';
    return `<li class="kq">
      <div>${dau}</div>
      <div class="so"><div class="diem">${T.fmt(r.diem)}</div><div class="sub">điểm của bạn / ${pt.thang}</div></div>
      <div class="thanh ${k.muc.ma}"><div class="vach" role="img" aria-label="Khả năng đậu khoảng ${pct}%"><i style="width:${pct}%"></i></div>
        <span class="nhan">${esc(k.muc.ten)}, khoảng ${pct}%</span></div>
      <div class="lich-su"><span>Điểm chuẩn dự kiến <b>${T.fmt(r.uocLuong.duKien)}</b>, bạn ${lech}.${so1Nam}</span>${lichSuHtml(r)}</div>
      ${thuHang}
      <details><summary>Cách tính điểm và nguồn</summary><ul>${r.chiTiet.map((c) => `<li>${esc(c)}</li>`).join('')}<li>Tổng: ${T.fmt(r.diem)}/${pt.thang}</li></ul>${chiTietThem}</details>
    </li>`;
  }

  let hangXuat = [];
  function ve() {
    kiemTra();
    const f = docForm();
    const kq = T.danhGia(sangDauVao(f), DS, { truong: $('loc-truong').value || null, nganh: $('loc-nganh').value || null }, window.DuLieu.phoDiem);
    const coDiem = kq.filter((r) => !r.thieu);
    const hien = $('an-thieu').checked ? coDiem : kq;
    const tot = coDiem.filter((r) => r.khaNang.xacSuat >= 0.6).length;
    const soThieu = kq.length - coDiem.length;
    $('tom-tat').innerHTML = coDiem.length
      ? `Với điểm hiện tại, <b>${tot}</b> trên ${coDiem.length} lựa chọn có khả năng đậu từ khá cao trở lên.` +
        (soThieu && $('an-thieu').checked ? ` ${soThieu} lựa chọn khác cần thêm điểm, bỏ đánh dấu ô bên trên để xem.` : '')
      : 'Nhập điểm bên trái để xem khả năng đậu. Mỗi phương thức chỉ hiện khi bạn đã nhập đủ các điểm nó cần.';
    $('ds-ket-qua').innerHTML = hien.length ? hien.map(the).join('')
      : (kq.length ? '' : '<li class="trong">Chưa có dữ liệu điểm chuẩn cho lựa chọn này.</li>');
    hangXuat = hien.map((r) => ({
      'Trường': r.truong.ten, 'Ngành': r.nganh.ten, 'Phương thức': r.phuongThuc.ten,
      'Điểm của bạn': r.diem === null ? '' : `${T.fmt(r.diem)}/${r.phuongThuc.thang}`,
      'Điểm chuẩn dự kiến': T.fmt(r.uocLuong.duKien),
      'Khả năng đậu': r.khaNang ? `${r.khaNang.muc.ten}, khoảng ${Math.round(r.khaNang.xacSuat * 100)}%` : 'Cần thêm: ' + r.thieu.join(', ')
    }));
  }

  function luu() {
    const s = trangThai();
    try { localStorage.setItem(KHOA, JSON.stringify(s)); $('trang-thai-luu').textContent = 'Điểm được lưu trên trình duyệt này.'; }
    catch (e) { $('trang-thai-luu').textContent = ''; }
  }

  function khoiDong(duLieuHot) {
    let s = duLieuHot && duLieuHot.form ? duLieuHot : null;
    if (!s) { try { s = JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) { s = null; } }
    if (s) apDung(s);
    else { ghiForm(VI_DU); capNhatNganh(); $('trang-thai-luu').textContent = 'Đang hiển thị điểm ví dụ. Sửa bất kỳ ô nào để nhập điểm của bạn.'; }
    ve();
  }

  $('form-diem').addEventListener('input', () => { ve(); luu(); });
  $('form-diem').addEventListener('submit', (e) => e.preventDefault());
  $('loc-truong').addEventListener('change', () => { $('loc-nganh').value = ''; capNhatNganh(); ve(); luu(); });
  $('loc-nganh').addEventListener('change', () => { ve(); luu(); });
  $('an-thieu').addEventListener('change', () => { ve(); luu(); });
  $('nut-vi-du').addEventListener('click', () => { ghiForm(Object.fromEntries(truCacO().map((e) => [e.id, e.tagName === 'SELECT' ? e.value : '']))); ghiForm(VI_DU); ve(); luu(); });
  $('nut-xoa').addEventListener('click', () => {
    for (const e of truCacO()) if (e.tagName === 'INPUT') e.value = '';
    $('khuVuc').value = 'KV3'; $('doiTuong').value = 'none';
    ve(); luu();
  });
  addEventListener('claude:export', (e) => e.detail.setRows('#ds-ket-qua', hangXuat));

  const hot = window.claude && window.claude.hot;
  if (hot) { hot.snapshot(trangThai); hot.ready(khoiDong); } else khoiDong(null);
}
