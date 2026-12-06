/* ch06_thep_dai.js — Kiểm tra cốt đai dầm theo TCVN 5574:2018 mục 8.1.3: dải nén, tiết diện nghiêng, bước đai cấu tạo */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  var RB = { B15: [8.5, 0.75], B20: [11.5, 0.9], B22: [13, 1.0], B25: [14.5, 1.05], B30: [17, 1.15], B35: [19.5, 1.3] };
  var RSW = { CB240: 170, CB300: 210 };
  GeoWidget.register('ch06_thep_dai', function (ui, el) {
    var st = { b: 200, h: 400, a: 30, V: 105, g: 'B20', s: 'CB240', d: 8, nn: 2, sp: 150, L: 4 };
    var g1 = ui.group('Tiết diện và lực cắt');
    [['b', 'b (mm)', 100, 600, 10], ['h', 'h (mm)', 200, 1000, 10], ['a', 'a đai (mm)', 20, 100, 5], ['V', 'V lớn nhất tại gối (kN)', 0, 1000, 1], ['L', 'Nhịp dầm L (m)', 1, 12, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(RB).map(function (k) { return [k, k + ' (Rb = ' + f(RB[k][0], 1) + '; Rbt = ' + f(RB[k][1], 2) + ')']; }), onChange: function (v) { st.g = v; draw(); } });
    var g2 = ui.group('Cốt đai');
    ui.select({ label: 'Thép đai', value: st.s, options: Object.keys(RSW).map(function (k) { return [k, k + ' (Rsw = ' + RSW[k] + ')']; }), onChange: function (v) { st.s = v; draw(); } });
    ui.select({ label: 'Đường kính đai', value: st.d, options: [[6, 'φ6'], [8, 'φ8'], [10, 'φ10']], onChange: function (v) { st.d = +v; draw(); } });
    ui.number({ label: 'Số nhánh n', value: st.nn, min: 2, max: 6, step: 1, onChange: function (v) { st.nn = Math.round(v); draw(); } }, g2);
    ui.number({ label: 'Bước đai s (mm)', value: st.sp, min: 50, max: 400, step: 10, onChange: function (v) { st.sp = v; draw(); } }, g2);
    var out = ui.readout([['h0', 'h0 = h − a'], ['qsw', 'qsw = Rsw·Asw/s'], ['q1', 'Dải nén: 0,3·Rb·b·h0'], ['qm', 'min [Q] = Qb + Qsw'], ['cs', 'tại C ='], ['res', 'Kết luận'], ['sg', 's tối đa cấu tạo (gối / nhịp)'], ['sc', 's tối đa theo tính toán'], ['zone', 'Vùng đai dày']]);
    function calc() {
      var Rb = RB[st.g][0], Rbt = RB[st.g][1], Rsw = RSW[st.s], h0 = st.h - st.a, Asw = st.nn * Math.PI * st.d * st.d / 4, qsw = Rsw * Asw / st.sp;
      var q1 = 0.3 * Rb * st.b * h0 / 1000, Qmin = 0.5 * Rbt * st.b * h0, Qmax = 2.5 * Rbt * st.b * h0, best = 1e12, bc = h0, pts = [];
      for (var i = 0; i <= 10; i++) {
        var C = h0 * (1 + i / 10), Qb = Math.min(Math.max(1.5 * Rbt * st.b * h0 * h0 / C, Qmin), Qmax), Qs = 0.75 * qsw * C, Q = (Qb + Qs) / 1000;
        pts.push({ C: C, Qb: Qb / 1000, Qs: Qs / 1000, Q: Q }); if (Q < best) { best = Q; bc = C; }
      }
      var sgoi = st.h <= 450 ? Math.min(st.h / 2, 150) : Math.min(st.h / 3, 500), snh = Math.min(0.75 * st.h, 500), stt = 1.5 * Rbt * st.b * h0 * h0 / (st.V * 1000);
      return { h0: h0, Asw: Asw, qsw: qsw, q1: q1, best: best, bc: bc, pts: pts, sgoi: sgoi, snh: snh, stt: stt, Rbt: Rbt };
    }
    function draw() {
      var c = calc(), W = 520, H = 260, ox = 60, oy = 30, pw = 420, ph = 190, s = '';
      var ymax = Math.max(st.V, c.pts[0].Q, c.best) * 1.25 || 1, X = function (i) { return ox + pw * i / 10; }, Y = function (q) { return oy + ph - ph * q / ymax; };
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + pw + '" height="' + ph + '" fill="none" stroke="var(--border,#999)"/>';
      s += '<polyline fill="none" stroke="var(--accent,#2f6fdb)" stroke-width="2.5" points="' + c.pts.map(function (p, i) { return X(i) + ',' + Y(p.Q); }).join(' ') + '"/>';
      s += '<polyline fill="none" stroke="var(--muted)" stroke-dasharray="4 3" points="' + c.pts.map(function (p, i) { return X(i) + ',' + Y(p.Qb); }).join(' ') + '"/>';
      s += '<line x1="' + ox + '" x2="' + (ox + pw) + '" y1="' + Y(st.V) + '" y2="' + Y(st.V) + '" stroke="#d9534f" stroke-width="2"/>';
      s += '<text x="' + (ox + 4) + '" y="' + (Y(st.V) - 5) + '" fill="#d9534f">V = ' + f(st.V, 0) + ' kN</text>';
      s += '<text x="' + ox + '" y="' + (H - 38) + '" fill="var(--text)">Trục ngang: C từ h0 đến 2·h0 (hình chiếu vết nứt xiên)</text>';
      s += '<text x="' + ox + '" y="' + (H - 20) + '" fill="var(--text)">Đường liền: [Q] = Qb + Qsw; nét đứt: Qb. Trục đứng: kN</text>';
      s += '<text x="8" y="' + (oy + 10) + '" fill="var(--muted)">' + f(ymax, 0) + '</text><text x="8" y="' + (oy + ph) + '" fill="var(--muted)">0</text>';
      ui.stage.innerHTML = svg(W, H, s);
      out('h0', f(c.h0, 0) + ' mm'); out('qsw', f(c.qsw, 1) + ' N/mm (Asw = ' + f(c.Asw, 1) + ' mm²)');
      out('q1', f(c.q1, 1) + ' kN ' + (st.V <= c.q1 ? '≥ V: đạt' : '< V: tăng tiết diện'));
      out('qm', f(c.best, 1) + ' kN'); out('cs', f(c.bc, 0) + ' mm (' + f(c.bc / c.h0, 1) + '·h0)');
      var okc = st.V <= c.best && st.V <= c.q1;
      out('res', okc ? 'ĐẠT (dư ' + f((c.best / st.V - 1) * 100, 0) + ' %)' : 'KHÔNG ĐẠT: tăng φ, số nhánh hoặc giảm bước');
      out('sg', f(c.sgoi, 0) + ' mm / ' + f(c.snh, 0) + ' mm' + (st.sp > c.sgoi ? ' (vượt ở gối)' : ''));
      out('sc', f(c.stt, 0) + ' mm (1,5·Rbt·b·h0²/V)');
      out('zone', 'L/4 = ' + f(st.L * 1000 / 4, 0) + ' mm mỗi đầu, giữa nhịp thưa hơn');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
