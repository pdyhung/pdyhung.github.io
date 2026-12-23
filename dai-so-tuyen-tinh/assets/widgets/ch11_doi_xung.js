/* ch11_doi_xung.js — Chọn cơ sở {u, n} (u dọc đường thẳng, n vuông góc): D đường chéo, A = CDC⁻¹. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var snap = function (x) { return Math.round(x * 2) / 2; };
  function pair(a, b) { return '(' + f(a) + '; ' + f(b) + ')'; }

  GeoWidget.register('ch11_doi_xung', function (ui, el) {
    var init = { p: 3, q: 1, x: 1, y: 4, kind: 'doixung', k: 2 };
    var st = Object.assign({}, init), inp = {};
    var sel = ui.select({ label: 'Phép biến đổi', value: st.kind, options: [['doixung', 'Đối xứng qua đường thẳng L'], ['chieu', 'Chiếu vuông góc lên L'], ['giankhoang', 'Nhân khoảng cách đến L với k']], onChange: function (v) { st.kind = v; update(); } });
    var gl = ui.group('Vectơ chỉ phương u của L'), gx = ui.group('Vectơ x');
    function num(key, label, parent) { inp[key] = ui.number({ label: label, value: st[key], min: -6, max: 6, step: 0.5, onChange: function (v) { st[key] = v; update(); } }, parent); }
    num('p', 'u₁', gl); num('q', 'u₂', gl); num('x', 'x₁', gx); num('y', 'x₂', gx);
    var kl = ui.slider({ label: 'Hệ số k (cho lựa chọn thứ ba)', min: -2, max: 3, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; update(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, init); sel.value = init.kind; kl.set(2); if (B) B.resetView(); update(); }, 'btn secondary');
    var out = ui.readout([['c', 'Tọa độ của x theo {u, n}'], ['d', 'Tọa độ của T(x) theo {u, n}'], ['t', 'T(x) (tọa độ chuẩn)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: true, aria: 'Đường thẳng L, vectơ x và ảnh T(x)' });
    var P = LA.panel(ui);

    function lam() { return st.kind === 'doixung' ? -1 : st.kind === 'chieu' ? 0 : st.k; }
    function calc() {
      var p = st.p, q = st.q, n = p * p + q * q; if (!n) return null;
      var c1 = (st.x * p + st.y * q) / n, c2 = (-st.x * q + st.y * p) / n, l = lam();
      return { c1: c1, c2: c2, l: l, tx: c1 * p - l * c2 * q, ty: c1 * q + l * c2 * p };
    }
    function refresh() {
      Object.keys(inp).forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      var r = calc();
      if (!r) { out('c', '—'); out('d', '—'); out('t', '—'); P('<p>$\\vec u = \\vec 0$ không xác định đường thẳng nào.</p>'); return; }
      out('c', pair(r.c1, r.c2)); out('d', pair(r.c1, r.l * r.c2)); out('t', pair(r.tx, r.ty));
      var C = [[st.p, LA.neg(st.q)], [st.q, st.p]], D = [[1, 0], [0, r.l]], A = LA.mm(LA.mm(C, D), LA.inv(C));
      P('$$C = [\\vec u\\ \\vec n] = ' + LA.texM(C) + ',\\quad D = ' + LA.texM(D) + '$$$$A = CDC^{-1} = ' + LA.texM(A) + ',\\qquad A\\vec x = ' + LA.texV(LA.mv(A, [st.x, st.y])) + '$$');
    }
    function update() { if (B) B.build(draw); else refresh(); }
    function draw(board, C) {
      function hid(fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false }); }
      var ok = function () { return !!calc(); }, g = function (k) { return function () { var r = calc(); return r ? k(r) : 0; }; };
      var O = hid(0, 0);
      var L2 = hid(function () { return st.p || (st.q ? 0 : 1); }, function () { return st.q; });
      board.create('line', [O, L2], { strokeColor: C.purple, highlightStrokeColor: C.purple, strokeWidth: 2, fixed: true, visible: ok });
      var U = board.create('point', [st.p, st.q], { name: 'u', size: 4, color: C.blue, label: { offset: [6, -14] } });
      var N = hid(function () { return -st.q; }, function () { return st.p; });
      var X = board.create('point', [st.x, st.y], { name: 'x', size: 6, color: C.purple, label: { offset: [10, 10] } });
      var T = board.create('point', [g(function (r) { return r.tx; }), g(function (r) { return r.ty; })], { name: 'T(x)', size: 5, color: C.green, fixed: true, label: { offset: [10, -10] } });
      var H = hid(g(function (r) { return r.c1 * st.p; }), g(function (r) { return r.c1 * st.q; }));
      LA.arrow(board, O, U, C.blue); LA.arrow(board, O, N, C.orange);
      board.create('text', [function () { return -st.q - 0.5; }, function () { return st.p + 0.3; }, 'n'], { color: C.orange, fixed: true });
      board.create('segment', [O, H], { strokeColor: C.blue, strokeWidth: 5, strokeOpacity: 0.45, fixed: true });
      board.create('segment', [H, X], { strokeColor: C.orange, strokeWidth: 3, dash: 2, fixed: true });
      board.create('segment', [H, T], { strokeColor: C.green, strokeWidth: 3, dash: 3, fixed: true });
      LA.arrow(board, O, X, C.purple, { strokeWidth: 2 }); LA.arrow(board, O, T, C.green, { strokeWidth: 2 });
      U.on('drag', function () { st.p = snap(U.X()); st.q = snap(U.Y()); U.setPosition(JXG.COORDS_BY_USER, [st.p, st.q]); board.update(); refresh(); });
      X.on('drag', function () { st.x = snap(X.X()); st.y = snap(X.Y()); X.setPosition(JXG.COORDS_BY_USER, [st.x, st.y]); board.update(); refresh(); });
      refresh();
    }
    update();
    el.__debug = function () { return st; };
  });
})();
