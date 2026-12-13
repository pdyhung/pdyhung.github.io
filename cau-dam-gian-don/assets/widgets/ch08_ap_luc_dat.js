/* ch08_ap_luc_dat.js */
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




  function heq(H) { return H <= 1.5 ? 1.2 : H <= 3 ? 1.2 - 0.3 * (H - 1.5) / 1.5 : H <= 6 ? 0.9 - 0.3 * (H - 3) / 3 : 0.6; }
  function kcoef(phi, mode) { var r = phi * Math.PI / 180; return mode === 'ko' ? 1 - Math.sin(r) : Math.pow(Math.tan(Math.PI / 4 - r / 2), 2); }

  function arrow(K, x1, y1, x2, y2, col, w) {
    K.line(x1, y1, x2, y2, { stroke: col, 'stroke-width': w || 2.5 });
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11;
    K.poly([[x2, y2], [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)]], { fill: col, stroke: col });
  }
  function vdim(K, x, y1, y2, s, col) {
    K.line(x, y1, x, y2, { stroke: col }); K.line(x - 5, y1, x + 5, y1, { stroke: col }); K.line(x - 5, y2, x + 5, y2, { stroke: col });
    K.text(x - 8, (y1 + y2) / 2 + 7, s, { fill: col, 'text-anchor': 'end', 'font-size': 20 });
  }

  GeoWidget.register('ch08_ap_luc_dat', function (ui, el) {
    var st = { H: 7.5, phi: 30, gs: 18, mode: 'ka', hq: 0, b: 2.4 };
    var g = ui.group('Đất đắp sau mố');
    ui.number({ label: 'Chiều cao tường H (m)', value: st.H, min: 1, max: 12, step: 0.1, onChange: function (v) { st.H = v; draw(); } }, g);
    ui.number({ label: 'Góc ma sát trong φ (độ)', value: st.phi, min: 20, max: 40, step: 1, onChange: function (v) { st.phi = v; draw(); } }, g);
    ui.number({ label: 'Trọng lượng riêng đất γ (kN/m³)', value: st.gs, min: 14, max: 22, step: 0.5, onChange: function (v) { st.gs = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao đất tương đương heq (m), 0 = tự tra bảng', value: st.hq, min: 0, max: 2, step: 0.05, onChange: function (v) { st.hq = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng gót bệ b (m) để tính VS', value: st.b, min: 0, max: 6, step: 0.1, onChange: function (v) { st.b = v; draw(); } }, g);
    ui.select({ label: 'Loại hệ số áp lực đất', value: st.mode, options: [['ka', 'Chủ động ka (Rankine, tường dịch chuyển được)'], ['ko', 'Tĩnh ko = 1 − sinφ (tường bị cản chuyển vị)']], onChange: function (v) { st.mode = v; draw(); } });
    var out = ui.readout([['k', 'Hệ số áp lực đất k'], ['heq', 'Chiều cao đất tương đương heq'], ['pq', 'Áp lực LS (đều) (kPa)'], ['pb', 'Áp lực đất đáy tường kγH (kPa)'], ['EH', 'EH (kN/m)'], ['zE', 'Điểm đặt EH trên đáy'], ['LS', 'LS (kN/m)'], ['zL', 'Điểm đặt LS trên đáy'], ['VS', 'VS đứng lên gót bệ (kN/m)'], ['M', 'Mô men EH + LS quanh đáy (kN·m/m)']]);
    var K = svgKit(ui, 820, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      var k = kcoef(st.phi, st.mode), H = st.H, hq = st.hq > 0 ? st.hq : heq(H);
      var EH = 0.5 * k * st.gs * H * H, pq = k * st.gs * hq, LS = pq * H, pb = k * st.gs * H, VS = st.gs * hq * st.b;
      var sc = 320 / H, wx = 230, yb = 390, Y = function (m) { return yb - m * sc; };
      var ps = 300 / Math.max(pb + pq, 1);
      K.poly([[wx, Y(H)], [790, Y(H)], [790, yb], [wx, yb]], { fill: C.soil, stroke: 'none' });
      K.el('rect', { x: wx - 44, y: Y(H), width: 44, height: H * sc, fill: C.concrete, stroke: C.text });
      K.text(wx - 22, Y(H / 2), 'tường', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.line(wx - 60, yb, 790, yb, { stroke: C.text, 'stroke-width': 2 });
      K.poly([[wx, Y(H)], [wx + pq * ps, Y(H)], [wx + pq * ps, yb], [wx, yb]], { fill: C.orange, 'fill-opacity': 0.35, stroke: C.orange });
      K.poly([[wx + pq * ps, Y(H)], [wx + pq * ps + pb * ps, yb], [wx + pq * ps, yb]], { fill: C.blue, 'fill-opacity': 0.3, stroke: C.blue });
      for (var i = 1; i <= 4; i++) { var zz = H * i / 4, xx = wx + (pq + k * st.gs * zz) * ps; arrow(K, xx, Y(H - zz), wx + 3, Y(H - zz), C.blue, 1.6); }
      arrow(K, wx + 150, Y(H / 3) , wx + 6, Y(H / 3), C.blue, 4);
      K.text(wx + 156, Y(H / 3) + 7, 'EH = ' + f(EH, 1) + ' kN/m', { fill: C.blue });
      arrow(K, wx + 150, Y(H / 2) - 40, wx + 6, Y(H / 2) - 40, C.orange, 4);
      K.text(wx + 156, Y(H / 2) - 33, 'LS = ' + f(LS, 1) + ' kN/m', { fill: C.orange });
      K.text(wx + pq * ps + 8, Y(H) - 8, 'kγ·heq = ' + f(pq, 1) + ' kPa', { fill: C.orange, 'font-size': 20 });
      K.text(wx + pq * ps + pb * ps - 4, yb + 24, 'kγH = ' + f(pb, 1) + ' kPa', { fill: C.blue, 'text-anchor': 'end', 'font-size': 20 });
      vdim(K, 160, Y(0), Y(H), 'H = ' + f(H, 1), C.text);
      out('k', f(k, 3)); out('heq', f(hq, 2) + ' m'); out('pq', f(pq, 2)); out('pb', f(pb, 2)); out('EH', f(EH, 2)); out('zE', f(H / 3, 2) + ' m'); out('LS', f(LS, 2)); out('zL', f(H / 2, 2) + ' m'); out('VS', f(VS, 2));
      out('M', f(EH * H / 3 + LS * H / 2, 1));
      st.k = k; st.EH = EH; st.LS = LS; st.heqUsed = hq;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
