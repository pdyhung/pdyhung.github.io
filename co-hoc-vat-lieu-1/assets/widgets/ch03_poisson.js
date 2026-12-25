/* ch03_poisson.js — Thanh vuông kéo/nén: biến dạng dọc, ngang, thể tích. */
(function () {
  'use strict';
  GeoWidget.register('ch03_poisson', function (ui, el) {
    var MAU = { thep: ['Thép', 200000, 0.3], nhom: ['Nhôm', 69000, 0.33], betong: ['Bê tông', 30000, 0.2], caosu: ['Cao su', 5, 0.49], ban: ['Bần (nút chai)', 20, 0] };
    var dau = { m: 'thep', F: 60, a: 20, L: 200, E: 200000, nu: 0.3 }, st = Object.assign({}, dau), B, Q;
    var sm = ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(MAU).map(function (k) { return [k, MAU[k][0]]; }), onChange: function (v) { st.m = v; st.E = MAU[v][1]; st.nu = MAU[v][2]; st.F = v === 'caosu' ? 0.3 : v === 'ban' ? 1 : v === 'betong' ? -8 : 60; dong(); ve(); } });
    var g = ui.group('Thanh tiết diện vuông');
    function num(k, label, lo, hi, step) { return ui.number({ label: label, value: st[k], min: lo, max: hi, step: step, onChange: function (v) { st[k] = v; ve(); } }, g); }
    var I = { F: num('F', 'Lực P (kN, + kéo, − nén)', -500, 500, 0.1), a: num('a', 'Cạnh a (mm)', 5, 200, 1), L: num('L', 'Chiều dài L (mm)', 20, 2000, 10), E: ui.number({ label: 'E (GPa)', value: st.E / 1000, min: 0.001, max: 300, step: 1, onChange: function (v) { st.E = v * 1000; ve(); } }, g) };
    var sn = ui.slider({ label: 'Hệ số Poisson ν', min: 0, max: 0.5, step: 0.01, value: st.nu, decimals: 2, onInput: function (v) { st.nu = v; ve(); } });
    function dong() { Object.keys(I).forEach(function (k) { I[k].value = k === 'E' ? st.E / 1000 : st[k]; I[k].classList.remove('invalid'); }); sn.set(st.nu); sm.value = st.m; }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'Ứng suất σ'], ['e', 'Biến dạng dọc'], ['en', 'Biến dạng ngang'], ['L', 'Chiều dài mới'], ['a', 'Cạnh mới'], ['V', 'Thể tích đổi']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', keepAspect: false, bbox: [-8.5, 5, 8.5, -5], aria: 'Thanh chịu kéo nén và co giãn ngang' });
    var P = CO.panel(ui);
    function tt() { var s = st.F * 1000 / (st.a * st.a), e = s / st.E; return { s: s, e: e, en: -st.nu * e }; }
    /* phóng đại để thấy: biến dạng dọc lớn nhất vẽ ra 0,3 */
    function k() { var e = Math.abs(tt().e); return e < 1e-12 ? 0 : Math.max(-0.3, Math.min(0.3, tt().e * (e > 0.3 ? 1 : Math.min(300, 0.2 / e)))) / tt().e; }
    var W = 9, H = 3;
    function kich() { var t = tt(), kk = k(); return { w: W * (1 + kk * t.e), h: H * (1 + kk * t.en) }; }
    function mem(x) { return x >= 0 ? '+' : ''; }
    function ve() {
      var t = tt(), dV = (1 + t.e) * Math.pow(1 + t.en, 2) - 1;
      out('s', CO.s(t.s, 2) + ' MPa'); out('e', CO.s(t.e * 1e6, 1) + '·10⁻⁶'); out('en', CO.s(t.en * 1e6, 1) + '·10⁻⁶');
      out('L', CO.s(st.L * (1 + t.e), 4) + ' mm'); out('a', CO.s(st.a * (1 + t.en), 4) + ' mm'); out('V', mem(dV) + CO.s(dV * 100, 4) + '%');
      P('$$\\varepsilon_{ng} = -\\nu\\,\\varepsilon = -' + CO.n(st.nu, 2) + '\\cdot ' + CO.p(t.e * 1e6, 1) + ' = ' + CO.n(t.en * 1e6, 1) + '\\ (10^{-6})$$' + (Math.abs(t.e) > 0.1 ? '<p style="color:var(--muted)">Biến dạng lớn: công thức tuyến tính chỉ còn gần đúng.</p>' : ''));
      Q && Q.setPositionDirectly(JXG.COORDS_BY_USER, [kich().w / 2 - 0, 0]);
      B && B.board.update();
    }
    function rect(w, h) { return [[[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]]]; }
    function draw(board, C) {
      CO.draw(board, rect(W, H), { color: C.muted, width: 1.5, dash: 2 });
      CO.draw(board, function () { var z = kich(); return rect(z.w, z.h); }, { color: C.blue, width: 3, fill: C.blue, opacity: 0.12 });
      [1, -1].forEach(function (d) {
        CO.draw(board, function () {
          var z = kich(), x = d * z.w / 2; if (Math.abs(st.F) < 1e-9) return [];
          var a = [x, 0], b = [x + d * 1.8, 0], p = st.F > 0 ? a : b, q = st.F > 0 ? b : a;
          return [[p, q]].concat(CO.shape.head(q, CO.sub(q, p), 0.45));
        }, { color: C.blue, width: 4 });
      });
      CO.text(board, function () { return [kich().w / 2 + 1.1, 0.6]; }, 'P', C.blue, { fontSize: 17 });
      CO.text(board, [0, -3.2], function () { return 'L mới = ' + CO.s(st.L * (1 + tt().e), 3) + ' mm'; }, C.text);
      CO.text(board, [0, 0], function () { return 'a mới = ' + CO.s(st.a * (1 + tt().en), 4) + ' mm'; }, C.text);
      CO.text(board, [0, 4.2], 'nét đứt: hình ban đầu · biến dạng được phóng đại', C.muted, { fontSize: 13 });
      Q = board.create('point', [kich().w / 2, 0], { name: '', size: 6, color: C.red, showInfobox: false });
      Q.on('drag', function () {
        var w = Math.max(W * 0.7, Math.min(W * 1.3, 2 * Math.abs(Q.X()))), ref = 0.2 / 300;
        var eDraw = w / W - 1, e = Math.abs(eDraw) <= 0.2 ? eDraw / 300 : eDraw;
        if (st.E < 100) e = eDraw;
        st.F = Math.round(e * st.E * st.a * st.a / 1000 * 100) / 100; st.F = Math.max(-500, Math.min(500, st.F)); I.F.value = st.F; ve();
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
