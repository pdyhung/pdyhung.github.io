/* ch01_dong_co.js — Động cơ nhiệt / máy lạnh / bơm nhiệt giữa hai nguồn T_H, T_C.
   Bảo toàn: Q_H = W + Q_C. So với Carnot; ΔS của hai nguồn = −Q_H/T_H + Q_C/T_C (động cơ). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  GeoWidget.register('ch01_dong_co', function (ui, el) {
    var D0 = { mode: 'eng', TH: 500, TC: 300, Q: 1000, W: 300 };
    var st = { mode: D0.mode, TH: D0.TH, TC: D0.TC, Q: D0.Q, W: D0.W, playing: true, last: 0, ph: 0 };
    var ref = {};
    function calc() {
      var r = { TH: st.TH, TC: st.TC, W: st.W };
      if (st.mode === 'eng') { r.QH = st.Q; r.QC = st.Q - st.W; r.dS = -r.QH / st.TH + r.QC / st.TC; r.perf = st.W / r.QH; r.carnot = 1 - st.TC / st.TH; }
      else { r.QC = st.Q; r.QH = st.Q + st.W; r.dS = r.QH / st.TH - r.QC / st.TC; r.perf = st.mode === 'fr' ? r.QC / st.W : r.QH / st.W; r.carnot = st.mode === 'fr' ? st.TC / (st.TH - st.TC) : st.TH / (st.TH - st.TC); }
      return r;
    }
    function fit() {
      if (!B || !B.board) return;
      var w = 21, hgt = 20.8, A = B.board.canvasWidth / B.board.canvasHeight;
      if (w / hgt > A) hgt = w / A; else w = hgt * A;
      B.board.setBoundingBox([-w / 2, 9.2 + (hgt - 20.8) / 2, w / 2, 9.2 + (hgt - 20.8) / 2 - hgt], true);
    }
    var sel = ui.select({ label: 'Thiết bị', value: st.mode, options: [['eng', 'Động cơ nhiệt'], ['fr', 'Máy lạnh (tủ lạnh)'], ['hp', 'Bơm nhiệt (sưởi)']], onChange: function (v) { st.mode = v; relabel(); B.build(draw); } });
    var sTH = ui.slider({ label: 'Nhiệt độ nguồn nóng T_H', min: 250, max: 1000, step: 1, value: st.TH, decimals: 0, unit: 'K', onInput: function (v) { st.TH = v; refresh(); } });
    var sTC = ui.slider({ label: 'Nhiệt độ nguồn lạnh T_C', min: 100, max: 600, step: 1, value: st.TC, decimals: 0, unit: 'K', onInput: function (v) { st.TC = v; refresh(); } });
    var sQ = ui.slider({ label: 'Q_H nhận từ nguồn nóng (mỗi chu trình)', min: 100, max: 5000, step: 10, value: st.Q, decimals: 0, unit: 'J', onInput: function (v) { st.Q = v; refresh(); } });
    var sW = ui.slider({ label: 'Công W', min: 0, max: 5000, step: 10, value: st.W, decimals: 0, unit: 'J', onInput: function (v) { st.W = v; refresh(); } });
    function relabel() {
      sQ.input.parentNode.querySelector('label').textContent = st.mode === 'eng' ? 'Q_H nhận từ nguồn nóng (mỗi chu trình)' : 'Q_C lấy từ nguồn lạnh (mỗi chu trình)';
      sW.input.parentNode.querySelector('label').textContent = st.mode === 'eng' ? 'Công W sinh ra' : 'Công W tiêu thụ';
    }
    var row = ui.row();
    var bp = ui.button(row, '⏸ Tạm dừng', function () { st.playing = !st.playing; bp.textContent = st.playing ? '⏸ Tạm dừng' : '▶ Chạy'; });
    ui.button(row, '↺ Đặt lại', function () { for (var k in D0) st[k] = D0[k]; sel.value = D0.mode; sTH.set(D0.TH); sTC.set(D0.TC); sQ.set(D0.Q); sW.set(D0.W); relabel(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['QH', 'Q_H (trao đổi với nguồn nóng)'], ['QC', 'Q_C (trao đổi với nguồn lạnh)'], ['W', 'Công W'], ['perf', 'Hiệu suất / hệ số thực tế'], ['car', 'Giới hạn Carnot'], ['dS', 'ΔS của hai nguồn nhiệt'], ['ok', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10.5, 9.2, 10.5, -9.2], keepAspect: true, ratio: 0.72, maxH: 460, aria: 'Sơ đồ dòng năng lượng của động cơ nhiệt hoặc máy lạnh', hint: 'Bề rộng mũi tên tỉ lệ với năng lượng · Chấm chạy theo chiều dòng năng lượng' });
    function refresh() {
      var r = calc(), eng = st.mode === 'eng';
      out('QH', f(r.QH, 0) + ' J'); out('QC', f(r.QC, 0) + ' J'); out('W', f(r.W, 0) + ' J');
      if (st.TC >= st.TH) { out('perf', '—'); out('car', '—'); out('dS', '—'); out('ok', 'Cần T_C < T_H'); }
      else {
        out('perf', eng ? 'e = W/Q_H = ' + f(r.perf * 100, 1) + ' %' : (st.mode === 'fr' ? 'K = Q_C/W = ' : 'COP = Q_H/W = ') + (st.W > 0 ? f(r.perf, 2) : '∞'));
        out('car', eng ? 'e_C = 1 − T_C/T_H = ' + f(r.carnot * 100, 1) + ' %' : (st.mode === 'fr' ? 'K_C = T_C/(T_H − T_C) = ' : 'COP_C = T_H/(T_H − T_C) = ') + f(r.carnot, 2));
        out('dS', (r.dS >= 0 ? '+' : '') + f(r.dS, 3) + ' J/K');
        var msg = r.QC < 0 ? 'Vi phạm định luật I hoặc vô lí (Q_C < 0)' : (r.dS < -1e-6 ? 'Không thể: vi phạm định luật II (ΔS < 0)' : (r.dS < 1e-6 ? 'Thuận nghịch: đúng bằng giới hạn Carnot' : 'Có thể thực hiện (không thuận nghịch, ΔS > 0)'));
        out('ok', msg);
      }
      if (ref.aH) {
        var mx = Math.max(r.QH, Math.abs(r.QC), r.W, 1), wd = function (e) { return 1.5 + 16 * Math.max(0, e) / mx; };
        ref.aH.setAttribute({ strokeWidth: wd(r.QH) }); ref.aC.setAttribute({ strokeWidth: wd(r.QC) }); ref.aW.setAttribute({ strokeWidth: wd(r.W) });
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var eng = st.mode === 'eng';
      fit();
      board.create('polygon', [[-7, 5.8], [7, 5.8], [7, 8.4], [-7, 8.4]], o({ fillColor: C.red, fillOpacity: 0.3, borders: { strokeColor: C.red }, vertices: { visible: false } }));
      board.create('polygon', [[-7, -5.8], [7, -5.8], [7, -8.4], [-7, -8.4]], o({ fillColor: C.blue, fillOpacity: 0.3, borders: { strokeColor: C.blue }, vertices: { visible: false } }));
      board.create('text', [0, 7.1, function () { return 'Nguồn nóng T_H = ' + f(st.TH, 0) + ' K'; }], o({ fontSize: 13, anchorX: 'middle', anchorY: 'middle' }));
      board.create('text', [0, -7.1, function () { return 'Nguồn lạnh T_C = ' + f(st.TC, 0) + ' K'; }], o({ fontSize: 13, anchorX: 'middle', anchorY: 'middle' }));
      board.create('circle', [[0, 0], 1.9], o({ strokeColor: C.text, strokeWidth: 2, fillColor: C.fillPurple, fillOpacity: 1 }));
      board.create('text', [0, 0, eng ? 'Động cơ' : (st.mode === 'fr' ? 'Máy lạnh' : 'Bơm nhiệt')], o({ fontSize: 13, anchorX: 'middle', anchorY: 'middle' }));
      var aO = o({ strokeColor: C.red, strokeWidth: 6, lastArrow: { type: 2, size: 3 } });
      ref.aH = eng ? board.create('arrow', [[0, 5.8], [0, 2.05]], aO) : board.create('arrow', [[0, 2.05], [0, 5.8]], aO);
      aO = o({ strokeColor: C.blue, strokeWidth: 6, lastArrow: { type: 2, size: 3 } });
      ref.aC = eng ? board.create('arrow', [[0, -2.05], [0, -5.8]], aO) : board.create('arrow', [[0, -5.8], [0, -2.05]], aO);
      aO = o({ strokeColor: C.green, strokeWidth: 6, lastArrow: { type: 2, size: 3 } });
      ref.aW = eng ? board.create('arrow', [[2.05, 0], [7.5, 0]], aO) : board.create('arrow', [[7.5, 0], [2.05, 0]], aO);
      board.create('text', [0.6, 3.9, function () { return 'Q_H = ' + f(calc().QH, 0) + ' J'; }], o({ fontSize: 13, color: C.red, anchorY: 'middle' }));
      board.create('text', [0.6, -3.9, function () { return 'Q_C = ' + f(calc().QC, 0) + ' J'; }], o({ fontSize: 13, color: C.blue, anchorY: 'middle' }));
      board.create('text', [4.6, 0.7, function () { return 'W = ' + f(st.W, 0) + ' J'; }], o({ fontSize: 13, color: C.green, anchorX: 'middle', anchorY: 'bottom' }));
      board.create('text', [-9.6, 0, function () { var r = calc(); return st.TC >= st.TH ? '' : (eng ? 'e = ' + f(r.perf * 100, 1) + ' %<br>e_C = ' + f(r.carnot * 100, 1) + ' %' : (st.mode === 'fr' ? 'K = ' : 'COP = ') + f(r.perf, 2) + '<br>Carnot: ' + f(r.carnot, 2)); }], o({ fontSize: 13, anchorY: 'middle' }));
      var path = [eng ? [[0, 5.8], [0, 2.05]] : [[0, 2.05], [0, 5.8]], eng ? [[0, -2.05], [0, -5.8]] : [[0, -5.8], [0, -2.05]], eng ? [[2.05, 0], [7.5, 0]] : [[7.5, 0], [2.05, 0]]];
      path.forEach(function (pp) {
        for (var j = 0; j < 3; j++) (function (j) {
          var u = function () { return (st.ph + j / 3) % 1; };
          board.create('point', [function () { return pp[0][0] + (pp[1][0] - pp[0][0]) * u(); }, function () { return pp[0][1] + (pp[1][1] - pp[0][1]) * u(); }], o({ name: '', size: 3, color: C.text, showInfobox: false }));
        })(j);
      });
      refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(function () { fit(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.ph = (st.ph + (now - st.last) / 2000) % 1; st.last = now;
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { var r = calc(); r.mode = st.mode; return r; };
  });
})();
