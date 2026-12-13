/* Hoạt hình ch02 bài 4: tổ hợp theo TCVN 2737 mới (γG = 1,35; γQ = 1,5; ψ0 = 0,8) so với bản 1995 */
GeoAnim.register('ch02_to_hop_2020', {
  bbox: [-1, 10.2, 17.5, -1.2],
  build: function (S, K) {
    var Gs = 480, L = 60, sc = 0.01;
    var g95 = 1.1, l95 = 1.2, gN = 1.35, lN = 1.5 * 0.8;
    var t95 = g95 * Gs + l95 * L, tN = gN * Gs + lN * L, pct = (tN / t95 - 1) * 100;
    function R(x0, y0, x1, y1, c) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: 0.5, width: 2 }); }
    function col(x0, g, l) { return [R(x0, 0, x0 + 1.6, g * Gs * sc, K.blue), R(x0, g * Gs * sc, x0 + 1.6, (g * Gs + l * L) * sc, K.purple)]; }
    var cT = col(0.8, 1, 1), c95 = col(3.6, g95, l95), cN = col(6.4, gN, lN);
    var base = S.segment([0.3, 0], [8.7, 0], { color: K.grey, width: 2 });
    var nT = S.text([1.6, -0.7], 'tiêu chuẩn', { color: K.muted, size: 0.75 });
    var n95 = S.text([4.4, -0.7], '2737:1995', { color: K.muted, size: 0.75 });
    var nN = S.text([7.2, -0.7], 'bản mới', { color: K.muted, size: 0.75 });
    var vT = S.tex([1.6, (Gs + L) * sc + 0.5], S.fmt(Gs + L, 0), { color: K.white, size: 0.9 });
    var v95 = S.tex([4.4, t95 * sc + 0.5], S.fmt(t95, 0), { color: K.white, size: 0.9 });
    var vN = S.tex([7.2, tN * sc + 0.5], S.fmt(tN, 0), { color: K.yellow, size: 0.95 });
    var lg = [R(9.6, 9.0, 10, 9.4, K.blue), S.tex([10.3, 9.2], 'G^* = 480', { color: K.blue, size: 0.8, anchor: 'left' }), R(13, 9.0, 13.4, 9.4, K.purple), S.tex([13.7, 9.2], 'L = 60', { color: K.purple, size: 0.8, anchor: 'left' })];
    var r95a = S.tex([9.6, 7.5], '1{,}1\\,G^* + 1{,}2\\,L = ' + S.fmt(t95, 0), { color: K.white, size: 0.95, anchor: 'left' });
    var rNa = S.tex([9.6, 6.2], '1{,}35\\,G^* + 1{,}5\\psi_0 L', { color: K.yellow, size: 0.95, anchor: 'left' });
    var rNb = S.tex([9.6, 5.0], '\\psi_0 = 0{,}8\\ \\Rightarrow\\ 1{,}5\\times 0{,}8 = 1{,}2', { color: K.purple, size: 0.9, anchor: 'left' });
    var rNc = S.tex([9.6, 3.8], '= ' + S.fmt(tN, 0) + ',\\ \\ +' + S.fmt(pct, 0) + '\\,\\%', { color: K.yellow, size: 1.05, anchor: 'left' });
    var forms = [
      '(1)\\ \\gamma_G G + \\gamma_Q Q_1 + \\textstyle\\sum \\psi_0 \\gamma_Q Q_i',
      '(2)\\ (1) + 0{,}6\\,\\gamma_W W',
      '(3)\\ \\gamma_G G + \\gamma_W W + \\textstyle\\sum \\psi_0 \\gamma_Q Q_i',
      '(4)\\ \\gamma_G G + \\gamma_W W',
      '(5)\\ 0{,}85\\,\\gamma_G G + \\gamma_W W'].map(function (t, i) { return S.tex([9.6, 8.4 - 1.2 * i], t, { color: i === 4 ? K.yellow : K.white, size: 0.75, anchor: 'left' }); });
    var oldCols = [].concat(cT, c95, cN, [base, nT, n95, nN, vT, v95, vN]);
    /* lưới 17 tổ hợp */
    var rowY = [8.4, 7.2, 6.0, 4.8, 3.6], grid = [], rowLab = [], dirLab = [];
    ['X+', 'X-', 'Y+', 'Y-'].forEach(function (t, i) { dirLab.push(S.text([3.0 + i * 1.3, 9.3], t, { color: K.teal, size: 0.8 })); });
    rowY.forEach(function (y, r) {
      rowLab.push(S.tex([0.8, y], '(' + (r + 1) + ')', { color: r === 4 ? K.yellow : K.white, size: 0.9 }));
      var n = r === 0 ? 1 : 4;
      for (var i = 0; i < n; i++) grid.push(R(2.6 + i * 1.3, y - 0.4, 3.4 + i * 1.3, y + 0.4, r === 4 ? K.yellow : (r === 0 ? K.purple : K.teal)));
    });
    var cnt = S.tex([4.6, 2.2], '1 + 4\\times 4 = 17', { color: K.yellow, size: 1.1 });
    var f5 = S.tex([9.6, 2.0], '0{,}85 \\times 1{,}35 = 1{,}1475 \\approx 1{,}1', { color: K.yellow, size: 0.9, anchor: 'left' });
    var f5n = S.text([9.6, 1.0], 'dùng khi tĩnh tải có lợi (gió lật, nhổ)', { color: K.yellow, size: 0.8, anchor: 'left' });
    var gar = S.tex([9.6, 0.1], '\\text{Một hoạt tải (gara): } 1{,}5\\ \\text{(không giảm)}', { color: K.purple, size: 0.8, anchor: 'left' });

    S.step('Cùng một mặt cắt cột chịu tĩnh tải $G^* = 480$ kN và hoạt tải $L = 60$ kN. Tải tiêu chuẩn cộng lại là $540$ kN.',
      [S.fadeIn(lg), S.create(base), S.lag(S.create(cT), 0.3, 0.5), S.write(nT, { delay: 1 }), S.write(vT, { delay: 1.2 })]);
    S.step('Theo <b>TCVN 2737:1995</b>: tĩnh tải nhân $1{,}1$, hoạt tải nhân $1{,}2$, cho $' + S.fmt(t95, 0) + '$ kN.',
      [S.lag(S.create(c95), 0.3), S.write(n95, { delay: 0.8 }), S.write(v95, { delay: 1 }), S.write(r95a, { delay: 1.2 })]);
    S.step('Theo <b>bản mới</b>: $\\gamma_G = 1{,}35$; hoạt tải $\\gamma_Q = 1{,}5$ nhân thêm $\\psi_0 = 0{,}8$ (nhiều hoạt tải) $= 1{,}2$. Kết quả $' + S.fmt(tN, 0) + '$ kN, lớn hơn khoảng $20\\,\\%$ — chủ yếu do $\\gamma_G$.',
      [S.lag(S.create(cN), 0.3), S.write(nN, { delay: 0.8 }), S.write(vN, { delay: 1 }), S.write(rNa, { delay: 1.2 }), S.write(rNb, { delay: 2 }), S.write(rNc, { delay: 3 }), S.indicate(vN, { delay: 3.5 })], { wait: 1 });
    S.step('Bản mới có <b>5 tổ hợp cơ bản</b>: (1) chỉ tải đứng; (2) thêm gió $0{,}6\\gamma_W W = 0{,}9W$; (3) gió là chủ đạo; (4) chỉ $G$ và gió; (5) tĩnh tải chỉ $0{,}85\\gamma_G$.',
      [S.fadeOut([r95a, rNa, rNb, rNc, lg], { dur: 0.5 }), S.lag(S.write(forms), 0.35, 0.7)], { wait: 1 });
    S.step('Gió có phương X, Y và chiều $\\pm$ nên (2)–(5) mỗi tổ hợp tách thành 4: tổng số tổ hợp ULS là $1 + 4 \\times 4 = 17$.',
      [S.fadeOut(oldCols, { dur: 0.5 }), S.fadeIn(dirLab, { delay: 0.6 }), S.fadeIn(rowLab, { delay: 0.6 }), S.lag(S.create(grid), 0.1, 0.8), S.write(cnt, { delay: 2.6 })], { wait: 1 });
    S.step('Tổ hợp (5) dùng khi tĩnh tải <b>có lợi</b>: $0{,}85 \\times 1{,}35 = 1{,}1475$, thực hành lấy $1{,}1$. Sàn chỉ có <b>một</b> hoạt tải (gara) thì giữ $1{,}5$.',
      [S.indicate(grid.slice(13), { color: K.yellow }), S.write(f5, { delay: 0.6 }), S.fadeIn(f5n, { delay: 1.4 }), S.write(gar, { delay: 2.2 })], { wait: 1 });
    S.step('Tóm lại: bản mới có $\\gamma_G = 1{,}35$, $\\gamma_Q = \\gamma_W = 1{,}5$, hệ số tổ hợp $\\psi_0$ và 17 tổ hợp ULS; nhà phố hiện vẫn dùng bản 1995 cho tiết kiệm.',
      [S.indicate(cnt, { dur: 1.2 })], { wait: 1.5 });
  }
});
