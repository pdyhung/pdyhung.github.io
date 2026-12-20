/* ch03_loai_phan_tu.js — So sánh phần tử tam giác 3, 6 và 15 nút: nút, điểm ứng suất, số ẩn; lún thật của bộ giải PK.fe với T3 và T6 */
(function () {
  'use strict';
  var BA = { w: 0.5, p: [[0.063089014491502, 0.063089014491502], [0.873821971016996, 0.063089014491502], [0.063089014491502, 0.873821971016996], [0.249286745170910, 0.249286745170910], [0.501426509658179, 0.249286745170910], [0.249286745170910, 0.501426509658179],
    [0.053145049844817, 0.310352451033784], [0.310352451033784, 0.053145049844817], [0.053145049844817, 0.636502499121399], [0.636502499121399, 0.053145049844817], [0.310352451033784, 0.636502499121399], [0.636502499121399, 0.310352451033784]] };
  /* số nút của lưới nx × ny ô, mỗi ô 2 tam giác */
  function dem(nx, ny) {
    var V = (nx + 1) * (ny + 1), E = nx * (ny + 1) + ny * (nx + 1) + nx * ny, N = 2 * nx * ny;
    return { N: N, n3: V, n6: V + E, n15: V + 3 * E + 3 * N };
  }
  var cache = {};
  function fe(type, n) {
    var key = type + '_' + n; if (cache[key]) return cache[key];
    var t0 = (window.performance || Date).now(), r = PK.fe({ W: 40, H: 20, nx: n, ny: n, type: type, E: 10000, nu: 0.3, q: 100, bq: 5 });
    return (cache[key] = { w: r.wmax * 1000, ndof: r.ndof, ms: (window.performance || Date).now() - t0 });
  }
  GeoWidget.register('ch03_loai_phan_tu', function (ui, el) {
    var st = { n: 8 };
    var g = ui.group('Lưới thử (n × n ô, mỗi ô chia 2 tam giác)');
    ui.number({ label: 'n (nguyên 2–16)', value: st.n, min: 2, max: 16, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    var out = ui.readout([['N', 'Số tam giác'], ['t3', 'T3: nút / ẩn'], ['t6', 'T6: nút / ẩn'], ['t15', 'T15: nút / ẩn'], ['sp', 'Điểm ứng suất T6 | T15'], ['r', 'Số ẩn T15 / T6'], ['w3', 'Lún lớn nhất T3 (sách)'], ['w6', 'Lún lớn nhất T6 (sách)'], ['wr', 'Mốc so sánh (T6 16×16)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function tri(C, ox, oy, s, deg, sp) {
      var A = [ox, oy + s], B = [ox + s, oy + s], T = [ox + s / 2, oy + s * (1 - 0.866)], pts = [], i, j, k, P = [A, B, T];
      function at(a, b) { var c = 1 - a - b; return [a * B[0] + b * T[0] + c * A[0], a * B[1] + b * T[1] + c * A[1]]; }
      K.poly([A, B, T], { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      for (i = 0; i <= deg; i++) for (j = 0; j <= deg - i; j++) { k = deg - i - j; pts.push(at(i / deg, j / deg)); }
      pts.forEach(function (p) { K.circle(p[0], p[1], 5, { fill: C.red }); });
      sp.forEach(function (p) { var q = at(p[0], p[1]); K.el('rect', { x: q[0] - 4.5, y: q[1] - 4.5, width: 9, height: 9, fill: C.green, transform: 'rotate(45 ' + q[0] + ' ' + q[1] + ')' }); });
      return pts.length;
    }
    function draw() {
      var C = K.C(); K.clear(); var n = st.n, d = dem(n, n), s = 150;
      tri(C, 25, 40, s, 1, [[1 / 3, 1 / 3]]); tri(C, 225, 40, s, 2, [[1 / 6, 1 / 6], [2 / 3, 1 / 6], [1 / 6, 2 / 3]]); tri(C, 425, 40, s, 4, BA.p);
      [['T3 (3 nút)', 100, '1 điểm ứng suất'], ['T6 (6 nút)', 300, '3 điểm ứng suất'], ['T15 (15 nút)', 500, '12 điểm ứng suất']].forEach(function (t) { K.text(t[1], 26, t[0], { 'text-anchor': 'middle', 'font-size': 20 }); K.text(t[1], 224, t[2], { 'text-anchor': 'middle', 'font-size': 18, fill: C.green }); });
      K.circle(30, 276, 6, { fill: C.red }); K.text(44, 283, 'nút (chuyển vị)', { 'font-size': 18 });
      K.el('rect', { x: 255.5, y: 271.5, width: 9, height: 9, fill: C.green, transform: 'rotate(45 260 276)' }); K.text(275, 283, 'điểm ứng suất (vị trí minh họa)', { 'font-size': 18 });
      K.text(30, 318, 'PLAXIS chỉ có T6 và T15; T3 chỉ để so sánh trong sách này.', { 'font-size': 18, fill: C.muted });
      var a3 = fe(3, n), a6 = fe(6, n), ref = fe(6, 16);
      out('N', d.N + ' tam giác'); out('t3', MK.f(d.n3, 0) + ' / ' + MK.f(2 * d.n3, 0)); out('t6', MK.f(d.n6, 0) + ' / ' + MK.f(2 * d.n6, 0)); out('t15', MK.f(d.n15, 0) + ' / ' + MK.f(2 * d.n15, 0));
      out('sp', MK.f(3 * d.N, 0) + ' | ' + MK.f(12 * d.N, 0)); out('r', MK.f(d.n15 / d.n6, 2) + ' lần');
      out('w3', MK.f(a3.w, 1) + ' mm (' + MK.f(100 * (a3.w - ref.w) / ref.w, 1) + ' %)'); out('w6', MK.f(a6.w, 1) + ' mm (' + MK.f(100 * (a6.w - ref.w) / ref.w, 1) + ' %)'); out('wr', MK.f(ref.w, 1) + ' mm');
    }
    draw(); el.__debug = function () { return { st: st, d: dem(st.n, st.n) }; };
  });
})();
