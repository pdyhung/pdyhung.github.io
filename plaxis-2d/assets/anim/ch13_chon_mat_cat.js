/* Chọn mặt cắt tính toán của Đồ án 2: mặt bằng 36 × 60 m, hai hố khoan, mặt cắt A–A, hố không đối xứng tải */
GeoAnim.register('ch13_chon_mat_cat', {
  bbox: [-24, 14, 24, -16],
  build: function (S, K) {
    var D = window.DA2W, dF = D.dF(D.q - D.qPhai, D.H), WM = D.B + 2 * 4 * D.H;
    function box(x0, x1, y0, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var plan = box(-15, 15, 12, -4, { color: K.white, fill: K.purple, fillOpacity: 0.25, width: 2 });
    var tl = S.tex([0, 13.3], '\\text{mặt bằng } 60\\times36\\ \\mathrm{m}', { color: K.muted, size: 1.27 });
    var bh = [[-9, 8], [9, 0]].map(function (p, i) { return S.point(p, { color: K.yellow, r: 6, label: '\\text{BH' + (i + 1) + '}', labelDir: [1.2, 1.2], labelSize: 1.45 }); });
    var cut = S.segment([-18, 4], [18, 4], { color: K.red, dash: 8, width: 3 }), tc = S.tex([-19.6, 4], 'A', { color: K.red, size: 1.5 }), tc2 = S.tex([19.6, 4], 'A', { color: K.red, size: 1.5 });
    var sec = box(-15, 15, -7, -14, { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 0 });
    var hole = box(-8, 8, -7, -10.5, { color: K.muted, fill: '#0e1420', fillOpacity: 1, width: 0 });
    var wl = S.segment([-8, -7], [-8, -14], { color: K.white, width: 7 }), wr = S.segment([8, -7], [8, -14], { color: K.white, width: 7 });
    var qL = [-14, -12, -10].map(function (x) { return S.arrow([x, -4.4], [x, -6.8], { color: K.red, width: 3 }); }), qR = [10.5, 12].map(function (x) { return S.arrow([x, -5.6], [x, -6.8], { color: K.purple, width: 3 }); });
    var tq = S.tex([-12, -3.4], '20', { color: K.red, size: 1.35 }), tr = S.tex([11.2, -4.6], '10', { color: K.purple, size: 1.35 });
    var net = S.arrow([-3, -8.6], [3, -8.6], { color: K.yellow, width: 5 }), tn = S.tex([0, -9.6], '\\Delta F=' + S.fmt(dF, 1) + '\\ \\mathrm{kN/m}', { color: K.yellow, size: 1.42 });
    var wm = S.tex([0, -15.2], '\\text{bề rộng mô hình} \\approx B+2\\cdot4H=' + S.fmt(WM, 0) + '\\ \\mathrm{m}', { color: K.green, size: 1.42 });
    S.step('Mặt bằng hầm 60 × 36 m. Cần chọn <b>một mặt cắt</b> để dựng mô hình 2D.', [S.create(plan), S.fadeIn(tl, { delay: 0.6 })]);
    S.step('Hai hố khoan BH1 và BH2 cho cùng một địa tầng năm lớp, nên một cột địa tầng dùng chung cho cả mặt cắt. Nếu hai hố khác nhau, ta chọn hố bất lợi hơn.', [S.create(bh, { dur: 0.6 })]);
    S.step('Cắt theo phương <b>ngắn</b> (36 m): ở giữa chiều dài hố, đất ít bị cản ở hai đầu nên chuyển vị lớn nhất, và giả thiết biến dạng phẳng gần đúng nhất.', [S.create([cut]), S.write([tc, tc2], { delay: 0.5 })]);
    S.step('Mặt cắt A–A: hai tường vây và đất hai bên. Hố nằm giữa, rộng 36 m.', [S.fadeOut([plan, bh, cut, tc, tc2, tl]), S.fadeIn([sec, hole], { delay: 0.5 }), S.create([wl, wr], { delay: 0.9 })]);
    S.step('Hai bên tường <b>tải mặt khác nhau</b>: trái 20, phải 10 kN/m². Không dùng được tính đối xứng, ta phải mô hình đủ cả hai tường.', [S.create(qL.concat(qR)), S.write([tq, tr], { delay: 0.5 })]);
    S.step('Chênh áp lực ngang hai bên (Rankine, theo tải mặt) tạo hợp lực không cân bằng $\\Delta F$ lên hộp hầm. Sàn truyền lực này từ tường này sang tường kia và nền phải giữ phần dư.', [S.create(net), S.write(tn, { delay: 0.5 })]);
    S.step('Mô hình cần đủ rộng để biên không ảnh hưởng: khoảng bốn lần chiều sâu đào mỗi bên (quy tắc kinh nghiệm), và sâu tới hết địa tầng đã khoan.', [S.write(wm), S.indicate(wm, { delay: 0.6 })], { wait: 1 });
  }
});
