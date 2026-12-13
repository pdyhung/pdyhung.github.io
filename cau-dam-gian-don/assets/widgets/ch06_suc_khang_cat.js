/* ch06_suc_khang_cat.js */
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

  GeoWidget.register('ch06_suc_khang_cat', function (ui, el) {
    var st = { x: 1.33, N: 48, Av: 157, s: 200, bv: 200, fc: 45 };
    var g = ui.group('Mặt cắt và cốt thép đai');
    ui.slider({ label: 'Mặt cắt cách tim gối x (m)', min: 0.5, max: 16.2, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; draw(); } });
    ui.number({ label: 'Số tao 12,7 mm (N)', value: st.N, min: 4, max: 80, step: 1, onChange: function (v) { st.N = Math.round(v); draw(); } }, g);
    ui.select({ label: 'Thép đai 2 nhánh', value: '157', options: [['157', 'd10 (Av = 157 mm²)'], ['226', 'd12 (Av = 226 mm²)'], ['402', 'd16 (Av = 402 mm²)']], onChange: function (v) { st.Av = +v; draw(); } });
    ui.number({ label: 'Bước đai s (mm)', value: st.s, min: 50, max: 600, step: 10, onChange: function (v) { st.s = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng sườn bv (mm)', value: st.bv, min: 120, max: 400, step: 10, onChange: function (v) { st.bv = v; draw(); } }, g);
    var out = ui.readout([['Vu', 'Vu (Cường độ I, bao HL-93)'], ['Mu', 'Mu đồng thời'], ['Vp', 'Vp (thành phần đứng của cáp)'], ['dv', 'dv'], ['es', 'εs (nếu âm lấy 0)'], ['th', 'θ'], ['beta', 'β'], ['Vc', 'Vc'], ['Vs', 'Vs'], ['phiVn', 'φVn'], ['smax', 'Bước đai tối đa'], ['avmin', 'Av/s tối thiểu / hiện có'], ['chk', 'Kết luận']]);
    var K = svgKit(ui, 820, 380, draw);
    var gM = 0.631270737187894, gV = 0.7688366766626876;
    /* hoạt tải HL-93 (Chương 4): xe tải (khoảng cách trục sau 4,3–9 m) và xe hai trục, IM = 33%, làn 9,3 kN/m */
    function loads(x) {
      var ILm = function (p) { return p <= x ? p * (L - x) / L : x * (L - p) / L; };
      var ILv = function (p) { return p < x ? -p / L : (L - p) / L; };
      var best = { M: 0, V: 0 }, sets = [[[35, 0], [145, 4.3], [145, 8.6]], [[145, 0], [145, 4.3], [35, 8.6]], [[110, 0], [110, 1.2]]];
      [4.3, 6, 7.5, 9].forEach(function (sp) { sets.push([[35, 0], [145, 4.3], [145, 4.3 + sp]]); sets.push([[145, 0], [145, sp], [35, sp + 4.3]]); });
      var qs = [], s, k, j;
      for (s = -20; s <= L + 20; s += 0.05) qs.push(s);
      sets.forEach(function (ax) { [0, x, L].forEach(function (t) { ax.forEach(function (a) { qs.push(t + a[1]); }); }); });
      sets.forEach(function (ax) {
        qs.forEach(function (q) {
          var m = 0, v = 0;
          ax.forEach(function (a) { var p = q - a[1]; if (p >= 0 && p <= L) { m += a[0] * ILm(p); v += a[0] * ILv(p); } });
          if (m > best.M) best.M = m; if (v > best.V) best.V = v;
        });
      });
      var MLL = gM * (1.33 * best.M + 9.3 * x * (L - x) / 2), VLL = gV * (1.33 * best.V + 9.3 * (L - x) * (L - x) / (2 * L));
      var dc = wg + wsl + wdc2;
      return { Mu: 1.25 * Mw(dc, x) + 1.5 * Mw(wdw, x) + 1.75 * MLL, Vu: 1.25 * dc * (L / 2 - x) + 1.5 * wdw * (L / 2 - x) + 1.75 * VLL };
    }
    function draw() {
      var C = K.C(); K.clear();
      var q = loads(st.x), Aps = st.N * aps1, Pe = Pforce(st.N, 1121.04);
      var slope = 4 * (925 - 175) / 1000 * (1 - 2 * (st.x + 0.3) / Lb) / Lb, Vp = Pe * Math.sin(Math.atan(slope));
      var dpx = Hc - ypcAt(st.x, 175, 925), fx = flex(Aps, Hc - 175, 2200, 200, 200, 30), dv = Math.max(0.9 * dpx, 0.72 * Hc, dpx - fx.a / 2);
      var phi = 0.9, fpo = 0.7 * fpu, es = (q.Mu * 1e6 / dv + Math.abs(q.Vu - Vp) * 1e3 - Aps * fpo) / (197000 * Aps);
      if (es < 0) es = 0;
      var beta = 4.8 / (1 + 750 * es), th = 29 + 3500 * es, cot = 1 / Math.tan(th * Math.PI / 180);
      var Vc = 0.083 * beta * Math.sqrt(st.fc) * st.bv * dv / 1e3, Vs = st.Av * 400 * dv * cot / st.s / 1e3;
      var cap = 0.25 * st.fc * st.bv * dv / 1e3 + Vp, Vn = Math.min(Vc + Vs + Vp, cap), phiVn = phi * Vn;
      var vu = (q.Vu * 1e3 - phi * Vp * 1e3) / (phi * st.bv * dv), smax = vu < 0.125 * st.fc ? Math.min(0.8 * dv, 600) : Math.min(0.4 * dv, 300);
      var avmin = 0.083 * Math.sqrt(st.fc) * st.bv / 400, avhave = st.Av / st.s;
      var ok = phiVn >= q.Vu, okS = st.s <= smax, okA = avhave >= avmin;
      /* hình: sườn dầm, đai, vết nứt xiên */
      var x0 = 30, y0 = 50, wpx = 420, hpx = 250, hs = Hc, sc = hpx / hs;
      K.el('rect', { x: x0, y: y0, width: wpx, height: hpx, fill: C.concrete, stroke: C.text });
      var pxs = st.s * sc * 1.0; if (pxs < 5) pxs = 5;
      for (var xx = x0 + pxs; xx < x0 + wpx; xx += pxs) K.line(xx, y0 + 10, xx, y0 + hpx - 10, { stroke: C.muted, 'stroke-width': 1.5 });
      var cx = x0 + Math.min(wpx - 40, 80 + 0 * st.x), dvpx = dv * sc;
      K.line(cx, y0 + hpx - 10, cx + dvpx * cot, y0 + hpx - 10 - dvpx, { stroke: C.red, 'stroke-width': 4 });
      K.line(cx, y0 + hpx - 10, cx, y0 + hpx - 10 - dvpx, { stroke: C.blue, 'stroke-dasharray': '5 4' });
      K.text(cx + 8, y0 + hpx - 24 - dvpx / 3, 'θ = ' + f(th, 1) + '°', { fill: C.red, 'font-size': 20 });
      K.text(cx + 10, y0 + 26, 'dv = ' + f(dv, 0), { fill: C.blue, 'font-size': 19 });
      K.text(x0, y0 + hpx + 26, 'Sườn dầm: đai bước s = ' + f(st.s, 0) + ' mm, vết nứt xiên góc θ', { fill: C.muted, 'font-size': 17 });
      /* cột sức kháng */
      var bx = 520, by = y0, bh = hpx, vmax = Math.max(q.Vu / phi, Vc + Vs + Vp, 100) * 1.1;
      var Yv = function (v) { return by + bh - v / vmax * bh; };
      var segs = [['Vc', Vc, C.blue], ['Vs', Vs, C.green], ['Vp', Vp, C.purple]], acc = 0;
      segs.forEach(function (sg) {
        K.el('rect', { x: bx, y: Yv(acc + sg[1]), width: 70, height: sg[1] / vmax * bh, fill: sg[2], 'fill-opacity': 0.6, stroke: sg[2] });
        K.text(bx + 76, Yv(acc + sg[1] / 2) + 6, sg[0] + ' ' + f(sg[1], 0), { fill: sg[2], 'font-size': 17 });
        acc += sg[1];
      });
      K.line(bx - 12, Yv(q.Vu / phi), bx + 90, Yv(q.Vu / phi), { stroke: C.red, 'stroke-width': 3 });
      K.text(bx, by - 14, 'Vu/φ = ' + f(q.Vu / phi, 0) + ' kN (vạch đỏ)', { fill: C.red, 'font-size': 17 });
      K.text(bx, by + bh + 26, 'Vn = Vc + Vs + Vp (kN)', { fill: C.muted, 'font-size': 17 });
      out('Vu', f(q.Vu, 1) + ' kN'); out('Mu', f(q.Mu, 1) + ' kN·m'); out('Vp', f(Vp, 1) + ' kN'); out('dv', f(dv, 0) + ' mm');
      out('es', f(es * 1000, 3) + ' ‰'); out('th', f(th, 1) + '°'); out('beta', f(beta, 2)); out('Vc', f(Vc, 1) + ' kN'); out('Vs', f(Vs, 1) + ' kN');
      out('phiVn', f(phiVn, 1) + ' kN'); out('smax', f(smax, 0) + ' mm' + (okS ? '' : ' (vượt)')); out('avmin', f(avmin, 3) + ' / ' + f(avhave, 3) + ' mm²/mm' + (okA ? '' : ' (thiếu)'));
      out('chk', pct(ok && okS && okA));
      st.q = { Vu: q.Vu, Mu: q.Mu, Vp: Vp, dv: dv, th: th, beta: beta, Vc: Vc, Vs: Vs, phiVn: phiVn, ok: ok && okS && okA };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
