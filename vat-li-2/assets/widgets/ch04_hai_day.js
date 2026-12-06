/* ch04_hai_day.js — Hai dây dẫn thẳng dài song song (nhìn theo trục dây). I > 0: ra khỏi trang (●); I < 0: vào trang (×).
   B = μ0 I/(2π r) = 2·10⁻⁷ I / r ; F/ℓ = 2·10⁻⁷ I1 I2 / d. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var K0 = 2e-7;   // μ0/(2π) tính bằng T·m/A
  GeoWidget.register('ch04_hai_day', function (ui, el) {
    var D0 = { I1: 5, I2: 3, d: 4, px: 0, py: 3 };
    var st = { I1: D0.I1, I2: D0.I2, d: D0.d, px: D0.px, py: D0.py };
    function bAt(I, wx, x, y) {   // từ trường (T) của dây tại (wx; 0) lên điểm (x; y) (cm)
      var dx = (x - wx) / 100, dy = y / 100, r2 = Math.max(dx * dx + dy * dy, 1e-8);
      var m = K0 * I / r2; return [-m * dy, m * dx];
    }
    function b1() { return bAt(st.I1, -st.d / 2, st.px, st.py); }
    function b2() { return bAt(st.I2, st.d / 2, st.px, st.py); }
    function bt() { var a = b1(), b = b2(); return [a[0] + b[0], a[1] + b[1]]; }
    function Fl() { return K0 * st.I1 * st.I2 / (st.d / 100); }   // N/m, > 0: hút
    var s1 = ui.slider({ label: 'Dòng điện I₁ (dây trái)', min: -10, max: 10, step: 1, value: st.I1, decimals: 0, unit: 'A', onInput: function (v) { st.I1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Dòng điện I₂ (dây phải)', min: -10, max: 10, step: 1, value: st.I2, decimals: 0, unit: 'A', onInput: function (v) { st.I2 = v; refresh(); } });
    var s3 = ui.slider({ label: 'Khoảng cách d', min: 2, max: 16, step: 0.5, value: st.d, decimals: 1, unit: 'cm', onInput: function (v) { st.d = v; refresh(); } });
    var g = ui.group('Điểm khảo sát P (cm)');
    var nx = ui.number({ label: 'x', value: st.px, min: -13, max: 13, step: 0.5, onChange: function (v) { st.px = v; P.moveTo([st.px, st.py]); refresh(); } }, g);
    var ny = ui.number({ label: 'y', value: st.py, min: -9, max: 9, step: 0.5, onChange: function (v) { st.py = v; P.moveTo([st.px, st.py]); refresh(); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.I1 = D0.I1; st.I2 = D0.I2; st.d = D0.d; st.px = D0.px; st.py = D0.py; s1.set(D0.I1); s2.set(D0.I2); s3.set(D0.d); nx.value = st.px; ny.value = st.py; P.moveTo([st.px, st.py]); refresh(); }, 'btn secondary');
    var out = ui.readout([['b1', 'B do dây 1 tại dây 2'], ['b2', 'B do dây 2 tại dây 1'], ['F', 'Lực trên mỗi mét dây F/ℓ'], ['kind', 'Tương tác'], ['p1', 'B₁ tại P'], ['p2', 'B₂ tại P'], ['pt', 'B tổng tại P (Bx; By)'], ['pm', 'Độ lớn B tại P']]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 10, 14, -10], axis: false, grid: false, aria: 'Hai dây dẫn song song, từ trường tại điểm P và lực tương tác', hint: 'Kéo điểm P · mũi tên B vẽ theo tỉ lệ chung' });
    var P = null;
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function refresh() {
      var m1 = K0 * Math.abs(st.I1) / (st.d / 100), m2 = K0 * Math.abs(st.I2) / (st.d / 100);
      out('b1', f(m1 * 1e6, 2) + ' μT'); out('b2', f(m2 * 1e6, 2) + ' μT');
      out('F', f(Math.abs(Fl()) * 1e6, 2) + ' μN/m');
      out('kind', Fl() > 1e-12 ? 'hút nhau (cùng chiều)' : (Fl() < -1e-12 ? 'đẩy nhau (ngược chiều)' : 'không có lực'));
      var a = b1(), b = b2(), t = bt();
      out('p1', f(Math.hypot(a[0], a[1]) * 1e6, 2) + ' μT'); out('p2', f(Math.hypot(b[0], b[1]) * 1e6, 2) + ' μT');
      out('pt', '(' + f(t[0] * 1e6, 2) + '; ' + f(t[1] * 1e6, 2) + ') μT'); out('pm', f(Math.hypot(t[0], t[1]) * 1e6, 2) + ' μT');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var sym = function (I) { return function () { return I() > 0 ? '●' : (I() < 0 ? '×' : '0'); }; };
      var w1 = function () { return -st.d / 2; }, w2 = function () { return st.d / 2; };
      board.create('circle', [[w1, 0], 0.9], { strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, fixed: true, highlight: false });
      board.create('circle', [[w2, 0], 0.9], { strokeColor: C.orange, strokeWidth: 3, fillColor: C.fillOrange, fixed: true, highlight: false });
      board.create('text', [function () { return w1() - 0.3; }, -0.35, sym(function () { return st.I1; })], { color: C.blue, fontSize: 18, fixed: true });
      board.create('text', [function () { return w2() - 0.3; }, -0.35, sym(function () { return st.I2; })], { color: C.orange, fontSize: 18, fixed: true });
      board.create('text', [function () { return w1() - 0.6; }, 1.6, 'I₁'], { color: C.blue, fontSize: 14, fixed: true });
      board.create('text', [function () { return w2() - 0.6; }, 1.6, 'I₂'], { color: C.orange, fontSize: 14, fixed: true });
      var dir = function () { return Fl() > 1e-12 ? 1 : (Fl() < -1e-12 ? -1 : 0); };
      board.create('arrow', [[function () { return w1() + 1.0 * dir(); }, -2.6], [function () { return w1() + (1.0 + 2.6) * dir(); }, -2.6]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return dir() !== 0; } });
      board.create('arrow', [[function () { return w2() - 1.0 * dir(); }, -2.6], [function () { return w2() - (1.0 + 2.6) * dir(); }, -2.6]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return dir() !== 0; } });
      board.create('text', [-4, -4.4, 'mũi tên đỏ: lực trên mỗi dây'], { color: C.red, fontSize: 12, fixed: true });
      var sc = function () { var a = b1(), b = b2(), t = bt(); var m = Math.max(Math.hypot(a[0], a[1]), Math.hypot(b[0], b[1]), Math.hypot(t[0], t[1]), 1e-12); return 6 / m; };
      var vec = function (get, col, wd) { board.create('arrow', [[function () { return st.px; }, function () { return st.py; }], [function () { return st.px + get()[0] * sc(); }, function () { return st.py + get()[1] * sc(); }]], { strokeColor: col, strokeWidth: wd, fixed: true, highlight: false }); };
      vec(b1, C.blue, 2); vec(b2, C.orange, 2); vec(bt, C.green, 4);
      P = board.create('point', [st.px, st.py], { name: 'P', size: 5, color: C.purple, fillColor: C.purple, strokeColor: C.purple, label: { offset: [8, 8], fontSize: 14 } });
      P.on('drag', function () {
        st.px = Math.max(-13, Math.min(13, P.X())); st.py = Math.max(-9, Math.min(9, P.Y()));
        nx.value = (+st.px.toFixed(1)).toString(); ny.value = (+st.py.toFixed(1)).toString(); refresh();
      });
      board.create('text', [-13.4, 9, '→ B₁ (xanh)  → B₂ (cam)  → B tổng (xanh lá)'], { color: C.text, fontSize: 12, fixed: true });
      fitBox(0, 0, 14, 10); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var t = bt(); return { I1: st.I1, I2: st.I2, d: st.d, px: st.px, py: st.py, Fl: Fl(), B1on2: K0 * st.I1 / (st.d / 100), Bx: t[0], By: t[1], Bt: Math.hypot(t[0], t[1]) }; };
  });
})();
