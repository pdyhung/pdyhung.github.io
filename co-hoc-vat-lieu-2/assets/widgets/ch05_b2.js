/* ch05_b2.js — Trục đặc đàn dẻo lí tưởng: mặt cắt, phân bố τ, đường T–φ. */
(function () {
  'use strict';
  GeoWidget.register('ch05_b2', function (ui, el) {
    var dau = { r: 25, ty: 150, G: 80, m: 2 }, st = Object.assign({}, dau), B;
    var g = ui.group('Trục và vật liệu');
    var ir = ui.number({ label: 'Bán kính r (mm)', min: 5, max: 100, value: st.r, onChange: function (v) { st.r = v; ve(); } }, g);
    var it = ui.number({ label: 'τ_ch (MPa)', min: 20, max: 600, value: st.ty, onChange: function (v) { st.ty = v; ve(); } }, g);
    var iG = ui.number({ label: 'G (GPa)', min: 10, max: 210, value: st.G, onChange: function (v) { st.G = v; ve(); } }, g);
    var sm = ui.slider({ label: 'Góc xoắn φ / φ_ch', min: 0, max: 8, step: 0.05, value: st.m, decimals: 2, onInput: function (v) { st.m = v; ve(); } });
    var row = ui.row('Mốc');
    [['Bắt đầu chảy', 1], ['Vặn gấp 2 lần', 2], ['Vặn gấp 8 lần', 8]].forEach(function (q) { ui.button(row, q[0], function () { st.m = q[1]; sm.set(st.m); ve(); }, 'chip'); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); ir.value = st.r; it.value = st.ty; iG.value = st.G; sm.set(st.m); ve(); }, 'btn secondary');
    var out = ui.readout([['T', 'Mômen T'], ['k', 'T / T_ch'], ['m', 'τ lớn nhất'], ['ry', 'Lõi đàn hồi ρ_e'], ['g', 'γ lớn nhất'], ['f', 'φ trên 1 m']]);
    var ry = function () { return st.m > 1 ? st.r / st.m : st.r; };
    var taum = function () { return st.ty * Math.min(1, st.m); };
    var kT = function () { return st.m <= 1 ? st.m : 4 / 3 - Math.pow(1 / st.m, 3) / 3; };
    B = GeoWidget.board2d(ui, { bbox: [-6, 6.2, 7.6, -7], ratio: 0.92, maxH: 620, aria: 'Mặt cắt trục đàn dẻo, phân bố ứng suất và đường mômen góc xoắn', hint: 'Kéo thanh trượt góc xoắn' });
    function ve() {
      var Tch = XO.dd(st.r, st.ty).Ty, T = Tch * kT(), gch = st.ty / (st.G * 1000);
      out('T', CO.s(T / 1e6, 3) + ' kN·m');
      out('k', CO.s(kT(), 3));
      out('m', CO.s(taum(), 1) + ' MPa');
      out('ry', st.m > 1 ? CO.s(ry(), 2) + ' mm' : 'toàn mặt cắt còn đàn hồi');
      out('g', CO.s(gch * st.m * 1000, 3) + ' ×10⁻³ rad');
      out('f', CO.s(XO.deg(gch * st.m * 1000 / st.r), 2) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      CH05.matCat(board, C, [-3.3, 2.8], 2.1, function () { return st.m > 1 ? 1 / st.m : 1; }, function () { return 0; });
      CO.text(board, [-3.3, 5.6], 'Mặt cắt (đỏ: đã chảy)', C.muted, { fontSize: 13 });
      var P = CH05.khung(board, C, { l: 0.6, r: 6.8, b: 0.9, t: 4.9, xmax: function () { return st.r; }, ymax: function () { return st.ty * 1.2; }, tx: 'ρ (mm)', ty: 'τ (MPa)' });
      P.duong(function () { var e = st.m > 1 ? ry() : st.r, m = taum(); return st.m > 1 ? [[0, 0], [e, m], [st.r, m]] : [[0, 0], [st.r, m]]; }, C.orange, { width: 3 });
      var Q = CH05.khung(board, C, { l: -4.6, r: 6.8, b: -5, t: -1, xmax: function () { return 8; }, ymax: function () { return 1.6; }, tx: 'φ / φ_{ch}', ty: 'T / T_{ch}', nx: 8 });
      var f = function (m) { return m <= 1 ? m : 4 / 3 - Math.pow(1 / m, 3) / 3; };
      Q.duong(function () { var p = [], i; for (i = 0; i <= 160; i++) p.push([i / 20, f(i / 20)]); return p; }, C.purple);
      Q.duong(function () { return [[0, 4 / 3], [8, 4 / 3]]; }, C.red, { width: 1.4, dash: 2 });
      CO.draw(board, function () { return [CH05.tron([Q.X(st.m), Q.Y(kT())], 0.14, 24)]; }, { color: C.red, width: 2, fill: C.red, opacity: 1 });
      CO.text(board, [6.8, -1.35], '4/3', C.red, { fontSize: 13, anchorX: 'right' });
    }
    B.build(draw); ve(); CH05.giuKhung(ui, B, [-6, 6.2, 7.6, -7]);
    el.__debug = function () { return st; };
  });
})();
