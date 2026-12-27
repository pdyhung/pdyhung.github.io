/* dam-widgets.js — gộp từ cvl4_src/widgets/*.js */
/* w1_do_vong.js — do_vong (dầm → M, θ, y), tich_phan (tìm hằng số tích phân bằng điều kiện biên). Đơn vị: kN, m; E (GPa), I (10⁶ mm⁴) → EI (kN·m²) = E·I. */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* dầm mẫu: f(L, tải, EI) → [nhãn, giá trị độ võng lớn nhất theo công thức (m), vị trí] */
  var P4 = {
    dd_P: { name: 'Dầm đơn giản, lực P', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'P', x: 3, P: 40 }],
      formula: function (b) { var l = b.loads[0], L = b.L, a = l.x; if (Math.abs(a - L / 2) > 1e-6) return null; return ['PL³/(48EI)', l.P * L * L * L / 48]; } },
    dd_q: { name: 'Dầm đơn giản, tải đều q', L: 8, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 8 }], loads: [{ t: 'q', x1: 0, x2: 8, w1: 12, w2: 12 }],
      formula: function (b) { var l = b.loads[0]; return ['5qL⁴/(384EI)', 5 * l.w1 * Math.pow(b.L, 4) / 384]; } },
    dd_C: { name: 'Dầm đơn giản, ngẫu lực ở đầu phải', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'C', x: 6, C: -60 }],
      formula: function (b) { var l = b.loads[0]; return ['M₀L²/(9√3·EI)', Math.abs(l.C) * b.L * b.L / (9 * Math.sqrt(3))]; } },
    cx_P: { name: 'Công xôn, lực P ở đầu tự do', L: 3, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'P', x: 3, P: 20 }],
      formula: function (b) { var l = b.loads[0]; if (Math.abs(l.x - b.L) > 1e-6) return null; return ['PL³/(3EI)', l.P * Math.pow(b.L, 3) / 3]; } },
    cx_q: { name: 'Công xôn, tải đều q', L: 3, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'q', x1: 0, x2: 3, w1: 10, w2: 10 }],
      formula: function (b) { var l = b.loads[0]; return ['qL⁴/(8EI)', l.w1 * Math.pow(b.L, 4) / 8]; } },
    cx_r: { name: 'Công xôn, tải tam giác (lớn ở ngàm)', L: 3, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'q', x1: 0, x2: 3, w1: 30, w2: 0 }],
      formula: function (b) { var l = b.loads[0]; return ['q₀L⁴/(30EI)', l.w1 * Math.pow(b.L, 4) / 30]; } },
    vd_m8: { name: 'Công xôn của bài giảng (lực + tải tam giác)', L: 3, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'P', x: 1, P: 20 }, { t: 'q', x1: 1, x2: 2, w1: 0, w2: 90 }] },
    cau: { name: 'Dầm cầu: tải đều + xe ở giữa nhịp', L: 36, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 36 }], loads: [{ t: 'q', x1: 0, x2: 36, w1: 3.65, w2: 3.65 }, { t: 'P', x: 18, P: 8.9 }] }
  };
  DAM.P4 = P4;

  /* ============ do_vong ============ */
  GeoWidget.register('do_vong', function (ui, el) {
    var names = (el.getAttribute('data-preset') || 'dd_P').split(',');
    var st = { p: names[0], x: 0, E: +(el.getAttribute('data-e') || 200), I: +(el.getAttribute('data-i') || 100), rows: el.getAttribute('data-rows') || 'Mty' }, spec, beam;
    if (names.length > 1) ui.select({ label: 'Chọn dầm', options: names.map(function (n) { return [n, P4[n].name]; }), value: st.p, onChange: function (v) { st.p = v; load(); } });
    var box = document.createElement('div'); box.style.display = 'grid'; box.style.gap = '10px'; ui.side.appendChild(box);
    var xs = ui.slider({ label: 'Điểm khảo sát x', min: 0, max: 1, step: 0.01, value: 0, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; draw(); } });
    ui.slider({ label: 'Mô đun đàn hồi E', min: 10, max: 210, step: 1, value: st.E, decimals: 0, unit: 'GPa', onInput: function (v) { st.E = v; rebuild(); } });
    ui.slider({ label: 'Mômen quán tính I', min: 1, max: Math.max(1000, 3 * st.I), step: 1, value: st.I, decimals: 0, unit: '10⁶ mm⁴', onInput: function (v) { st.I = v; rebuild(); } });
    var out = ui.readout([['EI', 'EI (kN·m²)'], ['M', 'M(x) (kN·m)'], ['t', 'θ(x) (rad)'], ['y', 'y(x) (mm)'], ['ym', 'y lớn nhất (mm) tại'], ['fm', 'Công thức'], ['r', 'Tỉ số L / |y|max']]);
    var nrow = st.rows.length, S = new DAM.Svg(ui.stage, 640, 190 + nrow * 118, 'Dầm, biểu đồ mômen, góc xoay và độ võng');
    function load() {
      spec = clone(P4[st.p]); spec.formula = P4[st.p].formula; box.innerHTML = '';
      spec.loads.forEach(function (l, i) {
        var big = Math.max(5, Math.abs(l.P || l.w2 || l.w1 || l.C || 10)), nm, s;
        if (l.t === 'P') s = ui.slider({ label: 'Lực P' + (spec.loads.length > 1 ? i + 1 : ''), min: -2 * big, max: 2 * big, step: big / 40, value: l.P, decimals: 1, unit: 'kN', onInput: function (v) { l.P = v; rebuild(); } });
        else if (l.t === 'q') { var mq = Math.max(l.w1, l.w2) || 1; l.k1 = l.w1 / mq; l.k2 = l.w2 / mq; s = ui.slider({ label: 'Tải q' + (spec.loads.length > 1 ? i + 1 : '') + ' (lớn nhất)', min: 0, max: 2 * big, step: big / 40, value: mq, decimals: 1, unit: 'kN/m', onInput: function (v) { l.w1 = l.k1 * v; l.w2 = l.k2 * v; rebuild(); } }); }
        else s = ui.slider({ label: 'Ngẫu lực M₀ (dương: ngược chiều kim đồng hồ)', min: -2 * big, max: 2 * big, step: big / 40, value: -l.C, decimals: 1, unit: 'kN·m', onInput: function (v) { l.C = -v; rebuild(); } });
        box.appendChild(ui.side.lastChild);
        if (l.t === 'P') { ui.slider({ label: '  vị trí lực', min: 0, max: spec.L, step: spec.L / 100, value: l.x, decimals: 2, unit: 'm', onInput: function (v) { l.x = v; rebuild(); } }); box.appendChild(ui.side.lastChild); }
      });
      xs.input.max = spec.L; xs.input.step = spec.L / 200; st.x = Math.min(st.x || spec.L / 2, spec.L); xs.set(st.x);
      rebuild();
    }
    function rebuild() {
      beam = new DAM.Beam({ L: spec.L, sup: spec.sup, loads: spec.loads.filter(function (l) { return !(l.t === 'q' && Math.max(l.w1, l.w2) < 1e-12); }) });
      draw();
    }
    function at(arr, xa, x) { var n = xa.length - 1, k = Math.min(n - 1, Math.floor(x / spec.L * n)), t = (x - xa[k]) / (xa[k + 1] - xa[k] || 1); return arr[k] + (arr[k + 1] - arr[k]) * t; }
    function draw() {
      S.clear(); var m = 74, L = beam.L, X = function (x) { return m + (640 - 2 * m) * x / L; }, EI = st.E * st.I;
      var e = beam.elastic(EI, 400), ymm = e.y.map(function (v) { return v * 1000; });
      var im = 0; ymm.forEach(function (v, k) { if (Math.abs(v) > Math.abs(ymm[im])) im = k; });
      var amp = 30 / (Math.abs(ymm[im]) || 1);
      var yb = DAM.drawBeam(S, beam, X, 86, { showR: true, defl: e.x.map(function (x, k) { return [x, -ymm[k] * amp]; }) });
      var y = yb, gs = {};
      st.rows.split('').forEach(function (r) {
        if (r === 'M') gs.M = DAM.drawDiagram(S, beam, X, y, 110, 'M', {});
        else if (r === 't') { var sc = 1000; gs.t = DAM.drawCurve(S, X, e.x, e.th.map(function (t) { return t * sc; }), y, 110, { color: C.purple, label: 'θ (10⁻³ rad)' }); gs.t.sc = sc; }
        else gs.y = DAM.drawCurve(S, X, e.x, ymm, y, 110, { color: C.green, label: 'y (mm)' });
        y += 118;
      });
      var top = yb;
      S.line(X(st.x), 30, X(st.x), y - 8, C.red, 1.4, '5 4');
      var Mx = beam.VM(st.x, 1).M, tx = at(e.th, e.x, st.x), yx = at(ymm, e.x, st.x);
      if (gs.M) S.circle(X(st.x), gs.M.Y(Mx), 4, C.red, 1.5, C.red, 1);
      if (gs.t) S.circle(X(st.x), gs.t.Y(tx * 1000), 4, C.red, 1.5, C.red, 1);
      if (gs.y) { S.circle(X(st.x), gs.y.Y(yx), 4, C.red, 1.5, C.red, 1); S.circle(X(e.x[im]), gs.y.Y(ymm[im]), 4, C.green, 1.5, C.green, 1); S.text(X(e.x[im]), gs.y.Y(ymm[im]) + (ymm[im] < 0 ? 13 : -10), f(ymm[im], 2), C.green, 11.5, 'middle', 700); }
      if (Math.abs(tx) < 1e-12) tx = 0; if (Math.abs(Mx) < 1e-9) Mx = 0; if (Math.abs(yx) < 1e-9) yx = 0;
      out('EI', g(EI, 4)); out('M', f(Mx, 2)); out('t', tx === 0 ? '0' : g(tx, 3)); out('y', f(yx, 3));
      out('ym', f(ymm[im], 3) + ' mm tại x = ' + f(e.x[im], 2) + ' m');
      var fm = spec.formula && spec.formula(beam);
      out('fm', fm ? fm[0] + ' = ' + f(fm[1] / EI * 1000, 3) + ' mm' : '— (dùng tích phân / cộng tác dụng)');
      out('r', Math.abs(ymm[im]) > 1e-9 ? 'L/' + f(L * 1000 / Math.abs(ymm[im]), 0) : '∞');
    }
    load();
  });

  /* ============ tich_phan: tìm C1, C2 ============ */
  var TP = {
    dd_C: { name: 'Dầm đơn giản, ngẫu lực M₀ ở đầu phải', L: 6, P: 60, sup: 'dd',
      M: 'M(x) = M₀x/L', EIy: function (x, p, L) { return p * x * x * x / (6 * L); }, EIt: function (x, p, L) { return p * x * x / (2 * L); },
      sol: function (p, L) { return [-p * L / 6, 0]; } },
    cx_P: { name: 'Công xôn ngàm tại x = 0, lực P ở đầu tự do', L: 3, P: 20, sup: 'cx',
      M: 'M(x) = −P(L − x)', EIy: function (x, p, L) { return -p * (L * x * x / 2 - x * x * x / 6); }, EIt: function (x, p, L) { return -p * (L * x - x * x / 2); },
      sol: function () { return [0, 0]; } },
    dd_q: { name: 'Dầm đơn giản, tải đều q', L: 8, P: 12, sup: 'dd',
      M: 'M(x) = qLx/2 − qx²/2', EIy: function (x, p, L) { return p * L * x * x * x / 12 - p * Math.pow(x, 4) / 24; }, EIt: function (x, p, L) { return p * L * x * x / 4 - p * x * x * x / 6; },
      sol: function (p, L) { return [-p * L * L * L / 24, 0]; } }
  };
  GeoWidget.register('tich_phan', function (ui, el) {
    var names = (el.getAttribute('data-preset') || 'dd_C,cx_P,dd_q').split(','), st = { p: names[0], C1: 0, C2: 0 }, c1s, c2s;
    if (names.length > 1) ui.select({ label: 'Bài toán', options: names.map(function (n) { return [n, TP[n].name]; }), value: st.p, onChange: function (v) { st.p = v; reset(); } });
    c1s = ui.slider({ label: 'Hằng số C₁', min: -200, max: 200, step: 0.5, value: 0, decimals: 1, unit: 'kN·m²', onInput: function (v) { st.C1 = v; draw(); } });
    c2s = ui.slider({ label: 'Hằng số C₂', min: -300, max: 300, step: 0.5, value: 0, decimals: 1, unit: 'kN·m³', onInput: function (v) { st.C2 = v; draw(); } });
    var r = ui.row(); ui.button(r, 'Về 0', function () { st.C1 = st.C2 = 0; c1s.set(0); c2s.set(0); draw(); }, 'btn ghost');
    ui.button(r, 'Cho xem đáp án', function () { var q = TP[st.p], s = q.sol(q.P, q.L); st.C1 = s[0]; st.C2 = s[1]; c1s.set(s[0]); c2s.set(s[1]); draw(); });
    var out = ui.readout([['M', 'Mômen'], ['b1', 'Điều kiện biên 1'], ['b2', 'Điều kiện biên 2'], ['k', 'Kết luận']]);
    var S = new DAM.Svg(ui.stage, 640, 330, 'Đường cong EI·y(x) với các hằng số tích phân đang chọn');
    function reset() { var q = TP[st.p], s = q.sol(q.P, q.L); var span = Math.max(20, Math.abs(s[0]) * 2.2); c1s.input.min = -span; c1s.input.max = span; st.C1 = Math.round(span * 0.3); st.C2 = 20; c1s.set(st.C1); c2s.set(st.C2); draw(); }
    function draw() {
      S.clear(); var q = TP[st.p], L = q.L, p = q.P, m = 60, X = function (x) { return m + (640 - 2 * m) * x / L; };
      var n = 200, xs = [], ys = [], ok1, ok2, i, ref = q.sol(p, L);
      for (i = 0; i <= n; i++) { var x = L * i / n; xs.push(x); ys.push(q.EIy(x, p, L) + st.C1 * x + st.C2); }
      var yref = xs.map(function (x) { return q.EIy(x, p, L) + ref[0] * x + ref[1]; });
      var all = ys.concat(yref, [0]), mx = Math.max.apply(null, all), mn = Math.min.apply(null, all), k = 230 / ((mx - mn) || 1), Y = function (v) { return 40 + (mx - v) * k; };
      S.line(X(0), Y(0), X(L), Y(0), C.text, 1.2);
      // dầm và gối
      if (q.sup === 'dd') { [0, L].forEach(function (x, j) { S.poly([[X(x), Y(0)], [X(x) - 10, Y(0) + 16], [X(x) + 10, Y(0) + 16]], C.text, 1.4, C.bg, 1); }); }
      else S.vhatch(X(0), Y(0) - 24, Y(0) + 24, true);
      S.poly(xs.map(function (x, j) { return [X(x), Y(yref[j])]; }), C.muted, 1.4, 'none', null, false, '5 4');
      S.poly(xs.map(function (x, j) { return [X(x), Y(ys[j])]; }), C.green, 2.6, 'none', null, false);
      S.text(X(L) + 4, Y(ys[n]), 'EI·y', C.green, 12.5, 'start', 700);
      S.text(m, 18, 'Nét đứt xám: đáp án đúng · Nét xanh: với C₁, C₂ đang chọn', C.muted, 12, 'start');
      var y0 = ys[0], yL = ys[n], t0 = q.EIt(0, p, L) + st.C1, tol = 1e-6 + 0.004 * Math.max(Math.abs(mx), Math.abs(mn));
      if (q.sup === 'dd') {
        ok1 = Math.abs(y0) < tol; ok2 = Math.abs(yL) < tol;
        S.circle(X(0), Y(y0), 5, ok1 ? C.green : C.red, 2, ok1 ? C.green : C.red, 1); S.circle(X(L), Y(yL), 5, ok2 ? C.green : C.red, 2, ok2 ? C.green : C.red, 1);
        out('b1', 'EI·y(0) = ' + f(y0, 2) + (ok1 ? ' ✔' : ' ✘ (phải bằng 0)'));
        out('b2', 'EI·y(L) = ' + f(yL, 2) + (ok2 ? ' ✔' : ' ✘ (phải bằng 0)'));
      } else {
        ok1 = Math.abs(y0) < tol; ok2 = Math.abs(t0) < 1e-6 + 0.004 * Math.abs(q.EIt(L, p, L));
        S.circle(X(0), Y(y0), 5, ok1 && ok2 ? C.green : C.red, 2, ok1 && ok2 ? C.green : C.red, 1);
        out('b1', 'EI·y(0) = ' + f(y0, 2) + (ok1 ? ' ✔' : ' ✘ (phải bằng 0)'));
        out('b2', "EI·y'(0) = " + f(t0, 2) + (ok2 ? ' ✔' : ' ✘ (phải bằng 0)'));
      }
      out('M', q.M);
      out('k', ok1 && ok2 ? 'Đúng! Cả hai điều kiện biên đều thỏa.' : 'Chưa thỏa: chỉnh C₁, C₂.');
    }
    reset();
  });
})();

