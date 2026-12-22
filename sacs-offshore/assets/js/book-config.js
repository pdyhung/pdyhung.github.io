/* book-config.js — Cấu hình sách (tạo tự động bởi build.py, đừng sửa tay). */
window.BOOK_CONFIG = {
 "title": "SACS – Phân tích kết cấu offshore và lifting",
 "brand": "🛢️ SACS – Phân tích kết cấu offshore và lifting",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Kết cấu offshore và phần mềm SACS",
   "en": "Offshore structures and SACS",
   "dir": "01_tong_quan_sacs",
   "lessons": [
    [
     "Kết cấu offshore cố định: jacket, topside, cọc",
     "01_tong_quan_sacs/b1_ket_cau_offshore.html"
    ],
    [
     "Vòng đời thiết kế: in-place, pre-service, mỏi, động đất",
     "01_tong_quan_sacs/b2_cac_phan_tich.html"
    ],
    [
     "Bộ chương trình SACS và luồng dữ liệu",
     "01_tong_quan_sacs/b3_bo_chuong_trinh_sacs.html"
    ],
    [
     "Tệp dữ liệu đầu vào và các thẻ cơ bản",
     "01_tong_quan_sacs/b4_tep_du_lieu.html"
    ],
    [
     "Từ SAP2000 sang SACS: đối chiếu khái niệm",
     "01_tong_quan_sacs/b5_tu_sap2000_sang_sacs.html"
    ],
    [
     "Kiểm tra chương 1",
     "01_tong_quan_sacs/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 2,
   "t": "Mô hình jacket và topside",
   "en": "Modelling jackets and topsides",
   "dir": "02_mo_hinh",
   "lessons": [
    [
     "Hình học jacket: cao độ, độ dốc chân, mặt giằng",
     "02_mo_hinh/b1_hinh_hoc_jacket.html"
    ],
    [
     "Tiết diện ống, nhóm phần tử và joint can",
     "02_mo_hinh/b2_tiet_dien_nhom.html"
    ],
    [
     "Mô hình topside và liên kết với jacket",
     "02_mo_hinh/b3_topside.html"
    ],
    [
     "Điều kiện biên: ngàm, cọc tương đương, tương tác cọc – đất",
     "02_mo_hinh/b4_dieu_kien_bien.html"
    ],
    [
     "Kiểm tra mô hình: trọng lượng, trọng tâm, đơn vị",
     "02_mo_hinh/b5_kiem_tra_mo_hinh.html"
    ],
    [
     "Kiểm tra chương 2",
     "02_mo_hinh/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 3,
   "t": "Tải trọng và tổ hợp",
   "en": "Loads and load combinations",
   "dir": "03_tai_trong",
   "lessons": [
    [
     "Tải trọng bản thân, thiết bị và hoạt tải",
     "03_tai_trong/b1_tai_trong_trong_luc.html"
    ],
    [
     "Lý thuyết sóng tuyến tính (Airy)",
     "03_tai_trong/b2_ly_thuyet_song.html"
    ],
    [
     "Phương trình Morison: lực cản và lực quán tính",
     "03_tai_trong/b3_morison.html"
    ],
    [
     "Gió, dòng chảy và hà bám (marine growth)",
     "03_tai_trong/b4_gio_dong_chay.html"
    ],
    [
     "Tổ hợp tải, hướng môi trường, base shear và mômen lật",
     "03_tai_trong/b5_to_hop_tai.html"
    ],
    [
     "Kiểm tra chương 3",
     "03_tai_trong/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 4,
   "t": "Kiểm tra cấu kiện ống theo API RP 2A",
   "en": "Tubular member checks to API RP 2A",
   "dir": "04_kiem_tra_ong",
   "lessons": [
    [
     "Đặc trưng tiết diện ống, kéo và cắt",
     "04_kiem_tra_ong/b1_dac_trung_ong.html"
    ],
    [
     "Nén dọc trục và mất ổn định cục bộ",
     "04_kiem_tra_ong/b2_nen_doc_truc.html"
    ],
    [
     "Uốn và kết hợp nén – uốn, tỉ số sử dụng (UC)",
     "04_kiem_tra_ong/b3_nen_uon_uc.html"
    ],
    [
     "Áp lực thủy tĩnh và ống chịu nén ép ngoài",
     "04_kiem_tra_ong/b4_ap_luc_thuy_tinh.html"
    ],
    [
     "Nút ống (tubular joint) và joint can",
     "04_kiem_tra_ong/b5_nut_ong.html"
    ],
    [
     "Đọc kết quả kiểm tra và xử lý phần tử không đạt",
     "04_kiem_tra_ong/b6_doc_ket_qua.html"
    ],
    [
     "Kiểm tra chương 4",
     "04_kiem_tra_ong/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 5,
   "t": "Phân tích nâng (lifting)",
   "en": "Lifting analysis",
   "dir": "05_lifting",
   "lessons": [
    [
     "Các phương án nâng và bố trí rigging",
     "05_lifting/b1_phuong_an_nang.html"
    ],
    [
     "Hình học sling và lực trong sling",
     "05_lifting/b2_luc_sling.html"
    ],
    [
     "Hệ số cho công tác nâng: trọng lượng, trọng tâm, DAF, lệch tải, hậu quả",
     "05_lifting/b3_he_so_nang.html"
    ],
    [
     "Mô hình phân tích nâng trong SACS",
     "05_lifting/b4_mo_hinh_nang_sacs.html"
    ],
    [
     "Thiết kế và kiểm tra padeye",
     "05_lifting/b5_padeye.html"
    ],
    [
     "Chọn sling, ma ní và spreader bar",
     "05_lifting/b6_sling_ma_ni.html"
    ],
    [
     "Kiểm tra chương 5",
     "05_lifting/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 6,
   "t": "Load-out, vận chuyển và MOSES",
   "en": "Load-out, transportation and MOSES",
   "dir": "06_loadout_van_chuyen",
   "lessons": [
    [
     "Các phương pháp load-out",
     "06_loadout_van_chuyen/b1_phuong_phap_loadout.html"
    ],
    [
     "Phân tích load-out theo từng bước",
     "06_loadout_van_chuyen/b2_phan_tich_loadout.html"
    ],
    [
     "Chuyển động sà lan và lực quán tính khi vận chuyển",
     "06_loadout_van_chuyen/b3_luc_quan_tinh.html"
    ],
    [
     "Thiết kế sea-fastening",
     "06_loadout_van_chuyen/b4_sea_fastening.html"
    ],
    [
     "Liên kết SACS và MOSES",
     "06_loadout_van_chuyen/b5_sacs_moses.html"
    ],
    [
     "Kiểm tra chương 6",
     "06_loadout_van_chuyen/kiem_tra_chuong.html"
    ]
   ]
  }
 ],
 "extra": [
  [
   "Phụ lục A. Bảng công thức",
   "phu_luc/cong_thuc.html"
  ],
  [
   "Phụ lục B. Thuật ngữ Anh – Việt",
   "phu_luc/thuat_ngu.html"
  ],
  [
   "Phụ lục C. Đáp án",
   "phu_luc/dap_an.html"
  ]
 ]
};
