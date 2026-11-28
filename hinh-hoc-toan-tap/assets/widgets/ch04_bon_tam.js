(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var deg = function (r) { return r * 180 / Math.PI; };
  var D = { A: [0, 0], B: [6, 0], C: [2, 4] };
  var BB = [-3, 8, 10, -3];
  GeoWidget.register('ch04_bon_tam', function (ui, el) {
    var show = (el.getAttribute('data-show') || 'O').split(',');
    var st = { A: D.A.slice(), B: D.B.slice(), C: D.C.slice(), O: show.indexOf('O') >= 0, I: show.indexOf('I') >= 0, G: show.indexOf('G') >= 0, H: show.indexOf('H') >= 0, E: show.indexOf('E') >= 0 };
    var P = {}, IN = {}, last = null;
    var g = ui.group('Tọa độ ba đỉnh (nhập số)');
    ['A', 'B', 'C'].forEach(function (k) {
      [0, 1].forEach(function (i) {
        IN[k + i] = ui.number({ label: (i ? 'Tung độ ' : 'Hoành độ ') + k, value: st[k][i], min: -9, max: 9, step: 0.5, onChange: function (v) { st[k][i] = v; if (P[k]) P[k].moveTo(st[k]); refresh(); } }, g);
      });
    });
    var row = ui.row();
    [['O', 'O (trung trực)'], ['I', 'I (phân giác)'], ['G', 'G (trung tuyến)'], ['H', 'H (đường cao)'], ['E', 'Đường thẳng Euler']].forEach(function (t) {
      ui.checkbox(t[1], st[t[0]], function (v) { st[t[0]] = v; B.build(draw); }, row);
    });
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.A = D.A.slice(); st.B = D.B.slice(); st.C = D.C.slice(); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['O', 'Tâm ngoại tiếp O'], ['R', 'Bán kính R'], ['I', 'Tâm nội tiếp I'], ['r', 'Bán kính r'], ['G', 'Trọng tâm G'], ['H', 'Trực tâm H'], ['eu', 'OG : GH (đường thẳng Euler)']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: true, aria: 'Tam giác ABC và bốn tâm O, I, G, H' });
    function geo() {
      var A = st.A, Bp = st.B, Cp = st.C;
      var d = 2 * (A[0] * (Bp[1] - Cp[1]) + Bp[0] * (Cp[1] - A[1]) + Cp[0] * (A[1] - Bp[1]));
      if (Math.abs(d) < 1e-9) return last && { deg: true, v: last };
      var a2 = A[0] * A[0] + A[1] * A[1], b2 = Bp[0] * Bp[0] + Bp[1] * Bp[1], c2 = Cp[0] * Cp[0] + Cp[1] * Cp[1];
      var O = [(a2 * (Bp[1] - Cp[1]) + b2 * (Cp[1] - A[1]) + c2 * (A[1] - Bp[1])) / d, (a2 * (Cp[0] - Bp[0]) + b2 * (A[0] - Cp[0]) + c2 * (Bp[0] - A[0])) / d];
      var la = Math.hypot(Bp[0] - Cp[0], Bp[1] - Cp[1]), lb = Math.hypot(A[0] - Cp[0], A[1] - Cp[1]), lc = Math.hypot(A[0] - Bp[0], A[1] - Bp[1]);
      var p = la + lb + lc, area = Math.abs(d) / 4;
      var I = [(la * A[0] + lb * Bp[0] + lc * Cp[0]) / p, (la * A[1] + lb * Bp[1] + lc * Cp[1]) / p];
      var G = [(A[0] + Bp[0] + Cp[0]) / 3, (A[1] + Bp[1] + Cp[1]) / 3];
      var H = [A[0] + Bp[0] + Cp[0] - 2 * O[0], A[1] + Bp[1] + Cp[1] - 2 * O[1]];
      var v = { O: O, I: I, G: G, H: H, R: Math.hypot(A[0] - O[0], A[1] - O[1]), r: 2 * area / p, la: la, lb: lb, lc: lc,
        Da: [(lb * Bp[0] + lc * Cp[0]) / (lb + lc), (lb * Bp[1] + lc * Cp[1]) / (lb + lc)],
        Db: [(la * A[0] + lc * Cp[0]) / (la + lc), (la * A[1] + lc * Cp[1]) / (la + lc)],
        Dc: [(la * A[0] + lb * Bp[0]) / (la + lb), (la * A[1] + lb * Bp[1]) / (la + lb)] };
      last = v;
      return { deg: false, v: v };
    }
    var pt = function (v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; };
    function refresh() {
      ['A', 'B', 'C'].forEach(function (k) { IN[k + 0].value = st[k][0]; IN[k + 1].value = st[k][1]; });
      var g = geo();
      if (!g || g.deg) { out('O', 'ba đỉnh thẳng hàng: không có tam giác'); }
      else {
        var v = g.v;
        out('O', pt(v.O)); out('R', f(v.R)); out('I', pt(v.I)); out('r', f(v.r)); out('G', pt(v.G)); out('H', pt(v.H));
        var og = Math.hypot(v.G[0] - v.O[0], v.G[1] - v.O[1]), gh = Math.hypot(v.H[0] - v.G[0], v.H[1] - v.G[1]);
        out('eu', og < 1e-9 ? 'O ≡ G ≡ H (tam giác đều)' : f(og) + ' : ' + f(gh) + ' = 1 : ' + f(gh / og));
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ['A', 'B', 'C'].forEach(function (k) {
        P[k] = board.create('point', st[k], { name: k, size: 5, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[k].on('drag', function () { st[k] = [r1(P[k].X()), r1(P[k].Y())]; refresh(); });
      });
      board.create('polygon', [P.A, P.B, P.C], { fillColor: C.fillBlue, fillOpacity: 0.6, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      var V = function () { var g = geo(); return g ? g.v : null; };
      var fx = function (fn, i) { return function () { var v = V(); if (!v) return NaN; var q = fn(v); return q[i]; }; };
      var mk = function (fn, name, col, size, vis) {
        return board.create('point', [fx(fn, 0), fx(fn, 1)], { name: name, size: size || 4, color: col, fixed: true, visible: vis !== false, withLabel: !!name });
      };
      var mid = function (U, W2) { return [function () { return (P[U].X() + P[W2].X()) / 2; }, function () { return (P[U].Y() + P[W2].Y()) / 2; }]; };
      var Op = mk(function (v) { return v.O; }, st.O ? 'O' : '', C.orange, 4, st.O);
      var Ip = mk(function (v) { return v.I; }, st.I ? 'I' : '', C.green, 4, st.I);
      var Gp = mk(function (v) { return v.G; }, st.G ? 'G' : '', C.purple, 4, st.G);
      var Hp = mk(function (v) { return v.H; }, st.H ? 'H' : '', C.red, 4, st.H);
      if (st.O) {
        [['A', 'B'], ['B', 'C'], ['C', 'A']].forEach(function (t) {
          var M = board.create('point', mid(t[0], t[1]), { size: 2, color: C.orange, name: '', fixed: true });
          var N = board.create('point', [function () { return M.X() - (P[t[1]].Y() - P[t[0]].Y()); }, function () { return M.Y() + (P[t[1]].X() - P[t[0]].X()); }], { visible: false });
          board.create('line', [M, N], { strokeColor: C.orange, strokeWidth: 1.5, dash: 2 });
        });
        board.create('circle', [Op, function () { var v = V(); return v ? v.R : 0; }], { strokeColor: C.orange, strokeWidth: 2, fillColor: 'none' });
      }
      if (st.I) {
        [['A', 'Da'], ['B', 'Db'], ['C', 'Dc']].forEach(function (t) {
          var Dp = board.create('point', [fx(function (v) { return v[t[1]]; }, 0), fx(function (v) { return v[t[1]]; }, 1)], { visible: false });
          board.create('segment', [P[t[0]], Dp], { strokeColor: C.green, strokeWidth: 1.5, dash: 2 });
        });
        board.create('circle', [Ip, function () { var v = V(); return v ? v.r : 0; }], { strokeColor: C.green, strokeWidth: 2, fillColor: 'none' });
      }
      if (st.G) {
        [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']].forEach(function (t) {
          var M = board.create('point', mid(t[1], t[2]), { size: 2, color: C.purple, name: '', fixed: true });
          board.create('segment', [P[t[0]], M], { strokeColor: C.purple, strokeWidth: 1.5 });
        });
      }
      if (st.H) {
        [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']].forEach(function (t) {
          var N = board.create('point', [function () { return P[t[0]].X() + (P[t[2]].Y() - P[t[1]].Y()); }, function () { return P[t[0]].Y() - (P[t[2]].X() - P[t[1]].X()); }], { visible: false });
          board.create('line', [P[t[0]], N], { strokeColor: C.red, strokeWidth: 1.5, dash: 2 });
        });
      }
      if (st.E) board.create('line', [Op, Hp], { strokeColor: C.text, strokeWidth: 2.5 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
