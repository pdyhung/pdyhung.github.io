/* ch01_mat_dung.js */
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


  GeoWidget.register('ch01_mat_dung', function (ui, el) {
    var st = { L: 33, a: 0.3, h: 1.65, ts: 0.2 };
    var g = ui.group('Kích thước nhịp');
    ui.number({ label: 'Chiều dài dầm L (m)', value: st.L, min: 10, max: 45, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Tim gối đến đầu dầm a (m)', value: st.a, min: 0.2, max: 0.8, step: 0.05, onChange: function (v) { st.a = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao dầm h (m)', value: st.h, min: 0.4, max: 2.5, step: 0.05, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản ts (m)', value: st.ts, min: 0.15, max: 0.3, step: 0.01, onChange: function (v) { st.ts = v; draw(); } }, g);
    var out = ui.readout([['Ltt', 'Nhịp tính toán Ltt = L − 2a'], ['hL', 'Tỉ số (h + ts)/Ltt'], ['hmin', 'Chiều cao tối thiểu 0,045·Ltt (dầm I DƯL)'], ['ok', 'Nhận xét']]);
    var K = svgKit(ui, 820, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var Ltt = st.L - 2 * st.a, H = st.h + st.ts;
      var x0 = 70, sx = 680 / st.L, yTop = 110, sy = 45;
      var X = function (m) { return x0 + m * sx; };
      K.el('rect', { x: 0, y: 270, width: 820, height: 60, fill: C.soil });
      [[-1.6, 0.4], [st.L - 0.4, st.L + 1.6]].forEach(function (p, i) {
        K.el('rect', { x: X(p[0]), y: yTop + H * sy + 14, width: (p[1] - p[0]) * sx, height: 270 - (yTop + H * sy + 14), fill: C.concrete2, stroke: C.muted });
        K.text((X(p[0]) + X(p[1])) / 2, 300, i ? 'Mố (hoặc trụ)' : 'Mố', { fill: C.text, 'text-anchor': 'middle' });
      });
      K.el('rect', { x: X(0), y: yTop - 10, width: st.L * sx, height: 10, fill: C.asphalt });
      K.el('rect', { x: X(0), y: yTop, width: st.L * sx, height: st.ts * sy, fill: C.concrete2, stroke: C.muted });
      K.el('rect', { x: X(0), y: yTop + st.ts * sy, width: st.L * sx, height: st.h * sy, fill: C.concrete, stroke: C.muted });
      [st.a, st.L - st.a].forEach(function (m, i) {
        var yb = yTop + H * sy;
        K.poly([[X(m), yb], [X(m) - 9, yb + 14], [X(m) + 9, yb + 14]], { fill: i ? C.green : C.orange });
      });
      K.dim(X(st.a), X(st.L - st.a), yTop + H * sy + 40, 'Ltt = ' + f(Ltt) + ' m', C.blue);
      K.dim(X(0), X(st.L), 60, 'L = ' + f(st.L) + ' m', C.text);
      K.text(X(st.L / 2) - 150, yTop - 16, 'Lớp phủ', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(st.L / 2), yTop + st.ts * sy - 1, 'Bản mặt cầu', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(st.L / 2), yTop + (st.ts + st.h / 2) * sy + 5, 'Dầm chủ h = ' + f(st.h) + ' m', { fill: C.text, 'text-anchor': 'middle' });
      K.text(X(st.a) + 12, yTop + H * sy + 26, 'Gối cố định', { fill: C.orange, 'font-size': 20 });
      K.text(X(st.L - st.a) - 12, yTop + H * sy + 26, 'Gối di động', { fill: C.green, 'font-size': 20, 'text-anchor': 'end' });
      var hmin = 0.045 * Ltt;
      out('Ltt', f(Ltt) + ' m'); out('hL', '1/' + f(Ltt / H, 1)); out('hmin', f(hmin) + ' m');
      out('ok', H >= hmin ? 'Đạt (h + ts = ' + f(H) + ' m)' : 'Thấp hơn chỉ dẫn');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
