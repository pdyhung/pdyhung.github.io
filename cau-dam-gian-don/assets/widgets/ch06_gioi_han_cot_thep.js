/* ch06_gioi_han_cot_thep.js */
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



  var L = 32.4, A = 564700, yb = 818, Hg = 1650, I = 1.930e11, ts = 200, Hc = Hg + ts;
  var Sb = I / yb, St = I / (Hg - yb), aps1 = 98.7, fpu = 1860, fpj = 0.75 * fpu;
  var wg = 13.84, wsl = 0.2 * 2.2 * 24.5 + 5 * 0.2 * 1.1 * 2 * 24.5 / 32.4, wdc2 = 2 * (6 + 0.15 * 24.5) / 5, wdw = 0.075 * 22.5 * 8 / 5, Lb = 33; /* Chương 4: DC1 = dầm + bản + dầm ngang, DC2 = lan can 6 kN/m + lề */
  function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
  var nm = Ec(30) / Ec(45);
  var ybc = 1180.5625949319133, Ic = 384779833581.044; /* mặt cắt liên hợp, Chương 4 */
  var Sbc = Ic / ybc, Stc = Ic / (Hc - ybc), Stgc = Ic / (Hg - ybc);
  function Pforce(N, f) { return N * aps1 * f / 1000; } /* f: ứng suất cáp (MPa) */
  function Mw(w, x) { x = x === undefined ? L / 2 : x; return w * x * (L - x) / 2; }
  function ypcAt(x, ym, ye) { return ym + (ye - ym) * Math.pow(1 - 2 * (x + 0.3) / Lb, 2); }
  function beta1(fc) { return Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7)); }
  function flex(Aps, dp, b, hf, bw, fc) {
    var k = 0.28, b1 = beta1(fc), den0 = 0.85 * fc * b1 * b + k * Aps * fpu / dp;
    var c = Aps * fpu / den0, T = false;
    if (b1 * c > hf) { T = true; c = (Aps * fpu - 0.85 * fc * (b - bw) * hf) / (0.85 * fc * b1 * bw + k * Aps * fpu / dp); }
    var a = b1 * c, fps = fpu * (1 - k * c / dp), Mn = Aps * fps * (dp - a / 2);
    if (T) Mn += 0.85 * fc * (b - bw) * hf * (a / 2 - hf / 2);
    var et = 0.003 * (dp - c) / c, phi = et >= 0.005 ? 1 : (et <= 0.002 ? 0.75 : 0.75 + 0.25 * (et - 0.002) / 0.003);
    return { b1: b1, c: c, a: a, T: T, fps: fps, Mn: Mn / 1e6, et: et, phi: phi, phiMn: phi * Mn / 1e6, cdp: c / dp };
  }
  function pct(ok) { return ok ? 'ĐẠT' : 'KHÔNG ĐẠT'; }
  function fillOK(C, ok) { return ok ? C.green : C.red; }

  GeoWidget.register('ch06_gioi_han_cot_thep', function (ui, el) {
    var st = { N: 48, ym: 175, fpe: 1121.0, Mu: 10124.8 };
    var g = ui.group('Cáp và nội lực giữa nhịp');
    ui.number({ label: 'Số tao 12,7 mm (N)', value: st.N, min: 2, max: 90, step: 1, onChange: function (v) { st.N = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Trọng tâm cáp cách đáy (mm)', value: st.ym, min: 60, max: 400, step: 10, onChange: function (v) { st.ym = v; draw(); } }, g);
    ui.number({ label: 'Ứng suất cáp hữu hiệu fpe (MPa)', value: st.fpe, min: 800, max: 1395, step: 5, onChange: function (v) { st.fpe = v; draw(); } }, g);
    ui.number({ label: 'Mô men tính toán Mu (kN·m)', value: st.Mu, min: 500, max: 30000, step: 100, onChange: function (v) { st.Mu = v; draw(); } }, g);
    var out = ui.readout([['fr', 'fr = 0,63·√f\'c (dầm 45 MPa)'], ['fcpe', 'fcpe: nén thớ dưới do Pe'], ['Mcr', 'Mô men nứt Mcr'], ['m12', '1,2·Mcr'], ['m133', '1,33·Mu'], ['req', 'Yêu cầu tối thiểu = min(1,2Mcr; 1,33Mu)'], ['phiMn', 'φMn'], ['chk', 'Cốt thép tối thiểu'], ['cdp', 'c/dp'], ['et', 'εt'], ['chk2', 'Hạn chế cốt thép tối đa']]);
    var K = svgKit(ui, 820, 380, draw);
    function mcrOf(N) {
      var P = Pforce(N, st.fpe) * 1000, e = yb - st.ym, fr = 0.63 * Math.sqrt(45), fcpe = P / A + P * e / Sb;
      var Md = (Mw(wg) + Mw(wsl)) * 1e6, Mcr = Math.max(Sbc * (fr + fcpe) - Md * (Sbc / Sb - 1), Sbc * fr);
      return { fr: fr, fcpe: fcpe, Mcr: Mcr / 1e6 };
    }
    function draw() {
      var C = K.C(); K.clear();
      var Aps = st.N * aps1, q = flex(Aps, 1850 - st.ym, 2200, 200, 200, 30), m = mcrOf(st.N);
      var req = Math.min(1.2 * m.Mcr, 1.33 * st.Mu), ok = q.phiMn >= req - 1e-9, okmax = q.cdp <= 0.42;
      /* biểu đồ cột */
      var bars = [['Mcr', m.Mcr, C.muted], ['1,2Mcr', 1.2 * m.Mcr, C.orange], ['Mu', st.Mu, C.blue], ['1,33Mu', 1.33 * st.Mu, C.purple], ['φMn', q.phiMn, ok ? C.green : C.red]];
      var vmax = Math.max.apply(null, bars.map(function (b) { return b[1]; })) * 1.1, py = 40, ph = 250, px = 30;
      bars.forEach(function (b, i) {
        var h = b[1] / vmax * ph, x = px + i * 78;
        K.el('rect', { x: x, y: py + ph - h, width: 56, height: h, fill: b[2], 'fill-opacity': 0.6, stroke: b[2] });
        K.text(x + 28, py + ph + 22, b[0], { fill: C.text, 'text-anchor': 'middle', 'font-size': 16 });
        K.text(x + 28, py + ph - h - 6, f(b[1], 0), { fill: C.text, 'text-anchor': 'middle', 'font-size': 16 });
      });
      K.line(px - 6, py + ph - req / vmax * ph, px + 5 * 78, py + ph - req / vmax * ph, { stroke: C.red, 'stroke-dasharray': '6 4' });
      K.text(px, py - 12, 'Mô men (kN·m)', { fill: C.muted, 'font-size': 18 });
      /* đường φMn theo số tao */
      var qx = 470, qw = 320, qh = 250, Ns = [], i, pm = [], rq = [], mx = 0;
      for (i = 2; i <= 70; i += 2) { var Ai = i * aps1, fi = flex(Ai, 1850 - st.ym, 2200, 200, 200, 30), mi = mcrOf(i); pm.push([i, fi.phiMn]); rq.push([i, Math.min(1.2 * mi.Mcr, 1.33 * st.Mu)]); mx = Math.max(mx, fi.phiMn, 1.2 * mi.Mcr); }
      mx = Math.max(mx, st.Mu * 1.4) * 1.05;
      var Xn = function (n) { return qx + (n - 2) / 68 * qw; }, Yv = function (v) { return py + ph - v / mx * qh; };
      K.line(qx, py, qx, py + ph, { stroke: C.muted }); K.line(qx, py + ph, qx + qw, py + ph, { stroke: C.muted });
      [10, 20, 30, 40, 50, 60, 70].forEach(function (n) { K.text(Xn(n), py + ph + 22, String(n), { fill: C.muted, 'text-anchor': 'middle', 'font-size': 16 }); });
      K.text(qx + qw, py + ph + 44, 'số tao N', { fill: C.muted, 'text-anchor': 'end', 'font-size': 16 });
      var pl = function (arr) { return arr.map(function (p) { return Xn(p[0]).toFixed(1) + ',' + Yv(p[1]).toFixed(1); }).join(' '); };
      K.el('polyline', { points: pl(pm), fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.el('polyline', { points: pl(rq), fill: 'none', stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '6 4' });
      K.line(qx, Yv(st.Mu), qx + qw, Yv(st.Mu), { stroke: C.blue, 'stroke-dasharray': '3 3' });
      K.text(qx + 6, Yv(st.Mu) - 6, 'Mu', { fill: C.blue, 'font-size': 16 });
      K.text(qx + qw - 4, Yv(pm[pm.length - 1][1]) + 22, 'φMn', { fill: C.green, 'text-anchor': 'end', 'font-size': 16 });
      K.text(qx + qw - 4, Yv(rq[rq.length - 1][1]) - 8, 'yêu cầu', { fill: C.red, 'text-anchor': 'end', 'font-size': 16 });
      K.line(Xn(Math.max(2, Math.min(70, st.N))), py, Xn(Math.max(2, Math.min(70, st.N))), py + ph, { stroke: C.purple, 'stroke-dasharray': '3 3' });
      out('fr', f(m.fr, 3) + ' MPa'); out('fcpe', f(m.fcpe, 2) + ' MPa'); out('Mcr', f(m.Mcr, 1) + ' kN·m'); out('m12', f(1.2 * m.Mcr, 1) + ' kN·m');
      out('m133', f(1.33 * st.Mu, 1) + ' kN·m'); out('req', f(req, 1) + ' kN·m'); out('phiMn', f(q.phiMn, 1) + ' kN·m'); out('chk', pct(ok));
      out('cdp', f(q.cdp, 3) + (okmax ? ' (≤ 0,42)' : ' (> 0,42)')); out('et', f(q.et, 4) + (q.et >= 0.005 ? ' (kiểm soát kéo, φ = 1)' : ' (chuyển tiếp, φ < 1)')); out('chk2', q.et >= 0.005 ? 'ĐẠT' : 'Cần xét φ giảm / tăng mặt cắt');
      st.q = { Mcr: m.Mcr, req: req, phiMn: q.phiMn, ok: ok, cdp: q.cdp, et: q.et };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
