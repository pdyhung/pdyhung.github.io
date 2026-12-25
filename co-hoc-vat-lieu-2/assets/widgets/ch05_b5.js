/* ch05_b5.js — Chất và dỡ tải trục đặc: ứng suất dư, góc dư, đường T–φ. */
(function () {
  'use strict';
  GeoWidget.register('ch05_b5', function (ui, el) {
    var dau = { r: 25, ty: 150, G: 80, L: 1500, T: 4.6 }, st = Object.assign({}, dau), B, o = {};
    var g = ui.group('Trục, vật liệu và tải');
    [['T', 'Mômen chất T (kN·m)', 0, 2000], ['r', 'Bán kính r (mm)', 5, 100], ['ty', 'τ_ch (MPa)', 20, 600], ['G', 'G (GPa)', 10, 210], ['L', 'L (mm)', 100, 5000]].forEach(function (q) {
      o[q[0]] = ui.number({ label: q[1], min: q[2], max: q[3], value: st[q[0]], onChange: function (v) { st[q[0]] = v; ve(); } }, g);
    });
    var row = ui.row('Mốc tải');
    [['Vừa chảy', 1], ['1,2 lần', 1.2], ['1,32 lần', 1.32]].forEach(function (q) { ui.button(row, q[0], function () { st.T = +(XO.dd(st.r, st.ty).Ty * q[1] / 1e6).toFixed(3); o.T.value = st.T; ve(); }, 'chip'); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'Trạng thái'], ['ry', 'Lõi đàn hồi ρ_e'], ['f', 'φ khi chất'], ['fr', 'φ dư'], ['a', 'τ dư ở mặt ngoài'], ['b', 'τ dư tại ρ_e'], ['n', 'Mômen ngược còn đàn hồi']]);
    var tinh = function () {
      var d = XO.dd(st.r, st.ty), T = st.T * 1e6, G = st.G * 1000, J = XO.J(2 * st.r), qua = T >= d.Tp * (1 - 1e-6), Tv = Math.min(T, d.Tp * (1 - 1e-6));
      var deo = Tv > d.Ty * (1 + 5e-4), ry = deo ? Math.max(XO.ryTuT(st.r, Tv, st.ty), st.r / 50) : st.r, f = deo ? st.ty / G * st.L / ry : Tv * st.L / (G * J);
      var load = function (x) { return deo ? CH05.tauDD(x, ry, st.ty) : Tv * x / J; };
      return { d: d, T: Tv, qua: qua, deo: deo, ry: ry, f: f, fr: deo ? f - Tv * st.L / (G * J) : 0, J: J, G: G, load: load, du: function (x) { return load(x) - Tv * x / J; } };
    };
    B = GeoWidget.board2d(ui, { bbox: [-6, 6.2, 7.6, -7], ratio: 0.92, maxH: 620, aria: 'Phân bố ứng suất khi chất và ứng suất dư, đường mômen góc xoắn', hint: 'Đổi mômen chất tải ở ô bên cạnh' });
    function ve() {
      var v = tinh();
      out('s', v.qua ? 'T ≥ T_gh: tính ở sát giới hạn' : v.deo ? 'Đàn dẻo' : 'Đàn hồi: dỡ tải về đúng gốc');
      out('ry', v.deo ? CO.s(v.ry, 2) + ' mm' : 'toàn mặt cắt');
      out('f', CO.s(XO.deg(v.f), 2) + '°');
      out('fr', CH05.s(XO.deg(v.fr), 2) + '°');
      out('a', CH05.s(v.du(st.r), 1) + ' MPa');
      out('b', v.deo ? CH05.s(v.du(v.ry), 1) + ' MPa' : '—');
      out('n', CO.s(Math.max(0, 2 * v.d.Ty - v.T) / 1e6, 3) + ' kN·m');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var lay = function (fn) { var p = [], i; for (i = 0; i <= 100; i++) { var x = st.r * i / 100; p.push([x, fn(x)]); } return p; };
      var P = CH05.khung(board, C, { l: -4.6, r: 6.8, b: 0.4, t: 5.2, xmax: function () { return st.r; }, ymin: function () { return -0.5 * st.ty; }, ymax: function () { return 1.25 * st.ty; }, tx: 'ρ (mm)', ty: 'τ (MPa)', nx: 5 });
      P.duong(function () { return lay(tinh().load); }, C.purple, { width: 2, dash: 2 });
      P.duong(function () { return lay(tinh().du); }, C.red, { width: 3.5 });
      CO.text(board, [6.8, 5.6], 'đứt: lúc chất · liền: dư', C.muted, { fontSize: 12, anchorX: 'right' });
      var Q = CH05.khung(board, C, { l: -4.6, r: 6.8, b: -5.2, t: -1.2, xmax: function () { return Math.max(10, XO.deg(tinh().f) * 1.15); }, ymax: function () { return tinh().d.Tp * 1.15 / 1e6; }, tx: 'φ (độ)', ty: 'T (kN·m)', nx: 5 });
      Q.duong(function () {
        var v = tinh(), p = [], i, L = [{ ri: 0, ro: st.r, G: v.G, ty: st.ty }], m = XO.deg(v.f); for (i = 0; i <= 100; i++) { var f = m * i / 100; p.push([f, XO.lop(XO.rad(f) / st.L, L).T / 1e6]); } return p;
      }, C.purple);
      Q.duong(function () { var v = tinh(); return [[XO.deg(v.f), v.T / 1e6], [XO.deg(v.fr), 0]]; }, C.red);
      CO.draw(board, function () { var v = tinh(); return [CH05.tron([Q.X(XO.deg(v.fr)), Q.Y(0)], 0.13, 24)]; }, { color: C.red, width: 2, fill: C.red, opacity: 1 });
    }
    B.build(draw); ve(); CH05.giuKhung(ui, B, [-6, 6.2, 7.6, -7]);
    el.__debug = function () { return st; };
  });
})();
