/* ch01_vat_lieu.js */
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


  GeoWidget.register('ch01_vat_lieu', function (ui, el) {
    var st = { fc: 40, gc: 2400, ds: 12.7 };
    var g = ui.group('Bê tông');
    ui.number({ label: "Cường độ f'c (MPa)", value: st.fc, min: 20, max: 70, step: 1, onChange: function (v) { st.fc = v; draw(); } }, g);
    ui.number({ label: 'Khối lượng riêng γc (kg/m³)', value: st.gc, min: 1800, max: 2600, step: 50, onChange: function (v) { st.gc = v; draw(); } }, g);
    ui.select({ label: 'Tao cáp DƯL', value: '12.7', options: [['12.7', 'Tao 12,7 mm (98,7 mm²)'], ['15.2', 'Tao 15,2 mm (140 mm²)']], onChange: function (v) { st.ds = +v; draw(); } });
    var out = ui.readout([['Ec', 'Ec = 0,043·γc^1,5·√f\'c'], ['fr', 'Cường độ chịu kéo khi uốn fr = 0,63√f\'c'], ['n', 'Tỉ số mô đun n = Ep/Ec'], ['Ap', 'Diện tích một tao Ap'], ['P', 'Lực đứt một tao Ap·fpu'], ['Pj', 'Lực kéo một tao ở 0,75fpu']]);
    var K = svgKit(ui, 820, 320, draw);
    function Ec(fc) { return 0.043 * Math.pow(st.gc, 1.5) * Math.sqrt(fc); }
    function draw() {
      var C = K.C(); K.clear();
      var X = function (fc) { return 70 + (fc - 20) * 14; }, Y = function (E) { return 280 - (E - 15000) / 25000 * 250; };
      K.line(70, 280, 790, 280, { stroke: C.muted }); K.line(70, 30, 70, 280, { stroke: C.muted });
      for (var fc = 20; fc <= 70; fc += 10) { K.text(X(fc), 298, fc, { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 }); }
      for (var E = 15000; E <= 40000; E += 5000) { K.text(64, Y(E) + 4, E / 1000, { fill: C.muted, 'text-anchor': 'end', 'font-size': 20 }); K.line(70, Y(E), 790, Y(E), { stroke: C.muted, 'stroke-opacity': 0.2 }); }
      K.text(430, 318, "f'c (MPa)", { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(80, 22, 'Ec (GPa)', { fill: C.muted, 'font-size': 20 });
      var pts = []; for (var x = 20; x <= 70; x += 1) pts.push(X(x).toFixed(1) + ',' + Y(Ec(x)).toFixed(1));
      K.el('polyline', { points: pts.join(' '), fill: 'none', stroke: C.blue, 'stroke-width': 2.5 });
      var e = Ec(st.fc);
      K.el('circle', { cx: X(st.fc), cy: Y(e), r: 6, fill: C.orange });
      K.text(X(st.fc) + 10, Y(e) - 10, f(e, 0) + ' MPa', { fill: C.orange });
      var Ap = st.ds === 12.7 ? 98.7 : 140;
      out('Ec', f(e, 0) + ' MPa'); out('fr', f(0.63 * Math.sqrt(st.fc), 2) + ' MPa'); out('n', f(197000 / e, 2));
      out('Ap', f(Ap, 1) + ' mm²'); out('P', f(Ap * 1860 / 1000, 1) + ' kN'); out('Pj', f(0.75 * Ap * 1860 / 1000, 1) + ' kN');
      st.Ec = e;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
