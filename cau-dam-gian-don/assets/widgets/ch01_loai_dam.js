/* ch01_loai_dam.js */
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


  /* Đặc trưng hình học đa giác (mm): A, yb (từ đáy), I trọng tâm */
  function props(pts) {
    var A = 0, Sy = 0, Ix = 0;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], q = pts[(i + 1) % pts.length], c = p[0] * q[1] - q[0] * p[1];
      A += c; Sy += (p[1] + q[1]) * c; Ix += (p[1] * p[1] + p[1] * q[1] + q[1] * q[1]) * c;
    }
    A /= 2; Sy /= 6; Ix /= 12;
    if (A < 0) { A = -A; Sy = -Sy; Ix = -Ix; }
    return { A: A, S: Sy, Ix: Ix };
  }
  function sym(half) { var l = half.slice().reverse().map(function (p) { return [-p[0], p[1]]; }); return half.concat(l); }
  var TYPES = {
    I: { name: 'Dầm I', h: 1650, span: '24 – 33 m (dầm I33 phổ biến)', make: function (h) { return { outer: sym([[325, 0], [325, 200], [100, 350], [100, h - 250], [400, h - 120], [400, h]]), holes: [] }; } },
    T: { name: 'Dầm T (có bầu)', h: 1650, span: '18 – 33 m', make: function (h) { return { outer: sym([[300, 0], [300, 250], [100, 400], [100, h - 280], [850, h - 180], [850, h]]), holes: [] }; } },
    ST: { name: 'Dầm Super-T', h: 1750, span: '35 – 40 m', make: function (h) { return { outer: sym([[350, 0], [600, h - 250], [1200, h - 150], [1200, h]]), holes: [sym([[250, 200], [450, h - 250], [450, h - 150]])] }; } },
    BR: { name: 'Dầm bản rỗng', h: 650, span: '12 – 24 m', make: function (h) {
      var d = h - 250, holes = [];
      [-245, 245].forEach(function (cx) { var c = []; for (var k = 0; k < 24; k++) { var t = 2 * Math.PI * k / 24; c.push([cx + d / 2 * Math.cos(t), h / 2 + d / 2 * Math.sin(t)]); } holes.push(c); });
      return { outer: [[-495, 0], [495, 0], [495, h], [-495, h]], holes: holes }; } }
  };
  GeoWidget.register('ch01_loai_dam', function (ui, el) {
    var st = { t: 'I', h: 1650 };
    var hIn;
    ui.select({ label: 'Loại dầm', value: st.t, options: [['I', 'Dầm I'], ['T', 'Dầm T (có bầu)'], ['ST', 'Dầm Super-T'], ['BR', 'Dầm bản rỗng']], onChange: function (v) { st.t = v; st.h = TYPES[v].h; hIn.set(st.h); draw(); } });
    hIn = ui.slider({ label: 'Chiều cao dầm h (mm)', min: 450, max: 2400, step: 50, value: st.h, decimals: 0, onInput: function (v) { st.h = v; draw(); } });
    var out = ui.readout([['A', 'Diện tích A'], ['yb', 'Trọng tâm cách đáy yb'], ['I', 'Mô men quán tính I'], ['w', 'Trọng lượng (24,5 kN/m³)'], ['L', 'Nhịp thường dùng']]);
    var K = svgKit(ui, 820, 340, draw);
    function draw() {
      var C = K.C(); K.clear();
      var T = TYPES[st.t], s = T.make(st.h);
      var P = props(s.outer); s.holes.forEach(function (hp) { var q = props(hp); P.A -= q.A; P.S -= q.S; P.Ix -= q.Ix; });
      var yb = P.S / P.A, Ic = P.Ix - P.A * yb * yb;
      var sc = Math.min(560 / 2400, 290 / st.h), cx = 330, y0 = 315;
      var tr = function (p) { return [cx + p[0] * sc, y0 - p[1] * sc]; };
      K.poly(s.outer.map(tr), { fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
      s.holes.forEach(function (hp) { K.poly(hp.map(tr), { fill: C.dark ? '#1b1f24' : '#ffffff', stroke: C.text }); });
      K.line(cx - 330, y0 - yb * sc, cx + 330, y0 - yb * sc, { stroke: C.red, 'stroke-dasharray': '6 4' });
      K.text(cx + 300, y0 - yb * sc - 6, 'trục trọng tâm', { fill: C.red, 'font-size': 20, 'text-anchor': 'end' });
      K.text(700, 40, T.name, { fill: C.text, 'font-size': 26, 'text-anchor': 'middle', 'font-weight': 'bold' });
      K.text(700, 66, 'h = ' + f(st.h, 0) + ' mm', { fill: C.muted, 'text-anchor': 'middle' });
      out('A', f(P.A / 1e6, 4) + ' m²'); out('yb', f(yb, 0) + ' mm'); out('I', f(Ic / 1e12, 4) + ' m⁴');
      out('w', f(P.A / 1e6 * 24.5, 2) + ' kN/m'); out('L', T.span);
      st.A = P.A / 1e6; st.yb = yb; st.I = Ic / 1e12;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
