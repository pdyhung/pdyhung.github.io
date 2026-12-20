(function () {
  'use strict';
  /* Widget ch09_keo: cấu kiện chữ nhật chịu kéo đúng tâm / lệch tâm theo TCVN 5574:2018 (thép As phía lực kéo đặt lệch về, A's phía kia).
     Lệch tâm bé (e0 ≤ h/2 − a): As = N·e'/(Rs(h0 − a')), A's = N·e/(Rs(h0 − a')), e = h/2 − a − e0, e' = h/2 − a' + e0.
     Lệch tâm lớn: cho trước A's, giải x từ N·e = Rb·b·x(h0 − x/2) + Rsc·A's(h0 − a'), e = e0 − h/2 + a; As = (N + Rsc·A's + Rb·b·x)/Rs.
     Đối chiếu ACI: kéo đúng tâm φPn = 0,9·fy·Ast. Cấu hình: {"b":300,"h":400,"a":40,"B":"B25","thep":"CB400-V","N":400,"M":40,"As2":308} */
  GeoWidget.register('ch09_keo', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 300, h: cfg.h || 400, a: cfg.a || 40, B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V', N: cfg.N != null ? cfg.N : 400, M: cfg.M != null ? cfg.M : 40, As2: cfg.As2 != null ? cfg.As2 : 308 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.b = ui.slider({ label: 'Cạnh b', min: 200, max: 800, step: 25, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h (theo phương lệch tâm)', min: 200, max: 1000, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ')']; }), onChange: function (v) { st.B = v; redraw(); } });
    W.thep = ui.select({ label: 'Cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k + ' (Rs = ' + L.TCVN_THEP[k].Rs + ')']; }), onChange: function (v) { st.thep = v; redraw(); } });
    W.N = ui.slider({ label: 'Lực kéo N (độ lớn)', min: 10, max: 2000, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.M = ui.slider({ label: 'Mômen M', min: 0, max: 400, step: 5, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    W.As2 = ui.slider({ label: 'A\'s cho trước (chỉ dùng khi lệch tâm lớn)', min: 0, max: 2000, step: 1, value: st.As2, unit: 'mm²', onInput: function (v) { st.As2 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['e0', 'e0 = M/N ; h/2 − a'], ['cas', 'Trường hợp'], ['ee', 'e ; e\' (mm)'], ['x', 'Chiều cao vùng nén x ; ξR·h0'], ['As', 'As (phía lực) ; A\'s (phía kia)'], ['aci', 'Đối chiếu kéo đúng tâm: TCVN N/Rs ; ACI N/(0,9·420)']]);
    var g = {};
    function solve() {
      var m = L.tcvnMat(st.B, st.thep), b = st.b, h = st.h, a = st.a, h0 = h - a, za = h0 - a, N = st.N * 1000;
      g.m = m; g.e0 = st.M / st.N * 1000; g.lim = h / 2 - a; g.xR = L.xiR(m) * h0; g.x = null; g.note = '';
      if (g.e0 <= g.lim) {
        g.cas = 'bé'; g.e = h / 2 - a - g.e0; g.e2 = h / 2 - a + g.e0;
        g.As = N * g.e2 / (m.Rs * za); g.As2 = N * g.e / (m.Rs * za);
      } else {
        g.cas = 'lớn'; g.e = g.e0 - h / 2 + a; g.e2 = g.e0 + h / 2 - a; g.As2 = st.As2;
        var rhs = N * g.e - m.Rsc * st.As2 * za, A = m.Rb * b / 2, Bq = -m.Rb * b * h0, disc = Bq * Bq - 4 * A * rhs;
        if (rhs <= 0) { g.x = 0; }
        else if (disc < 0) { g.x = Infinity; }
        else g.x = (-Bq - Math.sqrt(disc)) / (2 * A);
        if (g.x > g.xR) { g.note = 'x > ξR·h0: tăng A\'s'; g.As = NaN; }
        else if (g.x < 2 * a) { g.note = 'x < 2a\': lấy mômen quanh A\'s (bỏ qua A\'s)'; g.As = N * g.e2 / (m.Rs * za); }
        else g.As = (N + m.Rsc * st.As2 + m.Rb * b * g.x) / m.Rs;
      }
      g.Nt = N / m.Rs; g.Na = N / (0.9 * 420);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 1.05, 1.5, -1.05], axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 420,
      hint: 'Mặt cắt dọc của cấu kiện: thép A\'s ở trên, As ở dưới; mũi tên đỏ là lực kéo N đặt lệch tâm e0 so với trục',
      aria: 'Sơ đồ vị trí lực kéo lệch tâm so với hai lớp cốt thép' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), h = st.h, k = 1.3 / Math.max(h, 2 * (g.e0 + 50)), H2 = h / 2 * k, a = st.a * k;
      Mh.poly([[-1.0, -H2], [0.4, -H2], [0.4, H2], [-1.0, H2]], { fill: C.bg, color: C.text, width: 2 });
      Mh.line([-1.0, H2 - a], [0.4, H2 - a], { color: C.blue, width: 4 }); Mh.text([-1.05, H2 - a], 'A\'s', { size: 13, color: C.blue, ax: 'right' });
      Mh.line([-1.0, -H2 + a], [0.4, -H2 + a], { color: C.orange, width: 4 }); Mh.text([-1.05, -H2 + a], 'As', { size: 13, color: C.orange, ax: 'right' });
      Mh.line([-1.2, 0], [0.55, 0], { color: C.muted, width: 1, dash: 3 });
      var yN = -g.e0 * k;
      Mh.force([0.4, yN], [1.15, yN], 'N', { color: C.red, lx: 0.85, ly: 0.09 });
      if (Math.abs(yN) > 0.02) Mh.dim([0.62, 0], [0.62, yN], 'e0', [0.0, 0], { tx: 0.12, ty: 0, size: 12, color: C.red });
      var yAs = -H2 + a, yAs2 = H2 - a;
      if (Math.abs(yN - yAs) > 0.02) Mh.dim([1.25, yN], [1.25, yAs], 'e', [0, 0], { tx: 0.1, ty: 0, size: 12, color: C.orange });
      Mh.dim([-0.3, yN], [-0.3, yAs2], 'e\'', [0, 0], { tx: 0.12, ty: 0, size: 12, color: C.blue });
      if (g.cas === 'lớn' && g.x > 0 && isFinite(g.x)) {
        var xk = Math.min(g.x * k, 2 * H2);
        Mh.poly([[-1.0, H2], [0.4, H2], [0.4, H2 - xk], [-1.0, H2 - xk]], { fill: C.fillBlue, color: C.blue, width: 1 });
      }
      Mh.text([-0.3, -H2 - 0.1], st.b + ' × ' + st.h + ' mm ; lệch tâm ' + g.cas, { size: 12, color: C.muted });
    }
    function redraw() {
      solve();
      out('e0', F(g.e0, 1) + ' mm ; ' + F(g.lim, 0) + ' mm');
      out('cas', g.cas === 'bé' ? 'Kéo lệch tâm bé (N nằm giữa As và A\'s)' : 'Kéo lệch tâm lớn (N nằm ngoài khoảng As – A\'s)');
      out('ee', F(g.e, 1) + ' ; ' + F(g.e2, 1));
      out('x', g.cas === 'bé' ? 'không có vùng nén ; ' + F(g.xR, 1) + ' mm' : F(g.x, 1) + ' mm ; ' + F(g.xR, 1) + ' mm' + (g.note ? ' (' + g.note + ')' : ''));
      out('As', F(g.As, 0) + ' mm² ; ' + F(g.As2, 0) + ' mm²');
      out('aci', F(g.Nt, 0) + ' mm² ; ' + F(g.Na, 0) + ' mm²');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { cas: g.cas, e: g.e, e2: g.e2, x: g.x, As: g.As, As2: g.As2 }; };
    redraw();
  });
})();
