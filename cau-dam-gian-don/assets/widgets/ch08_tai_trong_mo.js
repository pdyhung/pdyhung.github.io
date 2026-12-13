/* ch08_tai_trong_mo.js */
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




  function arrow(K, x1, y1, x2, y2, col, w) {
    K.line(x1, y1, x2, y2, { stroke: col, 'stroke-width': w || 2.5 });
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11;
    K.poly([[x2, y2], [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)]], { fill: col, stroke: col });
  }
  function vdim(K, x, y1, y2, s, col) {
    K.line(x, y1, x, y2, { stroke: col }); K.line(x - 5, y1, x + 5, y1, { stroke: col }); K.line(x - 5, y2, x + 5, y2, { stroke: col });
    K.text(x - 8, (y1 + y2) / 2 + 7, s, { fill: col, 'text-anchor': 'end', 'font-size': 20 });
  }

  GeoWidget.register('ch08_tai_trong_mo', function (ui, el) {
    var st = { L: 32.4, Bw: 11, nl: 2, IM: 33, qdc: 139.1, qdw: 16.875, le: 1 };
    var g = ui.group('Số liệu nhịp và mố');
    function num(label, key, min, max, step) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    num('Nhịp tính toán Ltt (m)', 'L', 10, 60, 0.1); num('Bề rộng mố Bw (m)', 'Bw', 5, 20, 0.5); num('Số làn xe chất tải', 'nl', 1, 3, 1);
    num('Xung kích IM (%)', 'IM', 0, 33, 1); num('Tĩnh tải DC trên 1 m dài nhịp (kN/m)', 'qdc', 20, 400, 1); num('Lớp phủ DW trên 1 m dài nhịp (kN/m)', 'qdw', 0, 60, 0.5); num('Bề rộng lề người đi mỗi bên (m)', 'le', 0, 3, 0.25);
    var out = ui.readout([['Rdc', 'Phản lực DC mỗi mố (kN)'], ['Rdw', 'Phản lực DW (kN)'], ['Rt', 'Xe tải 3 trục (không IM) (kN)'], ['R2', 'Xe 2 trục (không IM) (kN)'], ['Rl', 'Tải làn (kN)'], ['R1', 'Một làn: max(xe)(1+IM) + làn (kN)'], ['m', 'Hệ số làn m'], ['Rll', 'LL+IM (nl làn) (kN)'], ['Rpl', 'Người đi bộ PL (kN)'], ['BR', 'Lực hãm BR (kN)'], ['n', 'Trên 1 m bề rộng mố: DC | DW | LL+PL | BR']]);
    var K = svgKit(ui, 820, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, im = st.IM / 100, m = [1.2, 1.0, 0.85, 0.65][Math.min(st.nl, 4) - 1] || 0.65;
      var Rt = 145 + 145 * (L - 4.3) / L + 35 * (L - 8.6) / L, R2 = 110 + 110 * (L - 1.2) / L, Rl = 9.3 * L / 2;
      var R1 = Math.max(Rt, R2) * (1 + im) + Rl, Rll = st.nl * m * R1, Rpl = 3 * st.le * 2 * L / 2;
      var Rdc = st.qdc * L / 2, Rdw = st.qdw * L / 2;
      var BR1 = Math.max(0.25 * 325, 0.25 * 220, 0.05 * (325 + 9.3 * L), 0.05 * (220 + 9.3 * L)), BR = st.nl * m * BR1;
      var nd = Rdc / st.Bw, nw = Rdw / st.Bw, nl = (Rll + Rpl) / st.Bw, nb = BR / st.Bw;
      var x0 = 60, sc = 700 / L, X = function (a) { return x0 + a * sc; }, yb = 150;
      K.el('rect', { x: x0, y: yb, width: 700, height: 16, fill: C.concrete2, stroke: C.text });
      K.poly([[x0, yb + 16], [x0 - 14, yb + 44], [x0 + 14, yb + 44]], { fill: C.concrete, stroke: C.text });
      K.poly([[x0 + 700, yb + 16], [x0 + 686, yb + 44], [x0 + 714, yb + 44]], { fill: C.concrete, stroke: C.text });
      K.el('rect', { x: x0, y: yb - 30, width: 700, height: 22, fill: C.blue, 'fill-opacity': 0.18, stroke: C.blue });
      K.text(x0 + 350, yb - 14, 'tải làn 9,3 kN/m', { fill: C.blue, 'text-anchor': 'middle', 'font-size': 20 });
      [[0, 145], [4.3, 145], [8.6, 35]].forEach(function (a) {
        arrow(K, X(a[0]), yb - 100 + 20 - a[1] * 0.0, X(a[0]), yb - 36, C.orange, 3);
        K.text(X(a[0]) + (a[0] === 0 ? 8 : 0), yb - 84, a[1] + ' kN', { fill: C.orange, 'text-anchor': a[0] === 0 ? 'start' : 'middle', 'font-size': 20 });
      });
      K.text(x0 + 720, yb - 84, '← xe tải, trục sau đặt sát gối A', { fill: C.muted, 'text-anchor': 'end', 'font-size': 20 });
      K.dim(x0, x0 + 700, yb + 78, 'Ltt = ' + f(L, 1) + ' m', C.text);
      K.text(x0, yb + 108, 'R_A(xe tải) = 145 + 145(L − 4,3)/L + 35(L − 8,6)/L = ' + f(Rt, 1) + ' kN', { fill: C.orange, 'font-size': 20 });
      var vals = [['DC', nd, C.blue], ['DW', nw, C.green], ['LL+PL', nl, C.orange], ['BR (ngang)', nb, C.red]], mx = Math.max.apply(null, vals.map(function (v) { return v[1]; })) || 1;
      K.text(x0, 280, 'Tải đặt lên mố trên 1 m bề rộng (kN/m):', { fill: C.text });
      vals.forEach(function (v, i) {
        var y = 298 + i * 34, w = v[1] / mx * 520;
        K.text(x0, y + 20, v[0], { fill: v[2], 'font-size': 20 });
        K.el('rect', { x: x0 + 110, y: y, width: Math.max(w, 1), height: 24, fill: v[2], 'fill-opacity': 0.45, stroke: v[2] });
        K.text(x0 + 116 + w, y + 19, f(v[1], 1), { fill: C.text, 'font-size': 20 });
      });
      out('Rdc', f(Rdc, 1)); out('Rdw', f(Rdw, 1)); out('Rt', f(Rt, 1)); out('R2', f(R2, 1)); out('Rl', f(Rl, 1)); out('R1', f(R1, 1)); out('m', f(m, 2)); out('Rll', f(Rll, 1)); out('Rpl', f(Rpl, 1)); out('BR', f(BR, 1));
      out('n', f(nd, 1) + ' | ' + f(nw, 1) + ' | ' + f(nl, 1) + ' | ' + f(nb, 1));
      st.R = { Rdc: Rdc, Rdw: Rdw, Rll: Rll, Rpl: Rpl, BR: BR, nd: nd, nw: nw, nl: nl, nb: nb };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
