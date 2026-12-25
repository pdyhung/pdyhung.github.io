/* ch04_hop_luc.js — Tấm 4 × 3 m chịu ba lực và một ngẫu lực (số liệu bài 3). Tỉ lệ: 1,5 đơn vị hình cho 200 N. */
(function () {
  'use strict';
  var HOP = true;
  GeoWidget.register('ch04_hop_luc', function (ui, el) {
    var vi = [[0, 3], [4, 3], [4, 0]], k = 1.5 / 200;
    var dau = function () { return { f: [[100, 0], [200, 270], [100, CO.dir([-60, 80])]], M: 150, P: [0, 0] }; }, st = dau(), B, P, inp = [], inM, inP = [];
    var V = function (i) { return CO.polar(st.f[i][0], st.f[i][1]); };
    var thu = function (Q) { return CO.reduce([0, 1, 2].map(function (i) { return { p: vi[i], F: V(i) }; }), [st.M], Q); };
    [0, 1, 2].forEach(function (i) {
      var g = ui.group('Lực F' + '₁₂₃'[i] + ' tại (' + vi[i][0] + '; ' + vi[i][1] + ')');
      inp.push([ui.number({ label: 'Độ lớn (N)', value: st.f[i][0], min: 0, max: 250, step: 10, onChange: function (v) { st.f[i][0] = v; ve(); } }, g),
        ui.number({ label: 'Góc (độ)', value: +st.f[i][1].toFixed(2), min: 0, max: 360, step: 5, onChange: function (v) { st.f[i][1] = v; ve(); } }, g)]);
    });
    inM = ui.slider({ label: 'Ngẫu lực M', min: -800, max: 900, step: 10, value: st.M, decimals: 0, unit: 'N·m', onInput: function (v) { st.M = v; ve(); } });
    if (!HOP) { var g2 = ui.group('Điểm thu gọn P (kéo được)'); [0, 1].forEach(function (i) { inP.push(ui.number({ label: (i ? 'y' : 'x') + ' (m)', value: st.P[i], min: -1, max: 5, step: 0.5, onChange: function (v) { st.P[i] = v; ve(); } }, g2)); }); }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = dau(); inM.set(st.M); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout(HOP ? [['R', 'Hợp lực (N)'], ['l', 'Độ lớn'], ['M', 'ΣM tại O'], ['d', 'Khoảng cách d'], ['x', 'Cắt trục x tại'], ['y', 'Cắt trục y tại']]
      : [['R', 'Hợp lực (N)'], ['l', 'Độ lớn'], ['M', 'Mômen tổng tại P'], ['d', 'Đường ΣM = 0 cách P']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 5.6, 7.4, -3], grid: true, axis: true, aria: 'Tấm chịu ba lực' }); P = CO.panel(ui);
    function so() {
      inp.forEach(function (q, i) { [0, 1].forEach(function (j) { if (document.activeElement !== q[j]) q[j].value = +st.f[i][j].toFixed(2); }); });
      inP.forEach(function (q, i) { if (document.activeElement !== q) q.value = st.P[i]; });
      var t = thu(HOP ? [0, 0] : st.P), l = CO.len(t.F), co = l > 0.5;
      out('R', '(' + CO.s(t.F[0], 1) + '; ' + CO.s(t.F[1], 1) + ')'); out('l', CO.s(l, 1) + ' N'); out('M', CO.s(t.M, 1) + ' N·m'); out('d', co ? CO.s(Math.abs(t.M) / l, 2) + ' m' : '—');
      if (HOP) {
        out('x', Math.abs(t.F[1]) > 0.5 ? CO.s(t.M / t.F[1], 2) + ' m' : 'không cắt'); out('y', Math.abs(t.F[0]) > 0.5 ? CO.s(-t.M / t.F[0], 2) + ' m' : 'không cắt');
        P(co ? '$$x\\,F_{Ry} - y\\,F_{Rx} = M_O \\iff ' + CO.n(t.F[1], 1) + '\\,x - ' + CO.p(t.F[0], 1) + '\\,y = ' + CO.n(t.M, 1) + '$$' : (Math.abs(t.M) > 0.5 ? 'Tổng lực bằng $0$: hệ là một ngẫu lực.' : 'Hệ cân bằng.'));
      } else {
        P('$$\\vec F_R = ' + CO.vec(t.F, 1) + '\\ \\text{(N)}, \\quad M_{RP} = ' + CO.n(t.M, 1) + '\\ \\text{N}\\cdot\\text{m}$$');
      }
    }
    function ve() { if (B) B.build(draw); so(); }
    function duong() { var t = thu([0, 0]), l = CO.len(t.F); if (l < 0.5) return null; var u = CO.unit(t.F), H = CO.mul(t.M / l, [u[1], -u[0]]); return { u: u, H: H, t: t }; }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [4, 0], [4, 3], [0, 3], [0, 0]]], { color: C.text, fill: C.muted, opacity: 0.15, width: 2, layer: 2 });
      [0, 1, 2].forEach(function (i) { CO.force(board, vi[i], function () { return V(i); }, C.blue, { scale: k, label: 'F' + '₁₂₃'[i], off: 0.4, width: HOP ? 2.5 : 3.5 }); });
      if (HOP) {
        CO.draw(board, function () { var d = duong(); return d ? [[CO.add(d.H, CO.mul(-20, d.u)), CO.add(d.H, CO.mul(20, d.u))]] : []; }, { color: C.green, width: 1.8, dash: 3 });
        CO.draw(board, function () { var d = duong(); return d ? [[[0, 0], d.H]] : []; }, { color: C.purple, width: 1.8, dash: 2 });
        /* vẽ hợp lực tại chân đường vuông góc từ O, kéo vào trong khung nếu chân ở quá xa */
        var trong = function (d) { return !!d && Math.abs(d.H[0]) < 6 && d.H[1] > -2.5 && d.H[1] < 5; };
        var at = function () { var d = duong(); return trong(d) ? d.H : [0, 0]; };
        CO.force(board, at, function () { var d = duong(); return trong(d) ? d.t.F : [0, 0]; }, C.green, { scale: k, width: 5, label: 'F_R', off: 0.45 });
        CO.text(board, [-0.3, -0.3], 'O', C.text);
      } else {
        var at2 = function () { return st.P; };
        CO.force(board, at2, function () { return thu(st.P).F; }, C.green, { scale: k * 1.3, width: 5, label: 'F_R', off: 0.45 });
        CO.couple(board, at2, 0.6, function () { var m = thu(st.P).M; return Math.abs(m) < 0.5 ? 0 : m; }, C.purple);
        var p = board.create('point', st.P.slice(), { name: 'P', size: 7, color: C.purple, label: { color: C.purple, fontSize: 16, offset: [-20, -14] } });
        p.on('drag', function () { st.P = [Math.max(-1, Math.min(5, Math.round(p.X() * 4) / 4)), Math.max(-1, Math.min(4, Math.round(p.Y() * 4) / 4))]; p.setPosition(JXG.COORDS_BY_USER, st.P); board.update(); so(); });
      }
    }
    ve();
    el.__debug = function () { return st; };
  });
})();
