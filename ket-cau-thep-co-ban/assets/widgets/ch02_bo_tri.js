/* ch02 bài 8: bố trí bulông trên mối nối bản bằng hai bản ghép, kiểm tra khoảng cách theo d0 (đường kính lỗ).
   Trị số thông dụng theo bảng bố trí bulông của TCVN 5575:2012 (cùng hệ SNiP II-23-81*), khi thiết kế tra tiêu chuẩn:
   giữa tâm: min 2,5d0 (3d0 khi f_y > 380 MPa); max hàng biên 8d0 hoặc 12t; max hàng giữa 16d0 / 24t (kéo), 12d0 / 18t (nén).
   tới mép: dọc lực min 2d0; ngang lực min 1,5d0 (mép cắt) hoặc 1,2d0 (mép cán); max 4d0 hoặc 8t; bulông cường độ cao min 1,3d0. */
(function () {
  'use strict';
  GeoWidget.register('ch02_bo_tri', function (ui, el) {
    var L = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var D = { d: 20, gap: 2, nr: 3, nc: 2, a: 60, b: 70, e1: 50, e2: 40, t: 10, edge: 'cat', hsb: false, hiy: false, comp: false };
    var st = Object.assign({}, D), ctl = {};
    var sD = ui.select({ label: 'Bulông', value: String(st.d), options: [16, 20, 22, 24].map(function (d) { return [String(d), 'M' + d]; }), onChange: function (v) { st.d = +v; redraw(); } });
    ctl.gap = ui.slider({ label: 'Lỗ rộng hơn thân bulông', min: 1, max: 3, step: 1, value: st.gap, unit: 'mm', onInput: function (v) { st.gap = v; redraw(); } });
    ctl.nr = ui.slider({ label: 'Số hàng (ngang lực)', min: 1, max: 5, step: 1, value: st.nr, onInput: function (v) { st.nr = v; redraw(); } });
    ctl.nc = ui.slider({ label: 'Số dãy mỗi bên mối nối (dọc lực)', min: 1, max: 5, step: 1, value: st.nc, onInput: function (v) { st.nc = v; redraw(); } });
    ctl.a = ui.slider({ label: 'Khoảng cách dọc lực a', min: 30, max: 250, step: 5, value: st.a, unit: 'mm', onInput: function (v) { st.a = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Khoảng cách ngang lực b', min: 30, max: 250, step: 5, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.e1 = ui.slider({ label: 'Tới mép dọc lực e₁', min: 15, max: 150, step: 1, value: st.e1, unit: 'mm', onInput: function (v) { st.e1 = v; redraw(); } });
    ctl.e2 = ui.slider({ label: 'Tới mép ngang lực e₂', min: 15, max: 150, step: 1, value: st.e2, unit: 'mm', onInput: function (v) { st.e2 = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày bản mỏng nhất ngoài cùng t', min: 4, max: 30, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var sE = ui.select({ label: 'Mép ngang lực', value: st.edge, options: [['cat', 'Mép cắt (cắt máy, cắt hơi)'], ['can', 'Mép cán của thép hình']], onChange: function (v) { st.edge = v; redraw(); } });
    var c1 = ui.checkbox(' Bulông cường độ cao', st.hsb, function (v) { st.hsb = v; redraw(); });
    var c2 = ui.checkbox(' Thép có f_y > 380 MPa', st.hiy, function (v) { st.hiy = v; redraw(); });
    var c3 = ui.checkbox(' Cấu kiện chịu nén', st.comp, function (v) { st.comp = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sD.value = String(st.d); sE.value = st.edge; c1.checked = c2.checked = c3.checked = false; redraw(); }, 'btn secondary');
    var out = ui.readout([['d0', 'Đường kính lỗ d₀'], ['a', 'a (dọc lực)'], ['b', 'b (ngang lực)'], ['e1', 'e₁ tới mép dọc lực'], ['e2', 'e₂ tới mép ngang lực'], ['size', 'Bản ghép B × L'], ['all', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-300, 200, 300, -200], axis: false, grid: false, ratio: 0.6, maxH: 420,
      hint: 'Mặt bằng mối nối bản bằng bản ghép · đỏ: khoảng cách không thỏa mãn · lực dọc theo phương ngang hình', aria: 'Bố trí bulông và kiểm tra khoảng cách' });
    var r = {};
    function rng(v, lo, hi) { return { v: v, lo: lo, hi: hi, ok: v >= lo - 1e-9 && v <= hi + 1e-9 }; }
    function calc() {
      var d0 = st.d + st.gap, t = st.t;
      var smin = (st.hiy ? 3 : 2.5) * d0, outer = Math.min(8 * d0, 12 * t), inner = st.comp ? Math.min(12 * d0, 18 * t) : Math.min(16 * d0, 24 * t);
      var e1min = st.hsb ? 1.3 * d0 : 2 * d0, e2min = st.hsb ? 1.3 * d0 : (st.edge === 'cat' ? 1.5 * d0 : 1.2 * d0), emax = Math.min(4 * d0, 8 * t);
      // a: hai dãy biên của mỗi bên là hàng biên theo phương vuông góc? Giữ đơn giản: a và b ở hàng biên ≤ outer
      var amax = outer, bmax = outer;
      var Bw = 2 * st.e2 + (st.nr - 1) * st.b, Lc = 2 * (2 * st.e1 + (st.nc - 1) * st.a) + 10;
      r = { d0: d0, smin: smin, outer: outer, inner: inner,
        a: rng(st.a, smin, st.nc > 1 ? amax : Infinity), b: rng(st.b, smin, st.nr > 1 ? bmax : Infinity),
        e1: rng(st.e1, e1min, emax), e2: rng(st.e2, e2min, emax), Bw: Bw, Lc: Lc };
      if (st.nc === 1) r.a.na = true; if (st.nr === 1) r.b.na = true;
      r.all = (r.a.na || r.a.ok) && (r.b.na || r.b.ok) && r.e1.ok && r.e2.ok;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), hb = r.Bw / 2, Lh = r.Lc / 2, X = Lh + 120, d0 = r.d0;
      M.poly([[-X, -hb], [-5, -hb], [-5, hb], [-X, hb]], { fill: C.bg, color: C.text });
      M.poly([[5, -hb], [X, -hb], [X, hb], [5, hb]], { fill: C.bg, color: C.text });
      M.poly([[-Lh, -hb], [Lh, -hb], [Lh, hb], [-Lh, hb]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      var bad = C.red, good = C.text;
      for (var s = -1; s <= 1; s += 2) {
        for (var j = 0; j < st.nc; j++) {
          var x = s * (5 + st.e1 + j * st.a);
          for (var i = 0; i < st.nr; i++) {
            var y = -hb + st.e2 + i * st.b;
            board.create('circle', [[x, y], d0 / 2], { strokeColor: C.text, fillColor: C.bg, strokeWidth: 1.5, fixed: true, highlight: false });
            M.line([x - d0 * 0.7, y], [x + d0 * 0.7, y], { color: C.muted, width: 0.8 }); M.line([x, y - d0 * 0.7], [x, y + d0 * 0.7], { color: C.muted, width: 0.8 });
          }
        }
      }
      var x0 = 5 + st.e1, yb = -hb + st.e2;
      M.dim([5, -hb], [x0, -hb], 'e₁', [0, -22], { color: r.e1.ok ? good : bad, size: 12 });
      if (st.nc > 1) M.dim([x0, -hb], [x0 + st.a, -hb], 'a', [0, -22], { color: r.a.ok ? good : bad, size: 12 });
      M.dim([Lh, -hb], [Lh, yb], 'e₂', [28, 0], { color: r.e2.ok ? good : bad, size: 12, ty: 0, tx: 14 });
      if (st.nr > 1) M.dim([Lh, yb], [Lh, yb + st.b], 'b', [28, 0], { color: r.b.ok ? good : bad, size: 12, ty: 0, tx: 14 });
      M.force([-X + 5, 0], [-X - 70, 0], 'N', { color: C.red, labelAt: [-X - 40, 18] });
      M.force([X - 5, 0], [X + 70, 0], 'N', { color: C.red, labelAt: [X + 40, 18] });
      M.text([0, hb + 18], 'B = ' + fmt(r.Bw, 0) + ' · L_ghép = ' + fmt(r.Lc, 0) + ' mm', { color: C.blue, size: 13 });
    }
    function line(q, lo, hi) {
      if (q.na) return 'không có (một hàng/dãy)';
      return fmt(q.v, 0) + ' mm; giới hạn [' + fmt(q.lo, 1) + ' ; ' + (isFinite(q.hi) ? fmt(q.hi, 0) : '—') + '] ' + (q.ok ? '✓' : '✗');
    }
    function redraw() {
      calc();
      out('d0', fmt(r.d0, 0) + ' mm');
      out('a', line(r.a)); out('b', line(r.b)); out('e1', line(r.e1)); out('e2', line(r.e2));
      out('size', fmt(r.Bw, 0) + ' × ' + fmt(r.Lc, 0) + ' mm (khe nối 10 mm)');
      out('all', r.all ? 'Bố trí thỏa mãn các khoảng cách ✓' : 'Có khoảng cách chưa thỏa mãn ✗');
      L.view(ui, B, [-r.Lc / 2 - 210, r.Bw / 2 + 40, r.Lc / 2 + 210, -r.Bw / 2 - 50], 0.6, 420, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
