/* So sánh chuyển vị tường theo độ sâu của ba biện pháp trên hố Đồ án 2 (bộ giải Winkler trong sách) */
GeoAnim.register('ch13_so_sanh_chuyen_vi', {
  bbox: [-3, 2.2, 13, -9],
  build: function (S, K) {
    var D = window.DA2W, sx = 0.4, sy = 0.4, M = ['bu', 'std', 'td'], col = [K.orange, K.red, K.green], R = M.map(function (m) { return D.last(D.run(m, D.q, {})); });
    var ax = S.arrow([0, 0], [10.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, -8.4], { color: K.grey, width: 2 });
    var tx = S.tex([11.6, 0], 'w\\ (\\mathrm{mm})', { color: K.muted, size: 0.85 }), tz = S.tex([0.9, -8.5], 'z', { color: K.muted, size: 0.85 });
    var tk = [0, 5, 10, 15, 20].map(function (z) { return S.tex([-0.7, -z * sy], String(z), { color: K.muted, size: 0.75 }); });
    var tw = [0, 10, 20].map(function (w) { return S.tex([w * sx, 0.6], String(w), { color: K.muted, size: 0.75 }); });
    var dash = S.segment([0, -D.H * sy], [10.4, -D.H * sy], { color: K.muted, dash: 6, width: 1.5 }), tdsh = S.tex([11.6, -D.H * sy], '\\text{đáy hố}', { color: K.muted, size: 0.75 });
    var cv = R.map(function (f, j) { return S.polyline(f.z.map(function (z, k) { return [f.w[k] * 1000 * sx, -z * sy]; }), { color: col[j], width: 4 }); });
    var nm = ['\\text{bottom-up}', '\\text{semi-top-down}', '\\text{top-down}'], tt = R.map(function (f, j) { return S.tex([8.4, -4.6 - j * 0.9], nm[j] + '\\ ' + S.fmt(f.wmax * 1000, 1), { color: col[j], size: 0.85, anchor: 'left' }); });
    var pc = S.tex([7.5, -8.2], '\\dfrac{w_{\\max}}{H}:\\ ' + R.map(function (f) { return S.fmt(f.wmax / D.H * 100, 2) + '\\%'; }).join('\\ ;\\ '), { color: K.yellow, size: 0.85 });
    var cc = S.tex([7.5, -8.2], '\\text{Cả ba cùng cỡ } 0{,}2\\%\\ H\\text{, cận dưới khoảng kinh nghiệm}', { color: K.green, size: 0.8 });
    S.step('Cùng một hố, cùng tường vây dài 20 m, cùng đất và tải $q = 20$ kN/m². Chỉ đổi <b>hệ chống</b>. Ta so chuyển vị ngang của tường trái.', [S.create([ax, ay]), S.write([tx, tz].concat(tk, tw), { delay: 0.4 }), S.create(dash, { delay: 0.6 }), S.write(tdsh, { delay: 0.8 })]);
    S.step('<b>Bottom-up</b>: ba tầng chống thép. Chuyển vị lớn nhất ' + (R[0].wmax * 1000).toFixed(1).replace('.', ',') + ' mm, tại gần đáy hố.', [S.create(cv[0], { dur: 1.6 }), S.write(tt[0], { delay: 1 })]);
    S.step('<b>Semi-top-down</b>: hai sàn B0, B1 cứng hơn thanh chống nhưng thưa hơn (chỉ hai tầng), nên chuyển vị giảm vừa phải: ' + (R[1].wmax * 1000).toFixed(1).replace('.', ',') + ' mm.', [S.create(cv[1], { dur: 1.6 }), S.write(tt[1], { delay: 1 })]);
    S.step('<b>Top-down</b>: sàn B0 đổ ngay từ đầu nên không có giai đoạn công xôn, và sàn B1 đổ sớm ở −4 m. Chuyển vị nhỏ nhất: ' + (R[2].wmax * 1000).toFixed(1).replace('.', ',') + ' mm.', [S.create(cv[2], { dur: 1.6 }), S.write(tt[2], { delay: 1 })]);
    S.step('Phần lớn chuyển vị xuất hiện khi đào <b>sâu dưới tầng chống thấp nhất</b>. Chống càng sớm và càng thấp thì đường cong càng "thắt" lại.', [S.indicate(cv, { delay: 0.2 })]);
    S.step('Chuyển vị lớn nhất so với chiều sâu đào.', [S.write(pc)]);
    S.step('Cả ba cùng cỡ 0,2 % chiều sâu đào, ở cận dưới khoảng kinh nghiệm 0,2–0,5 %. Khác biệt giữa các biện pháp chỉ vài mm; tiến độ và rủi ro mới là lý do chính để chọn.', [S.fadeOut(pc), S.write(cc, { delay: 0.5 }), S.indicate(cc, { delay: 1.2 })], { wait: 1 });
  }
});
