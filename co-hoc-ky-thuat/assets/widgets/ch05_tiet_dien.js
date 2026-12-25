/* ch05_tiet_dien.js — Ghép hình: tiết diện chữ T, L, U, tấm khoét lỗ. Bảng diện tích, mômen tĩnh và trọng tâm cập nhật theo kích thước. */
(function () {
  'use strict';
  var r1 = function (x) { return Math.round(x * 10) / 10; }, r2 = function (x) { return Math.round(x * 100) / 100; };
  var put = function (i, v) { if (document.activeElement !== i) { i.value = v; i.classList.remove('invalid'); } };
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var MAU = { T: { b: 200, h: 160, tf: 40, tw: 40 }, L: { b: 120, h: 130, tf: 20, tw: 20 }, U: { b: 160, h: 100, tf: 20, tw: 20 }, O: { b: 600, h: 400, r: 100, xc: 400 } };
  GeoWidget.register('ch05_tiet_dien', function (ui, el) {
    var st = { k: 'T', p: Object.assign({}, MAU.T), s: 0.03 }, B, I = {};
    var cn = function (x, y, b, h, ten) { return { ten: ten, A: b * h, x: x + b / 2, y: y + h / 2, q: [[x, y], [x + b, y], [x + b, y + h], [x, y + h], [x, y]] }; };
    var phan = function () {
      var p = st.p, b = p.b, h = p.h, tf = p.tf, tw = p.tw;
      if (st.k === 'T') return [cn((b - tw) / 2, 0, tw, h, '① bụng'), cn(0, h, b, tf, '② cánh')];
      if (st.k === 'L') return [cn(0, 0, tw, h + tf, '① cánh đứng'), cn(tw, 0, b - tw, tf, '② cánh ngang')];
      if (st.k === 'U') return [cn(0, 0, b, tf, '① đáy'), cn(0, tf, tw, h, '② thành trái'), cn(b - tw, tf, tw, h, '③ thành phải')];
      var r = p.r; return [cn(0, 0, b, h, '① tấm'), { ten: '② lỗ', A: -Math.PI * r * r, x: p.xc, y: h / 2, q: CO.shape.circle([p.xc, h / 2], r)[0] }];
    };
    var cao = function () { return st.k === 'O' ? st.p.h : st.p.h + st.p.tf; };
    var G = function () { var L = phan(), A = 0, x = 0, y = 0; L.forEach(function (q) { A += q.A; x += q.A * q.x; y += q.A * q.y; }); return { A: A, x: x / A, y: y / A, Sx: x, Sy: y }; };
    var sua = function () {
      var p = st.p; p.b = kep(p.b, 40, 800); p.h = kep(p.h, 40, 600);
      if (st.k === 'O') { p.r = kep(p.r, 10, Math.min(p.h, p.b) / 2 - 5); p.xc = kep(p.xc, p.r, p.b - p.r); }
      else { p.tf = kep(p.tf, 5, 100); p.tw = kep(p.tw, 5, st.k === 'U' ? p.b / 2 - 5 : p.b - 10); }
    };
    var chon = ui.select({ label: 'Hình', value: st.k, options: [['T', 'Chữ T'], ['L', 'Chữ L'], ['U', 'Chữ U'], ['O', 'Tấm khoét lỗ tròn']], onChange: function (v) { st.k = v; st.p = Object.assign({}, MAU[v]); lai(); } });
    var g = ui.group('Kích thước (mm)');
    [['b', 'Bề rộng b'], ['h', 'Chiều cao h (T, L, U: không kể cánh)'], ['tf', 'Bề dày cánh (đáy)'], ['tw', 'Bề dày bụng (thành)'], ['r', 'Bán kính lỗ r'], ['xc', 'Tâm lỗ cách mép trái']].forEach(function (c) {
      I[c[0]] = ui.number({ label: c[1], value: st.p[c[0]] || 0, min: 0, max: 800, step: 5, onChange: function (v) { st.p[c[0]] = v; sua(); lai(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.p = Object.assign({}, MAU[st.k]); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích A'], ['x', 'x̄ từ mép trái'], ['y', 'ȳ từ đáy']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 6.5, 7, -8.5], aria: 'Tiết diện ghép và trọng tâm' });
    var P = CO.panel(ui);
    function tiLe() { st.s = 10 / Math.max(st.p.b, cao()); }
    var M = function (pt) { return [(pt[0] - st.p.b / 2) * st.s, (pt[1] - cao() / 2) * st.s]; };
    function so() {
      var L = phan(), g0 = G();
      Object.keys(I).forEach(function (k) { var dung = k in st.p; I[k].disabled = !dung; put(I[k], dung ? Math.round(st.p[k]) : ''); });
      out('A', CO.s(g0.A, 0) + ' mm²'); out('x', CO.s(g0.x, 1) + ' mm'); out('y', CO.s(g0.y, 1) + ' mm');
      P('$$\\begin{array}{l|r|r|r} \\text{Phần} & A_i & \\bar x_i & \\bar y_i \\\\ \\hline ' + L.map(function (q) { return '\\text{' + q.ten.slice(2) + '} & ' + CO.n(q.A, 0) + ' & ' + CO.n(q.x, 1) + ' & ' + CO.n(q.y, 1); }).join(' \\\\ ') + ' \\end{array}$$$$\\bar x = ' + CO.n(g0.x, 1) + '\\text{ mm},\\ \\ \\bar y = ' + CO.n(g0.y, 1) + '\\text{ mm}$$');
    }
    function lai() { tiLe(); if (B) B.build(draw); so(); }
    function draw(board, C) {
      var mau = [C.blue, C.orange, C.purple];
      phan().forEach(function (q, i) {
        var lo = q.A < 0;
        CO.draw(board, function () { var z = phan()[i]; return z ? [z.q.map(M)] : []; }, { color: lo ? C.red : mau[i], fill: lo ? C.bg || 'none' : mau[i], opacity: lo ? 0.01 : 0.25, width: 2.2, dash: lo ? 2 : 0 });
        CO.text(board, function () { var z = phan()[i]; return z ? M(z.A < 0 ? [z.x, z.y] : st.k === 'O' ? [st.p.b * 0.15, st.p.h * 0.82] : [z.x, z.y]) : [0, 0]; }, q.ten.charAt(0), C.text, { fontSize: 16 });
      });
      CO.draw(board, function () { var g0 = G(), c = M([g0.x, g0.y]); return [[[c[0], -6.2], [c[0], 6.2]], [[-6.2, c[1]], [6.2, c[1]]]]; }, { color: C.green, width: 1, dash: 2 });
      board.create('point', [function () { var g0 = G(); return M([g0.x, g0.y])[0]; }, function () { var g0 = G(); return M([g0.x, g0.y])[1]; }], { name: 'G', size: 5, color: C.green, fixed: true, label: { fontSize: 17, offset: [8, 10], color: C.green } });
      var goc = function () { return M([st.p.b, cao()]); };
      var p = board.create('point', goc(), { name: '', size: 7, color: C.blue, fillOpacity: 0.5, withLabel: false });
      p.on('drag', function () { st.p.b = Math.round((2 * p.X() / st.s) / 10) * 10; var H = Math.round((2 * p.Y() / st.s) / 10) * 10; st.p.h = H - (st.k === 'O' ? 0 : st.p.tf); sua(); p.setPosition(JXG.COORDS_BY_USER, goc()); board.update(); so(); });
      p.on('up', function () { setTimeout(lai, 0); });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
