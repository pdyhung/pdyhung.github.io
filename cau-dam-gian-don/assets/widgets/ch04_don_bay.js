/* ch04_don_bay.js */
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

  GeoWidget.register('ch04_don_bay', function (ui, el) {
    var st = { S: 2.2, de: 1.1, c: 1.5, lc: 0.5, lanes: '2', ped: 3 };
    var g = ui.group('Hình học ngang cầu (m)');
    ui.number({ label: 'Khoảng cách dầm S', value: st.S, min: 1.5, max: 3.5, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Phần hẫng (từ tim dầm biên ra mép bản)', value: st.de, min: 0.3, max: 2, step: 0.05, onChange: function (v) { st.de = v; draw(); } }, g);
    ui.number({ label: 'Mép phần xe chạy cách mép bản c', value: st.c, min: 0.5, max: 2.5, step: 0.05, onChange: function (v) { st.c = v; draw(); } }, g);
    ui.number({ label: 'Rộng lan can', value: st.lc, min: 0.25, max: 0.8, step: 0.05, onChange: function (v) { st.lc = v; draw(); } }, g);
    ui.number({ label: 'Tải người đi bộ (kN/m²)', value: st.ped, min: 0, max: 5, step: 0.5, onChange: function (v) { st.ped = v; draw(); } }, g);
    ui.select({ label: 'Số làn vẽ', value: st.lanes, options: [['1', '1 làn (hệ số 1,2)'], ['2', '2 làn (hệ số 1,0)']], onChange: function (v) { st.lanes = v; draw(); } });
    var out = ui.readout([['dei', 'de (tim dầm biên → mép bó vỉa, + khi bó vỉa ở ngoài)'], ['w1', 'Vị trí bánh xe làn 1 (so với dầm biên)'], ['s1', 'Σ tung độ ĐAH, 1 làn'], ['g1', 'g dầm biên, 1 làn (đã nhân 1,2)'], ['s2', 'Σ tung độ ĐAH, 2 làn'], ['g2', 'g dầm biên, 2 làn'], ['rg1', 'Tiết diện cứng, 1 làn (đã nhân 1,2)'], ['rg2', 'Tiết diện cứng, 2 làn'], ['gd', 'g dầm biên khống chế (5 dầm)'], ['pl', 'Phản lực do người đi bộ (kN/m)'], ['rng', 'Dùng được công thức e?']]);
    var K = svgKit(ui, 820, 390, draw);
    function eta(x, S) { return x > S ? 0 : (S - x) / S; }
    function draw() {
      var C = K.C(); K.clear();
      var S = st.S, de = st.de, c = st.c, lane1 = [c + 0.6 - de, c + 2.4 - de], lane2 = [c + 3.6 - de, c + 5.4 - de];
      var s1 = lane1.reduce(function (a, x) { return a + eta(x, S); }, 0), s2 = s1 + lane2.reduce(function (a, x) { return a + eta(x, S); }, 0);
      var g1 = 1.2 * 0.5 * s1, g2 = 0.5 * s2;
      var sx2 = 10 * S * S, ea = 2 * S - (c + 1.5 - de), eb = 2 * S - (c + 4.5 - de), rg1 = 1.2 * (0.2 + 2 * S * ea / sx2), rg2 = 0.4 + 2 * S * (ea + eb) / sx2, gd = Math.max(g1, g2, rg1, rg2);
      var wk = Math.max(0, c - st.lc), xs = (st.lc + c) / 2 - de, pl = st.ped * wk * (S - xs) / S;
      var dei = de - c, ok = dei >= -0.3 && dei <= 1.7;
      var xl = -de - 0.2, xr = 6.4, sc = 770 / (xr - xl), X = function (m) { return 25 + (m - xl) * sc; };
      var yb = 105, ysc = 52, yd = 175, tsp = Math.max(8, 0.2 * sc);
      K.line(X(xl), yb, X(xr), yb, { stroke: C.muted });
      path(K, [[X(-de), yb - ysc * eta(-de, S)], [X(0), yb - ysc], [X(S), yb], [X(xr), yb]], { fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.text(X(S) + 10, yb - 8, 'ĐAH phản lực dầm biên G1', { fill: C.green, 'font-size': 19 });
      K.el('rect', { x: X(-de), y: yd, width: (xr + de) * sc, height: tsp, fill: C.concrete2, stroke: C.text });
      K.el('rect', { x: X(-de), y: yd - 30, width: st.lc * sc, height: 30, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: X(-de + st.lc), y: yd - 10, width: wk * sc, height: 10, fill: C.concrete, stroke: C.text });
      K.line(X(c - de), yd - 40, X(c - de), yd, { stroke: C.red, 'stroke-dasharray': '4 3' });
      var ws = st.lanes === '2' ? lane1.concat(lane2) : lane1;
      ws.forEach(function (x, i) {
        K.el('circle', { cx: X(x), cy: yd - 14, r: 8, fill: C.orange, stroke: C.text });
        K.line(X(x), yd - 22, X(x), yb - 6, { stroke: C.orange, 'stroke-dasharray': '3 3' });
        K.text(X(x), yd + tsp + 100, f(eta(x, S)), { 'text-anchor': 'middle', fill: C.orange, 'font-size': 18 });
      });
      [0, S, 2 * S].forEach(function (m, i) {
        K.poly(gpoly().map(function (p) { return [X(m) + p[0] / 1000 * sc, yd + tsp + (1650 - p[1]) / 1000 * sc * 0.8]; }), { fill: C.concrete, stroke: C.text });
        K.text(X(m), yd + tsp + 1.65 * sc * 0.8 + 24, 'G' + (i + 1), { 'text-anchor': 'middle', fill: C.muted });
      });
      K.text(X(c - de) + 4, yd - 44, 'mép phần xe chạy', { fill: C.red, 'font-size': 18 });
      out('dei', f(dei * 1000, 0) + ' mm'); out('w1', f(lane1[0]) + '; ' + f(lane1[1]) + ' m');
      out('s1', f(s1, 4)); out('g1', f(g1, 4)); out('s2', f(s2, 4)); out('g2', f(g2, 4)); out('rg1', f(rg1, 4)); out('rg2', f(rg2, 4)); out('gd', f(gd, 4));
      out('pl', f(pl, 3)); out('rng', ok ? 'Được (de trong −300…1700)' : 'Không (de ngoài phạm vi)');
      st.g1 = g1; st.g2 = g2; st.rg1 = rg1; st.rg2 = rg2; st.gd = gd; st.pl = pl; st.dei = dei;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
