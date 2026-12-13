/* ch04_mat_cat_lien_hop.js */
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

  GeoWidget.register('ch04_mat_cat_lien_hop', function (ui, el) {
    var st = { beff: 2200, ts: 200, fcg: 45, fcd: 30 };
    var g = ui.group('Số liệu mặt cắt liên hợp');
    ui.number({ label: 'Bề rộng bản hữu hiệu b (mm)', value: st.beff, min: 600, max: 4000, step: 50, onChange: function (v) { st.beff = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản ts (mm)', value: st.ts, min: 120, max: 350, step: 10, onChange: function (v) { st.ts = v; draw(); } }, g);
    ui.number({ label: "f'c dầm (MPa)", value: st.fcg, min: 30, max: 70, step: 1, onChange: function (v) { st.fcg = v; draw(); } }, g);
    ui.number({ label: "f'c bản (MPa)", value: st.fcd, min: 20, max: 50, step: 1, onChange: function (v) { st.fcd = v; draw(); } }, g);
    var out = ui.readout([['Eg', 'Ec dầm'], ['Ed', 'Ec bản'], ['n', 'n = Ec dầm / Ec bản'], ['A0', 'A dầm đơn'], ['yb0', 'yb dầm đơn'], ['I0', 'I dầm đơn'], ['bt', 'Bề rộng quy đổi b/n'], ['A', 'A liên hợp'], ['yc', 'yb liên hợp (từ đáy dầm)'], ['I', 'I liên hợp'], ['Sb', 'Sb (thớ dưới dầm)'], ['Sg', 'St (mép trên dầm)'], ['Ss', 'St (mép trên bản, quy đổi)']]);
    var K = svgKit(ui, 820, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      var G = pprops(gpoly()), h = 1650, yb = G.S / G.A, Ig = G.Ix - G.A * yb * yb;
      var Eg = Ec(st.fcg), Ed = Ec(st.fcd), n = Eg / Ed, bt = st.beff / n, As = bt * st.ts;
      var ysl = h + st.ts / 2, A = G.A + As, yc = (G.A * yb + As * ysl) / A;
      var I = Ig + G.A * Math.pow(yc - yb, 2) + bt * Math.pow(st.ts, 3) / 12 + As * Math.pow(ysl - yc, 2);
      var H = h + st.ts, sc = Math.min(350 / H, 520 / Math.max(st.beff, 700)), cx = 290, y0 = 400;
      var Y = function (y) { return y0 - y * sc; }, X = function (x) { return cx + x * sc; };
      K.el('rect', { x: X(-st.beff / 2), y: Y(H), width: st.beff * sc, height: st.ts * sc, fill: C.concrete2, stroke: C.text, 'stroke-width': 1.5 });
      K.poly(gpoly().map(function (p) { return [X(p[0]), Y(p[1])]; }), { fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
      K.el('rect', { x: X(-bt / 2), y: Y(H) - 0, width: bt * sc, height: st.ts * sc, fill: 'none', stroke: C.blue, 'stroke-dasharray': '6 4', 'stroke-width': 2 });
      var xr = cx + Math.max(st.beff, 800) / 2 * sc + 8;
      K.line(cx - Math.max(st.beff, 800) / 2 * sc - 8, Y(yb), xr, Y(yb), { stroke: C.orange, 'stroke-dasharray': '7 4', 'stroke-width': 2 });
      K.line(cx - Math.max(st.beff, 800) / 2 * sc - 8, Y(yc), xr, Y(yc), { stroke: C.red, 'stroke-width': 2.5 });
      K.text(xr + 8, Y(yb) + 6, 'yb = ' + f(yb, 0), { fill: C.orange, 'font-size': 20 });
      K.text(xr + 8, Y(yc) + 6, 'yc = ' + f(yc, 0), { fill: C.red, 'font-size': 20 });
      K.text(xr + 8, Y(H) + 18, 'b/n = ' + f(bt, 0), { fill: C.blue, 'font-size': 20 });
      K.text(xr + 8, Y(H) - 6, 'b = ' + f(st.beff, 0), { fill: C.text, 'font-size': 20 });
      K.text(20, 428, 'Nét đứt xanh: bản quy đổi sang bê tông dầm (b/n)', { fill: C.blue, 'font-size': 20 });
      out('Eg', f(Eg, 0) + ' MPa'); out('Ed', f(Ed, 0) + ' MPa'); out('n', f(n, 4));
      out('A0', f(G.A / 1e6, 4) + ' m²'); out('yb0', f(yb, 1) + ' mm'); out('I0', f(Ig / 1e12, 4) + ' m⁴');
      out('bt', f(bt, 0) + ' mm'); out('A', f(A / 1e6, 4) + ' m²'); out('yc', f(yc, 1) + ' mm'); out('I', f(I / 1e12, 4) + ' m⁴');
      out('Sb', f(I / yc / 1e9, 4) + ' m³'); out('Sg', f(I / (h - yc) / 1e9, 4) + ' m³'); out('Ss', f(I / (H - yc) / 1e9, 4) + ' m³');
      st.n = n; st.A = A / 1e6; st.yc = yc; st.I = I / 1e12; st.Sb = I / yc / 1e9; st.Sg = I / (h - yc) / 1e9; st.Ss = I / (H - yc) / 1e9;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
