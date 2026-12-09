/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Giải tích 1",
 "brand": "∫ Giải tích 1",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Giới hạn",
   "en": "Limits",
   "dir": "01_gioi_han",
   "lessons": [
    ["Giới thiệu giới hạn", "01_gioi_han/b1_gioi_thieu_gioi_han.html"],
    ["Ước lượng giới hạn từ đồ thị và bảng giá trị", "01_gioi_han/b2_uoc_luong_gioi_han_tu_do_thi_va.html"],
    ["Định nghĩa giới hạn bằng ε–δ", "01_gioi_han/b3_dinh_nghia_gioi_han_bang.html"],
    ["Tính chất của giới hạn và phép thế trực tiếp", "01_gioi_han/b4_tinh_chat_cua_gioi_han_va_phep_t.html"],
    ["Khử dạng vô định bằng biến đổi đại số", "01_gioi_han/b5_khu_dang_vo_dinh_bang_bien_doi_d.html"],
    ["Định lý kẹp", "01_gioi_han/b6_dinh_ly_kep.html"],
    ["Kiểm tra chương 1", "01_gioi_han/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Liên tục",
   "en": "Continuity",
   "dir": "02_lien_tuc",
   "lessons": [
    ["Liên tục tại một điểm", "02_lien_tuc/b1_lien_tuc_tai_mot_diem.html"],
    ["Các loại gián đoạn", "02_lien_tuc/b2_cac_loai_gian_doan.html"],
    ["Liên tục trên một khoảng và khử gián đoạn", "02_lien_tuc/b3_lien_tuc_tren_mot_khoang_va_khu.html"],
    ["Giới hạn vô cực và tiệm cận đứng", "02_lien_tuc/b4_gioi_han_vo_cuc_va_tiem_can_dung.html"],
    ["Giới hạn tại vô cực và tiệm cận ngang", "02_lien_tuc/b5_gioi_han_tai_vo_cuc_va_tiem_can.html"],
    ["Định lý giá trị trung gian", "02_lien_tuc/b6_dinh_ly_gia_tri_trung_gian.html"],
    ["Kiểm tra chương 2", "02_lien_tuc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Đạo hàm: định nghĩa",
   "en": "Derivatives: definition",
   "dir": "03_dao_ham_dinh_nghia",
   "lessons": [
    ["Tốc độ thay đổi trung bình và tức thời", "03_dao_ham_dinh_nghia/b1_toc_do_thay_doi_trung_binh_va_tu.html"],
    ["Cát tuyến và tiếp tuyến", "03_dao_ham_dinh_nghia/b2_cat_tuyen_va_tiep_tuyen.html"],
    ["Định nghĩa đạo hàm", "03_dao_ham_dinh_nghia/b3_dinh_nghia_dao_ham.html"],
    ["Ước lượng đạo hàm từ bảng và đồ thị", "03_dao_ham_dinh_nghia/b4_uoc_luong_dao_ham_tu_bang_va_do.html"],
    ["Khả vi và liên tục", "03_dao_ham_dinh_nghia/b5_kha_vi_va_lien_tuc.html"],
    ["Kiểm tra chương 3", "03_dao_ham_dinh_nghia/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Quy tắc tính đạo hàm",
   "en": "Basic differentiation rules",
   "dir": "04_quy_tac_tinh_dao_ham",
   "lessons": [
    ["Quy tắc lũy thừa", "04_quy_tac_tinh_dao_ham/b1_quy_tac_luy_thua.html"],
    ["Đạo hàm của hằng số, tổng, hiệu và tích với hằng số", "04_quy_tac_tinh_dao_ham/b2_dao_ham_cua_hang_so_tong_hieu_va.html"],
    ["Đạo hàm của sin x, cos x, eˣ và ln x", "04_quy_tac_tinh_dao_ham/b3_dao_ham_cua_sin_x_cos_x_e_va_ln.html"],
    ["Quy tắc tích", "04_quy_tac_tinh_dao_ham/b4_quy_tac_tich.html"],
    ["Quy tắc thương", "04_quy_tac_tinh_dao_ham/b5_quy_tac_thuong.html"],
    ["Đạo hàm của tan x, cot x, sec x và csc x", "04_quy_tac_tinh_dao_ham/b6_dao_ham_cua_tan_x_cot_x_sec_x_va.html"],
    ["Kiểm tra chương 4", "04_quy_tac_tinh_dao_ham/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Quy tắc dây chuyền và chủ đề nâng cao",
   "en": "Chain rule and advanced topics",
   "dir": "05_quy_tac_day_chuyen_va_chu_de_nan",
   "lessons": [
    ["Quy tắc dây chuyền", "05_quy_tac_day_chuyen_va_chu_de_nan/b1_quy_tac_day_chuyen.html"],
    ["Đạo hàm hàm ẩn", "05_quy_tac_day_chuyen_va_chu_de_nan/b2_dao_ham_ham_an.html"],
    ["Đạo hàm của hàm ngược", "05_quy_tac_day_chuyen_va_chu_de_nan/b3_dao_ham_cua_ham_nguoc.html"],
    ["Đạo hàm hàm lượng giác ngược", "05_quy_tac_day_chuyen_va_chu_de_nan/b4_dao_ham_ham_luong_giac_nguoc.html"],
    ["Đạo hàm cấp hai và cấp cao", "05_quy_tac_day_chuyen_va_chu_de_nan/b5_dao_ham_cap_hai_va_cap_cao.html"],
    ["Đạo hàm logarit", "05_quy_tac_day_chuyen_va_chu_de_nan/b6_dao_ham_logarit.html"],
    ["Kiểm tra chương 5", "05_quy_tac_day_chuyen_va_chu_de_nan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Ứng dụng của đạo hàm",
   "en": "Applications of derivatives",
   "dir": "06_ung_dung_cua_dao_ham",
   "lessons": [
    ["Ý nghĩa của đạo hàm trong thực tế", "06_ung_dung_cua_dao_ham/b1_y_nghia_cua_dao_ham_trong_thuc_t.html"],
    ["Chuyển động thẳng: vị trí, vận tốc, gia tốc", "06_ung_dung_cua_dao_ham/b2_chuyen_dong_thang_vi_tri_van_toc.html"],
    ["Ứng dụng ngoài chuyển động", "06_ung_dung_cua_dao_ham/b3_ung_dung_ngoai_chuyen_dong.html"],
    ["Tốc độ liên quan", "06_ung_dung_cua_dao_ham/b4_toc_do_lien_quan.html"],
    ["Xấp xỉ tuyến tính", "06_ung_dung_cua_dao_ham/b5_xap_xi_tuyen_tinh.html"],
    ["Quy tắc L’Hôpital", "06_ung_dung_cua_dao_ham/b6_quy_tac_l_hopital.html"],
    ["Kiểm tra chương 6", "06_ung_dung_cua_dao_ham/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Khảo sát hàm số",
   "en": "Analyzing functions",
   "dir": "07_khao_sat_ham_so",
   "lessons": [
    ["Định lý giá trị trung bình", "07_khao_sat_ham_so/b1_dinh_ly_gia_tri_trung_binh.html"],
    ["Điểm tới hạn và định lý giá trị cực trị", "07_khao_sat_ham_so/b2_diem_toi_han_va_dinh_ly_gia_tri.html"],
    ["Khoảng đồng biến, nghịch biến", "07_khao_sat_ham_so/b3_khoang_dong_bien_nghich_bien.html"],
    ["Cực trị địa phương", "07_khao_sat_ham_so/b4_cuc_tri_dia_phuong.html"],
    ["Giá trị lớn nhất và nhỏ nhất trên đoạn", "07_khao_sat_ham_so/b5_gia_tri_lon_nhat_va_nho_nhat_tre.html"],
    ["Tính lồi, lõm và điểm uốn", "07_khao_sat_ham_so/b6_tinh_loi_lom_va_diem_uon.html"],
    ["Kiểm định bằng đạo hàm cấp hai", "07_khao_sat_ham_so/b7_kiem_dinh_bang_dao_ham_cap_hai.html"],
    ["Kiểm tra chương 7", "07_khao_sat_ham_so/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Đồ thị và tối ưu hóa",
   "en": "Curve sketching and optimization",
   "dir": "08_do_thi_va_toi_uu_hoa",
   "lessons": [
    ["Phác họa đồ thị hàm số", "08_do_thi_va_toi_uu_hoa/b1_phac_hoa_do_thi_ham_so.html"],
    ["Mối liên hệ giữa f, f′ và f″", "08_do_thi_va_toi_uu_hoa/b2_moi_lien_he_giua_f_f_va_f.html"],
    ["Bài toán tối ưu hóa", "08_do_thi_va_toi_uu_hoa/b3_bai_toan_toi_uu_hoa.html"],
    ["Tối ưu hóa trong hình học và kinh tế", "08_do_thi_va_toi_uu_hoa/b4_toi_uu_hoa_trong_hinh_hoc_va_kin.html"],
    ["Khảo sát quan hệ ẩn", "08_do_thi_va_toi_uu_hoa/b5_khao_sat_quan_he_an.html"],
    ["Kiểm tra chương 8", "08_do_thi_va_toi_uu_hoa/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Tích phân: tích lũy và tổng Riemann",
   "en": "Integrals: accumulation and Riemann sums",
   "dir": "09_tich_phan_tich_luy_va_tong_riema",
   "lessons": [
    ["Tích lũy sự thay đổi", "09_tich_phan_tich_luy_va_tong_riema/b1_tich_luy_su_thay_doi.html"],
    ["Xấp xỉ bằng tổng Riemann", "09_tich_phan_tich_luy_va_tong_riema/b2_xap_xi_bang_tong_riemann.html"],
    ["Ký hiệu tổng Σ", "09_tich_phan_tich_luy_va_tong_riema/b3_ky_hieu_tong.html"],
    ["Tổng Riemann viết bằng ký hiệu Σ", "09_tich_phan_tich_luy_va_tong_riema/b4_tong_riemann_viet_bang_ky_hieu.html"],
    ["Định nghĩa tích phân xác định", "09_tich_phan_tich_luy_va_tong_riema/b5_dinh_nghia_tich_phan_xac_dinh.html"],
    ["Kiểm tra chương 9", "09_tich_phan_tich_luy_va_tong_riema/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Định lý cơ bản và nguyên hàm",
   "en": "Fundamental theorem and antiderivatives",
   "dir": "10_dinh_ly_co_ban_va_nguyen_ham",
   "lessons": [
    ["Hàm tích lũy và định lý cơ bản của giải tích", "10_dinh_ly_co_ban_va_nguyen_ham/b1_ham_tich_luy_va_dinh_ly_co_ban_c.html"],
    ["Hành vi của hàm tích lũy", "10_dinh_ly_co_ban_va_nguyen_ham/b2_hanh_vi_cua_ham_tich_luy.html"],
    ["Tính chất của tích phân xác định", "10_dinh_ly_co_ban_va_nguyen_ham/b3_tinh_chat_cua_tich_phan_xac_dinh.html"],
    ["Tính tích phân xác định bằng định lý cơ bản", "10_dinh_ly_co_ban_va_nguyen_ham/b4_tinh_tich_phan_xac_dinh_bang_din.html"],
    ["Quy tắc lũy thừa ngược và nguyên hàm", "10_dinh_ly_co_ban_va_nguyen_ham/b5_quy_tac_luy_thua_nguoc_va_nguyen.html"],
    ["Nguyên hàm các hàm thường gặp", "10_dinh_ly_co_ban_va_nguyen_ham/b6_nguyen_ham_cac_ham_thuong_gap.html"],
    ["Phương pháp đổi biến số", "10_dinh_ly_co_ban_va_nguyen_ham/b7_phuong_phap_doi_bien_so.html"],
    ["Kiểm tra chương 10", "10_dinh_ly_co_ban_va_nguyen_ham/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Ứng dụng của tích phân",
   "en": "Applications of integrals",
   "dir": "11_ung_dung_cua_tich_phan",
   "lessons": [
    ["Giá trị trung bình của hàm số", "11_ung_dung_cua_tich_phan/b1_gia_tri_trung_binh_cua_ham_so.html"],
    ["Chuyển động thẳng và tích phân", "11_ung_dung_cua_tich_phan/b2_chuyen_dong_thang_va_tich_phan.html"],
    ["Ứng dụng ngoài chuyển động", "11_ung_dung_cua_tich_phan/b3_ung_dung_ngoai_chuyen_dong.html"],
    ["Diện tích giữa hai đường cong", "11_ung_dung_cua_tich_phan/b4_dien_tich_giua_hai_duong_cong.html"],
    ["Diện tích theo trục y và nhiều giao điểm", "11_ung_dung_cua_tich_phan/b5_dien_tich_theo_truc_y_va_nhieu_g.html"],
    ["Thể tích với thiết diện đã biết", "11_ung_dung_cua_tich_phan/b6_the_tich_voi_thiet_dien_da_biet.html"],
    ["Thể tích vật tròn xoay: phương pháp đĩa", "11_ung_dung_cua_tich_phan/b7_the_tich_vat_tron_xoay_phuong_ph.html"],
    ["Thể tích vật tròn xoay: phương pháp vòng đệm", "11_ung_dung_cua_tich_phan/b8_the_tich_vat_tron_xoay_phuong_ph.html"],
    ["Kiểm tra chương 11", "11_ung_dung_cua_tich_phan/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