/* w2_gian_doan.js — ham_gd (đồ thị ⟨x − a⟩ⁿ), mo_men_gd (ghép phương trình mômen từ các số hạng hàm gián đoạn). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  function br(x, a, n) { if (x < a) return 0; return n === 0 ? 1 : Math.pow(x - a, n); }
  var FACT = [1, 1, 2, 6, 24, 120];

  /* ============ ham_gd ============ */
  GeoWidget.register('ham_gd', function (ui, el) {
    var st = { n: 1, a: 2, show: true }, L = 6;
    ui.select({ label: 'Bậc n', options: [['0', 'n = 0 (bước nhảy)'], ['1', 'n = 1 (đường dốc)'], ['2', 'n = 2 (parabol)'], ['3', 'n = 3 (bậc ba)']], value: '1', onChange: function (v) { st.n = +v; draw(); } });
    ui.slider({ label: 'Điểm bắt đầu a', min: 0, max: 6, step: 0.1, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; draw(); } });
    ui.checkbox(' Hiện cả tích phân ⟨x − a⟩ⁿ⁺¹/(n + 1)', st.show, function (v) { st.show = v; draw(); });
    var out = ui.readout([['d', 'Định nghĩa'], ['i', 'Tích phân'], ['v', 'Giá trị tại x = 5 m']]);
    var S = new DAM.Svg(ui.stage, 640, 300, 'Đồ thị hàm gián đoạn');
    function draw() {
      S.clear(); var m = 60, X = function (x) { return m + (640 - 2 * m) * x / L; }, n = st.n, a = st.a;
      var vmax = Math.max(1, Math.pow(L - a, n), st.show ? Math.pow(L - a, n + 1) / (n + 1) : 0), Y = function (v) { return 260 - 220 * v / vmax; };
      S.line(X(0), Y(0), X(L) + 10, Y(0), C.text, 1.3); S.line(X(0), Y(0) + 6, X(0), 24, C.text, 1.3);
      for (var t = 0; t <= L; t++) { S.line(X(t), Y(0), X(t), Y(0) + 5, C.text, 1); S.text(X(t), Y(0) + 16, String(t), C.muted, 11.5); }
      S.text(X(L) + 12, Y(0), 'x (m)', C.text, 12.5, 'start');
      var P = [], Q = [], i;
      for (i = 0; i <= 300; i++) { var x = L * i / 300; P.push([X(x), Y(br(x, a, n))]); Q.push([X(x), Y(br(x, a, n + 1) / (n + 1))]); }
      if (n === 0) { S.poly([[X(0), Y(0)], [X(a), Y(0)]], C.blue, 3, 'none', null, false); S.poly([[X(a), Y(1)], [X(L), Y(1)]], C.blue, 3, 'none', null, false); S.circle(X(a), Y(0), 4, C.blue, 1.6, C.bg, 1); S.circle(X(a), Y(1), 4, C.blue, 1.6, C.blue, 1); }
      else S.poly(P, C.blue, 3, 'none', null, false);
      if (st.show) S.poly(Q, C.orange, 2.2, 'none', null, false, '7 4');
      S.line(X(a), Y(0) - 6, X(a), Y(0) + 6, C.red, 2); S.text(X(a), Y(0) - 14, 'a', C.red, 13, 'middle', 700, true);
      S.text(m + 8, 28, '⟨x − a⟩' + ['⁰', '¹', '²', '³'][n], C.blue, 14, 'start', 700);
      if (st.show) S.text(m + 8, 48, '⟨x − a⟩' + ['¹', '²', '³', '⁴'][n] + '/' + (n + 1) + ' (tích phân)', C.orange, 13, 'start', 600);
      out('d', n === 0 ? '0 khi x < a; 1 khi x ≥ a' : '0 khi x < a; (x − a)' + ['', '', '²', '³'][n] + ' khi x ≥ a');
      out('i', '∫⟨x − a⟩' + ['⁰', '¹', '²', '³'][n] + 'dx = ⟨x − a⟩' + ['¹', '²', '³', '⁴'][n] + '/' + (n + 1) + ' + C');
      out('v', f(br(5, a, n), 3));
    }
    draw();
  });

  /* ============ mo_men_gd ============ */
  /* Mỗi số hạng: {s: hệ số (kN·mⁿ⁻¹…), a, n, lab}; M(x) = Σ s·⟨x − a⟩ⁿ/n! (riêng ⟨⟩⁰ với ngẫu lực) */
  var CASES = {
    m8: { name: 'Công xôn của bài giảng (Chương 3, Bài 3)', L: 3, beam: { L: 3, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'P', x: 1, P: 20 }, { t: 'q', x1: 1, x2: 2, w1: 0, w2: 90 }] },
      terms: [{ s: -95, a: 0, n: 0, lab: '−95⟨x⟩⁰ (ngẫu lực ngàm)' }, { s: 65, a: 0, n: 1, lab: '+65⟨x⟩¹ (phản lực Ay)' }, { s: -20, a: 1, n: 1, lab: '−20⟨x − 1⟩¹ (lực 20 kN)' },
        { s: -90, a: 1, n: 3, lab: '−90⟨x − 1⟩³/3! (dốc bắt đầu)' }, { s: 90, a: 2, n: 3, lab: '+90⟨x − 2⟩³/3! (trừ dốc)' }, { s: 90, a: 2, n: 2, lab: '+90⟨x − 2⟩²/2! (trừ tải đều)' }] },
    sieu_tinh: { name: 'Dầm siêu tĩnh (Chương 5), đã biết Ay, MA', L: 2.4, beam: { L: 2.4, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'q', x1: 0, x2: 2.4, w1: 73, w2: 73 }, { t: 'P', x: 1.8, P: 45 }, { t: 'P', x: 2.4, P: -94.18 }] },
      terms: [{ s: -65.22, a: 0, n: 0, lab: '−65,22⟨x⟩⁰ (MA)' }, { s: 126.02, a: 0, n: 1, lab: '+126,02⟨x⟩¹ (Ay)' }, { s: -73, a: 0, n: 2, lab: '−73⟨x⟩²/2!' }, { s: -45, a: 1.8, n: 1, lab: '−45⟨x − 1,8⟩¹' }] },
    dd: { name: 'Dầm đơn giản: tải đều trên nửa trái', L: 8, beam: { L: 8, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 8 }], loads: [{ t: 'q', x1: 0, x2: 4, w1: 10, w2: 10 }] },
      terms: [{ s: 30, a: 0, n: 1, lab: '+30⟨x⟩¹ (RA)' }, { s: -10, a: 0, n: 2, lab: '−10⟨x⟩²/2!' }, { s: 10, a: 4, n: 2, lab: '+10⟨x − 4⟩²/2! (trừ phần thừa)' }] }
  };
  GeoWidget.register('mo_men_gd', function (ui, el) {
    var names = (el.getAttribute('data-preset') || 'm8,dd,sieu_tinh').split(','), st = { p: names[0], on: [] }, box;
    if (names.length > 1) ui.select({ label: 'Dầm', options: names.map(function (n) { return [n, CASES[n].name]; }), value: st.p, onChange: function (v) { st.p = v; load(); } });
    box = ui.group('Các số hạng của M(x)');
    var out = ui.readout([['n', 'Số hạng đang bật'], ['M', 'M(x) tại x = L/2'], ['e', 'Sai khác so với M thật']]);
    var S = new DAM.Svg(ui.stage, 640, 400, 'Dầm và biểu đồ mômen ghép từ các số hạng hàm gián đoạn');
    function load() {
      var c = CASES[st.p]; box.innerHTML = '<legend>Các số hạng của M(x)</legend>'; st.on = c.terms.map(function () { return true; });
      c.terms.forEach(function (t, i) { ui.checkbox(' ' + t.lab, true, function (v) { st.on[i] = v; draw(); }, box); });
      draw();
    }
    function draw() {
      S.clear(); var c = CASES[st.p], L = c.L, beam = new DAM.Beam(c.beam), m = 74, X = function (x) { return m + (640 - 2 * m) * x / L; };
      var yb = DAM.drawBeam(S, beam, X, 80, { showR: false });
      var n = 240, xs = [], tot = [], real = [], parts = [], i, j;
      c.terms.forEach(function () { parts.push([]); });
      for (i = 0; i <= n; i++) {
        var x = L * i / n, s = 0; xs.push(x);
        c.terms.forEach(function (t, k) { var v = t.s * br(x, t.a, t.n) / FACT[t.n]; parts[k].push(v); if (st.on[k]) s += v; });
        tot.push(s); real.push(beam.VM(x, 1).M);
      }
      var all = tot.concat(real), mx = Math.max.apply(null, all.concat([0])), mn = Math.min.apply(null, all.concat([0])), y0 = yb + 6, h = 400 - y0 - 10;
      var k = (h - 20) / ((mx - mn) || 1), base = y0 + 10 + mx * k, Y = function (v) { return base - v * k; };
      parts.forEach(function (p, q) { if (!st.on[q]) return; var vis = p.map(function (v) { return Math.max(mn - 0.15 * (mx - mn), Math.min(mx + 0.15 * (mx - mn), v)); }); S.poly(xs.map(function (x, j) { return [X(x), Y(vis[j])]; }), C.muted, 1.2, 'none', null, false, '3 3'); });
      S.poly([[X(0), base]].concat(xs.map(function (x, j) { return [X(x), Y(real[j])]; })).concat([[X(L), base]]), C.orange, 1.2, C.orange, 0.12);
      S.poly(xs.map(function (x, j) { return [X(x), Y(tot[j])]; }), C.blue, 2.8, 'none', null, false);
      S.line(X(0), base, X(L), base, C.text, 1.2);
      S.text(m - 8, y0 + 8, 'M (kN·m)', C.text, 12.5, 'end', 600);
      S.text(640 - m, y0 + 4, 'xanh đậm: tổng các số hạng · cam: M thật · nét chấm: từng số hạng', C.muted, 11.5, 'end');
      var err = 0; tot.forEach(function (v, q) { err = Math.max(err, Math.abs(v - real[q])); });
      out('n', st.on.filter(Boolean).length + ' / ' + c.terms.length);
      out('M', f(tot[n / 2], 3) + ' kN·m (thật: ' + f(real[n / 2], 3) + ')');
      out('e', err < 1e-6 * (1 + mx - mn) ? '0 ✔ trùng khớp' : 'lớn nhất ' + f(err, 2) + ' kN·m');
    }
    load();
  });
})();

