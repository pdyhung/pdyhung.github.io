/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Giải tích 2",
 "brand": "∑ Giải tích 2",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Ôn tập tích phân",
   "en": "Integrals review",
   "dir": "01_on_tap_tich_phan",
   "lessons": [
    ["Tổng Riemann và tích phân xác định", "01_on_tap_tich_phan/b1_tong_riemann_va_tich_phan_xac_di.html"],
    ["Định lý cơ bản và hàm tích lũy", "01_on_tap_tich_phan/b2_dinh_ly_co_ban_va_ham_tich_luy.html"],
    ["Tính chất của tích phân xác định", "01_on_tap_tich_phan/b3_tinh_chat_cua_tich_phan_xac_dinh.html"],
    ["Nguyên hàm các hàm thường gặp", "01_on_tap_tich_phan/b4_nguyen_ham_cac_ham_thuong_gap.html"],
    ["Tích phân xác định của các hàm thường gặp", "01_on_tap_tich_phan/b5_tich_phan_xac_dinh_cua_cac_ham_t.html"],
    ["Kiểm tra chương 1", "01_on_tap_tich_phan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Kỹ thuật tính tích phân",
   "en": "Integration techniques",
   "dir": "02_ky_thuat_tinh_tich_phan",
   "lessons": [
    ["Phương pháp đổi biến số", "02_ky_thuat_tinh_tich_phan/b1_phuong_phap_doi_bien_so.html"],
    ["Chia đa thức và hoàn thành bình phương", "02_ky_thuat_tinh_tich_phan/b2_chia_da_thuc_va_hoan_thanh_binh.html"],
    ["Tích phân dùng công thức lượng giác", "02_ky_thuat_tinh_tich_phan/b3_tich_phan_dung_cong_thuc_luong_g.html"],
    ["Đổi biến lượng giác", "02_ky_thuat_tinh_tich_phan/b4_doi_bien_luong_giac.html"],
    ["Tích phân từng phần", "02_ky_thuat_tinh_tich_phan/b5_tich_phan_tung_phan.html"],
    ["Phân tích thành phân thức đơn giản", "02_ky_thuat_tinh_tich_phan/b6_phan_tich_thanh_phan_thuc_don_gi.html"],
    ["Tích phân suy rộng", "02_ky_thuat_tinh_tich_phan/b7_tich_phan_suy_rong.html"],
    ["Kiểm tra chương 2", "02_ky_thuat_tinh_tich_phan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Phương trình vi phân",
   "en": "Differential equations",
   "dir": "03_phuong_trinh_vi_phan",
   "lessons": [
    ["Giới thiệu và kiểm tra nghiệm", "03_phuong_trinh_vi_phan/b1_gioi_thieu_va_kiem_tra_nghiem.html"],
    ["Trường hướng", "03_phuong_trinh_vi_phan/b2_truong_huong.html"],
    ["Phương pháp Euler", "03_phuong_trinh_vi_phan/b3_phuong_phap_euler.html"],
    ["Phương trình tách biến", "03_phuong_trinh_vi_phan/b4_phuong_trinh_tach_bien.html"],
    ["Nghiệm riêng và bài toán giá trị đầu", "03_phuong_trinh_vi_phan/b5_nghiem_rieng_va_bai_toan_gia_tri.html"],
    ["Mô hình tăng trưởng mũ", "03_phuong_trinh_vi_phan/b6_mo_hinh_tang_truong_mu.html"],
    ["Mô hình logistic", "03_phuong_trinh_vi_phan/b7_mo_hinh_logistic.html"],
    ["Kiểm tra chương 3", "03_phuong_trinh_vi_phan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Ứng dụng của tích phân",
   "en": "Applications of integrals",
   "dir": "04_ung_dung_cua_tich_phan",
   "lessons": [
    ["Giá trị trung bình, chuyển động và tích lũy", "04_ung_dung_cua_tich_phan/b1_gia_tri_trung_binh_chuyen_dong_v.html"],
    ["Diện tích giữa các đường cong", "04_ung_dung_cua_tich_phan/b2_dien_tich_giua_cac_duong_cong.html"],
    ["Thể tích: thiết diện vuông và chữ nhật", "04_ung_dung_cua_tich_phan/b3_the_tich_thiet_dien_vuong_va_chu.html"],
    ["Thể tích: thiết diện tam giác và nửa hình tròn", "04_ung_dung_cua_tich_phan/b4_the_tich_thiet_dien_tam_giac_va.html"],
    ["Phương pháp đĩa quanh các trục", "04_ung_dung_cua_tich_phan/b5_phuong_phap_dia_quanh_cac_truc.html"],
    ["Phương pháp vòng đệm quanh các trục", "04_ung_dung_cua_tich_phan/b6_phuong_phap_vong_dem_quanh_cac_t.html"],
    ["Độ dài cung", "04_ung_dung_cua_tich_phan/b7_do_dai_cung.html"],
    ["Kiểm tra chương 4", "04_ung_dung_cua_tich_phan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Phương trình tham số và hàm vectơ",
   "en": "Parametric equations and vector-valued functions",
   "dir": "05_phuong_trinh_tham_so_va_ham_vect",
   "lessons": [
    ["Giới thiệu phương trình tham số", "05_phuong_trinh_tham_so_va_ham_vect/b1_gioi_thieu_phuong_trinh_tham_so.html"],
    ["Đạo hàm của đường tham số", "05_phuong_trinh_tham_so_va_ham_vect/b2_dao_ham_cua_duong_tham_so.html"],
    ["Độ dài cung của đường tham số", "05_phuong_trinh_tham_so_va_ham_vect/b3_do_dai_cung_cua_duong_tham_so.html"],
    ["Hàm vectơ: đạo hàm và tích phân", "05_phuong_trinh_tham_so_va_ham_vect/b4_ham_vecto_dao_ham_va_tich_phan.html"],
    ["Chuyển động trong mặt phẳng", "05_phuong_trinh_tham_so_va_ham_vect/b5_chuyen_dong_trong_mat_phang.html"],
    ["Kiểm tra chương 5", "05_phuong_trinh_tham_so_va_ham_vect/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Tọa độ cực",
   "en": "Polar coordinates",
   "dir": "06_toa_do_cuc",
   "lessons": [
    ["Tọa độ cực", "06_toa_do_cuc/b1_toa_do_cuc.html"],
    ["Đồ thị hàm số trong tọa độ cực", "06_toa_do_cuc/b2_do_thi_ham_so_trong_toa_do_cuc.html"],
    ["Đạo hàm của hàm số cực", "06_toa_do_cuc/b3_dao_ham_cua_ham_so_cuc.html"],
    ["Diện tích miền cực giới hạn bởi một đường", "06_toa_do_cuc/b4_dien_tich_mien_cuc_gioi_han_boi.html"],
    ["Diện tích giữa hai đường cong cực", "06_toa_do_cuc/b5_dien_tich_giua_hai_duong_cong_cu.html"],
    ["Kiểm tra chương 6", "06_toa_do_cuc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Chuỗi số và các tiêu chuẩn hội tụ",
   "en": "Infinite series and convergence tests",
   "dir": "07_chuoi_so_va_cac_tieu_chuan_hoi_t",
   "lessons": [
    ["Chuỗi vô hạn: hội tụ và phân kỳ", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b1_chuoi_vo_han_hoi_tu_va_phan_ky.html"],
    ["Chuỗi hình học", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b2_chuoi_hinh_hoc.html"],
    ["Chuỗi lồng và tiêu chuẩn số hạng thứ n", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b3_chuoi_long_va_tieu_chuan_so_hang.html"],
    ["Tiêu chuẩn tích phân và chuỗi p", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b4_tieu_chuan_tich_phan_va_chuoi_p.html"],
    ["Tiêu chuẩn so sánh", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b5_tieu_chuan_so_sanh.html"],
    ["Chuỗi đan dấu và ước lượng sai số", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b6_chuoi_dan_dau_va_uoc_luong_sai_s.html"],
    ["Tiêu chuẩn tỉ số, hội tụ tuyệt đối và có điều kiện", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/b7_tieu_chuan_ti_so_hoi_tu_tuyet_do.html"],
    ["Kiểm tra chương 7", "07_chuoi_so_va_cac_tieu_chuan_hoi_t/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Chuỗi Taylor và chuỗi lũy thừa",
   "en": "Taylor and power series",
   "dir": "08_chuoi_taylor_va_chuoi_luy_thua",
   "lessons": [
    ["Đa thức Taylor và Maclaurin", "08_chuoi_taylor_va_chuoi_luy_thua/b1_da_thuc_taylor_va_maclaurin.html"],
    ["Sai số Lagrange", "08_chuoi_taylor_va_chuoi_luy_thua/b2_sai_so_lagrange.html"],
    ["Chuỗi lũy thừa và khoảng hội tụ", "08_chuoi_taylor_va_chuoi_luy_thua/b3_chuoi_luy_thua_va_khoang_hoi_tu.html"],
    ["Biểu diễn hàm bằng chuỗi hình học", "08_chuoi_taylor_va_chuoi_luy_thua/b4_bieu_dien_ham_bang_chuoi_hinh_ho.html"],
    ["Đạo hàm và tích phân chuỗi lũy thừa", "08_chuoi_taylor_va_chuoi_luy_thua/b5_dao_ham_va_tich_phan_chuoi_luy_t.html"],
    ["Chuỗi Maclaurin của eˣ, sin x và cos x", "08_chuoi_taylor_va_chuoi_luy_thua/b6_chuoi_maclaurin_cua_e_sin_x_va_c.html"],
    ["Kiểm tra chương 8", "08_chuoi_taylor_va_chuoi_luy_thua/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
