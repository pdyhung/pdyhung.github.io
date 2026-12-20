/* book-config.js — Cấu hình sách (tạo tự động bởi build.py, đừng sửa tay). */
window.BOOK_CONFIG = {
 "title": "Tính toán cột bê tông cốt thép",
 "brand": "🏙️ Tính toán cột BTCT",
 "homeUrl": "https://pdyhung.github.io/",
 "toc": [
  {
   "n": 1,
   "t": "Tổng quan về cột bê tông cốt thép",
   "en": "Overview of reinforced concrete columns",
   "dir": "01_tong_quan",
   "lessons": [
    [
     "Cột trong công trình và các trường hợp chịu lực",
     "01_tong_quan/b1_cot_va_truong_hop_chiu_luc.html"
    ],
    [
     "Hai tiêu chuẩn: TCVN 5574:2018 và ACI 318-19",
     "01_tong_quan/b2_hai_tieu_chuan.html"
    ],
    [
     "Nội lực tính toán và cặp nội lực nguy hiểm",
     "01_tong_quan/b3_noi_luc_tinh_toan.html"
    ],
    [
     "Kiểm tra chương 1",
     "01_tong_quan/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 2,
   "t": "Vật liệu và giả thiết tính toán",
   "en": "Materials and design assumptions",
   "dir": "02_vat_lieu",
   "lessons": [
    [
     "Bê tông: cấp độ bền B và cường độ f'c",
     "02_vat_lieu/b1_be_tong.html"
    ],
    [
     "Cốt thép: CB300-V, CB400-V, CB500-V và Grade 420",
     "02_vat_lieu/b2_cot_thep.html"
    ],
    [
     "Biến dạng giới hạn và khối ứng suất chữ nhật",
     "02_vat_lieu/b3_gia_thiet_tinh_toan.html"
    ],
    [
     "Kiểm tra chương 2",
     "02_vat_lieu/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 3,
   "t": "Cột chịu nén đúng tâm",
   "en": "Axially loaded columns",
   "dir": "03_nen_dung_tam",
   "lessons": [
    [
     "Sức chịu nén của cột ngắn",
     "03_nen_dung_tam/b1_suc_chiu_nen_cot_ngan.html"
    ],
    [
     "Nén đúng tâm theo TCVN: hệ số uốn dọc φ",
     "03_nen_dung_tam/b2_nen_dung_tam_tcvn.html"
    ],
    [
     "Nén đúng tâm theo ACI: Pn,max, đai thường và đai xoắn",
     "03_nen_dung_tam/b3_nen_dung_tam_aci.html"
    ],
    [
     "Kiểm tra chương 3",
     "03_nen_dung_tam/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 4,
   "t": "Chiều dài tính toán, độ mảnh và độ lệch tâm",
   "en": "Effective length, slenderness and eccentricity",
   "dir": "04_do_manh",
   "lessons": [
    [
     "Chiều dài tính toán của cột",
     "04_do_manh/b1_chieu_dai_tinh_toan.html"
    ],
    [
     "Độ mảnh và giới hạn bỏ qua uốn dọc",
     "04_do_manh/b2_do_manh.html"
    ],
    [
     "Độ lệch tâm ngẫu nhiên và mômen tối thiểu",
     "04_do_manh/b3_do_lech_tam.html"
    ],
    [
     "Kiểm tra chương 4",
     "04_do_manh/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 5,
   "t": "Nén lệch tâm phẳng theo TCVN 5574:2018",
   "en": "Uniaxial eccentric compression to TCVN 5574:2018",
   "dir": "05_lech_tam_tcvn",
   "lessons": [
    [
     "Sơ đồ ứng suất và chiều cao vùng nén giới hạn ξR",
     "05_lech_tam_tcvn/b1_so_do_ung_suat.html"
    ],
    [
     "Lệch tâm lớn và lệch tâm bé",
     "05_lech_tam_tcvn/b2_lech_tam_lon_be.html"
    ],
    [
     "Tính cốt thép đối xứng",
     "05_lech_tam_tcvn/b3_tinh_thep_doi_xung.html"
    ],
    [
     "Kiểm tra khả năng chịu lực",
     "05_lech_tam_tcvn/b4_kiem_tra.html"
    ],
    [
     "Ảnh hưởng uốn dọc: độ cứng D, lực Ncr và hệ số η",
     "05_lech_tam_tcvn/b5_he_so_eta.html"
    ],
    [
     "Kiểm tra chương 5",
     "05_lech_tam_tcvn/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 6,
   "t": "Nén lệch tâm phẳng theo ACI 318-19",
   "en": "Combined axial load and bending to ACI 318-19",
   "dir": "06_lech_tam_aci",
   "lessons": [
    [
     "Tương thích biến dạng và khối ứng suất Whitney",
     "06_lech_tam_aci/b1_tuong_thich_bien_dang.html"
    ],
    [
     "Điểm cân bằng, vùng kiểm soát nén, kéo và hệ số φ",
     "06_lech_tam_aci/b2_he_so_phi.html"
    ],
    [
     "Thiết kế và kiểm tra tiết diện chữ nhật",
     "06_lech_tam_aci/b3_thiet_ke_kiem_tra.html"
    ],
    [
     "Phóng đại mômen: khung có giằng",
     "06_lech_tam_aci/b4_phong_dai_khung_giang.html"
    ],
    [
     "Phóng đại mômen: khung không giằng",
     "06_lech_tam_aci/b5_phong_dai_khung_khong_giang.html"
    ],
    [
     "Kiểm tra chương 6",
     "06_lech_tam_aci/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 7,
   "t": "Biểu đồ tương tác N–M",
   "en": "Interaction diagrams",
   "dir": "07_bieu_do_tuong_tac",
   "lessons": [
    [
     "Dựng biểu đồ tương tác từng điểm",
     "07_bieu_do_tuong_tac/b1_dung_bieu_do.html"
    ],
    [
     "Biểu đồ tương tác theo TCVN 5574:2018",
     "07_bieu_do_tuong_tac/b2_bieu_do_tcvn.html"
    ],
    [
     "Biểu đồ tương tác thiết kế theo ACI 318-19",
     "07_bieu_do_tuong_tac/b3_bieu_do_aci.html"
    ],
    [
     "So sánh TCVN và ACI trên cùng một tiết diện",
     "07_bieu_do_tuong_tac/b4_so_sanh.html"
    ],
    [
     "Kiểm tra chương 7",
     "07_bieu_do_tuong_tac/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 8,
   "t": "Nén lệch tâm xiên",
   "en": "Biaxial bending",
   "dir": "08_lech_tam_xien",
   "lessons": [
    [
     "Mặt tương tác và đường đồng mức",
     "08_lech_tam_xien/b1_mat_tuong_tac.html"
    ],
    [
     "Phương pháp Bresler",
     "08_lech_tam_xien/b2_bresler.html"
    ],
    [
     "Quy đổi lệch tâm xiên về lệch tâm phẳng",
     "08_lech_tam_xien/b3_quy_doi.html"
    ],
    [
     "Kiểm tra bằng tương thích biến dạng và hệ số sử dụng",
     "08_lech_tam_xien/b4_kiem_tra_so.html"
    ],
    [
     "Kiểm tra chương 8",
     "08_lech_tam_xien/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 9,
   "t": "Cột tròn, tiết diện khác và cột chịu kéo",
   "en": "Circular and other sections, tension members",
   "dir": "09_tiet_dien_khac",
   "lessons": [
    [
     "Cột tiết diện tròn và đai xoắn",
     "09_tiet_dien_khac/b1_cot_tron.html"
    ],
    [
     "Cột chữ L, chữ T và vách ngắn",
     "09_tiet_dien_khac/b2_tiet_dien_khac.html"
    ],
    [
     "Cấu kiện chịu kéo đúng tâm và lệch tâm",
     "09_tiet_dien_khac/b3_chiu_keo.html"
    ],
    [
     "Kiểm tra chương 9",
     "09_tiet_dien_khac/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 10,
   "t": "Cấu tạo cốt thép cột",
   "en": "Detailing of column reinforcement",
   "dir": "10_cau_tao",
   "lessons": [
    [
     "Cốt dọc: hàm lượng, khoảng cách, lớp bê tông bảo vệ",
     "10_cau_tao/b1_cot_doc.html"
    ],
    [
     "Cốt đai: đường kính, khoảng cách, đai móc",
     "10_cau_tao/b2_cot_dai.html"
    ],
    [
     "Nối và neo cốt thép cột",
     "10_cau_tao/b3_noi_neo.html"
    ],
    [
     "Kiểm tra chương 10",
     "10_cau_tao/kiem_tra_chuong.html"
    ]
   ]
  },
  {
   "n": 11,
   "t": "Quy trình thiết kế và ví dụ tổng hợp",
   "en": "Design procedure and worked example",
   "dir": "11_quy_trinh",
   "lessons": [
    [
     "Quy trình thiết kế cột theo TCVN 5574:2018",
     "11_quy_trinh/b1_quy_trinh_tcvn.html"
    ],
    [
     "Quy trình thiết kế cột theo ACI 318-19",
     "11_quy_trinh/b2_quy_trinh_aci.html"
    ],
    [
     "Ví dụ tổng hợp: một cột nhà cao tầng theo hai tiêu chuẩn",
     "11_quy_trinh/b3_vi_du_tong_hop.html"
    ],
    [
     "Kiểm tra chương 11",
     "11_quy_trinh/kiem_tra_chuong.html"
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
