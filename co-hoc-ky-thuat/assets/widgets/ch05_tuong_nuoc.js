/* ch05_tuong_nuoc.js — Áp lực nước lên tường đứng hoặc cửa van: kéo mực nước, xem biểu đồ áp suất, hợp lực, tâm áp lực, mômen. */
(function () {
  'use strict';
  var r1 = function (x) { return Math.round(x * 10) / 10; }, r2 = function (x) { return Math.round(x * 100) / 100; };
  var put = function (i, v) { if (document.activeElement !== i) { i.value = v; i.classList.remove('invalid'); } };
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var GN = 9.81, MAU = { tuong: { H: 2.4, w: 3, e: 0.5, a: 1.5 }, van: { H: 3, w: 1.2, e: 0.5, a: 1.5 } };
  GeoWidget.register('ch05_tuong_nuoc', function (ui, el) {
    var st = Object.assign({ k: 'tuong' }, MAU.tuong), B, I = {};
    var tinh = function () {
      var H = st.H, d1 = 0, d2 = H;
      if (st.k === 'van') { d1 = kep(H - st.e - st.a, 0, H); d2 = kep(H - st.e, 0, H); }
      var p1 = GN * d1, p2 = GN * d2, h = d2 - d1, F = (p1 + p2) / 2 * h * st.w, s = p1 + p2 > 0 ? h * (p1 + 2 * p2) / (3 * (p1 + p2)) : 0, sau = d1 + s, y = H - sau;
      return { d1: d1, d2: d2, p1: p1, p2: p2, F: F, sau: sau, y: y, tay: st.k === 'van' ? y - st.e : y };
    };
    var chon = ui.select({ label: 'Xét', value: st.k, options: [['tuong', 'Cả thành tường'], ['van', 'Cửa van']], onChange: function (v) { st = Object.assign({ k: v }, MAU[v]); lai(); } });
    var g = ui.group('Số liệu (m)');
    [['H', 'Chiều sâu nước H', 0, 4], ['w', 'Bề rộng w', 0.5, 6], ['e', 'Mép dưới cửa van cách đáy', 0, 3], ['a', 'Chiều cao cửa van', 0.5, 2.5]].forEach(function (c) {
      I[c[0]] = ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: 0.1, onChange: function (v) { st[c[0]] = kep(v, c[2], c[3]); lai(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({ k: st.k }, MAU[st.k]); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['p', 'Áp suất lớn nhất'], ['F', 'Áp lực F'], ['s', 'Tâm áp lực sâu'], ['t', 'Tay đòn'], ['M', 'Mômen']]);
    B = GeoWidget.board2d(ui, { bbox: [-5.6, 4.9, 2.6, -1.9], aria: 'Áp lực nước lên tường' });
    var P = CO.panel(ui), K = 2.6 / (GN * 4);
    function so() {
      var t = tinh(), van = st.k === 'van';
      ['H', 'w', 'e', 'a'].forEach(function (k) { put(I[k], r2(st[k])); });
      I.e.disabled = I.a.disabled = !van;
      out('p', CO.s(t.p2) + ' kPa'); out('F', CO.s(t.F) + ' kN'); out('s', t.F > 0 ? CO.s(t.sau) + ' m' : '—'); out('t', t.F > 0 ? CO.s(t.tay) + ' m (' + (van ? 'so với mép dưới van' : 'so với chân A') + ')' : '—'); out('M', t.F > 0 ? CO.s(t.F * t.tay) + ' kN·m' : '0');
      P('$$F = \\dfrac{p_1 + p_2}{2}\\,(d_2 - d_1)\\,w$$$$= \\dfrac{' + CO.n(t.p1) + ' + ' + CO.n(t.p2) + '}{2}\\cdot ' + CO.n(t.d2 - t.d1) + '\\cdot ' + CO.n(st.w) + ' = ' + CO.n(t.F) + '\\text{ kN}$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      var Y = function (d) { return st.H - d; };
      CO.draw(board, function () { return st.H > 0 ? [[[-5.2, 0], [0, 0], [0, st.H], [-5.2, st.H], [-5.2, 0]]] : []; }, { color: C.blue, width: 1, fill: C.blue, opacity: 0.1 });
      CO.draw(board, CO.shape.rect([0.25, 2.15], 0.5, 4.3), { color: C.text, fill: C.muted, opacity: 0.35 });
      CO.draw(board, CO.shape.ground(-5.4, 1.4, 0, 0.18), { color: C.muted, width: 1.4 });
      CO.draw(board, function () { var t = tinh(); if (!(t.F > 0)) return []; var l = [[[0, Y(t.d1)], [-K * t.p1, Y(t.d1)], [-K * t.p2, Y(t.d2)], [0, Y(t.d2)]]]; for (var i = 0; i <= 6; i++) { var d = t.d1 + (t.d2 - t.d1) * i / 6, x = -K * GN * d; if (x < -0.15) { l.push([[x, Y(d)], [0, Y(d)]]); l.push(CO.shape.head([0, Y(d)], [1, 0], 0.18)[0]); } } return l; }, { color: C.blue, width: 1.8 });
      CO.draw(board, function () { return st.k === 'van' ? [[[0.03, st.e], [0.03, st.e + st.a]]] : []; }, { color: C.orange, width: 8 });
      CO.force(board, function () { return [0, tinh().y]; }, function () { return tinh().F > 0 ? [2.2, 0] : [0, 0]; }, C.green, { into: true, width: 5 });
      CO.text(board, function () { return [-3.3, tinh().y + 0.05]; }, function () { var t = tinh(); return t.F > 0 ? 'F = ' + CO.s(t.F, 1) + ' kN' : ''; }, C.green, { fontSize: 15 });
      CO.text(board, function () { return [1.0, tinh().y]; }, function () { var t = tinh(); return t.F > 0 ? CO.s(t.y) + ' m' : ''; }, C.muted, { anchorX: 'left' });
      CO.draw(board, function () { var t = tinh(); return t.F > 0 && t.y > 0.25 ? CO.shape.dim([0.8, 0], [0.8, t.y], -0.001, 0.16) : []; }, { color: C.muted, width: 1.3 });
      CO.text(board, [0.25, -0.4], 'A', C.text, { fontSize: 15 });
      var p = board.create('point', [-4.4, st.H], { name: '', size: 7, color: C.blue, fillOpacity: 0.6, withLabel: false });
      p.on('drag', function () { st.H = kep(r1(p.Y()), 0, 4); p.setPosition(JXG.COORDS_BY_USER, [-4.4, st.H]); board.update(); so(); });
      CO.text(board, function () { return [-4.4, st.H + 0.32]; }, 'mặt nước', C.blue, { fontSize: 13 });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
