(function () {
  'use strict';
  /* Widget ch05_xi_r: ứng suất trong cốt thép As theo chiều cao vùng nén tương đối ξ = x/h0 (TCVN 5574:2018).
     – Theo tương thích biến dạng (x = 0,8·c, εb2 = 0,0035): εs = 0,0035(0,8/ξ − 1), σs = Es·εs kẹp trong [−Rsc; Rs].
     – Công thức gần đúng của tiêu chuẩn khi ξ > ξR: σs = (2(1 − ξ)/(1 − ξR) − 1)·Rs, kẹp trong [−Rsc; Rs].
     ξR = 0,8/(1 + εs,el/0,0035). Cấu hình: {"thep":"CB400-V", "xi":0.7} */
  GeoWidget.register('ch05_xi_r', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { thep: cfg.thep || 'CB400-V', xi: cfg.xi != null ? cfg.xi : 0.7 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {};
    W.thep = ui.select({ label: 'Cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k + ' (Rs = ' + L.TCVN_THEP[k].Rs + ' ; Rsc = ' + L.TCVN_THEP[k].Rsc + ' MPa)']; }), onChange: function (v) { st.thep = v; redraw(); } });
    W.xi = ui.slider({ label: 'Chiều cao vùng nén tương đối ξ = x/h₀', min: 0.05, max: 1.15, step: 0.01, decimals: 2, value: st.xi, onInput: function (v) { st.xi = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D0)); W.thep.value = st.thep; W.xi.set(st.xi); redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'εs,el = Rs/Es ; ξR'], ['e', 'Biến dạng thép As (tương thích biến dạng)'], ['s', 'σs: tương thích biến dạng ; công thức tiêu chuẩn (MPa)'], ['k', 'Trường hợp']]);
    var g = {};
    function exact(xi, m) { var e = 0.0035 * (0.8 / xi - 1); return { e: e, s: Math.max(-m.Rsc, Math.min(m.Rs, m.Es * e)) }; }
    function lin(xi, m, xiR) { return xi <= xiR ? m.Rs : L.tcvn.sigmaS(xi, xiR, m); }
    function solve() {
      g.m = L.tcvnMat('B25', st.thep); g.xiR = L.xiR(g.m); g.esel = g.m.Rs / g.m.Es;
      g.ex = exact(st.xi, g.m); g.ln = lin(st.xi, g.m, g.xiR);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.13, 520, 1.22, -520], axis: false, grid: false, keepAspect: false, ratio: 0.66, maxH: 470,
      hint: 'Trục ngang: ξ = x/h₀ · Trục đứng: σs (MPa, dương: kéo) · Liền: tương thích biến dạng · Đứt: công thức tiêu chuẩn', aria: 'Đồ thị ứng suất cốt thép theo chiều cao vùng nén' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), m = g.m, k, i, n = 220;
      for (k = -400; k <= 400; k += 200) { Mh.line([0, k], [1.15, k], { color: C.border, width: 1 }); Mh.text([-0.01, k], F(k, 0), { size: 11, color: C.muted, ax: 'right' }); }
      for (k = 0.2; k <= 1.15; k += 0.2) { Mh.line([k, -450], [k, 450], { color: C.border, width: 1 }); Mh.text([k, -470], F(k, 1), { size: 11, color: C.muted, ay: 'top' }); }
      Mh.line([0, 0], [1.15, 0], { color: C.muted, width: 1.5 }); Mh.line([0, -450], [0, 450], { color: C.muted, width: 1.5 });
      Mh.text([1.14, 30], 'ξ', { size: 13, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0.01, 495], 'σs (MPa)', { size: 12, color: C.muted, ax: 'left' });
      Mh.line([0, m.Rs], [1.15, m.Rs], { color: C.red, width: 1, dash: 2 }); Mh.text([1.15, m.Rs + 12], 'Rs (kéo)', { size: 11, color: C.red, ax: 'right', ay: 'bottom' });
      Mh.line([0, -m.Rsc], [1.15, -m.Rsc], { color: C.blue, width: 1, dash: 2 }); Mh.text([1.15, -m.Rsc - 12], 'Rsc (nén)', { size: 11, color: C.blue, ax: 'right', ay: 'top' });
      var xs = [], ys = [], xl = [], yl = [];
      for (i = 0; i <= n; i++) { var xi = 0.05 + 1.1 * i / n; xs.push(xi); ys.push(exact(xi, m).s); xl.push(xi); yl.push(lin(xi, m, g.xiR)); }
      board.create('curve', [xs, ys], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('curve', [xl, yl], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, fixed: true, highlight: false });
      // ξR
      Mh.line([g.xiR, -450], [g.xiR, 450], { color: C.green, width: 2 });
      Mh.text([g.xiR - 0.01, 430], 'ξR = ' + F(g.xiR, 3), { size: 12, color: C.green, ax: 'right' });
      Mh.text([g.xiR / 2, -300], 'lệch tâm lớn', { size: 12, color: C.green });
      Mh.text([g.xiR + (1.15 - g.xiR) / 2, 250], 'lệch tâm bé', { size: 12, color: C.green });
      // điểm đang xét
      Mh.line([st.xi, -450], [st.xi, 450], { color: C.muted, width: 1, dash: 3 });
      Mh.dot([st.xi, g.ex.s], { color: C.purple, size: 5 });
      Mh.dot([st.xi, g.ln], { color: C.orange, size: 5 });
      Mh.text([st.xi - 0.02, g.ln + (g.ln >= g.ex.s ? 35 : -35)], F(g.ln, 0), { size: 12, color: C.orange, ax: 'right' });
      if (Math.abs(g.ln - g.ex.s) > 25) Mh.text([st.xi + 0.025, g.ex.s + (g.ex.s > g.ln ? 35 : -35)], F(g.ex.s, 0), { size: 12, color: C.purple, ax: 'left' });
    }
    function redraw() {
      solve();
      out('r', F(g.esel * 1000, 3) + '‰ ; ' + F(g.xiR, 3));
      out('e', F(g.ex.e * 1000, 2) + '‰' + (g.ex.e >= g.esel ? ' (≥ εs,el: thép chảy)' : g.ex.e >= 0 ? ' (kéo, chưa chảy)' : ' (nén)'));
      out('s', F(g.ex.s, 0) + ' ; ' + F(g.ln, 0));
      out('k', st.xi <= g.xiR ? 'ξ ≤ ξR: lệch tâm lớn, σs = Rs' : 'ξ > ξR: lệch tâm bé, σs tính theo ξ');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { xiR: g.xiR, sEx: g.ex.s, sLin: g.ln }; };
    redraw();
  });
})();
