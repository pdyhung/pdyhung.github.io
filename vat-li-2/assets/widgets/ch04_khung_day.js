/* ch04_khung_day.js — Khung dây hình chữ nhật trong từ trường đều (nhìn dọc theo trục quay). τ = N I B A sinφ, φ = góc giữa pháp tuyến và B. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;
  GeoWidget.register('ch04_khung_day', function (ui, el) {
    var D0 = { N: 10, I: 2, B: 100, a: 8, L: 5, ph: 60 };
    var st = { N: D0.N, I: D0.I, B: D0.B, a: D0.a, L: D0.L, ph: D0.ph, comm: false, playing: false, last: 0 };
    function A() { return st.a * st.L * 1e-4; }
    function Bt() { return st.B * 1e-3; }
    function Fs() { return st.N * st.I * (st.L / 100) * Bt(); }
    function tau() { var s = Math.sin(st.ph * RAD); return st.N * st.I * Bt() * A() * (st.comm ? Math.abs(s) : s); }
    var s1 = ui.slider({ label: 'Số vòng N', min: 1, max: 100, step: 1, value: st.N, decimals: 0, onInput: function (v) { st.N = v; refresh(); } });
    var s2 = ui.slider({ label: 'Cường độ dòng I', min: 0, max: 5, step: 0.1, value: st.I, decimals: 1, unit: 'A', onInput: function (v) { st.I = v; refresh(); } });
    var s3 = ui.slider({ label: 'Cảm ứng từ B', min: 10, max: 200, step: 10, value: st.B, decimals: 0, unit: 'mT', onInput: function (v) { st.B = v; refresh(); } });
    var s4 = ui.slider({ label: 'Cạnh a (trong mặt phẳng hình)', min: 4, max: 10, step: 0.5, value: st.a, decimals: 1, unit: 'cm', onInput: function (v) { st.a = v; refresh(); } });
    var s5 = ui.slider({ label: 'Cạnh L (dọc trục quay)', min: 2, max: 10, step: 0.5, value: st.L, decimals: 1, unit: 'cm', onInput: function (v) { st.L = v; refresh(); } });
    var s6 = ui.slider({ label: 'Góc φ giữa pháp tuyến và B', min: 0, max: 360, step: 5, value: st.ph, decimals: 0, unit: '°', onInput: function (v) { st.ph = v; st.playing = false; refresh(); } });
    ui.checkbox('Có cổ góp (đảo chiều dòng mỗi nửa vòng, như động cơ)', false, function (c) { st.comm = c; refresh(); });
    var row = ui.row();
    ui.button(row, '▶ Quay', function () { st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.N = D0.N; st.I = D0.I; st.B = D0.B; st.a = D0.a; st.L = D0.L; st.ph = D0.ph; s1.set(D0.N); s2.set(D0.I); s3.set(D0.B); s4.set(D0.a); s5.set(D0.L); s6.set(D0.ph); refresh(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích A = aL'], ['mu', 'Mômen từ N·I·A'], ['F', 'Lực lên mỗi cạnh dài F = NILB'], ['tau', 'Mômen lực τ = NIBA sinφ'], ['dir', 'Xu hướng quay']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 7.5, 10, -7.5], axis: false, grid: false, aria: 'Khung dây có dòng điện trong từ trường đều, các lực và mômen lực', hint: 'Đổi φ hoặc bấm ▶ Quay · B hướng sang phải' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function refresh() {
      var t = tau();
      out('A', f(A() * 1e4, 1) + ' cm² = ' + f(A(), 4) + ' m²');
      out('mu', f(st.N * st.I * A(), 4) + ' A·m²');
      out('F', f(Fs(), 3) + ' N');
      out('tau', f(t * 1e3, 3) + ' mN·m');
      var s = Math.sin(st.ph * RAD);
      out('dir', Math.abs(s) < 1e-9 ? 'cân bằng (τ = 0)' : (st.comm ? 'quay đều một chiều' : (s > 0 ? 'quay cùng chiều kim đồng hồ' : 'quay ngược chiều kim đồng hồ')));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      for (var j = -3; j <= 3; j++) board.create('arrow', [[-9.5, j * 2], [-7.2, j * 2]], { strokeColor: C.purple, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [-9.7, 5.8, 'B →'], { color: C.purple, fontSize: 15, fixed: true });
      var ph = function () { return st.ph * RAD; };
      var ux = function () { return -Math.sin(ph()); }, uy = function () { return Math.cos(ph()); };
      var hx = function () { return st.a / 2 * 0.62 * ux(); }, hy = function () { return st.a / 2 * 0.62 * uy(); };   // nửa cạnh a (vẽ thu nhỏ)
      board.create('segment', [[function () { return -hx(); }, function () { return -hy(); }], [hx, hy]], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      board.create('arrow', [[0, 0], [function () { return 3 * Math.cos(ph()); }, function () { return 3 * Math.sin(ph()); }]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [function () { return 3.2 * Math.cos(ph()) - 0.2; }, function () { return 3.2 * Math.sin(ph()) + 0.3; }, 'n'], { color: C.green, fontSize: 15, fixed: true });
      var cur = function () { return st.comm && Math.sin(ph()) < 0 ? -1 : 1; };
      board.create('circle', [[hx, hy], 0.35], { strokeColor: C.blue, fillColor: C.fillBlue, fixed: true, highlight: false });
      board.create('circle', [[function () { return -hx(); }, function () { return -hy(); }], 0.35], { strokeColor: C.blue, fillColor: C.fillBlue, fixed: true, highlight: false });
      board.create('text', [function () { return hx() - 0.17; }, function () { return hy() - 0.2; }, function () { return cur() > 0 ? '●' : '×'; }], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [function () { return -hx() - 0.17; }, function () { return -hy() - 0.2; }, function () { return cur() > 0 ? '×' : '●'; }], { color: C.blue, fontSize: 12, fixed: true });
      var fl = function () { return Fs() > 1e-9 ? 2.6 : 0; };
      board.create('arrow', [[hx, hy], [hx, function () { return hy() + cur() * fl(); }]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return fl() > 0; } });
      board.create('arrow', [[function () { return -hx(); }, function () { return -hy(); }], [function () { return -hx(); }, function () { return -hy() - cur() * fl(); }]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return fl() > 0; } });
      board.create('point', [0, 0], { name: '', size: 3, color: C.text, fixed: true, label: { visible: false } });
      board.create('text', [-9.7, 7.0, 'cạnh dài (dọc trục) ●/×: dòng ra/vào trang · mũi tên đỏ: lực từ'], { color: C.text, fontSize: 12, fixed: true });
      fitBox(0, 0, 10, 7.5); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.ph = (st.ph + 90 * (now - st.last) / 1000) % 360; st.last = now;
        s6.set(st.ph); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { N: st.N, I: st.I, B: st.B, a: st.a, L: st.L, ph: st.ph, A: A(), F: Fs(), tau: tau() }; };
  });
})();
