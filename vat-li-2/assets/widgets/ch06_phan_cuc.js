/* ch06_phan_cuc.js — Phân cực ánh sáng và định luật Malus: I = I0 cos²θ.
   Ánh sáng không phân cực qua kính thứ nhất giảm còn I0/2. Tùy chọn kính thứ ba đặt ở giữa (góc θ/2). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;
  GeoWidget.register('ch06_phan_cuc', function (ui, el) {
    var D0 = { unpol: true, I0: 100, th: 60, mid: false };
    var st = { unpol: D0.unpol, I0: D0.I0, th: D0.th, mid: D0.mid };
    function c2(a) { var c = Math.cos(a * RAD); return c * c; }
    function I1() { return st.unpol ? st.I0 / 2 : st.I0; }
    function Imid() { return I1() * c2(st.th / 2); }
    function I2() { return st.mid ? Imid() * c2(st.th / 2) : I1() * c2(st.th); }
    var cb = ui.checkbox('Ánh sáng tới không phân cực (đèn thường)', st.unpol, function (x) { st.unpol = x; refresh(); });
    var cm = ui.checkbox('Thêm kính ở giữa (trục ở θ/2)', st.mid, function (x) { st.mid = x; B.build(draw); refresh(); });
    var s1 = ui.slider({ label: 'Cường độ tới I₀', min: 10, max: 200, step: 5, value: st.I0, decimals: 0, unit: 'W/m²', onInput: function (x) { st.I0 = x; refresh(); } });
    var s2 = ui.slider({ label: 'Góc θ giữa hai trục kính', min: 0, max: 90, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (x) { st.th = x; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.unpol = D0.unpol; st.I0 = D0.I0; st.th = D0.th; st.mid = D0.mid; cb.checked = D0.unpol; cm.checked = D0.mid; s1.set(D0.I0); s2.set(D0.th); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['i1', 'Sau kính thứ nhất'], ['im', 'Sau kính giữa'], ['i2', 'Sau kính cuối (người quan sát)'], ['ratio', 'Tỉ số I_cuối / I₀'], ['amp', 'Biên độ điện trường còn lại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 11, 21, -14], axis: false, grid: false, keepAspect: false, ratio: 0.62, aria: 'Ánh sáng qua hai kính phân cực và đồ thị định luật Malus', hint: 'Đổi góc θ giữa hai kính; chấm cam trên đồ thị là trạng thái hiện tại (ứng với kính thứ nhất đã phân cực)' });
    function refresh() {
      out('i1', f(I1(), 2) + ' W/m²' + (st.unpol ? ' (= I₀/2)' : ' (không đổi)'));
      out('im', st.mid ? f(Imid(), 2) + ' W/m²' : '— (không có)');
      out('i2', f(I2(), 2) + ' W/m²');
      out('ratio', f(I2() / st.I0, 4));
      out('amp', f(Math.sqrt(I2() / st.I0) * 100, 1) + ' % biên độ ban đầu');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      var ys = 6.5;
      function disc(x, ang, lab, col) {
        board.create('circle', [[x, ys], 2.4], { strokeColor: col, strokeWidth: 3, fillColor: 'none', fixed: true, highlight: false });
        board.create('segment', [[function () { return x - 2.2 * Math.sin(ang()); }, function () { return ys - 2.2 * Math.cos(ang()); }], [function () { return x + 2.2 * Math.sin(ang()); }, function () { return ys + 2.2 * Math.cos(ang()); }]], at(col, 2, 2));
        board.create('text', [x - 1.8, ys - 3.4, lab], { color: C.text, fontSize: 12, fixed: true });
      }
      disc(8, function () { return 0; }, 'kính 1 (trục đứng)', C.blue);
      if (st.mid) disc(13, function () { return st.th / 2 * RAD; }, 'kính giữa', C.purple);
      disc(18, function () { return st.th * RAD; }, 'kính cuối', C.green);
      board.create('segment', [[0, ys], [6.8, ys]], at(C.orange, 2));
      var bar = function (x0, x1, Iv) { board.create('segment', [[x0, ys], [x1, ys]], { strokeColor: C.orange, strokeWidth: function () { return 1 + 7 * Math.sqrt(Math.max(Iv(), 0) / st.I0); }, fixed: true, highlight: false }); };
      bar(8.9, st.mid ? 12.1 : 17.1, I1);
      if (st.mid) bar(13.9, 17.1, Imid);
      bar(18.9, 20.8, I2);
      board.create('text', [0, ys + 1.2, function () { return 'I₀ = ' + f(st.I0, 0); }], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [9, ys + 1.6, function () { return f(I1(), 1); }], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [18.8, ys + 1.6, function () { return f(I2(), 1); }], { color: C.text, fontSize: 12, fixed: true });
      // đồ thị Malus
      var gx = 3, gw = 15, gy = -10.5, gh = 8;
      board.create('segment', [[gx, gy], [gx + gw, gy]], at(C.muted, 1.5));
      board.create('segment', [[gx, gy], [gx, gy + gh + 0.5]], at(C.muted, 1.5));
      board.create('text', [gx + gw - 6, gy - 1.3, 'θ (0° → 90°)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [gx - 2.2, gy + gh + 0.8, 'I'], { color: C.text, fontSize: 12, fixed: true });
      board.create('functiongraph', [function (x) { return gy + gh * c2((x - gx) / gw * 90); }, gx, gx + gw], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('point', [function () { return gx + st.th / 90 * gw; }, function () { return gy + gh * c2(st.th); }], { size: 6, color: C.orange, name: '', fixed: true, highlight: false });
      board.create('text', [gx + 7, gy + gh - 0.8, 'I = I₁ cos²θ'], { color: C.blue, fontSize: 13, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { unpol: st.unpol, I0: st.I0, th: st.th, mid: st.mid, I1: I1(), I2: I2() }; };
  });
})();
