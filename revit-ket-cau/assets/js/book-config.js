/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Revit Kết cấu thực hành",
 "brand": "🏗️ Revit Kết cấu thực hành",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Tổng quan BIM và Revit",
   "en": "BIM & Revit overview",
   "dir": "01_tong_quan_bim_va_revit",
   "lessons": [
    ["BIM, LOD và quy trình làm việc", "01_tong_quan_bim_va_revit/b1_bim_lod_va_quy_trinh_lam_viec.html"],
    ["Giao diện Revit và điều hướng khung nhìn", "01_tong_quan_bim_va_revit/b2_giao_dien_revit_va_dieu_huong_kh.html"],
    ["Thiết lập đường dẫn, mẫu dự án và thư viện", "01_tong_quan_bim_va_revit/b3_thiet_lap_duong_dan_mau_du_an_va.html"],
    ["Đơn vị, thông tin dự án và lưu tệp", "01_tong_quan_bim_va_revit/b4_don_vi_thong_tin_du_an_va_luu_te.html"],
    ["Các loại đối tượng: Category, Family, Type, Instance", "01_tong_quan_bim_va_revit/b5_cac_loai_doi_tuong_category_fami.html"],
    ["Kiểm tra chương 1", "01_tong_quan_bim_va_revit/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Lưới trục, cao độ và cấu kiện bê tông",
   "en": "Grids, levels & concrete members",
   "dir": "02_luoi_truc_cao_do_va_cau_kien_be",
   "lessons": [
    ["Cao độ (Level)", "02_luoi_truc_cao_do_va_cau_kien_be/b1_cao_do_level.html"],
    ["Lưới trục (Grid)", "02_luoi_truc_cao_do_va_cau_kien_be/b2_luoi_truc_grid.html"],
    ["Cột kết cấu", "02_luoi_truc_cao_do_va_cau_kien_be/b3_cot_ket_cau.html"],
    ["Dầm kết cấu", "02_luoi_truc_cao_do_va_cau_kien_be/b4_dam_ket_cau.html"],
    ["Sàn kết cấu", "02_luoi_truc_cao_do_va_cau_kien_be/b5_san_ket_cau.html"],
    ["Móng đơn, móng băng và đài cọc", "02_luoi_truc_cao_do_va_cau_kien_be/b6_mong_don_mong_bang_va_dai_coc.html"],
    ["Kiểm tra chương 2", "02_luoi_truc_cao_do_va_cau_kien_be/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Hiệu chỉnh và quản lý mô hình",
   "en": "Modify & model management",
   "dir": "03_hieu_chinh_va_quan_ly_mo_hinh",
   "lessons": [
    ["Chọn đối tượng và bộ lọc Filter", "03_hieu_chinh_va_quan_ly_mo_hinh/b1_chon_doi_tuong_va_bo_loc_filter.html"],
    ["Lệnh hiệu chỉnh: Move, Copy, Array, Align, Trim", "03_hieu_chinh_va_quan_ly_mo_hinh/b2_lenh_hieu_chinh_move_copy_array.html"],
    ["Vật liệu và gán vật liệu", "03_hieu_chinh_va_quan_ly_mo_hinh/b3_vat_lieu_va_gan_vat_lieu.html"],
    ["Lệnh tắt và quản lý hiển thị (VV/VG)", "03_hieu_chinh_va_quan_ly_mo_hinh/b4_lenh_tat_va_quan_ly_hien_thi_vv.html"],
    ["Dầm nghiêng, đục khoét và lỗ mở sàn", "03_hieu_chinh_va_quan_ly_mo_hinh/b5_dam_nghieng_duc_khoet_va_lo_mo_s.html"],
    ["Vách thang máy, vách giật cấp, sàn nghiêng", "03_hieu_chinh_va_quan_ly_mo_hinh/b6_vach_thang_may_vach_giat_cap_san.html"],
    ["Kiểm tra chương 3", "03_hieu_chinh_va_quan_ly_mo_hinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Thể hiện mặt bằng kết cấu",
   "en": "Structural plan documentation",
   "dir": "04_the_hien_mat_bang_ket_cau",
   "lessons": [
    ["Tạo khung nhìn, View Range và Crop", "04_the_hien_mat_bang_ket_cau/b1_tao_khung_nhin_view_range_va_cro.html"],
    ["Ghi chú dầm, cột, sàn và cao độ", "04_the_hien_mat_bang_ket_cau/b2_ghi_chu_dam_cot_san_va_cao_do.html"],
    ["Thể hiện lỗ mở và hatch sàn", "04_the_hien_mat_bang_ket_cau/b3_the_hien_lo_mo_va_hatch_san.html"],
    ["Ghi kích thước và ký hiệu trục, cao độ", "04_the_hien_mat_bang_ket_cau/b4_ghi_kich_thuoc_va_ky_hieu_truc_c.html"],
    ["Quản lý đường nét và Object Styles", "04_the_hien_mat_bang_ket_cau/b5_quan_ly_duong_net_va_object_styl.html"],
    ["Parameter và tổ chức Project Browser", "04_the_hien_mat_bang_ket_cau/b6_parameter_va_to_chuc_project_bro.html"],
    ["Kiểm tra chương 4", "04_the_hien_mat_bang_ket_cau/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Family trong Revit",
   "en": "Revit families",
   "dir": "05_family_trong_revit",
   "lessons": [
    ["Các kiểu Family và tệp mẫu", "05_family_trong_revit/b1_cac_kieu_family_va_tep_mau.html"],
    ["Công cụ tạo khối: Extrusion, Blend, Revolve, Sweep, Void", "05_family_trong_revit/b2_cong_cu_tao_khoi_extrusion_blend.html"],
    ["Family móng đơn có tham số", "05_family_trong_revit/b3_family_mong_don_co_tham_so.html"],
    ["Family dầm móng băng và đài cọc", "05_family_trong_revit/b4_family_dam_mong_bang_va_dai_coc.html"],
    ["Family cột thay đổi tiết diện", "05_family_trong_revit/b5_family_cot_thay_doi_tiet_dien.html"],
    ["Family cầu thang và Family 2D", "05_family_trong_revit/b6_family_cau_thang_va_family_2d.html"],
    ["Kiểm tra chương 5", "05_family_trong_revit/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Cốt thép dầm và cột",
   "en": "Beam & column reinforcement",
   "dir": "06_cot_thep_dam_va_cot",
   "lessons": [
    ["Lớp bê tông bảo vệ", "06_cot_thep_dam_va_cot/b1_lop_be_tong_bao_ve.html"],
    ["Thuộc tính cốt thép: Bar Type, Shape, Hook", "06_cot_thep_dam_va_cot/b2_thuoc_tinh_cot_thep_bar_type_sha.html"],
    ["Triển khai thép dầm", "06_cot_thep_dam_va_cot/b3_trien_khai_thep_dam.html"],
    ["Ghi chú thép và Multi-Rebar Annotation", "06_cot_thep_dam_va_cot/b4_ghi_chu_thep_va_multi_rebar_anno.html"],
    ["Triển khai thép cột", "06_cot_thep_dam_va_cot/b5_trien_khai_thep_cot.html"],
    ["Kiểm tra chương 6", "06_cot_thep_dam_va_cot/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Cốt thép móng, sàn và cầu thang",
   "en": "Foundation, slab & stair rebar",
   "dir": "07_cot_thep_mong_san_va_cau_thang",
   "lessons": [
    ["Thép đài móng và Callout View", "07_cot_thep_mong_san_va_cau_thang/b1_thep_dai_mong_va_callout_view.html"],
    ["Thép sàn: Area và Path Reinforcement", "07_cot_thep_mong_san_va_cau_thang/b2_thep_san_area_va_path_reinforcem.html"],
    ["Bản vẽ thép sàn lớp trên, lớp dưới", "07_cot_thep_mong_san_va_cau_thang/b3_ban_ve_thep_san_lop_tren_lop_duo.html"],
    ["Thép cầu thang", "07_cot_thep_mong_san_va_cau_thang/b4_thep_cau_thang.html"],
    ["Công cụ đặt thép nhanh", "07_cot_thep_mong_san_va_cau_thang/b5_cong_cu_dat_thep_nhanh.html"],
    ["Kiểm tra chương 7", "07_cot_thep_mong_san_va_cau_thang/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Thống kê, bản vẽ và làm việc nhóm",
   "en": "Schedules, sheets & worksharing",
   "dir": "08_thong_ke_ban_ve_va_lam_viec_nhom",
   "lessons": [
    ["Thống kê khối lượng bê tông", "08_thong_ke_ban_ve_va_lam_viec_nhom/b1_thong_ke_khoi_luong_be_tong.html"],
    ["Thống kê cốt thép", "08_thong_ke_ban_ve_va_lam_viec_nhom/b2_thong_ke_cot_thep.html"],
    ["Add-in thường dùng", "08_thong_ke_ban_ve_va_lam_viec_nhom/b3_add_in_thuong_dung.html"],
    ["Khung tên và dàn trang bản vẽ", "08_thong_ke_ban_ve_va_lam_viec_nhom/b4_khung_ten_va_dan_trang_ban_ve.html"],
    ["In PDF, xuất DWG và IFC", "08_thong_ke_ban_ve_va_lam_viec_nhom/b5_in_pdf_xuat_dwg_va_ifc.html"],
    ["Làm việc nhóm: Worksets, Central và Local", "08_thong_ke_ban_ve_va_lam_viec_nhom/b6_lam_viec_nhom_worksets_central_v.html"],
    ["Kiểm tra chương 8", "08_thong_ke_ban_ve_va_lam_viec_nhom/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Lệnh tắt và công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