/* w3_cong_tac_dung.js — cong_tac_dung (độ võng do từng tải và tổng), sieu_tinh (dầm ngàm – gối di động: tìm phản lực thừa từ điều kiện tương thích). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  var COLS = [C.blue, C.orange, C.purple, C.red];

  var CT = {
    cau: { name: 'Dầm cầu: tải đều + xe ở giữa nhịp', L: 36, E: 200, I: 5420, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 36 }],
      loads: [{ t: 'q', x1: 0, x2: 36, w1: 3.65, w2: 3.65, lab: 'Tải đều q' }, { t: 'P', x: 18, P: 8.9, lab: 'Lực P giữa nhịp' }], at: 18 },
    cx: { name: 'Công xôn: tải đều + lực ở đầu tự do', L: 3, E: 200, I: 80, sup: [{ t: 'fixed', x: 0 }],
      loads: [{ t: 'q', x1: 0, x2: 3, w1: 8, w2: 8, lab: 'Tải đều q' }, { t: 'P', x: 3, P: 10, lab: 'Lực P ở mút' }], at: 3 },
    fw: { name: 'Công xôn: tải tam giác dừng trước đầu mút', L: 11, E: 200, I: 6000, sup: [{ t: 'fixed', x: 0 }],
      loads: [{ t: 'q', x1: 0, x2: 8, w1: 5, w2: 0, lab: 'Tải tam giác trên 8 m' }], at: 11, tangent: 8 }
  };
  GeoWidget.register('cong_tac_dung', function (ui, el) {
    var names = (el.getAttribute('data-preset') || 'cau,cx,fw').split(','), st = { p: names[0] }, spec, box;
    if (names.length > 1) ui.select({ label: 'Bài toán', options: names.map(function (n) { return [n, CT[n].name]; }), value: st.p, onChange: function (v) { st.p = v; load(); } });
    box = document.createElement('div'); box.style.display = 'grid'; box.style.gap = '10px'; ui.side.appendChild(box);
    var out = ui.readout([['x', 'Điểm xét'], ['a', 'Do tải 1 (mm)'], ['b', 'Do tải 2 (mm)'], ['s', 'Tổng (mm)'], ['c', 'Kiểm tra: tính chung (mm)']]);
    var S = new DAM.Svg(ui.stage, 640, 380, 'Độ võng do từng tải và độ võng tổng');
    function load() {
      spec = JSON.parse(JSON.stringify(CT[st.p])); box.innerHTML = '';
      spec.loads.forEach(function (l) {
        var big = Math.max(2, Math.abs(l.P || l.w1 || l.w2));
        if (l.t === 'P') ui.slider({ label: l.lab, min: 0, max: 3 * big, step: big / 40, value: l.P, decimals: 2, unit: 'kN', onInput: function (v) { l.P = v; draw(); } });
        else { var mq = Math.max(l.w1, l.w2); l.k1 = l.w1 / mq; l.k2 = l.w2 / mq; ui.slider({ label: l.lab, min: 0, max: 3 * big, step: big / 40, value: mq, decimals: 2, unit: 'kN/m', onInput: function (v) { l.w1 = l.k1 * v; l.w2 = l.k2 * v; draw(); } }); }
        box.appendChild(ui.side.lastChild);
      });
      ui.slider({ label: 'Mômen quán tính I', min: 10, max: 12000, step: 10, value: spec.I, decimals: 0, unit: '10⁶ mm⁴', onInput: function (v) { spec.I = v; draw(); } }); box.appendChild(ui.side.lastChild);
      draw();
    }
    function yAt(e, x, L) { var n = e.x.length - 1, k = Math.min(n - 1, Math.floor(x / L * n)), t = (x - e.x[k]) / (e.x[k + 1] - e.x[k]); return (e.y[k] + (e.y[k + 1] - e.y[k]) * t) * 1000; }
    function draw() {
      S.clear(); var L = spec.L, m = 70, X = function (x) { return m + (640 - 2 * m) * x / L; }, EI = spec.E * spec.I;
      var all = new DAM.Beam({ L: L, sup: spec.sup, loads: spec.loads.filter(function (l) { return (l.P || l.w1 || l.w2); }) });
      var yb = DAM.drawBeam(S, all, X, 80, { showR: false });
      var es = spec.loads.map(function (l) { return new DAM.Beam({ L: L, sup: spec.sup, loads: (l.P || l.w1 || l.w2) ? [l] : [] }).elastic(EI, 300); });
      var et = all.elastic(EI, 300), n = et.x.length;
      var sum = et.x.map(function (x, k) { var s = 0; es.forEach(function (e) { s += e.y[k]; }); return s * 1000; });
      var mn = Math.min.apply(null, sum.concat([0])), mx = Math.max.apply(null, sum.concat([0]));
      es.forEach(function (e) { e.y.forEach(function (v) { mn = Math.min(mn, v * 1000); mx = Math.max(mx, v * 1000); }); });
      var y0 = yb + 20, h = 380 - y0 - 24, k = h / ((mx - mn) || 1), Y = function (v) { return y0 + (mx - v) * k; };
      S.line(X(0), Y(0), X(L), Y(0), C.text, 1.2); S.text(X(0) - 8, y0, 'y (mm)', C.text, 12.5, 'end', 600);
      es.forEach(function (e, j) { S.poly(e.x.map(function (x, q) { return [X(x), Y(e.y[q] * 1000)]; }), COLS[j], 2, 'none', null, false, '7 4'); S.text(X(L * (0.18 + 0.2 * j)), Y(e.y[Math.round((0.18 + 0.2 * j) * (n - 1))] * 1000) + 14, spec.loads[j].lab, COLS[j], 11.5, 'middle', 600); });
      S.poly(et.x.map(function (x, q) { return [X(x), Y(sum[q])]; }), C.green, 3, 'none', null, false);
      if (spec.tangent) {
        var xa = spec.tangent, ea = es[0], ka = Math.round(xa / L * (n - 1)), ya = ea.y[ka] * 1000, ta = ea.th[ka];
        S.line(X(xa), Y(ya), X(L), Y(ya + ta * (L - xa) * 1000), C.red, 1.4, '3 3');
        S.line(X(xa), Y(0) - 6, X(xa), Y(0) + 6, C.red, 1.5); S.text(X(xa), Y(0) - 12, 'hết tải', C.red, 11.5);
      }
      var xa2 = spec.at, ta1 = yAt(es[0], xa2, L), tb = es[1] ? yAt(es[1], xa2, L) : 0, tt = yAt(et, xa2, L);
      S.circle(X(xa2), Y(ta1 + tb), 4.5, C.green, 1.5, C.green, 1); S.text(X(xa2) + (xa2 > L * 0.8 ? -6 : 6), Y(ta1 + tb) + 15, f(ta1 + tb, 3) + ' mm', C.green, 12.5, xa2 > L * 0.8 ? 'end' : 'start', 700);
      out('x', 'x = ' + f(xa2, 2) + ' m'); out('a', f(ta1, 3)); out('b', es[1] ? f(tb, 3) : '—'); out('s', f(ta1 + tb, 3)); out('c', f(tt, 3) + ' ✔');
    }
    load();
  });

  /* ============ sieu_tinh ============ */
  var ST = {
    m12: { name: 'Bài giảng: tải đều 73 kN/m + lực 45 kN', L: 2.4, loads: [{ t: 'q', x1: 0, x2: 2.4, w1: 73, w2: 73 }, { t: 'P', x: 1.8, P: 45 }], By: 0 },
    q: { name: 'Tải đều trên cả nhịp (kết quả 3qL/8)', L: 6, loads: [{ t: 'q', x1: 0, x2: 6, w1: 20, w2: 20 }], By: 0 },
    P: { name: 'Lực tập trung giữa nhịp (kết quả 5P/16)', L: 6, loads: [{ t: 'P', x: 3, P: 80 }], By: 0 }
  };
  GeoWidget.register('sieu_tinh', function (ui, el) {
    var names = (el.getAttribute('data-preset') || 'm12,q,P').split(','), st = { p: names[0], By: 0 }, bs;
    if (names.length > 1) ui.select({ label: 'Bài toán', options: names.map(function (n) { return [n, ST[n].name]; }), value: st.p, onChange: function (v) { st.p = v; reset(); } });
    bs = ui.slider({ label: 'Phản lực thừa By (gối B, hướng lên)', min: 0, max: 200, step: 0.1, value: 0, decimals: 1, unit: 'kN', onInput: function (v) { st.By = v; draw(); } });
    var r = ui.row(); ui.button(r, 'By = 0 (bỏ gối B)', function () { st.By = 0; bs.set(0); draw(); }, 'btn ghost');
    ui.button(r, 'Giải phương trình tương thích', function () { st.By = solve(); bs.set(st.By); draw(); });
    var out = ui.readout([['y', 'Độ võng tại B (mm), cần = 0'], ['By', 'By (kN)'], ['Ay', 'Ay (kN)'], ['MA', 'MA (kN·m)'], ['Mm', 'M lớn nhất / nhỏ nhất']]);
    var S = new DAM.Svg(ui.stage, 640, 420, 'Dầm ngàm – gối di động, độ võng và mômen khi thay đổi phản lực thừa');
    function beamWith(By) { var c = ST[st.p]; return new DAM.Beam({ L: c.L, sup: [{ t: 'fixed', x: 0 }], loads: c.loads.concat([{ t: 'P', x: c.L, P: -By }]) }); }
    function yB(By) { var e = beamWith(By).elastic(1, 300); return e.y[e.y.length - 1]; }
    function solve() { var y0 = yB(0), y1 = yB(1) - y0; return -y0 / y1; }
    function reset() { var s = solve(); bs.input.max = Math.ceil(s * 2); st.By = 0; bs.set(0); draw(); }
    function draw() {
      S.clear(); var c = ST[st.p], L = c.L, m = 74, X = function (x) { return m + (640 - 2 * m) * x / L; }, EI = 200 * 50;
      var b = beamWith(st.By), e = b.elastic(EI, 300), y = e.y.map(function (v) { return v * 1000; });
      var ref = beamWith(0).elastic(EI, 300).y.map(function (v) { return v * 1000; });
      var dshow = { L: L, sup: [{ t: 'fixed', x: 0 }, { t: 'roller', x: L }], loads: c.loads, R: [], RC: [] };
      // vẽ dầm: dùng hình dầm tĩnh định rồi thêm gối di động ở B
      var yb = DAM.drawBeam(S, new DAM.Beam({ L: L, sup: [{ t: 'fixed', x: 0 }], loads: c.loads }), X, 78, { showR: false });
      S.arrow(X(L) + 26, 78 + 66, X(L) + 26, 78 + 14, C.green, 2.4, 8); S.text(X(L) + 22, 78 + 76, 'By = ' + f(st.By, 1), C.green, 12, 'end', 700);
      S.poly([[X(L), 84], [X(L) - 10, 96], [X(L) + 10, 96]], C.text, 1.4, C.bg, 1); S.circle(X(L) - 5, 100, 3.4, C.text, 1.2); S.circle(X(L) + 5, 100, 3.4, C.text, 1.2);
      var y0 = yb + 8, mn = Math.min.apply(null, ref.concat(y, [0])), mx = Math.max.apply(null, ref.concat(y, [0])), k = 120 / ((mx - mn) || 1), Y = function (v) { return y0 + (mx - v) * k; };
      S.line(X(0), Y(0), X(L), Y(0), C.text, 1.2); S.text(X(0) - 8, y0 + 4, 'y', C.text, 13, 'end', 700, true);
      S.poly(e.x.map(function (x, q) { return [X(x), Y(ref[q])]; }), C.muted, 1.3, 'none', null, false, '5 4');
      S.poly(e.x.map(function (x, q) { return [X(x), Y(y[q])]; }), C.green, 2.8, 'none', null, false);
      var yl = y[y.length - 1], ok = Math.abs(yl) < 0.004 * Math.abs(ref[ref.length - 1]);
      S.circle(X(L), Y(yl), 5, ok ? C.green : C.red, 2, ok ? C.green : C.red, 1);
      S.text(X(L) - 8, Y(yl) + (yl < 0 ? 16 : -12), 'y_B ' + (ok ? '≈ 0 ✔' : '≠ 0'), ok ? C.green : C.red, 12.5, 'end', 700);
      DAM.drawDiagram(S, b, X, y0 + 150, 130, 'M', {});
      var ex = b.extremes();
      out('y', f(yl, 3) + (ok ? ' ✔' : '')); out('By', f(st.By, 2)); out('Ay', f(b.R[0].F, 2)); out('MA', f(b.RC[0].C, 2));
      out('Mm', f(ex.Mmax[2], 2) + ' / ' + f(ex.Mmin[2], 2));
      S.text(640 - m, y0 - 4, 'nét đứt: khi bỏ gối B (EI giả định 10⁴ kN·m²)', C.muted, 11, 'end');
    }
    reset();
  });
})();

