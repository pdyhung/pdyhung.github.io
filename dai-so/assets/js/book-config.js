/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Đại số toàn tập",
 "brand": "🧮 Đại số toàn tập",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Nhập môn đại số",
   "en": "Introduction to algebra",
   "dir": "01_nhap_mon_dai_so",
   "lessons": [
    ["Biến số, biểu thức và phép thế", "01_nhap_mon_dai_so/b1_bien_so_bieu_thuc_va_phep_the.html"],
    ["Viết biểu thức đại số và biểu thức tương đương", "01_nhap_mon_dai_so/b2_viet_bieu_thuc_dai_so_va_bieu_th.html"],
    ["Biến phụ thuộc, biến độc lập và biến đổi biểu thức", "01_nhap_mon_dai_so/b3_bien_phu_thuoc_bien_doc_lap_va_b.html"],
    ["Số vô tỉ và các phép toán với số hữu tỉ, vô tỉ", "01_nhap_mon_dai_so/b4_so_vo_ti_va_cac_phep_toan_voi_so.html"],
    ["Phép chia cho 0 và hệ đếm cơ số khác", "01_nhap_mon_dai_so/b5_phep_chia_cho_0_va_he_dem_co_so.html"],
    ["Kiểm tra chương 1", "01_nhap_mon_dai_so/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Phương trình và bất phương trình bậc nhất một ẩn",
   "en": "Solving basic equations & inequalities",
   "dir": "02_phuong_trinh_va_bat_phuong_trinh",
   "lessons": [
    ["Khái niệm phương trình và phương trình một bước cộng trừ", "02_phuong_trinh_va_bat_phuong_trinh/b1_khai_niem_phuong_trinh_va_phuong.html"],
    ["Phương trình nhân chia và phương trình hai bước", "02_phuong_trinh_va_bat_phuong_trinh/b2_phuong_trinh_nhan_chia_va_phuong.html"],
    ["Bài toán lời văn và phương trình có ẩn ở hai vế", "02_phuong_trinh_va_bat_phuong_trinh/b3_bai_toan_loi_van_va_phuong_trinh.html"],
    ["Số nghiệm của phương trình và hệ số chứa tham số", "02_phuong_trinh_va_bat_phuong_trinh/b4_so_nghiem_cua_phuong_trinh_va_he.html"],
    ["Bất phương trình bậc nhất một ẩn", "02_phuong_trinh_va_bat_phuong_trinh/b5_bat_phuong_trinh_bac_nhat_mot_an.html"],
    ["Bất phương trình nhiều bước và bất phương trình kép", "02_phuong_trinh_va_bat_phuong_trinh/b6_bat_phuong_trinh_nhieu_buoc_va_b.html"],
    ["Kiểm tra chương 2", "02_phuong_trinh_va_bat_phuong_trinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Hàm số bậc nhất và đồ thị",
   "en": "Linear equations, functions, & graphs",
   "dir": "03_ham_so_bac_nhat_va_do_thi",
   "lessons": [
    ["Nghiệm của phương trình bậc nhất hai ẩn, giao điểm với trục và hệ số góc", "03_ham_so_bac_nhat_va_do_thi/b1_nghiem_cua_phuong_trinh_bac_nhat.html"],
    ["Đường thẳng song song trục và dạng hệ số góc", "03_ham_so_bac_nhat_va_do_thi/b2_duong_thang_song_song_truc_va_da.html"],
    ["Viết phương trình đường thẳng", "03_ham_so_bac_nhat_va_do_thi/b3_viet_phuong_trinh_duong_thang.html"],
    ["Các dạng phương trình đường thẳng và so sánh hàm số bậc nhất", "03_ham_so_bac_nhat_va_do_thi/b4_cac_dang_phuong_trinh_duong_than.html"],
    ["Mô hình hóa bằng hàm số bậc nhất", "03_ham_so_bac_nhat_va_do_thi/b5_mo_hinh_hoa_bang_ham_so_bac_nhat.html"],
    ["Kiểm tra chương 3", "03_ham_so_bac_nhat_va_do_thi/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Dãy số, cấp số cộng và cấp số nhân",
   "en": "Sequences",
   "dir": "04_day_so_cap_so_cong_va_cap_so_nha",
   "lessons": [
    ["Cấp số cộng", "04_day_so_cap_so_cong_va_cap_so_nha/b1_cap_so_cong.html"],
    ["Tổng n số hạng đầu của cấp số cộng", "04_day_so_cap_so_cong_va_cap_so_nha/b2_tong_n_so_hang_dau_cua_cap_so_co.html"],
    ["Cấp số nhân", "04_day_so_cap_so_cong_va_cap_so_nha/b3_cap_so_nhan.html"],
    ["Mô hình hóa bằng dãy số và dãy số tổng quát", "04_day_so_cap_so_cong_va_cap_so_nha/b4_mo_hinh_hoa_bang_day_so_va_day_s.html"],
    ["Kiểm tra chương 4", "04_day_so_cap_so_cong_va_cap_so_nha/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Hệ phương trình bậc nhất hai ẩn",
   "en": "System of equations",
   "dir": "05_he_phuong_trinh_bac_nhat_hai_an",
   "lessons": [
    ["Tổng quan và khái niệm hệ phương trình", "05_he_phuong_trinh_bac_nhat_hai_an/b1_tong_quan_va_khai_niem_he_phuong.html"],
    ["Hệ tương đương và phương pháp thế", "05_he_phuong_trinh_bac_nhat_hai_an/b2_he_tuong_duong_va_phuong_phap_th.html"],
    ["Phương pháp cộng đại số", "05_he_phuong_trinh_bac_nhat_hai_an/b3_phuong_phap_cong_dai_so.html"],
    ["Số nghiệm của hệ và bài toán lời văn", "05_he_phuong_trinh_bac_nhat_hai_an/b4_so_nghiem_cua_he_va_bai_toan_loi.html"],
    ["Giải bằng đồ thị và hệ ba ẩn", "05_he_phuong_trinh_bac_nhat_hai_an/b5_giai_bang_do_thi_va_he_ba_an.html"],
    ["Kiểm tra chương 5", "05_he_phuong_trinh_bac_nhat_hai_an/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Bất phương trình bậc nhất hai ẩn",
   "en": "Two-variable inequalities",
   "dir": "06_bat_phuong_trinh_bac_nhat_hai_an",
   "lessons": [
    ["Nghiệm của bất phương trình hai ẩn và ràng buộc", "06_bat_phuong_trinh_bac_nhat_hai_an/b1_nghiem_cua_bat_phuong_trinh_hai.html"],
    ["Biểu diễn miền nghiệm và mô hình hóa", "06_bat_phuong_trinh_bac_nhat_hai_an/b2_bieu_dien_mien_nghiem_va_mo_hinh.html"],
    ["Kiểm tra chương 6", "06_bat_phuong_trinh_bac_nhat_hai_an/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Hàm số (phần 1)",
   "en": "Functions (part 1)",
   "dir": "07_ham_so_phan_1",
   "lessons": [
    ["Khái niệm hàm số và tính giá trị hàm số", "07_ham_so_phan_1/b1_khai_niem_ham_so_va_tinh_gia_tri.html"],
    ["Hàm số và phương trình, bài toán ký hiệu hàm", "07_ham_so_phan_1/b2_ham_so_va_phuong_trinh_bai_toan.html"],
    ["Tập xác định và tập giá trị", "07_ham_so_phan_1/b3_tap_xac_dinh_va_tap_gia_tri.html"],
    ["Tìm tập xác định của hàm số", "07_ham_so_phan_1/b4_tim_tap_xac_dinh_cua_ham_so.html"],
    ["Nhận biết hàm số", "07_ham_so_phan_1/b5_nhan_biet_ham_so.html"],
    ["Hàm số cho bởi nhiều công thức", "07_ham_so_phan_1/b6_ham_so_cho_boi_nhieu_cong_thuc.html"],
    ["Cực đại, cực tiểu và khoảng đơn điệu", "07_ham_so_phan_1/b7_cuc_dai_cuc_tieu_va_khoang_don_d.html"],
    ["Đọc đồ thị trong bài toán thực tế", "07_ham_so_phan_1/b8_doc_do_thi_trong_bai_toan_thuc_t.html"],
    ["Tốc độ thay đổi trung bình", "07_ham_so_phan_1/b9_toc_do_thay_doi_trung_binh.html"],
    ["Kiểm tra chương 7", "07_ham_so_phan_1/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Hàm số (phần 2)",
   "en": "Functions (part 2)",
   "dir": "08_ham_so_phan_2",
   "lessons": [
    ["Tổng, hiệu, tích, thương của hàm số", "08_ham_so_phan_2/b1_tong_hieu_tich_thuong_cua_ham_so.html"],
    ["Hàm hợp", "08_ham_so_phan_2/b2_ham_hop.html"],
    ["Phép tịnh tiến, co giãn và đối xứng đồ thị", "08_ham_so_phan_2/b3_phep_tinh_tien_co_gian_va_doi_xu.html"],
    ["Mô hình hóa bằng hàm kết hợp và hàm hợp", "08_ham_so_phan_2/b4_mo_hinh_hoa_bang_ham_ket_hop_va.html"],
    ["Hàm số ngược", "08_ham_so_phan_2/b5_ham_so_nguoc.html"],
    ["Hàm số ngược: tìm, kiểm tra và điều kiện khả nghịch", "08_ham_so_phan_2/b6_ham_so_nguoc_tim_kiem_tra_va_die.html"],
    ["Tập xác định, tập giá trị nâng cao và hàm từng khúc phi tuyến", "08_ham_so_phan_2/b7_tap_xac_dinh_tap_gia_tri_nang_ca.html"],
    ["Tính đối xứng, hành vi tại vô cực, tính tuần hoàn", "08_ham_so_phan_2/b8_tinh_doi_xung_hanh_vi_tai_vo_cuc.html"],
    ["So sánh hàm số và phép toán định nghĩa mới", "08_ham_so_phan_2/b9_so_sanh_ham_so_va_phep_toan_dinh.html"],
    ["Kiểm tra chương 8", "08_ham_so_phan_2/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Phương trình, hàm số và bất phương trình chứa giá trị tuyệt đối",
   "en": "Absolute value equations, functions, & inequalities",
   "dir": "09_phuong_trinh_ham_so_va_bat_phuon",
   "lessons": [
    ["Đồ thị hàm số giá trị tuyệt đối", "09_phuong_trinh_ham_so_va_bat_phuon/b1_do_thi_ham_so_gia_tri_tuyet_doi.html"],
    ["Phương trình chứa giá trị tuyệt đối", "09_phuong_trinh_ham_so_va_bat_phuon/b2_phuong_trinh_chua_gia_tri_tuyet.html"],
    ["Bất phương trình chứa giá trị tuyệt đối", "09_phuong_trinh_ham_so_va_bat_phuon/b3_bat_phuong_trinh_chua_gia_tri_tu.html"],
    ["Kiểm tra chương 9", "09_phuong_trinh_ham_so_va_bat_phuon/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Phương trình và hàm số bậc hai (phần 1)",
   "en": "Quadratic equations & functions (part 1)",
   "dir": "10_phuong_trinh_va_ham_so_bac_hai_p",
   "lessons": [
    ["Giới thiệu parabol và dạng tích", "10_phuong_trinh_va_ham_so_bac_hai_p/b1_gioi_thieu_parabol_va_dang_tich.html"],
    ["Giải phương trình bậc hai bằng khai căn", "10_phuong_trinh_va_ham_so_bac_hai_p/b2_giai_phuong_trinh_bac_hai_bang_k.html"],
    ["Dạng đỉnh của hàm bậc hai", "10_phuong_trinh_va_ham_so_bac_hai_p/b3_dang_dinh_cua_ham_bac_hai.html"],
    ["Giải phương trình bậc hai bằng phân tích thành nhân tử", "10_phuong_trinh_va_ham_so_bac_hai_p/b4_giai_phuong_trinh_bac_hai_bang_p.html"],
    ["Hoàn thành bình phương", "10_phuong_trinh_va_ham_so_bac_hai_p/b5_hoan_thanh_binh_phuong.html"],
    ["Công thức nghiệm và biệt thức", "10_phuong_trinh_va_ham_so_bac_hai_p/b6_cong_thuc_nghiem_va_biet_thuc.html"],
    ["Hệ thức Vi-ét và ứng dụng", "10_phuong_trinh_va_ham_so_bac_hai_p/b7_he_thuc_vi_et_va_ung_dung.html"],
    ["Kiểm tra chương 10", "10_phuong_trinh_va_ham_so_bac_hai_p/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Phương trình và hàm số bậc hai (phần 2)",
   "en": "Quadratic equations & functions (part 2)",
   "dir": "11_phuong_trinh_va_ham_so_bac_hai_p",
   "lessons": [
    ["Dạng chuẩn của hàm bậc hai", "11_phuong_trinh_va_ham_so_bac_hai_p/b1_dang_chuan_cua_ham_bac_hai.html"],
    ["Các đặc điểm của hàm bậc hai", "11_phuong_trinh_va_ham_so_bac_hai_p/b2_cac_dac_diem_cua_ham_bac_hai.html"],
    ["Biến đổi parabol", "11_phuong_trinh_va_ham_so_bac_hai_p/b3_bien_doi_parabol.html"],
    ["Hệ phương trình bậc hai", "11_phuong_trinh_va_ham_so_bac_hai_p/b4_he_phuong_trinh_bac_hai.html"],
    ["Bất phương trình bậc hai", "11_phuong_trinh_va_ham_so_bac_hai_p/b5_bat_phuong_trinh_bac_hai.html"],
    ["Kiểm tra chương 11", "11_phuong_trinh_va_ham_so_bac_hai_p/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 12,
   "t": "Đa thức và phân tích đa thức thành nhân tử (phần 1)",
   "en": "Polynomial expressions, equations, & functions (part 1)",
   "dir": "12_da_thuc_va_phan_tich_da_thuc_tha",
   "lessons": [
    ["Đa thức và phép cộng, trừ đa thức", "12_da_thuc_va_phan_tich_da_thuc_tha/b1_da_thuc_va_phep_cong_tru_da_thuc.html"],
    ["Nhân đơn thức và nhân đơn thức với đa thức", "12_da_thuc_va_phan_tich_da_thuc_tha/b2_nhan_don_thuc_va_nhan_don_thuc_v.html"],
    ["Nhân hai nhị thức và hằng đẳng thức", "12_da_thuc_va_phan_tich_da_thuc_tha/b3_nhan_hai_nhi_thuc_va_hang_dang_t.html"],
    ["Nhân đa thức và bài toán thực tế", "12_da_thuc_va_phan_tich_da_thuc_tha/b4_nhan_da_thuc_va_bai_toan_thuc_te.html"],
    ["Ước, bội và phân tích nhân tử chung", "12_da_thuc_va_phan_tich_da_thuc_tha/b5_uoc_boi_va_phan_tich_nhan_tu_chu.html"],
    ["Cấu trúc biểu thức và tam thức x²+bx+c", "12_da_thuc_va_phan_tich_da_thuc_tha/b6_cau_truc_bieu_thuc_va_tam_thuc_x.html"],
    ["Phân tích bằng phương pháp nhóm hạng tử", "12_da_thuc_va_phan_tich_da_thuc_tha/b7_phan_tich_bang_phuong_phap_nhom.html"],
    ["Phân tích bằng hằng đẳng thức", "12_da_thuc_va_phan_tich_da_thuc_tha/b8_phan_tich_bang_hang_dang_thuc.html"],
    ["Bảy hằng đẳng thức đáng nhớ", "12_da_thuc_va_phan_tich_da_thuc_tha/b9_bay_hang_dang_thuc_dang_nho.html"],
    ["Kiểm tra chương 12", "12_da_thuc_va_phan_tich_da_thuc_tha/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 13,
   "t": "Chia đa thức, định lý và đồ thị hàm đa thức (phần 2)",
   "en": "Polynomial expressions, equations, & functions (part 2)",
   "dir": "13_chia_da_thuc_dinh_ly_va_do_thi_h",
   "lessons": [
    ["Chiến lược phân tích đa thức thành nhân tử", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b1_chien_luoc_phan_tich_da_thuc_tha.html"],
    ["Chia đa thức", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b2_chia_da_thuc.html"],
    ["Định lý phần dư và khai triển nhị thức", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b3_dinh_ly_phan_du_va_khai_trien_nh.html"],
    ["Phân tích đa thức bậc cao và chứng minh đồng nhất thức", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b4_phan_tich_da_thuc_bac_cao_va_chu.html"],
    ["Số phức và phương trình bậc hai", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b5_so_phuc_va_phuong_trinh_bac_hai.html"],
    ["Định lý cơ bản của đại số và nghiệm đa thức", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b6_dinh_ly_co_ban_cua_dai_so_va_ngh.html"],
    ["Nghiệm, hành vi tại vô cực và đồ thị đa thức", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b7_nghiem_hanh_vi_tai_vo_cuc_va_do.html"],
    ["Tính đối xứng của hàm đa thức", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b8_tinh_doi_xung_cua_ham_da_thuc.html"],
    ["Sơ đồ Horner và định lý Bézout", "13_chia_da_thuc_dinh_ly_va_do_thi_h/b9_so_do_horner_va_dinh_ly_bezout.html"],
    ["Kiểm tra chương 13", "13_chia_da_thuc_dinh_ly_va_do_thi_h/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 14,
   "t": "Lũy thừa, căn thức và hàm số mũ (phần 1)",
   "en": "Exponential & logarithmic functions (part 1)",
   "dir": "14_luy_thua_can_thuc_va_ham_so_mu_p",
   "lessons": [
    ["Lũy thừa với số mũ nguyên và căn bậc hai", "14_luy_thua_can_thuc_va_ham_so_mu_p/b1_luy_thua_voi_so_mu_nguyen_va_can.html"],
    ["Lũy thừa với số mũ hữu tỉ", "14_luy_thua_can_thuc_va_ham_so_mu_p/b2_luy_thua_voi_so_mu_huu_ti.html"],
    ["Rút gọn căn thức", "14_luy_thua_can_thuc_va_ham_so_mu_p/b3_rut_gon_can_thuc.html"],
    ["Hàm số mũ và biểu thức mũ", "14_luy_thua_can_thuc_va_ham_so_mu_p/b4_ham_so_mu_va_bieu_thuc_mu.html"],
    ["Đồ thị hàm số mũ và sự tăng trưởng theo thời gian", "14_luy_thua_can_thuc_va_ham_so_mu_p/b5_do_thi_ham_so_mu_va_su_tang_truo.html"],
    ["Suy giảm mũ và viết hàm số mũ", "14_luy_thua_can_thuc_va_ham_so_mu_p/b6_suy_giam_mu_va_viet_ham_so_mu.html"],
    ["Hằng đẳng thức căn bậc hai và liên hệ với giá trị tuyệt đối", "14_luy_thua_can_thuc_va_ham_so_mu_p/b7_hang_dang_thuc_can_bac_hai_va_li.html"],
    ["Kiểm tra chương 14", "14_luy_thua_can_thuc_va_ham_so_mu_p/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 15,
   "t": "Lô-ga-rit và hàm số mũ, hàm số lô-ga-rit (phần 2)",
   "en": "Exponential & logarithmic functions (part 2)",
   "dir": "15_lo_ga_rit_va_ham_so_mu_ham_so_lo",
   "lessons": [
    ["Giải phương trình mũ bằng tính chất lũy thừa", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b1_giai_phuong_trinh_mu_bang_tinh_c.html"],
    ["Mô hình hàm số mũ", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b2_mo_hinh_ham_so_mu.html"],
    ["Phân biệt tăng trưởng tuyến tính và mũ", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b3_phan_biet_tang_truong_tuyen_tinh.html"],
    ["Lô-ga-rit và số e", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b4_lo_ga_rit_va_so_e.html"],
    ["Tính chất của lô-ga-rit và đổi cơ số", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b5_tinh_chat_cua_lo_ga_rit_va_doi_c.html"],
    ["Phương trình lô-ga-rit và phương trình mũ", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b6_phuong_trinh_lo_ga_rit_va_phuong.html"],
    ["Đồ thị hàm số mũ, lô-ga-rit và thang lô-ga-rit", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/b7_do_thi_ham_so_mu_lo_ga_rit_va_th.html"],
    ["Kiểm tra chương 15", "15_lo_ga_rit_va_ham_so_mu_ham_so_lo/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 16,
   "t": "Phương trình và hàm số chứa căn thức",
   "en": "Radical equations & functions",
   "dir": "16_phuong_trinh_va_ham_so_chua_can",
   "lessons": [
    ["Phương trình chứa căn bậc hai", "16_phuong_trinh_va_ham_so_chua_can/b1_phuong_trinh_chua_can_bac_hai.html"],
    ["Nghiệm ngoại lai", "16_phuong_trinh_va_ham_so_chua_can/b2_nghiem_ngoai_lai.html"],
    ["Phương trình căn bậc ba và tập xác định hàm căn", "16_phuong_trinh_va_ham_so_chua_can/b3_phuong_trinh_can_bac_ba_va_tap_x.html"],
    ["Đồ thị hàm số căn thức", "16_phuong_trinh_va_ham_so_chua_can/b4_do_thi_ham_so_can_thuc.html"],
    ["Kiểm tra chương 16", "16_phuong_trinh_va_ham_so_chua_can/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 17,
   "t": "Biểu thức hữu tỉ, phương trình và hàm số hữu tỉ",
   "en": "Rational expressions, equations, & functions",
   "dir": "17_bieu_thuc_huu_ti_phuong_trinh_va",
   "lessons": [
    ["Phân thức đại số và rút gọn phân thức", "17_bieu_thuc_huu_ti_phuong_trinh_va/b1_phan_thuc_dai_so_va_rut_gon_phan.html"],
    ["Nhân, chia, cộng, trừ phân thức", "17_bieu_thuc_huu_ti_phuong_trinh_va/b2_nhan_chia_cong_tru_phan_thuc.html"],
    ["Phương trình hữu tỉ và tương quan tỉ lệ", "17_bieu_thuc_huu_ti_phuong_trinh_va/b3_phuong_trinh_huu_ti_va_tuong_qua.html"],
    ["Tiệm cận và điểm gián đoạn của hàm số hữu tỉ", "17_bieu_thuc_huu_ti_phuong_trinh_va/b4_tiem_can_va_diem_gian_doan_cua_h.html"],
    ["Đồ thị và mô hình hóa bằng hàm số hữu tỉ", "17_bieu_thuc_huu_ti_phuong_trinh_va/b5_do_thi_va_mo_hinh_hoa_bang_ham_s.html"],
    ["Bất phương trình hữu tỉ và phân tích thành phân thức đơn giản", "17_bieu_thuc_huu_ti_phuong_trinh_va/b6_bat_phuong_trinh_huu_ti_va_phan.html"],
    ["Kiểm tra chương 17", "17_bieu_thuc_huu_ti_phuong_trinh_va/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 18,
   "t": "Hàm số lượng giác",
   "en": "Trigonometric functions",
   "dir": "18_ham_so_luong_giac",
   "lessons": [
    ["Radian và đường tròn lượng giác", "18_ham_so_luong_giac/b1_radian_va_duong_tron_luong_giac.html"],
    ["Đồ thị sin, cos, tan và giá trị góc đặc biệt", "18_ham_so_luong_giac/b2_do_thi_sin_cos_tan_va_gia_tri_go.html"],
    ["Hệ thức Pythagore lượng giác", "18_ham_so_luong_giac/b3_he_thuc_pythagore_luong_giac.html"],
    ["Biên độ, đường trung bình và chu kỳ của hàm sin", "18_ham_so_luong_giac/b4_bien_do_duong_trung_binh_va_chu.html"],
    ["Vẽ đồ thị và xây dựng hàm sin", "18_ham_so_luong_giac/b5_ve_do_thi_va_xay_dung_ham_sin.html"],
    ["Hàm lượng giác ngược và phương trình lượng giác", "18_ham_so_luong_giac/b6_ham_luong_giac_nguoc_va_phuong_t.html"],
    ["Công thức cộng và ứng dụng đẳng thức lượng giác", "18_ham_so_luong_giac/b7_cong_thuc_cong_va_ung_dung_dang.html"],
    ["Công thức nhân đôi, hạ bậc và biến đổi tích thành tổng", "18_ham_so_luong_giac/b8_cong_thuc_nhan_doi_ha_bac_va_bie.html"],
    ["Kiểm tra chương 18", "18_ham_so_luong_giac/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 19,
   "t": "Mô hình hóa đại số",
   "en": "Algebraic modeling",
   "dir": "19_mo_hinh_hoa_dai_so",
   "lessons": [
    ["Đổi đơn vị và phân tích thứ nguyên", "19_mo_hinh_hoa_dai_so/b1_doi_don_vi_va_phan_tich_thu_nguy.html"],
    ["Đại lượng và đơn vị phù hợp", "19_mo_hinh_hoa_dai_so/b2_dai_luong_va_don_vi_phu_hop.html"],
    ["Bài toán nhiều đơn vị", "19_mo_hinh_hoa_dai_so/b3_bai_toan_nhieu_don_vi.html"],
    ["Mô hình một biến", "19_mo_hinh_hoa_dai_so/b4_mo_hinh_mot_bien.html"],
    ["Biến đổi công thức", "19_mo_hinh_hoa_dai_so/b5_bien_doi_cong_thuc.html"],
    ["Kiểm tra chương 19", "19_mo_hinh_hoa_dai_so/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 20,
   "t": "Số phức",
   "en": "Complex numbers",
   "dir": "20_so_phuc",
   "lessons": [
    ["Số ảo và số phức", "20_so_phuc/b1_so_ao_va_so_phuc.html"],
    ["Mặt phẳng phức và phép cộng, trừ số phức", "20_so_phuc/b2_mat_phang_phuc_va_phep_cong_tru.html"],
    ["Nhân số phức, số phức liên hợp và phép chia", "20_so_phuc/b3_nhan_so_phuc_so_phuc_lien_hop_va.html"],
    ["Môđun, argument, khoảng cách và trung điểm", "20_so_phuc/b4_modun_argument_khoang_cach_va_tr.html"],
    ["Dạng lượng giác của số phức", "20_so_phuc/b5_dang_luong_giac_cua_so_phuc.html"],
    ["Căn bậc hai số phức và phương trình bậc hai hệ số thực", "20_so_phuc/b6_can_bac_hai_so_phuc_va_phuong_tr.html"],
    ["Kiểm tra chương 20", "20_so_phuc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 21,
   "t": "Các đường conic",
   "en": "Conic sections",
   "dir": "21_cac_duong_conic",
   "lessons": [
    ["Giới thiệu các đường conic và đường tròn", "21_cac_duong_conic/b1_gioi_thieu_cac_duong_conic_va_du.html"],
    ["Phương trình đường tròn", "21_cac_duong_conic/b2_phuong_trinh_duong_tron.html"],
    ["Đường elip: tâm và các bán trục", "21_cac_duong_conic/b3_duong_elip_tam_va_cac_ban_truc.html"],
    ["Tiêu điểm của elip", "21_cac_duong_conic/b4_tieu_diem_cua_elip.html"],
    ["Đường parabol: tiêu điểm và đường chuẩn", "21_cac_duong_conic/b5_duong_parabol_tieu_diem_va_duong.html"],
    ["Đường hypebol", "21_cac_duong_conic/b6_duong_hypebol.html"],
    ["Tiêu điểm của hypebol và hypebol có tâm bất kỳ", "21_cac_duong_conic/b7_tieu_diem_cua_hypebol_va_hypebol.html"],
    ["Nhận dạng đường conic từ phương trình khai triển", "21_cac_duong_conic/b8_nhan_dang_duong_conic_tu_phuong.html"],
    ["Tiếp tuyến chung và giao điểm của đường tròn và hypebol", "21_cac_duong_conic/b9_tiep_tuyen_chung_va_giao_diem_cu.html"],
    ["Kiểm tra chương 21", "21_cac_duong_conic/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 22,
   "t": "Chuỗi, tổng và quy nạp",
   "en": "Series & induction",
   "dir": "22_chuoi_tong_va_quy_nap",
   "lessons": [
    ["Ký hiệu tổng sigma", "22_chuoi_tong_va_quy_nap/b1_ky_hieu_tong_sigma.html"],
    ["Chuỗi số học hữu hạn", "22_chuoi_tong_va_quy_nap/b2_chuoi_so_hoc_huu_han.html"],
    ["Ôn tập cấp số nhân", "22_chuoi_tong_va_quy_nap/b3_on_tap_cap_so_nhan.html"],
    ["Chuỗi nhân hữu hạn và bài toán thực tế", "22_chuoi_tong_va_quy_nap/b4_chuoi_nhan_huu_han_va_bai_toan_t.html"],
    ["Ký hiệu sigma nâng cao và tổng riêng", "22_chuoi_tong_va_quy_nap/b5_ky_hieu_sigma_nang_cao_va_tong_r.html"],
    ["Chuỗi nhân vô hạn và ứng dụng", "22_chuoi_tong_va_quy_nap/b6_chuoi_nhan_vo_han_va_ung_dung.html"],
    ["Suy luận quy nạp và suy diễn", "22_chuoi_tong_va_quy_nap/b7_suy_luan_quy_nap_va_suy_dien.html"],
    ["Quy nạp toán học và tổng bình phương", "22_chuoi_tong_va_quy_nap/b8_quy_nap_toan_hoc_va_tong_binh_ph.html"],
    ["Kiểm tra chương 22", "22_chuoi_tong_va_quy_nap/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 23,
   "t": "Vectơ",
   "en": "Vectors",
   "dir": "23_vecto",
   "lessons": [
    ["Khái niệm vectơ và thành phần", "23_vecto/b1_khai_niem_vecto_va_thanh_phan.html"],
    ["Độ dài của vectơ", "23_vecto/b2_do_dai_cua_vecto.html"],
    ["Nhân vectơ với một số", "23_vecto/b3_nhan_vecto_voi_mot_so.html"],
    ["Cộng, trừ vectơ và phép toán hỗn hợp", "23_vecto/b4_cong_tru_vecto_va_phep_toan_hon.html"],
    ["Vectơ đơn vị", "23_vecto/b5_vecto_don_vi.html"],
    ["Độ dài và hướng của vectơ", "23_vecto/b6_do_dai_va_huong_cua_vecto.html"],
    ["Tọa độ vectơ từ độ dài và hướng", "23_vecto/b7_toa_do_vecto_tu_do_dai_va_huong.html"],
    ["Cộng vectơ theo độ dài và hướng", "23_vecto/b8_cong_vecto_theo_do_dai_va_huong.html"],
    ["Ứng dụng của vectơ", "23_vecto/b9_ung_dung_cua_vecto.html"],
    ["Kiểm tra chương 23", "23_vecto/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 24,
   "t": "Ma trận",
   "en": "Matrices",
   "dir": "24_ma_tran",
   "lessons": [
    ["Giới thiệu ma trận", "24_ma_tran/b1_gioi_thieu_ma_tran.html"],
    ["Ma trận biểu diễn hệ phương trình và phép biến đổi dòng", "24_ma_tran/b2_ma_tran_bieu_dien_he_phuong_trin.html"],
    ["Cộng, trừ ma trận và nhân ma trận với một số", "24_ma_tran/b3_cong_tru_ma_tran_va_nhan_ma_tran.html"],
    ["Nhân hai ma trận", "24_ma_tran/b4_nhan_hai_ma_tran.html"],
    ["Tính chất của phép nhân ma trận", "24_ma_tran/b5_tinh_chat_cua_phep_nhan_ma_tran.html"],
    ["Ma trận như phép biến đổi", "24_ma_tran/b6_ma_tran_nhu_phep_bien_doi.html"],
    ["Định thức và ma trận nghịch đảo cấp 2", "24_ma_tran/b7_dinh_thuc_va_ma_tran_nghich_dao.html"],
    ["Định thức và nghịch đảo của ma trận cấp 3", "24_ma_tran/b8_dinh_thuc_va_nghich_dao_cua_ma_t.html"],
    ["Giải hệ phương trình bằng ma trận nghịch đảo và ứng dụng", "24_ma_tran/b9_giai_he_phuong_trinh_bang_ma_tra.html"],
    ["Kiểm tra chương 24", "24_ma_tran/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
