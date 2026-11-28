(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_song_song', function (ui, el) {
    var D = { p1: [-3, -1], p2: [1, 2], a1: 30, a2: 30 };
    var st = { p1: D.p1.slice(), p2: D.p2.slice(), a1: D.a1, a2: D.a2 };
    var rad = function (d) { return d * Math.PI / 180; };
    var s1 = ui.slider({ label: 'Góc nghiêng của d₁', min: 0, max: 179, step: 1, value: st.a1, decimals: 0, unit: '°', onInput: function (v) { st.a1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Góc nghiêng của d₂', min: 0, max: 179, step: 1, value: st.a2, decimals: 0, unit: '°', onInput: function (v) { st.a2 = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'd₂ ∥ d₁', function () { st.a2 = st.a1; s2.set(st.a2); refresh(); }, 'chip');
    ui.button(row, 'd₂ ⊥ d₁', function () { st.a2 = (st.a1 + 90) % 180; s2.set(st.a2); refresh(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.p1 = D.p1.slice(); st.p2 = D.p2.slice(); st.a1 = D.a1; st.a2 = D.a2; s1.set(D.a1); s2.set(D.a2); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ang', 'Góc giữa d₁ và d₂'], ['rel', 'Vị trí tương đối'], ['dist', 'Khoảng cách từ P₂ đến d₁']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Hai đường thẳng d1, d2 và quan hệ song song, vuông góc' });
    function geo() {
      var u = [Math.cos(rad(st.a1)), Math.sin(rad(st.a1))];
      var w = [st.p2[0] - st.p1[0], st.p2[1] - st.p1[1]];
      var t = w[0] * u[0] + w[1] * u[1];
      var H = [st.p1[0] + t * u[0], st.p1[1] + t * u[1]];
      return { H: H, d: Math.hypot(st.p2[0] - H[0], st.p2[1] - H[1]) };
    }
    function refresh() {
      var d = Math.abs(st.a1 - st.a2) % 180, ang = Math.min(d, 180 - d), g = geo();
      out('ang', f(ang) + '°');
      var rel = ang < 1e-9 ? (g.d < 1e-6 ? 'trùng nhau' : 'song song: d₁ ∥ d₂') : (Math.abs(ang - 90) < 1e-9 ? 'vuông góc: d₁ ⊥ d₂' : 'cắt nhau (không vuông góc)');
      out('rel', rel);
      out('dist', f(g.d) + (ang < 1e-9 ? ' (= khoảng cách giữa hai đường song song)' : ''));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var P1 = board.create('point', st.p1, { name: 'P₁', size: 4, color: C.blue });
      var P2 = board.create('point', st.p2, { name: 'P₂', size: 4, color: C.orange });
      P1.on('drag', function () { st.p1 = [r1(P1.X()), r1(P1.Y())]; refresh(); });
      P2.on('drag', function () { st.p2 = [r1(P2.X()), r1(P2.Y())]; refresh(); });
      board.create('line', [P1, [function () { return P1.X() + Math.cos(rad(st.a1)); }, function () { return P1.Y() + Math.sin(rad(st.a1)); }]], { name: 'd₁', withLabel: true, strokeColor: C.blue, strokeWidth: 3 });
      board.create('line', [P2, [function () { return P2.X() + Math.cos(rad(st.a2)); }, function () { return P2.Y() + Math.sin(rad(st.a2)); }]], { name: 'd₂', withLabel: true, strokeColor: C.orange, strokeWidth: 3 });
      var H = board.create('point', [function () { return geo().H[0]; }, function () { return geo().H[1]; }], { name: 'H', size: 2, color: C.green, fixed: true });
      board.create('segment', [P2, H], { strokeColor: C.green, dash: 2, strokeWidth: 2 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
