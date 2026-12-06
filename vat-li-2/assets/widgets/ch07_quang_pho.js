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

  GeoWidget.register('ch07_quang_pho', function (ui, el) {
    var D0 = { nf: 2, ni: 4, mode: 'em' };
    var st = { nf: D0.nf, ni: D0.ni, mode: D0.mode };
    var NAMES = { '3,2': 'Hα', '4,2': 'Hβ', '5,2': 'Hγ', '6,2': 'Hδ' };
    function En(n) { return -13.6 / (n * n); }
    function Yl(n) { return 1.0 * (En(n) + 13.6); }
    function lamOf(ni, nf) { return HC / (13.6 * (1 / (nf * nf) - 1 / (ni * ni))); }
    function X(l) { return 12 + (l - 380) / 400 * 13; }
    var s1;
    var sel = ui.select({ label: 'Dãy (mức cuối n′)', value: String(st.nf), options: [['1', 'Lyman: về n′ = 1 (tử ngoại)'], ['2', 'Balmer: về n′ = 2 (nhìn thấy)'], ['3', 'Paschen: về n′ = 3 (hồng ngoại)']], onChange: function (v) { st.nf = +v; if (st.ni <= st.nf) { st.ni = st.nf + 1; s1.set(st.ni); } refresh(); } });
    s1 = ui.slider({ label: 'Mức cao ban đầu n', min: 2, max: 6, step: 1, value: st.ni, decimals: 0, onInput: function (v) { st.ni = Math.round(v); if (st.ni <= st.nf) { st.ni = st.nf + 1; s1.set(st.ni); } refresh(); } });
    var mode = ui.select({ label: 'Kiểu quang phổ', value: st.mode, options: [['em', 'Vạch phát xạ'], ['ab', 'Vạch hấp thụ'], ['co', 'Liên tục']], onChange: function (v) { st.mode = v; if (B) B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.nf = D0.nf; st.ni = D0.ni; st.mode = D0.mode; s1.set(D0.ni); var ss = ui.side.querySelectorAll('select'); if (ss[0]) ss[0].value = '2'; if (ss[1]) ss[1].value = 'em'; if (B) B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['tr', 'Chuyển mức n → n′'], ['dE', 'ΔE = E_n − E_n′'], ['lam', 'Bước sóng λ'], ['reg', 'Vùng phổ / màu'], ['name', 'Tên vạch'], ['cnt', 'Số vạch tối đa từ mức n (n = 1…n)'], ['lim', 'Giới hạn dãy (n → ∞)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 14.5, 26, -3], axis: false, grid: false, aria: 'Giản đồ mức năng lượng hidro và quang phổ vạch trong vùng nhìn thấy', hint: 'Chọn dãy và mức n để xem vạch tương ứng · đổi kiểu quang phổ phát xạ, hấp thụ, liên tục' });
    function reg(l) { return l < 380 ? 'tử ngoại (không nhìn thấy)' : l > 780 ? 'hồng ngoại (không nhìn thấy)' : l < 450 ? 'nhìn thấy: tím – chàm' : l < 495 ? 'nhìn thấy: lam' : l < 570 ? 'nhìn thấy: lục' : l < 590 ? 'nhìn thấy: vàng' : l < 620 ? 'nhìn thấy: cam' : 'nhìn thấy: đỏ'; }
    function refresh() {
      var l = lamOf(st.ni, st.nf), dE = 13.6 * (1 / (st.nf * st.nf) - 1 / (st.ni * st.ni));
      out('tr', st.ni + ' → ' + st.nf);
      out('dE', f(dE, 3) + ' eV');
      out('lam', f(l, 1) + ' nm');
      out('reg', reg(l));
      out('name', st.nf === 2 && NAMES[st.ni + ',2'] ? NAMES[st.ni + ',2'] + ' (Balmer)' : (st.nf === 1 ? 'Lyman' : st.nf === 2 ? 'Balmer' : 'Paschen') + ', vạch thứ ' + (st.ni - st.nf));
      out('cnt', (st.ni * (st.ni - 1) / 2) + ' vạch');
      out('lim', f(lamOf(1e6, st.nf), 1) + ' nm');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var y0 = 5.2, y1 = 8.4;
      /* giản đồ mức */
      board.create('segment', [[1, Yl(1000)], [9, Yl(1000)]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('text', [-0.6, Yl(1000) + 0.1, '∞  0 eV'], { color: C.muted, fontSize: 11, fixed: true });
      for (var n = 1; n <= 6; n++) {
        (function (n) {
          board.create('segment', [[1, Yl(n)], [9, Yl(n)]], { strokeColor: C.text, strokeWidth: 2.2, fixed: true, highlight: false });
          var left = n <= 3 || n === 5, dy = n === 4 ? -0.35 : n === 6 ? 0.4 : n === 5 ? 0.15 : -0.15;
          board.create('text', [left ? -0.6 : 9.2, Yl(n) + dy, 'n=' + n + ' ' + f(En(n), 2)], { color: C.text, fontSize: 11, fixed: true });
        })(n);
      }
      for (var k = 2; k <= 6; k++) {
        (function (k) {
          var xx = 1.6 + (k - 2) * 1.5;
          board.create('arrow', [[xx, function () { return Yl(k); }], [xx, function () { return Yl(st.nf); }]], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false, visible: function () { return k > st.nf; } });
        })(k);
      }
      board.create('arrow', [[function () { return 1.6 + (st.ni - 2) * 1.5; }, function () { return Yl(st.ni); }], [function () { return 1.6 + (st.ni - 2) * 1.5; }, function () { return Yl(st.nf); }]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false });
      /* dải phổ */
      board.create('text', [11.5, y1 + 2.3, 'Quang phổ hidro trong vùng nhìn thấy'], { color: C.text, fontSize: 13, fixed: true });
      if (st.mode === 'em') {
        board.create('polygon', [[X(380), y0], [X(780), y0], [X(780), y1], [X(380), y1]], { fillColor: '#000', fillOpacity: 1, borders: { strokeColor: C.muted, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
      } else {
        for (var i = 0; i < 40; i++) board.create('polygon', [[X(380 + 10 * i), y0], [X(390 + 10 * i), y0], [X(390 + 10 * i), y1], [X(380 + 10 * i), y1]], { fillColor: spec(385 + 10 * i), fillOpacity: 1, borders: { strokeWidth: 0, visible: false }, vertices: { visible: false }, fixed: true, highlight: false });
      }
      if (st.mode !== 'co') {
        for (var m = 3; m <= 6; m++) {
          var l = lamOf(m, 2);
          board.create('segment', [[X(l), y0], [X(l), y1]], { strokeColor: st.mode === 'em' ? spec(l) : '#000', strokeWidth: 3, fixed: true, highlight: false });
          board.create('text', [X(l) - 0.5, y0 - (m % 2 ? 0.7 : 1.5), f(l, 0)], { color: C.text, fontSize: 11, fixed: true });
          board.create('text', [X(l) - 0.3, y1 + (m % 2 ? 0.25 : 0.95), NAMES[m + ',2']], { color: C.muted, fontSize: 11, fixed: true });
        }
      }
      [400, 500, 600, 700].forEach(function (t) { board.create('text', [X(t) - 0.5, y0 - 2.5, t + ''], { color: C.muted, fontSize: 11, fixed: true }); });
      board.create('text', [X(560) - 1, y0 - 3.4, 'λ (nm)'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('segment', [[function () { var l = lamOf(st.ni, st.nf); return l >= 380 && l <= 780 ? X(l) : 100; }, y0 - 0.3], [function () { var l = lamOf(st.ni, st.nf); return l >= 380 && l <= 780 ? X(l) : 100; }, y1 + 0.3]], { strokeColor: C.red, strokeWidth: 6, strokeOpacity: 0.55, fixed: true, highlight: false });
      board.create('text', [11.3, 0.6, function () { var l = lamOf(st.ni, st.nf); return l >= 380 && l <= 780 ? 'Vạch đã chọn: ' + f(l, 1) + ' nm (đánh dấu đỏ)' : 'Vạch đã chọn: ' + f(l, 1) + ' nm — ngoài vùng nhìn thấy'; }], { color: C.red, fontSize: 13, fixed: true });
      fitTo(B, -1, 14.5, 26, -3); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { nf: st.nf, ni: st.ni, mode: st.mode, lam: lamOf(st.ni, st.nf), n_lines: st.ni * (st.ni - 1) / 2 }; };
  });
})();
