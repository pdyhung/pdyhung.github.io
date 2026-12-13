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


  GeoWidget.register('ch09_kich_thuoc_tru', function (ui, el) {
    var st = { Lx: 10, Bx: 1.6, hx: 1.5, a: 7, b: 1.4, H: 7, shape: 'tron', Kc: 2.1 };
    var g = ui.group('Xà mũ (m)');
    ui.number({ label: 'Dài ngang cầu Lx', value: st.Lx, min: 2, max: 16, step: 0.1, onChange: function (v) { st.Lx = v; draw(); } }, g);
    ui.number({ label: 'Rộng dọc cầu Bx', value: st.Bx, min: 0.5, max: 4, step: 0.05, onChange: function (v) { st.Bx = v; draw(); } }, g);
    ui.number({ label: 'Cao xà mũ hx', value: st.hx, min: 0.5, max: 3, step: 0.05, onChange: function (v) { st.hx = v; draw(); } }, g);
    var g2 = ui.group('Thân trụ (m)');
    ui.number({ label: 'Rộng ngang cầu a', value: st.a, min: 1, max: 14, step: 0.1, onChange: function (v) { st.a = v; draw(); } }, g2);
    ui.number({ label: 'Dày dọc cầu b', value: st.b, min: 0.5, max: 4, step: 0.05, onChange: function (v) { st.b = v; draw(); } }, g2);
    ui.number({ label: 'Chiều cao thân H', value: st.H, min: 1, max: 30, step: 0.5, onChange: function (v) { st.H = v; draw(); } }, g2);
    ui.select({ label: 'Dạng đầu thân trụ', value: st.shape, options: [['tron', 'Bo tròn hai đầu'], ['vuong', 'Chữ nhật']], onChange: function (v) { st.shape = v; draw(); } });
    var out = ui.readout([['Vxm', 'Thể tích xà mũ'], ['Wxm', 'Trọng lượng xà mũ (25 kN/m³)'], ['A', 'Diện tích mặt cắt thân A'], ['Wt', 'Trọng lượng thân trụ'], ['W', 'Xà mũ + thân'], ['It', 'I ngang cầu (uốn trong mặt phẳng ngang)'], ['Il', 'I dọc cầu'], ['st', 'K·Lu/r ngang cầu'], ['sl', 'K·Lu/r dọc cầu']]);
    var K = svgKit(ui, 820, 420, draw);
    function calc() {
      var a = st.a, b = Math.min(st.b, st.a), r = b / 2, A, It, Il;
      if (st.shape === 'tron') {
        var x0 = (a - b) / 2, As = Math.PI * r * r / 2;
        A = (a - b) * b + Math.PI * r * r;
        It = b * Math.pow(a - b, 3) / 12 + 2 * (Math.PI * Math.pow(r, 4) / 8 + As * x0 * x0 + 2 * As * x0 * 4 * r / (3 * Math.PI));
        Il = (a - b) * Math.pow(b, 3) / 12 + Math.PI * Math.pow(r, 4) / 4;
      } else { A = a * b; It = b * Math.pow(a, 3) / 12; Il = a * Math.pow(b, 3) / 12; }
      var Lu = st.H + st.hx, Vxm = st.Lx * st.Bx * st.hx;
      return { A: A, It: It, Il: Il, Vxm: Vxm, Wxm: 25 * Vxm, Wt: 25 * A * st.H, Lu: Lu, slt: st.Kc * Lu / Math.sqrt(It / A), sll: st.Kc * Lu / Math.sqrt(Il / A) };
    }
    function draw() {
      var C = K.C(); K.clear(); var s = calc(); st.res = s;
      var bed = 1.8, bedW = Math.max(st.a + 2, st.Lx * 0.8), Ht = st.H + st.hx + bed;
      var sc = Math.min(470 / Math.max(st.Lx, bedW), 290 / Ht), cx = 250, gy = 380;
      var X = function (m) { return cx + m * sc; }, Y = function (m) { return gy - m * sc; };
      K.text(cx, 28, 'Mặt đứng ngang cầu', { fill: C.text, 'text-anchor': 'middle' });
      K.el('rect', { x: X(-bedW / 2), y: Y(bed), width: bedW * sc, height: bed * sc, fill: C.concrete2, stroke: C.text });
      K.el('rect', { x: X(-st.a / 2), y: Y(bed + st.H), width: st.a * sc, height: st.H * sc, fill: C.concrete, stroke: C.text });
      var top = bed + st.H + st.hx;
      K.el('rect', { x: X(-st.Lx / 2), y: Y(top), width: st.Lx * sc, height: st.hx * sc, fill: C.concrete2, stroke: C.text });
      for (var k = -2; k <= 2; k++) { var x = k * 2.2; if (Math.abs(x) <= st.Lx / 2) K.poly([[X(x) - 7, Y(top)], [X(x) + 7, Y(top)], [X(x), Y(top) - 12]], { fill: C.blue, stroke: C.blue }); }
      K.dim(X(-st.Lx / 2), X(st.Lx / 2), Y(top) - 26, 'Lx = ' + f(st.Lx, 1) + ' m', C.orange);
      K.text(X(st.Lx / 2) + 12, Y(top - st.hx / 2) + 6, 'hx = ' + f(st.hx), { fill: C.orange, 'font-size': 20 });
      K.text(X(st.a / 2) + 12, Y(bed + st.H / 2), 'H = ' + f(st.H, 1), { fill: C.green, 'font-size': 20 });
      K.text(X(0), Y(bed + st.H / 2) + 8, 'a = ' + f(st.a, 1) + ' m', { fill: C.text, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(X(0), Y(bed / 2) + 8, 'bệ', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      var cx2 = 650, cy2 = 200, sp = Math.min(300 / st.Lx, 150 / Math.max(st.Bx, st.b));
      K.text(cx2, 28, 'Mặt bằng', { fill: C.text, 'text-anchor': 'middle' });
      K.el('rect', { x: cx2 - st.Lx * sp / 2, y: cy2 - st.Bx * sp / 2, width: st.Lx * sp, height: st.Bx * sp, fill: 'none', stroke: C.orange, 'stroke-dasharray': '6 4' });
      var bb = Math.min(st.b, st.a);
      K.el('rect', { x: cx2 - st.a * sp / 2, y: cy2 - bb * sp / 2, width: st.a * sp, height: bb * sp, rx: st.shape === 'tron' ? bb * sp / 2 : 0, fill: C.concrete, stroke: C.text });
      K.dim(cx2 - st.a * sp / 2, cx2 + st.a * sp / 2, cy2 + st.Bx * sp / 2 + 34, 'a = ' + f(st.a, 1), C.text);
      K.text(cx2, cy2 - st.Bx * sp / 2 - 12, 'Bx = ' + f(st.Bx) + ' m, b = ' + f(bb) + ' m', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      K.text(cx2, 330, 'Nét đứt: xà mũ. Đặc: thân trụ.', { fill: C.muted, 'text-anchor': 'middle', 'font-size': 20 });
      out('Vxm', f(s.Vxm) + ' m³'); out('Wxm', f(s.Wxm, 0) + ' kN'); out('A', f(s.A, 3) + ' m²'); out('Wt', f(s.Wt, 0) + ' kN');
      out('W', f(s.Wxm + s.Wt, 0) + ' kN'); out('It', f(s.It, 3) + ' m⁴'); out('Il', f(s.Il, 3) + ' m⁴');
      out('st', f(s.slt, 1) + (s.slt < 22 ? ' (< 22: bỏ qua độ mảnh)' : ' (> 22: xét độ mảnh)'));
      out('sl', f(s.sll, 1) + (s.sll < 22 ? ' (< 22: bỏ qua độ mảnh)' : ' (> 22: xét độ mảnh)'));
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
