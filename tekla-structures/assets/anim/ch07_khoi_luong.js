/* Hoạt hình ch07 bài 4: thép H-300X150X6.5X9 — diện tích tiết diện, khối lượng, chu vi sơn, lượng sơn */
GeoAnim.register('ch07_khoi_luong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var h = 300, b = 150, tw = 6.5, tf = 9, Lm = 6, rho = 7850e-6;
    var Af = 2 * b * tf, Aw = (h - 2 * tf) * tw, A = Af + Aw, g = A * rho, m = g * Lm;
    var P = 4 * b + 2 * h - 2 * tw, S1 = P / 1000 * Lm, perT = S1 / (m / 1000);
    var DFT = 80, VS = 60, k = 0.3, Vlt = S1 * DFT / (10 * VS), Vmua = Vlt * (1 + k);
    var f = function (x, d) { return S.fmt(x, d == null ? 2 : d); };
    var sc = 0.022, cx = -4.4, cy = 0.2;
    function P2(x, y) { return [cx + x * sc, cy + y * sc]; }
    var hw = b / 2, ht = h / 2, wt = tw / 2;
    var outline = S.polygon([P2(-hw, ht), P2(hw, ht), P2(hw, ht - tf), P2(wt, ht - tf), P2(wt, -ht + tf), P2(hw, -ht + tf), P2(hw, -ht), P2(-hw, -ht), P2(-hw, -ht + tf), P2(-wt, -ht + tf), P2(-wt, ht - tf), P2(-hw, ht - tf)],
      { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var perim = S.polygon(outline.s.pts || [P2(-hw, ht), P2(hw, ht), P2(hw, ht - tf), P2(wt, ht - tf), P2(wt, -ht + tf), P2(hw, -ht + tf), P2(hw, -ht), P2(-hw, -ht), P2(-hw, -ht + tf), P2(-wt, -ht + tf), P2(-wt, ht - tf), P2(-hw, ht - tf)],
      { color: K.yellow, width: 5, fillOpacity: 0 });
    function rect(x0, y0, x1, y1, col) { return S.polygon([P2(x0, y0), P2(x1, y0), P2(x1, y1), P2(x0, y1)], { color: col, fill: col, fillOpacity: 0.5, width: 2 }); }
    var fl1 = rect(-hw, ht - tf, hw, ht, K.blue), fl2 = rect(-hw, -ht, hw, -ht + tf, K.blue), web = rect(-wt, -ht + tf, wt, ht - tf, K.green);
    var lh = S.tex([-7.1, cy], 'h = ' + h, { color: K.white, size: 0.8 });
    var lbb = S.tex([cx, -3.75], 'b = ' + b, { color: K.white, size: 0.8 });
    var X = -1.6;
    var dims = S.tex([X, 4.1], 'h=' + h + ',\\ b=' + b + ',\\ t_w=' + f(tw, 1).replace('.', '{,}') + ',\\ t_f=' + tf + '\\ (\\text{mm})', { color: K.text, size: 0.8, anchor: 'left' });
    var a1 = S.tex([X, 2.7], 'A_f = 2\\cdot' + b + '\\cdot' + tf + ' = ' + Af, { color: K.blue, size: 0.9, anchor: 'left' });
    var a2 = S.tex([X, 1.7], 'A_w = (' + h + '-' + (2 * tf) + ')\\cdot 6{,}5 = ' + Aw, { color: K.green, size: 0.9, anchor: 'left' });
    var a3 = S.tex([X, 0.6], 'A = ' + A + '\\ \\text{mm}^2', { color: K.white, size: 1, anchor: 'left' });
    var m1 = S.tex([X, -0.7], 'g = A\\cdot 7850\\cdot 10^{-6} \\approx ' + f(g) + '\\ \\text{kg/m}', { color: K.white, size: 0.9, anchor: 'left' });
    var m2 = S.tex([X, -1.8], 'm = g\\cdot L = ' + f(g) + '\\cdot ' + Lm + ' \\approx ' + f(m, 1) + '\\ \\text{kg}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var p1 = S.tex([X, 3.0], 'P = 4b + 2h - 2t_w', { color: K.yellow, size: 0.95, anchor: 'left' });
    var p2 = S.tex([X, 1.9], 'P = ' + (4 * b) + '+' + (2 * h) + '-' + (2 * tw) + ' = ' + P + '\\ \\text{mm}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var p3 = S.tex([X, 0.5], 'S = P\\cdot L = ' + f(P / 1000, 3) + '\\cdot ' + Lm + ' \\approx ' + f(S1) + '\\ \\text{m}^2', { color: K.orange, size: 0.9, anchor: 'left' });
    var p4 = S.tex([X, -0.8], '\\dfrac{S}{m} \\approx ' + f(perT, 1) + '\\ \\text{m}^2/\\text{tấn}', { color: K.orange, size: 0.9, anchor: 'left' });
    var v0 = S.tex([X, 3.2], '\\text{ví dụ: DFT}=' + DFT + '\\,\\mu\\text{m},\\ VS=' + VS + '\\%,\\ k=' + (k * 100) + '\\%', { color: K.text, size: 0.75, anchor: 'left' });
    var v1 = S.tex([X, 1.8], 'V_{lt} = \\dfrac{S\\cdot DFT}{10\\cdot VS} \\approx ' + f(Vlt) + '\\ \\text{lít}', { color: K.teal, size: 0.9, anchor: 'left' });
    var v2 = S.tex([X, 0.3], 'V_{mua} = V_{lt}(1+k) \\approx ' + f(Vmua) + '\\ \\text{lít}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var e1 = S.tex([X, 2.6], 'm = g\\cdot L,\\quad g = A\\cdot 7850\\cdot 10^{-6}', { color: K.white, size: 0.85, anchor: 'left' });
    var e2 = S.tex([X, 1.4], 'S = P\\cdot L,\\quad P = 4b+2h-2t_w', { color: K.orange, size: 0.85, anchor: 'left' });
    var e3 = S.tex([X, 0.2], 'V_{mua} = \\dfrac{S\\cdot DFT}{10\\cdot VS}(1+k)', { color: K.teal, size: 0.85, anchor: 'left' });

    S.step('Mặt cắt thép hình H-300X150X6.5X9: cao $h=' + h + '$, rộng cánh $b=' + b + '$, dày bụng $t_w=6{,}5$, dày cánh $t_f=' + tf + '$ (mm).',
      [S.create(outline, { dur: 1.8 }), S.write(lh, { delay: 1 }), S.write(lbb, { delay: 1.2 }), S.write(dims, { delay: 1.4 })]);
    S.step('Chia mặt cắt thành hai cánh và một bụng, rồi cộng diện tích: $A = 2bt_f + (h-2t_f)t_w = ' + A + '$ mm².',
      [S.lag([S.create(fl1), S.create(fl2), S.create(web)], 0.4), S.write(a1, { delay: 1.4 }), S.write(a2, { delay: 2 }), S.write(a3, { delay: 2.6 })]);
    S.step('Thép nặng $7850$ kg/m³, nên mỗi mét dài nặng $g \\approx ' + f(g) + '$ kg; cột dài $' + Lm + '$ m nặng $' + f(m, 1) + '$ kg.',
      [S.write(m1), S.write(m2, { delay: 1.2 })]);
    S.step('Để sơn, ta cần <b>chu vi</b> mặt cắt: đi vòng quanh mọi mặt thép, $P = 4b+2h-2t_w = ' + P + '$ mm.',
      [S.fadeOut([dims, a1, a2, a3, m1, m2, fl1, fl2, web], { dur: 0.4 }), S.create(perim, { dur: 2.5, delay: 0.4 }), S.write(p1, { delay: 0.6 }), S.write(p2, { delay: 1.8 })]);
    S.step('Diện tích sơn là chu vi nhân chiều dài: $S = P\\cdot L \\approx ' + f(S1) + '$ m², tức khoảng $' + f(perT, 1) + '$ m² trên mỗi tấn thép.',
      [S.write(p3), S.write(p4, { delay: 1.2 })]);
    S.step('Đổi sang lượng sơn: $V_{lt} = \\dfrac{S\\cdot DFT}{10\\cdot VS}$, cộng hao hụt $k$ được $V_{mua} \\approx ' + f(Vmua) + '$ lít (ví dụ DFT $' + DFT + '\\,\\mu$m, VS $' + VS + '\\%$).',
      [S.fadeOut([p1, p2, p3, p4, perim], { dur: 0.4 }), S.write(v0, { delay: 0.5 }), S.write(v1, { delay: 1.2 }), S.write(v2, { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> $A \\to g \\to m$ cho khối lượng; $P \\to S$ cho diện tích sơn; rồi đổi ra lít sơn. Tekla cho cùng kết quả trong Report.',
      [S.fadeOut([v0, v1, v2], { dur: 0.4 }), S.write(e1, { delay: 0.5 }), S.write(e2, { delay: 1.2 }), S.write(e3, { delay: 1.9 }), S.indicate(e3, { delay: 3 })], { wait: 1 });
  }
});
