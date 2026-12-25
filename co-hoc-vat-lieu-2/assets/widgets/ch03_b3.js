/* ch03_b3.js — Mặt cắt ngang: kéo điểm P, mũi tên τ vuông góc bán kính; bảng γ, τ. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch03_b3', function (ui, el) {
    var dau = { r: 30, dp: 2, G: 80, k: 0.7, a: 30 }, st = Object.assign({}, dau), B, pt, sl = {}, sel;
    var R = 3;
    sel = ui.select({ label: 'Vật liệu (G, GPa)', value: '80', options: [['80', 'Thép, G = 80'], ['39', 'Đồng thau, G = 39'], ['27', 'Nhôm, G = 27']], onChange: function (v) { st.G = +v; ve(); } });
    [['r', 'Bán kính ngoài r', 10, 80, 1, 0, 'mm'], ['dp', "Góc xoắn tỉ đối φ'", -4, 4, 0.1, 1, '°/m'], ['k', 'ρ / r của điểm P', 0, 1, 0.01, 2, ''], ['a', 'Góc của bán kính OP', -180, 180, 1, 0, '°']].forEach(function (q) {
      sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[5], unit: q[6], onInput: function (v) { st[q[0]] = v; ve(); } });
    });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = '80'; for (var k in sl) sl[k].set(st[k]); ve(); }, 'btn secondary');
    var out = ui.readout([['rho', 'ρ'], ['g', 'γ tại P'], ['t', 'τ tại P'], ['tm', 'τ max (mặt ngoài)'], ['T', 'Chiều quay của τ']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-4.6, 4.3, 4.6, -4.3], 0.9, 520), ratio: 0.9, maxH: 520, aria: 'Mặt cắt ngang với ứng suất tiếp', hint: 'Kéo điểm đỏ P trên mặt cắt' });
    var fm = function (v, d) { return CO.s(v, d); };
    var P = function () { return [R * st.k * Math.cos(st.a * D), R * st.k * Math.sin(st.a * D)]; };
    function tau() { return st.G * 1000 * st.r * Math.abs(st.dp) * D / 1000; }
    function ve() {
      var tm = tau(), t = st.k * tm;
      out('rho', fm(st.k * st.r, 2) + ' mm');
      out('g', fm(t / (st.G * 1000) * 1e6, 0) + ' μrad');
      out('t', fm(t, 1) + ' MPa');
      out('tm', fm(tm, 1) + ' MPa');
      out('T', st.dp > 0 ? 'ngược chiều kim đồng hồ' : st.dp < 0 ? 'thuận chiều kim đồng hồ' : 'không có ứng suất');
      if (B && B.board) { if (pt) pt.moveTo(P()); B.board.update(); }
    }
    function draw(board, C) {
      CO.draw(board, [CO.shape.circle([0, 0], R)[0]], { color: C.text, width: 2, fill: C.muted, opacity: 0.12 });
      CO.draw(board, [CO.shape.circle([0, 0], R / 2)[0]], { color: C.muted, width: 1, dash: 2 });
      var sc = 1.35; // mũi tên dài nhất (đơn vị hình) ứng với ρ = r
      var dau = function () { return st.dp > 0 ? 1 : st.dp < 0 ? -1 : 0; };
      CO.draw(board, function () { var L = [], a, k; for (a = 0; a < 360; a += 45) for (k = 1; k <= 3; k++) L = L.concat(XO.shape.tt([0, 0], R, R * k / 3, st.a + a + 0, dau() * k / 3, sc)); return L; }, { color: C.orange, width: 1.6 });
      CO.draw(board, function () { return [[[0, 0], P()]]; }, { color: C.red, width: 2, dash: 2 });
      CO.draw(board, function () { return XO.shape.tt([0, 0], R, R * st.k, st.a, dau() * st.k, sc); }, { color: C.red, width: 4 });
      CO.text(board, [0.2, -0.3], 'O', C.text, { fontSize: 14 });
      CO.text(board, function () { var p = P(), u = [Math.cos(st.a * D), Math.sin(st.a * D)]; return [p[0] + 0.4 * u[0], p[1] + 0.4 * u[1]]; }, 'P', C.red, { fontSize: 16 });
      pt = board.create('point', P(), { name: '', size: 6, strokeColor: C.red, fillColor: C.red, withLabel: false });
      pt.on('drag', function () {
        var x = pt.X(), y = pt.Y(), k = Math.min(1, Math.hypot(x, y) / R);
        st.k = Math.round(k * 100) / 100; st.a = Math.round(Math.atan2(y, x) / D); sl.k.set(st.k); sl.a.set(st.a); ve();
      });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
