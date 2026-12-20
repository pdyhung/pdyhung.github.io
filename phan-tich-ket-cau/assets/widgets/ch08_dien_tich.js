(function () {
  'use strict';
  /* Hai định lý diện tích mômen: diện tích M/EI giữa A và B, trọng tâm, θ_B/A, t_B/A, t_A/B; tiếp tuyến tại A trên đường đàn hồi. */
  var CASES = {
    cant_P: { name: 'Công xôn 3 m, lực 20 kN ở đầu', d: { L: 3, sup: [[0, 'fixed']], loads: [{ t: 'P', x: 3, P: 20 }] }, A: 0, B: 3 },
    cant_w: { name: 'Công xôn 3 m, tải đều 8 kN/m', d: { L: 3, sup: [[0, 'fixed']], loads: [{ t: 'w', a: 0, b: 3, w: 8 }] }, A: 0, B: 3 },
    ss_P: { name: 'Dầm đơn giản 6 m, 30 kN giữa nhịp', d: { L: 6, sup: [[0, 'pin'], [6, 'roller']], loads: [{ t: 'P', x: 3, P: 30 }] }, A: 3, B: 0 },
    ss_w: { name: 'Dầm đơn giản 6 m, tải đều 10 kN/m', d: { L: 6, sup: [[0, 'pin'], [6, 'roller']], loads: [{ t: 'w', a: 0, b: 6, w: 10 }] }, A: 3, B: 6 },
    ss_a: { name: 'Dầm đơn giản 8 m, 24 kN cách gối trái 2 m', d: { L: 8, sup: [[0, 'pin'], [8, 'roller']], loads: [{ t: 'P', x: 2, P: 24 }] }, A: 0, B: 8 },
    oh: { name: 'Dầm gối 0 và 4 m, đầu thừa 2 m, 10 kN ở mút', d: { L: 6, sup: [[0, 'pin'], [4, 'roller']], loads: [{ t: 'P', x: 6, P: 10 }] }, A: 4, B: 6 }
  };
  GeoWidget.register('ch08_dien_tich', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var st = { k: cfg.k || 'cant_P', EI: cfg.EI || 20000 };
    st.A = CASES[st.k].A; st.B = CASES[st.k].B;
    ui.select({ label: 'Dầm', value: st.k, options: Object.keys(CASES).map(function (k) { return [k, CASES[k].name]; }), onChange: function (v) { st.k = v; st.A = CASES[v].A; st.B = CASES[v].B; sA.set(st.A); sB.set(st.B); redraw(); } });
    var sA = ui.slider({ label: 'Điểm A (vẽ tiếp tuyến)', min: 0, max: 8, step: 0.05, value: st.A, decimals: 2, unit: 'm', onInput: function (v) { st.A = v; redraw(); } });
    var sB = ui.slider({ label: 'Điểm B', min: 0, max: 8, step: 0.05, value: st.B, decimals: 2, unit: 'm', onInput: function (v) { st.B = v; redraw(); } });
    ui.slider({ label: 'Độ cứng EI', min: 5000, max: 60000, step: 1000, value: st.EI, unit: 'kN·m²', onInput: function (v) { st.EI = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.A = CASES[st.k].A; st.B = CASES[st.k].B; sA.set(st.A); sB.set(st.B); redraw(); }, 'btn secondary');
    var out = ui.readout([['ar', 'Diện tích M/EI từ A đến B'], ['xb', 'Trọng tâm cách B'], ['th', 'θ_B − θ_A (bộ giải)'], ['t', 't_B/A = diện tích · x̄_B'], ['tc', 'Kiểm tra: v_B − v_A − θ_A(x_B − x_A)'], ['ta', 't_A/B = diện tích·(x̄ − x_A) | kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 7.4, 11, -5.2], axis: false, grid: false, keepAspect: false, ratio: 0.85, maxH: 520,
      hint: 'Giữa: biểu đồ M/EI, phần tô cam là diện tích từ A đến B, vạch tím là trọng tâm. Dưới: đường đàn hồi phóng đại, tiếp tuyến tại A (cam), đoạn đỏ là t_B/A.', aria: 'Định lý diện tích mômen' });
    var bm, c;
    function calc() {
      var cs = CASES[st.k], d = JSON.parse(JSON.stringify(cs.d)); d.EI = st.EI;
      var L = d.L, a = Math.min(st.A, L), b = Math.min(st.B, L); d.extra = [a, b];
      bm = GeoWidget.ch08.beam(d);
      var n = 600, A = 0, Sx = 0, h = (b - a) / n;
      for (var i = 0; i < n; i++) { var x = a + (i + 0.5) * h, f = bm.M(x) / st.EI * h; A += f; Sx += f * x; }
      var xc = Math.abs(A) > 1e-15 ? Sx / A : (a + b) / 2;
      return { d: d, L: L, a: a, b: b, A: A, xc: xc, tBA: A * (b - xc), tAB: A * (xc - a), chk: bm.v(b) - bm.v(a) - bm.th(a) * (b - a), chkA: bm.v(a) - bm.v(b) - bm.th(b) * (a - b), dth: bm.th(b) - bm.th(a) };
    }
    function draw(board, C) {
      var L = c.L, sx = 10 / L, X = function (x) { return x * sx; }, M = GeoWidget.mech(board, C), i, N = 240;
      GeoWidget.ch08.drawBeam(board, C, c.d, 5.6, sx, 0.26);
      var y0 = 1.9, mm = 1e-12; for (i = 0; i <= N; i++) mm = Math.max(mm, Math.abs(bm.M(L * i / N)));
      var ky = 1.5 / mm, pts = [];
      for (i = 0; i <= N; i++) { var x = L * i / N; pts.push([X(x), y0 + bm.M(x) * ky]); }
      M.line([X(0), y0], [X(L), y0], { color: C.muted, width: 1 });
      var lo = Math.min(c.a, c.b), hi = Math.max(c.a, c.b);
      if (hi - lo > 1e-6) { var sh = [[X(lo), y0]]; for (i = 0; i <= 80; i++) { var xx = lo + (hi - lo) * i / 80; sh.push([X(xx), y0 + bm.M(xx) * ky]); } sh.push([X(hi), y0]); M.poly(sh, { fill: C.orange, opacity: 0.35, color: C.orange, width: 1 }); }
      board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
      M.text([X(0) - 0.2, y0 + 1.75], 'M/EI', { color: C.blue, size: 12, ax: 'left' });
      if (hi - lo > 1e-6 && c.xc > -0.5 && c.xc < L + 0.5) { M.line([X(c.xc), y0 - 1.6], [X(c.xc), y0 + 1.6], { color: C.purple, width: 1.5, dash: 2 }); M.text([X(c.xc), y0 - 1.85], 'trọng tâm', { color: C.purple, size: 11 }); }
      var vm = 1e-12; for (i = 0; i <= N; i++) vm = Math.max(vm, Math.abs(bm.v(L * i / N)));
      var kd = 1.6 / vm, yb = -2.6, Y = function (v) { return yb + v * kd; };
      M.line([X(0), yb], [X(L), yb], { color: C.border, width: 1, dash: 2 });
      var cp = []; for (i = 0; i <= N; i++) { var x2 = L * i / N; cp.push([X(x2), Y(bm.v(x2))]); }
      board.create('curve', [cp.map(function (p) { return p[0]; }), cp.map(function (p) { return p[1]; })], { strokeColor: C.text, strokeWidth: 2.6, fixed: true, highlight: false });
      var va = bm.v(c.a), ta = bm.th(c.a), tan = function (x) { return Y(va + ta * (x - c.a)); };
      M.line([X(-0.03 * L), tan(-0.03 * L)], [X(1.03 * L), tan(1.03 * L)], { color: C.orange, width: 1.5 });
      M.line([X(c.b), tan(c.b)], [X(c.b), Y(bm.v(c.b))], { color: C.red, width: 3.5 });
      M.dot([X(c.a), Y(va)], { size: 4, color: C.orange }); M.dot([X(c.b), Y(bm.v(c.b))], { size: 4, color: C.red });
      M.text([X(c.a), Y(va) + 0.4], 'A', { color: C.orange, size: 13 }); M.text([X(c.b) + 0.3, Y(bm.v(c.b)) - 0.3], 'B', { color: C.red, size: 13 });
      M.text([X(L / 2), -4.9], 'đường đàn hồi (phóng đại) và tiếp tuyến tại A', { color: C.muted, size: 11 });
    }
    function redraw() {
      c = calc();
      out('ar', GeoWidget.fmt(c.A * 1000, 4) + '·10⁻³ rad');
      out('xb', Math.abs(c.b - c.a) > 1e-6 ? GeoWidget.fmt(c.b - c.xc, 3) + ' m (dương: trọng tâm bên trái B)' : '—');
      out('th', GeoWidget.fmt(c.dth * 1000, 4) + '·10⁻³ rad');
      out('t', GeoWidget.fmt(c.tBA * 1000, 3) + ' mm');
      out('tc', GeoWidget.fmt(c.chk * 1000, 3) + ' mm');
      out('ta', GeoWidget.fmt(c.tAB * 1000, 3) + ' | ' + GeoWidget.fmt(c.chkA * 1000, 3) + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, c: { A: c.A, xc: c.xc, tBA: c.tBA, chk: c.chk, tAB: c.tAB, chkA: c.chkA, dth: c.dth } }; };
  });
})();
