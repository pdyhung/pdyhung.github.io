/* ch05_chung.js — Phần vẽ dùng chung cho các widget chương 5 (nạp sau 'co', 'vl'). */
(function () {
  'use strict';
  var D = Math.PI / 180, W = window.CH05 = {};
  W.s = function (x, d) { return CO.s(Math.abs(x) < 0.05 ? 0 : x, d == null ? 1 : d); };
  W.kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  W.chuan = function (a) { while (a > 90) a -= 180; while (a <= -90) a += 180; return a; };
  /* Ba ô trượt σx, σy, τxy. st: {x, y, xy}. Trả về hàm đồng bộ lại ô số. */
  W.truot = function (ui, st, on) {
    var sl = {};
    [['x', 'σ_x', 100], ['y', 'σ_y', 100], ['xy', 'τ_xy', 60]].forEach(function (k) {
      sl[k[0]] = ui.slider({ label: k[1], min: -k[2], max: k[2], step: 1, value: st[k[0]], decimals: 0, unit: 'MPa', onInput: function (v) { st[k[0]] = v; on(); } });
    });
    return function () { Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); };
  };
  /* Phép đặt vòng tròn vào khung rộng 2·hw, cao 2·hh: σ → ox + kσ, τ → cy − kτ. Trục τ (σ = 0) luôn nằm trong khung. */
  W.view = function (s, hw, hh) {
    var p = VL.chinh(s), lo = Math.min(0, p.C - p.R), hi = Math.max(0, p.C + p.R);
    var k = Math.min(2 * hw / Math.max(hi - lo, 40), hh / Math.max(p.R, 20));
    return { k: k, ox: -k * (lo + hi) / 2 };
  };
  /* Điểm JSXGraph bám theo get(); onDrag(x, y) khi kéo. Trả về {p, dong()}. */
  W.diem = function (board, color, get, onDrag, onUp, o) {
    var p = board.create('point', get(), Object.assign({ size: 5, color: color, name: '', showInfobox: false }, o));
    if (onDrag) p.on('drag', function () { onDrag(p.X(), p.Y()); });
    if (onUp) p.on('up', onUp);
    return { p: p, dong: function () { p.setPositionDirectly(JXG.COORDS_BY_USER, get()); } };
  };
  /* Nền vòng tròn Mohr. o: {cy, hh, s(), v(), tron(), chinh(), tmax(), xy(), noi(), tam(), len()} (hàm hiện/ẩn; len: τ dương hướng lên) */
  W.mohr = function (board, C, o) {
    var cy = o.cy, s = o.s, v = o.v, co = function (f, d) { return f ? f() : d; };
    var X = function (a) { return v().ox + v().k * a; }, Y = function (t) { return cy - v().k * t; };
    var p = function () { return VL.chinh(s()); };
    var huong = function () { return o.len && o.len() ? 1 : -1; };   // −1: τ dương hướng xuống (quy ước của sách)
    CO.draw(board, function () { var h = o.hh + 0.35, g = huong(); return [[[-5.7, cy], [5.6, cy]]].concat(CO.shape.head([5.6, cy], [1, 0], 0.22), [[[X(0), cy - g * h], [X(0), cy + g * h]]], CO.shape.head([X(0), cy + g * h], [0, g], 0.22)); }, { color: C.muted, width: 1.3 });
    CO.text(board, [5.85, cy], 'σ', C.muted, { fontSize: 15 });
    CO.text(board, function () { return [X(0) + 0.35, cy + huong() * (o.hh + 0.2)]; }, 'τ', C.muted, { fontSize: 15 });
    CO.draw(board, function () { return co(o.tron, true) && p().R > 1e-9 ? CO.shape.circle([X(p().C), cy], v().k * p().R) : []; }, { color: C.blue, width: 2.4, fill: C.blue, opacity: 0.07 });
    var coTam = function () { return co(o.tam, true); };
    board.create('point', [function () { return X(p().C); }, function () { return cy; }], { size: 3, color: C.text, name: '', fixed: true, highlight: false, visible: coTam });
    CO.text(board, function () { return [X(p().C), cy + 0.34]; }, 'C', C.text, { fontSize: 14, visible: coTam });
    var vis = function (f) { return function () { return co(f, true) && p().R > 1e-9; }; };
    [[1, 'σ₁', 0.42], [-1, 'σ₂', -0.42]].forEach(function (q) {
      var x = function () { return X(p().C + q[0] * p().R); };
      board.create('point', [x, function () { return cy; }], { size: 3.5, color: C.green, name: '', fixed: true, highlight: false, visible: vis(o.chinh) });
      CO.text(board, function () { return [x() + q[2], cy - 0.38]; }, q[1], C.green, { fontSize: 15, visible: vis(o.chinh) });
    });
    [[-1, 'τ = −R', 0.34], [1, 'τ = +R', -0.34]].forEach(function (q) {
      var y = function () { return Y(q[0] * p().R); };
      board.create('point', [function () { return X(p().C); }, y], { size: 3.5, color: C.purple, name: '', fixed: true, highlight: false, visible: vis(o.tmax || function () { return false; }) });
      CO.text(board, function () { return [X(p().C), y() + q[2]]; }, q[1], C.purple, { fontSize: 13, visible: vis(o.tmax || function () { return false; }) });
    });
    CO.draw(board, function () { var q = s(); return co(o.xy, true) && co(o.noi, true) ? [[[X(q.x), Y(q.xy)], [X(q.y), Y(-q.xy)]]] : []; }, { color: C.orange, width: 1.8 });
    var nhan = function (ten, sx, ty) {
      var pos = function () {
        var x = X(sx()), y = Y(ty()), dx = x - X(p().C), dy = y - cy, l = Math.hypot(dx, dy) || 1;
        return [x + 0.42 * dx / l, Math.abs(dy) < 0.3 ? cy + 0.42 : y + 0.42 * dy / l];
      };
      CO.text(board, pos, ten, C.orange, { fontSize: 15, visible: function () { return co(o.xy, true); } });
    };
    nhan('X', function () { return s().x; }, function () { return s().xy; });
    nhan('Y', function () { return s().y; }, function () { return -s().xy; });
    return { X: X, Y: Y, sig: function (x) { return (x - v().ox) / v().k; }, tau: function (y) { return (cy - y) / v().k; } };
  };
  /* Khối phân tố tâm c, cạnh 2a, xoay th(); s(): ứng suất trên hệ x, y. Nhãn là độ lớn trên mặt x' và y'. */
  W.phanTo = function (board, C, c, a, th, s, o) {
    o = o || {};
    var G = function () { return VL.shape.phanTo(c, a, th(), s(), { L: a * 0.8 }); };
    CO.draw(board, function () { return G().box; }, { color: C.text, fill: C.muted, opacity: 0.12 });
    CO.draw(board, function () { return G().sig; }, { color: C.blue, width: 2.8 });
    CO.draw(board, function () { return G().tau; }, { color: C.orange, width: 2.8 });
    var z = function (v) { return Math.abs(v) < 0.05; };
    var dat = function (u, v) { return function () { return G().P(u * a, v * a); }; };
    CO.text(board, dat(2.35, 0), function () { var v = G().r.x; return z(v) ? '' : W.s(Math.abs(v)); }, C.blue, { fontSize: 14 });
    CO.text(board, dat(0, 2.3), function () { var v = G().r.y; return z(v) ? '' : W.s(Math.abs(v)); }, C.blue, { fontSize: 14 });
    CO.text(board, function () { var g = G().r.xy > 0 ? 1 : -1; return G().P(1.32 * a, g * 1.32 * a); }, function () { var v = G().r.xy; return z(v) ? '' : W.s(Math.abs(v)); }, C.orange, { fontSize: 14 });
    return G;
  };
  /* Tay nắm tròn quay quanh c, bán kính r: kéo để đổi góc. */
  W.tayNam = function (board, C, c, r, get, set) {
    return W.diem(board, C.green, function () { var t = get() * D; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; },
      function (x, y) { set(Math.round(W.chuan(Math.atan2(y - c[1], x - c[0]) / D) * 2) / 2); });
  };
})();
