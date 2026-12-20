/* ch02 bài 2: mặt cắt đường hàn góc, hai tiết diện phá hoại (kim loại đường hàn βf·hf và biên nóng chảy βs·hf),
   (β f_w)_min, điều kiện cấu tạo hf, lw và khả năng chịu lực của hai đường hàn góc cạnh. Hàn tay: βf = 0,7; βs = 1,0. */
(function () {
  'use strict';
  GeoWidget.register('ch02_duong_han_goc', function (ui, el) {
    var L = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var D = { grade: 'CCT38', el: 'N42', hf: 8, t1: 10, t2: 14, l: 200, N: 300 };
    var st = Object.assign({}, D), ctl = {};
    var sG = ui.select({ label: 'Mác thép', value: st.grade, options: L.GRADES, onChange: function (v) { st.grade = v; redraw(); } });
    var sE = ui.select({ label: 'Que hàn', value: st.el, options: L.ELS, onChange: function (v) { st.el = v; redraw(); } });
    ctl.hf = ui.slider({ label: 'Chiều cao đường hàn h_f', min: 4, max: 16, step: 1, value: st.hf, unit: 'mm', onInput: function (v) { st.hf = v; redraw(); } });
    ctl.t1 = ui.slider({ label: 'Chiều dày bản đứng t₁', min: 4, max: 30, step: 1, value: st.t1, unit: 'mm', onInput: function (v) { st.t1 = v; redraw(); } });
    ctl.t2 = ui.slider({ label: 'Chiều dày bản nằm t₂', min: 4, max: 40, step: 1, value: st.t2, unit: 'mm', onInput: function (v) { st.t2 = v; redraw(); } });
    ctl.l = ui.slider({ label: 'Chiều dài thực mỗi đường hàn l', min: 30, max: 700, step: 10, value: st.l, unit: 'mm', onInput: function (v) { st.l = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực N truyền qua hai đường hàn', min: 0, max: 1200, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['hf', 't1', 't2', 'l', 'N'].forEach(function (k) { ctl[k].set(st[k]); }); sG.value = st.grade; sE.value = st.el; redraw(); }, 'btn secondary');
    var out = ui.readout([['s1', 'Tiết diện 1 (kim loại hàn): β_f·f_wf'], ['s2', 'Tiết diện 2 (biên nóng chảy): β_s·f_ws'], ['min', '(β f_w)_min và tiết diện quyết định'],
      ['hf', 'h_f,min ≤ h_f ≤ 1,2 t_min'], ['lw', 'l_w = l − 10; điều kiện 4h_f, 40 mm ≤ l_w ≤ 85β_f h_f'], ['cap', 'Khả năng 2 đường hàn (β f_w)_min h_f Σl_w'], ['u', 'Tỉ số sử dụng N / khả năng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 40, 40, -20], axis: false, grid: false, ratio: 0.62, maxH: 430,
      hint: 'Mặt cắt ngang liên kết chữ T hàn góc hai bên · đỏ: tiết diện 1 qua kim loại đường hàn · xanh: tiết diện 2 theo biên nóng chảy', aria: 'Mặt cắt đường hàn góc với hai tiết diện phá hoại' });
    var r = {};
    function calc() {
      var w = L.weldMin(st.grade, st.el);
      var tmin = Math.min(st.t1, st.t2), tmax = Math.max(st.t1, st.t2), hfmin = L.hfMin(tmax), hfmax = 1.2 * tmin;
      var lw = st.l - 10, lwmin = Math.max(4 * st.hf, 40), lwmax = 85 * w.bf * st.hf;
      var cap = w.bfw * st.hf * 2 * lw / 1000;
      r = { w: w, hfmin: hfmin, hfmax: hfmax, lw: lw, lwmin: lwmin, lwmax: lwmax, cap: cap, u: st.N / cap };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), hf = st.hf, a = st.t1 / 2, t2 = st.t2, Hh = Math.max(3 * hf, 30), W = Math.max(a + 3.2 * hf, a + 25);
      M.poly([[-W, -t2], [W, -t2], [W, 0], [-W, 0]], { fill: C.bg, color: C.text });
      M.poly([[-a, 0], [a, 0], [a, Hh], [-a, Hh]], { fill: C.bg, color: C.text });
      [1, -1].forEach(function (s) {
        M.poly([[s * a, 0], [s * (a + hf), 0], [s * a, hf]], { fill: C.fillOrange, color: C.orange, width: 2 });
      });
      var bf = r.w.bf, bs = r.w.bs, d = bf * hf / Math.SQRT2;
      M.line([a, 0], [a + d, d], { color: C.red, width: 3.5 });
      M.text([a + d + 1.2, d + 0.8], '1: βf·hf = ' + fmt(bf * hf, 1), { color: C.red, size: 13, ax: 'left' });
      M.line([a + 0.25, 0], [a + 0.25, bs * hf], { color: C.blue, width: 3.5 });
      M.line([a, 0.3], [a + bs * hf, 0.3], { color: C.blue, width: 3.5, dash: 2 });
      M.text([a + 1, bs * hf + 3.5], '2: βs·hf = ' + fmt(bs * hf, 1), { color: C.blue, size: 13, ax: 'left' });
      M.dim([-a, 0], [-a - hf, 0], 'hf = ' + hf, [0, -t2 - 4], { size: 12 });
      M.text([0, Hh * 0.7], 't₁', { color: C.muted, size: 13 });
      M.text([W - 4, -t2 / 2], 't₂', { color: C.muted, size: 13 });
      M.force([0, Hh + 2], [0, Hh + 11], 'N', { color: C.red, labelAt: [3, Hh + 8] });
    }
    function redraw() {
      calc();
      var w = r.w;
      out('s1', fmt(w.bf, 1) + ' · ' + w.fwf + ' = ' + fmt(w.bf * w.fwf, 1) + ' MPa');
      out('s2', fmt(w.bs, 1) + ' · 0,45 · ' + w.g.fu + ' = ' + fmt(w.bs * w.fws, 1) + ' MPa');
      out('min', fmt(w.bfw, 1) + ' MPa · ' + w.gov);
      var okhf = st.hf >= r.hfmin && st.hf <= r.hfmax + 1e-9;
      out('hf', r.hfmin + ' ≤ ' + st.hf + ' ≤ ' + fmt(r.hfmax, 1) + ' mm ' + (okhf ? '✓' : '✗'));
      var oklw = r.lw >= r.lwmin && r.lw <= r.lwmax;
      out('lw', fmt(r.lw, 0) + ' mm; [' + fmt(r.lwmin, 0) + ' ; ' + fmt(r.lwmax, 0) + '] ' + (oklw ? '✓' : '✗'));
      out('cap', fmt(r.cap, 1) + ' kN');
      out('u', L.ok(r.u));
      var Hh = Math.max(3 * st.hf, 30), W = Math.max(st.t1 / 2 + 3.2 * st.hf, st.t1 / 2 + 25);
      L.view(ui, B, [-W - 4, Hh + 14, W + 4, -st.t2 - 10], 0.62, 430, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
