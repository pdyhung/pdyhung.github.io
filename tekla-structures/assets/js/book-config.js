/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Tekla Structures thực hành — Kết cấu thép",
 "brand": "🏗️ Tekla Structures thực hành — Kết cấu thép",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Làm quen Tekla Structures",
   "en": "Getting started with Tekla Structures",
   "dir": "01_lam_quen_tekla_structures",
   "lessons": [
    ["Mô hình BIM kết cấu thép và quy trình làm việc", "01_lam_quen_tekla_structures/b1_mo_hinh_bim_ket_cau_thep_va_quy.html"],
    ["Tạo mô hình, môi trường và thư mục mô hình", "01_lam_quen_tekla_structures/b2_tao_mo_hinh_moi_truong_va_thu_mu.html"],
    ["Giao diện và điều hướng khung nhìn", "01_lam_quen_tekla_structures/b3_giao_dien_va_dieu_huong_khung_nh.html"],
    ["Lệnh tắt và tùy biến bàn phím", "01_lam_quen_tekla_structures/b4_lenh_tat_va_tuy_bien_ban_phim.html"],
    ["Quy ước đặt tên cấu kiện", "01_lam_quen_tekla_structures/b5_quy_uoc_dat_ten_cau_kien.html"],
    ["Kiểm tra chương 1", "01_lam_quen_tekla_structures/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Lưới trục, khung nhìn và mặt phẳng làm việc",
   "en": "Grids, views & work planes",
   "dir": "02_luoi_truc_khung_nhin_va_mat_phan",
   "lessons": [
    ["Hộp thoại Grid: tọa độ, nhãn, độ vươn", "02_luoi_truc_khung_nhin_va_mat_phan/b1_hop_thoai_grid_toa_do_nhan_do_vu.html"],
    ["Sửa lưới trục và đo khoảng cách", "02_luoi_truc_khung_nhin_va_mat_phan/b2_sua_luoi_truc_va_do_khoang_cach.html"],
    ["Tạo và quản lý khung nhìn", "02_luoi_truc_khung_nhin_va_mat_phan/b3_tao_va_quan_ly_khung_nhin.html"],
    ["Mặt phẳng làm việc và bắt điểm", "02_luoi_truc_khung_nhin_va_mat_phan/b4_mat_phang_lam_viec_va_bat_diem.html"],
    ["Chèn bản vẽ CAD làm nền (Reference model)", "02_luoi_truc_khung_nhin_va_mat_phan/b5_chen_ban_ve_cad_lam_nen_referenc.html"],
    ["Kiểm tra chương 2", "02_luoi_truc_khung_nhin_va_mat_phan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Dựng cột và dầm thép",
   "en": "Steel columns & beams",
   "dir": "03_dung_cot_va_dam_thep",
   "lessons": [
    ["Thuộc tính cột: profile, vật liệu, đánh số", "03_dung_cot_va_dam_thep/b1_thuoc_tinh_cot_profile_vat_lieu.html"],
    ["Vị trí cấu kiện: Position, Rotation, Depth", "03_dung_cot_va_dam_thep/b2_vi_tri_cau_kien_position_rotatio.html"],
    ["Dựng dầm chính và dầm phụ", "03_dung_cot_va_dam_thep/b3_dung_dam_chinh_va_dam_phu.html"],
    ["Copy, Move và các lệnh Special", "03_dung_cot_va_dam_thep/b4_copy_move_va_cac_lenh_special.html"],
    ["Sửa hàng loạt, cắt và nối dầm (Split, Combine)", "03_dung_cot_va_dam_thep/b5_sua_hang_loat_cat_va_noi_dam_spl.html"],
    ["Kiểm tra chương 3", "03_dung_cot_va_dam_thep/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Liên kết bằng Component catalog",
   "en": "Connections with the component catalog",
   "dir": "04_lien_ket_bang_component_catalog",
   "lessons": [
    ["Component catalog: tìm, chèn, lưu thuộc tính", "04_lien_ket_bang_component_catalog/b1_component_catalog_tim_chen_luu_t.html"],
    ["Chân cột: Base plate 1042 và bu lông neo", "04_lien_ket_bang_component_catalog/b2_chan_cot_base_plate_1042_va_bu_l.html"],
    ["Dầm vào cánh cột: End plate 144", "04_lien_ket_bang_component_catalog/b3_dam_vao_canh_cot_end_plate_144.html"],
    ["Dầm vào bụng cột 187 và dầm vào dầm 185", "04_lien_ket_bang_component_catalog/b4_dam_vao_bung_cot_187_va_dam_vao.html"],
    ["Sao chép và chỉnh liên kết hàng loạt", "04_lien_ket_bang_component_catalog/b5_sao_chep_va_chinh_lien_ket_hang.html"],
    ["Kiểm tra chương 4", "04_lien_ket_bang_component_catalog/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Chi tiết thủ công và kiểm tra mô hình",
   "en": "Manual detailing & model checking",
   "dir": "05_chi_tiet_thu_cong_va_kiem_tra_mo",
   "lessons": [
    ["Bản thép (Contour plate) và bản mã thủ công", "05_chi_tiet_thu_cong_va_kiem_tra_mo/b1_ban_thep_contour_plate_va_ban_ma.html"],
    ["Bu lông và đường hàn thủ công", "05_chi_tiet_thu_cong_va_kiem_tra_mo/b2_bu_long_va_duong_han_thu_cong.html"],
    ["Cắt cấu kiện: Line cut, Polygon cut, Part cut, Fitting", "05_chi_tiet_thu_cong_va_kiem_tra_mo/b3_cat_cau_kien_line_cut_polygon_cu.html"],
    ["Kiểm tra va chạm (Clash check)", "05_chi_tiet_thu_cong_va_kiem_tra_mo/b4_va_cham_clash_check.html"],
    ["Bộ lọc chọn, bộ lọc hiển thị và nhóm đối tượng", "05_chi_tiet_thu_cong_va_kiem_tra_mo/b5_bo_loc_chon_bo_loc_hien_thi_va_n.html"],
    ["Kiểm tra chương 5", "05_chi_tiet_thu_cong_va_kiem_tra_mo/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Nhà thép tổ hợp nhà công nghiệp",
   "en": "Built-up steel industrial building",
   "dir": "06_nha_thep_to_hop_nha_cong_nghiep",
   "lessons": [
    ["Đọc hồ sơ và lập kế hoạch dựng hình nhà xưởng", "06_nha_thep_to_hop_nha_cong_nghiep/b1_doc_ho_so_va_lap_ke_hoach_dung_h.html"],
    ["Cột và kèo tiết diện thay đổi", "06_nha_thep_to_hop_nha_cong_nghiep/b2_cot_va_keo_tiet_dien_thay_doi.html"],
    ["Chân cột 1068 và bu lông neo nhà xưởng", "06_nha_thep_to_hop_nha_cong_nghiep/b3_chan_cot_1068_va_bu_long_neo_nha.html"],
    ["Liên kết nách khung 93 và đỉnh kèo 200", "06_nha_thep_to_hop_nha_cong_nghiep/b4_lien_ket_nach_khung_93_va_dinh_k.html"],
    ["Xà gồ, giằng và thanh chống", "06_nha_thep_to_hop_nha_cong_nghiep/b5_xa_go_giang_va_thanh_chong.html"],
    ["Sàn thao tác, giằng và Custom component", "06_nha_thep_to_hop_nha_cong_nghiep/b6_san_thao_tac_giang_va_custom_component.html"],
    ["Kiểm tra chương 6", "06_nha_thep_to_hop_nha_cong_nghiep/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Đánh số và báo cáo khối lượng",
   "en": "Numbering & reports",
   "dir": "07_danh_so_va_bao_cao_khoi_luong",
   "lessons": [
    ["Part, Assembly và tiền tố đánh số", "07_danh_so_va_bao_cao_khoi_luong/b1_part_assembly_va_tien_to_danh_so.html"],
    ["Numbering: thiết lập, thực hiện và sửa lỗi", "07_danh_so_va_bao_cao_khoi_luong/b2_numbering_thiet_lap_thuc_hien_va.html"],
    ["Report: danh sách cấu kiện và vật tư", "07_danh_so_va_bao_cao_khoi_luong/b3_report_danh_sach_cau_kien_va_vat.html"],
    ["Khối lượng thép và diện tích sơn", "07_danh_so_va_bao_cao_khoi_luong/b4_khoi_luong_thep_va_dien_tich_son.html"],
    ["Kiểm tra chương 7", "07_danh_so_va_bao_cao_khoi_luong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Bản vẽ bố trí chung (GA)",
   "en": "General arrangement drawings",
   "dir": "08_ban_ve_bo_tri_chung_ga",
   "lessons": [
    ["Các loại bản vẽ và Drawing list", "08_ban_ve_bo_tri_chung_ga/b1_cac_loai_ban_ve_va_drawing_list.html"],
    ["Khung tên bằng Template Editor", "08_ban_ve_bo_tri_chung_ga/b2_khung_ten_bang_template_editor.html"],
    ["Layout: khổ giấy và gắn khung tên", "08_ban_ve_bo_tri_chung_ga/b3_layout_kho_giay_va_gan_khung_ten.html"],
    ["Tạo bản vẽ GA, mặt cắt và chi tiết", "08_ban_ve_bo_tri_chung_ga/b4_tao_ban_ve_ga_mat_cat_va_chi_tie.html"],
    ["Kích thước, ghi chú và hiển thị trong GA", "08_ban_ve_bo_tri_chung_ga/b5_kich_thuoc_ghi_chu_va_hien_thi_t.html"],
    ["Tạo nhiều bản vẽ, in PDF và xuất DWG", "08_ban_ve_bo_tri_chung_ga/b6_tao_nhieu_ban_ve_in_pdf_va_xuat.html"],
    ["Kiểm tra chương 8", "08_ban_ve_bo_tri_chung_ga/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Bản vẽ chế tạo (Shop drawing)",
   "en": "Fabrication (shop) drawings",
   "dir": "09_ban_ve_che_tao_shop_drawing",
   "lessons": [
    ["Assembly drawing và thuộc tính bản vẽ", "09_ban_ve_che_tao_shop_drawing/b1_assembly_drawing_va_thuoc_tinh_b.html"],
    ["Part mark, Bolt mark và đối tượng", "09_ban_ve_che_tao_shop_drawing/b2_part_mark_bolt_mark_va_doi_tuong.html"],
    ["Kích thước kiểu Việt Nam và mặt cắt", "09_ban_ve_che_tao_shop_drawing/b3_kich_thuoc_kieu_viet_nam_va_mat.html"],
    ["Single part drawing và Multi drawing", "09_ban_ve_che_tao_shop_drawing/b4_single_part_drawing_va_multi_dra.html"],
    ["Clone và cập nhật bản vẽ khi mô hình thay đổi", "09_ban_ve_che_tao_shop_drawing/b5_clone_va_cap_nhat_ban_ve_khi_mo.html"],
    ["Kiểm tra chương 9", "09_ban_ve_che_tao_shop_drawing/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Lệnh tắt, tiết diện và công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
