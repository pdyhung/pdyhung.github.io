/* ch05_b4.js — Trục hai lớp: γ và τ theo bán kính, đàn hồi và đàn dẻo. */
(function () {
  'use strict';
  GeoWidget.register('ch05_b4', function (ui, el) {
    var dau = { r1: 20, r2: 28, G1: 27, t1: 140, G2: 80, t2: 150, L: 600, f: 3 }, st = Object.assign({}, dau), B, o = {};
    var sf = ui.slider({ label: 'Góc xoắn φ', min: 0, max: 15, step: 0.05, value: st.f, decimals: 2, unit: '°', onInput: function (v) { st.f = v; ve(); } });
    var g1 = ui.group('Lõi (trong)'), g2 = ui.group('Ống (ngoài)'), g3 = ui.group('Kích thước');
    var so = function (k, ten, a, b, g) { o[k] = ui.number({ label: ten, min: a, max: b, value: st[k], onChange: function (v) { st[k] = v; ve(); } }, g); };
    so('G1', 'G (GPa)', 10, 210, g1); so('t1', 'τ_ch (MPa)', 20, 600, g1); so('r1', 'r₁ (mm)', 3, 90, g1);
    so('G2', 'G (GPa)', 10, 210, g2); so('t2', 'τ_ch (MPa)', 20, 600, g2); so('r2', 'r₂ (mm)', 5, 100, g2); so('L', 'L (mm)', 100, 5000, g3);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); sf.set(st.f); ve(); }, 'btn secondary');
    var out = ui.readout([['T', 'Mômen tổng T'], ['T1', 'Lõi gánh'], ['T2', 'Ống gánh'], ['a', 'τ ở mặt tiếp giáp: lõi | ống'], ['s1', 'Lõi'], ['s2', 'Ống']]);
    var tinh = function () {
      var r1 = Math.min(st.r1, st.r2 - 1), L = [{ ri: 0, ro: r1, G: st.G1 * 1000, ty: st.t1 }, { ri: r1, ro: st.r2, G: st.G2 * 1000, ty: st.t2 }], k = XO.rad(st.f) / st.L;
      return { r1: r1, L: L, k: k, q: XO.lop(k, L) };
    };
    B = GeoWidget.board2d(ui, { bbox: [-6, 6.2, 7.6, -7], ratio: 0.92, maxH: 620, aria: 'Mặt cắt trục hai lớp và phân bố biến dạng, ứng suất', hint: 'Kéo thanh trượt góc xoắn' });
    function ve() {
      var v = tinh(), q = v.q, L = v.L;
      out('T', CO.s(q.T / 1e6, 3) + ' kN·m');
      out('T1', CO.s(q.Ti[0] / 1e6, 3) + ' kN·m');
      out('T2', CO.s(q.Ti[1] / 1e6, 3) + ' kN·m');
      out('a', CO.s(Math.min(st.t1, L[0].G * v.k * v.r1), 1) + ' | ' + CO.s(Math.min(st.t2, L[1].G * v.k * v.r1), 1) + ' MPa');
      var tt = function (i) { var a = q.ry[i]; return a >= L[i].ro * (1 - 1e-9) ? 'đàn hồi' : a > L[i].ri ? 'chảy từ ρ = ' + CO.s(a, 1) + ' mm' : 'chảy hết lớp'; };
      out('s1', tt(0)); out('s2', tt(1));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var c = [-3.3, 2.8], R = 2.1;
      var vanh = function (a, b) { return b - a < 1e-4 ? [] : [CH05.tron(c, b * R).concat(CH05.tron(c, a * R).reverse())]; };
      var p = function () { return tinh().r1 / st.r2; };
      CO.draw(board, function () { return [CH05.tron(c, p() * R)]; }, { color: 'none', width: 0, fill: C.orange, opacity: 0.25 });
      CO.draw(board, function () { return vanh(p(), 1); }, { color: 'none', width: 0, fill: C.blue, opacity: 0.22 });
      [0, 1].forEach(function (i) {
        CO.draw(board, function () { var v = tinh(), l = v.L[i]; var a = Math.max(l.ri, Math.min(l.ro, v.q.ry[i])); return vanh(a / st.r2, l.ro / st.r2); }, { color: 'none', width: 0, fill: C.red, opacity: 0.45 });
      });
      CO.draw(board, function () { return [CH05.tron(c, R), CH05.tron(c, p() * R)]; }, { color: C.text, width: 2 });
      CO.text(board, [-3.3, 5.6], 'Mặt cắt (đỏ: đã chảy)', C.muted, { fontSize: 13 });
      var G = CH05.khung(board, C, { l: 0.6, r: 6.8, b: 0.9, t: 4.9, xmax: function () { return st.r2; }, ymax: function () { return Math.max(1, tinh().k * st.r2 * 1000 * 1.2); }, tx: 'ρ (mm)', ty: 'γ (×10⁻³)' });
      G.duong(function () { return [[0, 0], [st.r2, tinh().k * st.r2 * 1000]]; }, C.green, { width: 3 });
      var T = CH05.khung(board, C, { l: -4.6, r: 6.8, b: -5, t: -1, xmax: function () { return st.r2; }, ymax: function () { return Math.max(st.t1, st.t2) * 1.25; }, tx: 'ρ (mm)', ty: 'τ (MPa)', nx: 6 });
      var doan = function (i) { return function () { var v = tinh(), l = v.L[i], a = [], j; for (j = 0; j <= 80; j++) { var x = l.ri + (l.ro - l.ri) * j / 80; a.push([x, Math.min(l.ty, l.G * v.k * x)]); } return a; }; };
      T.duong(doan(0), C.orange, { width: 3 }); T.duong(doan(1), C.blue, { width: 3 });
      CO.draw(board, function () { var x = T.X(tinh().r1); return [[[x, -5], [x, -1]]]; }, { color: C.muted, width: 1.4, dash: 2 });
    }
    B.build(draw); ve(); CH05.giuKhung(ui, B, [-6, 6.2, 7.6, -7]);
    el.__debug = function () { return st; };
  });
})();
