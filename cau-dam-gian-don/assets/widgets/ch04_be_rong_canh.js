/* ch04_be_rong_canh.js */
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

  GeoWidget.register('ch04_be_rong_canh', function (ui, el) {
    var st = { L: 32.4, S: 2.2, ts: 200, bw: 200, bf: 800, de: 1.1, fcg: 45, fcd: 30 };
    var g = ui.group('Kích thước (m, mm)');
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 6, max: 60, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1, max: 4, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Phần hẫng (m)', value: st.de, min: 0.2, max: 2, step: 0.05, onChange: function (v) { st.de = v; draw(); } }, g);
    ui.number({ label: 'Dày bản ts (mm)', value: st.ts, min: 120, max: 350, step: 10, onChange: function (v) { st.ts = v; draw(); } }, g);
    ui.number({ label: 'Dày sườn dầm bw (mm)', value: st.bw, min: 150, max: 400, step: 10, onChange: function (v) { st.bw = v; draw(); } }, g);
    ui.number({ label: 'Rộng cánh trên dầm bf (mm)', value: st.bf, min: 400, max: 1500, step: 50, onChange: function (v) { st.bf = v; draw(); } }, g);
    var g2 = ui.group('Vật liệu');
    ui.number({ label: "f'c dầm (MPa)", value: st.fcg, min: 30, max: 70, step: 1, onChange: function (v) { st.fcg = v; draw(); } }, g2);
    ui.number({ label: "f'c bản (MPa)", value: st.fcd, min: 20, max: 50, step: 1, onChange: function (v) { st.fcd = v; draw(); } }, g2);
    var out = ui.readout([['a1', 'Dầm giữa: L/4'], ['a2', 'Dầm giữa: 12ts + max(bw; bf/2)'], ['a3', 'Dầm giữa: S'], ['bi', 'b dầm giữa = nhỏ nhất'], ['e1', 'Dầm biên: L/8'], ['e2', 'Dầm biên: 6ts + max(bw/2; bf/4)'], ['e3', 'Dầm biên: phần hẫng'], ['be', 'b dầm biên = bi/2 + nhỏ nhất'], ['n', 'n = Ec dầm / Ec bản'], ['bt', 'b dầm giữa quy đổi = b/n']]);
    var K = svgKit(ui, 820, 340, draw);
    function draw() {
      var C = K.C(); K.clear();
      var mx = function (a, b) { return Math.max(a, b); }, ts = st.ts, S = st.S, L = st.L;
      var a1 = L / 4, a2 = (12 * ts + mx(st.bw, st.bf / 2)) / 1000, a3 = S, bi = Math.min(a1, a2, a3);
      var e1 = L / 8, e2 = (6 * ts + mx(st.bw / 2, st.bf / 4)) / 1000, e3 = st.de, ext = Math.min(e1, e2, e3), be = bi / 2 + ext;
      var n = Ec(st.fcg) / Ec(st.fcd);
      var sc = 760 / (st.de + 2.5 * S + 0.2), x0 = 30 + (st.de + 0.1) * sc, X = function (m) { return x0 + m * sc; };
      var yd = 150, tsp = ts / 1000 * sc;
      K.el('rect', { x: X(-st.de), y: yd, width: (st.de + 2.5 * S) * sc, height: tsp, fill: C.concrete2, stroke: C.text, 'stroke-width': 1.5 });
      [0, S, 2 * S].forEach(function (m, i) {
        K.poly(gpoly().map(function (p) { return [X(m) + p[0] / 1000 * sc, yd + tsp + (1650 - p[1]) / 1000 * sc * 0.9]; }), { fill: C.concrete, stroke: C.text });
        K.text(X(m), yd + tsp + 1.65 * sc * 0.9 + 26, 'G' + (i + 1), { 'text-anchor': 'middle', fill: C.muted });
      });
      K.el('rect', { x: X(S - bi / 2), y: yd - 4, width: bi * sc, height: 4, fill: C.blue });
      K.el('rect', { x: X(-ext), y: yd - 16, width: be * sc, height: 4, fill: C.orange });
      K.dim(X(S - bi / 2), X(S + bi / 2), 100, 'b = ' + f(bi) + ' m (dầm giữa)', C.blue);
      K.dim(X(-ext), X(bi / 2), 60, 'b = ' + f(be) + ' m (dầm biên)', C.orange);
      out('a1', f(a1) + ' m'); out('a2', f(a2) + ' m'); out('a3', f(a3) + ' m'); out('bi', f(bi) + ' m');
      out('e1', f(e1) + ' m'); out('e2', f(e2) + ' m'); out('e3', f(e3) + ' m'); out('be', f(be) + ' m');
      out('n', f(n, 4)); out('bt', f(bi * 1000 / n, 0) + ' mm');
      st.bi = bi; st.be = be; st.n = n;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
