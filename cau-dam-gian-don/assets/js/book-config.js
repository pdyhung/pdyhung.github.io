/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Thiết kế cầu dầm giản đơn",
 "brand": "🌉 Thiết kế cầu dầm giản đơn",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Tổng quan cầu dầm giản đơn",
   "en": "Overview of simply supported girder bridges",
   "dir": "01_tong_quan_cau_dam_gian_don",
   "lessons": [
    ["Các bộ phận của cầu dầm giản đơn", "01_tong_quan_cau_dam_gian_don/b1_cac_bo_phan_cua_cau_dam_gian_don.html"],
    ["Các loại dầm: I, T, Super-T, bản rỗng", "01_tong_quan_cau_dam_gian_don/b2_cac_loai_dam_i_t_super_t_ban_ron.html"],
    ["Vật liệu: bê tông, cốt thép thường, cáp dự ứng lực", "01_tong_quan_cau_dam_gian_don/b3_vat_lieu_be_tong_cot_thep_thuong.html"],
    ["Tiêu chuẩn TCVN 11823:2017 và trình tự thiết kế", "01_tong_quan_cau_dam_gian_don/b4_tieu_chuan_tcvn_11823_2017_va_tr.html"],
    ["Số liệu thiết kế và bố trí mặt cắt ngang cầu", "01_tong_quan_cau_dam_gian_don/b5_so_lieu_thiet_ke_va_bo_tri_mat_c.html"],
    ["Kiểm tra chương 1", "01_tong_quan_cau_dam_gian_don/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Tải trọng và tổ hợp tải trọng",
   "en": "Loads and load combinations",
   "dir": "02_tai_trong_va_to_hop_tai_trong",
   "lessons": [
    ["Tĩnh tải DC và DW", "02_tai_trong_va_to_hop_tai_trong/b1_tinh_tai_dc_va_dw.html"],
    ["Hoạt tải HL-93: xe tải, xe hai trục, tải trọng làn", "02_tai_trong_va_to_hop_tai_trong/b2_hoat_tai_hl_93_xe_tai_xe_hai_tru.html"],
    ["Lực xung kích, hệ số làn và tải trọng người đi bộ", "02_tai_trong_va_to_hop_tai_trong/b3_luc_xung_kich_he_so_lan_va_tai_t.html"],
    ["Đường ảnh hưởng và xếp tải bất lợi", "02_tai_trong_va_to_hop_tai_trong/b4_duong_anh_huong_va_xep_tai_bat_l.html"],
    ["Gió, nhiệt độ, co ngót và từ biến", "02_tai_trong_va_to_hop_tai_trong/b5_gio_nhiet_do_co_ngot_va_tu_bien.html"],
    ["Trạng thái giới hạn, hệ số tải trọng và hệ số η", "02_tai_trong_va_to_hop_tai_trong/b6_trang_thai_gioi_han_he_so_tai_tr.html"],
    ["Kiểm tra chương 2", "02_tai_trong_va_to_hop_tai_trong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Bản mặt cầu",
   "en": "Deck slab",
   "dir": "03_ban_mat_cau",
   "lessons": [
    ["Sơ đồ tính và dải bản tương đương", "03_ban_mat_cau/b1_so_do_tinh_va_dai_ban_tuong_duon.html"],
    ["Nội lực bản do tĩnh tải", "03_ban_mat_cau/b2_noi_luc_ban_do_tinh_tai.html"],
    ["Nội lực bản do bánh xe", "03_ban_mat_cau/b3_noi_luc_ban_do_banh_xe.html"],
    ["Bản hẫng và lực va vào lan can", "03_ban_mat_cau/b4_ban_hang_va_luc_va_vao_lan_can.html"],
    ["Thiết kế cốt thép chịu uốn của bản", "03_ban_mat_cau/b5_thiet_ke_cot_thep_chiu_uon_cua_b.html"],
    ["Kiểm tra nứt và cốt thép phân bố", "03_ban_mat_cau/b6_kiem_tra_nut_va_cot_thep_phan_bo.html"],
    ["Kiểm tra chương 3", "03_ban_mat_cau/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Nội lực dầm chủ",
   "en": "Girder force effects",
   "dir": "04_noi_luc_dam_chu",
   "lessons": [
    ["Đặc trưng hình học mặt cắt dầm và mặt cắt liên hợp", "04_noi_luc_dam_chu/b1_dac_trung_hinh_hoc_mat_cat_dam_v.html"],
    ["Bề rộng bản cánh hữu hiệu và hệ số quy đổi n", "04_noi_luc_dam_chu/b2_be_rong_ban_canh_huu_hieu_va_he.html"],
    ["Hệ số phân bố hoạt tải cho mô men", "04_noi_luc_dam_chu/b3_he_so_phan_bo_hoat_tai_cho_mo_me.html"],
    ["Hệ số phân bố cho lực cắt và dầm biên", "04_noi_luc_dam_chu/b4_he_so_phan_bo_cho_luc_cat_va_dam.html"],
    ["Nội lực tĩnh tải tại các mặt cắt", "04_noi_luc_dam_chu/b5_noi_luc_tinh_tai_tai_cac_mat_cat.html"],
    ["Bao nội lực hoạt tải và tổ hợp", "04_noi_luc_dam_chu/b6_bao_noi_luc_hoat_tai_va_to_hop.html"],
    ["Kiểm tra chương 4", "04_noi_luc_dam_chu/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Dầm dự ứng lực: cáp và mất mát",
   "en": "Prestressing and losses",
   "dir": "05_dam_du_ung_luc_cap_va_mat_mat",
   "lessons": [
    ["Kéo trước và kéo sau", "05_dam_du_ung_luc_cap_va_mat_mat/b1_keo_truoc_va_keo_sau.html"],
    ["Bố trí và tọa độ cáp dự ứng lực", "05_dam_du_ung_luc_cap_va_mat_mat/b2_bo_tri_va_toa_do_cap_du_ung_luc.html"],
    ["Mất mát do ma sát và tụt neo", "05_dam_du_ung_luc_cap_va_mat_mat/b3_mat_mat_do_ma_sat_va_tut_neo.html"],
    ["Mất mát do co ngắn đàn hồi", "05_dam_du_ung_luc_cap_va_mat_mat/b4_mat_mat_do_co_ngan_dan_hoi.html"],
    ["Mất mát theo thời gian: co ngót, từ biến, chùng", "05_dam_du_ung_luc_cap_va_mat_mat/b5_mat_mat_theo_thoi_gian_co_ngot_t.html"],
    ["Độ vồng và độ võng", "05_dam_du_ung_luc_cap_va_mat_mat/b6_do_vong_va_do_vong.html"],
    ["Kiểm tra chương 5", "05_dam_du_ung_luc_cap_va_mat_mat/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Kiểm toán dầm dự ứng lực",
   "en": "Checking prestressed girders",
   "dir": "06_kiem_toan_dam_du_ung_luc",
   "lessons": [
    ["Ứng suất giai đoạn truyền lực", "06_kiem_toan_dam_du_ung_luc/b1_ung_suat_giai_doan_truyen_luc.html"],
    ["Ứng suất giai đoạn sử dụng", "06_kiem_toan_dam_du_ung_luc/b2_ung_suat_giai_doan_su_dung.html"],
    ["Sức kháng uốn", "06_kiem_toan_dam_du_ung_luc/b3_suc_khang_uon.html"],
    ["Giới hạn cốt thép", "06_kiem_toan_dam_du_ung_luc/b4_gioi_han_cot_thep.html"],
    ["Sức kháng cắt", "06_kiem_toan_dam_du_ung_luc/b5_suc_khang_cat.html"],
    ["Cắt giao diện giữa bản và dầm", "06_kiem_toan_dam_du_ung_luc/b6_cat_giao_dien_giua_ban_va_dam.html"],
    ["Kiểm tra chương 6", "06_kiem_toan_dam_du_ung_luc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Kiểm toán mặt cắt bê tông cốt thép thường",
   "en": "Reinforced concrete sections",
   "dir": "07_kiem_toan_mat_cat_be_tong_cot_th",
   "lessons": [
    ["Mặt cắt chịu uốn", "07_kiem_toan_mat_cat_be_tong_cot_th/b1_mat_cat_chiu_uon.html"],
    ["Kiểm tra nứt theo phân bố cốt thép", "07_kiem_toan_mat_cat_be_tong_cot_th/b2_kiem_tra_nut_theo_phan_bo_cot_th.html"],
    ["Cấu kiện chịu nén lệch tâm và biểu đồ tương tác", "07_kiem_toan_mat_cat_be_tong_cot_th/b3_cau_kien_chiu_nen_lech_tam_va_bi.html"],
    ["Cấu kiện chịu nén lệch tâm hai phương", "07_kiem_toan_mat_cat_be_tong_cot_th/b4_cau_kien_chiu_nen_lech_tam_hai_p.html"],
    ["Sức kháng cắt cấu kiện bê tông cốt thép", "07_kiem_toan_mat_cat_be_tong_cot_th/b5_suc_khang_cat_cau_kien_be_tong_c.html"],
    ["Kiểm tra chương 7", "07_kiem_toan_mat_cat_be_tong_cot_th/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Mố cầu",
   "en": "Abutments",
   "dir": "08_mo_cau",
   "lessons": [
    ["Cấu tạo mố chữ U và mố vùi", "08_mo_cau/b1_cau_tao_mo_chu_u_va_mo_vui.html"],
    ["Áp lực đất lên mố", "08_mo_cau/b2_ap_luc_dat_len_mo.html"],
    ["Các tải trọng tác dụng lên mố", "08_mo_cau/b3_cac_tai_trong_tac_dung_len_mo.html"],
    ["Tổ hợp và nội lực tại các mặt cắt mố", "08_mo_cau/b4_to_hop_va_noi_luc_tai_cac_mat_ca.html"],
    ["Kiểm toán tường thân và tường cánh", "08_mo_cau/b5_kiem_toan_tuong_than_va_tuong_ca.html"],
    ["Bệ mố", "08_mo_cau/b6_be_mo.html"],
    ["Kiểm tra chương 8", "08_mo_cau/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Trụ cầu",
   "en": "Piers",
   "dir": "09_tru_cau",
   "lessons": [
    ["Cấu tạo trụ đặc và trụ khung", "09_tru_cau/b1_cau_tao_tru_dac_va_tru_khung.html"],
    ["Tải trọng gió và áp lực nước", "09_tru_cau/b2_tai_trong_gio_va_ap_luc_nuoc.html"],
    ["Va tàu và va xe", "09_tru_cau/b3_va_tau_va_va_xe.html"],
    ["Tải trọng động đất", "09_tru_cau/b4_tai_trong_dong_dat.html"],
    ["Kiểm toán xà mũ", "09_tru_cau/b5_kiem_toan_xa_mu.html"],
    ["Kiểm toán thân trụ", "09_tru_cau/b6_kiem_toan_than_tru.html"],
    ["Kiểm tra chương 9", "09_tru_cau/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Móng cọc",
   "en": "Pile foundations",
   "dir": "10_mong_coc",
   "lessons": [
    ["Các loại cọc và cấu tạo móng cọc", "10_mong_coc/b1_cac_loai_coc_va_cau_tao_mong_coc.html"],
    ["Sức kháng cọc đóng", "10_mong_coc/b2_suc_khang_coc_dong.html"],
    ["Sức kháng cọc khoan nhồi", "10_mong_coc/b3_suc_khang_coc_khoan_nhoi.html"],
    ["Phân phối tải trọng lên các cọc", "10_mong_coc/b4_phan_phoi_tai_trong_len_cac_coc.html"],
    ["Kiểm toán cốt thép cọc khoan nhồi", "10_mong_coc/b5_kiem_toan_cot_thep_coc_khoan_nho.html"],
    ["Kiểm toán bệ cọc", "10_mong_coc/b6_kiem_toan_be_coc.html"],
    ["Kiểm tra chương 10", "10_mong_coc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Đồ án mẫu: cầu dầm I33 m",
   "en": "Worked design: 33 m I-girder bridge",
   "dir": "11_do_an_mau_cau_dam_i33_m",
   "lessons": [
    ["Số liệu và bố trí chung", "11_do_an_mau_cau_dam_i33_m/b1_so_lieu_va_bo_tri_chung.html"],
    ["Thiết kế bản mặt cầu", "11_do_an_mau_cau_dam_i33_m/b2_thiet_ke_ban_mat_cau.html"],
    ["Thiết kế dầm chủ", "11_do_an_mau_cau_dam_i33_m/b3_thiet_ke_dam_chu.html"],
    ["Thiết kế mố", "11_do_an_mau_cau_dam_i33_m/b4_thiet_ke_mo.html"],
    ["Thiết kế trụ và móng cọc", "11_do_an_mau_cau_dam_i33_m/b5_thiet_ke_tru_va_mong_coc.html"],
    ["Kiểm tra chương 11", "11_do_an_mau_cau_dam_i33_m/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
