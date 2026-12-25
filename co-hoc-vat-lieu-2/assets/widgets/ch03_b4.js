/* ch03_b4.js — Chia mặt cắt thành n vành: cộng ρ τ dA, hội tụ về T. */
(function () {
  'use strict';
  GeoWidget.register('ch03_b4', function (ui, el) {
    var dau = { T: 2, D: 60, n: 6 }, st = Object.assign({}, dau), B, sl = {};
    [['T', 'Mômen xoắn T', 0.1, 10, 0.1, 1, 'kN·m'], ['D', 'Đường kính D', 20, 150, 1, 0, 'mm'], ['n', 'Số vành n', 1, 40, 1, 0, '']].forEach(function (q) {
      sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[5], unit: q[6], onInput: function (v) { st[q[0]] = v; ve(); } });
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); for (var k in sl) sl[k].set(st[k]); ve(); }, 'btn secondary');
    var out = ui.readout([['J', 'J'], ['tm', 'τ max = T·r/J'], ['ng', 'Vành ngoài cùng góp'], ['tr', 'Vành trong cùng góp'], ['S', 'Tổng Σ ρ·τ·ΔA'], ['e', 'Sai lệch so với T']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-3.6, 3.7, 9.6, -4.5], 0.62, 480), ratio: 0.62, maxH: 480, aria: 'Mặt cắt chia vành và cột mômen mỗi vành', hint: 'Đổi T, D và số vành ở bảng bên' });
    var fm = function (v, d) { return CO.s(v, d); };
    function V() {
      var R = st.D / 2, J = XO.J(st.D), T = st.T * 1e6, tm = T * R / J, d = R / st.n, L = [];
      for (var i = 0; i < st.n; i++) { var r = (i + 0.5) * d; L.push(r * (tm * r / R) * 2 * Math.PI * r * d); }
      return { J: J, tm: tm, L: L, S: L.reduce(function (a, b) { return a + b; }, 0) };
    }
    function ve() {
      var v = V(), T = st.T * 1e6;
      out('J', fm(v.J / 1e6, 3) + ' ×10⁶ mm⁴');
      out('tm', fm(v.tm, 1) + ' MPa');
      out('ng', fm(v.L[v.L.length - 1] / 1e3, 2) + ' N·m');
      out('tr', fm(v.L[0] / 1e3, 2) + ' N·m');
      out('S', fm(v.S / 1e6, 4) + ' kN·m');
      out('e', fm((T - v.S) / T * 100, 2) + ' %');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var R = 2.8;
      var vanh = function (le) { return function () { var L = [], i; for (i = 0; i < st.n; i++) if (i % 2 === le) { var a = R * i / st.n, b = R * (i + 1) / st.n; L.push(CO.shape.circle([0, 0], b)[0].concat(CO.shape.circle([0, 0], a)[0].slice().reverse())); } return L; }; };
      CO.draw(board, vanh(0), { color: 'none', fill: C.orange, opacity: 0.45 });
      CO.draw(board, vanh(1), { color: 'none', fill: C.orange, opacity: 0.16 });
      CO.draw(board, function () { var L = [], i; for (i = 1; i < st.n; i++) L.push(CO.shape.circle([0, 0], R * i / st.n)[0]); return L; }, { color: C.orange, width: 0.8 });
      CO.draw(board, [CO.shape.circle([0, 0], R)[0]], { color: C.text, width: 2 });
      CO.draw(board, function () { var L = [], a; for (a = 0; a < 360; a += 90) L = L.concat(XO.shape.tt([0, 0], R, R, a, 1, 0.8), XO.shape.tt([0, 0], R, R / 2, a, 0.5, 0.8)); return L; }, { color: C.red, width: 2 });
      var x0 = 4.2, W = 4.6, y0 = -2.8, H = 5.4;
      CO.draw(board, [[[x0, y0], [x0 + W + 0.3, y0]], [[x0, y0], [x0, y0 + H + 0.3]]], { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var v = V(), m = v.L[v.L.length - 1] || 1, L = [], w = W / st.n; v.L.forEach(function (q, i) { var h = H * q / m, a = x0 + i * w + 0.1 * w, b = x0 + (i + 1) * w - 0.1 * w; L.push([[a, y0], [a, y0 + h], [b, y0 + h], [b, y0], [a, y0]]); }); return L; }, { color: C.orange, width: 1, fill: C.orange, opacity: 0.55 });
      CO.text(board, [x0 + W / 2, y0 - 0.55], 'vành (trong → ngoài)', C.muted, { fontSize: 13 });
      CO.text(board, [x0 + 0.15, y0 + H + 0.65], 'mômen mỗi vành ΔT', C.orange, { fontSize: 13, anchorX: 'left' });
      CO.text(board, [0, -3.35], function () { return 'n = ' + st.n + ' vành'; }, C.text, { fontSize: 14 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
