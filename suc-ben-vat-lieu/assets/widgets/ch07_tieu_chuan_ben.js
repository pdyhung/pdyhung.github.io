(function () {
  'use strict';
  /* Miền an toàn Tresca (lục giác) và von Mises (elip) trên mặt phẳng ứng suất chính σa–σb */
  GeoWidget.register('ch07_tieu_chuan_ben', function (ui, el) {
    var D = { a: 85, b: -45, Y: 250 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'σ_a', min: -350, max: 350, step: 1, value: st.a, unit: 'MPa', onInput: function (v) { st.a = v; redraw(); } });
    var s2 = ui.slider({ label: 'σ_b', min: -350, max: 350, step: 1, value: st.b, unit: 'MPa', onInput: function (v) { st.b = v; redraw(); } });
    var s3 = ui.slider({ label: 'Giới hạn chảy σ_Y', min: 100, max: 400, step: 5, value: st.Y, unit: 'MPa', onInput: function (v) { st.Y = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Cắt thuần túy', function () { st.b = -st.a; s2.set(st.b); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.a); s2.set(st.b); s3.set(st.Y); redraw(); }, 'btn secondary');
    var out = ui.readout([['t', 'Tresca: ứng suất tương đương; n'], ['v', 'von Mises: σ_vm; n'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.45, 1.45, 1.45, -1.45], axis: false, grid: false, keepAspect: true, ratio: 0.82, maxH: 420,
      hint: 'Trục tính theo σ/σ_Y. Lục giác: Tresca; elip: von Mises', aria: 'Miền an toàn Tresca và von Mises' });
    function calc() {
      var a = st.a, b = st.b, tr = (a * b >= 0) ? Math.max(Math.abs(a), Math.abs(b)) : Math.abs(a - b), vm = Math.sqrt(a * a - a * b + b * b);
      return { tr: tr, vm: vm, nt: st.Y / Math.max(tr, 1e-9), nv: st.Y / Math.max(vm, 1e-9) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), i;
      M.line([-1.4, 0], [1.4, 0], { color: C.muted, width: 1 }); M.line([0, -1.4], [0, 1.4], { color: C.muted, width: 1 });
      M.text([1.35, 0.08], 'σ_a', { color: C.muted, size: 12 }); M.text([0.1, 1.38], 'σ_b', { color: C.muted, size: 12, ax: 'left' });
      M.poly([[1, 0], [1, 1], [0, 1], [-1, 0], [-1, -1], [0, -1]], { fill: C.fillBlue, opacity: 0.6, color: C.blue, width: 2 });
      var A = Math.SQRT2, Bb = Math.sqrt(2 / 3), xs = [], ys = [];
      for (i = 0; i <= 120; i++) { var t = 2 * Math.PI * i / 120, u = A * Math.cos(t), v = Bb * Math.sin(t); xs.push((u + v) / Math.SQRT2); ys.push((u - v) / Math.SQRT2); }
      board.create('curve', [xs, ys], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      M.line([-1.4, 1.4], [1.4, -1.4], { color: C.border, width: 1, dash: 2 });
      var p = [Math.max(-1.42, Math.min(1.42, st.a / st.Y)), Math.max(-1.42, Math.min(1.42, st.b / st.Y))];
      M.line([0, 0], p, { color: C.red, width: 1, dash: 2 });
      M.dot(p, { color: C.red, size: 5 });
      M.text([1.02, 0.1], '1', { color: C.muted, size: 11, ax: 'left' }); M.text([0.06, 1.05], '1', { color: C.muted, size: 11, ax: 'left' });
      M.text([-1.05, -1.25], 'đường chéo: cắt thuần túy', { color: C.muted, size: 11 });
    }
    function redraw() {
      var r = calc(), f = function (v) { return GeoWidget.fmt(v, 1); };
      out('t', f(r.tr) + ' MPa; n = ' + GeoWidget.fmt(r.nt, 2));
      out('v', f(r.vm) + ' MPa; n = ' + GeoWidget.fmt(r.nv, 2));
      out('k', r.nt >= 1 && r.nv >= 1 ? 'chưa chảy theo cả hai tiêu chuẩn' : (r.nt < 1 && r.nv < 1 ? 'chảy theo cả hai tiêu chuẩn' : (r.nt < 1 ? 'chảy theo Tresca, chưa chảy theo von Mises' : 'chảy theo von Mises, chưa chảy theo Tresca')));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
