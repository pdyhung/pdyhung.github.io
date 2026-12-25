/* ch02_b4 — Phân bố σv theo bán kính (Lamé) so với công thức thành mỏng. */
(function () {
  'use strict';
  GeoWidget.register('ch02_b4', function (ui, el) {
    var dau = { ri: 50, t: 25, p: 20 }, st = Object.assign({}, dau), B, s = {};
    function so(x, d) { return CO.s(x, d == null ? 2 : d); }
    s.ri = ui.slider({ label: 'Bán kính trong ri', min: 10, max: 500, step: 1, value: st.ri, unit: 'mm', onInput: function (v) { st.ri = v; ve(); } });
    s.t = ui.slider({ label: 'Chiều dày t', min: 1, max: 100, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; ve(); } });
    s.p = ui.slider({ label: 'Áp suất trong p', min: 0, max: 100, step: 0.5, value: st.p, decimals: 1, unit: 'MPa', onInput: function (v) { st.p = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(s).forEach(function (k) { s[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['dt', 'Di/t'], ['mx', 'Lamé: σv mặt trong (MPa)'], ['mn', 'Lamé: σv mặt ngoài (MPa)'], ['th', 'p·Di/2t (MPa)'], ['tb', 'p·Dtb/2t (MPa)'], ['e1', 'Sai số dùng Di'], ['e2', 'Sai số dùng Dtb']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.6, 12.4, 11.2, -2.6], keepAspect: false, ratio: 0.75, aria: 'Đồ thị ứng suất vòng theo bán kính', hint: 'Trục ngang: từ mặt trong tới mặt ngoài' });
    function tinh() {
      var ro = st.ri + st.t, a = XO.lame(st.p, st.ri, ro, st.ri).st, b = XO.lame(st.p, st.ri, ro, ro).st;
      var thin = st.p * 2 * st.ri / (2 * st.t), tb = st.p * (2 * st.ri + st.t) / (2 * st.t);
      return { ro: ro, max: a, min: b, thin: thin, tb: tb };
    }
    function top() { return Math.max(tinh().max, tinh().tb, 1e-6) * 1.12; }
    var X = function (x) { return 10 * x; }, Y = function (v) { return 10 * v / top(); };
    function ve() {
      var r = tinh(), pct = function (v) { return r.max > 0 ? so((v / r.max - 1) * 100, 2) + ' %' : '—'; };
      out('dt', so(2 * st.ri / st.t, 1) + (2 * st.ri / st.t >= 20 ? ' (thành mỏng)' : ' (thành dày)'));
      out('mx', so(r.max)); out('mn', so(r.min)); out('th', so(r.thin)); out('tb', so(r.tb)); out('e1', pct(r.thin)); out('e2', pct(r.tb));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [10.6, 0]], [[0, 0], [0, 10.6]]], { color: C.text, width: 1.6 });
      CO.text(board, [0, -0.7], 'mặt trong', C.muted, { fontSize: 13, anchorX: 'left' });
      CO.text(board, [10, -0.7], 'mặt ngoài', C.muted, { fontSize: 13, anchorX: 'right' });
      CO.text(board, [0.2, 10.8], 'σ (MPa)', C.muted, { fontSize: 13, anchorX: 'left' });
      CO.vach(board, 'y', 10, top, C.muted, { n: 5 });
      var curve = function (k, sign) { return function () { var r = tinh(), p = []; for (var i = 0; i <= 40; i++) { var v = XO.lame(st.p, st.ri, r.ro, st.ri + st.t * i / 40)[k] * sign; p.push([X(i / 40), Y(v)]); } return [p]; }; };
      CO.draw(board, curve('st', 1), { color: C.green, width: 3.5 });
      CO.draw(board, curve('sr', -1), { color: C.red, width: 2 });
      CO.draw(board, function () { var y = Y(tinh().thin); return [[[0, y], [10, y]]]; }, { color: C.blue, width: 2, dash: 2 });
      CO.draw(board, function () { var y = Y(tinh().tb); return [[[0, y], [10, y]]]; }, { color: C.orange, width: 2, dash: 3 });
      [['σv (Lamé)', C.green, 0], ['−σr', C.red, 1], ['pDi/2t', C.blue, 2], ['pDtb/2t', C.orange, 3]].forEach(function (q) {
        CO.text(board, [2.6 + 2.35 * q[2], 11.8], q[0], q[1], { fontSize: 13, anchorX: 'left' });
      });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({}, st, tinh()); };
  });
})();
