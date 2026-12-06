/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Vật lí 1 (đại số)",
 "brand": "⚛️ Vật lí 1 (đại số)",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Động học",
   "en": "Kinematics",
   "dir": "01_dong_hoc",
   "lessons": [
    ["Đại lượng vô hướng và vectơ trong một chiều", "01_dong_hoc/b1_vecto_mot_chieu.html"],
    ["Độ dịch chuyển, vận tốc và gia tốc", "01_dong_hoc/b2_van_toc_gia_toc.html"],
    ["Biểu diễn chuyển động: đồ thị x–t, v–t, a–t", "01_dong_hoc/b3_do_thi_chuyen_dong.html"],
    ["Hệ quy chiếu và vận tốc tương đối", "01_dong_hoc/b4_van_toc_tuong_doi.html"],
    ["Chuyển động ném xiên (hai chiều)", "01_dong_hoc/b5_nem_xien.html"],
    ["Kiểm tra chương 1", "01_dong_hoc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Lực và động lực học tịnh tiến",
   "en": "Force and translational dynamics",
   "dir": "02_luc_dong_luc_hoc",
   "lessons": [
    ["Hệ vật và khối tâm", "02_luc_dong_luc_hoc/b1_khoi_tam.html"],
    ["Lực và giản đồ lực", "02_luc_dong_luc_hoc/b2_gian_do_luc.html"],
    ["Định luật I và III Newton", "02_luc_dong_luc_hoc/b3_dinh_luat_1_3_newton.html"],
    ["Định luật II Newton", "02_luc_dong_luc_hoc/b4_dinh_luat_2_newton.html"],
    ["Lực hấp dẫn", "02_luc_dong_luc_hoc/b5_luc_hap_dan.html"],
    ["Lực ma sát nghỉ và ma sát trượt", "02_luc_dong_luc_hoc/b6_luc_ma_sat.html"],
    ["Lực đàn hồi của lò xo (định luật Hooke)", "02_luc_dong_luc_hoc/b7_luc_dan_hoi.html"],
    ["Chuyển động tròn", "02_luc_dong_luc_hoc/b8_chuyen_dong_tron.html"],
    ["Kiểm tra chương 2", "02_luc_dong_luc_hoc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Công, năng lượng và công suất",
   "en": "Work, energy, and power",
   "dir": "03_cong_nang_luong",
   "lessons": [
    ["Động năng tịnh tiến", "03_cong_nang_luong/b1_dong_nang.html"],
    ["Công", "03_cong_nang_luong/b2_cong.html"],
    ["Thế năng", "03_cong_nang_luong/b3_the_nang.html"],
    ["Bảo toàn năng lượng", "03_cong_nang_luong/b4_bao_toan_nang_luong.html"],
    ["Công suất", "03_cong_nang_luong/b5_cong_suat.html"],
    ["Kiểm tra chương 3", "03_cong_nang_luong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Động lượng",
   "en": "Linear momentum",
   "dir": "04_dong_luong",
   "lessons": [
    ["Động lượng", "04_dong_luong/b1_dong_luong.html"],
    ["Biến thiên động lượng và xung lượng", "04_dong_luong/b2_xung_luong.html"],
    ["Bảo toàn động lượng", "04_dong_luong/b3_bao_toan_dong_luong.html"],
    ["Va chạm đàn hồi và không đàn hồi", "04_dong_luong/b4_va_cham.html"],
    ["Kiểm tra chương 4", "04_dong_luong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Mômen lực và động lực học quay",
   "en": "Torque and rotational dynamics",
   "dir": "05_dong_luc_hoc_quay",
   "lessons": [
    ["Động học chuyển động quay", "05_dong_luc_hoc_quay/b1_dong_hoc_quay.html"],
    ["Liên hệ chuyển động thẳng và chuyển động quay", "05_dong_luc_hoc_quay/b2_lien_he_thang_quay.html"],
    ["Mômen lực", "05_dong_luc_hoc_quay/b3_momen_luc.html"],
    ["Mômen quán tính", "05_dong_luc_hoc_quay/b4_momen_quan_tinh.html"],
    ["Cân bằng quay", "05_dong_luc_hoc_quay/b5_can_bang_quay.html"],
    ["Định luật II Newton cho chuyển động quay", "05_dong_luc_hoc_quay/b6_dinh_luat_2_quay.html"],
    ["Kiểm tra chương 5", "05_dong_luc_hoc_quay/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Năng lượng và động lượng của hệ quay",
   "en": "Energy and momentum of rotating systems",
   "dir": "06_he_quay",
   "lessons": [
    ["Động năng quay", "06_he_quay/b1_dong_nang_quay.html"],
    ["Mômen lực và công", "06_he_quay/b2_momen_va_cong.html"],
    ["Mômen động lượng và xung lượng góc", "06_he_quay/b3_momen_dong_luong.html"],
    ["Bảo toàn mômen động lượng", "06_he_quay/b4_bao_toan_momen_dong_luong.html"],
    ["Chuyển động lăn", "06_he_quay/b5_chuyen_dong_lan.html"],
    ["Chuyển động của vệ tinh", "06_he_quay/b6_ve_tinh.html"],
    ["Kiểm tra chương 6", "06_he_quay/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Dao động",
   "en": "Oscillations",
   "dir": "07_dao_dong",
   "lessons": [
    ["Dao động điều hòa", "07_dao_dong/b1_dao_dong_dieu_hoa.html"],
    ["Chu kì và tần số của dao động điều hòa", "07_dao_dong/b2_chu_ki_tan_so.html"],
    ["Biểu diễn và phân tích dao động điều hòa", "07_dao_dong/b3_bieu_dien_dao_dong.html"],
    ["Năng lượng của dao động điều hòa", "07_dao_dong/b4_nang_luong_dao_dong.html"],
    ["Kiểm tra chương 7", "07_dao_dong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Chất lưu",
   "en": "Fluids",
   "dir": "08_chat_luu",
   "lessons": [
    ["Cấu trúc bên trong và khối lượng riêng", "08_chat_luu/b1_khoi_luong_rieng.html"],
    ["Áp suất", "08_chat_luu/b2_ap_suat.html"],
    ["Chất lưu và các định luật Newton (lực đẩy Archimedes)", "08_chat_luu/b3_luc_day_archimedes.html"],
    ["Chất lưu và các định luật bảo toàn (phương trình liên tục, Bernoulli)", "08_chat_luu/b4_bernoulli.html"],
    ["Kiểm tra chương 8", "08_chat_luu/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
