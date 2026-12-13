/* ch02_hl93.js */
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



  /* Động cơ xếp xe: dầm giản đơn, đường ảnh hưởng, vị trí bất lợi (đúng ở các điểm gãy của đường ảnh hưởng) */
  function axT(v) { return [[0, 35], [4.3, 145], [4.3 + v, 145]]; }
  function axD() { return [[0, 110], [1.2, 110]]; }
  function ilM(L, a, x) { return x < 0 || x > L ? 0 : (x <= a ? x * (L - a) / L : a * (L - x) / L); }
  function ilV(L, a, x) { return x < 0 || x > L ? 0 : (x < a ? -x / L : (L - x) / L); }
  function ilR(L, x) { return x < 0 || x > 2 * L ? 0 : (x <= L ? x / L : (2 * L - x) / L); }
  function effOf(ax, s, d, fn) { var t = 0; for (var i = 0; i < ax.length; i++) t += ax[i][1] * fn(s + d * ax[i][0]); return t; }
  function best(ax, brk, fn) {
    var b = { v: -1e18, s: 0, d: 1 };
    [1, -1].forEach(function (d) { ax.forEach(function (a) { brk.forEach(function (k) { var s = k - d * a[0], v = effOf(ax, s, d, fn); if (v > b.v + 1e-9) b = { v: v, s: s, d: d }; }); }); });
    return b;
  }
  function arrow(K, x, y1, y2, col, w) {
    K.line(x, y1, x, y2 - 7, { stroke: col, 'stroke-width': w || 2.5 });
    K.poly([[x - 6, y2 - 11], [x + 6, y2 - 11], [x, y2]], { fill: col });
  }

  GeoWidget.register('ch02_hl93', function (ui, el) {
    var st = { L: 32.4, a: 16.2, v: 4.3, veh: 'truck', eff: 'M', im: 33 };
    var g = ui.group('Dầm giản đơn và mặt cắt');
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 6, max: 60, step: 0.1, onChange: function (v) { st.L = v; if (st.a > v) st.a = v / 2; draw(); } }, g);
    ui.number({ label: 'Vị trí mặt cắt a (m, từ gối trái)', value: st.a, min: 0, max: 60, step: 0.1, onChange: function (v) { st.a = Math.min(v, st.L); draw(); } }, g);
    ui.number({ label: 'Khoảng cách trục sau của xe tải (m, 4,3 đến 9)', value: st.v, min: 4.3, max: 9, step: 0.1, onChange: function (v) { st.v = v; draw(); } }, g);
    ui.number({ label: 'Lực xung kích IM (%)', value: st.im, min: 0, max: 75, step: 1, onChange: function (v) { st.im = v; draw(); } }, g);
    ui.select({ label: 'Nội lực', value: st.eff, options: [['M', 'Mô men uốn tại mặt cắt'], ['V', 'Lực cắt lớn nhất tại mặt cắt']], onChange: function (v) { st.eff = v; draw(); } });
    ui.select({ label: 'Xe vẽ trên hình', value: st.veh, options: [['truck', 'Xe tải thiết kế'], ['tandem', 'Xe hai trục thiết kế']], onChange: function (v) { st.veh = v; draw(); } });
    var out = ui.readout([['tr', 'Xe tải (35+145+145 kN)'], ['td', 'Xe hai trục (2 × 110 kN)'], ['la', 'Tải trọng làn 9,3 kN/m'], ['gv', 'Xe quyết định'], ['im', 'Xe × (1 + IM)'], ['tot', 'LL+IM = xe(1+IM) + làn (một làn, chưa nhân hệ số phân bố)'], ['pos', 'Vị trí trục đầu của xe bất lợi']]);
    var K = svgKit(ui, 820, 340, draw);
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, a = Math.min(st.a, L), isM = st.eff === 'M', u = isM ? 'kN·m' : 'kN';
      var fn = isM ? function (x) { return ilM(L, a, x); } : function (x) { return ilV(L, a, x); };
      var brk = [0, a, L], bT = best(axT(st.v), brk, fn), bD = best(axD(), brk, fn);
      var lane = 9.3 * (isM ? a * (L - a) / 2 : (L - a) * (L - a) / (2 * L));
      var bw = bT.v >= bD.v ? bT : bD, gov = bT.v >= bD.v ? 'xe tải' : 'xe hai trục', im = bw.v * (1 + st.im / 100), tot = im + lane;
      var ax = st.veh === 'truck' ? axT(st.v) : axD(), bb = st.veh === 'truck' ? bT : bD;
      var x0 = 50, x1 = 770, sc = x1 - x0, X = function (m) { return x0 + m / L * sc; }, yb = 140;
      K.el('rect', { x: x0, y: yb, width: sc, height: 14, fill: C.concrete2, stroke: C.text });
      K.poly([[x0, yb + 14], [x0 - 12, yb + 36], [x0 + 12, yb + 36]], { fill: C.muted });
      K.poly([[x1, yb + 14], [x1 - 12, yb + 36], [x1 + 12, yb + 36]], { fill: C.muted });
      K.el('rect', { x: x0, y: yb - 118, width: sc, height: 12, fill: C.blue, opacity: 0.25, stroke: C.blue });
      K.text(x0 + 6, yb - 124, 'Làn 9,3 kN/m', { fill: C.blue, 'font-size': 18 });
      K.line(X(a), yb - 100, X(a), yb + 44, { stroke: C.purple, 'stroke-dasharray': '5 4' });
      K.text(X(a), yb + 62, 'mặt cắt a', { fill: C.purple, 'text-anchor': 'middle', 'font-size': 18 });
      ax.forEach(function (p) { var pos = bb.s + bb.d * p[0]; if (pos < -1e-6 || pos > L + 1e-6) return; arrow(K, X(pos), yb - 96, yb, C.orange, 3.5); K.text(X(pos), yb - 102, f(p[1], 0), { fill: C.orange, 'text-anchor': 'middle', 'font-size': 20 }); });
      var y0 = 250, hh = 70, ymax = isM ? a * (L - a) / L : Math.max(a / L, (L - a) / L), pts = isM ? [[0, 0], [a, a * (L - a) / L], [L, 0]] : [[0, 0], [0, -a / L], [a, -a / L], [a, (L - a) / L], [L, 0]];
      K.poly(pts.map(function (p) { return [X(p[0]), y0 - p[1] / Math.max(ymax, 1e-6) * hh * (isM ? 1 : 1)]; }), { fill: C.green, opacity: 0.25, stroke: C.green, 'stroke-width': 2 });
      K.line(x0, y0, x1, y0, { stroke: C.muted });
      K.text(x0, y0 + 40, 'Đường ảnh hưởng ' + (isM ? 'M' : 'V') + ' tại a = ' + f(a, 1) + ' m (cao nhất ' + f(ymax, isM ? 2 : 3) + (isM ? ' m' : '') + ')', { fill: C.green, 'font-size': 20 });
      ax.forEach(function (p) { var pos = bb.s + bb.d * p[0]; if (pos < -1e-6 || pos > L + 1e-6) return; K.text(X(pos), y0 - fn(pos) / Math.max(ymax, 1e-6) * hh - 8, f(fn(pos), 3), { fill: C.text, 'text-anchor': 'middle', 'font-size': 17 }); });
      out('tr', f(bT.v, 1) + ' ' + u); out('td', f(bD.v, 1) + ' ' + u); out('la', f(lane, 1) + ' ' + u); out('gv', gov);
      out('im', f(im, 1) + ' ' + u); out('tot', f(tot, 1) + ' ' + u); out('pos', f(bb.s, 2) + ' m, ' + (bb.d > 0 ? 'trục 35 kN ở bên trái' : 'trục 35 kN ở bên phải'));
      st.truck = bT.v; st.tandem = bD.v; st.lane = lane; st.tot = tot;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
