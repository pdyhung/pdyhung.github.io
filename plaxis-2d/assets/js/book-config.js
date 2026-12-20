/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "PLAXIS 2D cho hố đào sâu",
 "brand": "🏗️ PLAXIS 2D cho hố đào sâu",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Làm quen PLAXIS 2D",
   "en": "Getting started with PLAXIS 2D",
   "dir": "01_lam_quen_plaxis_2d",
   "lessons": [
    ["PLAXIS 2D làm được gì và quy trình một bài toán", "01_lam_quen_plaxis_2d/b1_plaxis_2d_lam_duoc_gi_va_quy_tri.html"],
    ["Giao diện bản 8.6 và bản mới", "01_lam_quen_plaxis_2d/b2_giao_dien_ban_8_6_va_ban_moi.html"],
    ["Tạo dự án: đơn vị, kích thước, lưới bắt điểm", "01_lam_quen_plaxis_2d/b3_tao_du_an_don_vi_kich_thuoc_luoi.html"],
    ["Biến dạng phẳng và đối xứng trục", "01_lam_quen_plaxis_2d/b4_bien_dang_phang_va_doi_xung_truc.html"],
    ["Bài toán đầu tiên: ứng suất bản thân của nền đất", "01_lam_quen_plaxis_2d/b5_bai_toan_dau_tien_ung_suat_ban_t.html"],
    ["Kiểm tra chương 1", "01_lam_quen_plaxis_2d/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Cơ học đất cần cho PLAXIS",
   "en": "Soil mechanics essentials",
   "dir": "02_co_hoc_dat_can_cho_plaxis",
   "lessons": [
    ["Ứng suất tổng, áp lực nước và ứng suất hữu hiệu", "02_co_hoc_dat_can_cho_plaxis/b1_ung_suat_tong_ap_luc_nuoc_va_ung.html"],
    ["Áp lực ngang và hệ số K0", "02_co_hoc_dat_can_cho_plaxis/b2_ap_luc_ngang_va_he_so_k0.html"],
    ["Áp lực chủ động và bị động", "02_co_hoc_dat_can_cho_plaxis/b3_ap_luc_chu_dong_va_bi_dong.html"],
    ["Vòng tròn Mohr và sức chống cắt", "02_co_hoc_dat_can_cho_plaxis/b4_vong_tron_mohr_va_suc_chong_cat.html"],
    ["Lý thuyết cố kết", "02_co_hoc_dat_can_cho_plaxis/b5_ly_thuyet_co_ket.html"],
    ["Ổn định hố đào: đẩy trồi, bùng nền, xói ngầm", "02_co_hoc_dat_can_cho_plaxis/b6_on_dinh_ho_dao_day_troi_bung_nen.html"],
    ["Kiểm tra chương 2", "02_co_hoc_dat_can_cho_plaxis/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Rời rạc hóa mô hình",
   "en": "Discretisation and meshing",
   "dir": "03_roi_rac_hoa_mo_hinh",
   "lessons": [
    ["Ý tưởng phần tử hữu hạn", "03_roi_rac_hoa_mo_hinh/b1_y_tuong_phan_tu_huu_han.html"],
    ["Phần tử tam giác 6 nút và 15 nút", "03_roi_rac_hoa_mo_hinh/b2_phan_tu_tam_giac_6_nut_va_15_nut.html"],
    ["Chọn biên bài toán hố đào", "03_roi_rac_hoa_mo_hinh/b3_chon_bien_bai_toan_ho_dao.html"],
    ["Điều kiện biên chuyển vị", "03_roi_rac_hoa_mo_hinh/b4_dieu_kien_bien_chuyen_vi.html"],
    ["Chia lưới, làm mịn cục bộ và kiểm tra hội tụ lưới", "03_roi_rac_hoa_mo_hinh/b5_chia_luoi_lam_min_cuc_bo_va_kiem.html"],
    ["Kiểm tra chương 3", "03_roi_rac_hoa_mo_hinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Mô hình hóa kết cấu",
   "en": "Structural elements",
   "dir": "04_mo_hinh_hoa_ket_cau",
   "lessons": [
    ["Phần tử tấm: tường vây, sàn", "04_mo_hinh_hoa_ket_cau/b1_phan_tu_tam_tuong_vay_san.html"],
    ["Quy đổi tường cọc khoan nhồi và cừ thép về 1 m dài", "04_mo_hinh_hoa_ket_cau/b2_quy_doi_tuong_coc_khoan_nhoi_va.html"],
    ["Thanh chống: phần tử neo hai đầu và một đầu", "04_mo_hinh_hoa_ket_cau/b3_thanh_chong_phan_tu_neo_hai_dau.html"],
    ["Neo đất và vải địa kỹ thuật", "04_mo_hinh_hoa_ket_cau/b4_neo_dat_va_vai_dia_ky_thuat.html"],
    ["Phần tử tiếp xúc và hệ số Rinter", "04_mo_hinh_hoa_ket_cau/b5_phan_tu_tiep_xuc_va_he_so_rinter.html"],
    ["Tải trọng thi công bên hố đào", "04_mo_hinh_hoa_ket_cau/b6_tai_trong_thi_cong_ben_ho_dao.html"],
    ["Kiểm tra chương 4", "04_mo_hinh_hoa_ket_cau/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Mô hình Mohr–Coulomb",
   "en": "Mohr–Coulomb model",
   "dir": "05_mo_hinh_mohr_coulomb",
   "lessons": [
    ["Đàn hồi tuyến tính – dẻo lý tưởng", "05_mo_hinh_mohr_coulomb/b1_dan_hoi_tuyen_tinh_deo_ly_tuong.html"],
    ["Năm thông số: E, ν, c, φ, ψ", "05_mo_hinh_mohr_coulomb/b2_nam_thong_so_e_c.html"],
    ["Góc giãn nở và cắt kéo", "05_mo_hinh_mohr_coulomb/b3_goc_gian_no_va_cat_keo.html"],
    ["Khai báo lớp đất trong PLAXIS", "05_mo_hinh_mohr_coulomb/b4_khai_bao_lop_dat_trong_plaxis.html"],
    ["Hạn chế của Mohr–Coulomb với hố đào", "05_mo_hinh_mohr_coulomb/b5_han_che_cua_mohr_coulomb_voi_ho.html"],
    ["Kiểm tra chương 5", "05_mo_hinh_mohr_coulomb/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Mô hình Hardening Soil",
   "en": "Hardening Soil model",
   "dir": "06_mo_hinh_hardening_soil",
   "lessons": [
    ["Vì sao đất cần nhiều mô đun", "06_mo_hinh_hardening_soil/b1_vi_sao_dat_can_nhieu_mo_dun.html"],
    ["Thông số E50ref, Eoedref, Eurref và số mũ m", "06_mo_hinh_hardening_soil/b2_thong_so_e50ref_eoedref_eurref_v.html"],
    ["Đường hyperbol và mặt dẻo chóp mũ", "06_mo_hinh_hardening_soil/b3_duong_hyperbol_va_mat_deo_chop_m.html"],
    ["So sánh Mohr–Coulomb và Hardening Soil cho hố đào", "06_mo_hinh_hardening_soil/b4_so_sanh_mohr_coulomb_va_hardenin.html"],
    ["Kiểm tra chương 6", "06_mo_hinh_hardening_soil/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Thoát nước và không thoát nước",
   "en": "Drained and undrained behaviour",
   "dir": "07_thoat_nuoc_va_khong_thoat_nuoc",
   "lessons": [
    ["Hai trạng thái của nền đất", "07_thoat_nuoc_va_khong_thoat_nuoc/b1_hai_trang_thai_cua_nen_dat.html"],
    ["Phân tích Drained", "07_thoat_nuoc_va_khong_thoat_nuoc/b2_phan_tich_drained.html"],
    ["Undrained A, B, C", "07_thoat_nuoc_va_khong_thoat_nuoc/b3_undrained_a_b_c.html"],
    ["Chọn kiểu phân tích cho hố đào trong sét", "07_thoat_nuoc_va_khong_thoat_nuoc/b4_chon_kieu_phan_tich_cho_ho_dao_t.html"],
    ["Kiểm tra chương 7", "07_thoat_nuoc_va_khong_thoat_nuoc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Thông số đất từ hồ sơ địa chất",
   "en": "Soil parameters from site investigation",
   "dir": "08_thong_so_dat_tu_ho_so_dia_chat",
   "lessons": [
    ["Đọc hồ sơ khảo sát và lập mặt cắt tính toán", "08_thong_so_dat_tu_ho_so_dia_chat/b1_doc_ho_so_khao_sat_va_lap_mat_ca.html"],
    ["Dung trọng và chỉ tiêu vật lý", "08_thong_so_dat_tu_ho_so_dia_chat/b2_dung_trong_va_chi_tieu_vat_ly.html"],
    ["Thí nghiệm cắt và nén ba trục UU, CU, CD", "08_thong_so_dat_tu_ho_so_dia_chat/b3_thi_nghiem_cat_va_nen_ba_truc_uu.html"],
    ["Mô đun từ thí nghiệm nén một trục", "08_thong_so_dat_tu_ho_so_dia_chat/b4_mo_dun_tu_thi_nghiem_nen_mot_tru.html"],
    ["Thông số cho Hardening Soil", "08_thong_so_dat_tu_ho_so_dia_chat/b5_thong_so_cho_hardening_soil.html"],
    ["Hệ số thấm và hệ số Poisson", "08_thong_so_dat_tu_ho_so_dia_chat/b6_he_so_tham_va_he_so_poisson.html"],
    ["Tương quan SPT và đánh giá độ tin cậy", "08_thong_so_dat_tu_ho_so_dia_chat/b7_tuong_quan_spt_va_danh_gia_do_ti.html"],
    ["Kiểm tra chương 8", "08_thong_so_dat_tu_ho_so_dia_chat/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Nước ngầm và ứng suất ban đầu",
   "en": "Groundwater and initial stresses",
   "dir": "09_nuoc_ngam_va_ung_suat_ban_dau",
   "lessons": [
    ["Mực nước tĩnh: đường phreatic", "09_nuoc_ngam_va_ung_suat_ban_dau/b1_muc_nuoc_tinh_duong_phreatic.html"],
    ["Dòng thấm ổn định quanh tường", "09_nuoc_ngam_va_ung_suat_ban_dau/b2_dong_tham_on_dinh_quanh_tuong.html"],
    ["Hạ mực nước ngầm trong hố đào", "09_nuoc_ngam_va_ung_suat_ban_dau/b3_ha_muc_nuoc_ngam_trong_ho_dao.html"],
    ["Ứng suất ban đầu bằng K0 procedure", "09_nuoc_ngam_va_ung_suat_ban_dau/b4_ung_suat_ban_dau_bang_k0_procedu.html"],
    ["Gravity loading và công trình có sẵn", "09_nuoc_ngam_va_ung_suat_ban_dau/b5_gravity_loading_va_cong_trinh_co.html"],
    ["Kiểm tra chương 9", "09_nuoc_ngam_va_ung_suat_ban_dau/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Tính toán theo giai đoạn",
   "en": "Staged construction calculations",
   "dir": "10_tinh_toan_theo_giai_doan",
   "lessons": [
    ["Phân tích dẻo và bước tải", "10_tinh_toan_theo_giai_doan/b1_phan_tich_deo_va_buoc_tai.html"],
    ["Khai báo các giai đoạn đào và chống", "10_tinh_toan_theo_giai_doan/b2_khai_bao_cac_giai_doan_dao_va_ch.html"],
    ["Phân tích cố kết", "10_tinh_toan_theo_giai_doan/b3_phan_tich_co_ket.html"],
    ["Hệ số an toàn bằng giảm c và φ", "10_tinh_toan_theo_giai_doan/b4_he_so_an_toan_bang_giam_c_va.html"],
    ["Xử lý lỗi: không hội tụ và đất bị phá hoại", "10_tinh_toan_theo_giai_doan/b5_xu_ly_loi_khong_hoi_tu_va_dat_bi.html"],
    ["Kiểm tra chương 10", "10_tinh_toan_theo_giai_doan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Đọc và kiểm tra kết quả",
   "en": "Reading and verifying results",
   "dir": "11_doc_va_kiem_tra_ket_qua",
   "lessons": [
    ["Chuyển vị tường, lún mặt đất và trồi đáy", "11_doc_va_kiem_tra_ket_qua/b1_chuyen_vi_tuong_lun_mat_dat_va_t.html"],
    ["Nội lực tường và biểu đồ bao", "11_doc_va_kiem_tra_ket_qua/b2_noi_luc_tuong_va_bieu_do_bao.html"],
    ["Lực thanh chống", "11_doc_va_kiem_tra_ket_qua/b3_luc_thanh_chong.html"],
    ["Từ mô men tường đến cốt thép", "11_doc_va_kiem_tra_ket_qua/b4_tu_mo_men_tuong_den_cot_thep.html"],
    ["Đối chiếu bằng tính tay", "11_doc_va_kiem_tra_ket_qua/b5_doi_chieu_bang_tinh_tay.html"],
    ["Kiểm tra chương 11", "11_doc_va_kiem_tra_ket_qua/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 12,
   "t": "Đồ án 1: tường vây, đào hở có hệ chống (Bottom-up)",
   "en": "Project 1: diaphragm wall, bottom-up",
   "dir": "12_do_an_1_tuong_vay_dao_ho_co_he_c",
   "lessons": [
    ["Số liệu và mặt cắt tính toán", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b1_so_lieu_va_mat_cat_tinh_toan.html"],
    ["Dựng hình học và gán vật liệu", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b2_dung_hinh_hoc_va_gan_vat_lieu.html"],
    ["Thanh chống, tải thi công và lưới", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b3_thanh_chong_tai_thi_cong_va_luoi.html"],
    ["Nước ngầm và ứng suất ban đầu", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b4_nuoc_ngam_va_ung_suat_ban_dau.html"],
    ["Khai báo các giai đoạn đào", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b5_khai_bao_cac_giai_doan_dao.html"],
    ["Kiểm tra ổn định từng giai đoạn", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b6_on_dinh_tung_giai_doan.html"],
    ["Đọc kết quả và viết thuyết minh", "12_do_an_1_tuong_vay_dao_ho_co_he_c/b7_doc_ket_qua_va_viet_thuyet_minh.html"],
    ["Kiểm tra chương 12", "12_do_an_1_tuong_vay_dao_ho_co_he_c/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 13,
   "t": "Đồ án 2: Semi-top-down và Top-down",
   "en": "Project 2: semi-top-down and top-down",
   "dir": "13_do_an_2_semi_top_down_va_top_dow",
   "lessons": [
    ["So sánh ba biện pháp thi công tầng hầm", "13_do_an_2_semi_top_down_va_top_dow/b1_so_sanh_ba_bien_phap_thi_cong_ta.html"],
    ["Số liệu: mặt bằng, hố khoan, chọn mặt cắt", "13_do_an_2_semi_top_down_va_top_dow/b2_so_lieu_mat_bang_ho_khoan_chon_m.html"],
    ["Thông số đất từ bảng thí nghiệm", "13_do_an_2_semi_top_down_va_top_dow/b3_thong_so_dat_tu_bang_thi_nghiem.html"],
    ["Sàn tầng hầm làm hệ chống", "13_do_an_2_semi_top_down_va_top_dow/b4_san_tang_ham_lam_he_chong.html"],
    ["Các giai đoạn thi công", "13_do_an_2_semi_top_down_va_top_dow/b5_cac_giai_doan_thi_cong.html"],
    ["Kết quả và so sánh với bottom-up", "13_do_an_2_semi_top_down_va_top_dow/b6_ket_qua_va_so_sanh_voi_bottom_up.html"],
    ["Kiểm tra chương 13", "13_do_an_2_semi_top_down_va_top_dow/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 14,
   "t": "Đồ án 3: cừ Larsen và cọc vây",
   "en": "Project 3: sheet piles and bored pile walls",
   "dir": "14_do_an_3_cu_larsen_va_coc_vay",
   "lessons": [
    ["Số liệu cừ SP-IV và mặt cắt hố", "14_do_an_3_cu_larsen_va_coc_vay/b1_so_lieu_cu_sp_iv_va_mat_cat_ho.html"],
    ["Chọn thông số lớp bùn sét và Rinter cho thép", "14_do_an_3_cu_larsen_va_coc_vay/b2_chon_thong_so_lop_bun_set_va_rin.html"],
    ["Dựng mô hình và khai báo giai đoạn", "14_do_an_3_cu_larsen_va_coc_vay/b3_dung_mo_hinh_va_khai_bao_giai_do.html"],
    ["Kiểm tra cừ, thanh chống và chiều sâu ngàm", "14_do_an_3_cu_larsen_va_coc_vay/b4_kiem_tra_cu_thanh_chong_va_chieu.html"],
    ["Biến thể: tường cọc khoan nhồi và hệ neo", "14_do_an_3_cu_larsen_va_coc_vay/b5_bien_the_tuong_coc_khoan_nhoi_va.html"],
    ["Kiểm tra chương 14", "14_do_an_3_cu_larsen_va_coc_vay/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 15,
   "t": "Ngoài hố đào: các bài toán khác",
   "en": "Beyond excavations",
   "dir": "15_ngoai_ho_dao_cac_bai_toan_khac",
   "lessons": [
    ["Móng nông: lún và sức chịu tải", "15_ngoai_ho_dao_cac_bai_toan_khac/b1_mong_nong_lun_va_suc_chiu_tai.html"],
    ["Nền đắp trên đất yếu", "15_ngoai_ho_dao_cac_bai_toan_khac/b2_nen_dap_tren_dat_yeu.html"],
    ["Ổn định mái dốc", "15_ngoai_ho_dao_cac_bai_toan_khac/b3_on_dinh_mai_doc.html"],
    ["Đường hầm", "15_ngoai_ho_dao_cac_bai_toan_khac/b4_duong_ham.html"],
    ["Giới thiệu bài toán động", "15_ngoai_ho_dao_cac_bai_toan_khac/b5_gioi_thieu_bai_toan_dong.html"],
    ["Kiểm tra chương 15", "15_ngoai_ho_dao_cac_bai_toan_khac/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
