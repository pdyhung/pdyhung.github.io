/* ch03_mach_hon_hop.js — Mạch ba điện trở: nối tiếp, song song, hỗn hợp; điện trở tương đương, I và U từng điện trở. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var INF = Infinity;
  function par(a, b) { if (a === 0 || b === 0) return 0; if (!isFinite(a)) return b; if (!isFinite(b)) return a; return a * b / (a + b); }
  var CFG = {
    c1: { name: 'R₁ nối tiếp (R₂ // R₃)',
      wires: [[-6, 3.5, -3.8, 3.5], [-2.2, 3.5, 5, 3.5], [1.5, 3.5, 1.5, 0.8], [1.5, -0.8, 1.5, -3.5], [5, 3.5, 5, 0.8], [5, -0.8, 5, -3.5], [-6, -3.5, 5, -3.5]],
      res: [[-3, 3.5, 'h'], [1.5, 0, 'v'], [5, 0, 'v']] },
    c2: { name: '(R₁ nt R₂) // R₃',
      wires: [[-6, 3.5, 3, 3.5], [-6, -3.5, 3, -3.5], [-2, 3.5, -2, 2.6], [-2, 1.0, -2, -1.0], [-2, -2.6, -2, -3.5], [3, 3.5, 3, 0.8], [3, -0.8, 3, -3.5]],
      res: [[-2, 1.8, 'v'], [-2, -1.8, 'v'], [3, 0, 'v']] },
    c3: { name: 'Ba điện trở nối tiếp',
      wires: [[-6, 3.5, -3.8, 3.5], [-2.2, 3.5, -0.8, 3.5], [0.8, 3.5, 2.2, 3.5], [3.8, 3.5, 6, 3.5], [6, 3.5, 6, -3.5], [-6, -3.5, 6, -3.5]],
      res: [[-3, 3.5, 'h'], [0, 3.5, 'h'], [3, 3.5, 'h']] },
    c4: { name: 'Ba điện trở song song',
      wires: [[-6, 3.5, 5, 3.5], [-6, -3.5, 5, -3.5], [-2, 3.5, -2, 0.8], [-2, -0.8, -2, -3.5], [1.5, 3.5, 1.5, 0.8], [1.5, -0.8, 1.5, -3.5], [5, 3.5, 5, 0.8], [5, -0.8, 5, -3.5]],
      res: [[-2, 0, 'v'], [1.5, 0, 'v'], [5, 0, 'v']] }
  };
  GeoWidget.register('ch03_mach_hon_hop', function (ui, el) {
    var D0 = { cfg: 'c1', U: 12, R1: 4, R2: 6, R3: 12, act: 'no' };
    var st = { cfg: D0.cfg, U: D0.U, R1: D0.R1, R2: D0.R2, R3: D0.R3, act: D0.act };
    function r3() { return st.act === 'open' ? INF : st.act === 'short' ? 0 : st.R3; }
    function solve() {
      var U = st.U, R1 = st.R1, R2 = st.R2, R3 = r3(), I = 0, Rt, I1, I2, I3, V1, V2, V3, k = st.cfg;
      if (k === 'c1') {
        Rt = R1 + par(R2, R3); I = U / Rt; V1 = I * R1; var Up = U - V1; V2 = V3 = Up; I1 = I; I2 = Up / R2;
        I3 = R3 === 0 ? I - I2 : isFinite(R3) ? Up / R3 : 0;
      } else if (k === 'c2') {
        var a = R1 + R2; Rt = par(a, R3); I = U / Rt; var Ia = U / a; I1 = I2 = Ia; V1 = Ia * R1; V2 = Ia * R2; V3 = U;
        I3 = R3 === 0 ? NaN : isFinite(R3) ? U / R3 : 0;
      } else if (k === 'c3') {
        Rt = R1 + R2 + R3; I = isFinite(Rt) ? U / Rt : 0; I1 = I2 = I3 = I; V1 = I * R1; V2 = I * R2; V3 = isFinite(R3) ? I * R3 : U;
      } else {
        Rt = par(par(R1, R2), R3); I = U / Rt; V1 = V2 = V3 = U; I1 = U / R1; I2 = U / R2; I3 = R3 === 0 ? NaN : isFinite(R3) ? U / R3 : 0;
      }
      if (!isFinite(I) || (isNaN(I3))) { I = NaN; I1 = I2 = I3 = V1 = V2 = V3 = NaN; }
      return { Rt: Rt, I: [I1, I2, I3], Itot: I, V: [V1, V2, V3], P: [V1 * I1, V2 * I2, V3 * I3] };
    }
    var sel = ui.select({ label: 'Cách mắc', value: st.cfg, options: Object.keys(CFG).map(function (k) { return [k, CFG[k].name]; }), onChange: function (v) { st.cfg = v; B.build(draw); } });
    var s0 = ui.slider({ label: 'Hiệu điện thế nguồn U', min: 1, max: 24, step: 0.5, value: st.U, decimals: 1, unit: 'V', onInput: function (v) { st.U = v; refresh(); } });
    var s1 = ui.slider({ label: 'R₁', min: 1, max: 30, step: 1, value: st.R1, decimals: 0, unit: 'Ω', onInput: function (v) { st.R1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'R₂', min: 1, max: 30, step: 1, value: st.R2, decimals: 0, unit: 'Ω', onInput: function (v) { st.R2 = v; refresh(); } });
    var s3 = ui.slider({ label: 'R₃', min: 1, max: 30, step: 1, value: st.R3, decimals: 0, unit: 'Ω', onInput: function (v) { st.R3 = v; refresh(); } });
    var act = ui.select({ label: 'Thao tác với R₃', value: st.act, options: [['no', 'Bình thường'], ['open', 'Tháo R₃ (hở mạch)'], ['short', 'Đoản mạch R₃ (nối tắt)']], onChange: function (v) { st.act = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.cfg = D0.cfg; st.U = D0.U; st.R1 = D0.R1; st.R2 = D0.R2; st.R3 = D0.R3; st.act = D0.act; sel.value = D0.cfg; act.value = D0.act; s0.set(D0.U); s1.set(D0.R1); s2.set(D0.R2); s3.set(D0.R3); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['Rt', 'Điện trở tương đương'], ['I', 'Dòng điện tổng'], ['d1', 'R₁: I; U; P'], ['d2', 'R₂: I; U; P'], ['d3', 'R₃: I; U; P']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5, 7, -5], axis: false, grid: false, aria: 'Sơ đồ mạch ba điện trở', hint: 'Độ đậm của điện trở tỉ lệ công suất tỏa nhiệt (độ sáng nếu là bóng đèn)' });
    function fit(cx, cy, w, h) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    var boxes = [];
    function refresh() {
      var s = solve();
      out('Rt', f(s.Rt) + ' Ω'); out('I', f(s.Itot) + ' A');
      for (var k = 0; k < 3; k++) out('d' + (k + 1), f(s.I[k]) + ' A; ' + f(s.V[k]) + ' V; ' + f(s.P[k]) + ' W');
      var m = Math.max.apply(null, s.P.map(function (p) { return isFinite(p) ? p : 0; }).concat([1e-9]));
      boxes.forEach(function (b, k) { b.setAttribute({ fillOpacity: 0.1 + 0.9 * (isFinite(s.P[k]) ? s.P[k] : 0) / m }); });
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      boxes = []; var cf = CFG[st.cfg];
      cf.wires.forEach(function (w) { board.create('segment', [[w[0], w[1]], [w[2], w[3]]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false }); });
      board.create('segment', [[-6, 3.5], [-6, 0.5]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[-6, -0.5], [-6, -3.5]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[-6.6, 0.5], [-5.4, 0.5]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[-6.3, -0.5], [-5.7, -0.5]], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [-5.4, -0.1, function () { return 'U = ' + f(st.U) + ' V'; }], { color: C.text, fontSize: 13, fixed: true });
      cf.res.forEach(function (rc, k) {
        var x = rc[0], y = rc[1], hw = rc[2] === 'h' ? 0.8 : 0.35, hh = rc[2] === 'h' ? 0.35 : 0.8;
        var p = board.create('polygon', [[x - hw, y - hh], [x + hw, y - hh], [x + hw, y + hh], [x - hw, y + hh]], { vertices: { visible: false }, borders: { strokeColor: C.orange, strokeWidth: 2 }, fillColor: C.orange, fillOpacity: 0.5, fixed: true, highlight: false });
        boxes.push(p);
        var tx = rc[2] === 'h' ? x - 0.9 : x + 0.55, ty = rc[2] === 'h' ? y + 1.35 : y + 0.1;
        board.create('text', [tx, ty, function () {
          var s = solve(), R = k === 0 ? st.R1 : k === 1 ? st.R2 : r3();
          return 'R' + ['₁', '₂', '₃'][k] + (R === INF ? ' hở' : ' = ' + f(R, 0) + ' Ω') + '<br>' + f(s.I[k]) + ' A · ' + f(s.V[k]) + ' V';
        }], { color: C.text, fontSize: 12, fixed: true });
      });
      fit(0.5, 0, 15, 10); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(function () { fit(0.5, 0, 15, 10); }).observe(ui.stage); }
    refresh();
    el.__debug = function () { var s = solve(); return { cfg: st.cfg, U: st.U, R1: st.R1, R2: st.R2, R3: st.R3, act: st.act, Rt: s.Rt, I: s.Itot, I1: s.I[0], I2: s.I[1], I3: s.I[2], V1: s.V[0], V2: s.V[1], V3: s.V[2] }; };
  });
})();
