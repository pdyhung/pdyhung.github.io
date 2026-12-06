/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Thiết kế kết cấu nhà phố BTCT và nền móng theo TCVN",
 "brand": "🏢 Thiết kế kết cấu nhà phố BTCT và nền móng theo TCVN",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Tổng quan thiết kế kết cấu nhà phố",
   "en": "Overview of townhouse structural design",
   "dir": "01_tong_quan_thiet_ke_ket_cau_nha_p",
   "lessons": [
    ["Quy trình thiết kế và hồ sơ kết cấu nhà phố", "01_tong_quan_thiet_ke_ket_cau_nha_p/b1_quy_trinh_thiet_ke_va_ho_so_ket.html"],
    ["Công trình ví dụ: nhà phố có tầng hầm và hồ bơi", "01_tong_quan_thiet_ke_ket_cau_nha_p/b2_cong_trinh_vi_du_nha_pho_co_tang.html"],
    ["Thuyết minh tính toán kết cấu", "01_tong_quan_thiet_ke_ket_cau_nha_p/b3_thuyet_minh_tinh_toan_ket_cau.html"],
    ["Kiểm tra chương 1", "01_tong_quan_thiet_ke_ket_cau_nha_p/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Tiêu chuẩn, vật liệu và tổ hợp tải trọng",
   "en": "Codes, materials & load combinations",
   "dir": "02_tieu_chuan_vat_lieu_va_to_hop_ta",
   "lessons": [
    ["Vật liệu bê tông và cốt thép theo TCVN 5574:2018", "02_tieu_chuan_vat_lieu_va_to_hop_ta/b1_vat_lieu_be_tong_va_cot_thep_the.html"],
    ["Phân loại tải trọng và hệ số tin cậy", "02_tieu_chuan_vat_lieu_va_to_hop_ta/b2_phan_loai_tai_trong_va_he_so_tin.html"],
    ["Tổ hợp tải trọng theo TCVN 2737:1995", "02_tieu_chuan_vat_lieu_va_to_hop_ta/b3_to_hop_tai_trong_theo_tcvn_2737.html"],
    ["Tổ hợp tải trọng theo TCVN 2737 mới", "02_tieu_chuan_vat_lieu_va_to_hop_ta/b4_to_hop_tai_trong_theo_tcvn_2737.html"],
    ["Giảm hoạt tải theo diện tích và số tầng", "02_tieu_chuan_vat_lieu_va_to_hop_ta/b5_giam_hoat_tai_theo_dien_tich_va.html"],
    ["Tải trọng gió cho nhà phố", "02_tieu_chuan_vat_lieu_va_to_hop_ta/b6_tai_trong_gio_cho_nha_pho.html"],
    ["Kiểm tra chương 2", "02_tieu_chuan_vat_lieu_va_to_hop_ta/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Dựng mô hình ETABS",
   "en": "Building the ETABS model",
   "dir": "03_dung_mo_hinh_etabs",
   "lessons": [
    ["Khởi tạo mô hình, template và khai báo vật liệu", "03_dung_mo_hinh_etabs/b1_khoi_tao_mo_hinh_template_va_kha.html"],
    ["Lưới trục và tầng", "03_dung_mo_hinh_etabs/b2_luoi_truc_va_tang.html"],
    ["Sơ bộ tiết diện sàn, dầm, cột", "03_dung_mo_hinh_etabs/b3_so_bo_tiet_dien_san_dam_cot.html"],
    ["Dựng tầng hầm và vách", "03_dung_mo_hinh_etabs/b4_dung_tang_ham_va_vach.html"],
    ["Dựng các tầng trên: sàn, dầm, thang, sàn vệ sinh", "03_dung_mo_hinh_etabs/b5_dung_cac_tang_tren_san_dam_thang.html"],
    ["Dựng hồ bơi", "03_dung_mo_hinh_etabs/b6_dung_ho_boi.html"],
    ["Kiểm tra chương 3", "03_dung_mo_hinh_etabs/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Gán tải và kiểm tra tổng thể",
   "en": "Loads, meshing & global checks",
   "dir": "04_gan_tai_va_kiem_tra_tong_the",
   "lessons": [
    ["Tĩnh tải hoàn thiện và tải tường", "04_gan_tai_va_kiem_tra_tong_the/b1_tinh_tai_hoan_thien_va_tai_tuong.html"],
    ["Hoạt tải và tải đặc biệt", "04_gan_tai_va_kiem_tra_tong_the/b2_hoat_tai_va_tai_dac_biet.html"],
    ["Gán tải gió vào mô hình", "04_gan_tai_va_kiem_tra_tong_the/b3_gan_tai_gio_vao_mo_hinh.html"],
    ["Chia lưới sàn và sàn tuyệt đối cứng", "04_gan_tai_va_kiem_tra_tong_the/b4_chia_luoi_san_va_san_tuyet_doi_c.html"],
    ["Chuyển vị công trình", "04_gan_tai_va_kiem_tra_tong_the/b5_chuyen_vi_cong_trinh.html"],
    ["Kiểm tra chương 4", "04_gan_tai_va_kiem_tra_tong_the/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Thiết kế sàn",
   "en": "Slab design",
   "dir": "05_thiet_ke_san",
   "lessons": [
    ["Dải strip và nội lực sàn", "05_thiet_ke_san/b1_dai_strip_va_noi_luc_san.html"],
    ["Tính thép sàn theo TCVN 5574:2018", "05_thiet_ke_san/b2_tinh_thep_san_theo_tcvn_5574_201.html"],
    ["Cấu tạo thép sàn và sàn vệ sinh", "05_thiet_ke_san/b3_cau_tao_thep_san_va_san_ve_sinh.html"],
    ["Kiểm tra chương 5", "05_thiet_ke_san/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Thiết kế dầm",
   "en": "Beam design",
   "dir": "06_thiet_ke_dam",
   "lessons": [
    ["Cấu tạo dầm nhà phố", "06_thiet_ke_dam/b1_cau_tao_dam_nha_pho.html"],
    ["Nội lực dầm và biểu đồ bao", "06_thiet_ke_dam/b2_noi_luc_dam_va_bieu_do_bao.html"],
    ["Tính thép dọc dầm", "06_thiet_ke_dam/b3_tinh_thep_doc_dam.html"],
    ["Tính thép đai dầm", "06_thiet_ke_dam/b4_tinh_thep_dai_dam.html"],
    ["Hàm lượng thép tối thiểu", "06_thiet_ke_dam/b5_ham_luong_thep_toi_thieu.html"],
    ["Kiểm tra chương 6", "06_thiet_ke_dam/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Thiết kế cột",
   "en": "Column design",
   "dir": "07_thiet_ke_cot",
   "lessons": [
    ["Thiết kế cột trong ETABS", "07_thiet_ke_cot/b1_thiet_ke_cot_trong_etabs.html"],
    ["Cột lệch tâm xiên theo TCVN 5574:2018", "07_thiet_ke_cot/b2_cot_lech_tam_xien_theo_tcvn_5574.html"],
    ["Hàm lượng thép, thép đai, neo và nối cột", "07_thiet_ke_cot/b3_ham_luong_thep_thep_dai_neo_va_n.html"],
    ["Kiểm tra chương 7", "07_thiet_ke_cot/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Vách tầng hầm và hồ bơi",
   "en": "Basement & pool walls",
   "dir": "08_vach_tang_ham_va_ho_boi",
   "lessons": [
    ["Sơ đồ tính dải tường", "08_vach_tang_ham_va_ho_boi/b1_so_do_tinh_dai_tuong.html"],
    ["Áp lực đất, áp lực nước và gió lên tường", "08_vach_tang_ham_va_ho_boi/b2_ap_luc_dat_ap_luc_nuoc_va_gio_le.html"],
    ["Tính thép vách và chống thấm", "08_vach_tang_ham_va_ho_boi/b3_tinh_thep_vach_va_chong_tham.html"],
    ["Dầm móng đỡ tường lệch tâm", "08_vach_tang_ham_va_ho_boi/b4_dam_mong_do_tuong_lech_tam.html"],
    ["Kiểm tra chương 8", "08_vach_tang_ham_va_ho_boi/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Móng cọc nhà phố",
   "en": "Townhouse pile foundations",
   "dir": "09_mong_coc_nha_pho",
   "lessons": [
    ["Lý thuyết cọc và sức chịu tải theo vật liệu", "09_mong_coc_nha_pho/b1_ly_thuyet_coc_va_suc_chiu_tai_th.html"],
    ["Ép thử và sức chịu tải thiết kế", "09_mong_coc_nha_pho/b2_ep_thu_va_suc_chiu_tai_thiet_ke.html"],
    ["Móng lệch tâm và dầm móng", "09_mong_coc_nha_pho/b3_mong_lech_tam_va_dam_mong.html"],
    ["Chọn số lượng cọc", "09_mong_coc_nha_pho/b4_chon_so_luong_coc.html"],
    ["Vẽ cọc và gán lò xo trong SAFE", "09_mong_coc_nha_pho/b5_ve_coc_va_gan_lo_xo_trong_safe.html"],
    ["Phân tích đài cọc: thép, cắt, chọc thủng", "09_mong_coc_nha_pho/b6_phan_tich_dai_coc_thep_cat_choc.html"],
    ["Kiểm tra chương 9", "09_mong_coc_nha_pho/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Sàn tầng hầm",
   "en": "Basement slab",
   "dir": "10_san_tang_ham",
   "lessons": [
    ["Tải trọng và áp lực nước đẩy nổi", "10_san_tang_ham/b1_tai_trong_va_ap_luc_nuoc_day_noi.html"],
    ["Mô hình SAFE và tổ hợp cho sàn hầm", "10_san_tang_ham/b2_mo_hinh_safe_va_to_hop_cho_san_h.html"],
    ["Tính và bố trí thép sàn hầm", "10_san_tang_ham/b3_tinh_va_bo_tri_thep_san_ham.html"],
    ["Kiểm tra chương 10", "10_san_tang_ham/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Tải trọng, đất nền và hệ số nền",
   "en": "Loads, soils & subgrade modulus",
   "dir": "11_tai_trong_dat_nen_va_he_so_nen",
   "lessons": [
    ["Tải trọng và tác động lên móng", "11_tai_trong_dat_nen_va_he_so_nen/b1_tai_trong_va_tac_dong_len_mong.html"],
    ["Đặc trưng cơ lý của đất", "11_tai_trong_dat_nen_va_he_so_nen/b2_dac_trung_co_ly_cua_dat.html"],
    ["Hệ số nền và mô hình Winkler", "11_tai_trong_dat_nen_va_he_so_nen/b3_he_so_nen_va_mo_hinh_winkler.html"],
    ["Sức chịu tải đất nền theo TCVN 9362", "11_tai_trong_dat_nen_va_he_so_nen/b4_suc_chiu_tai_dat_nen_theo_tcvn_9.html"],
    ["Mô hình cổ cột trong ETABS", "11_tai_trong_dat_nen_va_he_so_nen/b5_mo_hinh_co_cot_trong_etabs.html"],
    ["Kiểm tra chương 11", "11_tai_trong_dat_nen_va_he_so_nen/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 12,
   "t": "Móng đơn",
   "en": "Isolated footings",
   "dir": "12_mong_don",
   "lessons": [
    ["Ứng suất đáy móng và thép móng", "12_mong_don/b1_ung_suat_day_mong_va_thep_mong.html"],
    ["Kiểm tra trượt và lật", "12_mong_don/b2_kiem_tra_truot_va_lat.html"],
    ["Móng đơn lệch tâm", "12_mong_don/b3_mong_don_lech_tam.html"],
    ["Tính lún và kiểm tra đẩy nổi", "12_mong_don/b4_tinh_lun_va_kiem_tra_day_noi.html"],
    ["Tính nhanh móng đơn", "12_mong_don/b5_tinh_nhanh_mong_don.html"],
    ["Kiểm tra chương 12", "12_mong_don/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 13,
   "t": "Móng băng",
   "en": "Strip footings",
   "dir": "13_mong_bang",
   "lessons": [
    ["Tính toán móng băng", "13_mong_bang/b1_tinh_toan_mong_bang.html"],
    ["Móng băng cho nhà thấp tầng", "13_mong_bang/b2_mong_bang_cho_nha_thap_tang.html"],
    ["Kiểm tra chương 13", "13_mong_bang/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 14,
   "t": "Móng cọc",
   "en": "Pile foundations",
   "dir": "14_mong_coc",
   "lessons": [
    ["Sức chịu tải cọc theo TCVN 10304", "14_mong_coc/b1_suc_chiu_tai_coc_theo_tcvn_10304.html"],
    ["Sơ bộ cọc và kiểm tra sức chịu tải", "14_mong_coc/b2_so_bo_coc_va_kiem_tra_suc_chiu_t.html"],
    ["Thép đài và chọc thủng", "14_mong_coc/b3_thep_dai_va_choc_thung.html"],
    ["Móng lệch tâm: khử mô-men bằng dầm móng", "14_mong_coc/b4_mong_lech_tam_khu_mo_men_bang_da.html"],
    ["Móng lệch tâm: khử mô-men bằng đài cọc", "14_mong_coc/b5_mong_lech_tam_khu_mo_men_bang_da.html"],
    ["Hệ số nhóm cọc", "14_mong_coc/b6_he_so_nhom_coc.html"],
    ["Chiều dài cọc lớn nhất và nhỏ nhất", "14_mong_coc/b7_chieu_dai_coc_lon_nhat_va_nho_nh.html"],
    ["Kiểm tra chương 14", "14_mong_coc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 15,
   "t": "Lún nhóm cọc và cọc chịu tải ngang",
   "en": "Pile group settlement & lateral load",
   "dir": "15_lun_nhom_coc_va_coc_chiu_tai_nga",
   "lessons": [
    ["Độ lún nhóm cọc", "15_lun_nhom_coc_va_coc_chiu_tai_nga/b1_do_lun_nhom_coc.html"],
    ["Cọc chịu tải ngang", "15_lun_nhom_coc_va_coc_chiu_tai_nga/b2_coc_chiu_tai_ngang.html"],
    ["Kiểm tra chương 15", "15_lun_nhom_coc_va_coc_chiu_tai_nga/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 16,
   "t": "Móng bè",
   "en": "Mat foundations",
   "dir": "16_mong_be",
   "lessons": [
    ["Móng bè theo TCVN", "16_mong_be/b1_mong_be_theo_tcvn.html"],
    ["Mô hình và thiết kế móng bè trong SAFE", "16_mong_be/b2_mo_hinh_va_thiet_ke_mong_be_tron.html"],
    ["Kiểm tra chương 16", "16_mong_be/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 17,
   "t": "Hồ sơ dự án thực tế",
   "en": "A real project dossier",
   "dir": "17_ho_so_du_an_thuc_te",
   "lessons": [
    ["Tiêu chuẩn, vật liệu và tải trọng", "17_ho_so_du_an_thuc_te/b1_tieu_chuan_vat_lieu_va_tai_trong.html"],
    ["Tổ hợp, mô hình và kiểm tra tổng thể", "17_ho_so_du_an_thuc_te/b2_to_hop_mo_hinh_va_kiem_tra_tong.html"],
    ["Móng cọc ly tâm PHC", "17_ho_so_du_an_thuc_te/b3_mong_coc_ly_tam_phc.html"],
    ["Sàn dự ứng lực", "17_ho_so_du_an_thuc_te/b4_san_du_ung_luc.html"],
    ["Bản vẽ kỹ thuật và chi tiết điển hình", "17_ho_so_du_an_thuc_te/b5_ban_ve_ky_thuat_va_chi_tiet_dien.html"],
    ["Kiểm tra chương 17", "17_ho_so_du_an_thuc_te/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
