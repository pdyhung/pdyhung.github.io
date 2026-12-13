/* ch04_tinh_tai.js */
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

  GeoWidget.register('ch04_tinh_tai', function (ui, el) {
    var st = { L: 32.4, S: 2.2, ts: 200, wg: 13.84, tdw: 75, lc: 6, x: 16.2 };
    var g = ui.group('Số liệu');
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 10, max: 45, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1.5, max: 3.5, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Dày bản ts (mm)', value: st.ts, min: 150, max: 300, step: 10, onChange: function (v) { st.ts = v; draw(); } }, g);
    ui.number({ label: 'Trọng lượng dầm (kN/m)', value: st.wg, min: 5, max: 30, step: 0.1, onChange: function (v) { st.wg = v; draw(); } }, g);
    ui.number({ label: 'Dày lớp phủ (mm)', value: st.tdw, min: 0, max: 150, step: 5, onChange: function (v) { st.tdw = v; draw(); } }, g);
    ui.number({ label: 'Lan can mỗi bên (kN/m)', value: st.lc, min: 0, max: 15, step: 0.5, onChange: function (v) { st.lc = v; draw(); } }, g);
    ui.number({ label: 'Mặt cắt x từ gối (m)', value: st.x, min: 0, max: 45, step: 0.05, onChange: function (v) { st.x = v; draw(); } }, g);
    var out = ui.readout([['w1', 'DC1 = dầm + bản + dầm ngang'], ['w2', 'DC2 = lan can + lề'], ['w3', 'DW = lớp phủ'], ['M1', 'M tại x: DC1 / DC2 / DW'], ['Ms', 'M tại x, Sử dụng I'], ['Mu', 'M tại x, Cường độ I'], ['V1', 'V tại x: DC1 / DC2 / DW'], ['Vs', 'V tại x, Sử dụng I'], ['Vu', 'V tại x, Cường độ I']]);
    var K = svgKit(ui, 820, 450, draw);
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, x = Math.min(Math.max(st.x, 0), L), gam = 24.5;
      var wslab = st.ts / 1000 * st.S * gam, wdn = 5 * 0.2 * 1.1 * (st.S - 0.2) * gam / L, w1 = st.wg + wslab + wdn;
      var w2 = 2 * (st.lc + 0.15 * 1.0 * gam) / 5, w3 = st.tdw / 1000 * 22.5 * 8 / 5;
      var wt = w1 + w2 + w3, wu = 1.25 * (w1 + w2) + 1.5 * w3;
      var Mf = function (w) { return w * x * (L - x) / 2; }, Vf = function (w) { return w * (L / 2 - x); };
      var X0 = 60, X1 = 780, X = function (m) { return X0 + m / L * (X1 - X0); };
      K.line(X0, 70, X1, 70, { stroke: C.text, 'stroke-width': 3 });
      for (var i = 0; i <= 24; i++) { var xx = X0 + i * (X1 - X0) / 24; K.line(xx, 40, xx, 66, { stroke: C.blue }); }
      K.line(X0, 38, X1, 38, { stroke: C.blue });
      K.text(410, 26, 'w = ' + f(wt, 2) + ' kN/m (Sử dụng I)', { fill: C.blue, 'text-anchor': 'middle', 'font-size': 20 });
      K.poly([[X0, 74], [X0 - 14, 96], [X0 + 14, 96]], { fill: C.muted }); K.poly([[X1, 74], [X1 - 14, 96], [X1 + 14, 96]], { fill: C.muted });
      var Mmax = wu * L * L / 8, Vmax = wu * L / 2;
      var yM0 = 130, hM = 130, mP = [], vP = [], mS = [];
      for (var k = 0; k <= 40; k++) { var a = L * k / 40; mP.push([X(a), yM0 + hM * (a * (L - a) / 2 * wu) / Mmax]); mS.push([X(a), yM0 + hM * (a * (L - a) / 2 * wt) / Mmax]); }
      path(K, [[X0, yM0]].concat(mP), { fill: C.blue, 'fill-opacity': 0.15, stroke: C.blue, 'stroke-width': 2.5 });
      path(K, mS, { fill: 'none', stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      K.line(X0, yM0, X1, yM0, { stroke: C.muted });
      K.text(X1, yM0 + 18, 'M: xanh dương = Cường độ I; xanh lá nét đứt = Sử dụng I', { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 });
      var yV0 = 365, hV = 60;
      path(K, [[X0, yV0 - hV], [X1, yV0 + hV]], { fill: 'none', stroke: C.orange, 'stroke-width': 2.5 });
      K.line(X0, yV0, X1, yV0, { stroke: C.muted });
      K.text(X0 + 4, yV0 + hV + 22, 'V (Cường độ I): ' + f(Vmax, 0) + ' kN ở gối, 0 giữa nhịp', { fill: C.orange, 'font-size': 18 });
      var xm = X(x);
      K.line(xm, 100, xm, yV0 + hV, { stroke: C.red, 'stroke-dasharray': '5 4' });
      K.el('circle', { cx: xm, cy: yM0 + hM * (x * (L - x) / 2 * wu) / Mmax, r: 6, fill: C.red });
      K.el('circle', { cx: xm, cy: yV0 - hV * (1 - 2 * x / L), r: 6, fill: C.red });
      out('w1', f(w1, 2) + ' kN/m'); out('w2', f(w2, 2) + ' kN/m'); out('w3', f(w3, 2) + ' kN/m');
      out('M1', f(Mf(w1), 0) + ' / ' + f(Mf(w2), 0) + ' / ' + f(Mf(w3), 0) + ' kN·m'); out('Ms', f(Mf(wt), 0) + ' kN·m'); out('Mu', f(Mf(wu), 0) + ' kN·m');
      out('V1', f(Vf(w1), 1) + ' / ' + f(Vf(w2), 1) + ' / ' + f(Vf(w3), 1) + ' kN'); out('Vs', f(Vf(wt), 1) + ' kN'); out('Vu', f(Vf(wu), 1) + ' kN');
      st.w1 = w1; st.w2 = w2; st.w3 = w3; st.Mu = Mf(wu); st.Vu = Vf(wu); st.Ms = Mf(wt);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
