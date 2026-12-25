/* ch06_lien_ket.js — Đẩy thử vào một liên kết tại O: phần nào liên kết chống được (cam), phần nào còn dư (đỏ). */
(function () {
  'use strict';
  var TEN = { day: 'Dây (cáp)', mat: 'Mặt nhẵn', dd: 'Gối di động', cd: 'Gối cố định', ng: 'Ngàm', tr: 'Con trượt không xoay' };
  GeoWidget.register('ch06_lien_ket', function (ui, el) {
    var dau = { k: 'mat', a: 0, F: 100, f: 240, M: 0 }, st = Object.assign({}, dau), B, P, I = {};
    var sel = ui.select({ label: 'Liên kết tại O', value: st.k, options: Object.keys(TEN).map(function (k) { return [k, TEN[k]]; }), onChange: function (v) { st.k = v; lai(); } });
    var g = ui.group('Số liệu');
    [['a', 'Góc nghiêng liên kết α (độ)', -60, 60], ['F', 'Lực đẩy thử F (N)', 0, 150], ['f', 'Hướng của F (độ)', 0, 360], ['M', 'Ngẫu lực thử (N·m)', -100, 100]].forEach(function (q) {
      I[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: 1, onChange: function (v) { st[q[0]] = Math.max(q[2], Math.min(q[3], v)); I[q[0]].value = st[q[0]]; lai(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.k; Object.keys(I).forEach(function (k) { I[k].value = st[k]; }); lai(); }, 'btn secondary');
    var out = ui.readout([['r', 'Phản lực của liên kết'], ['d', 'Phần lực còn dư'], ['m', 'Mômen còn dư'], ['n', 'Số ẩn']]);
    B = GeoWidget.board2d(ui, { bbox: [-5.5, 4.2, 6.5, -4.2], grid: false, axis: false, aria: 'Liên kết và lực đẩy thử' }); P = CO.panel(ui);
    /* α xoay cả liên kết; n: pháp tuyến (phía vật); t: tiếp tuyến */
    function tinh() {
      var a = st.a * Math.PI / 180, F = CO.polar(st.F, st.f), k = st.k, R = [0, 0], M = 0, T = 0;
      var n = k === 'day' ? CO.polar(1, 135 + st.a) : k === 'tr' ? [Math.cos(a), Math.sin(a)] : [-Math.sin(a), Math.cos(a)];
      var fn = CO.dot(F, n), x;
      if (k === 'day') { T = Math.max(0, -fn); R = CO.mul(T, n); }
      else if (k === 'mat') { x = Math.max(0, -fn); R = CO.mul(x, n); }
      else if (k === 'dd' || k === 'tr') R = CO.mul(-fn, n);
      else R = CO.mul(-1, F);
      if (k === 'ng' || k === 'tr') M = -st.M;
      return { F: F, R: R, M: M, du: CO.add(F, R), dm: st.M + M, n: n, T: T };
    }
    function draw(board, C) {
      var k = st.k, a = st.a, O = [0, 0], s = 1 / 40;
      CO.draw(board, CO.shape.bar(O, [3.6, 0], 0.3), { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.text(board, [3.95, 0], 'vật', C.muted);
      var G = { color: C.muted, width: 2 };
      if (k === 'day') { var u = CO.polar(2.6, 135 + a); CO.draw(board, [[O, u]], { color: C.text }); CO.draw(board, CO.shape.fixed(u, 0.5, 45 + a), G); }
      var xoay = function (L) { var c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); return L.map(function (l) { return l.map(function (p) { return [p[0] * c - p[1] * q, p[0] * q + p[1] * c]; }); }); };
      if (k === 'mat') CO.draw(board, xoay(CO.shape.ground(-1.3, 1.3, -0.15, 0.3)), G);
      if (k === 'dd') CO.draw(board, xoay(CO.shape.roller([0, -0.15], 1.1)), G);
      if (k === 'cd') CO.draw(board, xoay(CO.shape.pin([0, -0.15], 1.1)), G);
      if (k === 'ng') CO.draw(board, xoay(CO.shape.fixed(O, 1)), G);
      if (k === 'tr') CO.draw(board, xoay([[[0, -2.4], [0, 2.4]], [[-0.3, -0.5], [0.3, -0.5], [0.3, 0.5], [-0.3, 0.5], [-0.3, -0.5]]]), G);
      var q = function () { return tinh(); };
      CO.force(board, O, function () { return q().F; }, C.blue, { scale: s, label: 'F', off: 0.6 });
      CO.force(board, O, function () { return q().R; }, C.orange, { scale: s, label: 'R', off: 0.4, width: 4 });
      CO.force(board, [3.4, 1.1], function () { return q().du; }, C.red, { scale: s, label: 'dư', off: 0.45, dash: 2 });
      CO.couple(board, [2, 0], 0.7, function () { return st.M; }, C.blue);
      CO.couple(board, O, 0.95, function () { return q().M; }, C.orange);
      var p = board.create('point', CO.mul(s, tinh().F), { name: '', size: 7, color: C.blue, fillOpacity: 0.35, withLabel: false });
      p.on('drag', function () { var v = [p.X() / s, p.Y() / s], l = Math.min(150, CO.len(v)); st.F = Math.round(l); st.f = l ? Math.round(CO.dir(v)) : 0; p.setPosition(JXG.COORDS_BY_USER, CO.mul(s, tinh().F)); I.F.value = st.F; I.f.value = st.f; board.update(); so(); });
    }
    function so() {
      var q = tinh(), k = st.k, nho = function (x) { return Math.abs(x) < 0.5 ? 0 : x; };
      var r = k === 'ng' || k === 'cd' ? 'R = (' + CO.s(q.R[0], 0) + '; ' + CO.s(q.R[1], 0) + ') N' : k === 'day' ? 'T = ' + CO.s(q.T, 0) + ' N' : 'N = ' + CO.s(CO.dot(q.R, q.n), 0) + ' N';
      if (k === 'ng' || k === 'tr') r += ', M = ' + CO.s(q.M, 0) + ' N·m';
      out('r', r); out('d', nho(CO.len(q.du)) ? CO.s(CO.len(q.du), 0) + ' N (vật sẽ dời)' : 'không: giữ được'); out('m', nho(q.dm) ? CO.s(q.dm, 0) + ' N·m (vật sẽ quay)' : 'không');
      out('n', { day: '1 (T ≥ 0)', mat: '1 (N ≥ 0)', dd: '1', cd: '2', ng: '3', tr: '2' }[k]);
      P({ day: 'Dây chỉ sinh lực khi bị kéo căng: $T \\ge 0$, dọc theo dây.', mat: 'Mặt nhẵn chỉ đẩy: $N \\ge 0$, vuông góc mặt. Kéo vật ra thì nó rời mặt.', dd: 'Gối di động giữ cả hai chiều theo phương vuông góc mặt lăn.', cd: 'Gối cố định chống mọi lực tại chốt, nhưng không chống được ngẫu lực.', ng: 'Ngàm chống được cả lực lẫn ngẫu lực.', tr: 'Con trượt chống lực ngang trụ và ngẫu lực; dọc trụ thì trượt.' }[k]);
    }
    function lai() { if (B) B.build(draw); so(); }
    lai();
    el.__debug = function () { return st; };
  });
})();
