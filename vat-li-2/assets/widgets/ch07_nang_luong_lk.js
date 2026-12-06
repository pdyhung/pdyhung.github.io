(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var H = 6.63e-34, CL = 3.00e8, QE = 1.60e-19, HC = 1240;
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function spec(l) {
    var r = 0, g = 0, b = 0, k = 1;
    if (l < 380) return '#8a5cf6';
    if (l > 780) return '#b0413e';
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else { r = 1; }
    if (l < 420) k = 0.4 + 0.6 * (l - 380) / 40; else if (l > 700) k = 0.4 + 0.6 * (780 - l) / 80;
    var c = function (v) { return Math.round(255 * Math.pow(v * k, 0.8)); };
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  GeoWidget.register('ch07_nang_luong_lk', function (ui, el) {
    /* [ký hiệu, A, Z, năng lượng liên kết riêng MeV/nuclôn] */
    var NU = { H2: ['²H', 2, 1, 1.112], H3: ['³H', 3, 1, 2.827], He3: ['³He', 3, 2, 2.573], He4: ['⁴He', 4, 2, 7.074], Li6: ['⁶Li', 6, 3, 5.332], Be9: ['⁹Be', 9, 4, 6.463], C12: ['¹²C', 12, 6, 7.680], O16: ['¹⁶O', 16, 8, 7.976], Ne20: ['²⁰Ne', 20, 10, 8.032], Fe56: ['⁵⁶Fe', 56, 26, 8.790], Sr90: ['⁹⁰Sr', 90, 38, 8.696], Kr92: ['⁹²Kr', 92, 36, 8.512], Sr94: ['⁹⁴Sr', 94, 38, 8.593], Ag107: ['¹⁰⁷Ag', 107, 47, 8.554], Sn120: ['¹²⁰Sn', 120, 50, 8.505], Xe140: ['¹⁴⁰Xe', 140, 54, 8.290], Ba141: ['¹⁴¹Ba', 141, 56, 8.327], Pb208: ['²⁰⁸Pb', 208, 82, 7.867], U235: ['²³⁵U', 235, 92, 7.591], U238: ['²³⁸U', 238, 92, 7.570] };
    var ORDER = ['H2', 'H3', 'He3', 'He4', 'Li6', 'Be9', 'C12', 'O16', 'Ne20', 'Fe56', 'Sr90', 'Ag107', 'Sn120', 'Pb208', 'U238'];
    var RX = {
      f1: ['Phân hạch ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n', ['U235'], ['Ba141', 'Kr92']],
      f2: ['Phân hạch ²³⁵U + n → ¹⁴⁰Xe + ⁹⁴Sr + 2n', ['U235'], ['Xe140', 'Sr94']],
      u1: ['Nhiệt hạch ²H + ³H → ⁴He + n', ['H2', 'H3'], ['He4']],
      u2: ['Nhiệt hạch ²H + ²H → ³He + n', ['H2', 'H2'], ['He3']]
    };
    var D0 = { rx: 'f1', nu: 'Fe56', A: 56 };
    var st = { rx: D0.rx, nu: D0.nu };
    var selR = ui.select({ label: 'Phản ứng', value: st.rx, options: Object.keys(RX).map(function (k) { return [k, RX[k][0]]; }), onChange: function (v) { st.rx = v; refresh(); } });
    var selN = ui.select({ label: 'Hạt nhân xem số liệu', value: st.nu, options: ORDER.map(function (k) { return [k, NU[k][0] + '  (A = ' + NU[k][1] + ')']; }), onChange: function (v) { st.nu = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.rx = D0.rx; st.nu = D0.nu; var ss = ui.side.querySelectorAll('select'); if (ss[0]) ss[0].value = D0.rx; if (ss[1]) ss[1].value = D0.nu; refresh(); }, 'btn secondary');
    var out = ui.readout([['nu', 'Hạt nhân chọn: A ; Z ; N'], ['eps', 'ε = E_lk/A'], ['El', 'E_lk = A·ε'], ['Ein', 'Tổng E_lk các hạt vào'], ['Eout', 'Tổng E_lk các hạt ra'], ['Q', 'Năng lượng tỏa ra Q = E_lk(ra) − E_lk(vào)'], ['dm', 'Độ hụt khối tương ứng Δm = Q/931,5']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 10.3, 250, -2.8], axis: false, grid: false, keepAspect: false, aria: 'Đồ thị năng lượng liên kết riêng theo số khối', hint: 'Điểm đỏ: hạt nhân vào · điểm lục: hạt nhân ra · Q > 0 khi các hạt ra liên kết chặt hơn' });
    function tot(arr) { return arr.reduce(function (s, k) { return s + NU[k][1] * NU[k][3]; }, 0); }
    function Q() { var r = RX[st.rx]; return tot(r[2]) - tot(r[1]); }
    function refresh() {
      var n = NU[st.nu], r = RX[st.rx];
      out('nu', n[1] + ' ; ' + n[2] + ' ; ' + (n[1] - n[2]));
      out('eps', f(n[3], 3) + ' MeV/nuclôn');
      out('El', f(n[1] * n[3], 1) + ' MeV');
      out('Ein', f(tot(r[1]), 1) + ' MeV');
      out('Eout', f(tot(r[2]), 1) + ' MeV');
      out('Q', f(Q(), 1) + ' MeV');
      out('dm', f(Q() / 931.5, 4) + ' u');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[0, 0], [245, 0]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [0, 10]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      [0, 50, 100, 150, 200].forEach(function (v) { board.create('text', [v - 3, -0.6, v + ''], { color: C.muted, fontSize: 12, fixed: true }); });
      [0, 2, 4, 6, 8].forEach(function (v) { board.create('text', [-6, v - 0.15, v + ''], { color: C.muted, fontSize: 12, fixed: true }); });
      board.create('text', [150, -1.7, 'Số khối A'], { color: C.muted, fontSize: 13, fixed: true });
      board.create('text', [2, 9.7, 'ε = năng lượng liên kết / A (MeV/nuclôn)'], { color: C.muted, fontSize: 13, fixed: true });
      var xs = [0], ys = [0];
      ORDER.slice().sort(function (a, b) { return NU[a][1] - NU[b][1]; }).forEach(function (k) { xs.push(NU[k][1]); ys.push(NU[k][3]); });
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false });
      Object.keys(NU).forEach(function (k) { board.create('point', [NU[k][1], NU[k][3]], { name: '', size: 2.5, color: C.blue, fixed: true, label: { visible: false } }); });
      board.create('text', [function () { return 52; }, 9.3, '⁵⁶Fe: cực đại ≈ 8,8'], { color: C.green, fontSize: 12, fixed: true });
      board.create('text', [150, 5.3, 'phân hạch →  ε tăng'], { color: C.orange, fontSize: 12, fixed: true });
      board.create('text', [8, 5.0, 'nhiệt hạch → ε tăng'], { color: C.orange, fontSize: 12, fixed: true });
      [0, 1, 2].forEach(function (i) {
        board.create('point', [function () { var r = RX[st.rx][1]; return i < r.length ? NU[r[i]][1] : 400; }, function () { var r = RX[st.rx][1]; return i < r.length ? NU[r[i]][3] : 0; }], { name: '', size: 6, color: C.red, fillColor: C.red, strokeColor: C.text, fixed: true, label: { visible: false } });
        board.create('text', [function () { var r = RX[st.rx][1]; return i < r.length ? NU[r[i]][1] + 4 : 400; }, function () { var r = RX[st.rx][1]; return i < r.length ? NU[r[i]][3] - 0.9 - 0.7 * i : 0; }, function () { var r = RX[st.rx][1]; return i < r.length ? NU[r[i]][0] : ''; }], { color: C.red, fontSize: 13, fixed: true });
        board.create('point', [function () { var r = RX[st.rx][2]; return i < r.length ? NU[r[i]][1] : 400; }, function () { var r = RX[st.rx][2]; return i < r.length ? NU[r[i]][3] : 0; }], { name: '', size: 6, color: C.green, fillColor: C.green, strokeColor: C.text, fixed: true, label: { visible: false } });
        board.create('text', [function () { var r = RX[st.rx][2]; return i < r.length ? NU[r[i]][1] + 4 : 400; }, function () { var r = RX[st.rx][2]; return i < r.length ? NU[r[i]][3] + 0.5 + 0.7 * i : 0; }, function () { var r = RX[st.rx][2]; return i < r.length ? NU[r[i]][0] : ''; }], { color: C.green, fontSize: 13, fixed: true });
      });
      board.create('point', [function () { return NU[st.nu][1]; }, function () { return NU[st.nu][3]; }], { name: '', size: 8, color: C.purple, fillColor: 'none', strokeColor: C.purple, strokeWidth: 2, fixed: true, label: { visible: false } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var r = RX[st.rx]; return { rx: st.rx, nu: st.nu, Q: Q(), Ein: tot(r[1]), Eout: tot(r[2]), eps: NU[st.nu][3] }; };
  });
})();
