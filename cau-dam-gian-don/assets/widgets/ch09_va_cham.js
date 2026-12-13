/* ch01_mat_cat_ngang.js */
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


  GeoWidget.register('ch09_va_cham', function (ui, el) {
    var st = { kind: 'tau', DWT: 500, vt: 2, Wb: 1500, vb: 2, CH: 1.05, zw: 4, b: 1.4 };
    var g = ui.group('Tàu hành trình');
    ui.number({ label: 'Tải trọng tàu DWT (Mg)', value: st.DWT, min: 50, max: 5000, step: 50, onChange: function (v) { st.DWT = v; draw(); } }, g);
    ui.number({ label: 'Vận tốc va tàu v (m/s)', value: st.vt, min: 0.5, max: 6, step: 0.1, onChange: function (v) { st.vt = v; draw(); } }, g);
    var g2 = ui.group('Đoàn sà lan');
    ui.number({ label: 'Trọng lượng sà lan W (Mg)', value: st.Wb, min: 200, max: 8000, step: 100, onChange: function (v) { st.Wb = v; draw(); } }, g2);
    ui.number({ label: 'Vận tốc va v (m/s)', value: st.vb, min: 0.5, max: 6, step: 0.1, onChange: function (v) { st.vb = v; draw(); } }, g2);
    ui.number({ label: 'Hệ số khối lượng thủy động CH', value: st.CH, min: 1.0, max: 1.25, step: 0.05, onChange: function (v) { st.CH = v; draw(); } }, g2);
    var g3 = ui.group('Vị trí');
    ui.number({ label: 'Mực nước cao hơn đỉnh bệ (m)', value: st.zw, min: 0, max: 12, step: 0.5, onChange: function (v) { st.zw = v; draw(); } }, g3);
    ui.select({ label: 'Hiển thị tác động', value: 'tau', options: [['tau', 'Va tàu (PS)'], ['salan', 'Va sà lan (PB)'], ['xe', 'Va xe (CT)']], onChange: function (v) { st.kind = v; draw(); } });
    var out = ui.readout([['PS', 'Lực va tàu tĩnh tương đương PS'], ['KE', 'Động năng sà lan KE'], ['aB', 'Chiều dài hư hỏng mũi sà lan aB'], ['PB', 'Lực va sà lan PB'], ['CT', 'Lực va xe CT'], ['F', 'Tác động đang xét'], ['M', 'Mô men tại đỉnh bệ']]);
    var K = svgKit(ui, 820, 380, draw);
    function calc() {
      var s = {};
      s.PS = 1.2e5 * st.vt * Math.sqrt(st.DWT) / 1000;
      s.KE = 500 * st.CH * st.Wb * st.vb * st.vb;
      s.aB = 3100 * (Math.sqrt(1 + s.KE / 5e6) - 1);
      s.PB = (s.aB < 100 ? 6e4 * s.aB : 6e6 + 1600 * s.aB) / 1000;
      s.CT = 1800;
      s.F = st.kind === 'tau' ? s.PS : st.kind === 'salan' ? s.PB : s.CT;
      s.z = st.kind === 'xe' ? 1.2 : st.zw;
      s.M = s.F * s.z;
      return s;
    }
    function draw() {
      var C = K.C(); K.clear(); var s = calc(); st.res = s;
      var bed = 1.8, H = 7, hx = 1.5, a = 7, sc = 24, gy = 340, cx = 200;
      var X = function (m) { return cx + m * sc; }, Y = function (m) { return gy - m * sc; };
      var wl = bed + st.zw;
      K.el('rect', { x: 20, y: Y(wl), width: 360, height: wl * sc, fill: C.water, stroke: 'none' });
      K.line(20, Y(wl), 380, Y(wl), { stroke: C.blue, 'stroke-dasharray': '8 5' });
      K.el('rect', { x: X(-(a + 2) / 2), y: Y(bed), width: (a + 2) * sc, height: bed * sc, fill: C.concrete2, stroke: C.text });
      K.el('rect', { x: X(-a / 2), y: Y(bed + H), width: a * sc, height: H * sc, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: X(-5), y: Y(bed + H + hx), width: 10 * sc, height: hx * sc, fill: C.concrete2, stroke: C.text });
      var za = bed + s.z, col = st.kind === 'tau' ? C.orange : st.kind === 'salan' ? C.purple : C.red;
      K.line(24, Y(za), X(-a / 2) - 4, Y(za), { stroke: col, 'stroke-width': 5 });
      K.poly([[X(-a / 2) - 4, Y(za)], [X(-a / 2) - 20, Y(za) - 9], [X(-a / 2) - 20, Y(za) + 9]], { fill: col, stroke: col });
      K.text(26, Y(za) - 12, f(s.F, 0) + ' kN tại z = ' + f(s.z, 1) + ' m', { fill: col, 'font-size': 20 });
      K.text(26, 28, 'Mặt đứng: lực ngang đặt vào thân trụ', { fill: C.muted, 'font-size': 20 });
      var vals = [['PS', s.PS, C.orange], ['PB', s.PB, C.purple], ['CT', s.CT, C.red]], mx = Math.max(s.PS, s.PB, s.CT, 1);
      K.text(430, 70, 'So sánh các lực (kN)', { fill: C.text, 'font-size': 22 });
      vals.forEach(function (v, i) {
        var y = 100 + i * 70, len = 340 * v[1] / mx;
        K.el('rect', { x: 430, y: y, width: Math.max(len, 2), height: 30, fill: v[2], opacity: 0.85 });
        K.text(430, y - 6, v[0] + ' = ' + f(v[1], 0), { fill: C.text, 'font-size': 20 });
      });
      out('PS', f(s.PS, 0) + ' kN'); out('KE', f(s.KE / 1000, 0) + ' kJ'); out('aB', f(s.aB, 0) + ' mm');
      out('PB', f(s.PB, 0) + ' kN' + (s.aB < 100 ? ' (aB < 100 mm)' : ' (aB ≥ 100 mm)')); out('CT', '1 800 kN, cao 1,2 m, mọi hướng');
      out('F', f(s.F, 0) + ' kN'); out('M', f(s.M, 0) + ' kN·m');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
