(function () {
  'use strict';
  /* Chế độ làm việc của cầu trục và mỏi: đếm số chu kỳ trong tuổi thọ, quy về chu kỳ tương đương với tải đầy (N_eq = N·k³),
     đặt điểm (N_eq, Δσ) lên đường cong mỏi log–log độ dốc m = 3: Δσ_R = Δσ_C·(2·10⁶/N)^(1/3). Ngưỡng phân nhóm và cấp chi tiết: giá trị minh họa.
     cfg: {"n":20,"h":16,"d":300,"T":20,"k":0.7,"ds":90,"dc":71} */
  var BANDS = [[0, 2e5, 'nhẹ'], [2e5, 1e6, 'trung bình'], [1e6, 4e6, 'nặng'], [4e6, 1e12, 'rất nặng']];
  GeoWidget.register('ch01_moi', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { n: cfg.n || 20, h: cfg.h || 16, d: cfg.d || 300, T: cfg.T || 20, k: cfg.k || 0.7, ds: cfg.ds || 90, dc: String(cfg.dc || 71) };
    var st = JSON.parse(JSON.stringify(D0)), sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('n', 'Số lần nâng mỗi giờ', 1, 60, 1, 'lần/h');
    S('h', 'Số giờ làm việc mỗi ngày', 4, 24, 1, 'h');
    S('d', 'Số ngày làm việc mỗi năm', 150, 365, 5, 'ngày');
    S('T', 'Tuổi thọ thiết kế', 10, 50, 1, 'năm');
    S('k', 'Tỷ số biên độ ứng suất trung bình / khi nâng đủ tải k', 0.3, 1, 0.05, '', 2);
    S('ds', 'Biên độ ứng suất khi nâng đủ tải Δσ', 20, 200, 1, 'MPa');
    var sC = ui.select({ label: 'Cấp chi tiết Δσ_C (minh họa)', value: st.dc, options: [['112', '112 MPa (thép cán, không hàn)'], ['90', '90 MPa (hàn đối đầu mài phẳng)'], ['71', '71 MPa (hàn góc liên tục, sườn đứng)'], ['56', '56 MPa (đầu sườn hàn vào cánh)'], ['45', '45 MPa (bản ghép hàn góc)']], onChange: function (v) { st.dc = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.dc = D0.dc; sC.value = st.dc; redraw(); }, 'btn secondary');
    var out = ui.readout([['N', 'Số chu kỳ trong tuổi thọ N'], ['Ne', 'Chu kỳ tương đương với tải đầy N_eq = N·k³'], ['cd', 'Nhóm chế độ (ngưỡng minh họa)'], ['R', 'Biên độ cho phép Δσ_R(N_eq)'], ['ok', 'Kiểm tra mỏi Δσ / Δσ_R']]);
    var r = {};
    function sup(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return GeoWidget.fmt(m, 2) + '·10' + String(e).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); }
    function compute() {
      r.N = st.n * st.h * st.d * st.T; r.Ne = r.N * Math.pow(st.k, 3);
      r.dc = +st.dc; r.R = r.dc * Math.cbrt(2e6 / r.Ne); r.u = st.ds / r.R;
      r.band = BANDS.filter(function (b) { return r.Ne >= b[0] && r.Ne < b[1]; })[0][2];
    }
    var X0 = 4, X1 = 8, Y0 = 1, Y1 = 2.6;   // log10 N, log10 Δσ
    var B = GeoWidget.board2d(ui, { bbox: [3.35, 2.85, 8.25, 0.62], axis: false, grid: false, ratio: 0.62, maxH: 460, keepAspect: false,
      hint: 'Trục ngang: số chu kỳ N (thang log) · Trục đứng: biên độ ứng suất Δσ (thang log) · Đường xanh: đường cong mỏi của cấp chi tiết', aria: 'Đường cong mỏi log–log và điểm làm việc của dầm cầu trục' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), lg = Math.log10;
      var bandCol = [C.fillGreen, C.fillBlue, C.fillOrange, 'rgba(207,34,46,0.13)'];
      BANDS.forEach(function (b, i) {
        var a = Math.max(X0, lg(Math.max(b[0], 1))), z = Math.min(X1, lg(b[1]));
        if (z <= a) return;
        board.create('polygon', [[a, Y0], [z, Y0], [z, Y1], [a, Y1]], { fixed: true, highlight: false, fillColor: bandCol[i], fillOpacity: 1, withLines: false, vertices: { visible: false } });
        M.text([(a + z) / 2, Y1 + 0.09], b[2], { color: C.muted, size: 12 });
      });
      M.line([X0, Y0], [X1, Y0], { color: C.text, width: 1.5 }); M.line([X0, Y0], [X0, Y1], { color: C.text, width: 1.5 });
      for (var e = 4; e <= 8; e++) { M.line([e, Y0], [e, Y0 - 0.03], { color: C.text, width: 1 }); M.text([e, Y0 - 0.1], '10' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[e], { size: 12 }); }
      [10, 20, 50, 100, 200, 400].forEach(function (s) { var y = lg(s); M.line([X0 - 0.04, y], [X0, y], { color: C.text, width: 1 }); M.text([X0 - 0.08, y], String(s), { size: 12, ax: 'right' }); });
      M.text([X1 - 0.05, Y0 - 0.2], 'N (chu kỳ)', { color: C.muted, size: 12, ax: 'right' });
      M.text([X0 + 0.05, Y1 + 0.2], 'Δσ (MPa)', { color: C.muted, size: 12, ax: 'left' });
      var xs = [], ys = [];
      for (var i = 0; i <= 40; i++) { var x = X0 + (X1 - X0) * i / 40; xs.push(x); ys.push(Math.max(Y0, Math.min(Y1, lg(r.dc) + (lg(2e6) - x) / 3))); }
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      M.dot([lg(2e6), lg(r.dc)], { size: 3, color: C.blue });
      M.text([lg(2e6) + 0.08, lg(r.dc) + 0.1], 'Δσ_C = ' + r.dc, { color: C.blue, size: 12, ax: 'left' });
      var xe = Math.max(X0, Math.min(X1, lg(r.Ne))), xn = Math.max(X0, Math.min(X1, lg(r.N))), yd = Math.max(Y0, Math.min(Y1, lg(st.ds)));
      M.line([xn, Y0], [xn, Y1], { color: C.muted, width: 1, dash: 2 });
      M.text([xn + 0.04, Y0 + 0.08], 'N', { color: C.muted, size: 12, ax: 'left' });
      M.line([xe, Y0], [xe, yd], { color: C.purple, width: 1.5, dash: 2 });
      M.text([xe + 0.04, Y0 + 0.2], 'N_eq', { color: C.purple, size: 12, ax: 'left' });
      var ok = r.u <= 1;
      M.dot([xe, yd], { size: 6, color: ok ? C.green : C.red });
      M.text([xe + 0.1, yd + 0.07], ok ? 'đạt' : 'không đạt', { color: ok ? C.green : C.red, size: 13, ax: 'left' });
    }
    function redraw() {
      compute();
      out('N', sup(r.N)); out('Ne', sup(r.Ne)); out('cd', r.band);
      out('R', GeoWidget.fmt(r.R, 1) + ' MPa');
      out('ok', GeoWidget.fmt(r.u, 3) + (r.u <= 1 ? ' ≤ 1: đạt' : ' > 1: không đạt'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: r }; };
  });
})();
