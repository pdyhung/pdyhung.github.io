(function () {
  'use strict';
  /* Dầm gỗ 100 × 200 mm ốp bản thép rộng 100 mm ở mặt dưới; mặt cắt quy đổi về gỗ */
  GeoWidget.register('ch04_nhieu_vat_lieu', function (ui, el) {
    var b = 100, hw = 200;
    var D = { t: 10, n: 20, M: 10 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Bề dày bản thép t', min: 0, max: 30, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var s2 = ui.slider({ label: 'Tỉ số n = E_thép / E_gỗ', min: 1, max: 30, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    var s3 = ui.slider({ label: 'Mômen M (căng thớ dưới)', min: 0, max: 20, step: 0.5, value: st.M, decimals: 1, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.t); s2.set(st.n); s3.set(st.M); redraw(); }, 'btn secondary');
    var out = ui.readout([['y', 'Trọng tâm quy đổi cách đáy'], ['I', 'I quy đổi'], ['w', 'σ gỗ thớ trên; ở mặt tiếp giáp'], ['s', 'σ thép thớ dưới; ở mặt tiếp giáp']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3.2, 6, -3.2], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 380,
      hint: 'Trái: mặt cắt thật (thép màu cam) và bề rộng quy đổi. Phải: ứng suất thật', aria: 'Mặt cắt dầm gỗ ốp thép và biểu đồ ứng suất' });
    function calc() {
      var t = st.t, n = st.n, Aw = b * hw, yw = t + hw / 2, As = n * b * t, ys = t / 2;
      var y0 = (Aw * yw + As * ys) / (Aw + As);
      var I = b * Math.pow(hw, 3) / 12 + Aw * Math.pow(yw - y0, 2) + n * b * Math.pow(t, 3) / 12 + As * Math.pow(ys - y0, 2);
      var Mm = st.M * 1e6, H = hw + t;
      return { y0: y0, I: I, wt: -Mm * (H - y0) / I, wi: Mm * (y0 - t) / I, sb: n * Mm * y0 / I, si: n * Mm * (y0 - t) / I, H: H };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), s = 4.4 / 230;
      var Y = function (y) { return (y - r.H / 2) * s; }, X = function (x) { return -3.6 + x * s; };
      M.poly([[X(-50), Y(st.t)], [X(50), Y(st.t)], [X(50), Y(r.H)], [X(-50), Y(r.H)]], { fill: C.dark ? 'rgb(120,95,60)' : 'rgb(222,196,150)', color: C.text, width: 1.3 });
      if (st.t > 0) {
        M.poly([[X(-50), Y(0)], [X(50), Y(0)], [X(50), Y(st.t)], [X(-50), Y(st.t)]], { fill: C.orange, color: C.text, width: 1.3 });
        var wq = Math.min(st.n, 4.5) * 50;
        M.poly([[X(-wq), Y(0)], [X(wq), Y(0)], [X(wq), Y(st.t)], [X(-wq), Y(st.t)]], { fill: 'none', opacity: 0, color: C.orange, width: 1.2 });
        M.text([X(0), Y(0) - 0.3], 'quy đổi: n·b = ' + GeoWidget.fmt(st.n * b, 0) + ' mm' + (st.n > 4.5 ? ' (vẽ thu gọn)' : ''), { color: C.orange, size: 11 });
      }
      M.text([X(0), Y(st.t + hw / 2)], 'gỗ', { size: 13 });
      M.line([X(-110), Y(r.y0)], [0.9, Y(r.y0)], { color: C.orange, width: 1.5, dash: 2 });
      var x0 = 3, k = 2.4 / 120, cl = function (v) { return Math.max(-2.8, Math.min(2.8, v)); };
      M.line([x0, Y(0) - 0.2], [x0, Y(r.H) + 0.2], { color: C.muted, width: 1 });
      M.poly([[x0, Y(r.y0)], [x0 + cl(r.wt * k), Y(r.H)], [x0, Y(r.H)]], { fill: M.heat(-0.6), color: C.blue, width: 1.5 });
      M.poly([[x0, Y(r.y0)], [x0 + cl(r.wi * k), Y(st.t)], [x0, Y(st.t)]], { fill: M.heat(0.4), color: C.orange, width: 1.5 });
      if (st.t > 0) M.poly([[x0, Y(st.t)], [x0 + cl(r.si * k), Y(st.t)], [x0 + cl(r.sb * k), Y(0)], [x0, Y(0)]], { fill: M.heat(0.9), color: C.red, width: 1.5 });
      M.text([x0 + cl(r.wt * k) - 0.1, Y(r.H) + 0.25], GeoWidget.fmt(r.wt, 1), { color: C.blue, size: 12, ax: 'right' });
      if (st.t > 0) M.text([x0 + cl(r.sb * k) + 0.1, Y(0) - 0.25], GeoWidget.fmt(r.sb, 1) + ' MPa', { color: C.red, size: 12, ax: 'left' });
      M.text([x0 + cl(r.wi * k) + 0.1, Y(st.t) + 0.25], GeoWidget.fmt(r.wi, 1), { color: C.orange, size: 11, ax: 'left' });
    }
    function redraw() {
      var r = calc();
      out('y', GeoWidget.fmt(r.y0, 1) + ' mm');
      out('I', GeoWidget.fmt(r.I / 1e6, 1) + '·10⁶ mm⁴');
      out('w', GeoWidget.fmt(r.wt, 2) + ' MPa; ' + GeoWidget.fmt(r.wi, 2) + ' MPa');
      out('s', st.t > 0 ? GeoWidget.fmt(r.sb, 1) + ' MPa; ' + GeoWidget.fmt(r.si, 1) + ' MPa' : 'không có thép');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
