/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "SketchUp dựng hình thực hành",
 "brand": "🏠 SketchUp dựng hình thực hành",
 "homeUrl": "https://pdyhung.github.io/",
 "homeLabel": "Trang chủ",
 "practiceNote": "Chọn đáp án hoặc nhập số rồi bấm kiểm tra. Số thập phân dùng dấu phẩy hoặc dấu chấm đều được.",
 "toc": [
  {
   "n": 1,
   "t": "Làm quen SketchUp",
   "en": "Getting started",
   "dir": "01_lam_quen_sketchup",
   "lessons": [
    ["SketchUp trong quy trình thiết kế", "01_lam_quen_sketchup/b1_sketchup_trong_quy_trinh_thiet_k.html"],
    ["Giao diện, chuột và khay Default Tray", "01_lam_quen_sketchup/b2_giao_dien_chuot_va_khay_default.html"],
    ["Góc nhìn, zoom và chiếu song song", "01_lam_quen_sketchup/b3_goc_nhin_zoom_va_chieu_song_song.html"],
    ["Đơn vị, kích thước và ghi chú", "01_lam_quen_sketchup/b4_don_vi_kich_thuoc_va_ghi_chu.html"],
    ["Phím tắt và plugin của khóa học", "01_lam_quen_sketchup/b5_phim_tat_va_plugin_cua_khoa_hoc.html"],
    ["Entity Info, bóng đổ và vị trí địa lý", "01_lam_quen_sketchup/b6_entity_info_bong_do_va_vi_tri_di.html"],
    ["Kiểm tra chương 1", "01_lam_quen_sketchup/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Vẽ và dựng khối cơ bản",
   "en": "Drawing and basic modeling",
   "dir": "02_ve_va_dung_khoi_co_ban",
   "lessons": [
    ["Rectangle, Line và ô nhập số", "02_ve_va_dung_khoi_co_ban/b1_rectangle_line_va_o_nhap_so.html"],
    ["Push/Pull: kéo, đẩy, cộng khối", "02_ve_va_dung_khoi_co_ban/b2_push_pull_keo_day_cong_khoi.html"],
    ["Bắt điểm, khóa trục và mặt trái, mặt phải", "02_ve_va_dung_khoi_co_ban/b3_bat_diem_khoa_truc_va_mat_trai_m.html"],
    ["Chọn đối tượng nhanh và đúng", "02_ve_va_dung_khoi_co_ban/b4_chon_doi_tuong_nhanh_va_dung.html"],
    ["Move, sao chép và nhân mảng", "02_ve_va_dung_khoi_co_ban/b5_move_sao_chep_va_nhan_mang.html"],
    ["Thực hành: hàng rào và dựng lại ngôi nhà", "02_ve_va_dung_khoi_co_ban/b6_thuc_hanh_hang_rao_va_dung_lai_n.html"],
    ["Kiểm tra chương 2", "02_ve_va_dung_khoi_co_ban/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Group và Component",
   "en": "Groups and components",
   "dir": "03_group_va_component",
   "lessons": [
    ["Group, Component và Make Unique", "03_group_va_component/b1_group_component_va_make_unique.html"],
    ["Ba nguyên tắc tạo component", "03_group_va_component/b2_ba_nguyen_tac_tao_component.html"],
    ["Thực hành: dựng bộ cửa đi", "03_group_va_component/b3_thuc_hanh_dung_bo_cua_di.html"],
    ["Lỗi khi tạo component, Lock, Save As, Reload", "03_group_va_component/b4_loi_khi_tao_component_lock_save.html"],
    ["Trục địa phương và Always face camera", "03_group_va_component/b5_truc_dia_phuong_va_always_face_c.html"],
    ["Kiểm tra chương 3", "03_group_va_component/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Quản lý mô hình",
   "en": "Managing the model",
   "dir": "04_quan_ly_mo_hinh",
   "lessons": [
    ["Năm lệnh ẩn và hiện đối tượng", "04_quan_ly_mo_hinh/b1_nam_lenh_an_va_hien_doi_tuong.html"],
    ["Cô lập và tách đối tượng phức tạp", "04_quan_ly_mo_hinh/b2_co_lap_va_tach_doi_tuong_phuc_ta.html"],
    ["Chọn hàng loạt với Selection Toys", "04_quan_ly_mo_hinh/b3_chon_hang_loat_voi_selection_toy.html"],
    ["Mô hình nặng, nhẹ: số mặt và dung lượng", "04_quan_ly_mo_hinh/b4_mo_hinh_nang_nhe_so_mat_va_dung.html"],
    ["Layer và cách làm nhẹ bản vẽ", "04_quan_ly_mo_hinh/b5_layer_va_cach_lam_nhe_ban_ve.html"],
    ["Kiểm tra chương 4", "04_quan_ly_mo_hinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Cung tròn, Rotate và Follow Me",
   "en": "Curves, rotation and Follow Me",
   "dir": "05_cung_tron_rotate_va_follow_me",
   "lessons": [
    ["Cung tròn, đường tròn và số đoạn", "05_cung_tron_rotate_va_follow_me/b1_cung_tron_duong_tron_va_so_doan.html"],
    ["Rotate, mảng tròn và công trình xiên", "05_cung_tron_rotate_va_follow_me/b2_rotate_mang_tron_va_cong_trinh_x.html"],
    ["Follow Me: phào chỉ và len chân tường", "05_cung_tron_rotate_va_follow_me/b3_follow_me_phao_chi_va_len_chan_t.html"],
    ["Phào vòm, hình cầu và khối tròn xoay", "05_cung_tron_rotate_va_follow_me/b4_phao_vom_hinh_cau_va_khoi_tron_x.html"],
    ["Kiểm tra chương 5", "05_cung_tron_rotate_va_follow_me/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Dựng hình từ bản CAD",
   "en": "From CAD to SketchUp",
   "dir": "06_dung_hinh_tu_ban_cad",
   "lessons": [
    ["Đọc và lọc bản CAD", "06_dung_hinh_tu_ban_cad/b1_doc_va_loc_ban_cad.html"],
    ["Import, vá điểm hở và phủ mặt", "06_dung_hinh_tu_ban_cad/b2_import_va_diem_ho_va_phu_mat.html"],
    ["Dựng mặt đứng, mặt cắt quanh mặt bằng", "06_dung_hinh_tu_ban_cad/b3_dung_mat_dung_mat_cat_quanh_mat.html"],
    ["Dựng tường, cửa sổ và cửa đi", "06_dung_hinh_tu_ban_cad/b4_dung_tuong_cua_so_va_cua_di.html"],
    ["Bệ nhà, trần và chồng tầng", "06_dung_hinh_tu_ban_cad/b5_be_nha_tran_va_chong_tang.html"],
    ["Kiểm tra chương 6", "06_dung_hinh_tu_ban_cad/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Style, giao khối và hợp khối",
   "en": "Styles, Solid Tools and Intersect",
   "dir": "07_style_giao_khoi_va_hop_khoi",
   "lessons": [
    ["Bảng Styles và nét hiển thị", "07_style_giao_khoi_va_hop_khoi/b1_bang_styles_va_net_hien_thi.html"],
    ["X-ray, đơn sắc và kiểm tra mặt", "07_style_giao_khoi_va_hop_khoi/b2_x_ray_don_sac_va_kiem_tra_mat.html"],
    ["Ghép công trình vào ảnh hiện trạng", "07_style_giao_khoi_va_hop_khoi/b3_ghep_cong_trinh_vao_anh_hien_tra.html"],
    ["Solid Tools: cộng, trừ, cắt khối", "07_style_giao_khoi_va_hop_khoi/b4_solid_tools_cong_tru_cat_khoi.html"],
    ["Intersect Faces và bo góc", "07_style_giao_khoi_va_hop_khoi/b5_intersect_faces_va_bo_goc.html"],
    ["Thực hành: bàn trà khoét cong", "07_style_giao_khoi_va_hop_khoi/b6_thuc_hanh_ban_tra_khoet_cong.html"],
    ["Kiểm tra chương 7", "07_style_giao_khoi_va_hop_khoi/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Mái, địa hình và mặt cắt",
   "en": "Roofs, terrain and sections",
   "dir": "08_mai_dia_hinh_va_mat_cat",
   "lessons": [
    ["Dựng mái dốc và giao mái", "08_mai_dia_hinh_va_mat_cat/b1_dung_mai_doc_va_giao_mai.html"],
    ["Curviloft: mặt cong từ đường biên", "08_mai_dia_hinh_va_mat_cat/b2_curviloft_mat_cong_tu_duong_bien.html"],
    ["Sandbox: tạo địa hình", "08_mai_dia_hinh_va_mat_cat/b3_sandbox_tao_dia_hinh.html"],
    ["Đường trên đồi và mặt taluy", "08_mai_dia_hinh_va_mat_cat/b4_duong_tren_doi_va_mat_taluy.html"],
    ["Round Corner cho đồ nội thất", "08_mai_dia_hinh_va_mat_cat/b5_round_corner_cho_do_noi_that.html"],
    ["Section Plane: mặt cắt sống", "08_mai_dia_hinh_va_mat_cat/b6_section_plane_mat_cat_song.html"],
    ["Kiểm tra chương 8", "08_mai_dia_hinh_va_mat_cat/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Scale, cầu thang và plugin",
   "en": "Scale, stairs and plugins",
   "dir": "09_scale_cau_thang_va_plugin",
   "lessons": [
    ["Scale: phóng, ép và lấy đối xứng", "09_scale_cau_thang_va_plugin/b1_scale_phong_ep_va_lay_doi_xung.html"],
    ["Tape Measure: đo và đổi tỉ lệ mô hình", "09_scale_cau_thang_va_plugin/b2_tape_measure_do_va_doi_ti_le_mo.html"],
    ["Cầu thang: kiến thức và đề bài", "09_scale_cau_thang_va_plugin/b3_cau_thang_kien_thuc_va_de_bai.html"],
    ["Dựng cầu thang hai vế", "09_scale_cau_thang_va_plugin/b4_dung_cau_thang_hai_ve.html"],
    ["FredoScale và thang đáy lượn", "09_scale_cau_thang_va_plugin/b5_fredoscale_va_thang_day_luon.html"],
    ["JointPushPull, 1001bit và JHS PowerBar", "09_scale_cau_thang_va_plugin/b6_jointpushpull_1001bit_va_jhs_pow.html"],
    ["Đường cong, Mirror và Align", "09_scale_cau_thang_va_plugin/b7_duong_cong_mirror_va_align.html"],
    ["Kiểm tra chương 9", "09_scale_cau_thang_va_plugin/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Đồ án tổng hợp",
   "en": "Projects",
   "dir": "10_do_an_tong_hop",
   "lessons": [
    ["Đồ án 1: nhà phố hai mặt tiền từ CAD", "10_do_an_tong_hop/b1_do_an_1_nha_pho_hai_mat_tien_tu.html"],
    ["Đồ án 2: biệt thự mái dốc nhiều phào", "10_do_an_tong_hop/b2_do_an_2_biet_thu_mai_doc_nhieu_p.html"],
    ["Danh sách kiểm tra trước khi bàn giao", "10_do_an_tong_hop/b3_danh_sach_kiem_tra_truoc_khi_ban.html"],
    ["Kiểm tra chương 10", "10_do_an_tong_hop/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Phím tắt và công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
