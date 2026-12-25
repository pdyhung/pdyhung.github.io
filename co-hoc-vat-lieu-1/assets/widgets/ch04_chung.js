/* ch04_chung.js — Phần vẽ dùng chung cho các widget chương 4 (nạp sau 'co', 'vl'). */
(function () {
  'use strict';
  var D = Math.PI / 180, W = window.CH04 = {};
  W.s = function (x, d) { return CO.s(Math.abs(x) < 0.05 ? 0 : x, d == null ? 1 : d); };
  W.kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  W.chuan = function (a) { while (a > 90) a -= 180; while (a <= -90) a += 180; return a; };
  /* Ba ô trượt σx, σy, τxy. st: {x, y, xy}. Trả về hàm set() đồng bộ lại ô số. */
  W.truotUS = function (ui, st, on) {
    var sl = {};
    [['x', 'σ_x'], ['y', 'σ_y'], ['xy', 'τ_xy']].forEach(function (k) {
      sl[k[0]] = ui.slider({ label: k[1], min: -120, max: 120, step: 1, value: st[k[0]], decimals: 0, unit: 'MPa', onInput: function (v) { st[k[0]] = v; on(); } });
    });
    return function () { Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); };
  };
  /* Khối phân tố tâm c, cạnh 2a, xoay th(); s(): ứng suất trên hệ x, y. Nhãn là giá trị trên mặt x' và y'. */
  W.phanTo = function (board, C, c, a, th, s, o) {
    o = o || {};
    var G = function () { return VL.shape.phanTo(c, a, th(), s(), { L: a * 0.8 }); };
    CO.draw(board, function () { return G().box; }, { color: C.text, fill: C.muted, opacity: 0.12 });
    CO.draw(board, function () { return G().sig; }, { color: C.blue, width: 2.8 });
    CO.draw(board, function () { return G().tau; }, { color: C.orange, width: 2.8 });
    if (o.nhan === false) return G;
    var z = function (v) { return Math.abs(v) < 0.05; };
    var dat = function (u, v) { return function () { return G().P(u * a, v * a); }; };
    CO.text(board, dat(2.3, 0), function () { var v = G().r.x; return z(v) ? '' : W.s(Math.abs(v)); }, C.blue, { fontSize: 14 });
    CO.text(board, dat(0, 2.25), function () { var v = G().r.y; return z(v) ? '' : W.s(Math.abs(v)); }, C.blue, { fontSize: 14 });
    CO.text(board, function () { var g = G().r.xy > 0 ? 1 : -1; return G().P(1.3 * a, g * 1.3 * a); }, function () { var v = G().r.xy; return z(v) ? '' : W.s(Math.abs(v)); }, C.orange, { fontSize: 14 });
    return G;
  };
  /* Đồ thị σx'(θ) và τx'y'(θ), θ ∈ [−90; 90], trong khung box = [x0, x1, y giữa, nửa cao]. */
  W.doThi = function (board, C, box, s, o) {
    o = o || {};
    var x0 = box[0], x1 = box[1], ym = box[2], h = box[3];
    var M = function () { var p = VL.chinh(s()); return Math.max(1, Math.abs(p.s1), Math.abs(p.s2), p.R); };
    var X = function (t) { return x0 + (t + 90) / 180 * (x1 - x0); }, Y = function (v) { return ym + v / M() * h; };
    var cong = function (k) { return function () { var L = [], t; for (t = -90; t <= 90; t += 2) L.push([X(t), Y(VL.rot(s(), t)[k])]); return [L]; }; };
    CO.draw(board, [[[x0, ym], [x1 + 0.2, ym]], [[x0, ym - h - 0.2], [x0, ym + h + 0.2]]], { color: C.muted, width: 1.4 });
    [-45, 0, 45, 90].forEach(function (t) {
      CO.draw(board, [[[X(t), ym - 0.1], [X(t), ym + 0.1]]], { color: C.muted, width: 1.2 });
    });
    [-90, -45, 0, 45, 90].forEach(function (t) { CO.text(board, [X(t), ym - h - 0.45], (t < 0 ? '−' : '') + Math.abs(t) + '°', C.muted, { fontSize: 12 }); });
    CO.draw(board, cong('x'), { color: C.blue, width: 2.6 });
    CO.draw(board, cong('xy'), { color: C.orange, width: 2.6 });
    CO.text(board, [x0 + 0.2, ym + h + 0.45], 'σ', C.blue, { fontSize: 15 });
    CO.text(board, [x0 + 0.7, ym + h + 0.45], 'τ', C.orange, { fontSize: 15 });
    CO.text(board, [x1 + 0.45, ym], 'θ', C.muted, { fontSize: 14 });
    if (o.th) {
      CO.draw(board, function () { var x = X(o.th()); return [[[x, ym - h - 0.15], [x, ym + h + 0.15]]]; }, { color: C.red, width: 1.6, dash: 2 });
      [['x', C.blue], ['xy', C.orange]].forEach(function (k) {
        board.create('point', [function () { return X(o.th()); }, function () { return Y(VL.rot(s(), o.th())[k[0]]); }], { size: 3, color: k[1], name: '', fixed: true, highlight: false });
      });
    }
    return { X: X, Y: Y, th: function (x) { return (x - x0) / (x1 - x0) * 180 - 90; } };
  };
  /* Tay nắm tròn quay quanh c, bán kính r: kéo để đổi góc. get(): góc (độ); set(góc). */
  W.tayNam = function (board, C, c, r, get, set) {
    var pos = function () { var t = get() * D; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; };
    var p = board.create('point', pos(), { size: 5, color: C.green, name: '', showInfobox: false });
    p.on('drag', function () { set(Math.round(W.chuan(Math.atan2(p.Y() - c[1], p.X() - c[0]) / D) * 2) / 2); });
    return { dong: function () { var q = pos(); p.setPositionDirectly(JXG.COORDS_BY_USER, q); } };
  };
})();
