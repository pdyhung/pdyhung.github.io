/* ch03_ban_hang.js */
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



  GeoWidget.register('ch03_ban_hang', function (ui, el) {
    var st = { de: 1.1, tb: 0.5, tl: 0, ts: 200, Pb: 7.5, cl: 300, Ft: 240, H: 0.9, Lt: 1.07 }, gc = 24.5;
    var g = ui.group('Hình học hẫng (m, mm)');
    ui.number({ label: 'Phần hẫng de từ tim dầm biên (m)', value: st.de, min: 0.4, max: 2, step: 0.05, onChange: function (v) { st.de = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng chân lan can (m)', value: st.tb, min: 0.25, max: 0.8, step: 0.05, onChange: function (v) { st.tb = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng lề người đi (m)', value: st.tl, min: 0, max: 1.5, step: 0.25, onChange: function (v) { st.tl = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản ts (mm)', value: st.ts, min: 150, max: 350, step: 5, onChange: function (v) { st.ts = v; draw(); } }, g);
    ui.number({ label: 'Trọng lượng lan can (kN/m)', value: st.Pb, min: 0, max: 20, step: 0.5, onChange: function (v) { st.Pb = v; draw(); } }, g);
    ui.number({ label: 'Bánh xe cách mép phần xe chạy (mm)', value: st.cl, min: 0, max: 600, step: 50, onChange: function (v) { st.cl = v; draw(); } }, g);
    var g2 = ui.group('Lực va (giả định để minh họa)');
    ui.number({ label: 'Lực va ngang Ft (kN)', value: st.Ft, min: 0, max: 600, step: 10, onChange: function (v) { st.Ft = v; draw(); } }, g2);
    ui.number({ label: 'Chiều cao điểm đặt H (m)', value: st.H, min: 0.5, max: 1.5, step: 0.05, onChange: function (v) { st.H = v; draw(); } }, g2);
    ui.number({ label: 'Chiều dài tác dụng của lực Lt (m)', value: st.Lt, min: 0.5, max: 2.5, step: 0.01, onChange: function (v) { st.Lt = v; draw(); } }, g2);
    var out = ui.readout([['X', 'X từ bánh xe đến tim dầm biên (mm)'], ['E', 'Bề rộng dải hẫng E (mm)'], ['mdc', 'M DC (bản + lan can) (kN·m/m)'], ['mll', 'M bánh xe 1,2·P(1+IM)·X/E (kN·m/m)'], ['mpl', 'M người đi bộ 3 kN/m² trên hẫng (kN·m/m)'], ['mc', 'M va chạm Ft·H/(Lt+2H) (kN·m/m)'], ['s1', 'Mu Cường độ I (kN·m/m)'], ['s2', 'Mu Cực hạn II (kN·m/m)']]);
    var K = svgKit(ui, 820, 390, draw);
    function draw() {
      var C = K.C(); K.clear();
      var de = st.de, edge = st.tb + st.tl; /* mép phần xe chạy cách mép bản */
      var X = (de - (edge + st.cl / 1000)) * 1000; var Xp = Math.max(X, 0);
      var E = 1140 + 0.833 * Xp;
      var mdc = st.ts / 1000 * gc * de * de / 2 + st.Pb * (de - st.tb / 2);
      var mll = X > 0 ? 1.2 * 72.5 * 1.33 * (X / 1000) / (E / 1000) : 0;
      var mc = st.Ft * st.H / (st.Lt + 2 * st.H);
      var wpl = st.tl > 0 ? Math.min(st.tl, Math.max(0, de - st.tb)) : 0, mpl = 3 * wpl * (de - st.tb - wpl / 2);
      var s1 = 1.25 * mdc + 1.75 * (mll + mpl), s2 = 1.25 * mdc + 1.0 * mc;
      var sc = 240 / Math.max(de, 1), xe = 150, ys = 150, tsp = st.ts / 1000 * sc * 1.2;
      var xg = xe + de * sc;
      K.text(30, 26, 'Phần hẫng: ngàm tại tim dầm biên', { fill: C.text, 'font-size': 21 });
      K.el('rect', { x: xe, y: ys, width: de * sc + 90, height: tsp, fill: C.concrete2, stroke: C.muted });
      K.el('rect', { x: xg - 10, y: ys + tsp, width: 20, height: 60, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: xe, y: ys - 70, width: st.tb * sc, height: 70, fill: C.concrete, stroke: C.muted });
      if (st.tl > 0) K.el('rect', { x: xe + st.tb * sc, y: ys - 14, width: st.tl * sc, height: 14, fill: C.concrete, stroke: C.muted });
      K.text(xe + st.tb * sc / 2, ys - 76, 'lan can', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 18 });
      K.line(xe + st.tb * sc / 2, ys - 110, xe + st.tb * sc / 2, ys - 74, { stroke: C.purple, 'stroke-width': 2 }); K.text(xe + st.tb * sc / 2 + 8, ys - 98, 'Pb', { fill: C.purple, 'font-size': 18 });
      var wx = xe + (edge + st.cl / 1000) * sc;
      if (X > 0) { K.line(wx, ys - 80, wx, ys - 4, { stroke: C.red, 'stroke-width': 3 }); K.poly([[wx, ys - 2], [wx - 7, ys - 16], [wx + 7, ys - 16]], { fill: C.red }); K.text(wx + 8, ys - 66, 'P', { fill: C.red, 'font-size': 20 }); }
      K.line(xe, ys + tsp + 40, xe + 2, ys + tsp + 40, {});
      K.dim(xg, xe, ys + tsp + 80, 'de = ' + f(de) + ' m', C.orange);
      if (X > 0) K.dim(wx, xg, ys + tsp + 110, 'X = ' + f(X, 0) + ' mm', C.red);
      K.text(xe, ys + tsp + 150, X > 0 ? 'Bánh xe nằm trên phần hẫng.' : 'Bánh xe nằm ngoài phần hẫng: mô men hoạt tải ở hẫng bằng 0.', { fill: C.muted, 'font-size': 20 });
      out('X', f(X, 0)); out('E', f(E, 0)); out('mdc', f(mdc)); out('mll', f(mll)); out('mpl', f(mpl)); out('mc', f(mc)); out('s1', f(s1)); out('s2', f(s2));
      st.X = X; st.E = E; st.mdc = mdc; st.mll = mll; st.mpl = mpl; st.mc = mc; st.s1 = s1; st.s2 = s2;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
