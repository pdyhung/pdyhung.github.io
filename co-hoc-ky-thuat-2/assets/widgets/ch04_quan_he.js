/* ch04_quan_he.js — Hai mặt cắt x1, x2: diện tích tải ↔ ΔV, diện tích V ↔ ΔM. Dầm gối đơn 6 m. */
(function () {
  'use strict';
  var L = 6;
  GeoWidget.register('ch04_quan_he', function (ui, el) {
    var dau = { q: 4, P: 0, M0: 0, x1: 0, x2: 2.25 }, st = Object.assign({}, dau), sl = {}, S, m, B, kq = {};
    function s(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 2, unit: dv, onInput: function (v) { st[k] = v; if (k === 'x1' && st.x2 < v) { st.x2 = v; sl.x2.set(v); } if (k === 'x2' && st.x1 > v) { st.x1 = v; sl.x1.set(v); } ve(); } }); }
    s('x1', 'Mặt cắt x₁', 0, 6, 0.05, 'm'); s('x2', 'Mặt cắt x₂', 0, 6, 0.05, 'm'); s('q', 'Tải đều q trên [0; 3] m', 0, 8, 0.5, 'kN/m'); s('P', 'Lực P tại x = 4 m', 0, 20, 1, 'kN'); s('M0', 'Ngẫu lực tại x = 5 m (dương: ngược kim)', -20, 20, 1, 'kN·m');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); S.api && S.api.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['V', 'V₁ ; V₂'], ['dV', 'V₂ − V₁'], ['M', 'M₁ ; M₂'], ['A', 'Diện tích dưới V từ x₁ đến x₂'], ['dM', 'M₂ − M₁']]);
    function tinh() { m = { L: L, A: 0, B: L, q: [[0, 3, st.q, st.q]], P: [[4, st.P]], M0: [[5, st.M0]] }; B = KC.beam(m); }
    tinh();
    var at = function (x) { return x >= L ? -1 : 1; };
    var lay = function () { return { m: m, B: B, x: null, giua: [st.x1, st.x2] }; };
    S = CH04.stack(ui, lay, { them: function (board, C, X) {
      CO.draw(board, function () { var a = Math.min(st.x1, 3), b = Math.min(st.x2, 3); if (b - a < 1e-6 || !st.q) return []; return [[[X(a), 0.09], [X(a), 0.84], [X(b), 0.84], [X(b), 0.09], [X(a), 0.09]]]; }, { color: C.blue, fill: C.blue, opacity: 0.35 });
      [['x1', '1'], ['x2', '2']].forEach(function (d) {
        CO.draw(board, function () { return [[[X(st[d[0]]), -1.2], [X(st[d[0]]), -8.7]]]; }, { color: C.red, width: 1.5, dash: 3 });
        var p = board.create('point', [X(st[d[0]]), -1.15], { name: '', size: 7, color: C.red, fillOpacity: 0.5, withLabel: false });
        CO.text(board, function () { return [X(st[d[0]]) + (d[1] === '1' ? -0.7 : 0.7), -1.25]; }, 'x_' + d[1], C.red);
        p.on('drag', function () { var v = +CH04.clamp(p.X() * L / 10, 0, L).toFixed(2); v = d[0] === 'x1' ? Math.min(v, st.x2) : Math.max(v, st.x1); st[d[0]] = v; sl[d[0]].set(v); p.setPosition(JXG.COORDS_BY_USER, [X(v), -1.15]); ve(); });
        board.on('update', function () { if (Math.abs(p.X() - X(st[d[0]])) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, [X(st[d[0]]), -1.15]); });
      });
    } });
    var pan = CO.panel(ui);
    var t = function (v) { return CO.s(Math.abs(v) < 5e-3 ? 0 : v, 2); };
    function ve() {
      tinh();
      var a = st.x1, b = st.x2, V1 = B.V(a, at(a)), V2 = B.V(b, at(b)), M1 = B.M(a, at(a)), M2 = B.M(b, at(b)), A = 0;
      var xs = [a, b].concat(B.xs.filter(function (x) { return x > a && x < b; })).sort(function (p, q) { return p - q; });
      for (var i = 0; i < xs.length - 1; i++) { var u = xs[i], v = xs[i + 1]; if (v - u > 1e-9) A += (v - u) / 6 * (B.V(u, 1) + 4 * B.V((u + v) / 2) + B.V(v, -1)); }
      var tai = st.q * Math.max(0, Math.min(b, 3) - Math.min(a, 3)), nhayP = st.P && a < 4 && (b > 4 || (b === 4)) ? st.P : 0, nhayM = st.M0 && a < 5 && b >= 5 ? -st.M0 : 0;
      kq = { V1: V1, V2: V2, M1: M1, M2: M2, A: A, tai: tai };
      out('V', t(V1) + ' ; ' + t(V2) + ' kN'); out('dV', t(V2 - V1) + ' kN'); out('M', t(M1) + ' ; ' + t(M2) + ' kN·m'); out('A', t(A) + ' kN·m'); out('dM', t(M2 - M1) + ' kN·m');
      pan('$$V_2 - V_1 = -(\\text{diện tích tải})' + (nhayP ? ' - P' : '') + ' = -' + CO.n(tai, 2) + (nhayP ? ' - ' + CO.n(nhayP, 0) : '') + '$$$$M_2 - M_1 = \\int V\\,dx' + (nhayM ? '\\; + \\text{bước nhảy}' : '') + ' = ' + CO.n(A, 2) + (nhayM ? ' + ' + CO.p(nhayM, 0) : '') + '$$');
      S.update();
    }
    ve();
    el.__debug = function () { return Object.assign({}, st, kq); };
  });
})();
