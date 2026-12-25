/* ch03_hooke.js — Đo E từ hai điểm trên đoạn thẳng; năng lượng đàn hồi u_r = diện tích tam giác. */
(function () {
  'use strict';
  GeoWidget.register('ch03_hooke', function (ui, el) {
    var MAU = { thep: ['Thép kết cấu', 200, 250], nhom: ['Nhôm 6061-T6', 69, 240], loxo: ['Thép lò xo', 200, 1200], dong: ['Đồng thau', 105, 180], tudo: ['Tự chọn', 120, 300] };
    var dau = { m: 'thep', E: 200, stl: 250, a: 0.3, b: 0.8 }, st = Object.assign({}, dau), B, PA, PB;
    var sm = ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(MAU).map(function (k) { return [k, MAU[k][0]]; }), onChange: function (v) { st.m = v; st.E = MAU[v][1]; st.stl = MAU[v][2]; dong(); ve(); } });
    var sE = ui.slider({ label: 'Môđun đàn hồi E', min: 10, max: 250, step: 1, value: st.E, decimals: 0, unit: 'GPa', onInput: function (v) { st.E = v; st.m = 'tudo'; sm.value = 'tudo'; ve(); } });
    var sS = ui.slider({ label: 'Giới hạn tỉ lệ', min: 50, max: 1500, step: 5, value: st.stl, decimals: 0, unit: 'MPa', onInput: function (v) { st.stl = v; st.m = 'tudo'; sm.value = 'tudo'; ve(); } });
    var g = ui.group('Hai điểm đo (MPa)');
    var iA = ui.number({ label: 'σ tại A', value: 75, min: 0, max: 1500, step: 1, onChange: function (v) { st.a = Math.min(1, v / st.stl); ve(); } }, g);
    var iB = ui.number({ label: 'σ tại B', value: 200, min: 0, max: 1500, step: 1, onChange: function (v) { st.b = Math.min(1, v / st.stl); ve(); } }, g);
    function dong() { sE.set(st.E); sS.set(st.stl); sm.value = st.m; }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Điểm A'], ['B', 'Điểm B'], ['E', 'E = Δσ/Δε'], ['tl', 'ε tại giới hạn tỉ lệ'], ['u', 'u_r = σ²/(2E)']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', keepAspect: false, bbox: [-1.7, 11.2, 11.6, -3.2], aria: 'Đoạn đàn hồi và hai điểm đo' });
    var P = CO.panel(ui);
    var etl = function () { return st.stl / (st.E * 1000); };
    var X = function (e) { return 10 * e / (1.3 * etl()); }, Y = function (s) { return 9.2 * s / (1.25 * st.stl); };
    function pt(k) { var s = st[k] * st.stl; return { s: s, e: s / (st.E * 1000) }; }
    function ve() {
      var a = pt('a'), b = pt('b'), d = b.e - a.e;
      iA.value = +a.s.toFixed(1); iB.value = +b.s.toFixed(1);
      out('A', 'ε = ' + CO.s(a.e * 1000, 3) + '·10⁻³; σ = ' + CO.s(a.s, 1) + ' MPa');
      out('B', 'ε = ' + CO.s(b.e * 1000, 3) + '·10⁻³; σ = ' + CO.s(b.s, 1) + ' MPa');
      out('E', Math.abs(d) < 1e-9 ? 'hai điểm trùng nhau' : CO.s((b.s - a.s) / d / 1000, 1) + ' GPa');
      out('tl', CO.s(etl() * 1000, 3) + '·10⁻³');
      var u = st.stl * st.stl / (2 * st.E * 1000);
      out('u', CO.s(u, 3) + ' MJ/m³');
      P('$$u_r=\\frac{\\sigma_{tl}^2}{2E}=\\frac{' + CO.n(st.stl, 0) + '^2}{2\\cdot' + CO.n(st.E * 1000, 0) + '}=' + CO.n(u, 3) + '\\ \\text{MPa}$$');
      PA && PA.setPositionDirectly(JXG.COORDS_BY_USER, [X(a.e), Y(a.s)]); PB && PB.setPositionDirectly(JXG.COORDS_BY_USER, [X(b.e), Y(b.s)]);
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [11, 0]], [[0, 0], [0, 10]]], { color: C.text, width: 1.6 });
      CO.text(board, [5.5, -1.35], 'biến dạng ε (×10⁻³)', C.muted, { fontSize: 13 });
      CO.text(board, [0.2, 10.5], 'σ (MPa)', C.muted, { fontSize: 13, anchorX: 'left' });
      CO.vach(board, 'x', 10, function () { return 1.3 * etl() * 1000; }, C.muted); CO.vach(board, 'y', 9.2, function () { return 1.25 * st.stl; }, C.muted);
      CO.draw(board, function () { return [[[0, 0], [X(etl()), 0], [X(etl()), Y(st.stl)], [0, 0]]]; }, { color: C.purple, width: 1, fill: C.purple, opacity: 0.14 });
      CO.draw(board, function () { return [[[0, 0], [X(etl()), Y(st.stl)]]]; }, { color: C.blue, width: 3.5 });
      CO.draw(board, function () { return [[[X(etl()), Y(st.stl)], [X(1.28 * etl()), Y(st.stl * 1.04)]]]; }, { color: C.muted, width: 2, dash: 2 });
      CO.draw(board, function () { var a = pt('a'), b = pt('b'); return [[[X(a.e), Y(a.s)], [X(b.e), Y(a.s)], [X(b.e), Y(b.s)]]]; }, { color: C.orange, width: 2, dash: 2 });
      CO.text(board, function () { var a = pt('a'), b = pt('b'); return [(X(a.e) + X(b.e)) / 2, Y(a.s) - 0.4]; }, 'Δε', C.orange);
      CO.text(board, function () { var a = pt('a'), b = pt('b'); return [X(b.e) + 0.45, (Y(a.s) + Y(b.s)) / 2]; }, 'Δσ', C.orange);
      CO.text(board, function () { return [X(etl()) - 1.3, 0.55]; }, 'u<sub>r</sub>', C.purple, { fontSize: 15 });
      CO.text(board, function () { return [X(etl()) - 0.2, Y(st.stl) + 0.45]; }, 'σ<sub>tl</sub>', C.blue);
      var mk = function (k, ten) {
        var p = pt(k), q = board.create('point', [X(p.e), Y(p.s)], { name: ten, size: 6, color: C.red, showInfobox: false, label: { offset: [-16, 12], color: C.red } });
        q.on('drag', function () { var v = (q.X() * 1.3 * etl() / 10) * st.E * 1000; st[k] = Math.max(0, Math.min(1, v / st.stl)); ve(); });
        return q;
      };
      PA = mk('a', 'A'); PB = mk('b', 'B');
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
