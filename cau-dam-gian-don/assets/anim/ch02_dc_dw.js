/* Hoạt hình ch02 bài 1: tĩnh tải DC, DW chồng lên dầm giản đơn; phản lực và mô men wL²/8 */
GeoAnim.register('ch02_dc_dw', {
  bbox: [-3.2, 8.8, 21.2, -7.4],
  build: function (S, K) {
    var L = 32.4, X = 16, gc = 24.5;
    var wd = 0.5647 * gc, wb = 0.2 * 2.2 * gc, wlc = 2 * 6 / 5, wdw = 0.075 * 22.5 * 8 / 5;
    var wdc = wd + wb + wlc, wt = wdc + wdw;
    var k8 = L * L / 8, Mmax = wt * k8, Vmax = wt * L / 2;
    var sc = 0.2, y0 = 0.5, base = -3.7, sm = 3.2 / Mmax;
    var f = function (v, d) { return S.fmt(v, d); };

    var beam = S.polygon([[0, -0.6], [X, -0.6], [X, 0.4], [0, 0.4]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2.5 });
    var supA = S.polygon([[0, -0.6], [-0.6, -1.5], [0.6, -1.5]], { color: K.white, width: 2 });
    var supB = S.polygon([[X, -0.6], [X - 0.6, -1.5], [X + 0.6, -1.5]], { color: K.white, width: 2 });
    var span = S.segment([0, -1.95], [X, -1.95], { color: K.muted, width: 1.5 });
    var spanL = S.tex([X / 2, -2.4], 'L = ' + f(L, 1) + '\\ \\text{m}', { color: K.muted, size: 0.8 });

    function layer(h0, h1, col) {
      return S.polygon([[0, y0 + h0], [X, y0 + h0], [X, y0 + h1], [0, y0 + h1]], { color: col, fill: col, fillOpacity: 0.4, width: 2 });
    }
    var h1 = wd * sc, h2 = h1 + wb * sc, h3 = h2 + wlc * sc, h4 = h3 + wdw * sc;
    var lD = layer(0, h1, K.blue), lB = layer(h1, h2, K.green), lC = layer(h2, h3, K.orange), lW = layer(h3, h4, K.red);
    var tD = S.tex([X + 0.4, 1.8], 'w_{d} = ' + f(wd, 2), { color: K.blue, size: 0.85, anchor: 'left' });
    var tB = S.tex([X + 0.4, 3.7], 'w_{b} = ' + f(wb, 2), { color: K.green, size: 0.85, anchor: 'left' });
    var tC = S.tex([X + 0.4, 5.1], 'w_{lc} = ' + f(wlc, 2), { color: K.orange, size: 0.85, anchor: 'left' });
    var tW = S.tex([X + 0.4, 6.4], 'w_{DW} = ' + f(wdw, 2), { color: K.red, size: 0.85, anchor: 'left' });
    var tDC = S.tex([-0.4, 1.8], 'DC', { color: K.blue, size: 1, anchor: 'right' });
    var tDW = S.tex([-0.4, 6.4], 'DW', { color: K.red, size: 1, anchor: 'right' });
    var wTot = S.tex([X / 2, 7.9], 'w = ' + f(wdc, 2) + ' + ' + f(wdw, 2) + ' = ' + f(wt, 2) + '\\ \\text{kN/m}', { color: K.yellow, size: 1 });
    var arrows = [];
    for (var i = 0; i <= 8; i++) arrows.push(S.arrow([X * i / 8, y0 + h4 + 0.5], [X * i / 8, y0 + h4 + 0.02], { color: K.yellow, width: 2 }));
    var rA = S.arrow([0, -3.2], [0, -1.55], { color: K.teal, width: 4 });
    var rB = S.arrow([X, -3.2], [X, -1.55], { color: K.teal, width: 4 });
    var vA = S.tex([-0.7, -2.6], 'V = ' + f(Vmax, 0), { color: K.teal, size: 0.8, anchor: 'right' });
    var vB = S.tex([X + 0.7, -2.6], 'V = ' + f(Vmax, 0), { color: K.teal, size: 0.8, anchor: 'left' });
    var axis = S.segment([0, base], [X, base], { color: K.muted, width: 1.5 });
    var par = [], n = 40;
    for (i = 0; i <= n; i++) { var x = X * i / n; par.push([x, base - sm * wt * (x / X * L) * (L - x / X * L) / 2]); }
    var mdiag = S.polygon(par, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 3 });
    var mTxt = S.tex([X / 2, base - 1.2], 'M_{L/2} = \\dfrac{wL^2}{8} = ' + f(Mmax, 0) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}', { color: K.white, size: 0.95 });

    S.step('Một dầm giản đơn nhịp $L = ' + f(L, 1) + '$ m. Chưa có xe nào, dầm đã phải gánh <b>chính nó</b> cùng mọi thứ đặt lên nó: đó là <b>tĩnh tải</b>.',
      [S.create(beam), S.create([supA, supB]), S.create(span, { delay: 0.6 }), S.write(spanL, { delay: 0.8 })]);
    S.step('Trước hết là <b>trọng lượng phiến dầm</b> (DC): $w_d = \\gamma A = ' + f(wd, 2) + '$ kN/m, rải đều dọc dầm.',
      [S.create(lD), S.write(tD, { delay: 0.6 }), S.write(tDC, { delay: 0.6 })]);
    S.step('Chồng lên là <b>bản mặt cầu</b> (DC): $w_b = t_s S \\gamma_c = ' + f(wb, 2) + '$ kN/m phần diện tích của một dầm chủ.',
      [S.create(lB), S.write(tB, { delay: 0.6 })]);
    S.step('Thêm <b>lan can</b> (DC) $' + f(wlc, 2) + '$ kN/m. Cộng ba phần: $w_{DC} = ' + f(wdc, 2) + '$ kN/m.',
      [S.create(lC), S.write(tC, { delay: 0.6 })]);
    S.step('Cuối cùng là <b>lớp phủ mặt cầu</b> (DW), màu đỏ: $w_{DW} = ' + f(wdw, 2) + '$ kN/m. DW tính riêng vì hệ số tải khác DC.',
      [S.create(lW), S.write(tW, { delay: 0.6 }), S.write(tDW, { delay: 0.6 })]);
    S.step('Gộp lại ta có tải rải đều $w = ' + f(wt, 2) + '$ kN/m. Tải này đè xuống, hai gối đỡ lên bằng hai <b>phản lực</b> bằng nhau: $V = wL/2 = ' + f(Vmax, 0) + '$ kN.',
      [S.lag(S.create(arrows, { dur: 0.5 }), 0.06), S.write(wTot, { delay: 0.8 }), S.create([rA, rB], { delay: 1.2 }), S.write([vA, vB], { delay: 1.6 })]);
    S.step('Mô men uốn là một <b>parabol</b>: bằng 0 ở gối, lớn nhất giữa nhịp, $M_{L/2} = wL^2/8 = ' + f(Mmax, 0) + '$ kN·m.',
      [S.create(axis), S.create(mdiag, { dur: 1.8 }), S.write(mTxt, { delay: 1.5 })]);
    S.step('<b>Tóm lại:</b> tĩnh tải = DC + DW; với tải đều $w$ trên nhịp $L$: $M_{L/2} = wL^2/8$, $V_{gối} = wL/2$.',
      [S.indicate(mTxt, { dur: 1.2 }), S.indicate([vA, vB], { delay: 0.5 })], { wait: 1.5 });
  }
});
