/* ch03_cong_suat_dien.js — Hai bóng đèn nối tiếp / song song: công suất và độ sáng. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_cong_suat_dien', function (ui, el) {
    var D0 = { e: 12, r: 0, R1: 6, R2: 12, mode: 'nt' };
    var st = { e: D0.e, r: D0.r, R1: D0.R1, R2: D0.R2, mode: D0.mode };
    function solve() {
      var Rt, I, Ut, U1, U2, I1, I2;
      if (st.mode === 'nt') { Rt = st.R1 + st.R2 + st.r; I = st.e / Rt; I1 = I2 = I; U1 = I * st.R1; U2 = I * st.R2; Ut = st.e - I * st.r; }
      else { var Rp = st.R1 * st.R2 / (st.R1 + st.R2); I = st.e / (Rp + st.r); Ut = st.e - I * st.r; U1 = U2 = Ut; I1 = Ut / st.R1; I2 = Ut / st.R2; }
      return { I: I, Ut: Ut, U1: U1, U2: U2, I1: I1, I2: I2, P1: U1 * I1, P2: U2 * I2, Pn: st.e * I, H: Ut / st.e };
    }
    var s1 = ui.slider({ label: 'Suất điện động ε', min: 3, max: 24, step: 0.5, value: st.e, decimals: 1, unit: 'V', onInput: function (v) { st.e = v; refresh(); } });
    var s2 = ui.slider({ label: 'Điện trở trong r', min: 0, max: 3, step: 0.1, value: st.r, decimals: 1, unit: 'Ω', onInput: function (v) { st.r = v; refresh(); } });
    var s3 = ui.slider({ label: 'Điện trở đèn 1: R₁', min: 1, max: 50, step: 1, value: st.R1, decimals: 0, unit: 'Ω', onInput: function (v) { st.R1 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Điện trở đèn 2: R₂', min: 1, max: 50, step: 1, value: st.R2, decimals: 0, unit: 'Ω', onInput: function (v) { st.R2 = v; refresh(); } });
    var sel = ui.select({ label: 'Cách mắc hai đèn', value: st.mode, options: [['nt', 'Nối tiếp'], ['ss', 'Song song']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = D0.e; st.r = D0.r; st.R1 = D0.R1; st.R2 = D0.R2; st.mode = D0.mode; sel.value = D0.mode; s1.set(D0.e); s2.set(D0.r); s3.set(D0.R1); s4.set(D0.R2); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['I', 'Dòng điện qua nguồn I'], ['Ut', 'Hiệu điện thế đầu cực U'], ['P1', 'Công suất đèn 1'], ['P2', 'Công suất đèn 2'], ['Pn', 'Công suất của nguồn εI'], ['H', 'Hiệu suất nguồn'], ['sang', 'Đèn sáng hơn']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5, 7, -5], axis: false, grid: false, aria: 'Hai bóng đèn trong mạch, độ sáng tỉ lệ với công suất', hint: 'Độ sáng của bóng (vòng tròn vàng) tỉ lệ công suất tỏa nhiệt' });
    function fit(cx, cy, w, h) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    var bulbs = [];
    function glow() {
      var s = solve(), m = Math.max(s.P1, s.P2, 1e-9);
      bulbs.forEach(function (b, k) { b.setAttribute({ fillOpacity: 0.08 + 0.92 * (k ? s.P2 : s.P1) / m }); });
    }
    function refresh() {
      var s = solve();
      out('I', f(s.I) + ' A'); out('Ut', f(s.Ut) + ' V');
      out('P1', f(s.P1) + ' W'); out('P2', f(s.P2) + ' W'); out('Pn', f(s.Pn) + ' W'); out('H', f(s.H * 100, 1) + ' %');
      out('sang', Math.abs(s.P1 - s.P2) < 1e-9 ? 'như nhau' : s.P1 > s.P2 ? 'đèn 1' : 'đèn 2');
      glow();
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      bulbs = [];
      function wire(a, b, c, d) { board.create('segment', [[a, b], [c, d]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false }); }
      function bulb(x, y, k, name) {
        var b = board.create('circle', [[x, y], 0.8], { strokeColor: C.yellow, strokeWidth: 3, fillColor: C.yellow, fillOpacity: 0.5, fixed: true, highlight: false });
        bulbs.push(b);
        board.create('text', [x - 0.35, y - 0.12, name], { color: C.text, fontSize: 14, fixed: true });
        board.create('text', [x - 1.4, y - 1.35, function () { var s = solve(); return 'P = ' + f(k ? s.P2 : s.P1) + ' W'; }], { color: C.text, fontSize: 13, fixed: true });
      }
      wire(-6, 3, -6, 0.5); wire(-6, -0.5, -6, -3);
      board.create('segment', [[-6.6, 0.5], [-5.4, 0.5]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[-6.3, -0.5], [-5.7, -0.5]], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [-5.3, -0.1, 'ε, r'], { color: C.text, fontSize: 14, fixed: true });
      if (st.mode === 'nt') {
        wire(-6, 3, -2.6, 3); wire(-1.0, 3, 2.4, 3); wire(4.0, 3, 6, 3); wire(6, 3, 6, -3); wire(-6, -3, 6, -3);
        bulb(-1.8, 3, 0, 'Đ₁'); bulb(3.2, 3, 1, 'Đ₂');
      } else {
        wire(-6, 3, 4.5, 3); wire(-6, -3, 4.5, -3);
        wire(0, 3, 0, 0.8); wire(0, -0.8, 0, -3); wire(4.5, 3, 4.5, 0.8); wire(4.5, -0.8, 4.5, -3);
        bulb(0, 0, 0, 'Đ₁'); bulb(4.5, 0, 1, 'Đ₂');
      }
      fit(0, 0, 14, 10); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(function () { fit(0, 0, 14, 10); }).observe(ui.stage); }
    refresh();
    el.__debug = function () { var s = solve(); return { e: st.e, r: st.r, R1: st.R1, R2: st.R2, mode: st.mode, I: s.I, Ut: s.Ut, P1: s.P1, P2: s.P2, Pn: s.Pn, H: s.H }; };
  });
})();
