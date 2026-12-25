// Chương 1 bài 5: phân tố xoay trên vỏ bình và vòng tròn Mohr (kể cả vòng qua σ3 = 0).
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch01_b5', function (ui, el) {
    var dau = { p: 1.6, D: 1000, t: 10, th: 30, kieu: 'tru', ba: false }, st = Object.assign({}, dau), B, tay, sl = {};
    var chon = ui.select({ label: 'Loại vỏ', value: st.kieu, options: [['tru', 'Bình trụ bịt đầu'], ['cau', 'Bình cầu'], ['ho', 'Ống hở hai đầu']], onChange: function (v) { st.kieu = v; ve(); } });
    var them = function (k, label, a, b, step, dec, unit) { sl[k] = ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; ve(); } }); };
    them('p', 'Áp suất dư p', 0.1, 5, 0.1, 1, 'MPa'); them('D', 'Đường kính D', 200, 5000, 50, 0, 'mm'); them('t', 'Chiều dày t', 2, 50, 0.5, 1, 'mm'); them('th', 'Góc xoay phân tố θ', -90, 90, 1, 0, '°');
    var cb = ui.checkbox('Vẽ các vòng tròn kể cả σ3 = 0', st.ba, function (v) { st.ba = v; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); chon.value = st.kieu; cb.checked = false; B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'σ_x (dọc) ; σ_y (vòng)'], ['n', 'Trên mặt n: σ ; τ'], ['v', 'Mặt vuông góc: σ'], ['C', 'Tâm C ; bán kính R'], ['tp', 'τ lớn nhất trong mặt vỏ'], ['ta', 'τ lớn nhất tuyệt đối']]);
    function S() { if (st.kieu === 'cau') { var c = XO.binhCau(st.p, st.D, st.t).s; return { x: c, y: c, xy: 0 }; } var s = XO.phanToBinh(st.p, st.D, st.t); if (st.kieu === 'ho') s.x = 0; return s; }
    var f = function (x) { return CO.s(Math.abs(x) < 0.005 ? 0 : x, 2); };
    function ve() {
      var s = S(), r = VL.rot(s, st.th), p = VL.chinh(s);
      out('s', f(s.x) + ' ; ' + f(s.y) + ' MPa'); out('n', f(r.x) + ' ; ' + f(r.xy) + ' MPa'); out('v', f(r.y) + ' MPa'); out('C', f(p.C) + ' ; ' + f(p.R) + ' MPa'); out('tp', f(p.R) + ' MPa'); out('ta', f(p.tabs) + ' MPa');
      if (tay) { tay.setPositionDirectly(JXG.COORDS_BY_USER, N()); B.board.update(); }
    }
    var x0 = -3.0, cy = -2.0, W = 6, k = function () { return W / VL.chinh(S()).s1; }, X = function (v) { return x0 + k() * v; }, c = [0, 4.6];
    var N = function () { var r = VL.rot(S(), st.th); return [X(r.x), cy - k() * r.xy]; };
    function draw(board, C) {
      var tru = function () { return st.kieu !== 'cau'; };
      CO.draw(board, function () { return st.kieu === 'tru' ? XO.shape.capsule(c, 6.4, 2.1) : st.kieu === 'ho' ? [[[-5.3, 6.7], [5.3, 6.7], [5.3, 2.5], [-5.3, 2.5], [-5.3, 6.7]]] : CO.shape.circle(c, 2.1); }, { color: C.text, width: 2, fill: C.purple, opacity: 0.08 });
      CO.draw(board, [[[-4.9, 4.6], [4.9, 4.6]]], { color: C.muted, width: 1, dash: 2 }); CO.text(board, [4.95, 4.25], 'x', C.muted, { fontSize: 13 });
      var G = function () { return VL.shape.phanTo(c, 0.62, st.th, S(), { k: 0.95 / Math.max(1e-6, VL.chinh(S()).s1) }); };
      CO.draw(board, function () { return G().box; }, { color: C.text, width: 2, fill: C.orange, opacity: 0.3 }); CO.draw(board, function () { return G().sig; }, { color: C.blue, width: 2.8 }); CO.draw(board, function () { return G().tau; }, { color: C.orange, width: 2.6 });
      CO.draw(board, function () { var g = G(); return [[g.P(0.62, -0.62), g.P(0.62, 0.62)]]; }, { color: C.red, width: 4 });
      CO.text(board, function () { return G().P(0.3, 0); }, 'n', C.red, { fontSize: 13 }); CO.text(board, [-2.95, 3.3], function () { return 'θ = ' + CO.s(st.th, 0) + '°'; }, C.red, { fontSize: 15, visible: tru }); CO.text(board, [-3.4, 3.3], function () { return 'θ = ' + CO.s(st.th, 0) + '°'; }, C.red, { fontSize: 15, visible: function () { return !tru(); } });
      CO.draw(board, [[[-3.8, cy], [4.7, cy]]].concat(CO.shape.head([4.7, cy], [1, 0], 0.25), [[[x0, cy + 3.2], [x0, cy - 3.3]]], CO.shape.head([x0, cy - 3.3], [0, -1], 0.25)), { color: C.muted, width: 1.4 }); CO.text(board, [5.0, cy], 'σ', C.muted, { fontSize: 15 }); CO.text(board, [x0 - 0.35, cy - 3.2], 'τ', C.muted, { fontSize: 15 });
      CO.draw(board, function () { if (!st.ba) return []; var p = VL.chinh(S()), L = CO.shape.circle([X(p.s1 / 2), cy], k() * p.s1 / 2); return p.s2 > 1e-6 && p.R > 1e-6 ? L.concat(CO.shape.circle([X(p.s2 / 2), cy], k() * p.s2 / 2)) : L; }, { color: C.purple, width: 2, dash: 2 });
      CO.text(board, function () { return [X(VL.chinh(S()).s1 / 2), cy + W / 2 + 0.35]; }, function () { return 'τ tuyệt đối = ' + CO.s(VL.chinh(S()).tabs, 1); }, C.purple, { fontSize: 14, visible: function () { return st.ba; } });
      CO.draw(board, function () { var p = VL.chinh(S()); return p.R > 1e-9 ? CO.shape.circle([X(p.C), cy], k() * p.R) : []; }, { color: C.blue, width: 2.8, fill: C.blue, opacity: 0.08 });
      board.create('point', [function () { return X(VL.chinh(S()).C); }, cy], { size: 3, color: C.text, name: '', fixed: true, highlight: false });
      CO.draw(board, function () { var p = VL.chinh(S()), q = [X(p.C), cy], r = Math.min(0.55, 0.45 * k() * p.R); return p.R < 1e-9 ? [] : [[q, N()]].concat(Math.abs(st.th) > 1 ? CO.shape.arc(q, r, 180, 180 + 2 * st.th) : []); }, { color: C.red, width: 2.2 });
      CO.text(board, function () { return [X(S().x) - 0.15, cy + 0.38]; }, function () { return CO.s(S().x, 1); }, C.blue, { fontSize: 13, anchorX: 'right', visible: tru }); CO.text(board, function () { return [X(S().y) + 0.12, cy + 0.38]; }, function () { return CO.s(S().y, 1); }, C.green, { fontSize: 13, anchorX: 'left' });
      tay = board.create('point', N(), { name: '', size: 6, color: C.red, showInfobox: false });
      CO.text(board, function () { var q = N(), p = VL.chinh(S()), dx = q[0] - X(p.C), dy = q[1] - cy, l = Math.hypot(dx, dy); return l < 1e-6 ? [q[0] - 0.05, q[1] - 0.5] : [q[0] + 0.45 * dx / l, q[1] + 0.45 * dy / l]; }, 'N', C.red, { fontSize: 15 });
      tay.on('drag', function () { var p = VL.chinh(S()); if (p.R > 1e-9) { st.th = Math.round(VL.chuan((Math.atan2(tay.Y() - cy, tay.X() - X(p.C)) / D - 180) / 2)); sl.th.set(st.th); } ve(); });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5.8, 7.1, 5.8, -6.7], 1.08, 660), ratio: 1.08, maxH: 660, aria: 'Phân tố trên vỏ bình và vòng tròn Mohr', hint: 'Kéo điểm N trên vòng tròn' });
    if (B) B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
