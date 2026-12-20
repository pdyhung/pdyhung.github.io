(function () {
  'use strict';
  /* Tích phân trực tiếp: M(x) → θ(x) → v(x), hằng số tích phân C1, C2 từ điều kiện biên; đối chiếu với bộ giải độ cứng. */
  var CASES = {
    ss_w: { name: 'Dầm đơn giản, tải đều w', unit: 'kN/m', sup: [[0, 'pin'], ['L', 'roller']],
      eq: 'EI·v″ = wx(L − x)/2', bc: 'v(0) = 0, v(L) = 0',
      C: function (L, q) { return [-q * L * L * L / 24, 0]; },
      M: function (x, L, q) { return q * x * (L - x) / 2; },
      EIth: function (x, L, q) { return q * (6 * L * x * x - 4 * x * x * x - L * L * L) / 24; },
      EIv: function (x, L, q) { return q * (2 * L * x * x * x - x * x * x * x - L * L * L * x) / 24; } },
    cant_P: { name: 'Công xôn ngàm trái, lực P ở đầu tự do', unit: 'kN', sup: [[0, 'fixed']],
      eq: 'EI·v″ = −P(L − x)', bc: 'v(0) = 0, θ(0) = 0',
      C: function () { return [0, 0]; },
      M: function (x, L, q) { return -q * (L - x); },
      EIth: function (x, L, q) { return -q * (L * x - x * x / 2); },
      EIv: function (x, L, q) { return -q * (L * x * x / 2 - x * x * x / 6); } },
    cant_w: { name: 'Công xôn ngàm trái, tải đều w', unit: 'kN/m', sup: [[0, 'fixed']],
      eq: 'EI·v″ = −w(L − x)²/2', bc: 'v(0) = 0, θ(0) = 0',
      C: function (L, q) { return [-q * L * L * L / 6, q * L * L * L * L / 24]; },
      M: function (x, L, q) { return -q * (L - x) * (L - x) / 2; },
      EIth: function (x, L, q) { return q * Math.pow(L - x, 3) / 6 - q * L * L * L / 6; },
      EIv: function (x, L, q) { return -q * Math.pow(L - x, 4) / 24 - q * L * L * L * x / 6 + q * L * L * L * L / 24; } },
    ss_P: { name: 'Dầm đơn giản, lực P cách gối trái a', unit: 'kN', sup: [[0, 'pin'], ['L', 'roller']],
      eq: 'EI·v″ = (Pb/L)x − P⟨x − a⟩', bc: 'v(0) = 0, v(L) = 0; θ, v liên tục tại x = a',
      C: function (L, q, a) { var b = L - a; return [-q * b * (L * L - b * b) / (6 * L), 0]; },
      M: function (x, L, q, a) { var b = L - a; return q * b * x / L - (x > a ? q * (x - a) : 0); },
      EIth: function (x, L, q, a) { var b = L - a; return q * b * x * x / (2 * L) - (x > a ? q * (x - a) * (x - a) / 2 : 0) - q * b * (L * L - b * b) / (6 * L); },
      EIv: function (x, L, q, a) { var b = L - a; return q * b * x * x * x / (6 * L) - (x > a ? q * Math.pow(x - a, 3) / 6 : 0) - q * b * (L * L - b * b) / (6 * L) * x; } }
  };
  GeoWidget.register('ch08_tich_phan', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { k: cfg.k || 'ss_w', L: cfg.L || 6, q: cfg.q != null ? cfg.q : 10, a: cfg.a || 2, EI: cfg.EI || 20000, x: cfg.x != null ? cfg.x : 3 };
    var st = JSON.parse(JSON.stringify(D0)), sl = {};
    ui.select({ label: 'Trường hợp', value: st.k, options: Object.keys(CASES).map(function (k) { return [k, CASES[k].name]; }), onChange: function (v) { st.k = v; redraw(); } });
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('L', 'Chiều dài L', 2, 10, 0.5, 'm', 1);
    S('q', 'Độ lớn tải (w hoặc P)', 1, 50, 1, '');
    S('a', 'Vị trí lực a (trường hợp lực P)', 0.5, 9.5, 0.25, 'm', 2);
    S('EI', 'Độ cứng EI', 5000, 60000, 1000, 'kN·m²');
    S('x', 'Điểm đọc x', 0, 10, 0.05, 'm', 2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình'], ['bc', 'Điều kiện biên'], ['C', 'Hằng số C₁ ; C₂'], ['M', 'M(x)'], ['th', 'θ(x) công thức'], ['v', 'v(x) công thức'], ['vs', 'v(x) bộ giải độ cứng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 9.6, 11.2, -5.4], axis: false, grid: false, keepAspect: false, ratio: 0.95, maxH: 560,
      hint: 'Từ trên xuống: sơ đồ dầm; M(x); θ(x) = ∫M/EI dx + C₁; v(x) = ∫θ dx + C₂ (v > 0 hướng lên). Vạch đứt là điểm đọc x.', aria: 'Tích phân trực tiếp đường đàn hồi: biểu đồ M, góc xoay, độ võng' });
    function cur() { var c = CASES[st.k], a = Math.min(st.a, st.L - 0.25); return { c: c, a: a }; }
    function defn() {
      var c = cur(), sup = c.c.sup.map(function (s) { return [s[0] === 'L' ? st.L : s[0], s[1]]; }), loads;
      if (st.k === 'ss_w' || st.k === 'cant_w') loads = [{ t: 'w', a: 0, b: st.L, w: st.q }];
      else loads = [{ t: 'P', x: st.k === 'cant_P' ? st.L : c.a, P: st.q }];
      return { L: st.L, EI: st.EI, sup: sup, loads: loads, extra: [Math.min(st.x, st.L)] };
    }
    var bm;
    function draw(board, C) {
      var c = cur(), L = st.L, sx = 10 / L, X = function (x) { return x * sx; }, M = GeoWidget.mech(board, C), N = 200, i;
      var d = defn();
      GeoWidget.ch08.drawBeam(board, C, d, 7.6, sx, 0.28);
      var fns = [
        { y: 4.4, f: function (x) { return c.c.M(x, L, st.q, c.a); }, lab: 'M (kN·m)', col: C.blue, fill: C.fillBlue, k: 1 },
        { y: 0.9, f: function (x) { return c.c.EIth(x, L, st.q, c.a) / st.EI * 1000; }, lab: 'θ (10⁻³ rad)', col: C.orange, fill: C.fillOrange, k: 1 },
        { y: -2.8, f: function (x) { return c.c.EIv(x, L, st.q, c.a) / st.EI * 1000; }, lab: 'v (mm)', col: C.green, fill: C.fillGreen, k: 1 }];
      var xx = Math.min(st.x, L);
      fns.forEach(function (F) {
        var mx = 1e-12, xs = [], ys = [], poly = [[X(0), F.y]];
        for (i = 0; i <= N; i++) mx = Math.max(mx, Math.abs(F.f(L * i / N)));
        var k = 1.25 / mx;
        for (i = 0; i <= N; i++) { var x = L * i / N, y = F.y + F.f(x) * k; xs.push(X(x)); ys.push(y); poly.push([X(x), y]); }
        poly.push([X(L), F.y]);
        board.create('polygon', poly, { fixed: true, highlight: false, fillColor: F.fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [xs, ys], { strokeColor: F.col, strokeWidth: 2.2, fixed: true, highlight: false });
        M.line([X(0), F.y], [X(L), F.y], { color: C.muted, width: 1 });
        M.text([X(0) - 0.15, F.y + 1.45], F.lab, { color: F.col, size: 12, ax: 'left' });
        var fv = F.f(xx); M.dot([X(xx), F.y + fv * k], { size: 3.5, color: F.col });
        M.text([X(xx) + 0.25, F.y + fv * k + (fv >= 0 ? 0.3 : -0.3)], GeoWidget.fmt(fv, Math.abs(fv) < 10 ? 2 : 1), { color: F.col, size: 12, ax: 'left' });
      });
      M.line([X(xx), 8.6], [X(xx), -4.4], { color: C.muted, width: 1, dash: 2 });
    }
    function redraw() {
      var c = cur(), L = st.L, xx = Math.min(st.x, L), Cs = c.c.C(L, st.q, c.a);
      bm = GeoWidget.ch08.beam(defn());
      out('eq', c.c.eq.replace('P', st.k === 'ss_P' || st.k === 'cant_P' ? 'P' : 'P'));
      out('bc', c.c.bc);
      out('C', GeoWidget.fmt(Cs[0], 2) + ' kN·m² ; ' + GeoWidget.fmt(Cs[1], 2) + ' kN·m³');
      out('M', GeoWidget.fmt(c.c.M(xx, L, st.q, c.a), 2) + ' kN·m');
      out('th', GeoWidget.fmt(c.c.EIth(xx, L, st.q, c.a) / st.EI * 1000, 3) + '·10⁻³ rad');
      out('v', GeoWidget.fmt(c.c.EIv(xx, L, st.q, c.a) / st.EI * 1000, 3) + ' mm');
      out('vs', bm.ok ? GeoWidget.fmt(bm.v(xx) * 1000, 3) + ' mm' : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, v: bm && bm.ok ? bm.v(Math.min(st.x, st.L)) : null }; };
  });
})();
