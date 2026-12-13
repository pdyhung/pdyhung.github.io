/* ch03_dai_ban.js */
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



  GeoWidget.register('ch03_dai_ban', function (ui, el) {
    var st = { S: 2.2, ts: 200, de: 1.1, X: 300 };
    var g = ui.group('Số liệu bản');
    ui.number({ label: 'Khoảng cách dầm S (m)', value: st.S, min: 1, max: 3.5, step: 0.05, onChange: function (v) { st.S = v; draw(); } }, g);
    ui.number({ label: 'Chiều dày bản ts (mm)', value: st.ts, min: 100, max: 350, step: 5, onChange: function (v) { st.ts = v; draw(); } }, g);
    ui.number({ label: 'Phần hẫng de (m)', value: st.de, min: 0.4, max: 2, step: 0.05, onChange: function (v) { st.de = v; draw(); } }, g);
    ui.number({ label: 'X: bánh xe đến tim dầm biên (mm)', value: st.X, min: 0, max: 1500, step: 50, onChange: function (v) { st.X = v; draw(); } }, g);
    var out = ui.readout([['Ep', 'Dải bản chịu mô men dương E+ = 660 + 0,55S'], ['En', 'Dải bản chịu mô men âm E− = 1220 + 0,25S'], ['Eh', 'Dải bản hẫng E = 1140 + 0,833X'], ['ts', 'Chiều dày tối thiểu 175 mm'], ['sr', 'Chiều dài nhịp bản tính từ tim dầm']]);
    var K = svgKit(ui, 820, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      var S = st.S, de = st.de, B = 4 * S + 2 * de, sc = Math.min(740 / B, 100), x0 = 410 - B * sc / 2, X = function (m) { return x0 + m * sc; };
      var Ep = 0.66 + 0.55 * S, En = 1.22 + 0.25 * S, Eh = (1140 + 0.833 * st.X) / 1000;
      /* mặt cắt ngang */
      var ysl = 62, tsp = Math.max(6, st.ts / 1000 * sc * 1.6);
      K.text(x0, 26, 'Mặt cắt ngang: dải bản rộng 1 m làm việc như dầm liên tục trên các gối là dầm chủ', { fill: C.text, 'font-size': 21 });
      K.el('rect', { x: X(0), y: ysl, width: B * sc, height: tsp, fill: C.concrete2, stroke: C.muted });
      for (var i = 0; i < 5; i++) {
        var xc = X(de + i * S), y1 = ysl + tsp, hg = 56;
        K.poly([[xc - 0.4 * sc * 0.5, y1], [xc + 0.4 * sc * 0.5, y1], [xc + 0.12 * sc * 0.5, y1 + 10], [xc + 0.12 * sc * 0.5, y1 + hg - 10], [xc + 0.32 * sc * 0.5, y1 + hg], [xc - 0.32 * sc * 0.5, y1 + hg], [xc - 0.12 * sc * 0.5, y1 + hg - 10], [xc - 0.12 * sc * 0.5, y1 + 10]], { fill: C.concrete, stroke: C.text });
      }
      var yb = ysl + tsp + 56 + 22;
      K.dim(X(de), X(de + S), yb, 'S = ' + f(S) + ' m', C.blue);
      K.dim(X(0), X(de), yb, 'de = ' + f(de), C.orange);
      /* mặt bằng */
      var yp = 205, Lp = 3.2, hp = Lp * sc;
      K.text(x0, yp - 12, 'Mặt bằng: bề rộng dải E đo dọc theo trục cầu', { fill: C.text, 'font-size': 21 });
      K.el('rect', { x: X(0), y: yp, width: B * sc, height: hp, fill: 'none', stroke: C.muted, 'stroke-dasharray': '5 4' });
      for (var j = 0; j < 5; j++) K.el('rect', { x: X(de + j * S) - 8, y: yp, width: 16, height: hp, fill: C.concrete2, stroke: C.muted });
      var yc = yp + hp / 2;
      K.el('rect', { x: X(de + S), y: yc - Ep * sc / 2, width: S * sc, height: Ep * sc, fill: C.blue, opacity: 0.2, stroke: C.blue });
      K.el('rect', { x: X(de + 2 * S) - 24, y: yc - En * sc / 2, width: 48, height: En * sc, fill: C.orange, opacity: 0.25, stroke: C.orange });
      K.el('rect', { x: X(0), y: yc - Eh * sc / 2, width: de * sc, height: Eh * sc, fill: C.green, opacity: 0.2, stroke: C.green });
      var wx = X(de + 1.5 * S);
      K.el('rect', { x: wx - 0.255 * sc, y: yc - 0.125 * sc, width: 0.51 * sc, height: 0.25 * sc, fill: C.text, opacity: 0.85 });
      K.text(wx, yc + 0.125 * sc + 18, 'vệt bánh xe 510 × 250', { fill: C.text, 'text-anchor': 'middle', 'font-size': 18 });
      var wh = X(de - st.X / 1000);
      K.el('rect', { x: wh - 0.255 * sc, y: yc - 0.125 * sc, width: 0.51 * sc, height: 0.25 * sc, fill: C.text, opacity: 0.85 });
      K.text(X(de + 1.5 * S), yc - Ep * sc / 2 - 8, 'E+ = ' + f(Ep * 1000, 0) + ' mm', { fill: C.blue, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(de + 2 * S), yc + En * sc / 2 + 22, 'E− = ' + f(En * 1000, 0), { fill: C.orange, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(de / 2), yc - Eh * sc / 2 - 8, 'E = ' + f(Eh * 1000, 0), { fill: C.green, 'text-anchor': 'middle', 'font-size': 20 });
      out('Ep', f(Ep * 1000, 0) + ' mm'); out('En', f(En * 1000, 0) + ' mm'); out('Eh', f(Eh * 1000, 0) + ' mm');
      out('ts', st.ts >= 175 ? 'đạt (ts = ' + st.ts + ' mm)' : 'KHÔNG ĐẠT (ts = ' + st.ts + ' mm)'); out('sr', f(S) + ' m');
      st.Ep = Ep * 1000; st.En = En * 1000; st.Eh = Eh * 1000;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
