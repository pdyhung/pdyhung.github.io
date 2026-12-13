/* ch02_dc_dw.js */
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



  GeoWidget.register('ch02_dc_dw', function (ui, el) {
    var st = { A: 0.5647, g: 24.5, ts: 0.2, S: 2.2, L: 32.4, hp: 0.075, gp: 22.5, bp: 8, lc: 6, n: 5 };
    var g1 = ui.group('Dầm và bản mặt cầu');
    ui.number({ label: 'Diện tích dầm A (m²)', value: st.A, min: 0.1, max: 2, step: 0.01, onChange: function (v) { st.A = v; draw(); } }, g1);
    ui.number({ label: 'Trọng lượng riêng bê tông (kN/m³)', value: st.g, min: 22, max: 26, step: 0.1, onChange: function (v) { st.g = v; draw(); } }, g1);
    ui.number({ label: 'Chiều dày bản ts (m)', value: st.ts, min: 0.15, max: 0.3, step: 0.01, onChange: function (v) { st.ts = v; draw(); } }, g1);
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1, max: 4, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g1);
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 5, max: 60, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g1);
    var g2 = ui.group('Lớp phủ, lan can, số dầm');
    ui.number({ label: 'Chiều dày lớp phủ (m)', value: st.hp, min: 0, max: 0.3, step: 0.005, onChange: function (v) { st.hp = v; draw(); } }, g2);
    ui.number({ label: 'Trọng lượng riêng lớp phủ (kN/m³)', value: st.gp, min: 20, max: 25, step: 0.1, onChange: function (v) { st.gp = v; draw(); } }, g2);
    ui.number({ label: 'Bề rộng phủ (m)', value: st.bp, min: 3, max: 20, step: 0.5, onChange: function (v) { st.bp = v; draw(); } }, g2);
    ui.number({ label: 'Lan can mỗi bên (kN/m, giả thiết)', value: st.lc, min: 0, max: 20, step: 0.5, onChange: function (v) { st.lc = v; draw(); } }, g2);
    ui.number({ label: 'Số dầm chủ n', value: st.n, min: 2, max: 12, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g2);
    var out = ui.readout([['wd', 'Dầm: wd = A·γ'], ['wb', 'Bản: wb = ts·S·γ'], ['wl', 'Lan can: 2·lc/n'], ['ww', 'Lớp phủ: hp·γp·bp/n'], ['wt', 'Tổng tải rải đều w'], ['M', 'Mô men giữa nhịp: dầm | bản | lan can | DW'], ['Mt', 'Tổng mô men giữa nhịp'], ['V', 'Lực cắt tại gối: DC | DW']]);
    var K = svgKit(ui, 820, 380, draw);
    function draw() {
      var C = K.C(); K.clear();
      var wd = st.A * st.g, wb = st.ts * st.S * st.g, wl = 2 * st.lc / st.n, ww = st.hp * st.gp * st.bp / st.n, wt = wd + wb + wl + ww;
      var k8 = st.L * st.L / 8, Ms = [wd, wb, wl, ww].map(function (q) { return q * k8; }), Mt = wt * k8;
      var x0 = 50, x1 = 620, sc = (x1 - x0), kk = 100 / Math.max(wt, 20), yb = 150;
      var layers = [['Dầm', wd, C.blue], ['Bản mặt cầu', wb, C.orange], ['Lan can', wl, C.purple], ['Lớp phủ DW', ww, C.green]], y = yb;
      layers.forEach(function (ly) { var h = ly[1] * kk; y -= h; K.el('rect', { x: x0, y: y, width: sc, height: h, fill: ly[2], opacity: 0.55, stroke: ly[2] }); if (h > 4) K.text(x1 + 12, y + h / 2 + 7, ly[0] + ' ' + f(ly[1]), { fill: ly[2], 'font-size': 20 }); });
      K.el('rect', { x: x0, y: yb, width: sc, height: 14, fill: C.concrete2, stroke: C.text });
      K.poly([[x0, yb + 14], [x0 - 12, yb + 36], [x0 + 12, yb + 36]], { fill: C.muted });
      K.poly([[x1, yb + 14], [x1 - 12, yb + 36], [x1 + 12, yb + 36]], { fill: C.muted });
      K.dim(x0, x1, yb + 66, 'L = ' + f(st.L, 1) + ' m;  w = ' + f(wt) + ' kN/m', C.text);
      var y0 = 250, dep = 100, d = 'M' + x0 + ',' + y0;
      for (var i = 0; i <= 40; i++) { var t = i / 40; d += ' L' + (x0 + sc * t).toFixed(1) + ',' + (y0 + dep * 4 * t * (1 - t)).toFixed(1); }
      K.el('path', { d: d + ' Z', fill: C.red, opacity: 0.25, stroke: C.red, 'stroke-width': 2 });
      K.line(x0, y0, x1, y0, { stroke: C.muted });
      K.text((x0 + x1) / 2, y0 + dep + 24, 'M giữa nhịp = ' + f(Mt, 0) + ' kN·m', { fill: C.red, 'text-anchor': 'middle' });
      K.text(x0 + sc * 0.25, y0 + dep * 0.75 - 8, 'M(L/4) = ' + f(Mt * 0.75, 0), { fill: C.red, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(x1 + 12, y0 + 8, 'Biểu đồ mô men', { fill: C.muted, 'font-size': 20 });
      out('wd', f(wd) + ' kN/m'); out('wb', f(wb) + ' kN/m'); out('wl', f(wl) + ' kN/m'); out('ww', f(ww) + ' kN/m'); out('wt', f(wt) + ' kN/m');
      out('M', Ms.map(function (m) { return f(m, 0); }).join(' | ') + ' kN·m'); out('Mt', f(Mt, 0) + ' kN·m');
      out('V', f((wd + wb + wl) * st.L / 2, 1) + ' | ' + f(ww * st.L / 2, 1) + ' kN');
      st.wd = wd; st.wb = wb; st.wl = wl; st.ww = ww; st.wt = wt; st.Mt = Mt;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
