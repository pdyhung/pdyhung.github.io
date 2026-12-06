/* ch06_dong_nang_quay.js — Động năng quay K = ½Iω², động năng toàn phần K = ½Mv² + ½Iω². I = k·M·R² (vành k=1, đĩa ½, cầu đặc 2/5, cầu rỗng 2/3). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var KS = { ring: 1, disk: 0.5, sphere: 0.4, hollow: 2 / 3 };
  var NAME = { ring: 'vành mỏng', disk: 'đĩa đặc', sphere: 'cầu đặc', hollow: 'cầu rỗng' };
  GeoWidget.register('ch06_dong_nang_quay', function (ui, el) {
    var D0 = { shape: 'disk', M: 2, R: 0.5, w: 10, v: 0 };
    var st = { shape: D0.shape, M: D0.M, R: D0.R, w: D0.w, v: D0.v, ang: 0, x: 0, playing: false, last: 0 };
    function Ik(s) { return KS[s] * st.M * st.R * st.R; }
    function I() { return Ik(st.shape); }
    function Kr() { return 0.5 * I() * st.w * st.w; }
    function Kt() { return 0.5 * st.M * st.v * st.v; }
    var B;
    var sel = ui.select({ label: 'Phân bố khối lượng', value: st.shape, options: [['ring', 'Vành mỏng (khối lượng ở mép): I = MR²'], ['disk', 'Đĩa đặc: I = ½MR²'], ['sphere', 'Cầu đặc: I = ⅖MR²'], ['hollow', 'Cầu rỗng: I = ⅔MR²']], onChange: function (v) { st.shape = v; if (B) B.build(draw); refresh(); } });
    var g = ui.group('Thông số (gõ số rồi Enter)');
    var inp = {};
    [['M', 'Khối lượng M (kg)', 0.1, 500, 0.1], ['R', 'Bán kính R (m)', 0.05, 5, 0.05], ['w', 'Tốc độ góc ω (rad/s)', 0, 1000, 0.5], ['v', 'Tốc độ khối tâm v_cm (m/s)', 0, 100, 0.5]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], step: k[4], onChange: function (v) { st[k[0]] = v; refresh(); } }, g);
    });
    var row = ui.row();
    ui.button(row, '▶ Quay', function () { st.playing = !st.playing; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.shape = D0.shape; sel.value = D0.shape; ['M', 'R', 'w', 'v'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.ang = 0; st.x = 0; if (B) B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['I', 'Mômen quán tính I'], ['Kr', 'Động năng quay ½Iω²'], ['Kt', 'Động năng tịnh tiến ½Mv²'], ['K', 'Động năng toàn phần K'], ['fr', 'Phần của K nằm ở chuyển động quay'], ['cmp', 'Cùng M, R, ω: K quay của vành / đĩa / cầu đặc']]);
    B = GeoWidget.board2d(ui, { bbox: [-3.2, 2.1, 3.2, -2.5], axis: false, grid: false, aria: 'Vật quay với thanh năng lượng quay và tịnh tiến', hint: 'Đổi hình dạng, M, R, ω, v rồi bấm ▶ Quay (chạy chậm hơn thực tế)' });
    function cx() { return st.v === 0 ? 0 : (((st.x % 3.6) + 3.6) % 3.6) - 1.8; }
    function z() { return 0; }
    function refresh() {
      var K = Kr() + Kt();
      out('I', f(I()) + ' kg·m²'); out('Kr', f(Kr()) + ' J'); out('Kt', f(Kt()) + ' J'); out('K', f(K) + ' J');
      out('fr', K > 0 ? f(Kr() / K * 100) + ' %' : '—');
      var h = function (s) { return f(0.5 * Ik(s) * st.w * st.w); };
      out('cmp', h('ring') + ' / ' + h('disk') + ' / ' + h('sphere') + ' J');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var col = { ring: C.blue, disk: C.orange, sphere: C.green, hollow: C.purple }[st.shape];
      var ctr = board.create('point', [cx, z], { visible: false, fixed: true });
      var th = { ring: [8, 0.05], disk: [3, 0.35], sphere: [3, 0.5], hollow: [4, 0.12] }[st.shape];
      board.create('circle', [ctr, 1], { strokeColor: col, strokeWidth: th[0], fillColor: col, fillOpacity: th[1], fixed: true, highlight: false });
      [0, 1, 2, 3].forEach(function (k) {
        var e = board.create('point', [function () { return cx() + Math.cos(st.ang + k * Math.PI / 2); }, function () { return Math.sin(st.ang + k * Math.PI / 2); }], { visible: false, fixed: true });
        board.create('segment', [ctr, e], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      });
      board.create('point', [function () { return cx() + Math.cos(st.ang); }, function () { return Math.sin(st.ang); }], { name: '', size: 5, color: C.red, fixed: true });
      board.create('arrow', [[cx, z], [function () { return cx() + Math.min(1.8, st.v * 0.25); }, z]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return st.v > 0; } });
      var x0 = -2.8, Wd = 5.6, y = -1.85;
      var fr = function () { var K = Kr() + Kt(); return K > 0 ? Kr() / K : 0; };
      board.create('segment', [[x0, y], [function () { return x0 + Wd * fr(); }, y]], { strokeColor: C.blue, strokeWidth: 12, fixed: true, highlight: false, visible: function () { return Kr() + Kt() > 0; } });
      board.create('segment', [[function () { return x0 + Wd * fr(); }, y], [x0 + Wd, y]], { strokeColor: C.orange, strokeWidth: 12, fixed: true, highlight: false, visible: function () { return Kr() + Kt() > 0; } });
      board.create('text', [-3.0, -1.35, function () { return 'Thanh động năng: xanh dương = quay ' + f(Kr()) + ' J, cam = tịnh tiến ' + f(Kt()) + ' J'; }], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [-3.0, 1.85, function () { return NAME[st.shape] + ' · I = ' + f(I()) + ' kg·m² · ω = ' + f(st.w) + ' rad/s'; }], { color: C.text, fontSize: 13, fixed: true });
      board.create('text', [-3.0, -2.6, 'Hoạt ảnh chạy chậm hơn thực tế (×0,3)'], { color: C.muted, fontSize: 11, fixed: true });
      fitBox(board, -3.2, -3.2, 3.2, 2.1); refresh();
    }
    function fitBox(board, x0, y0, x1, y1) {
      var A = board.canvasWidth / board.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (w / h > A) h = w / A; else w = h * A;
      board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = (now - st.last) / 1000; st.last = now;
        st.ang -= st.w * dt * 0.3; st.x += st.v * dt * 0.3;
        if (B.board) B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { shape: st.shape, M: st.M, R: st.R, w: st.w, v: st.v, I: I(), Kr: Kr(), Kt: Kt(), K: Kr() + Kt() }; };
  });
})();