/* w4_on_dinh.js — on_dinh (cột chịu nén: lực tới hạn Euler, dạng mất ổn định, so với chảy), do_manh (biểu đồ σ – độ mảnh). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  var KE = { pp: [1, 'Khớp – khớp (K = 1)'], fp: [0.7, 'Ngàm – khớp (K ≈ 0,7)'], ff: [0.5, 'Ngàm – ngàm (K = 0,5)'], fr: [2, 'Ngàm – tự do (K = 2)'] };
  function shape(kind, s) {
    if (kind === 'pp') return Math.sin(Math.PI * s);
    if (kind === 'ff') return (1 - Math.cos(2 * Math.PI * s)) / 2;
    if (kind === 'fr') return 1 - Math.cos(Math.PI * s / 2);
    var kL = 4.4934; return (Math.sin(kL * s) - kL * Math.cos(kL * s) - kL * s + kL) / 6.2832;
  }
  function drawCol(S, cx, yb, H, kind, amp, P, Pcr) {
    var yt = yb - H, n = 60, pts = [], i;
    S.line(cx, yb + 6, cx, yt - 6, C.muted, 1, '4 3');
    for (i = 0; i <= n; i++) { var s = i / n; pts.push([cx + amp * shape(kind, s), yb - H * s]); }
    S.poly(pts, amp > 2 ? (P >= Pcr ? C.red : C.blue) : C.blue, 7, 'none', null, false);
    var tx = pts[n][0];
    S.arrow(tx, yt - 60, tx, yt - 8, C.red, 3, 10); S.text(tx + 10, yt - 48, 'P = ' + (P < 10 ? f(P, 2) : f(P, 0)) + ' kN', C.red, 13, 'start', 700);
    function pin(x, y, up) { var s = up ? -1 : 1; S.poly([[x, y], [x - 11, y + s * 18], [x + 11, y + s * 18]], C.text, 1.5, C.bg, 1); S.circle(x, y, 2.6, C.text, 1.2, C.text); S.line(x - 16, y + s * 18, x + 16, y + s * 18, C.text, 1.5); }
    function fix(x, y, up) { S.rect(x - 22, up ? y - 9 : y, 44, 9, C.text, 1.4, C.muted, 0.5); }
    if (kind === 'pp') { pin(cx, yb, false); pin(tx, yt, true); }
    else if (kind === 'ff') { fix(cx, yb, false); fix(tx, yt, true); }
    else if (kind === 'fr') fix(cx, yb, false);
    else { fix(cx, yb, false); pin(tx, yt, true); }
  }
  /* biểu đồ σ – λ nhỏ */
  function chart(S, x0, y0, W, H, E, sY, lam, sig, lmax) {
    var smax = sY * 1.5, X = function (l) { return x0 + W * l / lmax; }, Y = function (s) { return y0 + H - H * Math.min(s, smax) / smax; };
    S.line(X(0), Y(0), X(lmax), Y(0), C.text, 1.2); S.line(X(0), Y(0), X(0), y0, C.text, 1.2);
    S.text(X(lmax), Y(0) + 15, 'λ = Lₑ/r', C.text, 12, 'end', 600, true); S.text(X(0) + 4, y0 - 2, 'σ (MPa)', C.text, 12, 'start', 600);
    var lc = Math.PI * Math.sqrt(E * 1000 / sY), P = [], i;
    for (i = 0; i <= 200; i++) { var l = Math.max(1, lmax * i / 200), s = Math.PI * Math.PI * E * 1000 / (l * l); if (s <= smax) P.push([X(l), Y(s)]); }
    S.poly(P, C.purple, 1.6, 'none', null, false, '6 4');
    S.poly([[X(0), Y(sY)], [X(lc), Y(sY)]].concat(P.filter(function (p) { return p[0] >= X(lc); })), C.purple, 2.6, 'none', null, false);
    S.line(X(lc), Y(0), X(lc), Y(sY), C.muted, 1, '3 3'); S.text(X(lc), Y(0) + 15, f(lc, 0), C.muted, 11.5);
    [10, 50, 100, 140, 200, 300].forEach(function (t) { if (t < lmax) S.line(X(t), Y(0), X(t), Y(0) + 4, C.text, 1); });
    S.text(X(lc / 2), Y(sY) - 8, 'chảy', C.purple, 11.5, 'middle', 600); S.text(X(Math.min(lmax * 0.8, lc * 1.9)), Y(Math.PI * Math.PI * E * 1000 / Math.pow(Math.min(lmax * 0.8, lc * 1.9), 2)) - 10, 'Euler', C.purple, 11.5, 'middle', 600);
    var lv = Math.min(lam, lmax), ok = sig < Math.min(sY, Math.PI * Math.PI * E * 1000 / (lam * lam));
    S.circle(X(lv), Y(sig), 5, ok ? C.green : C.red, 1.6, ok ? C.green : C.red, 1);
  }
  var SEC = {
    tron: { name: 'Thanh tròn đặc đường kính d', dims: [['d', 'Đường kính d', 5, 120, 12.7]] },
    cn: { name: 'Chữ nhật b × h', dims: [['b', 'Cạnh b (yếu)', 5, 300, 40], ['h', 'Cạnh h', 5, 400, 80]] },
    w305: { name: 'Thép hình W305×74 (tra bảng)', dims: [] },
    ong: { name: 'Ống tròn (ngoài D, dày t)', dims: [['D', 'Đường kính ngoài D', 20, 600, 168], ['t', 'Chiều dày t', 2, 30, 7]] }
  };
  function props(st) {
    if (st.sec === 'tron') { var d = st.d; return { A: Math.PI * d * d / 4, I: Math.PI * Math.pow(d, 4) / 64, txt: 'd = ' + f(d, 1) + ' mm' }; }
    if (st.sec === 'cn') { var b = Math.min(st.b, st.h), h = Math.max(st.b, st.h); return { A: b * h, I: h * b * b * b / 12, txt: 'trục yếu: I = hb³/12' }; }
    if (st.sec === 'ong') { var D = st.D, t = Math.min(st.t, st.D / 2 - 1), di = D - 2 * t; return { A: Math.PI * (D * D - di * di) / 4, I: Math.PI * (Math.pow(D, 4) - Math.pow(di, 4)) / 64, txt: 'ống ' + f(D, 0) + '×' + f(t, 1) }; }
    return { A: 9485, I: Math.min(164e6 / Math.pow(st.Kx || 1, 0), 23.4e6), Ix: 164e6, Iy: 23.4e6, txt: 'Iₓ = 164·10⁶, I_y = 23,4·10⁶ mm⁴' };
  }

  /* ============ on_dinh ============ */
  GeoWidget.register('on_dinh', function (ui, el) {
    var st = { k: el.getAttribute('data-end') || 'pp', ky: el.getAttribute('data-endy') || 'ff', sec: el.getAttribute('data-sec') || 'tron', L: +(el.getAttribute('data-l') || 1.8), E: 200, sY: 250, P: +(el.getAttribute('data-p') || 5), d: 12.7, b: 40, h: 80, D: 168, t: 7 }, dimBox, ps;
    ui.select({ label: 'Liên kết hai đầu', options: Object.keys(KE).map(function (k) { return [k, KE[k][1]]; }), value: st.k, onChange: function (v) { st.k = v; draw(); } });
    var ysel = ui.select({ label: 'Liên kết khi uốn quanh trục y (chỉ với W305)', options: Object.keys(KE).map(function (k) { return [k, KE[k][1]]; }), value: st.ky, onChange: function (v) { st.ky = v; draw(); } });
    ui.select({ label: 'Tiết diện', options: Object.keys(SEC).map(function (k) { return [k, SEC[k].name]; }), value: st.sec, onChange: function (v) { st.sec = v; dims(); draw(); } });
    dimBox = document.createElement('div'); dimBox.style.display = 'grid'; dimBox.style.gap = '10px'; ui.side.appendChild(dimBox);
    ui.slider({ label: 'Chiều dài L', min: 0.3, max: 12, step: 0.05, value: st.L, decimals: 2, unit: 'm', onInput: function (v) { st.L = v; draw(); } });
    ui.slider({ label: 'Mô đun E', min: 10, max: 210, step: 1, value: st.E, decimals: 0, unit: 'GPa', onInput: function (v) { st.E = v; draw(); } });
    ui.slider({ label: 'Giới hạn chảy σ_Y', min: 100, max: 500, step: 5, value: st.sY, decimals: 0, unit: 'MPa', onInput: function (v) { st.sY = v; draw(); } });
    ps = ui.slider({ label: 'Lực nén P', min: 0, max: 20000, step: 0.01, value: st.P, decimals: 2, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    var out = ui.readout([['I', 'A ; I dùng để tính'], ['r', 'Bán kính quán tính r'], ['l', 'Độ mảnh λ = KL/r'], ['Pc', 'P_cr (Euler)'], ['Py', 'P_Y = σ_Y·A (chảy)'], ['go', 'Dạng phá hoại quyết định'], ['s', 'Trạng thái với P hiện tại']]);
    var S = new DAM.Svg(ui.stage, 640, 400, 'Cột chịu nén, dạng mất ổn định và biểu đồ ứng suất tới hạn theo độ mảnh');
    function dims() {
      dimBox.innerHTML = ''; ysel.parentNode.style.display = st.sec === 'w305' ? '' : 'none';
      SEC[st.sec].dims.forEach(function (q) { ui.slider({ label: q[1], min: q[2], max: q[3], step: 0.1, value: st[q[0]], decimals: 1, unit: 'mm', onInput: function (v) { st[q[0]] = v; draw(); } }); dimBox.appendChild(ui.side.lastChild); });
    }
    function draw() {
      S.clear(); var p = props(st), E = st.E * 1000, K = KE[st.k][0], Le = K * st.L * 1000, I = p.I, kind = st.k, A = p.A;
      var Pcr, lam, r, note = '';
      if (st.sec === 'w305') {
        var Ky = KE[st.ky][0], Px = Math.PI * Math.PI * E * p.Ix / Math.pow(K * st.L * 1000, 2), Py2 = Math.PI * Math.PI * E * p.Iy / Math.pow(Ky * st.L * 1000, 2);
        if (Px <= Py2) { Pcr = Px; I = p.Ix; note = 'quanh trục x'; } else { Pcr = Py2; I = p.Iy; Le = Ky * st.L * 1000; kind = st.ky; note = 'quanh trục y'; }
        r = Math.sqrt(I / A); lam = Le / r;
        out('I', f(A, 0) + ' mm² ; ' + g(I, 3) + ' mm⁴ (' + note + ')');
      } else { Pcr = Math.PI * Math.PI * E * I / (Le * Le); r = Math.sqrt(I / A); lam = Le / r; out('I', f(A, 1) + ' mm² ; ' + g(I, 3) + ' mm⁴'); }
      Pcr /= 1000; var PY = st.sY * A / 1000;
      var pmax = Math.max(1.6 * Math.min(Pcr, PY), 1); ps.input.max = pmax; ps.input.step = pmax / 400; if (st.P > pmax) { st.P = pmax; ps.set(pmax); }
      var ratio = st.P / Pcr, amp = ratio < 1 ? 26 * (0.02 / (1 - ratio)) : 70;
      amp = Math.min(amp, 70); if (st.P > Math.min(Pcr, PY) && PY < Pcr) amp = 1;
      drawCol(S, 130, 352, 250, kind, amp, st.P, Pcr);
      S.text(130, 385, KE[kind][1], C.text, 12.5, 'middle', 600);
      var sig = st.P * 1000 / A;
      chart(S, 300, 40, 310, 250, st.E, st.sY, lam, sig, Math.max(320, lam * 1.15));
      S.text(300, 312, 'σ = P/A = ' + f(sig, 1) + ' MPa ; σ_cr = ' + f(Pcr * 1000 / A, 1) + ' MPa', C.text, 12.5, 'start', 600);
      S.text(300, 334, 'Biên độ võng ngang (phóng đại) ~ δ₀/(1 − P/P_cr)', C.muted, 11.5, 'start');
      var gov = Pcr < PY ? 'Mất ổn định (P_cr < P_Y)' : 'Chảy dẻo (P_Y < P_cr)';
      out('r', f(r, 2) + ' mm'); out('l', f(lam, 1) + (lam >= 140 ? ' (≥ 140: thanh mảnh, Euler tin cậy)' : lam < 50 ? ' (< 50: thanh ngắn)' : ' (trung bình: dùng tiêu chuẩn)'));
      out('Pc', f(Pcr, 2) + ' kN' + (note ? ' (' + note + ')' : '')); out('Py', f(PY, 2) + ' kN'); out('go', gov);
      out('s', st.P < Math.min(Pcr, PY) ? 'An toàn, hệ số n = ' + f(Math.min(Pcr, PY) / Math.max(st.P, 1e-9), 2) : (Pcr < PY ? 'Mất ổn định! ✘' : 'Chảy dẻo! ✘'));
    }
    dims(); draw();
  });

  /* ============ do_manh ============ */
  GeoWidget.register('do_manh', function (ui, el) {
    var st = { E: 200, sY: 250, lam: 100 };
    ui.slider({ label: 'Độ mảnh λ', min: 5, max: 300, step: 1, value: st.lam, decimals: 0, unit: '', onInput: function (v) { st.lam = v; draw(); } });
    ui.slider({ label: 'Mô đun E', min: 10, max: 210, step: 1, value: st.E, decimals: 0, unit: 'GPa', onInput: function (v) { st.E = v; draw(); } });
    ui.slider({ label: 'Giới hạn chảy σ_Y', min: 100, max: 500, step: 5, value: st.sY, decimals: 0, unit: 'MPa', onInput: function (v) { st.sY = v; draw(); } });
    var out = ui.readout([['e', 'σ_cr Euler = π²E/λ²'], ['c', 'λ giới hạn = π√(E/σ_Y)'], ['g', 'Ứng suất phá hoại (lý tưởng)'], ['m', 'Loại thanh']]);
    var S = new DAM.Svg(ui.stage, 640, 360, 'Ứng suất phá hoại của cột lý tưởng theo độ mảnh');
    function draw() {
      S.clear(); var m = 64, W = 640 - m - 30, H = 290, lmax = 300, smax = 1.6 * st.sY, E = st.E * 1000;
      var X = function (l) { return m + W * l / lmax; }, Y = function (s) { return 20 + H - H * Math.min(s, smax) / smax; };
      var lc = Math.PI * Math.sqrt(E / st.sY);
      S.rect(X(0), Y(smax), X(50) - X(0), H, 'none', 0, C.green, 0.07); S.rect(X(140), Y(smax), X(lmax) - X(140), H, 'none', 0, C.blue, 0.07);
      S.text(X(25), Y(smax) + 14, 'ngắn', C.green, 12, 'middle', 600); S.text(X(95), Y(smax) + 14, 'trung bình', C.orange, 12, 'middle', 600); S.text(X(220), Y(smax) + 14, 'mảnh (Euler)', C.blue, 12, 'middle', 600);
      S.line(X(0), Y(0), X(lmax), Y(0), C.text, 1.2); S.line(X(0), Y(0), X(0), Y(smax), C.text, 1.2);
      [0, 50, 100, 140, 200, 250, 300].forEach(function (t) { S.line(X(t), Y(0), X(t), Y(0) + 5, C.text, 1); S.text(X(t), Y(0) + 16, String(t), C.muted, 11.5); });
      [0.5, 1, 1.5].forEach(function (k) { var s = k * st.sY; S.line(X(0) - 4, Y(s), X(0), Y(s), C.text, 1); S.text(X(0) - 6, Y(s), f(s, 0), C.muted, 11.5, 'end'); });
      S.text(X(lmax), Y(0) + 32, 'λ = Lₑ/r', C.text, 12.5, 'end', 600, true); S.text(X(0) + 6, 14, 'σ (MPa)', C.text, 12.5, 'start', 600);
      var P = [], i; for (i = 1; i <= 300; i++) { var l = i, s = Math.PI * Math.PI * E / (l * l); if (s <= smax) P.push([X(l), Y(s)]); }
      S.poly(P, C.purple, 1.4, 'none', null, false, '6 4');
      S.line(X(0), Y(st.sY), X(lmax), Y(st.sY), C.orange, 1.2, '6 4');
      S.poly([[X(0), Y(st.sY)], [X(lc), Y(st.sY)]].concat(P.filter(function (p) { return p[0] >= X(lc); })), C.purple, 3, 'none', null, false);
      S.line(X(lc), Y(0), X(lc), Y(st.sY), C.muted, 1, '3 3'); S.text(X(lc) + 4, Y(st.sY) - 10, 'λ_c = ' + f(lc, 0), C.text, 12, 'start', 700);
      var se = Math.PI * Math.PI * E / (st.lam * st.lam), sf = Math.min(se, st.sY);
      S.line(X(st.lam), Y(0), X(st.lam), Y(sf), C.red, 1.6, '4 3'); S.circle(X(st.lam), Y(sf), 5, C.red, 1.6, C.red, 1);
      out('e', f(se, 1) + ' MPa'); out('c', f(lc, 1)); out('g', f(sf, 1) + ' MPa (' + (se < st.sY ? 'mất ổn định' : 'chảy') + ')');
      out('m', st.lam >= 140 ? 'Thanh mảnh: Euler áp dụng tốt' : st.lam < 50 ? 'Thanh ngắn: phá hoại do chảy' : 'Trung bình: cột thực yếu hơn cả hai đường, dùng công thức thực nghiệm/tiêu chuẩn');
    }
    draw();
  });
})();

