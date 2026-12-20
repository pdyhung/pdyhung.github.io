(function () {
  'use strict';
  /* Chiều dài tính toán cột bậc trong mặt phẳng khung: giải bài toán ổn định đàn hồi thật (phần tử hữu hạn),
     suy ra μ1 (đoạn dưới), μ2 (đoạn trên), so với α1 = (l2/l1)·√(I1/(β I2)).
     cfg: {"l1":9,"l2":4.2,"r":6,"beta":4,"top":"slide","N2":420} */
  GeoWidget.register('ch01b_cot_bac', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { l1: cfg.l1 || 9, l2: cfg.l2 || 4.2, r: cfg.r || 6, beta: cfg.beta || 4, top: cfg.top || 'slide', N2: cfg.N2 || 420 };
    var st = JSON.parse(JSON.stringify(D0)), L = GeoWidget.ch01b, res = null;
    var TOP = { free: 'Tự do (dàn – cột liên kết khớp, khung không giằng đỉnh)', slide: 'Không xoay, chuyển vị ngang tự do (dàn – cột liên kết cứng)', pin: 'Không chuyển vị ngang, xoay tự do', fixed: 'Ngàm (không xoay, không chuyển vị)' };
    var sTop = ui.select({ label: 'Liên kết đầu trên cột', value: st.top, options: Object.keys(TOP).map(function (k) { return [k, TOP[k]]; }), onChange: function (v) { st.top = v; redraw(); } });
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('l1', 'Chiều dài đoạn dưới l₁', 5, 16, 0.1, 'm', 1);
    S('l2', 'Chiều dài đoạn trên l₂', 2.5, 8, 0.1, 'm', 1);
    S('r', 'Tỷ số độ cứng I₁/I₂', 1, 15, 0.5, '', 1);
    S('beta', 'Tỷ số lực β = N₁/N₂', 1, 10, 0.1, '', 1);
    S('N2', 'Lực nén đoạn trên N₂', 100, 1500, 10, 'kN', 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.top = D0.top; sTop.value = st.top; redraw(); }, 'btn secondary');
    var out = ui.readout([['a1', 'α₁ = (l₂/l₁)·√(I₁/(β I₂))'], ['m1', 'μ₁ (đoạn dưới), l_x1 = μ₁ l₁'], ['m2', 'μ₂ = μ₁/α₁ (đoạn trên), l_x2'], ['nc', 'Hệ số an toàn ổn định đàn hồi (với I₂ = 58 400 cm⁴)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 15, 7, -1.5], axis: false, grid: false, ratio: 0.66, maxH: 520,
      hint: 'Nét đứt: dạng mất ổn định đầu tiên (giải bằng phần tử hữu hạn). Cột dưới vẽ dày hơn vì cứng hơn. Đường gạch tím: chiều dài tính toán μl của từng đoạn.', aria: 'Cột bậc chân ngàm và dạng mất ổn định' });
    function compute() { res = L.stepCol(st.l1, st.l2, st.r, 1, st.beta, 1, st.top, 16); }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), H = st.l1 + st.l2, k = 13 / H, y1 = st.l1 * k, y2 = H * k;
      var w1 = 0.55 + 0.05 * Math.min(st.r, 12), w2 = 0.45;
      M.hatch([-2, 0], [2, 0], [0, -1], 0.45, 10);
      M.poly([[-w1 / 2, 0], [w1 / 2, 0], [w1 / 2, y1], [-w1 / 2, y1]], { fill: C.fillBlue, color: C.blue });
      M.poly([[-w1 / 2, y1], [-w1 / 2 + w2, y1], [-w1 / 2 + w2, y2], [-w1 / 2, y2]], { fill: C.fillBlue, color: C.blue });
      var xc2 = -w1 / 2 + w2 / 2;
      // lực
      M.force([xc2, y2 + 1.7], [xc2, y2 + 0.05], 'N₂', { color: C.red, labelAt: [xc2 + 0.7, y2 + 1.0] });
      M.force([w1 / 2 - 0.15, y1 + 1.5], [w1 / 2 - 0.15, y1 + 0.05], 'D = N₁ − N₂', { color: C.red, labelAt: [w1 / 2 + 0.3, y1 + 0.55], anchorX: 'left' });
      // điều kiện đầu trên
      var tt = { free: 'đầu trên tự do', slide: 'không xoay, trượt ngang', pin: 'giữ ngang, xoay tự do', fixed: 'ngàm' }[st.top];
      if (st.top === 'slide' || st.top === 'fixed') { M.line([xc2 - 0.9, y2], [xc2 + 0.9, y2], { color: C.text, width: 3 }); }
      if (st.top === 'pin' || st.top === 'fixed') { M.hatch([xc2 + 0.9, y2 - 0.8], [xc2 + 0.9, y2 + 0.8], [1, 0], 0.35, 4); }
      M.text([xc2, y2 + 2.4], tt, { color: C.muted, size: 12 });
      // dạng mất ổn định
      if (res) {
        var amp = -1.7, xs = [], ys = [];
        res.mode.forEach(function (p) { xs.push((p[0] <= st.l1 + 1e-9 ? 0 : xc2) + amp * p[1]); ys.push(p[0] * k); });
        board.create('curve', [xs, ys], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, fixed: true, highlight: false });
        // chiều dài tính toán
        var m2 = Math.min(res.mu2, 3);
        M.dim([-3.6, 0], [-3.6, res.mu1 * st.l1 * k], 'μ₁l₁ = ' + GeoWidget.fmt(res.mu1 * st.l1, 1) + ' m', [-0.6, 0], { color: C.purple, tx: -2.9, ty: 0 });
        M.dim([5.0, y1], [5.0, y1 + m2 * st.l2 * k], 'μ₂l₂ = ' + GeoWidget.fmt(m2 * st.l2, 1) + ' m', [0.6, 0], { color: C.purple, tx: 2.9, ty: 0 });
      }
      M.text([w1 / 2 + 0.35, y1 / 2], 'I₁ = ' + GeoWidget.fmt(st.r, 1) + ' I₂', { ax: 'left', color: C.blue });
      M.text([-w1 / 2 + w2 + 0.35, (y1 + y2) / 2], 'I₂', { ax: 'left', color: C.blue });
    }
    function redraw() {
      compute();
      var a1 = st.l2 / st.l1 * Math.sqrt(st.r / st.beta);
      out('a1', GeoWidget.fmt(a1, 3));
      if (!res) { out('m1', '—'); out('m2', '—'); out('nc', '—'); }
      else {
        out('m1', GeoWidget.fmt(res.mu1, 3) + ' → ' + GeoWidget.fmt(res.mu1 * st.l1, 2) + ' m');
        var m2 = res.mu2, used = Math.min(m2, 3);
        out('m2', GeoWidget.fmt(m2, 3) + (m2 > 3 ? ' > 3, lấy μ₂ = 3' : '') + ' → ' + GeoWidget.fmt(used * st.l2, 2) + ' m');
        // lực tới hạn thật với I2 = 58 400 cm⁴ (cột trên của Ví dụ 2), I1 = r I2
        var EI2 = 2.1e8 * 58400e-8, Ncr2 = res.lam * EI2;   // res.lam ứng với N2 = 1, EI2 = 1
        out('nc', GeoWidget.fmt(Ncr2 / st.N2, 2) + ' (N₂,cr ≈ ' + GeoWidget.fmt(Ncr2, 0) + ' kN)');
      }
      if (B) { if (B.board) B.board.setBoundingBox(bbox(), true); else B.bbox = bbox(); B.build(draw); }
    }
    function bbox() {
      var H = st.l1 + st.l2, k = 13 / H, top = 13 + 2.8;
      if (res) top = Math.max(top, res.mu1 * st.l1 * k + 1, st.l1 * k + Math.min(res.mu2, 3) * st.l2 * k + 1);
      return [-8, top, 8.5, -1.5];
    }
    redraw();
    el.__debug = function () { return { st: st, res: res }; };
  });
})();
