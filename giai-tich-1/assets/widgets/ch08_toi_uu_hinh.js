/* ch08_toi_uu_hinh — hàng rào sát sông (diện tích lớn nhất) và lon nước (vật liệu ít nhất) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  GeoWidget.register('ch08_toi_uu_hinh', function (ui, el) {
    var D = { mode: 'rao', P: 60, Vo: 1000, x: 10, r: 4 };
    var st = { mode: D.mode, P: D.P, Vo: D.Vo, x: D.x, r: D.r };
    var rao = function () { return st.mode === 'rao'; };
    var par = function () { return rao() ? st.P : st.Vo; };
    var xo = function () { return rao() ? st.P / 4 : Math.cbrt(st.Vo / (2 * Math.PI)); };
    var hi = function () { return rao() ? st.P / 2 : 3 * xo(); };
    var lo = function () { return rao() ? 0 : xo() / 3; };
    var obj = function (t) { return rao() ? t * (st.P - 2 * t) : 2 * Math.PI * t * t + 2 * st.Vo / t; };
    var der = function (t) { return rao() ? st.P - 4 * t : 4 * Math.PI * t - 2 * st.Vo / (t * t); };
    var sel = ui.select({ label: 'Bài toán', value: st.mode, options: [['rao', 'Hàng rào sát sông: diện tích lớn nhất'], ['lon', 'Lon nước: vật liệu ít nhất']], onChange: function (v) { st.mode = v; st.x = v === 'rao' ? st.P / 8 : xo() * 0.6; syncAll(); } });
    var sp = ui.slider({ label: 'Tổng chiều dài rào P (m)', min: 20, max: 200, step: 1, value: st.P, decimals: 0, onInput: function (v) { st.P = v; if (rao()) { st.x = clamp(st.x, 0.01, st.P / 2 - 0.01); sx.set(st.x); rescale(); } } });
    var sv = ui.slider({ label: 'Thể tích lon V (cm³)', min: 200, max: 2000, step: 10, value: st.Vo, decimals: 0, onInput: function (v) { st.Vo = v; if (!rao()) { st.x = clamp(st.x, lo(), hi()); sx.set(st.x); rescale(); } } });
    var onX = function (v) { st.x = clamp(v, lo() + 0.001, hi() - 0.001); if (st.x !== v) sx.set(st.x); place(); refresh(); };
    var sxR = ui.slider({ label: 'Cạnh vuông góc với bờ sông x (m)', min: 0.5, max: 100, step: 0.01, value: st.x, decimals: 2, onInput: onX });
    var sxL = ui.slider({ label: 'Bán kính đáy r (cm)', min: 1, max: 20, step: 0.01, value: 4, decimals: 2, onInput: onX });
    var sx = { set: function (v) { sxR.set(v); sxL.set(v); } };
    var showCtl = function () { var m = rao(); sxR.input.parentNode.style.display = m ? '' : 'none'; sxL.input.parentNode.style.display = m ? 'none' : ''; sp.input.parentNode.style.display = m ? '' : 'none'; sv.input.parentNode.style.display = m ? 'none' : ''; };
    var row = ui.row();
    ui.button(row, 'Đặt giá trị tối ưu', function () { st.x = xo(); sx.set(st.x); place(); refresh(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.mode = D.mode; st.P = D.P; st.Vo = D.Vo; st.x = D.x; sel.value = st.mode; sp.set(st.P); sv.set(st.Vo); sx.set(st.x); syncAll(); }, 'btn secondary');
    var out = ui.readout([['a', 'Biến x (rào) / bán kính r (lon)'], ['b', 'Kích thước còn lại'], ['v', 'Đại lượng cần tối ưu'], ['d', 'Đạo hàm'], ['o', 'Giá trị tối ưu'], ['t', 'Trạng thái']]);
    var B = GeoWidget.board2d(ui, { bbox: calcBox(), axis: true, grid: true, keepAspect: false, aria: 'Đồ thị đại lượng cần tối ưu theo biến x' });
    var Pt;
    function place() { if (Pt) Pt.moveTo([st.x, obj(st.x)]); }
    function syncAll() { showCtl(); sx.set(st.x); rescale(); }
    function calcBox() {
      var a = lo(), b = hi(), ys = [], i, y0, y1;
      for (i = 0; i <= 60; i++) ys.push(obj(a + (b - a) * i / 60 + (i === 0 ? 1e-6 : 0)));
      y0 = Math.min.apply(null, ys); y1 = Math.max.apply(null, ys);
      if (rao()) { y0 = -y1 * 0.15; y1 = y1 * 1.25; } else { y1 = Math.min(y1, obj(xo()) * 2.2); y0 = obj(xo()) * 0.5; }
      var padx = (b - a) * 0.08;
      return [a - padx, y1, b + padx, y0];
    }
    function rescale() {
      if (B && B.board) B.board.setBoundingBox(calcBox(), false);
      if (B) B.build(draw);
      refresh();
    }
    function refresh() {
      var x = st.x, o = xo();
      if (rao()) {
        out('a', 'x = ' + F(x, 2) + ' m'); out('b', 'P − 2x = ' + F(st.P - 2 * x, 2) + ' m');
        out('v', 'A = ' + F(obj(x), 1) + ' m²'); out('d', 'A′ = ' + F(der(x), 2));
        out('o', 'x = P/4 = ' + F(o, 2) + ' m; A = ' + F(obj(o), 1) + ' m²');
      } else {
        var h = st.Vo / (Math.PI * x * x);
        out('a', 'r = ' + F(x, 2) + ' cm'); out('b', 'h = ' + F(h, 2) + ' cm');
        out('v', 'S = ' + F(obj(x), 1) + ' cm²'); out('d', 'S′ = ' + F(der(x), 2));
        out('o', 'r = ' + F(o, 2) + ' cm; h = 2r = ' + F(2 * o, 2) + '; S = ' + F(obj(o), 1));
      }
      out('t', Math.abs(x - o) < 0.02 * (hi() - lo()) ? 'Gần điểm tối ưu (đạo hàm ≈ 0)' : (rao() ? (der(x) > 0 ? 'A′ > 0: tăng x thì diện tích tăng' : 'A′ < 0: giảm x thì diện tích tăng') : (der(x) > 0 ? 'S′ > 0: giảm r thì vật liệu giảm' : 'S′ < 0: tăng r thì vật liệu giảm')));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var G = board.create('functiongraph', [obj, function () { return lo() + 1e-6; }, hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [xo, function () { return obj(xo()); }], { name: '', size: 4, color: C.red, fixed: true, withLabel: false, showInfobox: false });
      board.create('segment', [[function () { return st.x; }, function () { return board.getBoundingBox()[3]; }], [function () { return st.x; }, function () { return obj(st.x); }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, highlight: false });
      board.create('line', [[function () { return st.x; }, function () { return obj(st.x); }], [function () { return st.x + 1; }, function () { return obj(st.x) + der(st.x); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      Pt = board.create('glider', [st.x, obj(st.x), G], { name: '', size: 5, color: C.orange, withLabel: false });
      Pt.on('drag', function () { st.x = clamp(+Pt.X().toFixed(2), lo() + 0.001, hi() - 0.001); sx.set(st.x); refresh(); });
      refresh();
    }
    showCtl();
    rescale();
    el.__debug = function () { return st; };
  });
})();
