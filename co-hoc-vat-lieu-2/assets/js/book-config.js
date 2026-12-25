/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Cơ học vật liệu 2: Bình thành mỏng và xoắn",
 "brand": "🌀 Cơ học vật liệu 2: Bình thành mỏng và xoắn",
 "homeUrl": "https://pdyhung.github.io/",
 "homeLabel": "Trang chủ",
 "toc": [
  {
   "n": 1,
   "t": "Ứng suất trong bình thành mỏng",
   "en": "Stresses in thin-walled pressure vessels",
   "dir": "01_ung_suat_trong_binh_thanh_mong",
   "lessons": [
    ["Bình thành mỏng và cách phân tích", "01_ung_suat_trong_binh_thanh_mong/b1_binh_thanh_mong_va_cach_phan_tic.html"],
    ["Ứng suất dọc trục của bình trụ", "01_ung_suat_trong_binh_thanh_mong/b2_ung_suat_doc_truc_cua_binh_tru.html"],
    ["Ứng suất vòng của bình trụ", "01_ung_suat_trong_binh_thanh_mong/b3_ung_suat_vong_cua_binh_tru.html"],
    ["Bình cầu thành mỏng", "01_ung_suat_trong_binh_thanh_mong/b4_binh_cau_thanh_mong.html"],
    ["Vòng tròn Mohr cho vỏ bình", "01_ung_suat_trong_binh_thanh_mong/b5_vong_tron_mohr_cho_vo_binh.html"],
    ["Kiểm tra chương 1", "01_ung_suat_trong_binh_thanh_mong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Tính toán bình áp lực",
   "en": "Pressure vessel design",
   "dir": "02_tinh_toan_binh_ap_luc",
   "lessons": [
    ["Hệ số an toàn của bình áp lực", "02_tinh_toan_binh_ap_luc/b1_he_so_an_toan_cua_binh_ap_luc.html"],
    ["Mối hàn xiên trên vỏ bình", "02_tinh_toan_binh_ap_luc/b2_moi_han_xien_tren_vo_binh.html"],
    ["Biến dạng của vỏ bình và đo áp suất", "02_tinh_toan_binh_ap_luc/b3_bien_dang_cua_vo_binh_va_do_ap_s.html"],
    ["Giới hạn của lý thuyết thành mỏng", "02_tinh_toan_binh_ap_luc/b4_gioi_han_cua_ly_thuyet_thanh_mon.html"],
    ["Bài toán tổng hợp về bồn và ống", "02_tinh_toan_binh_ap_luc/b5_bai_toan_tong_hop_ve_bon_va_ong.html"],
    ["Kiểm tra chương 2", "02_tinh_toan_binh_ap_luc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Lý thuyết xoắn thanh tròn",
   "en": "Theory of torsion of circular shafts",
   "dir": "03_ly_thuyet_xoan_thanh_tron",
   "lessons": [
    ["Xoắn và mômen xoắn nội lực", "03_ly_thuyet_xoan_thanh_tron/b1_xoan_va_momen_xoan_noi_luc.html"],
    ["Biến dạng trượt khi xoắn", "03_ly_thuyet_xoan_thanh_tron/b2_bien_dang_truot_khi_xoan.html"],
    ["Ứng suất tiếp khi xoắn", "03_ly_thuyet_xoan_thanh_tron/b3_ung_suat_tiep_khi_xoan.html"],
    ["Công thức xoắn đàn hồi", "03_ly_thuyet_xoan_thanh_tron/b4_cong_thuc_xoan_dan_hoi.html"],
    ["Mômen quán tính cực", "03_ly_thuyet_xoan_thanh_tron/b5_momen_quan_tinh_cuc.html"],
    ["Góc xoắn", "03_ly_thuyet_xoan_thanh_tron/b6_goc_xoan.html"],
    ["Kiểm tra chương 3", "03_ly_thuyet_xoan_thanh_tron/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Tính trục chịu xoắn",
   "en": "Analysis and design of shafts",
   "dir": "04_tinh_truc_chiu_xoan",
   "lessons": [
    ["Ứng suất tiếp lớn nhất của trục nhiều mômen", "04_tinh_truc_chiu_xoan/b1_ung_suat_tiep_lon_nhat_cua_truc.html"],
    ["Góc xoắn của trục nhiều đoạn", "04_tinh_truc_chiu_xoan/b2_goc_xoan_cua_truc_nhieu_doan.html"],
    ["Trục bậc và trục nhiều vật liệu", "04_tinh_truc_chiu_xoan/b3_truc_bac_va_truc_nhieu_vat_lieu.html"],
    ["Trục truyền công suất", "04_tinh_truc_chiu_xoan/b4_truc_truyen_cong_suat.html"],
    ["Hệ bánh răng và mômen phân bố", "04_tinh_truc_chiu_xoan/b5_he_banh_rang_va_momen_phan_bo.html"],
    ["Kiểm tra chương 4", "04_tinh_truc_chiu_xoan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Phá hoại và xoắn ngoài miền đàn hồi",
   "en": "Failure and inelastic torsion",
   "dir": "05_pha_hoai_va_xoan_ngoai_mien_dan",
   "lessons": [
    ["Ứng suất trên mặt nghiêng khi xoắn", "05_pha_hoai_va_xoan_ngoai_mien_dan/b1_ung_suat_tren_mat_nghieng_khi_xo.html"],
    ["Lý thuyết xoắn đàn dẻo", "05_pha_hoai_va_xoan_ngoai_mien_dan/b2_ly_thuyet_xoan_dan_deo.html"],
    ["Bài toán trục đàn dẻo", "05_pha_hoai_va_xoan_ngoai_mien_dan/b3_bai_toan_truc_dan_deo.html"],
    ["Trục ghép hai vật liệu", "05_pha_hoai_va_xoan_ngoai_mien_dan/b4_truc_ghep_hai_vat_lieu.html"],
    ["Dỡ tải và ứng suất dư", "05_pha_hoai_va_xoan_ngoai_mien_dan/b5_do_tai_va_ung_suat_du.html"],
    ["Kiểm tra chương 5", "05_pha_hoai_va_xoan_ngoai_mien_dan/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Xoắn siêu tĩnh và tổng kết",
   "en": "Statically indeterminate torsion and review",
   "dir": "06_xoan_sieu_tinh_va_tong_ket",
   "lessons": [
    ["Trục siêu tĩnh hai đầu ngàm", "06_xoan_sieu_tinh_va_tong_ket/b1_truc_sieu_tinh_hai_dau_ngam.html"],
    ["Trục lồng nhau và trục có khe hở", "06_xoan_sieu_tinh_va_tong_ket/b2_truc_long_nhau_va_truc_co_khe_ho.html"],
    ["Xoắn thanh tiết diện không tròn", "06_xoan_sieu_tinh_va_tong_ket/b3_xoan_thanh_tiet_dien_khong_tron.html"],
    ["Ống chịu áp suất và xoắn đồng thời", "06_xoan_sieu_tinh_va_tong_ket/b4_ong_chiu_ap_suat_va_xoan_dong_th.html"],
    ["Tổng kết và bài toán tổng hợp", "06_xoan_sieu_tinh_va_tong_ket/b5_tong_ket_va_bai_toan_tong_hop.html"],
    ["Kiểm tra chương 6", "06_xoan_sieu_tinh_va_tong_ket/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
