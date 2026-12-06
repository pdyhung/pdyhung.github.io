/* ch08_khoi_luong_rieng.js — Khối lượng riêng và hỗn hợp: ρ = m/V ; ρ_hh = (m_A + m_B)/(V_A + V_B). */
(function () {
  'use strict';
  var G = 9.8;
  var MAT = [['kk', 'Không khí', 1.2], ['dau', 'Dầu hỏa', 800], ['etanol', 'Rượu etanol', 790], ['nuoc', 'Nước', 1000], ['bien', 'Nước biển', 1025], ['glix', 'Glixerin', 1260],
    ['nhom', 'Nhôm', 2700], ['sat', 'Sắt', 7870], ['dong', 'Đồng', 8960], ['bac', 'Bạc', 10500], ['chi', 'Chì', 11340], ['hg', 'Thủy ngân', 13600], ['vang', 'Vàng', 19300]];
  function rho(k) { for (var i = 0; i < MAT.length; i++) if (MAT[i][0] === k) return MAT[i][2]; return 1000; }
  function nm(k) { for (var i = 0; i < MAT.length; i++) if (MAT[i][0] === k) return MAT[i][1]; return k; }
  function nf(x) { var a = Math.abs(x), d = a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 4; return GeoWidget.fmt(x, d); }
  GeoWidget.register('ch08_khoi_luong_rieng', function (ui, el) {
    var D0 = { a: 'nuoc', b: 'dau', va: 3, vb: 2 };
    var st = { a: D0.a, b: D0.b, va: D0.va, vb: D0.vb };
    var opts = MAT.map(function (m) { return [m[0], m[1] + ' (' + GeoWidget.fmt(m[2], 1) + ' kg/m³)']; });
    var sa = ui.select({ label: 'Chất A', value: st.a, options: opts, onChange: function (v) { st.a = v; refresh(); } });
    var sva = ui.slider({ label: 'Thể tích V_A', min: 0.1, max: 6, step: 0.1, value: st.va, decimals: 1, unit: 'L', onInput: function (v) { st.va = v; refresh(); } });
    var sb = ui.select({ label: 'Chất B', value: st.b, options: opts, onChange: function (v) { st.b = v; refresh(); } });
    var svb = ui.slider({ label: 'Thể tích V_B', min: 0.1, max: 6, step: 0.1, value: st.vb, decimals: 1, unit: 'L', onInput: function (v) { st.vb = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D0.a; st.b = D0.b; st.va = D0.va; st.vb = D0.vb; sa.value = D0.a; sb.value = D0.b; sva.set(D0.va); svb.set(D0.vb); refresh(); }, 'btn secondary');
    var out = ui.readout([['mA', 'Khối lượng m_A = ρ_A·V_A'], ['mB', 'Khối lượng m_B = ρ_B·V_B'], ['M', 'Tổng khối lượng m_A + m_B'], ['V', 'Tổng thể tích V_A + V_B'],
      ['rho', 'Khối lượng riêng hỗn hợp ρ_hh'], ['d', 'Trọng lượng riêng hỗn hợp d = ρ_hh·g'], ['chk', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 7.2, 8.5, -1], keepAspect: false, ratio: 0.85, maxH: 420, aria: 'Bình chứa hai chất, độ dày mỗi lớp tỉ lệ với thể tích', hint: 'Chọn chất và đổi thể tích · lớp đặc hơn nằm dưới' });
    function calc() {
      var ra = rho(st.a), rb = rho(st.b), Va = st.va / 1000, Vb = st.vb / 1000;
      var mA = ra * Va, mB = rb * Vb, M = mA + mB, V = Va + Vb;
      return { ra: ra, rb: rb, mA: mA, mB: mB, M: M, V: V, rho: M / V };
    }
    function refresh() {
      var c = calc();
      out('mA', nf(c.mA) + ' kg'); out('mB', nf(c.mB) + ' kg'); out('M', nf(c.M) + ' kg'); out('V', GeoWidget.fmt(c.V * 1000, 2) + ' L = ' + GeoWidget.fmt(c.V, 4) + ' m³');
      out('rho', nf(c.rho) + ' kg/m³'); out('d', nf(c.rho * G) + ' N/m³');
      var lo = Math.min(c.ra, c.rb), hi = Math.max(c.ra, c.rb);
      out('chk', lo === hi ? 'hai chất cùng ρ nên ρ_hh bằng ρ đó' : 'ρ_hh nằm giữa ' + nf(lo) + ' và ' + nf(hi) + ' (gần chất có thể tích lớn hơn)');
      if (B && B.board) B.build(draw);
    }
    function draw(board, C) {
      var c = calc(), k = 6.2 / Math.max(6, c.V * 1000), T = 6.8;
      board.create('curve', [[0, 0, 8, 8], [T, 0, 0, T]], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      var layers = [{ n: 'A', k: st.a, r: c.ra, v: st.va, f: C.fillBlue, s: C.blue }, { n: 'B', k: st.b, r: c.rb, v: st.vb, f: C.fillOrange, s: C.orange }];
      layers.sort(function (p, q) { return q.r - p.r; });
      var y = 0;
      layers.forEach(function (L) {
        var h = L.v * k;
        board.create('polygon', [[0, y], [8, y], [8, y + h], [0, y + h]], { vertices: { visible: false }, fillColor: L.f, borders: { strokeColor: L.s, strokeWidth: 1 }, fixed: true, highlight: false });
        if (h > 0.45) board.create('text', [0.3, y + h / 2 - 0.1, L.n + ': ' + nm(L.k) + ' · ' + GeoWidget.fmt(L.v, 1) + ' L · ρ = ' + nf(L.r)], { fontSize: 13, color: C.text, fixed: true });
        y += h;
      });
      board.create('segment', [[0, y], [8, y]], { strokeColor: C.purple, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
      board.create('text', [7.8, y + 0.1, 'ρ_hh = ' + nf(c.rho) + ' kg/m³'], { fontSize: 13, color: C.purple, anchorX: 'right', anchorY: 'bottom', fixed: true });
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var c = calc(); return { a: st.a, b: st.b, va: st.va, vb: st.vb, mA: c.mA, mB: c.mB, M: c.M, rho: c.rho }; };
  });
})();
