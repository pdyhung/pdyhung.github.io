/* ch07_b4.js — Khối lập phương chịu σx, σy, σz: kéo đầu mũi tên hoặc gõ số → ba biến dạng dài, biến dạng thể tích. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch07_b4', function (ui, el) {
    var dau = { x: 80, y: -40, z: 0, E: 70, nu: 0.33 }, st = Object.assign({}, dau), sl = {}, B, tay = [], P;
    function so(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('x', 'σx (+ kéo, − nén)', -100, 100, 5, 'MPa'); so('y', 'σy', -100, 100, 5, 'MPa'); so('z', 'σz', -100, 100, 5, 'MPa'); so('E', 'Môđun E', 10, 210, 1, 'GPa'); so('nu', 'Hệ số Poisson ν', 0, 0.5, 0.01, '', 2);
    var row = ui.row();
    function dat(o) { Object.keys(o).forEach(function (k) { st[k] = Math.max(-100, Math.min(100, o[k])); sl[k].set(st[k]); }); dong(); ve(); }
    ui.button(row, 'Kéo một phương', function () { dat({ x: 80, y: 0, z: 0 }); }, 'chip');
    ui.button(row, 'Thủy tĩnh', function () { dat({ x: -60, y: -60, z: -60 }); }, 'chip');
    ui.button(row, 'Biến dạng phẳng (εz = 0)', function () { dat({ z: Math.round(st.nu * (st.x + st.y)) }); }, 'chip');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['ex', 'εx (µε)'], ['ey', 'εy (µε)'], ['ez', 'εz (µε)'], ['ev', 'Thể tích εv (µε)'], ['G', 'G (GPa)']]);
    B = GeoWidget.board2d(ui, { bbox: CH07.fit(ui, [-5.4, 4.8, 5.4, -4.4], 9.2 / 10.8, 560), ratio: 9.2 / 10.8, maxH: 560, aria: 'Khối lập phương chịu ứng suất pháp theo ba phương', hint: 'Kéo ba chấm ở đầu mũi tên để đổi σ' });
    P = CO.panel(ui);
    var A = 1.5, U = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], K = ['x', 'y', 'z'];
    function pr(p) { return [p[0] - 0.55 * p[2], p[1] - 0.42 * p[2]]; }
    function tinh() { return VL.hooke(st.E * 1000, st.nu, { x: st.x, y: st.y, z: st.z }); }
    function he() { var e = tinh(), m = Math.max(Math.abs(e.x), Math.abs(e.y), Math.abs(e.z)); return m > 1e-12 ? [1 + 0.16 * e.x / m, 1 + 0.16 * e.y / m, 1 + 0.16 * e.z / m] : [1, 1, 1]; }
    function dinh(h, i, j, k) { return pr([i * A * h[0], j * A * h[1], k * A * h[2]]); }
    function mat(h) {
      var q = function (i, j, k) { return dinh(h, i, j, k); };
      return [[q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1), q(-1, -1, 1)], [q(1, -1, 1), q(1, -1, -1), q(1, 1, -1), q(1, 1, 1), q(1, -1, 1)], [q(-1, 1, 1), q(1, 1, 1), q(1, 1, -1), q(-1, 1, -1), q(-1, 1, 1)]];
    }
    function goc(i) { return i === 2 ? 1.5 : 1.3; }
    function tam(i) { var h = he(), p = [0, 0, 0]; p[i] = A * h[i]; return p; }
    function diem(i, d) { var p = tam(i); p[i] += d; return pr(p); }
    function muc(i) { return goc(i) + st[K[i]] / 120; }
    function dong() { tay.forEach(function (t, i) { t.moveTo(diem(i, muc(i))); }); }
    function ve() {
      var e = tinh();
      out('ex', CO.s(e.x * 1e6, 1)); out('ey', CO.s(e.y * 1e6, 1)); out('ez', CO.s(e.z * 1e6, 1)); out('ev', CO.s((e.x + e.y + e.z) * 1e6, 1)); out('G', CO.s(VL.G(st.E, st.nu), 1));
      P('$$\\varepsilon_x = \\dfrac{\\sigma_x - \\nu(\\sigma_y+\\sigma_z)}{E} = ' + CO.n(e.x * 1e6, 1) + '\\,\\mu\\varepsilon$$$$\\varepsilon_v = \\dfrac{1-2\\nu}{E}(\\sigma_x+\\sigma_y+\\sigma_z) = ' + CO.n((e.x + e.y + e.z) * 1e6, 1) + '\\,\\mu\\varepsilon$$');
      dong(); B && B.board && B.board.update();
    }
    function draw(board, C) {
      tay = [];
      CO.draw(board, function () { return mat([1, 1, 1]); }, { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { return mat(he()); }, { color: C.text, width: 2, fill: C.fillBlue, opacity: 0.35 });
      var mau = [C.blue, C.blue, C.blue];
      [0, 1, 2].forEach(function (i) {
        var mui = function (sg) {
          return function () {
            var s = st[K[i]]; if (!s) return [];
            var d = muc(i), p = tam(i).map(function (v) { return v * sg; }), q = p.slice(); q[i] += sg * d;
            var a = pr(p), b = pr(q), from = s > 0 ? a : b, to = s > 0 ? b : a;
            return [[from, to]].concat(CO.shape.head(to, CO.sub(to, from), 0.3));
          };
        };
        CO.draw(board, mui(1), { color: mau[i], width: 3 });
        CO.draw(board, mui(-1), { color: mau[i], width: 3, dash: i === 2 ? 2 : 0 });
        CO.text(board, function () { var q = diem(i, muc(i) + 0.42); return i === 1 ? [q[0] + 0.5, q[1] - 0.1] : i === 0 ? [q[0], q[1] + 0.35] : [q[0] - 0.1, q[1]]; }, 'σ' + K[i], C.blue, { fontSize: 15 });
        var t = board.create('point', diem(i, muc(i)), { name: '', size: 5, color: C.red });
        t.on('drag', function () {
          var o = pr(tam(i)), v = pr(U[i]), d = ((t.X() - o[0]) * v[0] + (t.Y() - o[1]) * v[1]) / (v[0] * v[0] + v[1] * v[1]);
          st[K[i]] = Math.max(-100, Math.min(100, Math.round((d - goc(i)) * 120 / 5) * 5)); sl[K[i]].set(st[K[i]]); ve();
        });
        tay.push(t);
      });
      CO.text(board, [-4.9, 4.4], 'nét đứt: ban đầu · nét liền: biến dạng (phóng đại)', C.muted, { fontSize: 13, anchorX: 'left' });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
