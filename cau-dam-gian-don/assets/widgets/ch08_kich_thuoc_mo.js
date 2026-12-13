/* ch08_kich_thuoc_mo.js */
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




  function arrow(K, x1, y1, x2, y2, col, w) {
    K.line(x1, y1, x2, y2, { stroke: col, 'stroke-width': w || 2.5 });
    var a = Math.atan2(y2 - y1, x2 - x1), L = 11;
    K.poly([[x2, y2], [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)]], { fill: col, stroke: col });
  }
  function vdim(K, x, y1, y2, s, col) {
    K.line(x, y1, x, y2, { stroke: col }); K.line(x - 5, y1, x + 5, y1, { stroke: col }); K.line(x - 5, y2, x + 5, y2, { stroke: col });
    K.text(x - 8, (y1 + y2) / 2 + 7, s, { fill: col, 'text-anchor': 'end', 'font-size': 20 });
  }

  GeoWidget.register('ch08_kich_thuoc_mo', function (ui, el) {
    var st = { Bb: 5.5, hb: 1.5, toe: 1.5, tw: 1.6, Hth: 4, tdu: 0.5, Hd: 2, gc: 24.5 };
    var g = ui.group('Kích thước mố (m)');
    function num(label, key, min, max, step) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    num('Bề rộng bệ Bb (dọc cầu)', 'Bb', 3, 12, 0.1); num('Chiều dày bệ hb', 'hb', 0.8, 3, 0.1); num('Phần bệ phía trước tường (mũi) a', 'toe', 0.3, 4, 0.1);
    num('Chiều dày tường thân tw', 'tw', 0.8, 3, 0.1); num('Chiều cao tường thân Hth', 'Hth', 1.5, 9, 0.1);
    num('Chiều dày tường đỉnh td', 'tdu', 0.3, 1.2, 0.05); num('Chiều cao tường đỉnh Hd', 'Hd', 1, 3.5, 0.1); num('Trọng lượng riêng bê tông γc (kN/m³)', 'gc', 23, 26, 0.1);
    var out = ui.readout([['H', 'Tổng chiều cao H (đáy bệ → mặt đường)'], ['heel', 'Phần bệ phía sau tường (gót) c'], ['ratio', 'Tỉ số Bb / H'], ['Wf', 'Bệ: W (kN/m)'], ['Wt', 'Tường thân: W (kN/m)'], ['Wd', 'Tường đỉnh: W (kN/m)'], ['Ws', 'Cộng trọng lượng bản thân (kN/m)'], ['xb', 'Trọng tâm cách mép trước bệ (m)']]);
    var K = svgKit(ui, 820, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      var H = st.hb + st.Hth + st.Hd, heel = st.Bb - st.toe - st.tw;
      var ok = heel > 0.05 && st.tdu < st.tw;
      var sc = Math.min(560 / (st.Bb + 2.5), 330 / H), x0 = 110, yb = 400, X = function (m) { return x0 + m * sc; }, Y = function (m) { return yb - m * sc; };
      var xe = st.Bb + 2.2, xw = st.toe + st.tw;
      K.poly([[X(xw), Y(st.hb)], [X(xe), Y(st.hb)], [X(xe), Y(H)], [X(xw), Y(H)]], { fill: C.soil, stroke: 'none' });
      K.line(X(xw), Y(H), X(xe), Y(H), { stroke: C.asphalt, 'stroke-width': 4 });
      K.text(X(xe) - 4, Y(H) - 8, 'mặt đường', { fill: C.muted, 'text-anchor': 'end', 'font-size': 20 });
      K.text(X(xw + (xe - xw) / 2), Y(st.hb + (H - st.hb) / 2), 'đất đắp', { fill: C.muted, 'text-anchor': 'middle' });
      var xr = st.toe + 0.55;
      K.el('rect', { x: X(xr - 1.7), y: Y(st.Hth + st.hb + 0.1 + 1.9), width: (1.7 + 0.3) * sc, height: 1.9 * sc, fill: C.concrete2, stroke: C.muted });
      K.text(X(xr - 1.6), Y(st.Hth + st.hb + 1.0), 'dầm + bản', { fill: C.muted, 'font-size': 20 });
      K.el('rect', { x: X(0), y: Y(st.hb), width: st.Bb * sc, height: st.hb * sc, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: X(st.toe), y: Y(st.hb + st.Hth), width: st.tw * sc, height: st.Hth * sc, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: X(xw - st.tdu), y: Y(H), width: st.tdu * sc, height: st.Hd * sc, fill: C.concrete2, stroke: C.text });
      K.el('rect', { x: X(xr - 0.2), y: Y(st.hb + st.Hth + 0.1), width: 0.4 * sc, height: 0.1 * sc, fill: C.orange, stroke: C.text });
      K.text(X(xr), Y(st.hb + st.Hth) + 22, 'gối', { fill: C.orange, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(st.toe + st.tw / 2 - 0.1), Y(st.hb + st.Hth / 2), 'tường thân', { fill: C.text, 'text-anchor': 'middle' });
      K.text(X(st.Bb / 2), Y(st.hb / 2) + 7, 'bệ mố', { fill: C.text, 'text-anchor': 'middle' });
      K.text(X(xw - st.tdu / 2), Y(H) - 8, 'tường đỉnh', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.line(X(-0.5), yb, X(xe), yb, { stroke: C.text, 'stroke-width': 2 });
      var yd = yb + 26;
      K.dim(X(0), X(st.toe), yd, 'a=' + f(st.toe, 1), C.blue); K.dim(X(st.toe), X(xw), yd, 'tw=' + f(st.tw, 1), C.blue); if (heel > 0) K.dim(X(xw), X(st.Bb), yd, 'c=' + f(heel, 1), C.blue);
      K.dim(X(0), X(st.Bb), yd + 30, 'Bb = ' + f(st.Bb, 1) + ' m', C.text);
      vdim(K, X(0) - 12, Y(0), Y(st.hb), f(st.hb, 1), C.orange); vdim(K, X(0) - 12, Y(st.hb), Y(st.hb + st.Hth), f(st.Hth, 1), C.orange); vdim(K, X(0) - 12, Y(st.hb + st.Hth), Y(H), f(st.Hd, 1), C.orange);
      var Wf = st.Bb * st.hb * st.gc, Wt = st.tw * st.Hth * st.gc, Wd = st.tdu * st.Hd * st.gc, Ws = Wf + Wt + Wd;
      var xbar = (Wf * st.Bb / 2 + Wt * (st.toe + st.tw / 2) + Wd * (xw - st.tdu / 2)) / Ws;
      K.line(X(xbar), Y(0) - 14, X(xbar), Y(0) + 4, { stroke: C.red, 'stroke-width': 3 });
      K.text(X(xbar) + 6, Y(0) - 18, 'G', { fill: C.red, 'font-size': 20 });
      if (!ok) K.text(410, 30, 'Kích thước không hợp lý: gót bệ phải dương và td < tw', { fill: C.red, 'text-anchor': 'middle' });
      out('H', f(H, 2) + ' m'); out('heel', f(heel, 2) + ' m'); out('ratio', f(st.Bb / H, 2) + (st.Bb / H < 0.5 ? ' (hẹp)' : st.Bb / H > 0.8 ? ' (rộng)' : ' (hợp lý)'));
      out('Wf', f(Wf, 1)); out('Wt', f(Wt, 1)); out('Wd', f(Wd, 1)); out('Ws', f(Ws, 1)); out('xb', f(xbar, 2) + ' m');
      st.H = H; st.Ws = Ws; st.xbar = xbar;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
