/* ch01_doi_don_vi.js — Máy đổi đơn vị: thước đôi (trên: đơn vị cũ, dưới: đơn vị mới) và phép nhân với phân số bằng 1. */
(function () {
  'use strict';
  /* hệ số: 1 đơn vị = k đơn vị SI gốc của nhóm */
  var NHOM = {
    luc: ['Lực', { N: 1, kN: 1000, MN: 1e6, lb: 4.448, kip: 4448 }, 'lb', 'kN', 2500],
    dai: ['Chiều dài', { m: 1, mm: 0.001, cm: 0.01, ft: 0.3048, 'in': 0.0254 }, 'ft', 'm', 18],
    khoi: ['Khối lượng', { kg: 1, 't': 1000, slug: 14.594 }, 'slug', 'kg', 5],
    ap: ['Áp suất, ứng suất', { Pa: 1, kPa: 1000, MPa: 1e6, psi: 6894.8 }, 'psi', 'kPa', 30]
  };
  function buoc(M) { var p = Math.pow(10, Math.floor(Math.log10(M / 5))), q = M / 5 / p; return (q > 5 ? 10 : q > 2 ? 5 : q > 1 ? 2 : 1) * p; }     // bước chia đẹp
  function sig(x, d) { return x ? +x.toPrecision(d) : 0; }
  GeoWidget.register('ch01_doi_don_vi', function (ui, el) {
    var st = { g: 'luc', tu: 'lb', sang: 'kN', v: 2500, M: 4000 }, B, P;
    function k() { return NHOM[st.g][1][st.tu] / NHOM[st.g][1][st.sang]; }
    ui.select({ label: 'Đại lượng', value: st.g, options: Object.keys(NHOM).map(function (q) { return [q, NHOM[q][0]]; }), onChange: function (g) { var q = NHOM[g]; st.g = g; st.tu = q[2]; st.sang = q[3]; st.v = q[4]; nap(); lai(); } });
    var inp = ui.number({ label: 'Giá trị', value: st.v, min: 0, max: 1e9, step: 'any', onChange: function (v) { st.v = v; lai(); } });
    var a = ui.select({ label: 'Từ đơn vị', value: '', options: [], onChange: function (x) { st.tu = x; lai(); } }), b = ui.select({ label: 'Sang đơn vị', value: '', options: [], onChange: function (x) { st.sang = x; lai(); } });
    ui.button(ui.row(), '⇅ Đổi ngược lại', function () { var t = st.tu, v = sig(st.v * k(), 6); st.tu = st.sang; st.sang = t; st.v = v; a.value = st.tu; b.value = st.sang; lai(); }, 'btn secondary');
    var out = ui.readout([['r', 'Kết quả (3 chữ số)'], ['d', 'Kết quả đầy đủ hơn'], ['k', 'Hệ số đổi']]);
    function nap() { [a, b].forEach(function (s, i) { s.innerHTML = ''; Object.keys(NHOM[st.g][1]).forEach(function (q) { var o = document.createElement('option'); o.value = o.textContent = q; s.appendChild(o); }); s.value = i ? st.sang : st.tu; }); }
    B = GeoWidget.board2d(ui, { bbox: [-0.9, 3.2, 11.1, -3.2], ratio: 0.5, hint: 'Kéo con trỏ dọc thước', aria: 'Thước đôi hai đơn vị' });
    P = CO.panel(ui);
    function so() {
      if (document.activeElement !== inp) inp.value = sig(st.v, 6);
      var r = st.v * k(), n = function (x, d) { return CO.n(sig(x, d), 9); }, u = function (s) { return '\\text{ ' + s + '}'; };
      out('r', CO.s(sig(r, 3), 9) + ' ' + st.sang); out('d', CO.s(sig(r, 6), 9) + ' ' + st.sang); out('k', '1 ' + st.tu + ' = ' + CO.s(sig(k(), 5), 9) + ' ' + st.sang);
      P('$$' + n(st.v, 6) + '\\ \\cancel{' + u(st.tu) + '} \\cdot \\frac{' + n(k(), 5) + u(st.sang) + '}{1\\ \\cancel{' + u(st.tu) + '}} \\approx ' + n(r, 3) + u(st.sang) + '$$');
    }
    function lai() { st.M = st.v > 0 ? st.v * 1.6 : 10; if (B) B.build(draw); so(); }
    function draw(board, C) {
      [[1, st.M, C.blue, st.tu], [-1, st.M * k(), C.green, st.sang]].forEach(function (q) {
        var s = q[0], M = q[1], h = buoc(M), L = [[[0, 0], [10, 0]]];
        for (var i = 0; i * h <= M * 1.0001; i++) { var x = 10 * i * h / M; L.push([[x, 0], [x, 0.45 * s]]); CO.text(board, [x, 0.85 * s], CO.s(sig(i * h, 6), 9), C.text, { fontSize: 13 }); for (var j = 1; j < 5; j++) { var z = x + 2 * j * h / M; if (z <= 10) L.push([[z, 0], [z, 0.22 * s]]); } }
        CO.draw(board, L, { color: q[2], width: 2 }); CO.text(board, [10.6, 0.45 * s], q[3], q[2], { cssStyle: 'font-weight:600', fontSize: 16 });
      });
      var p = board.create('point', [10 * st.v / st.M, 0], { name: '', size: 6, color: C.orange, withLabel: false }), X = function () { return p.X(); };
      p.on('drag', function () { var x = Math.max(0, Math.min(10, p.X())); p.setPosition(JXG.COORDS_BY_USER, [x, 0]); st.v = sig(x * st.M / 10, 3); board.update(); so(); });
      CO.draw(board, function () { return [[[X(), -1.5], [X(), 1.5]]]; }, { color: C.orange, dash: 2 });
      var kep = function (s) { return function () { return [Math.max(0.6, Math.min(9.4, X())), 2 * s]; }; };
      CO.text(board, kep(1), function () { return CO.s(sig(st.v, 6), 9) + ' ' + st.tu; }, C.blue, { fontSize: 17, cssStyle: 'font-weight:600' });
      CO.text(board, kep(-1), function () { return CO.s(sig(st.v * k(), 3), 9) + ' ' + st.sang; }, C.green, { fontSize: 17, cssStyle: 'font-weight:600' });
    }
    nap(); lai();
    el.__debug = function () { return st; };
  });
})();
