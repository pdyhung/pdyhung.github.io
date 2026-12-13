/* ch05_ma_sat_tut_neo.js */
(function () {
  'use strict';
  var f = function (x, d) { var s = (+x).toFixed(d === undefined ? 2 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return s.join(','); };

  /* svgKit: vẽ SVG trong ui.stage, tự vẽ lại khi đổi giao diện sáng/tối */
  function svgKit(ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:520px';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700',
        concrete: dk ? '#59606b' : '#d6d1c4', concrete2: dk ? '#6e7683' : '#bdb6a6', soil: dk ? '#5a4a33' : '#e9dcc0',
        asphalt: dk ? '#2b2f36' : '#555b63', water: dk ? 'rgba(91,157,255,.25)' : 'rgba(31,111,235,.15)' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); return el('polygon', a); }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 22; return el('text', a, s); }
    function dim(x1, x2, y, s, col) { line(x1, y, x2, y, { stroke: col, 'stroke-width': 1 }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 20 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, poly: poly, line: line, text: text, dim: dim, C: C, clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  }



  var fpu = 1860, Ep = 197000, A1 = 98.7;
  function EcF(fc, g) { return 0.043 * Math.pow(g || 2400, 1.5) * Math.sqrt(fc); }
  function fricK(K, mu, f, L) { return K + mu * 8 * f / (L * L); }
  function seat(fpj, k, D, L, ends) {
    var Ls = ends === 2 ? L / 2 : L, u = D * Ep * k / fpj, xs = null, fa, ov = false;
    if (u < 1) xs = -Math.log(1 - Math.sqrt(u)) / k;
    if (xs !== null && xs <= Ls) fa = fpj * Math.exp(-2 * k * xs);
    else { ov = true; xs = null; fa = (fpj * (1 - Math.exp(-k * Ls)) - k * D * Ep) / (Math.exp(k * Ls) - 1); }
    return { Ls: Ls, xs: xs, fa: fa, ov: ov };
  }
  function fProf(fpj, k, S, x) {
    var b = fpj * Math.exp(-k * x), a = b;
    if (S.ov || x < S.xs) a = S.fa * Math.exp(k * x);
    return { before: b, after: a };
  }

  function esLoss(Nb, Aps, fpbt, e, Mg, A, I, Eci) { // MPa; kN.m -> N.mm
    var P = Aps * fpbt, fcgp = P / A + P * e * e / I - Mg * 1e6 * e / I, n = Ep / Eci;
    return { P: P, fcgp: fcgp, n: n, d: (Nb - 1) / (2 * Nb) * n * fcgp };
  }
  function ltLoss(fpi, Aps, Ag, H, fci, dR) {
    var gh = 1.7 - 0.01 * H, gst = 35 / (7 + fci);
    return { gh: gh, gst: gst, cr: 10 * fpi * Aps / Ag * gh * gst, sh: 83 * gh * gst, rl: dR, tot: 10 * fpi * Aps / Ag * gh * gst + 83 * gh * gst + dR };
  }
  function camberUp(P, L, EI, eEnd, eMid) { return P * L * L / EI * (eEnd / 8 + 5 * (eMid - eEnd) / 48); }
  function defUDL(w, L, EI) { return 5 * w * Math.pow(L, 4) / (384 * EI); }
  function defPoint(Pl, a, L, EI) { if (a > L / 2) a = L - a; return Pl * a * (3 * L * L - 4 * a * a) / (48 * EI); }

  GeoWidget.register('ch05_ma_sat_tut_neo', function (ui, el) {
    var st = { r: 0.75, L: 33, f: 750, mu: 0.2, K7: 6.6, D: 6, ends: '2' };
    var g = ui.group('Thông số cáp');
    ui.number({ label: 'Ứng suất kích fpj / fpu', value: st.r, min: 0.5, max: 0.81, step: 0.01, onChange: function (v) { st.r = v; draw(); } }, g);
    ui.number({ label: 'Chiều dài cáp L (m)', value: st.L, min: 10, max: 60, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Độ lệch f giữa nhịp so với đầu dầm (mm)', value: st.f, min: 0, max: 1500, step: 10, onChange: function (v) { st.f = v; draw(); } }, g);
    ui.number({ label: 'Hệ số ma sát μ', value: st.mu, min: 0.05, max: 0.4, step: 0.01, onChange: function (v) { st.mu = v; draw(); } }, g);
    ui.number({ label: 'Hệ số lắc K (×10⁻⁷ mỗi mm)', value: st.K7, min: 0, max: 20, step: 0.1, onChange: function (v) { st.K7 = v; draw(); } }, g);
    ui.number({ label: 'Độ tụt neo Δ (mm)', value: st.D, min: 0, max: 15, step: 0.5, onChange: function (v) { st.D = v; draw(); } }, g);
    ui.select({ label: 'Kích cáp', value: st.ends, options: [['1', 'Một đầu'], ['2', 'Hai đầu']], onChange: function (v) { st.ends = v; draw(); } });
    var out = ui.readout([['al', 'Tổng góc lệch α của cả cáp'], ['kk', 'Hệ số k = K + 8μf/L² (mỗi mm)'], ['dF', 'Mất mát ma sát tại giữa nhịp ΔfpF'], ['xs', 'Chiều dài ảnh hưởng tụt neo'], ['fa', 'fp tại neo sau tụt neo'], ['dA', 'ΔfpA tại neo'], ['fm', 'fp giữa nhịp sau ma sát + tụt neo'], ['chk', 'fp tại neo so với 0,70fpu']]);
    var K = svgKit(ui, 820, 380, draw);
    function draw() {
      var C = K.C(); K.clear();
      var Lm = st.L * 1000, fpj = st.r * fpu, k = fricK(st.K7 * 1e-7, st.mu, st.f, Lm), S = seat(fpj, k, st.D, Lm, +st.ends);
      var x0 = 70, wL = 720, yT = 50, yB = 310, lo = 1000, hi = Math.max(fpj, 1420) + 20;
      var X = function (x) { return x0 + x / Lm * wL; }, Y = function (v) { return yB - (v - lo) / (hi - lo) * (yB - yT); };
      function dist(x) { return st.ends === '2' ? Math.min(x, Lm - x) : x; }
      K.line(x0, yB, x0 + wL, yB, { stroke: C.text }); K.line(x0, yB, x0, yT, { stroke: C.text });
      for (var v = 1000; v <= hi; v += 100) { K.line(x0 - 5, Y(v), x0, Y(v), { stroke: C.text }); K.text(x0 - 8, Y(v) + 6, f(v, 0), { fill: C.muted, 'text-anchor': 'end', 'font-size': 18 }); }
      var l70 = 0.7 * fpu;
      K.line(x0, Y(l70), x0 + wL, Y(l70), { stroke: C.purple, 'stroke-dasharray': '6 4' });
      K.text(x0 + wL, Y(l70) + 20, '0,70fpu = ' + f(l70, 0) + ' MPa', { fill: C.purple, 'text-anchor': 'end', 'font-size': 18 });
      var p1 = [], p2 = [];
      for (var i = 0; i <= 100; i++) { var x = Lm * i / 100, pr = fProf(fpj, k, S, dist(x)); p1.push(X(x).toFixed(1) + ',' + Y(pr.before).toFixed(1)); p2.push(X(x).toFixed(1) + ',' + Y(pr.after).toFixed(1)); }
      K.el('polyline', { points: p1.join(' '), fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '7 4' });
      K.el('polyline', { points: p2.join(' '), fill: 'none', stroke: C.blue, 'stroke-width': 4 });
      K.text(x0 + 10, yT - 14, 'Ứng suất cáp dọc theo chiều dài (MPa)', { fill: C.text, 'font-size': 20 });
      K.text(x0 + wL / 2, yB + 30, 'x dọc cáp (0 → L)', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      K.text(x0 + wL * 0.5, Y(fpj) - 6, 'fpj = ' + f(fpj, 0), { fill: C.orange, 'text-anchor': 'middle', 'font-size': 18 });
      K.line(x0, Y(fpj), x0 + wL, Y(fpj), { stroke: C.orange, 'stroke-width': 1 });
      K.text(x0 + wL * 0.62, yB - 12, '- - trước tụt neo     ― sau tụt neo', { fill: C.text, 'font-size': 18 });
      var xm = Lm / 2, pm = fProf(fpj, k, S, dist(xm)), fa = S.fa, ok = fa <= l70 + 1e-9;
      out('al', f(8 * st.f / Lm, 4) + ' rad'); out('kk', f(k * 1e6, 3) + ' ×10⁻⁶');
      out('dF', f(fpj - pm.before, 1) + ' MPa'); out('xs', S.ov ? 'vượt L/s: hai vùng chồng lấn' : f(S.xs / 1000, 2) + ' m');
      out('fa', f(fa, 1) + ' MPa'); out('dA', f(fpj - fa, 1) + ' MPa'); out('fm', f(pm.after, 1) + ' MPa');
      out('chk', ok ? 'Đạt (≤ ' + f(l70, 0) + ')' : 'Vượt ' + f(l70, 0) + ' MPa');
      st.res = { k: k, ov: S.ov, xs: S.xs, fa: fa, mid: pm.after, midBefore: pm.before };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
