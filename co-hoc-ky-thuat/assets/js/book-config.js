/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Cơ học kỹ thuật: Tĩnh học",
 "brand": "⚖️ Cơ học kỹ thuật: Tĩnh học",
 "homeUrl": "https://pdyhung.github.io/",
 "homeLabel": "Trang chủ",
 "toc": [
  {
   "n": 1,
   "t": "Lực và vectơ lực",
   "en": "Forces as vectors",
   "dir": "01_luc_va_vecto_luc",
   "lessons": [
    ["Cơ học kỹ thuật, đơn vị và cách làm tròn", "01_luc_va_vecto_luc/b1_co_hoc_ky_thuat_don_vi_va_cach_l.html"],
    ["Lực là một vectơ", "01_luc_va_vecto_luc/b2_luc_la_mot_vecto.html"],
    ["Phân tích lực trong mặt phẳng", "01_luc_va_vecto_luc/b3_phan_tich_luc_trong_mat_phang.html"],
    ["Hợp lực của các lực đồng quy", "01_luc_va_vecto_luc/b4_hop_luc_cua_cac_luc_dong_quy.html"],
    ["Lực trong không gian", "01_luc_va_vecto_luc/b5_luc_trong_khong_gian.html"],
    ["Tích vô hướng và hình chiếu của lực", "01_luc_va_vecto_luc/b6_tich_vo_huong_va_hinh_chieu_cua.html"],
    ["Kiểm tra chương 1", "01_luc_va_vecto_luc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Cân bằng của chất điểm",
   "en": "Particle equilibrium",
   "dir": "02_can_bang_cua_chat_diem",
   "lessons": [
    ["Định luật I Newton và điều kiện cân bằng", "02_can_bang_cua_chat_diem/b1_dinh_luat_i_newton_va_dieu_kien.html"],
    ["Sơ đồ vật thể tự do của chất điểm", "02_can_bang_cua_chat_diem/b2_so_do_vat_the_tu_do_cua_chat_die.html"],
    ["Bài toán dây cáp trong mặt phẳng", "02_can_bang_cua_chat_diem/b3_bai_toan_day_cap_trong_mat_phang.html"],
    ["Ròng rọc và hệ nhiều vật", "02_can_bang_cua_chat_diem/b4_rong_roc_va_he_nhieu_vat.html"],
    ["Cân bằng chất điểm trong không gian", "02_can_bang_cua_chat_diem/b5_can_bang_chat_diem_trong_khong_g.html"],
    ["Kiểm tra chương 2", "02_can_bang_cua_chat_diem/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Mômen của lực",
   "en": "Moments",
   "dir": "03_momen_cua_luc",
   "lessons": [
    ["Mômen: khả năng làm quay", "03_momen_cua_luc/b1_momen_kha_nang_lam_quay.html"],
    ["Tích có hướng và mômen dạng vectơ", "03_momen_cua_luc/b2_tich_co_huong_va_momen_dang_vect.html"],
    ["Định lý Varignon và bài toán phẳng", "03_momen_cua_luc/b3_dinh_ly_varignon_va_bai_toan_pha.html"],
    ["Mômen trong không gian", "03_momen_cua_luc/b4_momen_trong_khong_gian.html"],
    ["Mômen của lực đối với một trục", "03_momen_cua_luc/b5_momen_cua_luc_doi_voi_mot_truc.html"],
    ["Ngẫu lực", "03_momen_cua_luc/b6_ngau_luc.html"],
    ["Kiểm tra chương 3", "03_momen_cua_luc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Hệ lực tương đương và hợp lực",
   "en": "Equivalent systems and resultants",
   "dir": "04_he_luc_tuong_duong_va_hop_luc",
   "lessons": [
    ["Phương trình cân bằng của vật rắn", "04_he_luc_tuong_duong_va_hop_luc/b1_phuong_trinh_can_bang_cua_vat_ra.html"],
    ["Hai hệ lực tương đương", "04_he_luc_tuong_duong_va_hop_luc/b2_hai_he_luc_tuong_duong.html"],
    ["Thu gọn hệ lực về một điểm", "04_he_luc_tuong_duong_va_hop_luc/b3_thu_gon_he_luc_ve_mot_diem.html"],
    ["Hợp lực đơn của hệ lực phẳng", "04_he_luc_tuong_duong_va_hop_luc/b4_hop_luc_don_cua_he_luc_phang.html"],
    ["Hệ lực song song trong không gian", "04_he_luc_tuong_duong_va_hop_luc/b5_he_luc_song_song_trong_khong_gia.html"],
    ["Kiểm tra chương 4", "04_he_luc_tuong_duong_va_hop_luc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Lực phân bố và trọng tâm",
   "en": "Distributed forces and centroids",
   "dir": "05_luc_phan_bo_va_trong_tam",
   "lessons": [
    ["Lực phân bố trên đường thẳng", "05_luc_phan_bo_va_trong_tam/b1_luc_phan_bo_tren_duong_thang.html"],
    ["Trọng tâm của đường, hình phẳng và khối", "05_luc_phan_bo_va_trong_tam/b2_trong_tam_cua_duong_hinh_phang_v.html"],
    ["Phương pháp ghép hình", "05_luc_phan_bo_va_trong_tam/b3_phuong_phap_ghep_hinh.html"],
    ["Thu gọn tải phân bố kèm lực và ngẫu lực", "05_luc_phan_bo_va_trong_tam/b4_thu_gon_tai_phan_bo_kem_luc_va_n.html"],
    ["Áp lực trên bề mặt", "05_luc_phan_bo_va_trong_tam/b5_ap_luc_tren_be_mat.html"],
    ["Kiểm tra chương 5", "05_luc_phan_bo_va_trong_tam/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Sơ đồ vật thể tự do của vật rắn",
   "en": "Free-body diagrams",
   "dir": "06_so_do_vat_the_tu_do_cua_vat_ran",
   "lessons": [
    ["Quy trình vẽ sơ đồ vật thể tự do", "06_so_do_vat_the_tu_do_cua_vat_ran/b1_quy_trinh_ve_so_do_vat_the_tu_do.html"],
    ["Liên kết phẳng và phản lực", "06_so_do_vat_the_tu_do_cua_vat_ran/b2_lien_ket_phang_va_phan_luc.html"],
    ["Thực hành vẽ sơ đồ vật thể tự do", "06_so_do_vat_the_tu_do_cua_vat_ran/b3_thuc_hanh_ve_so_do_vat_the_tu_do.html"],
    ["Hệ nhiều vật và liên kết không gian", "06_so_do_vat_the_tu_do_cua_vat_ran/b4_he_nhieu_vat_va_lien_ket_khong_g.html"],
    ["Kiểm tra chương 6", "06_so_do_vat_the_tu_do_cua_vat_ran/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Cân bằng của vật rắn trong mặt phẳng",
   "en": "2D rigid-body equilibrium",
   "dir": "07_can_bang_cua_vat_ran_trong_mat_p",
   "lessons": [
    ["Phản lực gối của dầm đơn giản", "07_can_bang_cua_vat_ran_trong_mat_p/b1_phan_luc_goi_cua_dam_don_gian.html"],
    ["Dầm ngàm và khung một vật", "07_can_bang_cua_vat_ran_trong_mat_p/b2_dam_ngam_va_khung_mot_vat.html"],
    ["Bài toán nhiều vật nối khớp", "07_can_bang_cua_vat_ran_trong_mat_p/b3_bai_toan_nhieu_vat_noi_khop.html"],
    ["Thanh hai lực", "07_can_bang_cua_vat_ran_trong_mat_p/b4_thanh_hai_luc.html"],
    ["Tĩnh định, siêu tĩnh và liên kết không đủ", "07_can_bang_cua_vat_ran_trong_mat_p/b5_tinh_dinh_sieu_tinh_va_lien_ket.html"],
    ["Kiểm tra chương 7", "07_can_bang_cua_vat_ran_trong_mat_p/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Cân bằng trong không gian và tổng kết",
   "en": "3D equilibrium and review",
   "dir": "08_can_bang_trong_khong_gian_va_ton",
   "lessons": [
    ["Sáu phương trình cân bằng", "08_can_bang_trong_khong_gian_va_ton/b1_sau_phuong_trinh_can_bang.html"],
    ["Ngàm không gian: đường ống và biển báo", "08_can_bang_trong_khong_gian_va_ton/b2_ngam_khong_gian_duong_ong_va_bie.html"],
    ["Cửa, bản lề và dây cáp", "08_can_bang_trong_khong_gian_va_ton/b3_cua_ban_le_va_day_cap.html"],
    ["Tổng kết và bài toán tổng hợp", "08_can_bang_trong_khong_gian_va_ton/b4_tong_ket_va_bai_toan_tong_hop.html"],
    ["Kiểm tra chương 8", "08_can_bang_trong_khong_gian_va_ton/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};

/* Điện thoại: công thức dài tự xuống dòng ở dấu =, +, − thay vì phải vuốt ngang. */
(function () {
  if (typeof document === 'undefined' || !document.createElement || !document.head) return;   // lesson-kit.js đọc tệp này trong Node
  var s = document.createElement('style');
  s.textContent = '@media (max-width: 640px) { .katex-display { font-size: .97em; } .katex-display > .katex { white-space: normal; } .katex-display > .katex > .katex-html > .base { margin: .18em 0; } }';
  document.head.appendChild(s);
})();
