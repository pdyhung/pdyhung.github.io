/* ch08_archimedes.js — Thả vật vào chất lỏng: lực đẩy Archimedes F_A = ρ_lỏng V_chìm g ; nổi / lơ lửng / chìm.
   Hoạt ảnh mang tính minh họa (gia tốc tỉ lệ (F_A − W)/m, có cản). Số đo là số liệu thật. */
(function () {
  'use strict';
  var G = 9.8, S = 2, ZB = -4;
  var f = function (x, d) { return GeoWidget.fmt(x, d); };
  var FLU = [['nuoc', 'Nước (1000 kg/m³)', 1000], ['bien', 'Nước biển (1025 kg/m³)', 1025], ['dau', 'Dầu hỏa (800 kg/m³)', 800], ['glix', 'Glixerin (1260 kg/m³)', 1260], ['hg', 'Thủy ngân (13600 kg/m³)', 13600]];
  var OBJ = [['', 'Chọn nhanh vật liệu…', 0], ['300', 'Gỗ bấc (300)', 300], ['600', 'Gỗ thông (600)', 600], ['917', 'Băng (917)', 917], ['1000', 'Nước (1000)', 1000], ['2700', 'Nhôm (2700)', 2700], ['7870', 'Sắt (7870)', 7870]];
  GeoWidget.register('ch08_archimedes', function (ui, el) {
    var D0 = { ro: 600, rf: 1000, V: 2 };
    var st = { ro: D0.ro, rf: D0.rf, V: D0.V, yc: 0, vy: 0, playing: false, last: 0 };
    function eq() { return st.ro < st.rf ? S / 2 - S * st.ro / st.rf : (st.ro === st.rf ? -S / 2 : ZB + S / 2); }
    function frac(y) { return Math.max(0, Math.min(1, (S / 2 - y) / S)); }
    function Wt() { return st.ro * st.V / 1000 * G; }
    function Fm() { return st.rf * st.V / 1000 * G; }
    function Fb() { return Fm() * frac(st.yc); }
    function params() { st.playing = false; st.vy = 0; st.yc = eq(); if (B) B.build(draw); refresh(); }
    var sr = ui.slider({ label: 'Khối lượng riêng của vật ρ_vật', min: 100, max: 14000, step: 10, value: st.ro, decimals: 0, unit: 'kg/m³', onInput: function (v) { st.ro = v; params(); } });
    var sq = ui.select({ label: 'Vật liệu mẫu', value: '', options: OBJ.map(function (o) { return [o[0], o[1]]; }), onChange: function (v) { if (v) { st.ro = +v; sr.set(+v); params(); } } });
    var sf = ui.select({ label: 'Chất lỏng', value: 'nuoc', options: FLU.map(function (o) { return [o[0], o[1]]; }), onChange: function (v) { FLU.forEach(function (o) { if (o[0] === v) st.rf = o[2]; }); params(); } });
    var sv = ui.slider({ label: 'Thể tích vật V', min: 0.5, max: 10, step: 0.1, value: st.V, decimals: 1, unit: 'L', onInput: function (v) { st.V = v; params(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả vật', function () { st.yc = 3.2; st.vy = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.ro = D0.ro; st.rf = D0.rf; st.V = D0.V; sr.set(D0.ro); sv.set(D0.V); sf.value = 'nuoc'; sq.value = ''; params(); }, 'btn secondary');
    var out = ui.readout([['W', 'Trọng lượng W = ρ_vật·V·g'], ['Fm', 'Lực đẩy khi chìm hoàn toàn ρ_lỏng·V·g'], ['state', 'Kết luận'], ['frac', 'Phần thể tích chìm khi cân bằng'], ['Vc', 'Thể tích chìm V_chìm'], ['Fb', 'Lực đẩy F_A hiện tại'], ['net', 'Hợp lực F_A − W (có N ở đáy)'], ['app', 'Trọng lượng biểu kiến khi nhúng hoàn toàn W − F_A,max']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 5.6, 9, -4.8], keepAspect: false, ratio: 0.85, maxH: 440, aria: 'Khối vật thả vào bể chất lỏng, có mũi tên trọng lực và lực đẩy Archimedes', hint: 'Đổi ρ_vật, chất lỏng, V rồi bấm ▶ Thả vật · đỏ: W, lục: F_A, cam: N' });
    function refresh() {
      var fr = st.ro < st.rf ? st.ro / st.rf : 1, W = Wt(), M = Fm(), fb = Fb();
      out('W', f(W, 2) + ' N'); out('Fm', f(M, 2) + ' N');
      out('state', st.ro < st.rf ? 'ρ_vật < ρ_lỏng: nổi' : st.ro === st.rf ? 'ρ_vật = ρ_lỏng: lơ lửng' : 'ρ_vật > ρ_lỏng: chìm xuống đáy');
      out('frac', f(fr * 100, 1) + '%' + (st.ro < st.rf ? ' (= ρ_vật/ρ_lỏng)' : ' (chìm hoàn toàn)'));
      out('Vc', f(fr * st.V, 2) + ' L'); out('Fb', f(fb, 2) + ' N');
      var onFloor = st.ro > st.rf && st.yc <= ZB + S / 2 + 1e-6, N = onFloor ? Math.max(0, W - fb) : 0;
      out('net', f(fb + N - W, 2) + ' N' + (onFloor ? ' (N = ' + f(N, 2) + ' N)' : ''));
      out('app', f(W - M, 2) + ' N' + (W - M < 0 ? ' (âm: vật nổi, cần lực ép xuống)' : ''));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('polygon', [[0, ZB], [8, ZB], [8, 0], [0, 0]], { vertices: { visible: false }, fillColor: C.fillBlue, borders: { strokeWidth: 0 }, fixed: true, highlight: false });
      board.create('curve', [[0, 0, 8, 8], [3.5, ZB, ZB, 3.5]], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [8, 0]], { strokeColor: C.blue, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      var xc = 4, yc = function () { return st.yc; };
      var q = [[xc - 1, function () { return st.yc - 1; }], [xc + 1, function () { return st.yc - 1; }], [xc + 1, function () { return st.yc + 1; }], [xc - 1, function () { return st.yc + 1; }]];
      board.create('polygon', q, { vertices: { visible: false }, fillColor: C.fillOrange, borders: { strokeColor: C.orange, strokeWidth: 3 }, fixed: true, highlight: false });
      var sc = function () { return 1.8 / Math.max(Wt(), Fm(), 1e-9); };
      board.create('arrow', [[xc - 0.45, yc], [xc - 0.45, function () { return st.yc - Wt() * sc(); }]], { strokeColor: C.red, strokeWidth: 4, fixed: true, highlight: false });
      board.create('arrow', [[xc + 0.45, yc], [xc + 0.45, function () { return st.yc + Math.max(0.001, Fb() * sc()); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return Fb() > 1e-6; } });
      board.create('arrow', [[xc, function () { return st.yc - 1; }], [xc, function () { return st.yc - 1 + Math.max(0.001, (Wt() - Fb()) * sc()); }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return st.ro > st.rf && st.yc <= ZB + S / 2 + 1e-6 && Wt() - Fb() > 1e-6; } });
      board.create('text', [0.2, 3.1, 'W (đỏ) · F_A (lục) · N (cam)'], { fontSize: 12, color: C.muted, fixed: true });
      board.create('text', [7.8, -0.1, 'mặt thoáng'], { fontSize: 12, color: C.blue, anchorX: 'right', anchorY: 'top', fixed: true });
    }
    st.yc = eq();
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
        var n = 5, h = dt / n;
        for (var i = 0; i < n; i++) {
          var a = 10 * (st.rf * frac(st.yc) / st.ro - 1) - 4 * st.vy;
          st.vy += a * h; st.yc += st.vy * h;
          if (st.yc < ZB + S / 2) { st.yc = ZB + S / 2; if (st.vy < 0) st.vy = 0; }
        }
        var settled = Math.abs(st.vy) < 0.02 && (st.ro === st.rf ? st.yc <= -S / 2 + 0.001 : Math.abs(st.yc - eq()) < 0.03);
        if (settled) { st.playing = false; st.vy = 0; if (st.ro !== st.rf) st.yc = eq(); }
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { ro: st.ro, rf: st.rf, V: st.V, W: Wt(), Fmax: Fm(), Fb: Fb(), frac: st.ro < st.rf ? st.ro / st.rf : 1, yc: st.yc, playing: st.playing }; };
  });
})();
