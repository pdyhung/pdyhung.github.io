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


  GeoWidget.register('ch01_mat_cat_ngang', function (ui, el) {
    var st = { w: 8, le: 1, lc: 0.5, n: 5, S: 2.2 };
    var g = ui.group('Bố trí (m)');
    ui.number({ label: 'Bề rộng phần xe chạy w', value: st.w, min: 4, max: 20, step: 0.5, onChange: function (v) { st.w = v; draw(); } }, g);
    ui.number({ label: 'Lề người đi mỗi bên', value: st.le, min: 0, max: 3, step: 0.25, onChange: function (v) { st.le = v; draw(); } }, g);
    ui.number({ label: 'Lan can mỗi bên', value: st.lc, min: 0.25, max: 0.8, step: 0.05, onChange: function (v) { st.lc = v; draw(); } }, g);
    ui.number({ label: 'Số dầm chủ n', value: st.n, min: 2, max: 12, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Khoảng cách dầm S', value: st.S, min: 1, max: 3.5, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    var out = ui.readout([['B', 'Bề rộng toàn cầu B'], ['de', 'Phần hẫng de'], ['ratio', 'de / S'], ['NL', 'Số làn thiết kế = phần nguyên(w/3,5)'], ['m', 'Hệ số làn m (khi xếp đủ số làn)']]);
    var K = svgKit(ui, 820, 300, draw);
    function draw() {
      var C = K.C(); K.clear();
      var B = st.w + 2 * st.le + 2 * st.lc, de = (B - (st.n - 1) * st.S) / 2;
      var sc = 740 / Math.max(B, 6), x0 = 410 - B * sc / 2, X = function (m) { return x0 + m * sc; };
      var yd = 120, ts = 0.2 * sc * 0.8, hg = 110;
      K.el('rect', { x: X(0), y: yd, width: B * sc, height: ts, fill: C.concrete2, stroke: C.muted });
      K.el('rect', { x: X(st.lc + st.le), y: yd - 6, width: st.w * sc, height: 6, fill: C.asphalt });
      [0, B - st.lc].forEach(function (m) { K.el('rect', { x: X(m), y: yd - 45, width: st.lc * sc, height: 45, fill: C.concrete, stroke: C.muted }); });
      if (st.le > 0) [st.lc, B - st.lc - st.le].forEach(function (m) { K.el('rect', { x: X(m), y: yd - 14, width: st.le * sc, height: 14, fill: C.concrete, stroke: C.muted }); });
      var NL = Math.floor(st.w / 3.5 + 1e-9), mm = [0, 1.2, 1, 0.85][Math.min(NL, 3)] || 0.65; if (NL > 3) mm = 0.65;
      for (var k = 1; k < NL; k++) K.line(X(st.lc + st.le + k * st.w / NL), yd - 4, X(st.lc + st.le + k * st.w / NL), yd - 4, {});
      for (var k2 = 0; k2 < NL; k2++) K.text(X(st.lc + st.le + (k2 + 0.5) * st.w / NL), yd - 20, 'Làn ' + (k2 + 1), { fill: C.blue, 'text-anchor': 'middle', 'font-size': 20 });
      for (var i = 0; i < st.n; i++) {
        var xc = X(de + i * st.S), y1 = yd + ts, bw = 8, bf = Math.min(st.S * sc * 0.6, 40), bt = Math.min(st.S * sc * 0.75, 50);
        K.poly([[xc - bt / 2, y1], [xc + bt / 2, y1], [xc + bt / 2, y1 + 8], [xc + bw / 2, y1 + 20], [xc + bw / 2, y1 + hg - 22], [xc + bf / 2, y1 + hg - 10], [xc + bf / 2, y1 + hg], [xc - bf / 2, y1 + hg], [xc - bf / 2, y1 + hg - 10], [xc - bw / 2, y1 + hg - 22], [xc - bw / 2, y1 + 20], [xc - bt / 2, y1 + 8]], { fill: C.concrete, stroke: C.text });
      }
      var yb = yd + ts + hg + 25;
      K.dim(X(0), X(B), 40, 'B = ' + f(B) + ' m', C.text);
      if (de > 0) K.dim(X(0), X(de), yb, 'de = ' + f(de) + ' m', C.orange);
      if (st.n > 1) K.dim(X(de), X(de + st.S), yb + 30, 'S = ' + f(st.S) + ' m', C.blue);
      if (de > 0) K.dim(X(B - de), X(B), yb, f(de), C.orange);
      out('B', f(B) + ' m'); out('de', f(de) + ' m'); out('ratio', f(de / st.S));
      out('NL', NL + ' làn'); out('m', NL ? f(mm, 2) : '—');
      st.B = B; st.de = de; st.NL = NL;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
