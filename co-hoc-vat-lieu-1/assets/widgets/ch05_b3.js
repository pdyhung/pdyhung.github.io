/* ch05_b3.js — Đọc σ1, σ2, τmax, θp, θs trên vòng tròn; phân tố tương ứng cập nhật đồng bộ. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch05_b3', function (ui, el) {
    var dau = { x: 60, y: -20, xy: 30, xem: 'p' }, st = Object.assign({}, dau), B, pX, v, giu = false;
    var dong = CH05.truot(ui, st, function () { ve(); });
    var sel = ui.select({ label: 'Phân tố bên phải', value: st.xem, options: [['p', 'Mặt chính (τ = 0)'], ['s', 'Mặt có τ lớn nhất']], onChange: function (a) { st.xem = a; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.xem; dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'σ1 ; σ2 (MPa)'], ['r', 'τ max trong mặt phẳng = R'], ['tp', 'θp (mặt σ1)'], ['ts', 'θs (mặt τ = +R)'], ['abs', 'τ max tuyệt đối (σ3 = 0)'], ['kt', 'σ1 + σ2 ; σx + σy']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 8.1, 6.2, -5], ratio: 1.08, maxH: 660, aria: 'Ứng suất chính trên vòng tròn Mohr', hint: 'Kéo điểm X' });
    function goc() { var p = VL.chinh(st); return st.xem === 'p' ? p.t1 : p.ts; }
    function ve() {
      var p = VL.chinh(st);
      if (!giu) v = CH05.view(st, 4.6, 2.9);
      out('s', CH05.s(p.s1) + ' ; ' + CH05.s(p.s2));
      out('r', CH05.s(p.R) + ' MPa');
      out('tp', p.R < 1e-9 ? 'mọi mặt' : CH05.s(p.t1) + '°');
      out('ts', p.R < 1e-9 ? 'không có' : CH05.s(p.ts) + '°');
      out('abs', CH05.s(p.tabs) + ' MPa');
      out('kt', CH05.s(p.s1 + p.s2) + ' ; ' + CH05.s(st.x + st.y));
      if (B && B.board) { pX.dong(); B.board.update(); }
    }
    function draw(board, C) {
      v = CH05.view(st, 4.6, 2.9);
      var a = 0.8, c1 = [-3, 5.6], c2 = [3, 5.6];
      CH05.phanTo(board, C, c1, a, function () { return 0; }, function () { return st; });
      CO.draw(board, [[[3, 5.6], [5, 5.6]]], { color: C.muted, width: 1.2, dash: 2 });
      CH05.phanTo(board, C, c2, a, goc, function () { return st; });
      CO.text(board, [-5.8, 7.8], 'Gốc (θ = 0°)', C.muted, { fontSize: 13, anchorX: 'left' });
      CO.text(board, [0.6, 7.8], function () { return (st.xem === 'p' ? 'Mặt chính, θ = ' : 'Mặt τ max, θ = ') + CH05.s(goc()) + '°'; }, C.green, { fontSize: 13, anchorX: 'left' });
      var m = CH05.mohr(board, C, { cy: 0, hh: 2.9, s: function () { return st; }, v: function () { return v; }, tmax: function () { return true; } });
      var dich = function () { var q = VL.rot(st, goc()); return [m.X(q.x), m.Y(q.xy)]; };
      CO.draw(board, function () {
        var p = VL.chinh(st); if (p.R < 1e-9) return [];
        var cx = m.X(p.C), a0 = -2 * p.t1, a1 = a0 + 2 * goc(), r = Math.min(0.75, 0.5 * v.k * p.R);
        return CO.shape.arc([cx, 0], r, a0, a1).concat([[[cx, 0], dich()]]);
      }, { color: C.red, width: 2.4 });
      CO.text(board, function () {
        var p = VL.chinh(st), a0 = -2 * p.t1, mid = (a0 + goc()) * D, r = Math.min(0.75, 0.5 * v.k * p.R) + 0.45;
        mid = (a0 + a0 + 2 * goc()) / 2 * D;
        return [m.X(p.C) + r * Math.cos(mid), r * Math.sin(mid)];
      }, function () { var p = VL.chinh(st); return p.R < 1e-9 || Math.abs(goc()) < 4 ? '' : (st.xem === 'p' ? '2θp' : '2θs'); }, C.red, { fontSize: 14 });
      pX = CH05.diem(board, C.orange, function () { return [m.X(st.x), m.Y(st.xy)]; }, function (x, y) {
        giu = true; st.x = Math.round(CH05.kep(m.sig(x), -100, 100)); st.xy = Math.round(CH05.kep(m.tau(y), -60, 60)); dong(); ve();
      }, function () { giu = false; ve(); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