/* w5_to_hop.js — to_hop (trục tròn chịu tải phức tạp: ứng suất tại 4 điểm, phân tố, vòng Mohr, thuyết bền), thuyet_ben (miền an toàn σ₁–σ₂). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;

  function mohrDraw(S, x0, y0, W, H, sa, sb, t) {
    var c = (sa + sb) / 2, R = Math.hypot((sa - sb) / 2, t), s1 = c + R, s2 = c - R;
    var lo = Math.min(0, s2) - 0.25 * R - 1e-9, hi = Math.max(0, s1) + 0.25 * R + 1e-9, k = Math.min(W / (hi - lo), (H - 20) / (2.5 * R + 1e-9));
    var X = function (v) { return x0 + (v - lo) * k; }, Yc = y0 + H / 2, Y = function (v) { return Yc + v * k; };
    S.line(X(lo), Yc, X(hi), Yc, C.text, 1.2); S.line(X(0), Yc - 1.2 * R * k - 6, X(0), Yc + 1.2 * R * k + 6, C.text, 1.2);
    S.text(X(hi), Yc - 9, 'σ', C.text, 13, 'end', 600, true); S.text(X(0) + 6, Yc - 1.2 * R * k - 2, 'τ', C.text, 13, 'start', 600, true);
    S.circle(X(c), Yc, R * k, C.purple, 2, C.purple, 0.08);
    S.line(X(sa), Y(t), X(sb), Y(-t), C.blue, 1.4); S.circle(X(sa), Y(t), 3.5, C.blue, 1.4, C.blue, 1); S.circle(X(sb), Y(-t), 3.5, C.blue, 1.4, C.blue, 1);
    S.line(X(c), Yc, X(c), Yc - R * k, C.orange, 1.6, '5 3');
    S.circle(X(s1), Yc, 3.5, C.red, 1.5, C.red, 1); S.circle(X(s2), Yc, 3.5, C.red, 1.5, C.red, 1);
    S.text(X(s1) + 4, Yc + 13, 'σ₁ = ' + f(s1, 2), C.red, 11.5, 'start', 700); S.text(X(s2) - 4, Yc + 13, 'σ₂ = ' + f(s2, 2), C.red, 11.5, 'end', 700);
    S.text(X(c) + 5, Yc - R * k - 8, 'τmax = ' + f(R, 2), C.orange, 11.5, 'start', 700);
    return { s1: s1, s2: s2, R: R, c: c };
  }
  function element(S, cx, cy, a, s, t, lx, ly) {
    S.rect(cx - a / 2, cy - a / 2, a, a, C.text, 1.6, C.muted, 0.18);
    if (Math.abs(s) > 1e-9) {
      var L = 30, col = s > 0 ? C.red : C.blue;
      [1, -1].forEach(function (side) { var x = cx + side * a / 2; if (s > 0) S.arrow(x, cy, x + side * L, cy, col, 2.2, 8); else S.arrow(x + side * L, cy, x + side * 2, cy, col, 2.2, 8); });
      S.text(cx + a / 2 + L + 4, cy - 12, 'σ = ' + f(s, 2), col, 12, 'start', 600);
    }
    if (Math.abs(t) > 1e-9) {
      var T = 46, q = t > 0 ? 1 : -1, o = 9;
      S.arrow(cx + a / 2 + o, cy + q * T / 2, cx + a / 2 + o, cy - q * T / 2, C.orange, 2, 7);
      S.arrow(cx - a / 2 - o, cy - q * T / 2, cx - a / 2 - o, cy + q * T / 2, C.orange, 2, 7);
      S.arrow(cx - q * T / 2, cy - a / 2 - o, cx + q * T / 2, cy - a / 2 - o, C.orange, 2, 7);
      S.arrow(cx + q * T / 2, cy + a / 2 + o, cx - q * T / 2, cy + a / 2 + o, C.orange, 2, 7);
      S.text(cx, cy + a / 2 + 26, 'τ = ' + f(Math.abs(t), 3), C.orange, 12, 'middle', 600);
    }
    S.arrow(cx - a / 2 - 30, cy + a / 2 + 44, cx - a / 2 + 4, cy + a / 2 + 44, C.text, 1.3, 6); S.text(cx - a / 2 + 8, cy + a / 2 + 44, lx, C.text, 12, 'start', 600, true);
    S.arrow(cx - a / 2 - 30, cy + a / 2 + 44, cx - a / 2 - 30, cy + a / 2 + 10, C.text, 1.3, 6); S.text(cx - a / 2 - 30, cy + a / 2 + 2, ly, C.text, 12, 'middle', 600, true);
  }

  /* Trục tròn ngàm, mặt cắt qua A ở gốc toạ độ (z dọc trục, hướng ra đầu tự do; y lên; x theo quy tắc tam diện thuận).
     Tải tại điểm r = (0, b, a): F = (Fx, Fy, Fz). Nội lực trên mặt cắt (phía ngàm, pháp tuyến +z): N = Fz, Vx = Fx, Vy = Fy, M = r × F. */
  GeoWidget.register('to_hop', function (ui, el) {
    var st = { Fx: 2000, Fy: 0, Fz: 4000, a: 800, b: 200, d: 100, pt: 'A', sY: 250, n: 2 };
    ui.slider({ label: 'Fx (ngang, gây cắt + xoắn)', min: -6000, max: 6000, step: 50, value: st.Fx, decimals: 0, unit: 'N', onInput: function (v) { st.Fx = v; draw(); } });
    ui.slider({ label: 'Fy (thẳng đứng)', min: -6000, max: 6000, step: 50, value: st.Fy, decimals: 0, unit: 'N', onInput: function (v) { st.Fy = v; draw(); } });
    ui.slider({ label: 'Fz (dọc trục)', min: -6000, max: 6000, step: 50, value: st.Fz, decimals: 0, unit: 'N', onInput: function (v) { st.Fz = v; draw(); } });
    ui.slider({ label: 'Cánh tay đòn dọc trục a', min: 100, max: 1500, step: 10, value: st.a, decimals: 0, unit: 'mm', onInput: function (v) { st.a = v; draw(); } });
    ui.slider({ label: 'Độ lệch tâm (tay quay) b', min: 0, max: 500, step: 5, value: st.b, decimals: 0, unit: 'mm', onInput: function (v) { st.b = v; draw(); } });
    ui.slider({ label: 'Đường kính trục d', min: 20, max: 200, step: 1, value: st.d, decimals: 0, unit: 'mm', onInput: function (v) { st.d = v; draw(); } });
    ui.select({ label: 'Điểm xét trên chu vi mặt cắt', options: [['A', 'A — đỉnh (y = +r)'], ['B', 'B — bên phải (x = +r)'], ['Cc', 'C — đáy (y = −r)'], ['D', 'D — bên trái (x = −r)']], value: 'A', onChange: function (v) { st.pt = v; draw(); } });
    ui.slider({ label: 'Giới hạn chảy σ_Y', min: 50, max: 500, step: 5, value: st.sY, decimals: 0, unit: 'MPa', onInput: function (v) { st.sY = v; draw(); } });
    var out = ui.readout([['F', 'N ; Vx ; Vy (N)'], ['M', 'Mx ; My ; T (N·mm)'], ['p', 'Từng thành phần tại điểm'], ['e', 'σ ; τ trên phân tố'], ['m', 'σ₁ ; σ₂ ; τmax (MPa)'], ['vm', 'σ tương đương von Mises'], ['n', 'Hệ số an toàn: Tresca ; von Mises']]);
    var S = new DAM.Svg(ui.stage, 640, 470, 'Sơ đồ trục chịu tải, mặt cắt, phân tố ứng suất và vòng tròn Mohr');
    function draw() {
      S.clear();
      var r = st.d / 2, A = Math.PI * r * r, I = Math.PI * Math.pow(r, 4) / 4, J = 2 * I;
      var N = st.Fz, Vx = st.Fx, Vy = st.Fy, Mx = st.b * st.Fz - st.a * st.Fy, My = st.a * st.Fx, T = -st.b * st.Fx;
      var P = { A: [0, r, -1, 0], B: [r, 0, 0, 1], Cc: [0, -r, 1, 0], D: [-r, 0, 0, -1] }[st.pt];   // [x, y, tiếp tuyến tx, ty] (tiếp tuyến = ẑ × ρ̂)
      var x = P[0], y = P[1];
      var sN = N / A, sM = (Mx * y - My * x) / I, tT = T * r / J;
      // cắt ngang: thành phần theo tiếp tuyến, chỉ khác 0 tại điểm nằm trên trục trung hòa của lực cắt tương ứng
      var tVx = Math.abs(y) > 1e-9 ? 4 * Vx / (3 * A) : 0, tVy = Math.abs(x) > 1e-9 ? 4 * Vy / (3 * A) : 0;
      var tV = tVx * P[2] + tVy * P[3];   // chiếu lên tiếp tuyến
      var s = sN + sM, t = tT + tV;
      // ---- hình phối cảnh đơn giản
      var ox = 70, oy = 150, sc = 0.13, zx = 0.95, zy = -0.32;
      function pr(X3, Y3, Z3) { return [ox + (Z3 * zx + X3 * -0.55) * sc, oy - (Y3 + Z3 * zy * 0 + X3 * 0.35) * sc + Z3 * 0.32 * sc]; }
      var Lshaft = Math.max(st.a, 300) + 200;
      S.vhatch(ox - 8, oy - 40, oy + 40, true);
      var p0 = pr(0, 0, -200), p1 = pr(0, 0, st.a), rw = Math.max(6, r * sc * 1.1);
      S.poly([[p0[0], p0[1] - rw], [p1[0], p1[1] - rw], [p1[0], p1[1] + rw], [p0[0], p0[1] + rw]], C.text, 1.4, C.muted, 0.25);
      var pc = pr(0, 0, 0); S.line(pc[0], pc[1] - rw - 10, pc[0], pc[1] + rw + 10, C.orange, 2, '5 3'); S.text(pc[0], pc[1] + rw + 22, 'mặt cắt qua A', C.orange, 11.5, 'middle', 600);
      S.circle(pc[0], pc[1] - rw, 3.5, C.red, 1.4, C.red, 1); S.text(pc[0] - 6, pc[1] - rw - 10, 'A', C.red, 13, 'end', 700, true);
      var pb = pr(0, st.b, st.a); S.line(p1[0], p1[1], pb[0], pb[1], C.text, 4); S.circle(pb[0], pb[1], 4, C.text, 1.4, C.bg, 1);
      var LF = 46; if (Math.abs(st.Fz) > 1e-9) { var q = st.Fz > 0 ? 1 : -1; S.arrow(pb[0], pb[1], pb[0] + q * LF * zx, pb[1] + q * LF * 0.32, C.red, 2.4, 8); S.text(pb[0] + q * LF * zx + 4, pb[1] + q * LF * 0.32 + 12, 'Fz', C.red, 12, 'start', 700); }
      if (Math.abs(st.Fx) > 1e-9) { var q2 = st.Fx > 0 ? 1 : -1; S.arrow(pb[0], pb[1], pb[0] - q2 * LF * 0.55, pb[1] - q2 * LF * 0.35, C.red, 2.4, 8); S.text(pb[0] - q2 * LF * 0.55 - 4, pb[1] - q2 * LF * 0.35 - 8, 'Fx', C.red, 12, 'end', 700); }
      if (Math.abs(st.Fy) > 1e-9) { var q3 = st.Fy > 0 ? 1 : -1; S.arrow(pb[0], pb[1], pb[0], pb[1] - q3 * LF, C.red, 2.4, 8); S.text(pb[0] + 6, pb[1] - q3 * LF, 'Fy', C.red, 12, 'start', 700); }
      // trục toạ độ
      var oo = [24, 262]; S.arrow(oo[0], oo[1], oo[0] + 30 * zx, oo[1] + 30 * 0.32, C.text, 1.3, 6); S.text(oo[0] + 30 * zx + 4, oo[1] + 30 * 0.32 + 4, 'z', C.text, 12, 'start', 600, true);
      S.arrow(oo[0], oo[1], oo[0], oo[1] - 30, C.text, 1.3, 6); S.text(oo[0], oo[1] - 38, 'y', C.text, 12, 'middle', 600, true);
      S.arrow(oo[0], oo[1], oo[0] - 0.55 * 30 + 30, oo[1] - 0.35 * 30 + 20, C.text, 1.3, 6); S.text(oo[0] + 18, oo[1] + 18, 'x', C.text, 12, 'start', 600, true);
      S.text(330, 20, 'a = ' + f(st.a, 0) + ' mm, b = ' + f(st.b, 0) + ' mm, d = ' + f(st.d, 0) + ' mm', C.muted, 12, 'middle');
      // mặt cắt (nhìn từ đầu tự do về ngàm: x sang trái, y lên)
      var sx = 380, sy = 120, R0 = 52;
      S.circle(sx, sy, R0, C.text, 1.6, C.muted, 0.2);
      S.line(sx - R0 - 10, sy, sx + R0 + 10, sy, C.muted, 1, '3 3'); S.line(sx, sy - R0 - 10, sx, sy + R0 + 10, C.muted, 1, '3 3');
      S.text(sx - R0 - 14, sy - 6, 'x', C.text, 12, 'end', 600, true); S.text(sx + 6, sy - R0 - 12, 'y', C.text, 12, 'start', 600, true);
      [['A', 0, 1], ['B', 1, 0], ['Cc', 0, -1], ['D', -1, 0]].forEach(function (q) {
        var px = sx - q[1] * R0, py = sy - q[2] * R0, on = q[0] === st.pt;
        S.circle(px, py, on ? 5 : 3.5, C.red, 1.4, on ? C.red : C.bg, 1);
        S.text(px - q[1] * 14 + (q[2] ? 12 : 0), py - q[2] * 14, q[0] === 'Cc' ? 'C' : q[0], C.red, 12.5, 'middle', 700, true);
      });
      S.text(sx, sy + R0 + 26, 'mặt cắt, nhìn dọc trục z', C.muted, 11.5);
      // phân tố + Mohr
      element(S, 110, 360, 74, s, t, 'z', st.pt === 'A' || st.pt === 'Cc' ? 'x' : 'y');
      var mm = mohrDraw(S, 250, 285, 370, 180, s, 0, t);
      var vm = Math.sqrt(s * s + 3 * t * t), tr = 2 * Math.max(mm.R, Math.abs(mm.s1) / 2, Math.abs(mm.s2) / 2);
      out('F', f(N, 0) + ' ; ' + f(Vx, 0) + ' ; ' + f(Vy, 0)); out('M', g(Mx, 3) + ' ; ' + g(My, 3) + ' ; ' + g(T, 3));
      out('p', 'dọc trục ' + f(sN, 3) + ', uốn ' + f(sM, 3) + ', xoắn ' + f(tT, 3) + ', cắt ' + f(tV, 3));
      out('e', f(s, 3) + ' ; ' + f(t, 3) + ' MPa'); out('m', f(mm.s1, 3) + ' ; ' + f(mm.s2, 3) + ' ; ' + f(mm.R, 3)); out('vm', f(vm, 3) + ' MPa');
      out('n', f(st.sY / tr, 2) + ' ; ' + f(st.sY / vm, 2));
    }
    draw();
  });

  /* ============ thuyet_ben ============ */
  GeoWidget.register('thuyet_ben', function (ui, el) {
    var st = { sx: +(el.getAttribute('data-sx') || 120), sy: +(el.getAttribute('data-sy') || -40), t: +(el.getAttribute('data-t') || 60), sY: 250 };
    ui.slider({ label: 'σx', min: -400, max: 400, step: 1, value: st.sx, decimals: 0, unit: 'MPa', onInput: function (v) { st.sx = v; draw(); } });
    ui.slider({ label: 'σy', min: -400, max: 400, step: 1, value: st.sy, decimals: 0, unit: 'MPa', onInput: function (v) { st.sy = v; draw(); } });
    ui.slider({ label: 'τxy', min: -250, max: 250, step: 1, value: st.t, decimals: 0, unit: 'MPa', onInput: function (v) { st.t = v; draw(); } });
    ui.slider({ label: 'Giới hạn chảy σ_Y (= σ_gh của thí nghiệm kéo)', min: 50, max: 500, step: 5, value: st.sY, decimals: 0, unit: 'MPa', onInput: function (v) { st.sY = v; draw(); } });
    var out = ui.readout([['p', 'σ₁ ; σ₂ (MPa)'], ['N', 'Ứng suất pháp lớn nhất'], ['T', 'Tresca: 2τ_max tuyệt đối'], ['V', 'von Mises: √(σ₁² − σ₁σ₂ + σ₂²)'], ['k', 'Hệ số an toàn N ; T ; V']]);
    var S = new DAM.Svg(ui.stage, 640, 420, 'Miền an toàn của ba thuyết bền và trạng thái ứng suất đang xét');
    function draw() {
      S.clear(); var c = (st.sx + st.sy) / 2, R = Math.hypot((st.sx - st.sy) / 2, st.t), s1 = c + R, s2 = c - R, Y0 = st.sY;
      var lim = Math.max(1.35 * Y0, Math.abs(s1) * 1.1, Math.abs(s2) * 1.1), cx = 210, cy = 210, k = 180 / lim;
      var X = function (s) { return cx + s * k; }, Y = function (s) { return cy - s * k; };
      S.line(X(-lim), cy, X(lim), cy, C.text, 1.2); S.line(cx, Y(-lim), cx, Y(lim), C.text, 1.2);
      S.text(X(lim), cy - 10, 'σ₁', C.text, 13, 'end', 600, true); S.text(cx + 8, Y(lim) + 6, 'σ₂', C.text, 13, 'start', 600, true);
      S.poly([[X(Y0), Y(Y0)], [X(-Y0), Y(Y0)], [X(-Y0), Y(-Y0)], [X(Y0), Y(-Y0)]], C.orange, 2, C.orange, 0.04, true, '7 4');
      S.poly([[X(Y0), Y(0)], [X(Y0), Y(Y0)], [X(0), Y(Y0)], [X(-Y0), Y(0)], [X(-Y0), Y(-Y0)], [X(0), Y(-Y0)]], C.blue, 2.2, C.blue, 0.07);
      var P = [], i; for (i = 0; i <= 120; i++) { var a = 2 * Math.PI * i / 120, u = Math.SQRT2 * Y0 * Math.cos(a), v = Math.sqrt(2 / 3) * Y0 * Math.sin(a); P.push([X((u - v) / Math.SQRT2), Y((u + v) / Math.SQRT2)]); }
      S.poly(P, C.green, 2.4, 'none');
      // đường từ gốc qua điểm (tia tải tỉ lệ)
      S.line(cx, cy, X(s1), Y(s2), C.red, 1.2, '3 3'); S.circle(X(s1), Y(s2), 5.5, C.red, 1.6, C.red, 1); S.text(X(s1) + 8, Y(s2) - 8, '(σ₁; σ₂)', C.red, 12, 'start', 700);
      // chú thích
      var lx = 440; [['Ứng suất pháp lớn nhất (vật liệu giòn)', C.orange, '7 4'], ['Tresca – ứng suất tiếp lớn nhất', C.blue, null], ['von Mises – năng lượng biến đổi hình dạng', C.green, null]].forEach(function (q, j) {
        S.line(lx, 40 + j * 26, lx + 26, 40 + j * 26, q[1], 2.4, q[2]); S.text(lx + 32, 40 + j * 26, q[0], q[1], 11, 'start', 600);
      });
      var vN = Math.max(Math.abs(s1), Math.abs(s2)), vT = Math.max(Math.abs(s1 - s2), Math.abs(s1), Math.abs(s2)), vV = Math.sqrt(s1 * s1 - s1 * s2 + s2 * s2);
      [['N', vN, C.orange], ['T', vT, C.blue], ['V', vV, C.green]].forEach(function (q, j) {
        var y = 150 + j * 70, w = 170, u = q[1] / Y0, col = u <= 1 ? q[2] : C.red;
        S.text(lx, y - 12, q[0] === 'N' ? 'Ứng suất pháp' : q[0] === 'T' ? 'Tresca' : 'von Mises', C.text, 12, 'start', 600);
        S.rect(lx, y, w, 16, C.border, 1, C.bg2, 1); S.rect(lx, y, w * Math.min(u, 1.5) / 1.5, 16, col, 1, col, 0.45); S.line(lx + w / 1.5, y - 3, lx + w / 1.5, y + 19, C.text, 1.3, '3 3');
        S.text(lx + w + 4, y + 8, f(u * 100, 0) + '%', col, 12, 'start', 700);
      });
      S.text(lx, 370, 'vạch đứt = 100% (đạt giới hạn)', C.muted, 11, 'start');
      out('p', f(s1, 1) + ' ; ' + f(s2, 1)); out('N', f(vN, 1) + (vN <= Y0 ? ' ≤ ' : ' > ') + f(Y0, 0)); out('T', f(vT, 1) + (vT <= Y0 ? ' ≤ ' : ' > ') + f(Y0, 0)); out('V', f(vV, 1) + (vV <= Y0 ? ' ≤ ' : ' > ') + f(Y0, 0));
      out('k', [vN, vT, vV].map(function (v) { return v > 1e-9 ? f(Y0 / v, 2) : '∞'; }).join(' ; '));
    }
    draw();
  });
})();
