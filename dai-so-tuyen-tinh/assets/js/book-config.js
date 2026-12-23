/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Đại số tuyến tính",
 "brand": "🧭 Đại số tuyến tính",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Vectơ trong không gian Rⁿ",
   "en": "Vectors",
   "dir": "01_vecto_trong_khong_gian_r",
   "lessons": [
    ["Vectơ và không gian tọa độ", "01_vecto_trong_khong_gian_r/b1_vecto_va_khong_gian_toa_do.html"],
    ["Cộng vectơ và nhân vectơ với một số", "01_vecto_trong_khong_gian_r/b2_cong_vecto_va_nhan_vecto_voi_mot.html"],
    ["Vectơ đơn vị và độ dài", "01_vecto_trong_khong_gian_r/b3_vecto_don_vi_va_do_dai.html"],
    ["Bài toán ứng dụng của vectơ", "01_vecto_trong_khong_gian_r/b4_bai_toan_ung_dung_cua_vecto.html"],
    ["Biểu diễn tham số của đường thẳng", "01_vecto_trong_khong_gian_r/b5_bieu_dien_tham_so_cua_duong_than.html"],
    ["Kiểm tra chương 1", "01_vecto_trong_khong_gian_r/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Không gian sinh, độc lập tuyến tính và cơ sở",
   "en": "Span, linear independence and basis",
   "dir": "02_khong_gian_sinh_doc_lap_tuyen_ti",
   "lessons": [
    ["Tổ hợp tuyến tính", "02_khong_gian_sinh_doc_lap_tuyen_ti/b1_to_hop_tuyen_tinh.html"],
    ["Không gian sinh", "02_khong_gian_sinh_doc_lap_tuyen_ti/b2_khong_gian_sinh.html"],
    ["Phụ thuộc và độc lập tuyến tính", "02_khong_gian_sinh_doc_lap_tuyen_ti/b3_phu_thuoc_va_doc_lap_tuyen_tinh.html"],
    ["Kiểm tra độc lập tuyến tính", "02_khong_gian_sinh_doc_lap_tuyen_ti/b4_kiem_tra_doc_lap_tuyen_tinh.html"],
    ["Không gian con", "02_khong_gian_sinh_doc_lap_tuyen_ti/b5_khong_gian_con.html"],
    ["Cơ sở của không gian con", "02_khong_gian_sinh_doc_lap_tuyen_ti/b6_co_so_cua_khong_gian_con.html"],
    ["Kiểm tra chương 2", "02_khong_gian_sinh_doc_lap_tuyen_ti/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Tích vô hướng và tích có hướng",
   "en": "Dot and cross products",
   "dir": "03_tich_vo_huong_va_tich_co_huong",
   "lessons": [
    ["Tích vô hướng và độ dài vectơ", "03_tich_vo_huong_va_tich_co_huong/b1_tich_vo_huong_va_do_dai_vecto.html"],
    ["Bất đẳng thức Cauchy–Schwarz và bất đẳng thức tam giác", "03_tich_vo_huong_va_tich_co_huong/b2_bat_dang_thuc_cauchy_schwarz_va.html"],
    ["Góc giữa hai vectơ", "03_tich_vo_huong_va_tich_co_huong/b3_goc_giua_hai_vecto.html"],
    ["Phương trình mặt phẳng và vectơ pháp tuyến", "03_tich_vo_huong_va_tich_co_huong/b4_phuong_trinh_mat_phang_va_vecto.html"],
    ["Tích có hướng", "03_tich_vo_huong_va_tich_co_huong/b5_tich_co_huong.html"],
    ["So sánh hai tích và tích bội ba", "03_tich_vo_huong_va_tich_co_huong/b6_so_sanh_hai_tich_va_tich_boi_ba.html"],
    ["Khoảng cách từ điểm đến mặt phẳng", "03_tich_vo_huong_va_tich_co_huong/b7_khoang_cach_tu_diem_den_mat_phan.html"],
    ["Kiểm tra chương 3", "03_tich_vo_huong_va_tich_co_huong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Giải hệ phương trình bằng phép khử",
   "en": "Matrices for solving systems by elimination",
   "dir": "04_giai_he_phuong_trinh_bang_phep_k",
   "lessons": [
    ["Ma trận mở rộng và phép biến đổi dòng", "04_giai_he_phuong_trinh_bang_phep_k/b1_ma_tran_mo_rong_va_phep_bien_doi.html"],
    ["Dạng bậc thang rút gọn", "04_giai_he_phuong_trinh_bang_phep_k/b2_dang_bac_thang_rut_gon.html"],
    ["Hệ vô số nghiệm và nghiệm dạng vectơ", "04_giai_he_phuong_trinh_bang_phep_k/b3_he_vo_so_nghiem_va_nghiem_dang_v.html"],
    ["Hệ vô nghiệm và biện luận số nghiệm", "04_giai_he_phuong_trinh_bang_phep_k/b4_he_vo_nghiem_va_bien_luan_so_ngh.html"],
    ["Kiểm tra chương 4", "04_giai_he_phuong_trinh_bang_phep_k/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Không gian nghiệm và không gian cột",
   "en": "Null space and column space",
   "dir": "05_khong_gian_nghiem_va_khong_gian",
   "lessons": [
    ["Tích ma trận với vectơ", "05_khong_gian_nghiem_va_khong_gian/b1_tich_ma_tran_voi_vecto.html"],
    ["Không gian nghiệm của ma trận", "05_khong_gian_nghiem_va_khong_gian/b2_khong_gian_nghiem_cua_ma_tran.html"],
    ["Không gian nghiệm và độc lập tuyến tính", "05_khong_gian_nghiem_va_khong_gian/b3_khong_gian_nghiem_va_doc_lap_tuy.html"],
    ["Không gian cột của ma trận", "05_khong_gian_nghiem_va_khong_gian/b4_khong_gian_cot_cua_ma_tran.html"],
    ["Cơ sở của không gian cột", "05_khong_gian_nghiem_va_khong_gian/b5_co_so_cua_khong_gian_cot.html"],
    ["Số chiều, hạng và số khuyết", "05_khong_gian_nghiem_va_khong_gian/b6_so_chieu_hang_va_so_khuyet.html"],
    ["Kiểm tra chương 5", "05_khong_gian_nghiem_va_khong_gian/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Biến đổi tuyến tính",
   "en": "Linear transformations",
   "dir": "06_bien_doi_tuyen_tinh",
   "lessons": [
    ["Hàm số và biến đổi vectơ", "06_bien_doi_tuyen_tinh/b1_ham_so_va_bien_doi_vecto.html"],
    ["Biến đổi tuyến tính", "06_bien_doi_tuyen_tinh/b2_bien_doi_tuyen_tinh.html"],
    ["Ma trận của biến đổi tuyến tính", "06_bien_doi_tuyen_tinh/b3_ma_tran_cua_bien_doi_tuyen_tinh.html"],
    ["Ảnh, tạo ảnh và hạt nhân", "06_bien_doi_tuyen_tinh/b4_anh_tao_anh_va_hat_nhan.html"],
    ["Phép co giãn và phép đối xứng", "06_bien_doi_tuyen_tinh/b5_phep_co_gian_va_phep_doi_xung.html"],
    ["Phép quay trong R² và R³", "06_bien_doi_tuyen_tinh/b6_phep_quay_trong_r_va_r.html"],
    ["Phép chiếu lên đường thẳng", "06_bien_doi_tuyen_tinh/b7_phep_chieu_len_duong_thang.html"],
    ["Kiểm tra chương 6", "06_bien_doi_tuyen_tinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Nhân ma trận và biến đổi ngược",
   "en": "Matrix multiplication and inverse transformations",
   "dir": "07_nhan_ma_tran_va_bien_doi_nguoc",
   "lessons": [
    ["Tổng và bội của biến đổi tuyến tính", "07_nhan_ma_tran_va_bien_doi_nguoc/b1_tong_va_boi_cua_bien_doi_tuyen_t.html"],
    ["Hợp thành và tích hai ma trận", "07_nhan_ma_tran_va_bien_doi_nguoc/b2_hop_thanh_va_tich_hai_ma_tran.html"],
    ["Tính chất của phép nhân ma trận", "07_nhan_ma_tran_va_bien_doi_nguoc/b3_tinh_chat_cua_phep_nhan_ma_tran.html"],
    ["Hàm ngược và tính khả nghịch", "07_nhan_ma_tran_va_bien_doi_nguoc/b4_ham_nguoc_va_tinh_kha_nghich.html"],
    ["Toàn ánh và đơn ánh", "07_nhan_ma_tran_va_bien_doi_nguoc/b5_toan_anh_va_don_anh.html"],
    ["Tập nghiệm của Ax = b và điều kiện khả nghịch", "07_nhan_ma_tran_va_bien_doi_nguoc/b6_tap_nghiem_cua_ax_b_va_dieu_kien.html"],
    ["Kiểm tra chương 7", "07_nhan_ma_tran_va_bien_doi_nguoc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 8,
   "t": "Ma trận nghịch đảo và định thức",
   "en": "Inverses and determinants",
   "dir": "08_ma_tran_nghich_dao_va_dinh_thuc",
   "lessons": [
    ["Tìm ma trận nghịch đảo bằng phép khử", "08_ma_tran_nghich_dao_va_dinh_thuc/b1_tim_ma_tran_nghich_dao_bang_phep.html"],
    ["Định thức và nghịch đảo cấp hai", "08_ma_tran_nghich_dao_va_dinh_thuc/b2_dinh_thuc_va_nghich_dao_cap_hai.html"],
    ["Định thức cấp ba và quy tắc Sarrus", "08_ma_tran_nghich_dao_va_dinh_thuc/b3_dinh_thuc_cap_ba_va_quy_tac_sarr.html"],
    ["Định thức cấp n và khai triển theo dòng, cột", "08_ma_tran_nghich_dao_va_dinh_thuc/b4_dinh_thuc_cap_n_va_khai_trien_th.html"],
    ["Định thức và phép biến đổi dòng", "08_ma_tran_nghich_dao_va_dinh_thuc/b5_dinh_thuc_va_phep_bien_doi_dong.html"],
    ["Định thức của ma trận tam giác", "08_ma_tran_nghich_dao_va_dinh_thuc/b6_dinh_thuc_cua_ma_tran_tam_giac.html"],
    ["Định thức, diện tích và hệ số co giãn", "08_ma_tran_nghich_dao_va_dinh_thuc/b7_dinh_thuc_dien_tich_va_he_so_co.html"],
    ["Kiểm tra chương 8", "08_ma_tran_nghich_dao_va_dinh_thuc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 9,
   "t": "Ma trận chuyển vị",
   "en": "Transpose of a matrix",
   "dir": "09_ma_tran_chuyen_vi",
   "lessons": [
    ["Ma trận chuyển vị và định thức", "09_ma_tran_chuyen_vi/b1_ma_tran_chuyen_vi_va_dinh_thuc.html"],
    ["Chuyển vị của tích, tổng và nghịch đảo", "09_ma_tran_chuyen_vi/b2_chuyen_vi_cua_tich_tong_va_nghic.html"],
    ["Không gian dòng và không gian nghiệm trái", "09_ma_tran_chuyen_vi/b3_khong_gian_dong_va_khong_gian_ng.html"],
    ["Hạng của ma trận chuyển vị và ma trận AᵀA", "09_ma_tran_chuyen_vi/b4_hang_cua_ma_tran_chuyen_vi_va_ma.html"],
    ["Kiểm tra chương 9", "09_ma_tran_chuyen_vi/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 10,
   "t": "Phần bù trực giao và phép chiếu",
   "en": "Orthogonal complements and projections",
   "dir": "10_phan_bu_truc_giao_va_phep_chieu",
   "lessons": [
    ["Phần bù trực giao", "10_phan_bu_truc_giao_va_phep_chieu/b1_phan_bu_truc_giao.html"],
    ["Số chiều và phân tích trực giao", "10_phan_bu_truc_giao_va_phep_chieu/b2_so_chieu_va_phan_tich_truc_giao.html"],
    ["Nghiệm ngắn nhất trong không gian dòng", "10_phan_bu_truc_giao_va_phep_chieu/b3_nghiem_ngan_nhat_trong_khong_gia.html"],
    ["Phép chiếu lên không gian con", "10_phan_bu_truc_giao_va_phep_chieu/b4_phep_chieu_len_khong_gian_con.html"],
    ["Ma trận của phép chiếu", "10_phan_bu_truc_giao_va_phep_chieu/b5_ma_tran_cua_phep_chieu.html"],
    ["Bình phương tối thiểu", "10_phan_bu_truc_giao_va_phep_chieu/b6_binh_phuong_toi_thieu.html"],
    ["Đường hồi quy bình phương tối thiểu", "10_phan_bu_truc_giao_va_phep_chieu/b7_duong_hoi_quy_binh_phuong_toi_th.html"],
    ["Kiểm tra chương 10", "10_phan_bu_truc_giao_va_phep_chieu/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 11,
   "t": "Đổi cơ sở",
   "en": "Change of basis",
   "dir": "11_doi_co_so",
   "lessons": [
    ["Tọa độ theo một cơ sở", "11_doi_co_so/b1_toa_do_theo_mot_co_so.html"],
    ["Ma trận đổi cơ sở", "11_doi_co_so/b2_ma_tran_doi_co_so.html"],
    ["Ma trận của biến đổi trong cơ sở khác", "11_doi_co_so/b3_ma_tran_cua_bien_doi_trong_co_so.html"],
    ["Chọn cơ sở thích hợp", "11_doi_co_so/b4_chon_co_so_thich_hop.html"],
    ["Kiểm tra chương 11", "11_doi_co_so/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 12,
   "t": "Cơ sở trực chuẩn và Gram–Schmidt",
   "en": "Orthonormal bases and Gram-Schmidt",
   "dir": "12_co_so_truc_chuan_va_gram_schmidt",
   "lessons": [
    ["Cơ sở trực chuẩn và tọa độ", "12_co_so_truc_chuan_va_gram_schmidt/b1_co_so_truc_chuan_va_toa_do.html"],
    ["Phép chiếu với cơ sở trực chuẩn", "12_co_so_truc_chuan_va_gram_schmidt/b2_phep_chieu_voi_co_so_truc_chuan.html"],
    ["Ma trận trực giao", "12_co_so_truc_chuan_va_gram_schmidt/b3_ma_tran_truc_giao.html"],
    ["Quá trình Gram–Schmidt", "12_co_so_truc_chuan_va_gram_schmidt/b4_qua_trinh_gram_schmidt.html"],
    ["Kiểm tra chương 12", "12_co_so_truc_chuan_va_gram_schmidt/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 13,
   "t": "Trị riêng và vectơ riêng",
   "en": "Eigenvalues and eigenvectors",
   "dir": "13_tri_rieng_va_vecto_rieng",
   "lessons": [
    ["Giới thiệu trị riêng và vectơ riêng", "13_tri_rieng_va_vecto_rieng/b1_gioi_thieu_tri_rieng_va_vecto_ri.html"],
    ["Phương trình đặc trưng", "13_tri_rieng_va_vecto_rieng/b2_phuong_trinh_dac_trung.html"],
    ["Vectơ riêng và không gian riêng", "13_tri_rieng_va_vecto_rieng/b3_vecto_rieng_va_khong_gian_rieng.html"],
    ["Trị riêng của ma trận cấp ba", "13_tri_rieng_va_vecto_rieng/b4_tri_rieng_cua_ma_tran_cap_ba.html"],
    ["Cơ sở riêng và chéo hóa", "13_tri_rieng_va_vecto_rieng/b5_co_so_rieng_va_cheo_hoa.html"],
    ["Kiểm tra chương 13", "13_tri_rieng_va_vecto_rieng/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
