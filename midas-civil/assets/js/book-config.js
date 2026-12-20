/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "MIDAS/Civil cho kỹ sư cầu",
 "brand": "🖥️ MIDAS/Civil cho kỹ sư cầu",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Làm quen MIDAS/Civil",
   "en": "Getting started with MIDAS/Civil",
   "dir": "01_lam_quen_midas_civil",
   "lessons": [
    ["Phần mềm MIDAS/Civil và quy trình một bài toán", "01_lam_quen_midas_civil/b1_phan_mem_midas_civil_va_quy_trin.html"],
    ["Giao diện: menu, menu cây, cửa sổ mô hình và bảng", "01_lam_quen_midas_civil/b2_giao_dien_menu_menu_cay_cua_so_m.html"],
    ["Đơn vị, hệ tọa độ tổng thể và hệ tọa độ phần tử", "01_lam_quen_midas_civil/b3_don_vi_he_toa_do_tong_the_va_he.html"],
    ["Chọn, kích hoạt và hiển thị đối tượng", "01_lam_quen_midas_civil/b4_chon_kich_hoat_va_hien_thi_doi_t.html"],
    ["Tệp dự án, nhập và xuất dữ liệu (MCB, MCT, DXF)", "01_lam_quen_midas_civil/b5_tep_du_an_nhap_va_xuat_du_lieu_m.html"],
    ["Kiểm tra chương 1", "01_lam_quen_midas_civil/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Mô hình hình học: nút và phần tử",
   "en": "Geometry: nodes and elements",
   "dir": "02_mo_hinh_hinh_hoc_nut_va_phan_tu",
   "lessons": [
    ["Nút: tạo, sao chép, chia và gộp nút", "02_mo_hinh_hinh_hoc_nut_va_phan_tu/b1_nut_tao_sao_chep_chia_va_gop_nut.html"],
    ["Phần tử dầm, dàn, tấm và cách chọn loại phần tử", "02_mo_hinh_hinh_hoc_nut_va_phan_tu/b2_phan_tu_dam_dan_tam_va_cach_chon.html"],
    ["Sao chép, chia và mở rộng phần tử (Translate, Divide, Extrude)", "02_mo_hinh_hinh_hoc_nut_va_phan_tu/b3_sao_chep_chia_va_mo_rong_phan_tu.html"],
    ["Structure Wizard: dầm, khung, dàn, vòm", "02_mo_hinh_hinh_hoc_nut_va_phan_tu/b4_structure_wizard_dam_khung_dan_v.html"],
    ["Lưới định vị, nhập từ AutoCAD và lệnh MCT", "02_mo_hinh_hinh_hoc_nut_va_phan_tu/b5_luoi_dinh_vi_nhap_tu_autocad_va.html"],
    ["Kiểm tra chương 2", "02_mo_hinh_hinh_hoc_nut_va_phan_tu/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Vật liệu và mặt cắt",
   "en": "Materials and sections",
   "dir": "03_vat_lieu_va_mat_cat",
   "lessons": [
    ["Vật liệu tiêu chuẩn và vật liệu tự định nghĩa", "03_vat_lieu_va_mat_cat/b1_vat_lieu_tieu_chuan_va_vat_lieu.html"],
    ["Vật liệu thay đổi theo thời gian: co ngót, từ biến, cường độ", "03_vat_lieu_va_mat_cat/b2_vat_lieu_thay_doi_theo_thoi_gian.html"],
    ["Mặt cắt từ thư viện và mặt cắt tự định nghĩa", "03_vat_lieu_va_mat_cat/b3_mat_cat_tu_thu_vien_va_mat_cat_t.html"],
    ["Mặt cắt PSC và mặt cắt liên hợp", "03_vat_lieu_va_mat_cat/b4_mat_cat_psc_va_mat_cat_lien_hop.html"],
    ["Mặt cắt thay đổi (Tapered Section Group)", "03_vat_lieu_va_mat_cat/b5_mat_cat_thay_doi_tapered_section.html"],
    ["Sectional Property Calculator và hệ số độ cứng", "03_vat_lieu_va_mat_cat/b6_sectional_property_calculator_va.html"],
    ["Kiểm tra chương 3", "03_vat_lieu_va_mat_cat/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Điều kiện biên",
   "en": "Boundary conditions",
   "dir": "04_dieu_kien_bien",
   "lessons": [
    ["Gối cứng: 6 bậc tự do của nút", "04_dieu_kien_bien/b1_goi_cung_6_bac_tu_do_cua_nut.html"],
    ["Gối đàn hồi và liên kết đàn hồi", "04_dieu_kien_bien/b2_goi_dan_hoi_va_lien_ket_dan_hoi.html"],
    ["Liên kết cứng (Rigid Link) và độ lệch tâm", "04_dieu_kien_bien/b3_lien_ket_cung_rigid_link_va_do_l.html"],
    ["Giải phóng đầu thanh (Beam End Release)", "04_dieu_kien_bien/b4_giai_phong_dau_thanh_beam_end_re.html"],
    ["Nhóm điều kiện biên theo giai đoạn", "04_dieu_kien_bien/b5_nhom_dieu_kien_bien_theo_giai_do.html"],
    ["Kiểm tra chương 4", "04_dieu_kien_bien/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Tải trọng tĩnh",
   "en": "Static loads",
   "dir": "05_tai_trong_tinh",
   "lessons": [
    ["Trường hợp tải trọng và nhóm tải trọng", "05_tai_trong_tinh/b1_truong_hop_tai_trong_va_nhom_tai.html"],
    ["Trọng lượng bản thân, tải trọng nút và tải trọng dầm", "05_tai_trong_tinh/b2_trong_luong_ban_than_tai_trong_n.html"],
    ["Tải trọng áp lực và tải trọng sàn", "05_tai_trong_tinh/b3_tai_trong_ap_luc_va_tai_trong_sa.html"],
    ["Tải trọng nhiệt độ và chênh lệch nhiệt", "05_tai_trong_tinh/b4_tai_trong_nhiet_do_va_chenh_lech.html"],
    ["Tải trọng dự ứng lực: cáp và lực căng", "05_tai_trong_tinh/b5_tai_trong_du_ung_luc_cap_va_luc.html"],
    ["Tổ hợp tải trọng trong MIDAS", "05_tai_trong_tinh/b6_to_hop_tai_trong_trong_midas.html"],
    ["Kiểm tra chương 5", "05_tai_trong_tinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Phân tích và đọc kết quả: khung phẳng",
   "en": "Analysis and results: plane frames",
   "dir": "06_phan_tich_va_doc_ket_qua_khung_p",
   "lessons": [
    ["Chạy phân tích và đọc thông báo lỗi", "06_phan_tich_va_doc_ket_qua_khung_p/b1_chay_phan_tich_va_doc_thong_bao.html"],
    ["Phản lực, chuyển vị và biến dạng", "06_phan_tich_va_doc_ket_qua_khung_p/b2_phan_luc_chuyen_vi_va_bien_dang.html"],
    ["Biểu đồ nội lực M, V, N", "06_phan_tich_va_doc_ket_qua_khung_p/b3_bieu_do_noi_luc_m_v_n.html"],
    ["Bảng kết quả và xuất sang Excel", "06_phan_tich_va_doc_ket_qua_khung_p/b4_bang_ket_qua_va_xuat_sang_excel.html"],
    ["Kiểm tra kết quả MIDAS bằng tính tay", "06_phan_tich_va_doc_ket_qua_khung_p/b5_kiem_tra_ket_qua_midas_bang_tinh.html"],
    ["Khung nhà dân dụng và nhà công nghiệp", "06_phan_tich_va_doc_ket_qua_khung_p/b6_khung_nha_dan_dung_va_nha_cong_n.html"],
    ["Kiểm tra chương 6", "06_phan_tich_va_doc_ket_qua_khung_p/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Tải trọng di động và đường ảnh hưởng",
   "en": "Moving loads and influence lines",
   "dir": "07_tai_trong_di_dong_va_duong_anh_h",
   "lessons": [
    ["Làn xe và bề mặt làn (Traffic Lane, Lane Surface)", "07_tai_trong_di_dong_va_duong_anh_h/b1_lan_xe_va_be_mat_lan_traffic_lan.html"],
    ["Xe tiêu chuẩn HL-93: xe tải, xe hai trục, tải trọng làn", "07_tai_trong_di_dong_va_duong_anh_h/b2_xe_tieu_chuan_hl_93_xe_tai_xe_ha.html"],
    ["Hệ số phân bố, hệ số làn và lực xung kích trong MIDAS", "07_tai_trong_di_dong_va_duong_anh_h/b3_he_so_phan_bo_he_so_lan_va_luc_x.html"],
    ["Đường ảnh hưởng nội lực", "07_tai_trong_di_dong_va_duong_anh_h/b4_duong_anh_huong_noi_luc.html"],
    ["Tìm vị trí xếp tải bất lợi", "07_tai_trong_di_dong_va_duong_anh_h/b5_tim_vi_tri_xep_tai_bat_loi.html"],
    ["Tổ hợp hoạt tải với tĩnh tải", "07_tai_trong_di_dong_va_duong_anh_h/b6_to_hop_hoat_tai_voi_tinh_tai.html"],
    ["Kiểm tra chương 7", "07_tai_trong_di_dong_va_duong_anh_h/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Cầu dầm giản đơn BTCT",
   "en": "Simply supported RC girder bridges",
   "dir": "08_cau_dam_gian_don_btct",
   "lessons": [
    ["Sơ đồ mô hình: một dầm hay lưới dầm", "08_cau_dam_gian_don_btct/b1_so_do_mo_hinh_mot_dam_hay_luoi_d.html"],
    ["Cầu dầm chữ T: mô hình và tải trọng", "08_cau_dam_gian_don_btct/b2_cau_dam_chu_t_mo_hinh_va_tai_tro.html"],
    ["Cầu dầm chữ I: mô hình lưới dầm", "08_cau_dam_gian_don_btct/b3_cau_dam_chu_i_mo_hinh_luoi_dam.html"],
    ["Dầm ngang và phân bố tải ngang", "08_cau_dam_gian_don_btct/b4_dam_ngang_va_phan_bo_tai_ngang.html"],
    ["Đọc nội lực dầm chủ và so với hệ số phân bố", "08_cau_dam_gian_don_btct/b5_doc_noi_luc_dam_chu_va_so_voi_he.html"],
    ["Bố trí cáp DƯL và kiểm tra ứng suất", "08_cau_dam_gian_don_btct/b6_bo_tri_cap_dul_va_kiem_tra_ung_s.html"],
    ["Kiểm tra chương 8", "08_cau_dam_gian_don_btct/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Cầu dầm DƯL và giai đoạn thi công",
   "en": "Prestressed girders and construction stages",
   "dir": "09_cau_dam_dul_va_giai_doan_thi_con",
   "lessons": [
    ["Khai báo cáp: Tendon Property, Tendon Profile", "09_cau_dam_dul_va_giai_doan_thi_con/b1_khai_bao_cap_tendon_property_ten.html"],
    ["Lực căng và mất mát ứng suất trong MIDAS", "09_cau_dam_dul_va_giai_doan_thi_con/b2_luc_cang_va_mat_mat_ung_suat_tro.html"],
    ["Nhóm kết cấu, nhóm biên, nhóm tải trọng", "09_cau_dam_dul_va_giai_doan_thi_con/b3_nhom_ket_cau_nhom_bien_nhom_tai.html"],
    ["Khai báo giai đoạn thi công (Construction Stage)", "09_cau_dam_dul_va_giai_doan_thi_con/b4_khai_bao_giai_doan_thi_cong_cons.html"],
    ["Phân tích phụ thuộc thời gian", "09_cau_dam_dul_va_giai_doan_thi_con/b5_phan_tich_phu_thuoc_thoi_gian.html"],
    ["Kết quả theo giai đoạn: ứng suất, độ vồng", "09_cau_dam_dul_va_giai_doan_thi_con/b6_ket_qua_theo_giai_doan_ung_suat.html"],
    ["Kiểm tra chương 9", "09_cau_dam_dul_va_giai_doan_thi_con/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Cầu dầm liên hợp thép – BTCT",
   "en": "Steel–concrete composite bridges",
   "dir": "10_cau_dam_lien_hop_thep_btct",
   "lessons": [
    ["Số liệu và mặt cắt dầm thép liên hợp", "10_cau_dam_lien_hop_thep_btct/b1_so_lieu_va_mat_cat_dam_thep_lien.html"],
    ["Mô hình cầu liên hợp giản đơn", "10_cau_dam_lien_hop_thep_btct/b2_mo_hinh_cau_lien_hop_gian_don.html"],
    ["Giai đoạn chưa liên hợp và đã liên hợp", "10_cau_dam_lien_hop_thep_btct/b3_giai_doan_chua_lien_hop_va_da_li.html"],
    ["Cầu liên hợp liên tục ba nhịp", "10_cau_dam_lien_hop_thep_btct/b4_cau_lien_hop_lien_tuc_ba_nhip.html"],
    ["Ứng suất trong dầm thép và bản bê tông", "10_cau_dam_lien_hop_thep_btct/b5_ung_suat_trong_dam_thep_va_ban_b.html"],
    ["Kiểm tra chương 10", "10_cau_dam_lien_hop_thep_btct/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Cầu dàn thép",
   "en": "Steel truss bridges",
   "dir": "11_cau_dan_thep",
   "lessons": [
    ["Mô hình dàn giản đơn và dàn liên tục", "11_cau_dan_thep/b1_mo_hinh_dan_gian_don_va_dan_lien.html"],
    ["Hệ liên kết dọc, ngang và mặt cầu", "11_cau_dan_thep/b2_he_lien_ket_doc_ngang_va_mat_cau.html"],
    ["Hoạt tải trên dàn và nội lực thanh", "11_cau_dan_thep/b3_hoat_tai_tren_dan_va_noi_luc_tha.html"],
    ["Đọc kết quả thanh dàn", "11_cau_dan_thep/b4_doc_ket_qua_thanh_dan.html"],
    ["Kiểm tra chương 11", "11_cau_dan_thep/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 12,
   "t": "Cầu đúc hẫng cân bằng",
   "en": "Balanced cantilever bridges",
   "dir": "12_cau_duc_hang_can_bang",
   "lessons": [
    ["Số liệu, sơ đồ và mặt cắt hộp thay đổi", "12_cau_duc_hang_can_bang/b1_so_lieu_so_do_va_mat_cat_hop_tha.html"],
    ["Mô hình hóa: nút, phần tử, mặt cắt thay đổi", "12_cau_duc_hang_can_bang/b2_mo_hinh_hoa_nut_phan_tu_mat_cat.html"],
    ["Nhóm đốt đúc và các bước thi công", "12_cau_duc_hang_can_bang/b3_nhom_dot_duc_va_cac_buoc_thi_con.html"],
    ["Cáp DƯL đúc hẫng và cáp hợp long", "12_cau_duc_hang_can_bang/b4_cap_dul_duc_hang_va_cap_hop_long.html"],
    ["Tải trọng thi công: xe đúc, bê tông ướt", "12_cau_duc_hang_can_bang/b5_tai_trong_thi_cong_xe_duc_be_ton.html"],
    ["Kết quả: nội lực theo giai đoạn và độ vồng", "12_cau_duc_hang_can_bang/b6_ket_qua_noi_luc_theo_giai_doan_v.html"],
    ["Kiểm tra chương 12", "12_cau_duc_hang_can_bang/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 13,
   "t": "Cầu dây văng, vòm và Extradosed",
   "en": "Cable-stayed, arch and extradosed bridges",
   "dir": "13_cau_day_vang_vom_va_extradosed",
   "lessons": [
    ["Mô hình cầu dây văng: tháp, dây, dầm", "13_cau_day_vang_vom_va_extradosed/b1_mo_hinh_cau_day_vang_thap_day_da.html"],
    ["Điều chỉnh nội lực dây bằng Unknown Load Factor", "13_cau_day_vang_vom_va_extradosed/b2_dieu_chinh_noi_luc_day_bang_unkn.html"],
    ["Cầu vòm: mô hình vòm và thanh treo", "13_cau_day_vang_vom_va_extradosed/b3_cau_vom_mo_hinh_vom_va_thanh_tre.html"],
    ["Cầu Extradosed: điểm khác với dây văng", "13_cau_day_vang_vom_va_extradosed/b4_cau_extradosed_diem_khac_voi_day.html"],
    ["Phân tích phi tuyến hình học và ổn định", "13_cau_day_vang_vom_va_extradosed/b5_phan_tich_phi_tuyen_hinh_hoc_va.html"],
    ["Kiểm tra chương 13", "13_cau_day_vang_vom_va_extradosed/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 14,
   "t": "Bản mặt cầu và phần tử tấm",
   "en": "Deck slabs and plate elements",
   "dir": "14_ban_mat_cau_va_phan_tu_tam",
   "lessons": [
    ["Phần tử tấm: lưới chia và hướng trục", "14_ban_mat_cau_va_phan_tu_tam/b1_phan_tu_tam_luoi_chia_va_huong_t.html"],
    ["Mô hình bản mặt cầu bằng tấm", "14_ban_mat_cau_va_phan_tu_tam/b2_mo_hinh_ban_mat_cau_bang_tam.html"],
    ["Tải bánh xe và tải trọng làn trên bản", "14_ban_mat_cau_va_phan_tu_tam/b3_tai_banh_xe_va_tai_trong_lan_tre.html"],
    ["Đọc mô men tấm và thiết kế cốt thép", "14_ban_mat_cau_va_phan_tu_tam/b4_doc_mo_men_tam_va_thiet_ke_cot_t.html"],
    ["Kiểm tra chương 14", "14_ban_mat_cau_va_phan_tu_tam/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng tra lệnh MIDAS", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};

/* Kiểu riêng của sách MIDAS (khung thao tác, tệp MCT, đường dẫn lệnh, phím) — chèn vào mọi trang */
(function () {
  if (typeof document === 'undefined' || !document.createElement || !document.head) return;
  var s = document.createElement('style');
  s.textContent = '.box.thao-tac{border-color:#0c8599;background:rgba(12,133,153,.08)}.box.thao-tac>.box-title{color:#0c8599}' +
    '.box.mct{border-color:#8250df;background:rgba(130,80,223,.07)}.box.mct>.box-title{color:#8250df}' +
    '.box.thao-tac ol{margin:.3em 0 0;padding-left:1.4em}.box.thao-tac li{margin:.25em 0}' +
    'code.menu{font-weight:600;white-space:normal;background:var(--surface,#fff);border:1px solid var(--border,#d0d7de);border-radius:4px;padding:0 4px}' +
    'kbd{font:600 .85em ui-monospace,monospace;border:1px solid var(--border,#d0d7de);border-bottom-width:2px;border-radius:4px;padding:0 4px;background:var(--surface,#fff)}' +
    'pre.mct-code{max-height:360px;overflow:auto;font-size:.82em;line-height:1.35;background:var(--surface,#fff);border:1px solid var(--border,#d0d7de);border-radius:6px;padding:8px}' +
    '.muted{color:var(--muted)}';
  document.head.appendChild(s);
})();
