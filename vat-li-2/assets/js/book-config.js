/* book-config.js — Cấu hình riêng của sách này (tên, nhãn, mục lục). Nạp trước book.js; lesson-kit.js cũng đọc tệp này.
   Sửa tiêu đề/thêm bài ở ĐÂY (một nguồn duy nhất), rồi chạy lại các tools/src/*.js. */
window.BOOK_CONFIG = {
 "title": "Vật lí 2 (đại số)",
 "brand": "💡 Vật lí 2 (đại số)",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Nhiệt động lực học",
   "en": "Thermodynamics",
   "dir": "01_nhiet_dong_luc_hoc",
   "lessons": [
    ["Thuyết động học phân tử, nhiệt độ và áp suất", "01_nhiet_dong_luc_hoc/b1_dong_hoc_phan_tu.html"],
    ["Phương trình trạng thái khí lí tưởng", "01_nhiet_dong_luc_hoc/b2_khi_li_tuong.html"],
    ["Truyền nhiệt và cân bằng nhiệt", "01_nhiet_dong_luc_hoc/b3_truyen_nhiet.html"],
    ["Định luật I nhiệt động lực học", "01_nhiet_dong_luc_hoc/b4_dinh_luat_1.html"],
    ["Nhiệt dung riêng và độ dẫn nhiệt", "01_nhiet_dong_luc_hoc/b5_nhiet_dung_rieng.html"],
    ["Entropy và định luật II nhiệt động lực học", "01_nhiet_dong_luc_hoc/b6_entropy.html"],
    ["Kiểm tra chương 1", "01_nhiet_dong_luc_hoc/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 2,
   "t": "Lực điện, điện trường và điện thế",
   "en": "Electric force, field, and potential",
   "dir": "02_dien_truong_dien_the",
   "lessons": [
    ["Điện tích và lực điện", "02_dien_truong_dien_the/b1_dinh_luat_coulomb.html"],
    ["Bảo toàn điện tích và các cách nhiễm điện", "02_dien_truong_dien_the/b2_nhiem_dien.html"],
    ["Điện trường", "02_dien_truong_dien_the/b3_dien_truong.html"],
    ["Thế năng điện", "02_dien_truong_dien_the/b4_the_nang_dien.html"],
    ["Điện thế", "02_dien_truong_dien_the/b5_dien_the.html"],
    ["Tụ điện", "02_dien_truong_dien_the/b6_tu_dien.html"],
    ["Bảo toàn năng lượng điện", "02_dien_truong_dien_the/b7_bao_toan_nang_luong_dien.html"],
    ["Kiểm tra chương 2", "02_dien_truong_dien_the/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 3,
   "t": "Mạch điện",
   "en": "Electric circuits",
   "dir": "03_mach_dien",
   "lessons": [
    ["Dòng điện", "03_mach_dien/b1_dong_dien.html"],
    ["Mạch điện đơn giản", "03_mach_dien/b2_mach_don_gian.html"],
    ["Điện trở, điện trở suất và định luật Ohm", "03_mach_dien/b3_dinh_luat_ohm.html"],
    ["Công suất điện", "03_mach_dien/b4_cong_suat_dien.html"],
    ["Mạch điện một chiều nhiều điện trở", "03_mach_dien/b5_mach_hon_hop.html"],
    ["Định luật Kirchhoff về vòng mạch", "03_mach_dien/b6_kirchhoff_vong.html"],
    ["Định luật Kirchhoff về nút mạng", "03_mach_dien/b7_kirchhoff_nut.html"],
    ["Mạch RC", "03_mach_dien/b8_mach_rc.html"],
    ["Kiểm tra chương 3", "03_mach_dien/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 4,
   "t": "Từ trường và cảm ứng điện từ",
   "en": "Magnetism and electromagnetism",
   "dir": "04_tu_truong",
   "lessons": [
    ["Từ trường", "04_tu_truong/b1_tu_truong.html"],
    ["Lực từ tác dụng lên điện tích chuyển động", "04_tu_truong/b2_luc_lorentz.html"],
    ["Từ trường của dòng điện và lực từ lên dây dẫn", "04_tu_truong/b3_tu_truong_dong_dien.html"],
    ["Từ thông và định luật Faraday", "04_tu_truong/b4_dinh_luat_faraday.html"],
    ["Suất điện động cảm ứng do chuyển động và ứng dụng", "04_tu_truong/b5_suat_dien_dong_cam_ung.html"],
    ["Kiểm tra chương 4", "04_tu_truong/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 5,
   "t": "Quang hình học",
   "en": "Geometric optics",
   "dir": "05_quang_hinh",
   "lessons": [
    ["Phản xạ ánh sáng", "05_quang_hinh/b1_phan_xa.html"],
    ["Ảnh tạo bởi gương cầu", "05_quang_hinh/b2_guong_cau.html"],
    ["Khúc xạ ánh sáng", "05_quang_hinh/b3_khuc_xa.html"],
    ["Ảnh tạo bởi thấu kính", "05_quang_hinh/b4_thau_kinh.html"],
    ["Kiểm tra chương 5", "05_quang_hinh/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 6,
   "t": "Sóng, âm và quang học sóng",
   "en": "Waves, sound, and physical optics",
   "dir": "06_song_quang_song",
   "lessons": [
    ["Xung sóng và sóng", "06_song_quang_song/b1_xung_song.html"],
    ["Sóng tuần hoàn", "06_song_quang_song/b2_song_tuan_hoan.html"],
    ["Sóng tại biên và sự phân cực", "06_song_quang_song/b3_bien_va_phan_cuc.html"],
    ["Sóng điện từ", "06_song_quang_song/b4_song_dien_tu.html"],
    ["Hiệu ứng Doppler", "06_song_quang_song/b5_doppler.html"],
    ["Giao thoa sóng và sóng dừng", "06_song_quang_song/b6_giao_thoa_song_dung.html"],
    ["Nhiễu xạ", "06_song_quang_song/b7_nhieu_xa.html"],
    ["Giao thoa khe Young và cách tử nhiễu xạ", "06_song_quang_song/b8_khe_young_cach_tu.html"],
    ["Giao thoa màng mỏng", "06_song_quang_song/b9_mang_mong.html"],
    ["Kiểm tra chương 6", "06_song_quang_song/kiem_tra_chuong.html"]
   ]
  },
  {
   "n": 7,
   "t": "Vật lí hiện đại",
   "en": "Modern physics",
   "dir": "07_vat_li_hien_dai",
   "lessons": [
    ["Thuyết lượng tử và lưỡng tính sóng – hạt", "07_vat_li_hien_dai/b1_luong_tinh_song_hat.html"],
    ["Mẫu nguyên tử Bohr", "07_vat_li_hien_dai/b2_mau_bohr.html"],
    ["Quang phổ phát xạ và hấp thụ", "07_vat_li_hien_dai/b3_quang_pho.html"],
    ["Bức xạ vật đen", "07_vat_li_hien_dai/b4_vat_den.html"],
    ["Hiệu ứng quang điện", "07_vat_li_hien_dai/b5_quang_dien.html"],
    ["Tán xạ Compton", "07_vat_li_hien_dai/b6_compton.html"],
    ["Phân hạch, nhiệt hạch và phân rã hạt nhân", "07_vat_li_hien_dai/b7_phan_hach_nhiet_hach.html"],
    ["Các loại phóng xạ", "07_vat_li_hien_dai/b8_cac_loai_phong_xa.html"],
    ["Chu kì bán rã", "07_vat_li_hien_dai/b9_chu_ki_ban_ra.html"],
    ["Kiểm tra chương 7", "07_vat_li_hien_dai/kiem_tra_chuong.html"]
   ]
  }
 ],
 "extra": [
  ["Phụ lục A. Bảng công thức", "phu_luc/cong_thuc.html"],
  ["Phụ lục B. Thuật ngữ Anh – Việt", "phu_luc/thuat_ngu.html"],
  ["Phụ lục C. Đáp án", "phu_luc/dap_an.html"]
 ]
};
