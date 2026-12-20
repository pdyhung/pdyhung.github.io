(function () {
  'use strict';
  /* Widget dùng chung `tiet_dien`: tiết diện cột với vị trí trục trung hoà, vùng nén quy đổi, biểu đồ biến dạng,
     ứng suất từng thanh thép, hợp lực N và mômen M tương ứng (tương thích biến dạng, TCVN 5574:2018 hoặc ACI 318-19).
     Cấu hình JSON:
     {"sec":{…như tuong_tac…}, "code":"tcvn"|"aci", "tcvn":{"B":"B25","thep":"CB400-V"}, "aci":{"fc":28,"fy":420,"tie":"tied"},
      "c":200 (mm), "th":90 (độ, hướng thớ nén: 90 = nén phía trên), "mode":"c"|"N" (điều khiển bằng c hay bằng N), "N":1500,
      "ctrls":["code","c","th","N"], "showTh":false}
  */
  GeoWidget.register('tiet_dien', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var S0 = Object.assign({ type: 'rect', b: 400, h: 600, a: 50, nb: 3, nh: 4, d: 22 }, cfg.sec || {});
    var D0 = { code: cfg.code || 'tcvn', B: (cfg.tcvn || {}).B || 'B25', thep: (cfg.tcvn || {}).thep || 'CB400-V',
      fc: (cfg.aci || {}).fc || 28, fy: (cfg.aci || {}).fy || 420, tie: (cfg.aci || {}).tie || 'tied',
      c: cfg.c || 200, th: cfg.th != null ? cfg.th : 90, mode: cfg.mode || 'c', N: cfg.N != null ? cfg.N : 1500 };
    var st = JSON.parse(JSON.stringify(D0));
    var sec = S0.type === 'circle' ? L.circle(S0) : L.rect(S0);
    var ctrls = cfg.ctrls || ['code', st.mode === 'N' ? 'N' : 'c'].concat(cfg.showTh ? ['th'] : []);
    var has = function (k) { return ctrls.indexOf(k) >= 0; };
    var W = {}, depth0 = Math.max(sec.b, sec.h);
    if (has('code')) W.code = ui.select({ label: 'Tiêu chuẩn', value: st.code, options: [['tcvn', 'TCVN 5574:2018 (Rb trên 0,8c ; εb = 0,0035)'], ['aci', 'ACI 318-19 (0,85f\'c trên β₁c ; εcu = 0,003)']], onChange: function (v) { st.code = v; redraw(); } });
    if (has('c')) W.c = ui.slider({ label: 'Chiều cao vùng nén thực c', min: 10, max: Math.round(depth0 * 1.4), step: 1, value: st.c, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    if (has('N')) W.N = ui.slider({ label: 'Lực dọc N (nén +)', min: -2000, max: cfg.Nmax || 8000, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    if (has('th')) W.th = ui.slider({ label: 'Góc hướng nén θ (90° = nén phía trên)', min: 0, max: 180, step: 1, value: st.th, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    if (has('B')) W.B = ui.select({ label: 'TCVN: cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k]; }), onChange: function (v) { st.B = v; redraw(); } });
    if (has('thep')) W.thep = ui.select({ label: 'TCVN: cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k]; }), onChange: function (v) { st.thep = v; redraw(); } });
    if (has('fc')) W.fc = ui.slider({ label: 'ACI: f\'c', min: 20, max: 60, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = st[k]; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['c', 'c ; chiều cao khối nén (0,8c hoặc β₁c)'], ['eps', 'Biến dạng thép biên: nén ; kéo'], ['sig', 'Ứng suất thép biên: nén ; kéo (MPa)'],
      ['Cc', 'Hợp lực bê tông vùng nén'], ['NM', 'Hợp lực N ; mômen M quanh trọng tâm'], ['phi', 'Trạng thái']]);
    var g = {};
    function solve() {
      g.mat = st.code === 'aci' ? L.aciMat(st.fc, st.fy, { tie: st.tie }) : L.tcvnMat(st.B, st.thep);
      if (st.mode === 'N' && has('N')) {
        var s = L.solveC(sec, g.mat, st.th, st.N);
        g.s = s || L.state(sec, g.mat, st.th, st.N > 0 ? depth0 * 50 : 1e-6);
        g.outside = !s;
      } else { g.s = L.state(sec, g.mat, st.th, st.c); g.outside = false; }
    }
    var W2 = sec.b, H2 = sec.h, gap = Math.max(W2, H2) * 0.25, pw = Math.max(W2, H2) * 0.55;
    var bb = [-W2 / 2 - gap * 0.6, H2 / 2 + gap * 0.9, W2 / 2 + gap + 2 * pw + gap, -H2 / 2 - gap * 0.9];
    var B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 480,
      hint: 'Trái: tiết diện, vùng nén quy đổi (tô xanh), trục trung hoà (nét đứt) · Giữa: biến dạng · Phải: ứng suất thép (xanh nén, đỏ kéo)', aria: 'Tiết diện cột với vùng nén, biến dạng và ứng suất cốt thép' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = g.s, n = L.dir(st.th);
      Mh.poly(sec.poly, { fill: C.bg, color: C.text, width: 2 });
      if (s.conc.poly && s.conc.poly.length > 2) Mh.poly(s.conc.poly, { fill: C.fillBlue, color: C.blue, width: 1 });
      // trục trung hoà: đường s = smax − c
      var lim = s.smax - s.c, tx = -n[1], ty = n[0], Rr = Math.max(W2, H2);
      if (s.c > 0 && s.c < s.depth * 1.6) {
        var pr = sec.poly.map(function (q) { return q[0] * tx + q[1] * ty; }), u0 = Math.min.apply(null, pr), u1 = Math.max.apply(null, pr), ext = (u1 - u0) * 0.12;
        var p0 = [n[0] * lim + tx * (u1 + ext), n[1] * lim + ty * (u1 + ext)], p1 = [n[0] * lim + tx * (u0 - ext), n[1] * lim + ty * (u0 - ext)];
        Mh.line(p0, p1, { color: C.purple, width: 2, dash: 2 });
      }
      var fyT = g.mat.code === 'aci' ? g.mat.fy : g.mat.Rs, fyC = g.mat.code === 'aci' ? g.mat.fy : g.mat.Rsc;
      s.bars.forEach(function (r) {
        var col = r.sig > 1 ? C.blue : r.sig < -1 ? C.red : C.muted;
        board.create('circle', [[r.x, r.y], Math.max(r.d / 2, 6)], { fixed: true, highlight: false, strokeColor: col, fillColor: col, fillOpacity: Math.min(1, 0.3 + 0.7 * Math.abs(r.sig) / Math.max(fyT, fyC)), strokeWidth: 1.5 });
      });
      Mh.text([0, -H2 / 2 - gap * 0.45], (sec.type === 'circle' ? 'D = ' + sec.D : sec.b + ' × ' + sec.h) + ' mm', { size: 12, color: C.muted });
      // biểu đồ biến dạng và ứng suất theo chiều sâu (trục đứng = toạ độ theo hướng n)
      var x0 = W2 / 2 + gap, top = s.smax, bot = s.smax - s.depth;
      var eu = g.mat.eu, emax = Math.max(eu, Math.abs(Math.min.apply(null, s.bars.map(function (r) { return r.eps; }).concat([0])))), ks = pw * 0.45 / Math.max(emax, 0.004);
      var ex = x0 + pw * 0.5;
      Mh.line([ex, top], [ex, bot], { color: C.muted, width: 1.5 });
      Mh.text([ex, top + gap * 0.45], 'ε', { size: 14 });
      if (s.c > 0) {
        var et = eu, eb = eu * (s.c - s.depth) / s.c;
        Mh.poly([[ex, top], [ex + et * ks, top], [ex + eb * ks, bot], [ex, bot]], { fill: C.fillPurple, color: C.purple, width: 1.5 });
        Mh.text([ex + et * ks, top + gap * 0.18], F(eu * 1000, 1) + '‰', { size: 11, color: C.purple });
      }
      var sx0 = x0 + pw + gap * 0.5 + pw * 0.5, ksig = pw * 0.45 / Math.max(fyT, fyC);
      Mh.line([sx0, top], [sx0, bot], { color: C.muted, width: 1.5 });
      Mh.text([sx0, top + gap * 0.45], 'σ thép, khối nén', { size: 12 });
      if (s.a > 0) {
        var fcb = g.mat.code === 'aci' ? 0.85 * g.mat.fc : g.mat.Rb, wb = Math.min(pw * 0.45, fcb * ksig * 4);
        Mh.poly([[sx0, top], [sx0 + wb, top], [sx0 + wb, top - s.a], [sx0, top - s.a]], { fill: C.fillBlue, color: C.blue, width: 1 });
      }
      s.bars.forEach(function (r) {
        var y = top - r.t, col = r.sig > 1 ? C.blue : r.sig < -1 ? C.red : C.muted;
        if (Math.abs(r.sig) > 1) Mh.force([sx0, y], [sx0 + r.sig * ksig, y], '', { color: col, width: 2 });
      });
      var used = [];
      s.bars.slice().sort(function (p, q) { return p.t - q.t; }).forEach(function (r) {
        if (Math.abs(r.sig) <= 1 || used.some(function (t) { return Math.abs(t - r.t) < gap * 0.22; })) return; used.push(r.t);
        Mh.text([sx0 + r.sig * ksig + (r.sig > 0 ? 1 : -1) * gap * 0.15, top - r.t], F(r.sig, 0), { size: 11, color: r.sig > 0 ? C.blue : C.red, ax: r.sig > 0 ? 'left' : 'right' });
      });
    }
    function redraw() {
      solve();
      var s = g.s, bs = s.bars, aci = g.mat.code === 'aci';
      var bc = bs.reduce(function (p, q) { return q.eps > p.eps ? q : p; }, bs[0]), bt = bs.reduce(function (p, q) { return q.eps < p.eps ? q : p; }, bs[0]);
      out('c', F(s.c, 1) + ' mm ; ' + F(s.a, 1) + ' mm' + (g.outside ? ' (N vượt khả năng)' : ''));
      out('eps', F(bc.eps * 1000, 2) + '‰ ; ' + F(-bt.eps * 1000, 2) + '‰');
      out('sig', F(bc.sig, 0) + ' ; ' + F(-bt.sig, 0));
      out('Cc', F(s.conc.F, 1) + ' kN');
      out('NM', F(s.N, 1) + ' kN ; ' + F(s.M, 1) + ' kN·m');
      var ety = (aci ? g.mat.fy : g.mat.Rs) / g.mat.Es, et = s.epsT;
      var txt = et >= ety ? 'Thép chịu kéo biên đã chảy' : et > 0 ? 'Thép chịu kéo biên chưa chảy' : 'Toàn bộ thép chịu nén';
      if (aci) txt += ' ; φ = ' + F(s.phi, 3) + (et <= ety ? ' (kiểm soát nén)' : et >= ety + 0.003 ? ' (kiểm soát kéo)' : ' (chuyển tiếp)');
      else txt += ' ; ξ = 0,8c/h₀ = ' + F(s.a / (s.dt || 1), 3) + ', ξR = ' + F(L.xiR(g.mat), 3);
      out('phi', txt);
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { N: g.s.N, M: g.s.M, c: g.s.c, epsT: g.s.epsT, phi: g.s.phi }; };
    redraw();
  });
})();
