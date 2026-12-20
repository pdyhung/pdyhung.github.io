/* Hoạt hình ch11 bài 1: hai sơ đồ khối quy trình thiết kế cột, TCVN 5574:2018 (trái) và ACI 318-19 (phải), đặt song song để so sánh từng bước */
GeoAnim.register('ch11_quy_trinh', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var T = ['\\text{Nội lực tính toán (TCVN 2737:2023)}', '\\text{Chọn cặp } N_{max},\\ M_{max},\\ e_{max}', 'e_0 = \\max(M/N;\\ e_a),\\ \\ \\lambda = l_0/i',
      '\\lambda > 14:\\ \\ D,\\ N_{cr},\\ \\eta', 'A_s = A\'_s \\text{ cho từng cặp, lấy lớn nhất}', '\\text{Chọn thép, kiểm tra N–M, cấu tạo}'];
    var A = ['\\text{Tổ hợp ASCE 7: } 1{,}2D + 1{,}6L,\\ \\dots', '\\text{Khung giằng? } Q \\le 0{,}05', 'k l_u / r \\text{ so với } 34 + 12\\,M_1/M_2',
      '\\text{Cột mảnh: } P_c,\\ C_m,\\ \\delta,\\ M_c', '\\text{Chọn } \\rho_g,\\ \\text{kiểm tra } \\phi P_n\\text{–}\\phi M_n', '\\text{Đai, nối, kiểm tra } \\phi P_{n,max}'];
    var w = 7.4, hgt = 0.95, gap = 0.42, y0 = 3.2, xs = [-4.2, 4.2];
    function box(cx, i, col) {
      var yc = y0 - i * (hgt + gap);
      return S.polygon([[cx - w / 2, yc - hgt / 2], [cx + w / 2, yc - hgt / 2], [cx + w / 2, yc + hgt / 2], [cx - w / 2, yc + hgt / 2]], { color: col, width: 2, fill: col, fillOpacity: 0.12 });
    }
    function lab(cx, i, s, col) { return S.tex([cx, y0 - i * (hgt + gap)], s, { color: col || K.white, size: 0.62 }); }
    function arr(cx, i, col) { var ya = y0 - i * (hgt + gap) - hgt / 2, yb = ya - gap; return S.arrow([cx, ya], [cx, yb + 0.02], { color: col, width: 2 }); }
    var hT = S.tex([xs[0], 4.25], '\\text{TCVN 5574:2018}', { color: K.blue, size: 0.8 }), hA = S.tex([xs[1], 4.25], '\\text{ACI 318-19}', { color: K.orange, size: 0.8 });
    var bT = [], lT = [], aT = [], bA = [], lA = [], aA = [];
    for (var i = 0; i < 6; i++) {
      bT.push(box(xs[0], i, K.blue)); lT.push(lab(xs[0], i, T[i])); if (i < 5) aT.push(arr(xs[0], i, K.blue));
      bA.push(box(xs[1], i, K.orange)); lA.push(lab(xs[1], i, A[i])); if (i < 5) aA.push(arr(xs[1], i, K.orange));
    }
    var yl = y0 - 5 * (hgt + gap), yt = y0 - 4 * (hgt + gap);
    var loopT = S.polyline([[xs[0] - w / 2, yl], [xs[0] - w / 2 - 0.35, yl], [xs[0] - w / 2 - 0.35, yt], [xs[0] - w / 2 - 0.02, yt]], { color: K.red, width: 2, arrow: true, dash: 5 });
    var loopA = S.polyline([[xs[1] + w / 2, yl], [xs[1] + w / 2 + 0.35, yl], [xs[1] + w / 2 + 0.35, yt], [xs[1] + w / 2 + 0.02, yt]], { color: K.red, width: 2, arrow: true, dash: 5 });
    S.step('Hai quy trình đặt cạnh nhau. Bước đầu tiên đều là nội lực tính toán, nhưng mỗi tiêu chuẩn dùng hệ tổ hợp tải trọng riêng: TCVN 2737:2023 bên trái, ASCE 7 bên phải. Vì vậy cùng một công trình cho hai bộ nội lực khác nhau.',
      [S.write([hT, hA]), S.create([bT[0], bA[0]], { delay: 0.4 }), S.write([lT[0], lA[0]], { delay: 0.8 })], { wait: 0.4 });
    S.step('Theo TCVN, từ bảng tổ hợp ta chọn vài cặp nguy hiểm: lực dọc lớn nhất, mômen lớn nhất, độ lệch tâm lớn nhất. Theo ACI, trước hết xác định tầng có giằng hay không qua chỉ số ổn định $Q$.',
      [S.create([aT[0], aA[0]]), S.create([bT[1], bA[1]], { delay: 0.3 }), S.write([lT[1], lA[1]], { delay: 0.6 })]);
    S.step('Tiếp theo là độ lệch tâm và độ mảnh. TCVN cộng thêm độ lệch tâm ngẫu nhiên $e_a$ và tính $\\lambda = l_0/i$. ACI so $kl_u/r$ với giới hạn phụ thuộc tỉ số mômen hai đầu.',
      [S.create([aT[1], aA[1]]), S.create([bT[2], bA[2]], { delay: 0.3 }), S.write([lT[2], lA[2]], { delay: 0.6 })]);
    S.step('Nếu cột mảnh, TCVN tính độ cứng $D$, lực tới hạn $N_{cr}$ và hệ số $\\eta$; ACI tính $P_c$, $C_m$ và hệ số phóng đại $\\delta$. Hai cách cùng một ý: mômen bậc hai làm mômen tính toán lớn lên.',
      [S.create([aT[2], aA[2]]), S.create([bT[3], bA[3]], { delay: 0.3 }), S.write([lT[3], lA[3]], { delay: 0.6 })], { wait: 0.3 });
    S.step('TCVN có công thức tính trực tiếp diện tích thép đối xứng cho từng cặp. ACI thường chọn hàm lượng rồi kiểm tra bằng biểu đồ $\\phi P_n$ – $\\phi M_n$.',
      [S.create([aT[3], aA[3]]), S.create([bT[4], bA[4]], { delay: 0.3 }), S.write([lT[4], lA[4]], { delay: 0.6 })]);
    S.step('Cuối cùng chọn thép thật, kiểm tra lại mọi tổ hợp trên biểu đồ tương tác, rồi cấu tạo đai và nối. Nếu chưa đạt, quay lại tăng thép hoặc tăng tiết diện.',
      [S.create([aT[4], aA[4]]), S.create([bT[5], bA[5]], { delay: 0.3 }), S.write([lT[5], lA[5]], { delay: 0.6 }), S.create([loopT, loopA], { delay: 1.4 })], { wait: 1.2 });
  }
});
