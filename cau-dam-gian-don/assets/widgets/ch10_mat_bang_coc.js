/* ch10_mat_bang_coc.js */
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



  GeoWidget.register('ch10_mat_bang_coc', function (ui, el) {
    var st = { D: 1.0, nx: 4, ny: 2, sx: 3.0, sy: 3.0, e: 1.0, h: 2.0 };
    var g = ui.group('Cọc và bệ (m)');
    ui.number({ label: 'Đường kính cọc D', value: st.D, min: 0.3, max: 2.5, step: 0.05, onChange: function (v) { st.D = v; draw(); } }, g);
    ui.number({ label: 'Số cọc theo ngang cầu nx', value: st.nx, min: 1, max: 8, step: 1, onChange: function (v) { st.nx = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Số cọc theo dọc cầu ny', value: st.ny, min: 1, max: 6, step: 1, onChange: function (v) { st.ny = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Khoảng cách tim cọc sx (ngang cầu)', value: st.sx, min: 0.5, max: 6, step: 0.1, onChange: function (v) { st.sx = v; draw(); } }, g);
    ui.number({ label: 'Khoảng cách tim cọc sy (dọc cầu)', value: st.sy, min: 0.5, max: 6, step: 0.1, onChange: function (v) { st.sy = v; draw(); } }, g);
    ui.number({ label: 'Tim cọc ngoài cùng đến mép bệ e', value: st.e, min: 0.3, max: 2.5, step: 0.05, onChange: function (v) { st.e = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bệ h', value: st.h, min: 0.8, max: 4, step: 0.1, onChange: function (v) { st.h = v; draw(); } }, g);
    var out = ui.readout([['n', 'Số cọc n = nx·ny'], ['BL', 'Bệ B × L (ngang × dọc)'], ['A', 'Diện tích bệ'], ['smin', 'Khoảng cách tim tối thiểu = max(2,5D; 0,75)'], ['sck', 'Kiểm tra khoảng cách tim cọc'], ['gap', 'Khoảng hở mép cọc – mép bệ = e − D/2'], ['eck', 'Kiểm tra mép bệ (≥ 0,225 m)'], ['W', 'Trọng lượng bệ (24,5 kN/m³)']]);
    var K = svgKit(ui, 820, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var B = (st.nx - 1) * st.sx + 2 * st.e, L = (st.ny - 1) * st.sy + 2 * st.e;
      var sc = Math.min(700 / B, 220 / L), x0 = 410 - B * sc / 2, y0 = 55;
      var smin = Math.max(2.5 * st.D, 0.75), gap = st.e - st.D / 2;
      var sOk = (st.nx < 2 || st.sx >= smin - 1e-9) && (st.ny < 2 || st.sy >= smin - 1e-9), eOk = gap >= 0.225 - 1e-9;
      K.el('rect', { x: x0, y: y0, width: B * sc, height: L * sc, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      for (var j = 0; j < st.ny; j++) for (var i = 0; i < st.nx; i++) {
        var cx = x0 + (st.e + i * st.sx) * sc, cy = y0 + (st.e + j * st.sy) * sc;
        K.el('circle', { cx: cx, cy: cy, r: st.D * sc / 2, fill: C.concrete2, stroke: C.blue, 'stroke-width': 2 });
        K.line(cx - 4, cy, cx + 4, cy, { stroke: C.blue }); K.line(cx, cy - 4, cx, cy + 4, { stroke: C.blue });
      }
      K.dim(x0, x0 + B * sc, 30, 'B = ' + f(B) + ' m', C.text);
      var ys = y0 + L * sc;
      K.line(x0 + B * sc + 18, y0, x0 + B * sc + 18, ys, { stroke: C.text }); K.text(x0 + B * sc + 26, y0 + L * sc / 2 + 6, 'L = ' + f(L), { fill: C.text, 'font-size': 20 });
      if (st.nx > 1) K.dim(x0 + st.e * sc, x0 + (st.e + st.sx) * sc, ys + 28, 'sx = ' + f(st.sx), sOk ? C.green : C.red);
      K.dim(x0, x0 + st.e * sc, ys + 58, 'e = ' + f(st.e), eOk ? C.green : C.red);
      st.B = B; st.L = L; st.sOk = sOk; st.eOk = eOk;
      out('n', st.nx * st.ny + ' cọc'); out('BL', f(B) + ' × ' + f(L) + ' m'); out('A', f(B * L) + ' m²');
      out('smin', f(smin) + ' m'); out('sck', st.nx * st.ny === 1 ? '—' : (sOk ? 'Đạt' : 'Không đạt: các cọc quá sát nhau'));
      out('gap', f(gap) + ' m'); out('eck', eOk ? 'Đạt' : 'Không đạt: mép bệ quá gần cọc');
      out('W', f(B * L * st.h * 24.5, 0) + ' kN');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
