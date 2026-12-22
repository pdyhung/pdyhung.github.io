/* ch06 bài 2: phân tích load-out theo bước. Kết cấu (mô hình dầm tương đương dài 40 m, EI) đặt trên 5 guốc trượt A…E cách nhau 10 m,
   tải trọng bản thân phân bố đều w = W·g/40. Mép bãi tại x = 0; mép trước kết cấu ở x = s. Guốc trên bãi: gối cứng.
   Guốc trên sà lan: lò xo k_b (độ mềm cục bộ của boong và sà lan) nối tới mặt boong, mặt boong lệch so với bãi δ (âm: thấp hơn).
   Lò xo kèm lún cho trước được mô hình bằng thanh dàn đứng dài 1 m, EA = k_b, chân thanh là gối khớp có chuyển vị cưỡng bức δ.
   Giải bằng GeoWidget.Frame.solve; bao phản lực lấy qua mọi bước s = 0…45 m (bước 0,5 m). Lực kéo F = W·g·(μ + sinα). Số liệu minh họa. */
(function () {
  'use strict';
  GeoWidget.register('ch06_loadout_buoc', function (ui, el) {
    var Fr = GeoWidget.Frame, fmt = GeoWidget.fmt, g = 9.81, P = [0, 10, 20, 30, 40], LBL = ['A', 'B', 'C', 'D', 'E'], Ls = 40;
    var D = { s: 25, d: -20, kb: 200, W: 1000, EI: 4, mu: 0.15, slope: 0 }, st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('s', 'Bước kéo: mép trước kết cấu đã qua mép bãi s', 0, 45, 0.5, 1, 'm');
    sl('d', 'Mặt boong so với bãi δ (âm: thấp hơn)', -60, 60, 1, 0, 'mm');
    sl('kb', 'Độ cứng gối trên sà lan k_b', 20, 2000, 10, 0, 'MN/m');
    sl('W', 'Trọng lượng kết cấu W', 200, 3000, 10, 0, 't');
    sl('EI', 'Độ cứng chống uốn tương đương EI (×10⁶)', 0.5, 20, 0.5, 1, 'kN·m²');
    sl('mu', 'Hệ số ma sát khởi động μ (minh họa)', 0.05, 0.3, 0.01, 2, '');
    sl('slope', 'Độ dốc đường trượt (lên dốc dương)', -1, 1, 0.1, 1, '%');
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 3', function () { st = Object.assign({}, D); Object.keys(D).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'δ = 0', function () { st.d = 0; ctl.d.set(0); redraw(); }, 'btn chip');
    var out = ui.readout([['on', 'Guốc đang trên sà lan'], ['R', 'Phản lực A ; B ; C ; D ; E (kN)'], ['M', 'Mômen lớn nhất (+ căng dưới) ; nhỏ nhất'],
      ['env', 'Bao phản lực qua mọi bước (với δ, k_b đang chọn)'], ['ref', 'So với trên bãi (5 gối cứng, cùng mức)'], ['F', 'Lực kéo khởi động F = W·g·(μ + sinα)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-44, 12, 50, -17], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 440,
      hint: 'Trên: kết cấu trên guốc A…E, mũi tên là phản lực (kN) · Dưới: biểu đồ mômen (kN·m), vẽ phía thớ căng · Độ lệch boong phóng đại', aria: 'Phản lực và mômen khi load-out theo bước' });
    function solve(s, d, kb, W, EI) {
      var w = W * g / Ls, nodes = P.map(function (p) { return [s - Ls + p, 0]; }), members = [0, 1, 2, 3].map(function (i) { return { i: i, j: i + 1, type: 'frame' }; });
      var sup = [], spr = [];
      P.forEach(function (p, i) {
        var x = s - Ls + p;
        if (x <= 1e-9) { sup.push({ n: i, type: 'free', uy: 1, ux: i === 0 ? 1 : 0 }); spr.push(-1); }
        else { var k = nodes.length; nodes.push([x, -1]); members.push({ i: k, j: i, type: 'truss', EA: kb * 1000 }); spr.push(members.length - 1);
          sup.push({ n: k, type: 'pin', dy: d / 1000 }); if (i === 0) sup.push({ n: 0, type: 'free', ux: 1 }); }
      });
      var r = Fr.solve({ nodes: nodes, members: members, supports: sup, loads: [0, 1, 2, 3].map(function (m) { return { t: 'wg', m: m, w: w }; }), EI: EI * 1e6, EA: 1e9 });
      if (!r.ok) return null;
      var R = P.map(function (p, i) { return spr[i] < 0 ? r.R[i][1] : -r.mem[spr[i]].N(0); });
      var Mx = -Infinity, Mn = Infinity, Ms = [];
      for (var m = 0; m < 4; m++) { var o = r.mem[m], pts = []; for (var k2 = 0; k2 <= 40; k2++) { var x2 = o.L * k2 / 40, v = o.M(x2); pts.push([nodes[m][0] + x2, v]); if (v > Mx) Mx = v; if (v < Mn) Mn = v; } Ms.push(pts); }
      return { R: R, Mx: Mx, Mn: Mn, Ms: Ms, onB: P.map(function (p) { return s - Ls + p > 1e-9; }), x: P.map(function (p) { return s - Ls + p; }) };
    }
    var cur = null;
    function calc() {
      var r = solve(st.s, st.d, st.kb, st.W, st.EI), ref = solve(0, 0, st.kb, st.W, st.EI), env = [0, 0, 0, 0, 0], at = [0, 0, 0, 0, 0], Menv = 0;
      for (var s = 0; s <= 45 + 1e-9; s += 0.5) {
        var q = solve(s, st.d, st.kb, st.W, st.EI); if (!q) continue;
        q.R.forEach(function (v, i) { if (v > env[i]) { env[i] = v; at[i] = s; } });
        Menv = Math.max(Menv, Math.abs(q.Mn), Math.abs(q.Mx));
      }
      var a = Math.atan(st.slope / 100), F = st.W * g * (st.mu + Math.sin(a));
      return { r: r, ref: ref, env: env, at: at, Menv: Menv, F: F, Rmax: Math.max.apply(null, env), Rref: Math.max.apply(null, ref.R), Mref: Math.max(Math.abs(ref.Mn), ref.Mx) };
    }
    function draw(board, C) {
      var c = cur, r = c.r, M = GeoWidget.mech(board, C), ex = 25, yd = Math.max(-2.5, Math.min(2.5, st.d / 1000 * ex)), yb = 4;
      M.poly([[-44, 0], [0, 0], [0, -3], [-44, -3]], { fill: C.bg, color: C.muted, width: 1 });
      M.text([-30, -1.5], 'bãi', { color: C.muted, size: 12 });
      M.poly([[0.6, yd], [50, yd], [50, yd - 3], [1.5, yd - 3]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.text([40, yd - 1.5], 'sà lan', { color: C.blue, size: 12 });
      if (!r) { M.text([0, 6], 'Mô hình không ổn định', { color: C.red }); return; }
      var x0 = r.x[0], x1 = r.x[4];
      M.poly([[x0, yb], [x1, yb], [x1, yb + 1.6], [x0, yb + 1.6]], { fill: C.fillOrange, color: C.orange, width: 2 });
      var Rm = Math.max.apply(null, r.R.map(Math.abs)) || 1;
      r.x.forEach(function (x, i) {
        var y0 = r.onB[i] ? yd : 0;
        M.line([x, y0], [x, yb], { color: r.onB[i] ? C.blue : C.muted, width: 2 });
        var len = 0.5 + 2.6 * Math.abs(r.R[i]) / Rm, up = r.R[i] >= 0;
        M.force(up ? [x + 1, yb - len] : [x + 1, yb], up ? [x + 1, yb] : [x + 1, yb - len], '', { color: up ? C.green : C.red, width: 2.5 });
        M.text([x, yb + 2.4], LBL[i] + ' ' + fmt(r.R[i], 0), { color: up ? C.green : C.red, size: 12 });
      });
      var base = -11, sc = 6 / Math.max(Math.abs(r.Mn), Math.abs(r.Mx), 1);
      M.line([x0, base], [x1, base], { color: C.text, width: 1.5 });
      r.Ms.forEach(function (pts) {
        var poly = [[pts[0][0], base]].concat(pts.map(function (p) { return [p[0], base - p[1] * sc]; })).concat([[pts[pts.length - 1][0], base]]);
        M.poly(poly, { fill: C.fillBlue, color: C.blue, width: 1.5 });
      });
      var iMn, iMx, vMn = Infinity, vMx = -Infinity;
      r.Ms.forEach(function (pts) { pts.forEach(function (p) { if (p[1] < vMn) { vMn = p[1]; iMn = p; } if (p[1] > vMx) { vMx = p[1]; iMx = p; } }); });
      M.text([iMn[0], base - iMn[1] * sc + 0.9], fmt(iMn[1], 0), { color: C.blue, size: 12 });
      M.text([iMx[0], base - iMx[1] * sc - 0.9], fmt(iMx[1], 0), { color: C.blue, size: 12 });
      M.line([0, -3.2], [0, base + 6.5], { color: C.muted, width: 1, dash: 2 });
      M.text([x0 - 1, base], 'M', { color: C.blue, size: 13, ax: 'right' });
    }
    function redraw() {
      cur = calc(); var c = cur, r = c.r;
      if (r) {
        var on = LBL.filter(function (l, i) { return r.onB[i]; });
        out('on', on.length ? on.join(', ') + ' (' + on.length + '/5)' : 'chưa có guốc nào');
        out('R', r.R.map(function (v) { return fmt(v, 0); }).join(' ; ') + '  · tổng ' + fmt(r.R.reduce(function (a, b) { return a + b; }, 0), 0));
        out('M', fmt(r.Mx, 0) + ' ; ' + fmt(r.Mn, 0) + ' kN·m');
      }
      out('env', 'max ' + fmt(c.Rmax, 0) + ' kN tại guốc ' + LBL[c.env.indexOf(c.Rmax)] + ' (s = ' + fmt(c.at[c.env.indexOf(c.Rmax)], 1) + ' m) ; |M|max ' + fmt(c.Menv, 0) + ' kN·m');
      out('ref', 'R max ' + fmt(c.Rref, 0) + ' kN, |M| max ' + fmt(c.Mref, 0) + ' kN·m → bao lớn hơn ' + fmt((c.Rmax / c.Rref - 1) * 100, 0) + ' % và ' + fmt((c.Menv / c.Mref - 1) * 100, 0) + ' %');
      out('F', fmt(c.F, 1) + ' kN (' + fmt(c.F / (st.W * g) * 100, 1) + ' % W)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { var c = cur; return { R: c.r && c.r.R, Mx: c.r && c.r.Mx, Mn: c.r && c.r.Mn, env: c.env, at: c.at, Menv: c.Menv, F: c.F, Rref: c.Rref, Mref: c.Mref }; };
  });
})();
