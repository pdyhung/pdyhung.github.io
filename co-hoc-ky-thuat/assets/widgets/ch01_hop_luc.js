/* ch01_hop_luc.js — Ba lực đồng quy trên bản mã: kéo ngọn từng lực, xem hợp lực, đa giác lực và cảnh báo bẫy arctan.
   Tỉ lệ (N mỗi ô) tự chọn sau mỗi lần thả chuột hoặc gõ số để mọi mũi tên nằm trong khung. */
(function () {
  'use strict';
  var MAX = 500, TLE = [75, 100, 150, 200, 250, 300], r0 = Math.round, r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_hop_luc', function (ui, el) {
    var dau = function () { return [[300, 30], [200, 135], [250, 233.1]]; }, st = { f: dau(), dg: true, tl: 75 }, B, P, inp = [];
    var v = function (i) { return CO.polar(st.f[i][0], st.f[i][1]); }, R = function () { return CO.add(v(0), v(1), v(2)); };
    [0, 1, 2].forEach(function (i) {
      var g = ui.group('Lực F' + '₁₂₃'[i]);
      inp.push([ui.number({ label: 'Độ lớn (N)', value: st.f[i][0], min: 0, max: MAX, step: 1, onChange: function (x) { st.f[i][0] = x; lai(); } }, g), ui.number({ label: 'Góc θ (độ)', value: st.f[i][1], min: 0, max: 360, step: 1, onChange: function (x) { st.f[i][1] = x; lai(); } }, g)]);
    });
    ui.checkbox('Hiện đa giác lực (nét đứt)', true, function (b) { st.dg = b; lai(); });
    var row = ui.row();
    ui.button(row, 'Khép kín đa giác', function () { var u = CO.mul(-1, CO.add(v(0), v(1))), l = CO.len(u); if (l <= MAX) { st.f[2] = [l, l ? CO.dir(u) : 0]; lai(); } }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.f = dau(); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['x', 'Tổng F_x'], ['y', 'Tổng F_y'], ['R', 'Hợp lực'], ['t', 'Góc đúng θ'], ['m', 'arctan(F_y/F_x) trên máy'], ['k', 'Tỉ lệ hình']]);
    B = GeoWidget.board2d(ui, { bbox: [-8.6, 6.4, 8.6, -6.4], grid: true, aria: 'Ba lực đồng quy và hợp lực' }); P = CO.panel(ui);
    function chonTL() { var a = CO.add(v(0), v(1)), L = [v(0), v(1), v(2), R()].concat(st.dg ? [a] : []), i = 0; while (i < TLE.length - 1 && L.some(function (q) { return Math.abs(q[0]) / TLE[i] > 7.6 || Math.abs(q[1]) / TLE[i] > 5.6; })) i++; st.tl = TLE[i]; }
    function so() {
      inp.forEach(function (q, i) { [0, 1].forEach(function (j) { if (document.activeElement !== q[j]) { q[j].value = r1(st.f[i][j]); q[j].classList.remove('invalid'); } }); });
      var q = R(), l = CO.len(q), t = CO.dir(q), m = Math.atan(q[1] / q[0]) * 180 / Math.PI, co = l > 0.5;
      out('x', CO.s(q[0], 1) + ' N'); out('y', CO.s(q[1], 1) + ' N'); out('R', CO.s(l, 1) + ' N'); out('t', co ? CO.s(t, 1) + '°' : '— (cân bằng)');
      out('m', !co || Math.abs(q[0]) < 1e-6 ? '—' : CO.s(m, 1) + '°' + (q[0] < 0 ? ' ✘ ngược hướng' : ' ✔')); out('k', '1 ô = ' + st.tl + ' N');
      var tong = function (j) { return [0, 1, 2].map(function (i) { return CO.p(v(i)[j], 1); }).join(' + '); };
      P('$$F_{Rx} = ' + tong(0) + ' = ' + CO.n(q[0], 1) + '\\text{ N}$$$$F_{Ry} = ' + tong(1) + ' = ' + CO.n(q[1], 1) + '\\text{ N}$$$$F_R = \\sqrt{F_{Rx}^2 + F_{Ry}^2} \\approx ' + CO.n(l, 1) + '\\text{ N}$$');
    }
    function lai() { chonTL(); if (B) B.build(draw); so(); }
    function draw(board, C) {
      var s = 1 / st.tl, O = [0, 0];
      CO.draw(board, [[[-8.4, 0], [8.4, 0]], [[0, -6.2], [0, 6.2]]], { color: C.muted, width: 1.2, layer: 2 });
      CO.draw(board, CO.shape.circle(O, 0.5), { color: C.text, fill: C.muted, opacity: 0.3, layer: 3 });
      if (st.dg) {
        CO.force(board, function () { return CO.mul(s, v(0)); }, function () { return v(1); }, C.blue, { scale: s, dash: 2, width: 2 });
        CO.force(board, function () { return CO.mul(s, CO.add(v(0), v(1))); }, function () { return v(2); }, C.blue, { scale: s, dash: 2, width: 2 });
      }
      // nhãn ba lực: lùi ra xa dần khi các lực gần trùng hướng
      var nhanF = function (i) {
        var L = [], j, k, u, p;
        for (j = 0; j <= i; j++) {
          u = CO.len(v(j)) > 1e-6 ? CO.unit(v(j)) : [0, 1]; p = CO.add(CO.mul(s, v(j)), CO.mul(0.6, u));
          for (k = 0; k < 6 && L.some(function (q) { return CO.len(CO.sub(q, p)) < 0.75; }); k++) p = CO.add(p, CO.mul(0.4, u));
          L.push(p);
        }
        return p;
      };
      [0, 1, 2].forEach(function (i) {
        CO.force(board, O, function () { return v(i); }, C.blue, { scale: s, });
        CO.text(board, function () { return nhanF(i); }, 'F' + '₁₂₃'[i], C.blue);
        var p = board.create('point', CO.mul(s, v(i)), { name: '', size: 7, color: C.blue, fillOpacity: 0.35, withLabel: false });
        p.on('drag', function () { var u = [p.X() / s, p.Y() / s], l = Math.min(MAX, CO.len(u)); st.f[i] = [r0(l), l ? r1(CO.dir(u)) : 0]; p.setPosition(JXG.COORDS_BY_USER, CO.mul(s, v(i))); board.update(); so(); });
        p.on('up', function () { var t = st.tl; chonTL(); if (t !== st.tl) setTimeout(lai, 0); });
      });
      CO.force(board, O, R, C.green, { scale: s, width: 5, label: 'F_R', off: 0.7 });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
