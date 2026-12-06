/* ch01_dan_nhiet.js — Dẫn nhiệt qua thanh: P = Q/Δt = k·A·ΔT/L. Nhiệt độ giảm tuyến tính dọc thanh. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  var MAT = [['cu', 385, 'Đồng'], ['al', 205, 'Nhôm'], ['fe', 50, 'Thép'], ['gl', 0.8, 'Thủy tinh'], ['br', 0.6, 'Gạch'], ['wo', 0.12, 'Gỗ'], ['fo', 0.033, 'Xốp polystyren'], ['ai', 0.026, 'Không khí (đứng yên)']];
  var KM = {}; MAT.forEach(function (m) { KM[m[0]] = m; });
  GeoWidget.register('ch01_dan_nhiet', function (ui, el) {
    var D0 = { mat: 'cu', A: 4, L: 50, TH: 100, TC: 0 };
    var st = { mat: D0.mat, A: D0.A, L: D0.L, TH: D0.TH, TC: D0.TC, playing: true, last: 0 };
    var NSL = 12, ref = { sl: [] }, dots = [];
    for (var i = 0; i < 10; i++) dots.push({ u: i / 10, y: Math.random() * 0.8 + 0.1 });
    function k() { return KM[st.mat][1]; }
    function pw() { return k() * st.A * 1e-4 * (st.TH - st.TC) / (st.L / 100); }
    function h() { return 0.5 * Math.sqrt(st.A); }
    function Tx(x) { return st.TH + (st.TC - st.TH) * x / st.L; }
    function py(T) { return 7 + 5 * (T + 20) / 220; }
    var sel = ui.select({ label: 'Vật liệu', value: st.mat, options: MAT.map(function (m) { return [m[0], m[2] + ' (k = ' + String(m[1]).replace('.', ',') + ' W/(m·K))']; }), onChange: function (v) { st.mat = v; refresh(); } });
    var s1 = ui.slider({ label: 'Tiết diện A', min: 1, max: 100, step: 1, value: st.A, decimals: 0, unit: 'cm²', onInput: function (v) { st.A = v; refresh(); } });
    var s2 = ui.slider({ label: 'Chiều dài L', min: 5, max: 100, step: 1, value: st.L, decimals: 0, unit: 'cm', onInput: function (v) { st.L = v; refresh(); } });
    var s3 = ui.slider({ label: 'Nhiệt độ đầu nóng T_H', min: 0, max: 200, step: 1, value: st.TH, decimals: 0, unit: '°C', onInput: function (v) { st.TH = v; refresh(); } });
    var s4 = ui.slider({ label: 'Nhiệt độ đầu lạnh T_C', min: -20, max: 100, step: 1, value: st.TC, decimals: 0, unit: '°C', onInput: function (v) { st.TC = v; refresh(); } });
    var row = ui.row();
    var bp = ui.button(row, '⏸ Tạm dừng', function () { st.playing = !st.playing; bp.textContent = st.playing ? '⏸ Tạm dừng' : '▶ Chạy'; });
    ui.button(row, '↺ Đặt lại', function () { for (var q in D0) st[q] = D0[q]; sel.value = D0.mat; s1.set(D0.A); s2.set(D0.L); s3.set(D0.TH); s4.set(D0.TC); refresh(); }, 'btn secondary');
    var out = ui.readout([['k', 'Độ dẫn nhiệt k'], ['dT', 'Chênh lệch nhiệt độ ΔT'], ['gr', 'Độ giảm nhiệt độ ΔT/L'], ['P', 'Công suất dẫn nhiệt P = kAΔT/L'], ['Qh', 'Nhiệt lượng truyền trong 1 giờ'], ['mid', 'Nhiệt độ giữa thanh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-24, 13.2, 124, -2.2], keepAspect: false, ratio: 0.5, maxH: 380, aria: 'Thanh dẫn nhiệt giữa hai nguồn nhiệt và đồ thị nhiệt độ dọc thanh', hint: 'Chấm chạy dọc thanh: dòng nhiệt (nhanh hơn khi P lớn hơn)' });
    function refresh() {
      out('k', String(k()).replace('.', ',') + ' W/(m·K)'); out('dT', f(st.TH - st.TC, 0) + ' K');
      out('gr', f((st.TH - st.TC) / (st.L / 100), 1) + ' K/m'); out('P', f(pw(), pw() < 1 ? 4 : 2) + ' W');
      out('Qh', f(pw() * 3600 / 1000, 2) + ' kJ'); out('mid', f(Tx(st.L / 2), 1) + ' °C');
      if (ref.sl.length) {
        ref.sl.forEach(function (p, i) { p.setAttribute({ fillColor: mix(ref.C.blue, ref.C.red, (Tx((i + 0.5) * st.L / NSL) + 20) / 220) }); });
        ref.hot.setAttribute({ fillColor: mix(ref.C.blue, ref.C.red, (st.TH + 20) / 220) }); ref.cold.setAttribute({ fillColor: mix(ref.C.blue, ref.C.red, (st.TC + 20) / 220) });
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ref.C = C; ref.sl = [];
      var yl = function () { return 2.6 - h() / 2; }, yh = function () { return 2.6 + h() / 2; };
      ref.hot = board.create('polygon', [[-20, -0.4], [0, -0.4], [0, 5.6], [-20, 5.6]], o({ fillColor: C.red, fillOpacity: 0.6, borders: { strokeColor: C.text }, vertices: { visible: false } }));
      var L = function () { return st.L; }, L2 = function () { return st.L + 20; };
      ref.cold = board.create('polygon', [[L, -0.4], [L2, -0.4], [L2, 5.6], [L, 5.6]], o({ fillColor: C.blue, fillOpacity: 0.6, borders: { strokeColor: C.text }, vertices: { visible: false } }));
      board.create('text', [-10, 2.6, function () { return 'T_H = ' + f(st.TH, 0) + ' °C'; }], o({ fontSize: 12, anchorX: 'middle', anchorY: 'middle' }));
      board.create('text', [function () { return st.L + 10; }, 2.6, function () { return 'T_C = ' + f(st.TC, 0) + ' °C'; }], o({ fontSize: 12, anchorX: 'middle', anchorY: 'middle' }));
      for (var i = 0; i < NSL; i++) (function (i) {
        var xa = function () { return i * st.L / NSL; }, xb = function () { return (i + 1) * st.L / NSL; };
        ref.sl.push(board.create('polygon', [[xa, yl], [xb, yl], [xb, yh], [xa, yh]], o({ fillColor: C.blue, fillOpacity: 0.85, borders: { visible: false }, vertices: { visible: false } })));
      })(i);
      board.create('polygon', [[0, yl], [L, yl], [L, yh], [0, yh]], o({ fillOpacity: 0, borders: { strokeColor: C.text, strokeWidth: 2 }, vertices: { visible: false } }));
      dots.forEach(function (d) { board.create('point', [function () { return d.u * st.L; }, function () { return yl() + d.y * h(); }], o({ name: '', size: 2.5, color: C.text, showInfobox: false })); });
      var ax = o({ strokeColor: C.muted, strokeWidth: 1.5 });
      board.create('segment', [[0, 7], [L, 7]], ax); board.create('segment', [[0, 7], [0, 12.4]], o({ strokeColor: C.muted, strokeWidth: 1.5, lastArrow: true }));
      board.create('segment', [[0, function () { return py(st.TH); }], [L, function () { return py(st.TC); }]], o({ strokeColor: C.orange, strokeWidth: 3 }));
      board.create('text', [1, 12.6, 'Nhiệt độ dọc thanh T(x)'], o({ fontSize: 12, color: C.muted }));
      board.create('text', [L, 6.6, function () { return 'x = L = ' + f(st.L, 0) + ' cm'; }], o({ fontSize: 11, color: C.muted, anchorX: 'right', anchorY: 'top' }));
      board.create('text', [function () { return st.L / 2; }, 0.2, function () { return 'P = ' + f(pw(), pw() < 1 ? 4 : 2) + ' W  →'; }], o({ fontSize: 13, anchorX: 'middle', anchorY: 'top' }));
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
        var p = pw(), sp = (p >= 0 ? 1 : -1) * (0.04 + 0.12 * Math.log10(1 + Math.abs(p))) * (Math.abs(p) > 1e-6 ? 1 : 0);
        dots.forEach(function (d) { d.u += sp * dt; if (d.u > 1) d.u -= 1; if (d.u < 0) d.u += 1; });
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { mat: st.mat, k: k(), A: st.A, L: st.L, TH: st.TH, TC: st.TC, P: pw() }; };
  });
})();
