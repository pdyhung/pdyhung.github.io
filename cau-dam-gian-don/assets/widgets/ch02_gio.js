/* ch02_gio.js */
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



  function arrowH(K, x1, x2, y, col, w) {
    K.line(x1, y, x2 - 7, y, { stroke: col, 'stroke-width': w || 2.5 });
    K.poly([[x2 - 11, y - 6], [x2 - 11, y + 6], [x2, y]], { fill: col });
  }
  GeoWidget.register('ch02_gio', function (ui, el) {
    var st = { VB: 38, S: 1, h: 2.85, Cd: 1.3, L: 32.4, meth: 'A' };
    var g = ui.group('Số liệu gió và kết cấu');
    ui.number({ label: 'Tốc độ gió cơ bản VB (m/s)', value: st.VB, min: 20, max: 70, step: 1, onChange: function (v) { st.VB = v; draw(); } }, g);
    ui.number({ label: 'Hệ số điều chỉnh S (khu đất, độ cao)', value: st.S, min: 0.6, max: 1.6, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao hứng gió h (m): dầm + bản + lan can', value: st.h, min: 1, max: 6, step: 0.05, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'Hệ số cản Cd', value: st.Cd, min: 0.8, max: 2.2, step: 0.05, onChange: function (v) { st.Cd = v; draw(); } }, g);
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 6, max: 60, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.select({ label: 'Cách tính áp lực gió', value: st.meth, options: [['A', 'A: PD = 0,0006·V²·Cd, không nhỏ hơn 1,8 kN/m² (bảng tính 22TCN 272-05)'], ['B', 'B: PD = PB·(V/VB)², PB = 2,4 kN/m², VB = 160 km/h (dạng AASHTO LRFD)']], onChange: function (v) { st.meth = v; draw(); } });
    var out = ui.readout([['V', 'Tốc độ thiết kế V = VB·S'], ['pc', 'Áp lực theo công thức'], ['pd', 'Áp lực dùng để tính PD'], ['ws', 'WS trên một mét dài (PD·h)'], ['wsT', 'WS trên cả nhịp'], ['M', 'Mô men lật quanh mép dưới dầm, mỗi mét dài'], ['wl', 'WL: 1,5 kN/m ở độ cao 1,8 m trên mặt đường']]);
    var K = svgKit(ui, 820, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var V = st.VB * st.S, pc, pd, ws;
      if (st.meth === 'A') { pc = 0.0006 * V * V * st.Cd; pd = Math.max(pc, 1.8); ws = pd * st.h; }
      else { var vk = V * 3.6; pc = 2.4 * Math.pow(vk / 160, 2); pd = pc; ws = Math.max(pd * st.h, 4.4); }
      var M = ws * st.h / 2;
      var yb = 250, sc = 36, x0 = 330, B = 11 * 30, ts = 0.2 * sc * 1.2, hg = 1.65 * sc, ydk = yb - hg - ts;
      K.el('rect', { x: x0, y: ydk, width: B, height: ts, fill: C.concrete2, stroke: C.text });
      for (var i = 0; i < 5; i++) { var xc = x0 + 30 * 1.1 + i * 30 * 2.2; K.el('rect', { x: xc - 6, y: yb - hg, width: 12, height: hg, fill: C.concrete, stroke: C.text }); K.el('rect', { x: xc - 18, y: yb - 8, width: 36, height: 8, fill: C.concrete, stroke: C.text }); }
      [0, B - 15].forEach(function (xx) { K.el('rect', { x: x0 + xx, y: ydk - 1.0 * sc, width: 15, height: 1.0 * sc, fill: C.concrete, stroke: C.text }); });
      K.line(x0 - 20, yb + 10, x0 + B + 20, yb + 10, { stroke: C.muted });
      var top = yb - Math.min(st.h, 6) * sc;
      for (var j = 0; j < 5; j++) arrowH(K, 60 + (j % 2) * 12, x0 - 8, yb - (j + 0.5) * (yb - top) / 5, C.blue, 3);
      K.line(50, top, x0 - 8, top, { stroke: C.blue, 'stroke-dasharray': '4 4' });
      K.text(50, 30, 'WS = ' + f(pd) + ' kN/m² × ' + f(st.h) + ' m = ' + f(ws) + ' kN/m', { fill: C.blue, 'font-size': 21 });
      var ywl = ydk - 1.8 * sc;
      arrowH(K, 130, x0 - 8, ywl, C.red, 3);
      K.text(x0 + 12, ywl + 6, 'WL 1,5 kN/m, cao 1,8 m trên mặt đường', { fill: C.red, 'font-size': 20 });
      K.text(x0 + B / 2, yb + 38, 'mặt cắt ngang cầu ví dụ (B = 11 m)', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      out('V', f(V, 1) + ' m/s (' + f(V * 3.6, 0) + ' km/h)'); out('pc', f(pc, 3) + ' kN/m²'); out('pd', f(pd, 3) + ' kN/m²' + (st.meth === 'A' && pc < 1.8 ? ' (lấy giá trị nhỏ nhất 1,8)' : ''));
      out('ws', f(ws) + ' kN/m' + (st.meth === 'B' && pd * st.h < 4.4 ? ' (lấy nhỏ nhất 4,4)' : '')); out('wsT', f(ws * st.L, 1) + ' kN'); out('M', f(M, 2) + ' kN·m/m'); out('wl', f(1.5 * st.L, 1) + ' kN trên cả nhịp');
      st.V = V; st.pc = pc; st.pd = pd; st.ws = ws;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
