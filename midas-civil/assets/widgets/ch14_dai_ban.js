/* ch14_dai_ban.js — Dải bản 1 m rộng trên các dầm chủ: tĩnh tải, hai bánh xe di chuyển ngang, bề rộng dải tương đương (Bài 2, 3). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch14_dai_ban', function (ui, el) {
    var st = { S: 2.4, ov: 0.9, nsp: 3, t: 0.2, P: 72.5, g: 1.8, IM: 33, mpf: 1.2, xc: 5.7, xmin: 0.6, barrier: 6.5, dw: 1.6875 };
    var env = null, dc = null, dw = null;
    var g1 = ui.group('Mặt cắt ngang bản mặt cầu');
    [['S', 'Khoảng cách dầm chủ S (m)', 1.2, 4, 0.1], ['ov', 'Phần hẫng mỗi bên (m)', 0, 1.6, 0.1], ['nsp', 'Số nhịp bản (số dầm − 1)', 2, 5, 1], ['t', 'Chiều dày bản t (m)', 0.15, 0.3, 0.01]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'nsp' ? Math.round(v) : v; solveAll(); draw(); } }, g1);
    });
    var g2 = ui.group('Hoạt tải bánh xe (trục 145 kN)');
    [['P', 'Tải một bánh P (kN)', 10, 150, 0.5], ['g', 'Khoảng cách hai bánh (m)', 0, 3, 0.1], ['IM', 'Lực xung kích IM (%)', 0, 75, 1], ['mpf', 'Hệ số làn xe m', 0.85, 1.2, 0.05]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; solveAll(); draw(); } }, g2);
    });
    var sl = ui.slider({ label: 'Vị trí tâm trục xe x_c (m)', min: 0, max: 12, step: 0.1, value: st.xc, decimals: 1, unit: 'm', onInput: function (v) { st.xc = v; draw(); } });
    var row = ui.row();
    ui.button(row, 'Đặt xe ở vị trí M⁺ lớn nhất', function () { st.xc = env.best.xPos; sl.set(st.xc); draw(); }, 'btn secondary');
    ui.button(row, 'Đặt xe ở vị trí M⁻ lớn nhất', function () { st.xc = env.best.xNeg; sl.set(st.xc); draw(); }, 'btn secondary');
    var out = ui.readout([['W', 'Bề rộng bản W'], ['bw', 'Dải tương đương +M / −M'], ['now', 'Dải 1 xe tại x_c: M⁺ / M⁻'], ['ep', 'Bất lợi nhất M⁺ (dải)'], ['en', 'Bất lợi nhất M⁻ (dải)'], ['pm', 'LL+IM trên 1 m: +M / −M'], ['dl', 'DC, DW trên 1 m: +M / −M'], ['mu', 'Mu cường độ I: +M / −M']]);
    var K = MK.svg(ui, 600, 420, draw);
    function W() { return st.S * st.nsp + 2 * st.ov; }
    function barrierLoads() { return [{ x: 0.2, P: st.barrier }, { x: W() - 0.2, P: st.barrier }]; }
    function solveAll() {
      if (st.xc > W()) { st.xc = W(); sl.set(st.xc); }
      env = MK.dk.envelope({ S: st.S, nsp: st.nsp, ov: st.ov, P: st.P, g: st.g, xmin: st.xmin, step: 0.1, dx: 0.2 });
      dc = MK.dk.strip({ S: st.S, nsp: st.nsp, ov: st.ov, q: st.t * 25, loads: barrierLoads(), dx: 0.2 });
      dw = MK.dk.strip({ S: st.S, nsp: st.nsp, ov: st.ov, q: st.dw, dx: 0.2 });
    }
    solveAll();
    function draw() {
      var C = K.C(); K.clear(); var w = W(), sx = 540 / w, x0 = 30, i, k;
      function X(x) { return x0 + x * sx; }
      var loads = MK.dk.axle(st.xc, st.g, st.P, w, st.xmin);
      var r = MK.dk.strip({ S: st.S, nsp: st.nsp, ov: st.ov, loads: loads, q: 0, dx: 0.2 });
      var yS = 100, th = Math.max(8, st.t * 40);
      /* mặt cắt */
      K.el('rect', { x: X(0), y: yS, width: w * sx, height: th, fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
      for (k = 0; k <= st.nsp; k++) {
        var gx = X(st.ov + k * st.S);
        K.el('rect', { x: gx - 14, y: yS + th, width: 28, height: 34, fill: C.steel, stroke: C.text });
        K.poly([[gx, yS + th + 34], [gx - 12, yS + th + 52], [gx + 12, yS + th + 52]], { fill: C.panel, stroke: C.text });
      }
      K.dim(X(st.ov), X(st.ov + st.S), yS + th + 86, 'S = ' + MK.f(st.S, 2) + ' m', C.muted);
      if (st.ov > 0.05) K.dim(X(0), X(st.ov), yS + th + 86, MK.f(st.ov, 1), C.muted);
      loads.forEach(function (l) { K.arrow(X(l.x), yS - 52, X(l.x), yS - 2, C.red, 4); K.text(X(l.x), yS - 58, MK.f(l.P, 1), { 'font-size': 18, 'text-anchor': 'middle', fill: C.red }); });
      [0.2, w - 0.2].forEach(function (bx) { K.el('rect', { x: X(bx) - 6, y: yS - 24, width: 12, height: 24, fill: C.muted }); });
      K.text(30, 24, 'Mặt cắt ngang bản, W = ' + MK.f(w, 2) + ' m (dải rộng 1 m dọc cầu)', { 'font-size': 18, fill: C.text });
      /* biểu đồ mô men */
      var yB = 305, mxAbs = Math.max(Math.abs(env.best.Mpos), Math.abs(env.best.Mneg), 1), scM = 70 / mxAbs;
      K.line(X(0), yB, X(w), yB, { stroke: C.muted, 'stroke-width': 1.5 });
      var pts = [], s = r.sol, nn = r.model.nodes.length;
      for (i = 0; i < nn; i++) { var Mv = i < nn - 1 ? s.at(i, 0).M : s.at(i - 1, s.L[i - 1]).M; pts.push([X(r.model.nodes[i][0]), yB + Mv * scM]); }
      K.poly([[X(0), yB]].concat(pts, [[X(w), yB]]), { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      for (k = 0; k <= st.nsp; k++) K.line(X(st.ov + k * st.S), yB - 70, X(st.ov + k * st.S), yB + 70, { stroke: C.border, 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      K.text(30, yB - 80, 'Mô men dải do trục xe (M⁺ vẽ dưới trục)', { 'font-size': 18, fill: C.blue });
      var wd = MK.dk.width(st.S), fac = (1 + st.IM / 100) * st.mpf;
      var sp = Math.max.apply(null, r.pos), sn = Math.min.apply(null, r.neg.slice(1, st.nsp));
      K.text(30, 404, 'Mô men đã vẽ chưa nhân (1 + IM)·m, chưa chia cho bề rộng dải', { 'font-size': 18, fill: C.muted });
      /* kết quả */
      var posPer = env.best.Mpos * fac / wd.pos, negPer = env.best.Mneg * fac / wd.neg;
      var ip = 0, ineg = 1, v;
      /* dùng tĩnh tải tại nhịp / gối tương ứng vị trí bất lợi */
      var rp = MK.dk.strip({ S: st.S, nsp: st.nsp, ov: st.ov, loads: MK.dk.axle(env.best.xPos, st.g, st.P, w, st.xmin), q: 0, dx: 0.2 });
      var rn = MK.dk.strip({ S: st.S, nsp: st.nsp, ov: st.ov, loads: MK.dk.axle(env.best.xNeg, st.g, st.P, w, st.xmin), q: 0, dx: 0.2 });
      rp.pos.forEach(function (z, j) { if (z > rp.pos[ip]) ip = j; });
      for (k = 1; k < st.nsp; k++) if (rn.neg[k] < rn.neg[ineg]) ineg = k;
      var dcP = dc.pos[ip], dwP = dw.pos[ip], dcN = dc.neg[ineg], dwN = dw.neg[ineg];
      var muP = 1.25 * dcP + 1.5 * dwP + 1.75 * posPer, muN = 1.25 * dcN + 1.5 * dwN + 1.75 * negPer;
      out('W', MK.f(w, 2) + ' m');
      out('bw', MK.f(wd.pos, 2) + ' / ' + MK.f(wd.neg, 2) + ' m');
      out('now', MK.f(sp, 1) + ' / ' + MK.f(sn, 1) + ' kN·m');
      out('ep', MK.f(env.best.Mpos, 1) + ' kN·m, x_c = ' + MK.f(env.best.xPos, 1));
      out('en', MK.f(env.best.Mneg, 1) + ' kN·m, x_c = ' + MK.f(env.best.xNeg, 1));
      out('pm', MK.f(posPer, 1) + ' / ' + MK.f(negPer, 1) + ' kN·m/m');
      out('dl', MK.f(dcP + dwP, 2) + ' / ' + MK.f(dcN + dwN, 2) + ' kN·m/m');
      out('mu', MK.f(muP, 1) + ' / ' + MK.f(muN, 1) + ' kN·m/m');
      st.res = { env: env.best, posPer: posPer, negPer: negPer, dcP: dcP, dwP: dwP, dcN: dcN, dwN: dwN, muP: muP, muN: muN, wd: wd, now: { pos: sp, neg: sn } };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
