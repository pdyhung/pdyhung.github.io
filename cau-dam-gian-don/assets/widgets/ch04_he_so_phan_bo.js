/* ch04_he_so_phan_bo.js */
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



  var POLY = [[325, 0], [325, 200], [100, 350], [100, 1400], [400, 1530], [400, 1650]];
  function gpoly() { return POLY.concat(POLY.slice().reverse().map(function (p) { return [-p[0], p[1]]; })); }
  function pprops(P) { var A = 0, Sx = 0, Ix = 0, n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], c = a[0] * b[1] - b[0] * a[1]; A += c; Sx += (a[1] + b[1]) * c; Ix += (a[1] * a[1] + a[1] * b[1] + b[1] * b[1]) * c; } A /= 2; if (A < 0) { A = -A; Sx = -Sx; Ix = -Ix; } return { A: A, S: Sx / 6, Ix: Ix / 12 }; }
  function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
  function path(K, pts, a) { a = a || {}; a.d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '); return K.el('path', a); }

  GeoWidget.register('ch04_he_so_phan_bo', function (ui, el) {
    var st = { S: 2.2, L: 32.4, ts: 200, I: 0.1930, A: 0.5647, yb: 818, h: 1650, n: 1.2247 };
    var g = ui.group('Thông số');
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1.1, max: 4.9, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 6, max: 73, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Dày bản ts (mm)', value: st.ts, min: 110, max: 300, step: 10, onChange: function (v) { st.ts = v; draw(); } }, g);
    var g2 = ui.group('Đặc trưng dầm (không liên hợp)');
    ui.number({ label: 'I dầm (m⁴)', value: st.I, min: 0.02, max: 1, step: 0.005, onChange: function (v) { st.I = v; draw(); } }, g2);
    ui.number({ label: 'A dầm (m²)', value: st.A, min: 0.1, max: 1.5, step: 0.005, onChange: function (v) { st.A = v; draw(); } }, g2);
    ui.number({ label: 'yb dầm (mm)', value: st.yb, min: 300, max: 1500, step: 5, onChange: function (v) { st.yb = v; draw(); } }, g2);
    ui.number({ label: 'Cao dầm h (mm)', value: st.h, min: 600, max: 2400, step: 10, onChange: function (v) { st.h = v; draw(); } }, g2);
    ui.number({ label: 'n = Eg/Ed', value: st.n, min: 0.8, max: 1.6, step: 0.01, onChange: function (v) { st.n = v; draw(); } }, g2);
    var out = ui.readout([['eg', 'eg (hai trọng tâm dầm - bản)'], ['Kg', 'Kg = n(I + A·eg²)'], ['kk', '(Kg/(L·ts³))^0,1'], ['gm1', 'Mô men, 1 làn'], ['gm2', 'Mô men, ≥ 2 làn'], ['gv1', 'Lực cắt, 1 làn'], ['gv2', 'Lực cắt, ≥ 2 làn'], ['chk', 'Phạm vi áp dụng']]);
    var K = svgKit(ui, 820, 360, draw);
    function gf(S, L, ts, kk) { return { m1: 0.06 + Math.pow(S / 4300, 0.4) * Math.pow(S / L, 0.3) * kk, m2: 0.075 + Math.pow(S / 2900, 0.6) * Math.pow(S / L, 0.2) * kk, v1: 0.36 + S / 7600, v2: 0.2 + S / 3600 - Math.pow(S / 10700, 2) }; }
    function draw() {
      var C = K.C(); K.clear();
      var eg = st.h - st.yb + st.ts / 2, Kg = st.n * (st.I * 1e12 + st.A * 1e6 * eg * eg), L = st.L * 1000;
      var kk = Math.pow(Kg / (L * Math.pow(st.ts, 3)), 0.1), S = st.S * 1000, v = gf(S, L, st.ts, kk);
      var bad = []; if (S < 1100 || S > 4900) bad.push('S'); if (st.ts < 110 || st.ts > 300) bad.push('ts'); if (L < 6000 || L > 73000) bad.push('L'); if (Kg < 4e9 || Kg > 3e12) bad.push('Kg');
      var X0 = 70, X1 = 790, Y0 = 310, Y1 = 40, xs = function (s) { return X0 + (s - 1100) / 3800 * (X1 - X0); }, ys = function (y) { return Y0 - y / 1.4 * (Y0 - Y1); };
      K.line(X0, Y0, X1, Y0, { stroke: C.muted }); K.line(X0, Y0, X0, Y1, { stroke: C.muted });
      [0, 0.4, 0.8, 1.2].forEach(function (t) { K.line(X0, ys(t), X1, ys(t), { stroke: C.muted, 'stroke-opacity': 0.3 }); K.text(X0 - 8, ys(t) + 6, f(t, 1), { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 }); });
      [1500, 2500, 3500, 4500].forEach(function (t) { K.text(xs(t), Y0 + 24, f(t / 1000, 1), { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 }); });
      K.text(790, Y0 + 24, 'S (m)', { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 });
      var cols = [['m1', C.blue, 'M, 1 làn'], ['m2', C.orange, 'M, ≥2 làn'], ['v1', C.green, 'V, 1 làn'], ['v2', C.purple, 'V, ≥2 làn']];
      cols.forEach(function (c, i) {
        var pts = []; for (var s = 1100; s <= 4900; s += 100) pts.push([xs(s), ys(gf(s, L, st.ts, kk)[c[0]])]);
        path(K, pts, { fill: 'none', stroke: c[1], 'stroke-width': 2.5 });
        K.el('circle', { cx: xs(Math.min(4900, Math.max(1100, S))), cy: ys(v[c[0]]), r: 6, fill: c[1] });
        K.text(120 + i * 170, 28, c[2], { fill: c[1], 'font-size': 20 });
      });
      K.line(xs(Math.min(4900, Math.max(1100, S))), Y0, xs(Math.min(4900, Math.max(1100, S))), Y1, { stroke: C.red, 'stroke-dasharray': '5 4' });
      out('eg', f(eg, 0) + ' mm'); out('Kg', f(Kg / 1e12, 4) + ' ×10¹² mm⁴'); out('kk', f(kk, 4));
      out('gm1', f(v.m1, 3)); out('gm2', f(v.m2, 3)); out('gv1', f(v.v1, 3)); out('gv2', f(v.v2, 3));
      out('chk', bad.length ? 'NGOÀI phạm vi: ' + bad.join(', ') : 'Trong phạm vi bảng');
      st.eg = eg; st.Kg = Kg; st.g = v;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
