/* Sổ đăng ký dữ liệu trường. Mỗi file trong data/truong/ gọi DuLieu.themTruong({...}). */
window.DuLieu = {
  dsTruong: [],
  themTruong(t) { this.dsTruong.push(t); }
};
