/* ch02_dah.js */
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

  GeoWidget.register('ch02_dah', function (ui, el) {
    var st = { L: 32.4, a: 16.2, s: 11.9, veh: 'truck', eff: 'M', rev: false, im: 33 };
    var g = ui.group('Nhịp và mặt cắt');
    ui.number({ label: 'Nhịp tính toán L (m)', value: st.L, min: 6, max: 60, step: 0.1, onChange: function (v) { st.L = v; if (st.a > v) st.a = v / 2; draw(); } }, g);
    ui.number({ label: 'Mặt cắt a (m, từ gối trái)', value: st.a, min: 0, max: 60, step: 0.1, onChange: function (v) { st.a = Math.min(v, st.L); draw(); } }, g);
    ui.select({ label: 'Đường ảnh hưởng', value: st.eff, options: [['M', 'Mô men tại mặt cắt a'], ['V', 'Lực cắt tại mặt cắt a'], ['R', 'Phản lực lên trụ (hai nhịp kề nhau)']], onChange: function (v) { st.eff = v; draw(); } });
    ui.select({ label: 'Xe', value: st.veh, options: [['truck', 'Xe tải thiết kế'], ['tandem', 'Xe hai trục thiết kế']], onChange: function (v) { st.veh = v; draw(); } });
    var chk = ui.checkbox('Xe chạy ngược chiều (trục nhẹ 35 kN ở sau)', false, function (c) { st.rev = c; draw(); }, g);
    var sl = ui.slider({ label: 'Vị trí trục đầu của xe s (m)', min: -10, max: 125, step: 0.1, value: st.s, decimals: 1, onInput: function (v) { st.s = v; draw(); } });
    var row = ui.row();
    ui.button(row, 'Đặt xe vào vị trí bất lợi', function () { var b = cur().b; st.s = b.s; st.rev = b.d < 0; sl.set(b.s); chk.checked = st.rev; draw(); }, 'btn secondary');
    var out = ui.readout([['ord', 'Tung độ đường ảnh hưởng dưới các trục'], ['now', 'Tác dụng của xe ở vị trí hiện tại'], ['max', 'Tác dụng lớn nhất của xe (mọi vị trí)'], ['la', 'Tải trọng làn: 9,3 × diện tích phần dương'], ['tot', 'LL+IM lớn nhất = xe(1+IM) + làn']]);
    var K = svgKit(ui, 820, 340, draw);
    function cur() {
      var L = st.L, a = Math.min(st.a, L), E = st.eff;
      var dom = E === 'R' ? 2 * L : L, fn = E === 'M' ? function (x) { return ilM(L, a, x); } : (E === 'V' ? function (x) { return ilV(L, a, x); } : function (x) { return ilR(L, x); });
      var brk = E === 'R' ? [0, L, 2 * L] : [0, a, L], ax = st.veh === 'truck' ? axT(4.3) : axD();
      var area = E === 'M' ? a * (L - a) / 2 : (E === 'V' ? (L - a) * (L - a) / (2 * L) : L);
      return { L: L, a: a, dom: dom, fn: fn, ax: ax, b: best(ax, brk, fn), area: area };
    }
    function draw() {
      var C = K.C(); K.clear();
      var c = cur(), L = st.L, dom = c.dom, u = st.eff === 'M' ? 'kN·m' : 'kN', d = st.rev ? -1 : 1;
      var x0 = 40, x1 = 780, sc = x1 - x0, X = function (m) { return x0 + m / dom * sc; }, yb = 130;
      K.el('rect', { x: x0, y: yb, width: sc, height: 14, fill: C.concrete2, stroke: C.text });
      var sup = st.eff === 'R' ? [0, L, 2 * L] : [0, L];
      sup.forEach(function (m) { K.poly([[X(m), yb + 14], [X(m) - 12, yb + 36], [X(m) + 12, yb + 36]], { fill: C.muted }); });
      if (st.eff === 'R') K.text(X(L), yb + 62, 'trụ', { fill: C.purple, 'text-anchor': 'middle', 'font-size': 20 });
      else K.line(X(c.a), yb - 70, X(c.a), yb + 44, { stroke: C.purple, 'stroke-dasharray': '5 4' });
      var now = 0, ords = [];
      c.ax.forEach(function (p) {
        var pos = st.s + d * p[0], o = c.fn(pos); now += p[1] * o; ords.push(f(o, 3));
        if (pos >= 0 && pos <= dom) { arrow(K, X(pos), yb - 66, yb, C.orange, 3.5); K.text(X(pos), yb - 72, f(p[1], 0), { fill: C.orange, 'text-anchor': 'middle', 'font-size': 19 }); }
      });
      var y0 = 250, hh = 70, N = 120, pk = 0, i, mx = 1e-9, mn = 0;
      for (i = 0; i <= N; i++) { var v = c.fn(dom * i / N); mx = Math.max(mx, v); mn = Math.min(mn, v); }
      var span = Math.max(mx, -mn, 1e-9), pts = [];
      for (i = 0; i <= N; i++) { var xm = dom * i / N; pts.push([X(xm), y0 - c.fn(xm) / span * hh]); }
      if (st.eff === 'V') { pts = [[X(0), y0], [X(0), y0 + c.a / L / span * hh], [X(c.a), y0 + c.a / L / span * hh], [X(c.a), y0 - (L - c.a) / L / span * hh], [X(L), y0]]; }
      K.poly(pts, { fill: C.green, opacity: 0.25, stroke: C.green, 'stroke-width': 2 });
      K.line(x0, y0, x1, y0, { stroke: C.muted });
      c.ax.forEach(function (p) { var pos = st.s + d * p[0]; if (pos >= 0 && pos <= dom) { var yy = y0 - c.fn(pos) / span * hh; K.line(X(pos), yb + 14, X(pos), yy, { stroke: C.orange, 'stroke-dasharray': '3 4', 'stroke-width': 1.5 }); K.el('circle', { cx: X(pos), cy: yy, r: 5, fill: C.orange }); } });
      K.text(x0, y0 + 48, 'Đường ảnh hưởng (cao nhất ' + f(mx, 3) + (st.eff === 'M' ? ' m' : '') + ')', { fill: C.green, 'font-size': 20 });
      var lane = 9.3 * c.area, im = c.b.v * (1 + st.im / 100);
      out('ord', ords.join(' ; ')); out('now', f(now, 1) + ' ' + u); out('max', f(c.b.v, 1) + ' ' + u + ' (s = ' + f(c.b.s, 2) + ' m)');
      out('la', f(lane, 1) + ' ' + u); out('tot', f(im + lane, 1) + ' ' + u);
      st.now = now; st.max = c.b.v; st.lane = lane; st.tot = im + lane;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
