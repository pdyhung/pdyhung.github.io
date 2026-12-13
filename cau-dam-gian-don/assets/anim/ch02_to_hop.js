/* Hoạt hình ch02 bài 6: tổ hợp tải trọng - DC, DW, LL+IM nhân hệ số ở Cường độ I, Sử dụng I, Sử dụng III */
GeoAnim.register('ch02_to_hop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var L = 32.4, k8 = L * L / 8;
    var wdc = 0.5647 * 24.5 + 0.2 * 2.2 * 24.5 + 2 * 6 / 5, wdw = 0.075 * 22.5 * 8 / 5;
    var Mdc = wdc * k8, Mdw = wdw * k8;
    function il(x) { return x <= L / 2 ? x / 2 : (L - x) / 2; }
    var mT = 0;
    for (var u = 0; u <= L - 8.6; u += 0.01) { var m = 35 * il(u) + 145 * il(u + 4.3) + 145 * il(u + 8.6); if (m > mT) mT = m; }
    var Mll = 0.7 * (1.33 * mT + 9.3 * k8);
    var g = S.value(0), sx = 9 / 10800, x0 = -7;
    function seg(a, b, y, col) { return S.polygon(function () { return [[a(), y], [b(), y], [b(), y + 0.9], [a(), y + 0.9]]; }, { color: col, fill: col, fillOpacity: 0.5, width: 2 }); }
    var cols = [K.blue, K.teal, K.orange], M = [Mdc, Mdw, Mll];
    function row(y, gam, live) {
      var a = [function () { return x0; }], i;
      var w = function (i) { return function () { return M[i] * sx * (1 + (gam[i] - 1) * live()); }; };
      var ends = [], acc = function (n) { return function () { var s = x0; for (var j = 0; j <= n; j++) s += w(j)(); return s; }; };
      return [0, 1, 2].map(function (i) { return seg(i === 0 ? a[0] : acc(i - 1), acc(i), y, cols[i]); });
    }
    var one = function () { return 0; };
    var r1 = row(1.9, [1, 1, 1], one);
    var r2 = row(-0.6, [1.25, 1.5, 1.75], function () { return g.s.v; });
    var r3 = row(-3.6, [1, 1, 0.8], function () { return 1; });
    var eq = S.tex([0, 4.4], '\\sum \\eta_i\\gamma_i Q_i\\ \\le\\ \\varphi R_n', { color: K.white, size: 1 });
    var lg = [S.tex([-4, 3.5], 'DC', { color: K.blue, size: 0.9 }), S.tex([0, 3.5], 'DW', { color: K.teal, size: 0.9 }), S.tex([4, 3.5], 'LL{+}IM', { color: K.orange, size: 0.9 })];
    var n1 = S.tex([x0, 3.05], '\\text{Sử dụng I } (\\gamma = 1)', { color: K.muted, size: 0.8, anchor: 'left' });
    var n2 = S.tex([x0, 0.55], '\\text{Cường độ I}', { color: K.muted, size: 0.8, anchor: 'left' });
    var n3 = S.tex([x0, -2.3], '\\text{Sử dụng III } (\\text{LL}\\times 0{,}8)', { color: K.muted, size: 0.8, anchor: 'left' });
    var s1 = Mdc + Mdw + Mll, Mu = 1.25 * Mdc + 1.5 * Mdw + 1.75 * Mll, s3 = Mdc + Mdw + 0.8 * Mll;
    var v1 = S.tex([x0 + s1 * sx + 0.2, 2.35], f(s1, 0), { color: K.white, size: 0.9, anchor: 'left' });
    var v2 = S.tex(function () { var t = Mdc * (1 + 0.25 * g.s.v) + Mdw * (1 + 0.5 * g.s.v) + Mll * (1 + 0.75 * g.s.v); return [x0 + t * sx + 0.2, -0.15]; },
      function () { return f(Mdc * (1 + 0.25 * g.s.v) + Mdw * (1 + 0.5 * g.s.v) + Mll * (1 + 0.75 * g.s.v), 0); }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var v3 = S.tex([x0 + s3 * sx + 0.2, -2.75], f(s3, 0), { color: K.white, size: 0.9, anchor: 'left' });
    var gx = [-0.5, 0, 0.5].map(function (_, i) { return null; });
    var cum = function (n) { var s = 0; for (var j = 0; j <= n; j++) s += M[j] * (1 + ([0.25, 0.5, 0.75][j]) ); return s; };
    var gl = [0, 1, 2].map(function (i) {
      var st = 0; for (var j = 0; j < i; j++) st += M[j] * (1 + [0.25, 0.5, 0.75][j]);
      var cx = x0 + (st + M[i] * (1 + [0.25, 0.5, 0.75][i]) / 2) * sx;
      return S.tex([cx, -1.35], '\\gamma = ' + ['1{,}25', '1{,}50', '1{,}75'][i], { color: cols[i], size: 0.8 });
    });
    var eta = S.tex([0, -4.4], '\\eta = 1{,}05\\ \\Rightarrow\\ M_u = 1{,}05\\cdot ' + f(Mu, 0) + ' = ' + f(1.05 * Mu, 0) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}', { color: K.yellow, size: 0.95 });
    var fin = S.tex([0, -4.4], 'M_u = \\eta\\,(1{,}25\\,DC + 1{,}5\\,DW + 1{,}75\\,LL)', { color: K.yellow, size: 1 });

    S.step('Cùng một dầm phải đạt nhiều yêu cầu. Mỗi yêu cầu là một <b>trạng thái giới hạn</b>: tổng tải nhân hệ số không vượt sức kháng.',
      [S.write(eq), S.fadeIn(lg, { delay: 0.8 })]);
    S.step('<b>Sử dụng I</b>: mọi hệ số bằng $1$. Mô men giữa nhịp: $' + f(Mdc, 0) + ' + ' + f(Mdw, 0) + ' + ' + f(Mll, 0) + ' = ' + f(s1, 0) + '$ kN·m.',
      [S.fadeIn(n1), S.create(r1, { delay: 0.3 }), S.fadeIn(v1, { delay: 1 })]);
    S.step('<b>Cường độ I</b>: $\\gamma_{DC} = 1{,}25$, $\\gamma_{DW} = 1{,}50$, $\\gamma_{LL} = 1{,}75$. Các thanh nở ra, hoạt tải tăng nhiều nhất.',
      [S.fadeIn(n2), S.create(r2, { delay: 0.3 }), S.fadeIn(v2, { delay: 0.8 }), S.set(g, { v: 1, dur: 2.5, delay: 1.2, ease: 'inOut' }), S.fadeIn(gl, { delay: 3.7 })], { wait: 1 });
    S.step('Được $M_u = 1{,}25\\cdot ' + f(Mdc, 0) + ' + 1{,}5\\cdot ' + f(Mdw, 0) + ' + 1{,}75\\cdot ' + f(Mll, 0) + ' = ' + f(Mu, 0) + '$ kN·m, đây thường là tổ hợp quyết định sức kháng uốn.',
      [S.indicate(r2[2], { delay: 0.3 }), S.indicate(v2, { delay: 0.6 })], { wait: 1 });
    S.step('<b>Sử dụng III</b> (kiểm tra ứng suất kéo dầm dự ứng lực): hoạt tải chỉ nhân $0{,}8$, cho $' + f(s3, 0) + '$ kN·m.',
      [S.fadeIn(n3), S.create(r3, { delay: 0.3 }), S.fadeIn(v3, { delay: 1 })]);
    S.step('Cầu quan trọng: <b>hệ số điều chỉnh</b> $\\eta = \\eta_D\\eta_R\\eta_I = 1{,}05$ nhân thêm vào nội lực ở trạng thái giới hạn cường độ.',
      [S.write(eta)], { wait: 1 });
    S.step('<b>Tóm lại:</b> chọn trạng thái giới hạn, nhân hệ số tải trọng $\\gamma$ từng loại, rồi nhân $\\eta$ để so với sức kháng.',
      [S.fadeOut(eta, { dur: 0.3 }), S.write(fin, { delay: 0.3 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
