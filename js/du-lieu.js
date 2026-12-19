/* Sổ đăng ký dữ liệu. Mỗi file trong data/truong/ gọi DuLieu.themTruong({...});
   data/pho-diem.js gọi DuLieu.datPhoDiem({...}). */
window.DuLieu = {
  dsTruong: [],
  phoDiem: {},
  phoDiemNguon: {},
  themTruong(t) { this.dsTruong.push(t); },
  datPhoDiem(nam, bang, nguon) { this.phoDiem[nam] = bang; this.phoDiemNguon[nam] = nguon; }
};
