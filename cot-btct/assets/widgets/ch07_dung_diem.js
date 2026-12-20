(function () {
  'use strict';
  /* Widget ch07_dung_diem: dựng biểu đồ tương tác N–M từng điểm bằng tương thích biến dạng.
     Kéo chiều cao vùng nén c (hoặc chọn một điểm đặc trưng): biểu đồ biến dạng (góc trái) xoay quanh thớ bê tông đạt biến dạng cực hạn,
     điểm (M ; N) tương ứng chạy trên đường biểu đồ (danh nghĩa, không nhân φ).
     Cấu hình: {"sec":{"type":"rect","b":400,"h":600,"a":50,"top":[3,25],"bot":[3,25]}, "code":"tcvn"|"aci",
                "tcvn":{"B":"B30","thep":"CB400-V"}, "aci":{"fc":28,"fy":420}, "c":366.7, "ctrls":["code","c","pt"]} */
  GeoWidget.register('ch07_dung_diem', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var S0 = Object.assign({ type: 'rect', b: 400, h: 600, a: 50, top: [3, 25], bot: [3, 25] }, cfg.sec || {});
    var sec = L.rect(S0);
    var D0 = { code: cfg.code || 'tcvn', B: (cfg.tcvn || {}).B || 'B30', thep: (cfg.tcvn || {}).thep || 'CB400-V',
      fc: (cfg.aci || {}).fc || 28, fy: (cfg.aci || {}).fy || 420, c: cfg.c || 0.5 * S0.h };
    var st = JSON.parse(JSON.stringify(D0));
    var ctrls = cfg.ctrls || ['code', 'c', 'pt'];
    var has = function (k) { return ctrls.indexOf(k) >= 0; };
    var h = sec.h, cMax = Math.round(2 * h), W = {};
    var g = {};
    function mat() { return st.code === 'aci' ? L.aciMat(st.fc, st.fy) : L.tcvnMat(st.B, st.thep); }
    // các điểm đặc trưng: trả về {c, N, M, ten}
    function special(m) {
      var s0 = L.state(sec, m, 90, 1), dt = s0.dt, ey = (m.code === 'aci' ? m.fy : m.Rs) / m.Es;
      var pts = [];
      pts.push({ k: 1, ten: 'Nén đúng tâm', c: Infinity, N: L.N0(sec, m), M: 0 });
      var s2 = L.state(sec, m, 90, dt); pts.push({ k: 2, ten: 'εs = 0 ở thép chịu kéo', c: dt, N: s2.N, M: s2.M });
      var cb = m.eu / (m.eu + ey) * dt, s3 = L.state(sec, m, 90, cb); pts.push({ k: 3, ten: 'Cân bằng', c: cb, N: s3.N, M: s3.M });
      var s4 = L.solveC(sec, m, 90, 0); pts.push({ k: 4, ten: 'Uốn thuần tuý (N = 0)', c: s4.c, N: 0, M: s4.M });
      pts.push({ k: 5, ten: 'Kéo đúng tâm', c: 0, N: L.Nt(sec, m), M: 0 });
      return pts;
    }
    if (has('code')) W.code = ui.select({ label: 'Giả thiết', value: st.code, options: [['tcvn', 'TCVN 5574:2018 (Rb trên 0,8c ; εb2 = 0,0035)'], ['aci', 'ACI 318-19 (0,85f\'c trên β₁c ; εcu = 0,003)']], onChange: function (v) { st.code = v; redraw(); } });
    if (has('c')) W.c = ui.slider({ label: 'Chiều cao vùng nén thực c', min: 5, max: cMax, step: 1, value: Math.min(st.c, cMax), unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    if (has('pt')) W.pt = ui.select({ label: 'Nhảy tới điểm đặc trưng', value: '0', options: [['0', '(chọn)'], ['1', '1. Nén đúng tâm'], ['2', '2. εs = 0 ở thép chịu kéo (c = h₀)'], ['3', '3. Cân bằng'], ['4', '4. Uốn thuần tuý (N = 0)'], ['5', '5. Kéo đúng tâm']], onChange: function (v) {
      v = +v; if (!v) return; var p = special(mat())[v - 1];
      st.c = p.c === Infinity ? 1e6 : p.c === 0 ? 0 : p.c;
      if (W.c) { var cv = Math.max(5, Math.min(cMax, Math.round(st.c))); if (W.c.set) W.c.set(cv); else W.c.value = cv; }
      redraw();
    } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      if (W.code) { if (W.code.set) W.code.set(st.code); else W.code.value = st.code; }
      if (W.c) { if (W.c.set) W.c.set(Math.min(st.c, cMax)); else W.c.value = Math.min(st.c, cMax); }
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['c', 'c ; chiều cao khối ứng suất'], ['eps', 'Biến dạng: thép A\'s ; thép As (dương = nén)'], ['sig', 'Ứng suất: thép A\'s ; thép As (MPa)'],
      ['F', 'Lực: bê tông ; thép A\'s ; thép As (kN)'], ['NM', 'Điểm trên biểu đồ (N ; M)'], ['zone', 'Nhận xét']]);
    function solve() {
      g.m = mat();
      g.cur = L.curve(sec, g.m, 90, { n: 120 });
      g.sp = special(g.m);
      if (st.c <= 0.5) { g.s = L.state(sec, g.m, 90, 0); g.s.c = 0; }
      else g.s = L.state(sec, g.m, 90, st.c >= 1e5 ? h * 50 : st.c);
      var Mm = 10, Nhi = 10, Nlo = 0;
      g.cur.forEach(function (p) { Mm = Math.max(Mm, p.M); Nhi = Math.max(Nhi, p.N); Nlo = Math.min(Nlo, p.N); });
      g.Mm = Mm; var dN = Nhi - Nlo;
      g.bbox = [-Mm * 0.62, Nhi + dN * 0.1, Mm * 1.3, Nlo - dN * 0.1];
    }
    var B = GeoWidget.board2d(ui, { bbox: [-400, 6000, 800, -1500], axis: false, grid: false, keepAspect: false, ratio: 0.8, maxH: 540,
      hint: 'Trái: biến dạng theo chiều cao tiết diện (thớ trên luôn đạt biến dạng cực hạn khi c > 0) · Phải: điểm (M ; N) chạy trên biểu đồ; các số 1–5 là điểm đặc trưng',
      aria: 'Biểu đồ biến dạng tiết diện và biểu đồ tương tác lực dọc – mômen dựng từng điểm' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      board.setBoundingBox(g.bbox, false);
      var Mh = GeoWidget.mech(board, C), bb = g.bbox, x0 = bb[0], x1 = bb[2], y0 = bb[3], y1 = bb[1], W2 = x1 - x0, H2 = y1 - y0;
      var gx0 = -g.Mm * 0.08; // vùng biểu đồ bắt đầu từ đây
      var sx = nice(x1), sy = nice(H2), k;
      for (k = sx; k <= x1; k += sx) { Mh.line([k, y0], [k, y1], { color: C.border, width: 1 }); Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = Math.ceil(y0 / sy) * sy; k <= y1; k += sy) { Mh.line([gx0, k], [x1, k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([gx0, 0], [x1, 0], { color: C.muted, width: 1.5 }); Mh.line([0, y0], [0, y1], { color: C.muted, width: 1.5 });
      Mh.text([x1, 0], 'M (kN·m) ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0, y1 - H2 * 0.01], '  N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
      board.create('curve', [g.cur.map(function (p) { return p.M; }), g.cur.map(function (p) { return p.N; })], { strokeColor: st.code === 'aci' ? C.orange : C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      g.sp.forEach(function (p) {
        Mh.dot([p.M, p.N], { color: C.purple, size: 3 });
        Mh.text([p.M + W2 * 0.012, p.N + H2 * 0.025], String(p.k), { size: 13, color: C.purple, ax: 'left' });
      });
      var s = g.s;
      Mh.dot([s.M, s.N], { color: C.red, size: 6 });
      // khung biểu đồ biến dạng (góc trái): trục đứng = chiều cao tiết diện, ngang = biến dạng
      var px0 = x0 + W2 * 0.03, px1 = gx0 - W2 * 0.05, pyT = y1 - H2 * 0.14, pyB = y1 - H2 * 0.74;
      var exAx = px0 + (px1 - px0) * 0.42, epsSpan = 0.0075, kx = (px1 - px0) * 0.5 / epsSpan * 0.95;
      var Yof = function (yy) { return pyB + (yy + h / 2) / h * (pyT - pyB); }; // yy: toạ độ tiết diện (mm), +h/2 = mép trên
      var bw = (px1 - px0) * 0.16;
      Mh.poly([[px0, Yof(-h / 2)], [px0 + bw, Yof(-h / 2)], [px0 + bw, Yof(h / 2)], [px0, Yof(h / 2)]], { fill: C.bg, color: C.text, width: 1.5 });
      if (s.a > 0) Mh.poly([[px0, Yof(h / 2)], [px0 + bw, Yof(h / 2)], [px0 + bw, Yof(h / 2 - Math.min(s.a, h))], [px0, Yof(h / 2 - Math.min(s.a, h))]], { fill: C.fillBlue, color: C.blue, width: 1 });
      sec.bars.forEach(function (r) { Mh.dot([px0 + bw / 2, Yof(r.y)], { color: C.text, size: 2 }); });
      Mh.text([px0 + bw / 2, pyT + H2 * 0.05], 'tiết diện', { size: 11, color: C.muted });
      Mh.line([exAx, pyT], [exAx, pyB], { color: C.muted, width: 1.5 });
      Mh.text([exAx, pyT + H2 * 0.05], 'ε', { size: 13 });
      var eps = function (yy) { var t = h / 2 - yy; return st.c <= 0.5 ? -0.01 : g.m.eu * (s.c - t) / s.c; };
      var clampE = function (e) { return Math.max(-epsSpan, Math.min(epsSpan, e)); };
      var eT = eps(h / 2), eB = eps(-h / 2);
      Mh.poly([[exAx, pyT], [exAx + clampE(eT) * kx, pyT], [exAx + clampE(eB) * kx, pyB], [exAx, pyB]], { fill: C.fillPurple, color: C.purple, width: 1.5 });
      var ey = (g.m.code === 'aci' ? g.m.fy : g.m.Rs) / g.m.Es;
      [ey, -ey].forEach(function (e) { Mh.line([exAx + e * kx, pyT], [exAx + e * kx, pyB], { color: C.orange, width: 1, dash: 2 }); });
      Mh.text([exAx - ey * kx, pyB - H2 * 0.035], '−εy', { size: 10, color: C.orange });
      Mh.text([exAx + ey * kx, pyB - H2 * 0.035], '+εy', { size: 10, color: C.orange });
      s.bars.forEach(function (r) { Mh.dot([exAx + clampE(r.eps) * kx, Yof(r.y)], { color: r.sig >= 0 ? C.blue : C.red, size: 3 }); });
      Mh.text([(px0 + px1) / 2, pyB - H2 * 0.085], 'nén → phải, kéo → trái', { size: 10, color: C.muted });
    }
    function redraw() {
      solve();
      var s = g.s, bs = s.bars, top = bs.reduce(function (p, q) { return q.y > p.y ? q : p; }, bs[0]), bot = bs.reduce(function (p, q) { return q.y < p.y ? q : p; }, bs[0]);
      var Ftop = 0, Fbot = 0; bs.forEach(function (r) { if (Math.abs(r.y - top.y) < 1) Ftop += r.F; if (Math.abs(r.y - bot.y) < 1) Fbot += r.F; });
      var inf = st.c >= 1e5;
      out('c', inf ? '→ ∞ (nén đều)' : st.c <= 0.5 ? '0 (kéo đều)' : F(s.c, 1) + ' mm ; ' + F(s.a, 1) + ' mm');
      out('eps', st.c <= 0.5 ? 'kéo chảy ; kéo chảy' : F(top.eps * 1000, 2) + '‰ ; ' + F(bot.eps * 1000, 2) + '‰');
      out('sig', F(top.sig, 0) + ' ; ' + F(bot.sig, 0));
      out('F', F(s.conc.F, 1) + ' ; ' + F(Ftop, 1) + ' ; ' + F(Fbot, 1));
      out('NM', F(s.N, 1) + ' kN ; ' + F(s.M, 1) + ' kN·m');
      var ey = (g.m.code === 'aci' ? g.m.fy : g.m.Rs) / g.m.Es, eT = -bot.eps, txt;
      if (st.c <= 0.5) txt = 'Toàn bộ thép kéo chảy, bê tông không làm việc';
      else if (Math.abs(eT - ey) < 2e-5) txt = 'Thép chịu kéo vừa chảy đúng lúc bê tông đạt biến dạng cực hạn: điểm cân bằng';
      else if (eT >= ey) txt = 'Thép chịu kéo đã chảy: nhánh dưới điểm cân bằng (phá hoại dẻo)';
      else if (eT > 0) txt = 'Thép chịu kéo chưa chảy: nhánh trên điểm cân bằng (phá hoại giòn phía bê tông)';
      else txt = 'Toàn bộ thép chịu nén';
      out('zone', txt);
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { N: g.s.N, M: g.s.M, sp: g.sp.map(function (p) { return [p.k, Math.round(p.N), Math.round(p.M)]; }) }; };
    redraw();
  });
})();
