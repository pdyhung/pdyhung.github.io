/* ch07_thep_cot.js — Hàm lượng thép (μmin, μmax = 4 %), thép đai Φ6 theo vùng, lực cắt cột, neo và nối so le ≤ 50 % */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var BT = { B20: [11.5, 0.9], B25: [14.5, 1.05], B30: [17, 1.15], B35: [19.5, 1.3] };
  var RSW = { 'CB240-T': 170, 'CB300-T': 210, 'CB400-V': 280 };
  function ab(d) { return Math.PI * d * d / 4; }

  GeoWidget.register('ch07_thep_cot', function (ui, el) {
    var st = { g: 'B20', s: 'CB300-T', b: 200, h: 450, a: 35, n: 10, d: 16, k: 0.01, dw: 6, nw: 2, s1: 100, s2: 150, s3: 200, L1: 450, H: 2800, V: 28.7, lap: 40, pc: 50 };
    var inputs = {};
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(BT).map(function (k) { return [k, k + ' (Rb = ' + BT[k][0] + '; Rbt = ' + BT[k][1] + ')']; }), onChange: function (v) { st.g = v; draw(); } });
    ui.select({ label: 'Thép đai', value: st.s, options: Object.keys(RSW).map(function (k) { return [k, k + ' (Rsw = ' + RSW[k] + ')']; }), onChange: function (v) { st.s = v; draw(); } });
    var g1 = ui.group('Tiết diện và thép dọc');
    [['b', 'b (mm)', 150, 1000, 10], ['h', 'h (mm)', 150, 1500, 10], ['a', 'a (mm)', 20, 80, 5], ['n', 'Số thanh dọc n', 4, 40, 1]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.round(v) : v; draw(); } }, g1);
    });
    ui.select({ label: 'Đường kính thép dọc', value: st.d, options: [12, 14, 16, 18, 20, 22, 25, 28, 32].map(function (d) { return [d, 'φ' + d]; }), onChange: function (v) { st.d = +v; draw(); } });
    ui.select({ label: 'Hệ số μmin của bảng tính Mathcad', value: st.k, options: [[0.01, '1,0 % b·h (video: 250×500 → 12,5 cm²)'], [0.009, '0,9 % b·h (bản V2 trong tệp)']], onChange: function (v) { st.k = +v; draw(); } });
    var g2 = ui.group('Thép đai và lực cắt');
    ui.select({ label: 'Đường kính đai', value: st.dw, options: [6, 8, 10].map(function (d) { return [d, 'φ' + d]; }), onChange: function (v) { st.dw = +v; draw(); } });
    [['nw', 'Số nhánh đai đứng', 2, 6, 1], ['s1', 's1 — vùng gần dầm (mm)', 50, 300, 10], ['s2', 's2 — vùng chuyển (mm)', 50, 400, 10], ['s3', 's3 — giữa cột (mm)', 50, 500, 10], ['L1', 'Chiều dài vùng s1 mỗi đầu (mm)', 200, 1000, 10], ['H', 'Chiều cao tầng/cột H (mm)', 2000, 5000, 50], ['V', 'Lực cắt lớn nhất V (kN)', 0, 500, 0.5]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'nw' ? Math.round(v) : v; draw(); } }, g2);
    });
    var g3 = ui.group('Neo và nối thép dọc');
    inputs.lap = ui.number({ label: 'Chiều dài nối = k·d, k =', value: st.lap, min: 30, max: 60, step: 1, onChange: function (v) { st.lap = v; draw(); } }, g3);
    inputs.pc = ui.number({ label: 'Tỉ lệ thanh nối tại một mặt cắt (%)', value: st.pc, min: 0, max: 100, step: 10, onChange: function (v) { st.pc = v; draw(); } }, g3);
    var out = ui.readout([['as', 'As, μ'], ['mn', 'Asmin (Mathcad)'], ['mx', 'Asmax = 4 % Ab'], ['hl', 'Đánh giá hàm lượng'], ['ct', 'Đai: φ đai tối thiểu / s tối đa cấu tạo'], ['sw', 'qsw = Rsw·Asw/s (N/mm), s1/s2/s3'], ['q', '[Q] = min(Qb + Qsw) tại s2 (kN)'], ['q3', '[Q] tại s3 (kN)'], ['dq', 'Kiểm tra lực cắt V'], ['cnt', 'Số đai trên một cột'], ['lp', 'Chiều dài nối; số thanh nối tối đa'], ['sp', 'Nối']]);
    function calc() {
      var Rb = BT[st.g][0], Rbt = BT[st.g][1], Rsw = RSW[st.s], Ab = st.b * st.h, Ast = st.n * ab(st.d), h0 = st.h - st.a;
      function Qcap(s) {
        var Asw = st.nw * ab(st.dw), qsw = Rsw * Asw / s, Qmin = 0.5 * Rbt * st.b * h0, Qmax = 2.5 * Rbt * st.b * h0, best = 1e12, i;
        for (i = 0; i <= 40; i++) { var C = h0 * (1 + i / 10), Qb = Math.min(Math.max(1.5 * Rbt * st.b * h0 * h0 / C, Qmin), Qmax), Q = (Qb + 0.75 * qsw * C) / 1000; if (Q < best) best = Q; }
        return { Q: Math.min(best, 0.3 * Rb * st.b * h0 / 1000), qsw: qsw };
      }
      var c1 = Qcap(st.s1), c2 = Qcap(st.s2), c3 = Qcap(st.s3);
      var nn = Math.max(0, st.H - 2 * st.L1), z = 2 * (st.L1 / st.s1) + nn / st.s3;
      return { Ab: Ab, Ast: Ast, mu: Ast / Ab * 100, amin: st.k * Ab, amax: 0.04 * Ab, c1: c1, c2: c2, c3: c3, dwmin: Math.max(5, st.d / 4), smax: Math.min(15 * st.d, 500), count: Math.ceil(z) + 1, ls: st.lap * st.d, nmax: Math.floor(st.n / 2), nsp: Math.round(st.n * st.pc / 100) };
    }
    function draw() {
      var c = calc();
      out('as', f(c.Ast / 100) + ' cm²; μ = ' + f(c.mu, 2) + ' %');
      out('mn', f(c.amin / 100) + ' cm² (' + f(st.k * 100, 1) + ' % b·h)');
      out('mx', f(c.amax / 100) + ' cm²');
      out('hl', c.Ast < c.amin ? 'THIẾU thép tối thiểu' : c.mu > 4 ? 'VƯỢT 4 %: tăng tiết diện' : 'Đạt: μmin ≤ μ ≤ 4 %');
      out('ct', 'φ' + f(c.dwmin, 1) + ' / ' + f(c.smax, 0) + ' mm (15d, ≤ 500)' + (st.dw < c.dwmin ? ' — đai quá nhỏ' : '') + (st.s3 > c.smax ? ' — s3 vượt' : ''));
      out('sw', f(c.c1.qsw, 1) + ' / ' + f(c.c2.qsw, 1) + ' / ' + f(c.c3.qsw, 1));
      out('q', f(c.c2.Q, 1)); out('q3', f(c.c3.Q, 1));
      out('dq', st.V <= c.c3.Q ? 'Đạt cả giữa cột (V ≤ ' + f(c.c3.Q, 1) + ')' : st.V <= c.c2.Q ? 'Cần đai dày hơn ở giữa (chỉ đạt với s2)' : st.V <= c.c1.Q ? 'Chỉ đạt với s1' : 'Không đạt: tăng đai/tiết diện');
      out('cnt', c.count + ' đai');
      out('lp', f(c.ls, 0) + ' mm; ≤ ' + c.nmax + ' thanh');
      out('sp', c.nsp <= c.nmax ? 'Nối so le: đạt (' + c.nsp + ' thanh)' : 'Nối ' + c.nsp + ' > 50 %: nhấn thép / kiểm lại a = 50 / dùng măng sông');
      var W = 460, Hh = 320, x0 = 80, cw = 70, y0 = 20, s = '', sc = 280 / st.H, y = 0;
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + cw + '" height="' + (st.H * sc) + '" fill="none" stroke="var(--text)" stroke-width="2"/>';
      function ticks(from, to, sp, col) { for (var t = from; t <= to + 0.1; t += sp) s += '<line x1="' + x0 + '" y1="' + (y0 + t * sc) + '" x2="' + (x0 + cw) + '" y2="' + (y0 + t * sc) + '" stroke="' + col + '" stroke-width="1"/>'; }
      ticks(0, st.L1, st.s1, '#d9534f'); ticks(st.H - st.L1, st.H, st.s1, '#d9534f'); ticks(st.L1, st.H - st.L1, st.s3, '#5b9bd5');
      s += '<rect x="' + (x0 + 14) + '" y="' + y0 + '" width="6" height="' + (st.H * sc) + '" fill="#888"/><rect x="' + (x0 + cw - 20) + '" y="' + y0 + '" width="6" height="' + (st.H * sc) + '" fill="#888"/>';
      var yl = y0 + st.H * sc * 0.55, ll = c.ls * sc;
      s += '<rect x="' + (x0 + 14 - 5) + '" y="' + yl + '" width="6" height="' + ll + '" fill="#f0ad4e" opacity="0.85"/><text x="' + (x0 + cw + 12) + '" y="' + (yl + ll / 2) + '" fill="var(--text)" font-size="12">nối ' + f(c.ls, 0) + ' mm</text>';
      s += '<text x="' + (x0 + cw + 12) + '" y="' + (y0 + 14) + '" fill="#d9534f" font-size="12">s1 = ' + st.s1 + ' (L1 = ' + st.L1 + ')</text>';
      s += '<text x="' + (x0 + cw + 12) + '" y="' + (y0 + st.H * sc / 2) + '" fill="#5b9bd5" font-size="12">s3 = ' + st.s3 + '</text>';
      s += '<text x="' + x0 + '" y="' + (y0 + st.H * sc + 18) + '" fill="var(--text)" font-size="12">H = ' + st.H + ' mm, ' + c.count + ' đai φ' + st.dw + '</text>';
      ui.stage.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + (Hh + 30) + '" style="width:100%;height:auto;max-height:420px;font-family:sans-serif" role="img" aria-label="Bố trí đai và nối thép dọc trong cột">' + s + '</svg>';
      el.__res = c;
    }
    draw();
    el.__debug = function () { return { st: st, res: el.__res }; };
  });
})();
