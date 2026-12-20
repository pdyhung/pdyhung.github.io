(function () {
  'use strict';
  /* Bể cầu chứa khí hóa lỏng trên n cột. Chứa đầy chất lỏng γl; áp lực tính toán tại độ sâu z: p(z) = 1,2·p0 + 1,1·γl·z.
     t = p·r/(2γc f) + c, làm tròn lên mm (một chiều dày cho cả vỏ, theo điểm thấp nhất). γc = 0,8.
     So sánh: bể trụ nằm cùng dung tích, phần trụ dài 3d, hai đáy bán cầu. Tải cột: khai thác (γl) và thử nước (γ = 10), tải tiêu chuẩn. */
  GeoWidget.register('ch04_be_cau', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D = L4.cfg(el, { D: 15, p: 0.8, g: 5.5, steel: 300, n: 10, c: 1 });
    var st = JSON.parse(JSON.stringify(D)), GC = 0.8, RHO = 7.85;
    var sD = ui.slider({ label: 'Đường kính bể D', min: 6, max: 25, step: 0.5, value: st.D, decimals: 1, unit: 'm', onInput: function (v) { st.D = v; redraw(); } });
    var sp = ui.slider({ label: 'Áp lực dư tiêu chuẩn p₀', min: 0.1, max: 2, step: 0.05, value: st.p, decimals: 2, unit: 'MPa', onInput: function (v) { st.p = v; redraw(); } });
    var sg = ui.slider({ label: 'Trọng lượng riêng chất lỏng γ_l', min: 4, max: 10, step: 0.5, value: st.g, decimals: 1, unit: 'kN/m³', onInput: function (v) { st.g = v; redraw(); } });
    var sn = ui.slider({ label: 'Số cột n', min: 6, max: 16, step: 1, value: st.n, unit: '', onInput: function (v) { st.n = v; redraw(); } });
    var sc = ui.slider({ label: 'Dự phòng ăn mòn c', min: 0, max: 3, step: 0.5, value: st.c, decimals: 1, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    var ss = ui.select({ label: 'Thép (giá trị minh họa)', value: String(st.steel), options: [['230', 'CCT38, f = 230 MPa'], ['300', 'hợp kim thấp, f = 300 MPa']], onChange: function (v) { st.steel = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sD.set(st.D); sp.set(st.p); sg.set(st.g); sn.set(st.n); sc.set(st.c); ss.value = String(st.steel); redraw(); }, 'btn secondary');
    var out = ui.readout([['V', 'Dung tích πD³/6'], ['t', 't yêu cầu ở đỉnh ; ở đáy ; chọn'], ['m', 'Khối lượng vỏ cầu'], ['c', 'Bể trụ nằm cùng dung tích (d ; t thân/đáy ; khối lượng)'], ['k', 'Tỉ số thép trụ nằm / cầu'], ['N', 'Tải mỗi cột: khai thác ; thử nước']]);
    var g = {};
    function solve() {
      var R = GC * st.steel, r = st.D / 2, p = 1200 * st.p;
      g.V = Math.PI * Math.pow(st.D, 3) / 6;
      g.tt = p * r / (2 * R); g.tb = (p + 1.1 * st.g * st.D) * r / (2 * R);
      g.t = Math.ceil(g.tb + st.c - 1e-9);
      g.ms = Math.PI * st.D * st.D * g.t / 1000 * RHO;
      var d = Math.pow(12 * g.V / (11 * Math.PI), 1 / 3), pc = p + 1.1 * st.g * d;
      g.d = d; g.tc = Math.ceil(pc * d / 2 / R + st.c - 1e-9); g.th = Math.ceil(pc * d / 4 / R + st.c - 1e-9);
      g.mc = (Math.PI * d * 3 * d * g.tc + Math.PI * d * d * g.th) / 1000 * RHO;
      var Gs = g.ms * 9.81;
      g.N1 = (st.g * g.V + Gs) / st.n; g.N2 = (10 * g.V + Gs) / st.n;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-7.2, 5.0, 7.2, -5.0], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Trái: bể cầu trên cột (không theo tỉ lệ chiều dày) · Phải: so sánh khối lượng thép và tải cột', aria: 'Bể cầu chứa khí hóa lỏng' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), cx = -3.2, cy = 1.0, R = 2.9, yg = -4.3, i;
      board.create('circle', [[cx, cy], R], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 3.5, fillColor: C.fillBlue, fillOpacity: 1 });
      M.line([cx - R - 0.8, yg], [cx + R + 0.8, yg], { color: C.text, width: 2 });
      M.hatch([cx - R - 0.8, yg], [cx + R + 0.8, yg], [0, -1], 0.25, 16);
      // cột: nhìn chính diện, cột phía trước nét liền, phía sau nét đứt
      var cols = [];
      for (i = 0; i < st.n; i++) { var th = 2 * Math.PI * (i + 0.5) / st.n; cols.push({ x: cx + R * Math.cos(th), front: Math.sin(th) < 0 }); }
      cols.forEach(function (c) { M.line([c.x, cy], [c.x, yg], { color: c.front ? C.text : C.muted, width: c.front ? 3 : 1.5, dash: c.front ? 0 : 2 }); });
      var fr = cols.filter(function (c) { return c.front; }).sort(function (a, b) { return a.x - b.x; });
      for (i = 0; i + 1 < fr.length; i++) {
        M.line([fr[i].x, cy - R - 0.15], [fr[i + 1].x, yg + 0.3], { color: C.muted, width: 1.2 });
        M.line([fr[i + 1].x, cy - R - 0.15], [fr[i].x, yg + 0.3], { color: C.muted, width: 1.2 });
      }
      // áp lực pháp tuyến (dài hơn ở dưới)
      var p = 1200 * st.p, pmax = p + 1.1 * st.g * st.D;
      for (i = 0; i < 12; i++) {
        var a = (i + 0.5) * Math.PI / 6, pz = p + 1.1 * st.g * st.D * (1 - Math.sin(a)) / 2, Lr = 0.9 * pz / pmax;
        var s0 = [cx + (R - 0.15 - Lr) * Math.cos(a), cy + (R - 0.15 - Lr) * Math.sin(a)], s1 = [cx + (R - 0.15) * Math.cos(a), cy + (R - 0.15) * Math.sin(a)];
        L4.arrow(board, C, s0, s1, { color: C.red, width: 1.8, size: 3 });
      }
      M.text([cx, cy + 0.3], 'p + γ·z', { color: C.red, size: 13 });
      M.text([cx, cy + R + 0.35], 't đỉnh ≥ ' + f(g.tt + st.c, 1) + ' mm', { color: C.blue, size: 12 });
      M.text([cx + R + 0.1, cy - R + 0.2], 't đáy ≥ ' + f(g.tb + st.c, 1) + ' mm', { color: C.blue, size: 12, ax: 'left' });
      M.text([cx, yg - 0.55], st.n + ' cột tiếp tuyến xích đạo, giằng chéo', { color: C.muted, size: 11 });
      // biểu đồ so sánh
      var x1 = 2.6, mm = Math.max(g.ms, g.mc), km = 3.0 / mm;
      M.text([x1 - 0.2, 4.4], 'Khối lượng thép vỏ (t)', { size: 13, ax: 'left' });
      L4.bar(board, C, M, { x0: x1, y: 3.5, len: g.ms * km, h: 0.5, color: C.blue, label: 'cầu', value: f(g.ms, 1) });
      L4.bar(board, C, M, { x0: x1, y: 2.7, len: g.mc * km, h: 0.5, color: C.orange, label: 'trụ', value: f(g.mc, 1) });
      var nm = Math.max(g.N1, g.N2), kn = 3.0 / nm;
      M.text([x1 - 0.2, 1.2], 'Tải đứng mỗi cột (kN)', { size: 13, ax: 'left' });
      L4.bar(board, C, M, { x0: x1, y: 0.3, len: g.N1 * kn, h: 0.5, color: C.green, label: 'khai thác', value: f(g.N1, 0) });
      L4.bar(board, C, M, { x0: x1, y: -0.5, len: g.N2 * kn, h: 0.5, color: C.purple, label: 'thử nước', value: f(g.N2, 0) });
    }
    function redraw() {
      solve();
      out('V', f(g.V, 0) + ' m³');
      out('t', f(g.tt, 2) + ' ; ' + f(g.tb, 2) + ' mm → ' + g.t + ' mm');
      out('m', f(g.ms, 1) + ' t');
      out('c', f(g.d, 2) + ' m ; ' + g.tc + '/' + g.th + ' mm ; ' + f(g.mc, 1) + ' t');
      out('k', f(g.mc / g.ms, 2));
      out('N', f(g.N1, 0) + ' ; ' + f(g.N2, 0) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
