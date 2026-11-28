(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var r5 = function (x) { return Math.round(x * 2) / 2; };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  GeoWidget.register('ch05_dac_biet', function (ui, el) {
    var D0 = { a: 6, b: 4, al: 60 }, O = [-2, -2];
    var st = { a: D0.a, b: D0.b, al: D0.al };
    var P = {};
    var rad = function (d) { return d * Math.PI / 180; };
    var pts = function () {
      var Bb = [O[0] + st.a, O[1]], Dd = [O[0] + st.b * Math.cos(rad(st.al)), O[1] + st.b * Math.sin(rad(st.al))];
      return { A: O, B: Bb, D: Dd, C: [Bb[0] + Dd[0] - O[0], Bb[1] + Dd[1] - O[1]] };
    };
    var sa = ui.slider({ label: 'Cạnh AB = a', min: 2, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; sync(); } });
    var sb = ui.slider({ label: 'Cạnh AD = b', min: 2, max: 5, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; sync(); } });
    var sg = ui.slider({ label: 'Góc A', min: 30, max: 150, step: 1, value: st.al, decimals: 0, unit: '°', onInput: function (v) { st.al = v; sync(); } });
    var row = ui.row('Ràng buộc thêm');
    ui.button(row, 'Hình bình hành', function () { set(D0.a, D0.b, D0.al); }, 'chip');
    ui.button(row, 'Hình chữ nhật (góc A = 90°)', function () { set(st.a, st.b, 90); }, 'chip');
    ui.button(row, 'Hình thoi (b = a)', function () { set(st.a, st.a, st.al === 90 ? 60 : st.al); }, 'chip');
    ui.button(row, 'Hình vuông', function () { set(st.a, st.a, 90); }, 'chip');
    var out = ui.readout([['ab', 'AB và AD'], ['ang', 'Góc A'], ['ac', 'Đường chéo AC'], ['bd', 'Đường chéo BD'], ['eq', 'AC = BD ?'], ['perp', 'AC ⊥ BD ?'], ['kind', 'Loại hình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, aria: 'Hình bình hành, chữ nhật, thoi, vuông với hai đường chéo' });
    function set(a, b, al) { st.a = a; st.b = b; st.al = al; sa.set(a); sb.set(b); sg.set(al); sync(); }
    function sync() {
      var p = pts();
      if (P.B) { P.B.moveTo(p.B); P.D.moveTo(p.D); }
      refresh();
    }
    function refresh() {
      var a = st.a, b = st.b, c = Math.cos(rad(st.al));
      var ac = Math.sqrt(a * a + b * b + 2 * a * b * c), bd = Math.sqrt(a * a + b * b - 2 * a * b * c);
      var eq = Math.abs(ac - bd) < 1e-9, pp = Math.abs(a - b) < 1e-9;
      out('ab', f(a) + ' và ' + f(b));
      out('ang', f(st.al) + '°');
      out('ac', f(ac)); out('bd', f(bd));
      out('eq', eq ? 'Có (AC = BD)' : 'Không (AC ≠ BD)');
      out('perp', pp ? 'Có (a = b)' : 'Không');
      out('kind', eq && pp ? 'Hình vuông' : eq ? 'Hình chữ nhật' : pp ? 'Hình thoi' : 'Hình bình hành (thường)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var p = pts();
      P.A = board.create('point', p.A, { name: 'A', size: 4, color: C.blue, fixed: true });
      P.B = board.create('point', p.B, { name: 'B', size: 5, color: C.blue });
      P.D = board.create('point', p.D, { name: 'D', size: 5, color: C.blue });
      P.C = board.create('point', [function () { return pts().C[0]; }, function () { return pts().C[1]; }], { name: 'C', size: 5, color: C.orange, fixed: true });
      P.B.on('drag', function () { st.a = cl(r5(P.B.X() - O[0]), 2, 6); sa.set(st.a); sync(); });
      P.D.on('drag', function () {
        var dx = P.D.X() - O[0], dy = P.D.Y() - O[1];
        st.b = cl(r5(Math.hypot(dx, dy)), 2, 5);
        st.al = cl(Math.round(Math.atan2(dy, dx) * 180 / Math.PI), 30, 150);
        sb.set(st.b); sg.set(st.al); sync();
      });
      board.create('polygon', [P.A, P.B, P.C, P.D], { fillColor: C.fillGreen, fillOpacity: 1, borders: { strokeColor: C.green, strokeWidth: 2.5 }, vertices: { visible: false } });
      board.create('segment', [P.A, P.C], { strokeColor: C.orange, dash: 2, strokeWidth: 2 });
      board.create('segment', [P.B, P.D], { strokeColor: C.purple, dash: 2, strokeWidth: 2 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
