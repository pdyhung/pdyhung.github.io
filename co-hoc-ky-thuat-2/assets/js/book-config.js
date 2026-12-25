/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Cơ học kỹ thuật 2: Ứng dụng tĩnh học",
 "brand": "🏗️ Cơ học kỹ thuật 2: Ứng dụng tĩnh học",
 "homeUrl": "https://pdyhung.github.io/",
 "homeLabel": "Trang chủ",
 "toc": [
  {
   "n": 1,
   "t": "Khung và máy",
   "en": "Frames and machines",
   "dir": "01_khung_va_may",
   "lessons": [
    ["Ôn tập cân bằng và bức tranh kết cấu", "01_khung_va_may/b1_on_tap_can_bang_va_buc_tranh_ket.html"],
    ["Thanh hai lực và thanh nhiều lực", "01_khung_va_may/b2_thanh_hai_luc_va_thanh_nhieu_luc.html"],
    ["Phân tích khung", "01_khung_va_may/b3_phan_tich_khung.html"],
    ["Khung có ròng rọc và tải phân bố", "01_khung_va_may/b4_khung_co_rong_roc_va_tai_phan_bo.html"],
    ["Máy và lợi cơ học", "01_khung_va_may/b5_may_va_loi_co_hoc.html"],
    ["Kiểm tra chương 1", "01_khung_va_may/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Giàn phẳng",
   "en": "Plane trusses",
   "dir": "02_gian_phang",
   "lessons": [
    ["Giàn là gì và các giả thiết", "02_gian_phang/b1_gian_la_gi_va_cac_gia_thiet.html"],
    ["Phương pháp tách nút", "02_gian_phang/b2_phuong_phap_tach_nut.html"],
    ["Phương pháp mặt cắt", "02_gian_phang/b3_phuong_phap_mat_cat.html"],
    ["Chọn mặt cắt và điểm lấy mômen", "02_gian_phang/b4_chon_mat_cat_va_diem_lay_momen.html"],
    ["Thanh không lực", "02_gian_phang/b5_thanh_khong_luc.html"],
    ["Tĩnh định và ổn định của giàn", "02_gian_phang/b6_tinh_dinh_va_on_dinh_cua_gian.html"],
    ["Kiểm tra chương 2", "02_gian_phang/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Giàn không gian",
   "en": "Space trusses",
   "dir": "03_gian_khong_gian",
   "lessons": [
    ["Giàn không gian và phản lực", "03_gian_khong_gian/b1_gian_khong_gian_va_phan_luc.html"],
    ["Tách nút trong không gian", "03_gian_khong_gian/b2_tach_nut_trong_khong_gian.html"],
    ["Mặt cắt trong không gian", "03_gian_khong_gian/b3_mat_cat_trong_khong_gian.html"],
    ["Kiểm tra chương 3", "03_gian_khong_gian/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Lực cắt và mômen uốn",
   "en": "Shear force and bending moment diagrams",
   "dir": "04_luc_cat_va_momen_uon",
   "lessons": [
    ["Nội lực tại một mặt cắt", "04_luc_cat_va_momen_uon/b1_noi_luc_tai_mot_mat_cat.html"],
    ["Viết phương trình lực cắt và mômen", "04_luc_cat_va_momen_uon/b2_viet_phuong_trinh_luc_cat_va_mom.html"],
    ["Quan hệ giữa tải trọng, lực cắt và mômen", "04_luc_cat_va_momen_uon/b3_quan_he_giua_tai_trong_luc_cat_v.html"],
    ["Vẽ biểu đồ lực cắt", "04_luc_cat_va_momen_uon/b4_ve_bieu_do_luc_cat.html"],
    ["Vẽ biểu đồ mômen uốn", "04_luc_cat_va_momen_uon/b5_ve_bieu_do_momen_uon.html"],
    ["Bài toán dầm tổng hợp", "04_luc_cat_va_momen_uon/b6_bai_toan_dam_tong_hop.html"],
    ["Kiểm tra chương 4", "04_luc_cat_va_momen_uon/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Dây cáp",
   "en": "Cable systems",
   "dir": "05_day_cap",
   "lessons": [
    ["Kết cấu dây cáp và các giả thiết", "05_day_cap/b1_ket_cau_day_cap_va_cac_gia_thiet.html"],
    ["Cáp chịu lực tập trung", "05_day_cap/b2_cap_chiu_luc_tap_trung.html"],
    ["Cáp khi biết lực căng lớn nhất", "05_day_cap/b3_cap_khi_biet_luc_cang_lon_nhat.html"],
    ["Cáp chịu tải phân bố đều: cầu treo", "05_day_cap/b4_cap_chiu_tai_phan_bo_deu_cau_tre.html"],
    ["Chiều dài cáp và cáp chịu trọng lượng bản thân", "05_day_cap/b5_chieu_dai_cap_va_cap_chiu_trong.html"],
    ["Kiểm tra chương 5", "05_day_cap/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Ma sát khô",
   "en": "Coulomb friction",
   "dir": "06_ma_sat_kho",
   "lessons": [
    ["Định luật ma sát Coulomb", "06_ma_sat_kho/b1_dinh_luat_ma_sat_coulomb.html"],
    ["Góc ma sát và mặt nghiêng", "06_ma_sat_kho/b2_goc_ma_sat_va_mat_nghieng.html"],
    ["Trượt hay lật", "06_ma_sat_kho/b3_truot_hay_lat.html"],
    ["Khoảng giá trị giữ cân bằng", "06_ma_sat_kho/b4_khoang_gia_tri_giu_can_bang.html"],
    ["Xe, thang và nêm", "06_ma_sat_kho/b5_xe_thang_va_nem.html"],
    ["Kiểm tra chương 6", "06_ma_sat_kho/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Ma sát dây đai và tổng kết",
   "en": "Belt friction and review",
   "dir": "07_ma_sat_day_dai_va_tong_ket",
   "lessons": [
    ["Ma sát của dây quấn quanh trụ", "07_ma_sat_day_dai_va_tong_ket/b1_ma_sat_cua_day_quan_quanh_tru.html"],
    ["Dây đai dẹt, đai thang và phanh đai", "07_ma_sat_day_dai_va_tong_ket/b2_day_dai_det_dai_thang_va_phanh_d.html"],
    ["Tổng kết và bài toán tổng hợp", "07_ma_sat_day_dai_va_tong_ket/b3_tong_ket_va_bai_toan_tong_hop.html"],
    ["Kiểm tra chương 7", "07_ma_sat_day_dai_va_tong_ket/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
