/* ch06_nhieu_xa.js — Nhiễu xạ qua một khe. Trên: sóng nước qua khe (độ rộng a so với bước sóng λ). Dưới: ánh sáng qua khe hẹp,
   cực tiểu a sinθ = mλ, vân trung tâm rộng 2λD/a, I = I₀ [sin β/β]², β = π a sinθ/λ. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var DEG = 180 / Math.PI, LW = 1.2, XW = -5, YC = 6.2;
  GeoWidget.register('ch06_nhieu_xa', function (ui, el) {
    var D0 = { q: 2, lam: 600, a: 60, D: 2 };
    var st = { q: D0.q, lam: D0.lam, a: D0.a, D: D0.D };
    function ratio() { return st.a / st.lam * 1000; }                          // a/λ (a: μm, λ: nm)
    function s1v() { return st.lam * 1e-9 / (st.a * 1e-6); }                   // sinθ₁ = λ/a
    function th1() { return Math.asin(Math.min(1, s1v())); }
    function y1() { return st.D * Math.tan(th1()) * 100; }                     // cm
    function sinc2(y) { var b = Math.PI * st.a * 1e-6 * (y / 100) / (st.lam * 1e-9 * st.D); return Math.abs(b) < 1e-9 ? 1 : Math.pow(Math.sin(b) / b, 2); }
    var q1 = ui.slider({ label: 'Sóng nước: tỉ số a/λ của khe', min: 0.3, max: 6, step: 0.1, value: st.q, decimals: 1, onInput: function (x) { st.q = x; B.build(draw); refresh(); } });
    var s1 = ui.slider({ label: 'Ánh sáng: bước sóng λ', min: 400, max: 700, step: 10, value: st.lam, decimals: 0, unit: 'nm', onInput: function (x) { st.lam = x; B.build(draw); refresh(); } });
    var s2 = ui.slider({ label: 'Ánh sáng: độ rộng khe a', min: 20, max: 200, step: 5, value: st.a, decimals: 0, unit: 'μm', onInput: function (x) { st.a = x; B.build(draw); refresh(); } });
    var s3 = ui.slider({ label: 'Ánh sáng: khoảng cách khe – màn D', min: 0.5, max: 4, step: 0.1, value: st.D, decimals: 1, unit: 'm', onInput: function (x) { st.D = x; B.build(draw); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.q = D0.q; st.lam = D0.lam; st.a = D0.a; st.D = D0.D; q1.set(D0.q); s1.set(D0.lam); s2.set(D0.a); s3.set(D0.D); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['wave', 'Sóng nước: góc mở của chùm sau khe'], ['rat', 'Ánh sáng: a/λ'], ['th1', 'Cực tiểu thứ nhất: θ₁ = arcsin(λ/a)'], ['y1', 'Vị trí cực tiểu thứ nhất trên màn'], ['wid', 'Độ rộng vân sáng trung tâm 2λD/a'], ['nm', 'Số cực tiểu (|m| < a/λ)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-11, 12.5, 11, -13.5], axis: false, grid: false, keepAspect: false, ratio: 0.7, aria: 'Nhiễu xạ qua khe: sóng nước và đồ thị cường độ ánh sáng', hint: 'Trên: mặt sóng nước sau khe (vòng cung). Dưới: cường độ ánh sáng trên màn, chấm đỏ là các cực tiểu' });
    function refresh() {
      out('wave', st.q <= 1 ? '90° (sóng lan tròn như từ một điểm)' : f(Math.asin(1 / st.q) * DEG, 1) + '° (chùm gần như thẳng)');
      out('rat', f(ratio(), 0) + (ratio() > 20 ? ' (nhiễu xạ yếu)' : ' (nhiễu xạ rõ)'));
      out('th1', s1v() >= 1 ? '90° (không còn cực tiểu)' : f(th1() * DEG, 3) + '°');
      out('y1', s1v() >= 1 ? '—' : f(y1(), 2) + ' cm');
      out('wid', s1v() >= 1 ? '—' : f(2 * y1(), 2) + ' cm');
      out('nm', String(2 * Math.floor(ratio() - 1e-9)));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      var a = Math.min(st.q * LW, 9), hf = a / 2;
      board.create('segment', [[XW, 12], [XW, YC + hf]], at(C.text, 6));
      board.create('segment', [[XW, 0.4], [XW, YC - hf]], at(C.text, 6));
      for (var k = 1; k <= 4; k++) board.create('segment', [[XW - k * LW, 0.6], [XW - k * LW, 11.8]], at(C.blue, 1.5));
      var ph = Math.asin(Math.min(1, 1 / st.q));
      for (var j = 1; j <= 6; j++) {
        if (st.q > 2) board.create('segment', [[XW + j * LW, YC - hf + 0.3], [XW + j * LW, YC + hf - 0.3]], at(C.blue, 1.5));
        (function (jj) { board.create('curve', [function (u) { return XW + jj * LW * Math.cos(u); }, function (u) { return YC + jj * LW * Math.sin(u); }, -ph, ph], at(C.blue, 1.5)); })(j);
      }
      [-1, 1].forEach(function (sg) { board.create('segment', [[XW, YC], [XW + 8 * Math.cos(ph), YC + sg * 8 * Math.sin(ph)]], at(C.orange, 1.5, 2)); });
      board.create('text', [XW - 5, 11.7, 'sóng tới'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [XW + 0.5, 0.3, function () { return 'khe rộng a = ' + f(st.q, 1) + 'λ'; }], { color: C.text, fontSize: 12, fixed: true });
      var gy = -9.5, gh = 7.5;
      board.create('segment', [[-10, gy], [10, gy]], at(C.muted, 1.5));
      board.create('segment', [[0, gy], [0, gy + gh + 0.8]], at(C.muted, 1.5));
      board.create('curve', [function (x) { return x; }, function (x) { return gy + gh * sinc2(x); }, -10, 10], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false, numberPoints: 800 });
      if (s1v() < 1) for (var m = 1; m * y1() <= 10; m++) [-1, 1].forEach(function (sg) {
        var ym = st.D * Math.tan(Math.asin(Math.min(0.999, m * s1v()))) * 100; if (m * s1v() >= 1 || ym > 10) return;
        board.create('point', [sg * ym, gy], { size: 4, color: C.red, name: '', fixed: true, highlight: false });
      });
      board.create('text', [-10.5, gy + gh - 0.4, 'I / I₀'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [1.5, gy - 1.2, 'vị trí trên màn y (cm): −10 … 10'], { color: C.text, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { q: st.q, lam: st.lam, a: st.a, D: st.D, th1: th1() * DEG, y1: y1(), width: 2 * y1() }; };
  });
})();
