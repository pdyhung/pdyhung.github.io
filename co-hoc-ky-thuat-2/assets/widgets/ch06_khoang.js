/* ch06_khoang.js — Khối trên dốc nối đối trọng qua ròng rọc: bốn giới hạn và khoảng cân bằng. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch06_khoang', function (ui, el) {
    var dau = { th: 30, mu: 0.25, b: 0.5, H: 1.4, h: 1.4, W: 600, WA: 200 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('WA', 'Đối trọng W_A', 0, 1000, 1, 'N'); truot('W', 'Trọng lượng khối W', 100, 1000, 10, 'N'); truot('th', 'Góc dốc θ', 5, 60, 0.5, '°', 1); truot('mu', 'Hệ số ma sát tĩnh μs', 0, 1, 0.01, '', 2); truot('b', 'Đáy khối b', 0.3, 1.2, 0.05, 'm', 2); truot('H', 'Chiều cao khối H', 0.3, 1.6, 0.05, 'm', 2); truot('h', 'Độ cao buộc dây h (≤ H)', 0.1, 1.6, 0.05, 'm', 2);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['td', 'Trượt xuống khi W_A <'], ['ld', 'Lật xuống khi W_A <'], ['tu', 'Trượt lên khi W_A >'], ['lu', 'Lật lên khi W_A >'], ['kh', 'Khoảng cân bằng'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-2, 6.4, 9.4, -5], aria: 'Khối trên dốc nối đối trọng và trục số' }); P = CO.panel(ui);
    function R() {
      var h = Math.min(st.h, st.H), tx = st.W * Math.sin(st.th * D), ty = st.W * Math.cos(st.th * D), T = st.WA;
      var td = tx - st.mu * ty, tu = tx + st.mu * ty, ld = (tx * st.H / 2 - ty * st.b / 2) / h, lu = (tx * st.H / 2 + ty * st.b / 2) / h;
      var lo = Math.max(0, td, ld), hi = Math.min(tu, lu), tt = 0;
      if (T < lo - 0.5) tt = td >= ld ? 1 : 2; else if (T > hi + 0.5) tt = tu <= lu ? 3 : 4;
      return { h: h, td: td, tu: tu, ld: ld, lu: lu, lo: lo, hi: hi, tt: tt, F: tx - T, N: ty };
    }
    var TEN = ['Đứng yên', 'Khối trượt xuống', 'Khối lật xuống', 'Khối trượt lên', 'Khối lật lên'];
    function ve() {
      var r = R(), v = function (x) { return x > 0 ? CO.s(x, 1) + ' N' : 'không xảy ra'; };
      out('td', v(r.td)); out('ld', v(r.ld)); out('tu', v(r.tu)); out('lu', v(r.lu));
      out('kh', r.lo <= r.hi ? CO.s(r.lo, 1) + ' đến ' + CO.s(r.hi, 1) + ' N' : 'không có giá trị nào'); out('s', TEN[r.tt] + (st.h > st.H ? ' (h lấy bằng H)' : ''));
      P('$$W\\sin\\theta = ' + CO.n(st.W * Math.sin(st.th * D), 1) + ',\\; \\mu_sN = ' + CO.n(st.mu * r.N, 1) + '$$' + (r.tt === 0 ? '$$F_{ms} = |W\\sin\\theta - W_A| = ' + CO.n(Math.abs(r.F), 1) + '\\text{ N}$$' : ''));
      B && B.board.update();
    }
    function at(s, m) { var c = Math.cos(st.th * D), n = Math.sin(st.th * D); return [s * c - m * n, s * n + m * c]; }
    function draw(board, C) {
      var S = 1.4, top = function () { return at(4.6, 0); };
      var day = function () { return at(2.4 + st.b * S / 2, R().h * S); }, rr = function () { return at(6.1, R().h * S - 0.25); };
      CO.draw(board, function () { var t = top(); return [[[0, 0], [t[0], 0], t, [0, 0]]]; }, { color: C.muted, fill: C.muted, opacity: 0.1 });
      CO.draw(board, function () { var b = st.b * S / 2, H = st.H * S; return [[at(2.4 - b, 0), at(2.4 + b, 0), at(2.4 + b, H), at(2.4 - b, H), at(2.4 - b, 0)]]; }, { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, function () { var c = rr(); return CO.shape.pulley(c, 0.25).concat([[top(), c]]); }, { color: C.muted });
      CO.draw(board, function () { var c = rr(); return [[day(), at(6.1, R().h * S)], [[c[0] + 0.25, c[1]], [c[0] + 0.25, c[1] - 1.5]]]; }, { color: C.text });
      CO.draw(board, function () { var c = rr(); return CO.shape.rect([c[0] + 0.25, c[1] - 1.85], 0.7, 0.7); }, { color: C.text, fill: C.blue, opacity: 0.25 });
      CO.text(board, function () { var c = rr(); return [c[0] + 0.25, c[1] - 1.85]; }, 'A', C.text);
      CO.force(board, function () { return at(2.4, st.H * S / 2); }, function () { return [0, -st.W]; }, C.blue, { scale: 1.3 / 1000, label: '', off: 0.25 });
      CO.text(board, function () { var a = at(2.4, st.H * S / 2); return [a[0] + 0.75, a[1] - 0.35]; }, 'W', C.blue);
      CO.text(board, [0.6, 5.6], function () { return TEN[R().tt]; }, C.green, { fontSize: 17, anchorX: 'left' });
      var X = function (w) { return kep(w, 0, 1000) / 1000 * 7.2; };
      CO.draw(board, [[[0, -2], [7.6, -2]]], { color: C.muted });
      CO.draw(board, function () { var r = R(); return r.lo <= r.hi ? [[[X(r.lo), -2], [X(r.hi), -2]]] : []; }, { color: C.green, width: 8 });
      [0, 250, 500, 750, 1000].forEach(function (w) { CO.draw(board, [[[X(w), -2.1], [X(w), -1.9]]], { color: C.muted }); CO.text(board, [X(w), -2.5], String(w), C.muted, { fontSize: 12 }); });
      CO.text(board, [8.1, -2], 'N', C.muted);
      CO.force(board, function () { return [X(st.WA), -1.95]; }, [0, -1], C.blue, { scale: 0.7, into: true, label: 'W_A', off: 0.3 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
