/* ch04_base1042.js — Chân cột bằng component 1042 (Base plate) + bu lông neo, dựng 3D bằng tk3d.
   Nhập kích thước bản đế, tim bu lông → mép, đường kính bu lông, tolerance, chiều dài bu lông neo → khoảng cách giữa bu lông, đường kính lỗ,
   kiểm tra 1,5d / 2,5d, khối lượng bản đế. Mặc định = H300 của BT-01 (PL-180X360X16, 4 lỗ Ø26). Cột dùng rot 90: chiều cao tiết diện h theo trục X. */
(function () {
  'use strict';
  var PRE = {
    H300: { prof: 'H-300X150X6.5X9', a: 360, b: 180, t: 16, e1: 100, e2: 40, neck: [400, 250], col: 0x5b7db1 },
    H350: { prof: 'H-350X175X7X11', a: 410, b: 255, t: 16, e1: 100, e2: 50, neck: [450, 300], col: 0x3f5f99 }
  };
  /* Mô hình thuần số liệu */
  function model(p) {
    var s1 = p.a - 2 * p.e1, s2 = p.b - 2 * p.e2, hole = p.d + p.tol;
    var plain = p.a * p.b * p.t * 7850e-9, holes = 4 * Math.PI * hole * hole / 4 * p.t * 7850e-9;
    return {
      s1: s1, s2: s2, hole: hole, minEdge: 1.5 * p.d, minSp: 2.5 * p.d,
      okEdge: Math.min(p.e1, p.e2) >= 1.5 * p.d, okSp: Math.min(s1, s2) >= 2.5 * p.d, valid: s1 > 0 && s2 > 0,
      kgPlate: plain, kgNet: plain - holes, kgRods: 4 * Math.PI * p.d * p.d / 4 * p.La * 7850e-9
    };
  }
  window.CH04_BASE = model;
  GeoWidget.register('ch04_base1042', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var key = el.getAttribute('data-prof') || 'H300', P = PRE[key];
    var st = { key: key, a: P.a, b: P.b, t: P.t, e1: P.e1, e2: P.e2, d: 24, tol: 2, La: 400 };
    var inputs = {};
    var selP = TK.selectIn(ui, { label: 'Tiết diện cột', value: key, options: [['H300', 'H-300X150X6.5X9 (trục 1, 3)'], ['H350', 'H-350X175X7X11 (trục 2)']], onChange: function (v) {
      var q = PRE[v]; st.key = v; ['a', 'b', 't', 'e1', 'e2'].forEach(function (k) { st[k] = q[k]; inputs[k].value = q[k]; }); draw(true); } });
    var g1 = ui.group('Bản đế (mm)');
    function num(k, label, min, max, step, parent) { inputs[k] = ui.number({ label: label, value: st[k], min: min, max: max, step: step, onChange: function (v) { st[k] = v; draw(); } }, parent); }
    num('a', 'Dài a (theo cánh, trục X)', 200, 800, 5, g1); num('b', 'Rộng b', 120, 600, 5, g1); num('t', 'Dày t', 8, 40, 1, g1);
    var g2 = ui.group('Tab Bolts và Anchor rod (mm)');
    num('e1', 'Tim bu lông → mép (phương dài)', 20, 300, 5, g2); num('e2', 'Tim bu lông → mép (phương rộng)', 20, 250, 5, g2);
    num('d', 'Đường kính bu lông d', 12, 36, 2, g2); num('tol', 'Tolerance', 0, 6, 1, g2); num('La', 'Chiều dài bu lông neo', 200, 800, 10, g2);
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại', function () { selP.value = key; ['a', 'b', 't', 'e1', 'e2'].forEach(function (k) { st[k] = P[k]; inputs[k].value = P[k]; }); st.d = 24; st.tol = 2; st.La = 400; inputs.d.value = 24; inputs.tol.value = 2; inputs.La.value = 400; st.key = key; selP.value = key; draw(true); }, 'btn secondary');
    var out = ui.readout([['hole', 'Đường kính lỗ = d + tolerance'], ['s1', 'Khoảng cách 2 bu lông (phương dài)'], ['s2', 'Khoảng cách 2 bu lông (phương rộng)'], ['dim', 'Dãy kích thước theo chiều dài bản đế'], ['edge', 'Kiểm tra mép ≥ 1,5d'], ['sp', 'Kiểm tra khoảng cách ≥ 2,5d'], ['kg', 'Khối lượng bản đế (chưa / đã trừ lỗ)'], ['rod', 'Khối lượng 4 thân bu lông neo'], ['name', 'Tên bản đế (Name)']]);
    var S = GeoWidget.scene3d(ui, { cam: [1.5, 1.1, 1.8], aria: 'Chân cột và bu lông neo ba chiều' });
    var g = null, M = null;
    function refresh() {
      M = model(st); var q = TK.prof(PRE[st.key].prof), c0 = (st.a - q.h) / 2;
      out('hole', 'Ø' + f(M.hole, 0));
      out('s1', M.valid ? f(M.s1, 1) + ' mm  (= a − 2·e1)' : 'âm — bu lông nằm ngoài bản đế');
      out('s2', M.valid ? f(M.s2, 1) + ' mm  (= b − 2·e2)' : 'âm — bu lông nằm ngoài bản đế');
      out('dim', M.valid ? f(c0, 1) + ' – ' + f(st.e1 - c0, 1) + ' – ' + f(M.s1 / 2, 1) + ' – ' + f(M.s1 / 2, 1) + ' – ' + f(st.e1 - c0, 1) + ' – ' + f(c0, 1) : '–');
      out('edge', (M.okEdge ? '✔ đạt' : '✘ thiếu') + ' (nhỏ nhất ' + f(Math.min(st.e1, st.e2), 1) + ' / cần ' + f(M.minEdge, 1) + ')');
      out('sp', (M.okSp ? '✔ đạt' : '✘ thiếu') + ' (nhỏ nhất ' + f(Math.min(M.s1, M.s2), 1) + ' / cần ' + f(M.minSp, 1) + ')');
      out('kg', f(M.kgPlate, 2) + ' kg / ' + f(M.kgNet, 2) + ' kg');
      out('rod', f(M.kgRods, 2) + ' kg (L = ' + f(st.La, 0) + ', chưa tính đai ốc, móc)');
      out('name', 'P' + f(st.t, 0) + '-1  ·  PL-' + f(st.a, 0) + 'X' + f(st.b, 0) + 'X' + f(st.t, 0));
    }
    function draw(reset) {
      refresh(); if (!S) return;
      S.setView(0.78, -0.62, { reset: !g || reset === true });
      if (g) S.dispose(g);
      g = new THREE.Group(); S.scene.add(g);
      var A = st.a / 2000, B = st.b / 2000, t = st.t / 1000, pr = PRE[st.key];
      TK.box(S, g, [-pr.neck[0] / 2000, -pr.neck[1] / 2000, -t - 0.5], [pr.neck[0] / 2000, pr.neck[1] / 2000, -t], TK.COL.concrete, 0.4);
      TK.member(S, g, [0, 0, 0], [0, 0, 0.62], pr.prof, { rot: 90, color: pr.col });
      TK.plate(S, g, [[-A, -B, -t / 2], [A, -B, -t / 2], [A, B, -t / 2], [-A, B, -t / 2]], st.t, TK.COL.plate);
      if (M.valid) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
        TK.bolt(S, g, [s[0] * M.s1 / 2000, s[1] * M.s2 / 2000, 0.03 - st.La / 2000], [0, 0, 1], st.d, st.La, TK.COL.bolt);
      });
      g.add(S.label('PL-' + st.a + 'X' + st.b + 'X' + st.t, TK.P(0, -B - 0.12, 0.05), 0.07));
      g.add(S.label('4 lỗ Ø' + M.hole, TK.P(A + 0.12, 0, -0.12), 0.07));
    }
    draw(true);
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, M: M }; };
  });
})();
