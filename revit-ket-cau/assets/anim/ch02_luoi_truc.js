/* Hoạt hình ch02 b2: lưới trục (Grid): tọa độ, giao điểm, ô lưới, diện tích bao */
GeoAnim.register('ch02_luoi_truc', {
  bbox: [-2.6, 9.4, 17.2, -1.6],
  build: function (S, K) {
    var s = 0.75, xs = [0, 3.6, 7.8, 11.4], ys = [0, 4.5, 7.5], dx = S.value(0);
    var f = function (x, d) { return S.fmt(x, d); };
    function X(i) { return (xs[i] + (i === 1 ? dx.s.v : 0)) * s; }
    function Y(j) { return ys[j] * s; }
    var W = xs[3] * s, H = ys[2] * s, i, j;
    var vl = [], vb = [], vt = [], hl = [], hb = [], ht = [], dm = [], dt = [], pts = [], cells = [], cols = [];
    function mkV(i) {
      vl.push(S.segment(function () { return [X(i), -0.55]; }, function () { return [X(i), H + 0.55]; }, { color: K.blue, width: 2, dash: 12 }));
      vb.push(S.circle(function () { return [X(i), -0.95]; }, 0.33, { color: K.blue, width: 2.5 }));
      vt.push(S.tex(function () { return [X(i), -0.95]; }, String(i + 1), { color: K.blue, size: 0.8 }));
    }
    function mkH(j) {
      hl.push(S.segment([-0.55, Y(j)], [W + 0.55, Y(j)], { color: K.green, width: 2, dash: 12 }));
      hb.push(S.circle([-0.95, Y(j)], 0.33, { color: K.green, width: 2.5 }));
      ht.push(S.tex([-0.95, Y(j)], 'ABC'.charAt(j), { color: K.green, size: 0.8 }));
    }
    for (i = 0; i < 4; i++) mkV(i);
    for (j = 0; j < 3; j++) mkH(j);
    for (i = 0; i < 3; i++) (function (i) {
      dm.push(S.arrow(function () { return [X(i), H + 0.9]; }, function () { return [X(i + 1), H + 0.9]; }, { color: K.orange, width: 2 }));
      dm.push(S.arrow(function () { return [X(i + 1), H + 0.9]; }, function () { return [X(i), H + 0.9]; }, { color: K.orange, width: 2 }));
      dt.push(S.tex(function () { return [(X(i) + X(i + 1)) / 2, H + 1.45]; }, function () { return f((X(i + 1) - X(i)) / s, 1); }, { color: K.orange, size: 0.8 }));
    })(i);
    var vd = [], vdt = [];
    for (j = 0; j < 2; j++) (function (j) {
      vd.push(S.arrow([W + 0.9, Y(j)], [W + 0.9, Y(j + 1)], { color: K.orange, width: 2 }));
      vd.push(S.arrow([W + 0.9, Y(j + 1)], [W + 0.9, Y(j)], { color: K.orange, width: 2 }));
      vdt.push(S.tex([W + 1.55, (Y(j) + Y(j + 1)) / 2], (j === 0 ? '4{,}5' : '3{,}0'), { color: K.orange, size: 0.8 }));
    })(j);
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) (function (i, j) {
      pts.push(S.point(function () { return [X(i), Y(j)]; }, { color: K.yellow, r: 5 }));
      cols.push(S.polygon(function () { var x = X(i), y = Y(j), a = 0.17; return [[x - a, y - a], [x + a, y - a], [x + a, y + a], [x - a, y + a]]; },
        { color: K.white, fill: K.white, fillOpacity: 0.7, width: 1.5 }));
    })(i, j);
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) (function (i, j) {
      cells.push(S.polygon(function () { return [[X(i), Y(j)], [X(i + 1), Y(j)], [X(i + 1), Y(j + 1)], [X(i), Y(j + 1)]]; },
        { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 0 }));
    })(i, j);
    var bound = S.polygon([[0, 0], [W, 0], [W, H], [0, H]], { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.08, dash: 9 });
    var px = 10.9, nx = 4, ny = 3, A = xs[3] * ys[2];
    var l1 = S.text([px, 7.9], 'Số giao điểm', { color: K.muted, anchor: 'left', size: 0.9 });
    var r1 = S.tex([px, 7.1], 'm\\,n = ' + nx + '\\cdot' + ny + ' = ' + nx * ny, { color: K.yellow, size: 1, anchor: 'left' });
    var l2 = S.text([px, 5.6], 'Số ô lưới', { color: K.muted, anchor: 'left', size: 0.9 });
    var r2 = S.tex([px, 4.8], '(m-1)(n-1) = ' + (nx - 1) * (ny - 1), { color: K.teal, size: 1, anchor: 'left' });
    var l3 = S.text([px, 3.3], 'Diện tích bao', { color: K.muted, anchor: 'left', size: 0.9 });
    var r3 = S.tex([px, 2.5], f(xs[3], 1) + '\\times ' + f(ys[2], 1) + ' = ' + f(A, 1) + '\\ \\mathrm{m}^2', { color: K.yellow, size: 1, anchor: 'left' });
    var r4 = S.text([px, 0.9], 'Cột bám giao điểm:', { color: K.orange, anchor: 'left', size: 0.85 });
    var r5 = S.text([px, 0.2], 'dời trục: cột đi theo', { color: K.orange, anchor: 'left', size: 0.85 });

    S.step('Mặt bằng: trục đầu tiên đánh số hiệu <b>1</b>. Các trục sau sẽ tự tăng số.',
      [S.create(vl[0], { dur: 1.2 }), S.create(vb[0], { delay: 0.8 }), S.write(vt[0], { delay: 1 })]);
    S.step('Dùng Copy với các nhịp 3,6; 4,2; 3,6 m để có thêm trục 2, 3, 4. Tọa độ trục là tổng các nhịp trước nó.',
      [S.lag([S.create(vl[1]), S.create(vl[2]), S.create(vl[3])], 0.4), S.lag([S.create(vb[1]), S.create(vb[2]), S.create(vb[3])], 0.4, 0.5),
       S.lag([S.write(vt[1]), S.write(vt[2]), S.write(vt[3])], 0.4, 0.7), S.lag([S.create(dm), S.write(dt)], 0.1, 1.8)]);
    S.step('Theo phương ngược lại vẽ trục <b>A, B, C</b> cách nhau 4,5 m và 3,0 m.',
      [S.lag([S.create(hl[0]), S.create(hl[1]), S.create(hl[2])], 0.4), S.lag([S.create(hb[0]), S.create(hb[1]), S.create(hb[2])], 0.4, 0.4),
       S.lag([S.write(ht[0]), S.write(ht[1]), S.write(ht[2])], 0.4, 0.6), S.create(vd, { delay: 1.4 }), S.write(vdt, { delay: 1.6 })]);
    S.step('Hai họ trục cắt nhau tạo $m \\cdot n$ giao điểm, mỗi giao điểm là một vị trí đặt cột.',
      [S.lag(S.fadeIn(pts, { scale: 0.2, dur: 0.4 }), 0.1), S.write([l1, r1], { delay: 1.4 })]);
    S.step('Giữa các trục là các <b>ô lưới</b>: có $(m-1)(n-1)$ ô.',
      [S.lag(S.fadeIn(cells, { dur: 0.6 }), 0.2), S.write([l2, r2], { delay: 1.2 })]);
    S.step('Diện tích bao bằng tổng nhịp theo X nhân tổng nhịp theo Y: $11{,}4 \\times 7{,}5 = 85{,}5\\ \\text{m}^2$.',
      [S.create(bound, { dur: 1.2 }), S.write([l3, r3], { delay: 0.8 })]);
    S.step('Cột đặt vào các giao điểm lưới, nên cột bám vào trục chứ không bám vào tọa độ cố định.',
      [S.lag(S.fadeIn(cols, { scale: 0.3, dur: 0.4 }), 0.08), S.write([r4, r5], { delay: 1.2 })]);
    S.step('Thử dời trục 2 sang phải 0,6 m: bốn cột trên trục đó đi theo, các nhịp kề bên đổi thành 4,2 và 3,6.',
      [S.tween(function (t) { dx.s.v = 0.6 * t; }, { dur: 2.2 }), S.indicate(dt, { delay: 2 })]);
    S.step('Tóm lại: tọa độ trục $x_k = s_1 + \\dots + s_{k-1}$; số ô $(m-1)(n-1)$; số giao điểm $m\\,n$; diện tích bao là tích hai tổng nhịp.',
      [S.indicate([r1, r2, r3], { dur: 1.2 })], { wait: 1.2 });
  }
});
